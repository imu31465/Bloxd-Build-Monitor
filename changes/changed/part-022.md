# Changed — Bundle Modifications Report (Part 022 / 073)

- **Updated at**: `2026-12-11T01:40 JST`
- **Part**: `22 / 73` (**270** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 021](part-021.md) · [Part 023 →](part-023.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/323.js` (usu52f.2792ba6c → u5xdw.1043d2f9 · continued)

- **File**: `bundles/bloxd.io/chunks/js/323.js` (174 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3)

#### 149. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2836` → after: `L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R1622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L1622) · [Before (L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L2836)

```diff
-     };
+     }
```

#### 150. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2839-L2847` → after: `L1625-L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L1625-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L1625-L1639) · [Before (L2839-L2847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L2839-L2847)

```diff
-       var Gs;
-       const us = null == ss || null === (Gs = ss.config) || void 0 === Gs ? void 0 : Gs.get_current_url;
-       if (!gG(us)) return ws;
-       try {
-         const ss = us(ws);
-         return FG(ss) && ss ? ss : ws
-       } catch (ss) {
-         return LE.error("Error in get_current_url, falling back to window.location.href", ss), ws
-       }
+       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+         mr = {};
+       for (let xr of rr)
+         for (let rr of Object.keys(xr)) {
+           let Wr = xr[rr],
+             Vr = mr[rr];
+           if (void 0 === Vr) mr[rr] = Wr;
+           else if (Vr === Wr || void 0 === Wr);
+           else {
+             if (!Object.hasOwnProperty.call(or, rr)) throw new Error("Config merge conflict for field " + rr);
+             mr[rr] = or[rr](Vr, Wr)
+           }
+         }
+       for (let xr in Wr) void 0 === mr[xr] && (mr[xr] = Wr[xr]);
+       return mr
```

#### 151. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2849-L2856` → after: `L1641-L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R1641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L1641-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L1641-L1657) · [Before (L2849-L2856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L2849-L2856)

```diff
- 
-     function BJ(ss) {
-       var ws;
-       return ss instanceof Element && ("__POSTHOG_TOOLBAR__" === ss.id || !!(null === (ws = ss.closest) || void 0 === ws ? void 0 : ws.call(ss, ".toolbar-global-fade-container")))
-     }
- 
-     function HJ(ss) {
-       return !!ss && 1 === ss.nodeType
+     cW.allowMultipleSelections = SW, cW.tabSize = Hr.define({
+       combine: rr => rr.length ? rr[0] : 4
+     }), cW.lineSeparator = EW, cW.readOnly = zW, cW.phrases = Hr.define({
+       compare(rr, Wr) {
+         let or = Object.keys(rr),
+           mr = Object.keys(Wr);
+         return or.length == mr.length && or.every((or => rr[or] == Wr[or]))
+       }
+     }), cW.languageData = nW, cW.changeFilter = BW, cW.transactionFilter = NW, cW.transactionExtender = UW, ZW.reconfigure = LW.define();
+     class GW {
+       eq(rr) {
+         return this == rr
+       }
+       range(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr;
+         return eW.create(rr, Wr, this)
+ ... (1 more added lines; see GitHub link above)
```

#### 152. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2860-L2864` → after: `L1661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L1661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L1661) · [Before (L2860-L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L2860-L2864)

```diff
-       return !!ss && !!ss.tagName && ss.tagName.toLowerCase() === ws.toLowerCase()
-     }
- 
-     function hJ(ss) {
-       return !!ss && 3 === ss.nodeType
+       return rr == Wr || rr.constructor == Wr.constructor && rr.eq(Wr)
```

#### 153. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2866-L2872` → after: `L1663-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L1663-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L1663-L1670) · [Before (L2866-L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L2866-L2872)

```diff
- 
-     function SJ(ss) {
-       return !!ss && 11 === ss.nodeType && HJ(ss.host)
-     }
- 
-     function tJ(ss) {
-       return ss ? qG(ss).split(/\s+/) : []
+     GW.prototype.startSide = GW.prototype.endSide = 0, GW.prototype.point = !1, GW.prototype.mapMode = Or.TrackDel;
+     class eW {
+       constructor(rr, Wr, or) {
+         this.from = rr, this.to = Wr, this.value = or
+       }
+       static create(rr, Wr, or) {
+         return new eW(rr, Wr, or)
+       }
```

#### 154. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2876-L2896` → after: `L1674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R1674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L1674) · [Before (L2876-L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L2876-L2896)

```diff
-       const Gs = function(ss) {
-         var ws;
-         const Gs = null == iw || null === (ws = iw.location) || void 0 === ws ? void 0 : ws.href;
-         return yG(Gs) ? void 0 : eJ(ss, Gs)
-       }(ws);
-       return !!(Gs && ss && ss.some((ss => Gs.match(ss))))
-     }
- 
-     function WJ(ss) {
-       let ws = "";
-       switch (typeof ss.className) {
-         case "string":
-           ws = ss.className;
-           break;
-         case "object":
-           ws = (ss.className && "baseVal" in ss.className ? ss.className.baseVal : null) || ss.getAttribute("class") || "";
- ... (5 more removed lines; see GitHub link above)
+       return rr.from - Wr.from || rr.value.startSide - Wr.value.startSide
```

#### 155. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2898-L2913` → after: `L1676-L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L1676-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L1676-L1719) · [Before (L2898-L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L2898-L2913)

```diff
- 
-     function VJ(ss) {
-       return IG(ss) ? null : qG(ss).split(/(\s+)/).filter((ss => QK(ss))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
-     }
- 
-     function LJ(ss) {
-       let ws = "";
-       return jK(ss) && !bK(ss) && ss.childNodes && ss.childNodes.length && YE(ss.childNodes, (function(ss) {
-         var Gs;
-         hJ(ss) && ss.textContent && (ws += null !== (Gs = VJ(ss.textContent)) && void 0 !== Gs ? Gs : "")
-       })), qG(ws)
-     }
- 
-     function pJ(ss) {
-       var ws;
-       return yG(ss.target) ? ss.srcElement || null : (null === (ws = ss.target) || void 0 === ws ? void 0 : ws.shadowRoot) ? ss.composedPath()[0] || null : ss.target || null
+     class vW {
+       constructor(rr, Wr, or, mr) {
+         this.from = rr, this.to = Wr, this.value = or, this.Tor = mr
+       }
+       get length() {
+         return this.to[this.to.length - 1]
+       }
+       findIndex(rr, Wr, or) {
+         let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           xr = or ? this.to : this.from;
+         for (let Vr = mr, Zr = xr.length;;) {
+           if (Vr == Zr) return Vr;
+           let mr = Vr + Zr >> 1,
+             dr = xr[mr] - rr || (or ? this.value[mr].endSide : this.value[mr].startSide) - Wr;
+           if (mr == Vr) return dr >= 0 ? Vr : Zr;
+           dr >= 0 ? Zr = mr : Vr = mr + 1
+ ... (28 more added lines; see GitHub link above)
```

#### 156. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2915-L2922` → after: `L1721-L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R1721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L1721-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L1721-L1868) · [Before (L2915-L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L2915-L2922)

```diff
-     const vJ = ["a", "button", "form", "input", "select", "textarea", "label"];
- 
-     function YJ(ss, ws) {
-       const Gs = ss.matches || ss.matchesSelector || ss.msMatchesSelector || ss.mozMatchesSelector || ss.webkitMatchesSelector || ss.oMatchesSelector;
-       try {
-         return !!Gs && Gs.call(ss, ws)
-       } catch (ss) {
-         return !1
+     class MW {
+       constructor(rr, Wr, or, mr) {
+         this.chunkPos = rr, this.chunk = Wr, this.nextLayer = or, this.Tor = mr
+       }
+       static create(rr, Wr, or, mr) {
+         return new MW(rr, Wr, or, mr)
+       }
+       get length() {
+         let rr = this.chunk.length - 1;
+         return rr < 0 ? 0 : Math.max(this.chunkEnd(rr), this.nextLayer.length)
+       }
+       get size() {
+         if (this.Mn) return 0;
+         let rr = this.nextLayer.size;
+         for (let Wr of this.chunk) rr += Wr.value.length;
+         return rr
+ ... (132 more added lines; see GitHub link above)
```

#### 157. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2925-L2930` → after: `L1871-L1900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L1871-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L1871-L1900) · [Before (L2925-L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L2925-L2930)

```diff
- 
-     function aJ(ss, ws) {
-       if (yG(ws)) return !0;
-       for (const Gs of ss)
-         if (ws.some((ss => YJ(Gs, ss)))) return !0;
-       return !1
+     MW.empty = new MW([], [], null, -1), MW.empty.nextLayer = MW.empty;
+     class JW {
+       finishChunk(rr) {
+         this.chunks.push(new vW(this.from, this.to, this.value, this.Tor)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.Tor), this.Tor = -1, rr && (this.from = [], this.to = [], this.value = [])
+       }
+       constructor() {
+         this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.Tor = -1, this.setMaxPoint = -1, this.nextLayer = null
+       }
+       add(rr, Wr, or) {
+         this.addInner(rr, Wr, or) || (this.nextLayer || (this.nextLayer = new JW)).add(rr, Wr, or)
+       }
+       addInner(rr, Wr, or) {
+         let mr = rr - this.lastTo || or.startSide - this.last.endSide;
+         if (mr <= 0 && (rr - this.lastFrom || or.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
+         return !(mr < 0) && (250 == this.from.length && this.finishChunk(!0), this.chunkStart < 0 && (this.chunkStart = rr), this.from.push(rr - this.chunkStart), this.to.push(Wr - this.chunkStart), this.last = or, this.lastFrom = rr, this.lastTo = Wr, this.value.push(or), or.poi … [truncated]
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 158. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2933-L2935` → after: `L1903-L1913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R1903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L1903-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L1903-L1913) · [Before (L2933-L2935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L2933-L2935)

```diff
-     function fJ(ss) {
-       const ws = ss.parentNode;
-       return !(!ws || !HJ(ws)) && ws
+     function qW(rr, Wr, or) {
+       let mr = new Map;
+       for (let Vr of rr)
+         for (let rr = 0; rr < Vr.chunk.length; rr++) Vr.chunk[rr].Tor <= 0 && mr.set(Vr.chunk[rr], Vr.chunkPos[rr]);
+       let xr = new Set;
+       for (let Vr of Wr)
+         for (let rr = 0; rr < Vr.chunk.length; rr++) {
+           let Wr = mr.get(Vr.chunk[rr]);
+           null == Wr || (or ? or.mapPos(Wr) : Wr) != Vr.chunkPos[rr] || (null === or || void 0 === or ? void 0 : or.touchesRange(Wr, Wr + Vr.chunk[rr].length)) || xr.add(Vr.chunk[rr])
+         }
+       return xr
```

#### 159. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2937-L2957` → after: `L1915-L1918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R1915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L1915-L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L1915-L1918) · [Before (L2937-L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L2937-L2957)

```diff
-     const NJ = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
-       XJ = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
-       AJ = [...XJ, "+", "-", "\u2212", "\u2013"],
-       dJ = AJ.length + 10,
-       iJ = ["button", "a", "input", "select", "textarea", "label"],
-       sK = ["button", "link", "tab", "menuitem", "option"],
-       wK = (ss, ws) => /[a-z0-9]/i.test(ws) ? xG(AJ, ws) ? new RegExp(`\\b${ws}\\b`).test(ss) : ss.includes(ws) : ss === ws,
-       GK = ss => xG(iJ, ss.tagName.toLowerCase()) || xG(sK, (ss.getAttribute("role") || "").toLowerCase());
- 
-     function uK(ss) {
-       let ws = "",
-         Gs = "";
-       const us = ss => {
-         HJ(ss) && jK(ss) && !bK(ss) && (ws += ` ${LJ(ss)}`, Gs = Gs || ss.getAttribute("aria-label") || "", YE(ss.childNodes, us))
-       };
-       us(ss), ws = qG(ws.replace(/\s+/g, " "));
- ... (5 more removed lines; see GitHub link above)
+     class HW {
+       constructor(rr, Wr, or) {
+         let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.layer = rr, this.skip = Wr, this.Yor = or, this.rank = mr
```

#### 160. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2959-L2988` → after: `L1920-L1938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R1920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L1920-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L1920-L1938) · [Before (L2959-L2988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L2959-L2988)

```diff
-     }
-     const nK = [".ph-no-rageclick", ".ph-no-capture"],
-       cK = ["", "text", "search", "email", "password", "url", "tel", "number"];
- 
-     function EK(ss, ws) {
-       if (!iw || JK(ss)) return !1;
-       let Gs, us, ns;
-       var cs, Es;
-       if (HG(ws) ? (Gs = !!ws && nK, us = void 0, ns = !1) : (Gs = null !== (cs = null == ws ? void 0 : ws.css_selector_ignorelist) && void 0 !== cs ? cs : nK, us = null == ws ? void 0 : ws.content_ignorelist, ns = null !== (Es = null == ws ? void 0 : ws.ignore_text_selection) && … [truncated]
-       if (ns && function(ss) {
-           return !(!ss || !HJ(ss)) && (!!TJ(ss, "textarea") || (TJ(ss, "input") ? xG(cK, (ss.getAttribute("type") || "").toLowerCase()) : function(ss) {
-             var ws;
-             if (ss.isContentEditable) return !0;
-             const Gs = null === (ws = ss.getAttribute) || void 0 === ws ? void 0 : ws.call(ss, "contenteditable");
-             return "true" === Gs || "" === Gs
-           }(ss)))
- ... (14 more removed lines; see GitHub link above)
+       get startSide() {
+         return this.value ? this.value.startSide : 0
+       }
+       get endSide() {
+         return this.value ? this.value.endSide : 0
+       }
+       goto(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
+         return this.chunkIndex = this.rangeIndex = 0, this.gotoInner(rr, Wr, !1), this
+       }
+       gotoInner(rr, Wr, or) {
+         for (; this.chunkIndex < this.layer.chunk.length;) {
+           let Wr = this.layer.chunk[this.chunkIndex];
+           if (!(this.skip && this.skip.has(Wr) || this.layer.chunkEnd(this.chunkIndex) < rr || Wr.Tor < this.Yor)) break;
+           this.chunkIndex++, or = !1
+         }
+ ... (3 more added lines; see GitHub link above)
```

#### 161. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2990-L2997` → after: `L1940-L1948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R1940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L1940-L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L1940-L1948) · [Before (L2990-L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L2990-L2997)

```diff
-         return Gs.some((ss => wK(us, ss) || wK(ns, ss)))
-       }(us, function(ss, ws) {
-         for (const Gs of ws)
-           if (GK(Gs)) return uK(Gs);
-         for (const Gs of ws) {
-           try {
-             if ("pointer" !== (null == iw ? void 0 : iw.getComputedStyle(Gs).getPropertyValue("cursor"))) break
-           } catch (ss) {
+         this.next()
+       }
+       forward(rr, Wr) {
+         (this.to - rr || this.endSide - Wr) < 0 && this.gotoInner(rr, Wr, !0)
+       }
+       next() {
+         for (;;) {
+           if (this.chunkIndex == this.layer.chunk.length) {
+             this.from = this.to = 1e9, this.value = null;
```

#### 162. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L3003-L3004` → after: `L1957-L1970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R1957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L1957-L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L1957-L1970) · [Before (L3003-L3004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L3003-L3004)

```diff
-         return uK(ss)
-       }(ss, Ks)) || aJ(Ks, Gs))
+       }
+       setRangeIndex(rr) {
+         if (rr == this.layer.chunk[this.chunkIndex].value.length) {
+           if (this.chunkIndex++, this.skip)
+             for (; this.chunkIndex < this.layer.chunk.length && this.skip.has(this.layer.chunk[this.chunkIndex]);) this.chunkIndex++;
+           this.rangeIndex = 0
+         } else this.rangeIndex = rr
+       }
+       nextChunk() {
+         this.chunkIndex++, this.rangeIndex = 0, this.next()
+       }
+       compare(rr) {
+         return this.from - rr.from || this.startSide - rr.startSide || this.rank - rr.rank || this.to - rr.to || this.endSide - rr.endSide
+       }
```

#### 163. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L3006-L3031` → after: `L1972-L2002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L1972-L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L1972-L2002) · [Before (L3006-L3031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L3006-L3031)

```diff
-     const JK = ss => !ss || TJ(ss, "html") || !HJ(ss),
-       KK = (ss, ws) => {
-         if (!iw || JK(ss)) return {
-           parentIsUsefulElement: !1,
-           targetElementList: []
-         };
-         let Gs = !1;
-         const us = [ss];
-         let ns = ss;
-         for (; ns.parentNode && !TJ(ns, "body");) {
-           if (SJ(ns.parentNode)) {
-             us.push(ns.parentNode.host), ns = ns.parentNode.host;
-             continue
-           }
-           const cs = fJ(ns);
-           if (!cs) break;
- ... (10 more removed lines; see GitHub link above)
+     class uW {
+       constructor(rr) {
+         this.heap = rr
+       }
+       static from(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1,
+           mr = [];
+         for (let xr = 0; xr < rr.length; xr++)
+           for (let Vr = rr[xr]; !Vr.Mn; Vr = Vr.nextLayer) Vr.Tor >= or && mr.push(new HW(Vr, Wr, or, xr));
+         return 1 == mr.length ? mr[0] : new uW(mr)
+       }
+       get startSide() {
+         return this.value ? this.value.startSide : 0
+       }
+       goto(rr) {
+ ... (15 more added lines; see GitHub link above)
```

#### 164. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L3033-L3056` → after: `L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L2004) · [Before (L3033-L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L3033-L3056)

```diff
-       };
- 
-     function jK(ss) {
-       const ws = new Set;
-       let Gs = 0;
-       for (let cs = ss; cs.parentNode && !TJ(cs, "body"); cs = cs.parentNode) {
-         if (Gs++ >= 1e3 || ws.has(cs)) return !1;
-         ws.add(cs);
-         const ss = WJ(cs);
-         if (xG(ss, "ph-sensitive") || xG(ss, "ph-no-capture")) return !1
-       }
-       if (xG(WJ(ss), "ph-include")) return !0;
-       const us = ss.type || "";
-       if (FG(us)) switch (us.toLowerCase()) {
-         case "hidden":
-         case "password":
- ... (8 more removed lines; see GitHub link above)
+       }
```

#### 165. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L3065-L3070` → after: `L2007-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2007-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L2007-L2013) · [Before (L3065-L3070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L3065-L3070)

```diff
-     function kK(ss) {
-       let ws = 0,
-         Gs = !1;
-       for (let us = ss.length - 1; us >= 0; us--) {
-         let ns = ss.charCodeAt(us) - 48;
-         Gs && (ns *= 2, ns > 9 && (ns -= 9)), ws += ns, Gs = !Gs
+     function TW(rr, Wr) {
+       for (let or = rr[Wr];;) {
+         let mr = 1 + (Wr << 1);
+         if (mr >= rr.length) break;
+         let xr = rr[mr];
+         if (mr + 1 < rr.length && xr.compare(rr[mr + 1]) >= 0 && (xr = rr[mr + 1], mr++), or.compare(xr) < 0) break;
+         rr[mr] = or, rr[Wr] = xr, Wr = mr
```

#### 166. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L3074-L3092` → after: `L2016-L2051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2016-L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L2016-L2051) · [Before (L3074-L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L3074-L3092)

```diff
- 
-     function QK(ss) {
-       let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (IG(ss)) return !1;
-       if (FG(ss)) {
-         if (ss = qG(ss), ws ? oK.test((ss || "").replace(/[- ]/g, "")) : function(ss) {
-             let ws;
-             for (ZK.lastIndex = 0; ws = ZK.exec(ss);) {
-               const ss = ws[2];
-               if (!ss) continue;
-               const Gs = ss.replace(/[- ]/g, "");
-               for (let ws = 0; Gs.length > ws; ws++)
-                 for (const ss of UK) {
-                   const us = ws + ss;
-                   if (Gs.length >= us) {
-                     const ss = Gs.slice(ws, us);
- ... (3 more removed lines; see GitHub link above)
+     class YW {
+       constructor(rr, Wr, or) {
+         this.Yor = or, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = uW.from(rr, Wr, or)
+       }
+       goto(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
+         return this.cursor.goto(rr, Wr), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = rr, this.endSide = Wr, this.openStart = -1, this.next(), this
+       }
+       forward(rr, Wr) {
+         for (; this.minActive > -1 && (this.activeTo[this.minActive] - rr || this.active[this.minActive].endSide - Wr) < 0;) this.removeActive(this.minActive);
+         this.cursor.forward(rr, Wr)
+       }
+       removeActive(rr) {
+         iW(this.active, rr), iW(this.activeTo, rr), iW(this.activeRank, rr), this.minActive = jW(this.active, this.activeTo)
+       }
+       addActive(rr) {
+ ... (20 more added lines; see GitHub link above)
```

#### 167. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L3094-L3101` → after: `L2053-L2057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2053-L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L2053-L2057) · [Before (L3094-L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L3094-L3101)

```diff
-             return !1
-           }(ss)) return !1;
-         if (ws ? PK.test(ss) : function(ss) {
-             let ws;
-             for (xK.lastIndex = 0; ws = xK.exec(ss);) {
-               const ss = ws[1],
-                 Gs = ws[3];
-               if (!(ss && Gs && qK.test(ss) && qK.test(Gs))) return !0
+             this.removeActive(mr), or && iW(or, mr)
+           } else {
+             if (!this.cursor.value) {
+               this.to = this.endSide = 1e9;
+               break
```

#### 168. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L3103-L3104` → after: `L2059-L2088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2059-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L2059-L2088) · [Before (L3103-L3104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L3103-L3104)

```diff
-             return !1
-           }(ss)) return !1
+             if (this.cursor.from > rr) {
+               this.to = this.cursor.from, this.endSide = this.cursor.startSide;
+               break
+             } {
+               let rr = this.cursor.value;
+               if (rr.point) {
+                 if (!(Wr && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
+                   this.point = rr, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = rr.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
+                   break
+                 }
+                 this.cursor.next()
+               } else this.addActive(or), this.cursor.next()
+             }
+           }
+         }
+         if (or) {
+ ... (14 more added lines; see GitHub link above)
```

#### 169. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L3109-L3111` → after: `L2092-L2105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2092-L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L2092-L2105) · [Before (L3109-L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L3109-L3111)

```diff
-     function MK(ss) {
-       let ws = LJ(ss);
-       return ws = `${ws} ${lK(ss)}`.trim(), QK(ws) ? ws : ""
+     function sW(rr, Wr, or, mr, xr, Vr) {
+       rr.goto(Wr), or.goto(mr);
+       let Zr = mr + xr,
+         dr = mr,
+         Rr = mr - Wr,
+         gr = !!Vr.boundChange;
+       for (let Xr = !1;;) {
+         let Wr = rr.to + Rr - or.to,
+           mr = Wr || rr.endSide - or.endSide,
+           xr = mr < 0 ? rr.to + Rr : or.to,
+           nr = Math.min(xr, Zr);
+         if (rr.point || or.point ? (rr.point && or.point && tW(rr.point, or.point) && yW(rr.activeForPoint(rr.to), or.activeForPoint(or.to)) || Vr.comparePoint(dr, nr, rr.point, or.point), Xr = !1) : (Xr && Vr.boundChange(dr), nr > dr && !yW(rr.active, or.active) && Vr.compareRan … [truncated]
+         dr = xr, mr <= 0 && rr.next(), mr >= 0 && or.next()
+       }
```

#### 170. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L3114-L3124` → after: `L2108-L2112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2108-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L2108-L2112) · [Before (L3114-L3124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L3114-L3124)

```diff
-     function lK(ss) {
-       let ws = "";
-       return ss && ss.childNodes && ss.childNodes.length && YE(ss.childNodes, (function(ss) {
-         var Gs;
-         if (ss && "span" === (null === (Gs = ss.tagName) || void 0 === Gs ? void 0 : Gs.toLowerCase())) try {
-           const Gs = LJ(ss);
-           ws = `${ws} ${Gs}`.trim(), ss.childNodes && ss.childNodes.length && (ws = `${ws} ${lK(ss)}`.trim())
-         } catch (ss) {
-           LE.error("[AutoCapture]", ss)
-         }
-       })), ws
+     function yW(rr, Wr) {
+       if (rr.length != Wr.length) return !1;
+       for (let or = 0; or < rr.length; or++)
+         if (rr[or] != Wr[or] && !tW(rr[or], Wr[or])) return !1;
+       return !0
```

#### 171. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L3127-L3128` → after: `L2115-L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2115-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L2115-L2117) · [Before (L3127-L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L3127-L3128)

```diff
-     function CK(ss) {
-       return ss.replace(/"|\\"/g, '\\"')
+     function iW(rr, Wr) {
+       for (let or = Wr, mr = rr.length - 1; or < mr; or++) rr[or] = rr[or + 1];
+       rr.pop()
```

#### 172. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L3131-L3133` → after: `L2120-L2122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2120-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L2120-L2122) · [Before (L3131-L3133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L3131-L3133)

```diff
-     function mK(ss) {
-       const ws = ss.attr__class;
-       if (ws) return mG(ws) ? ws : tJ(ws)
+     function PW(rr, Wr, or) {
+       for (let mr = rr.length - 1; mr >= Wr; mr--) rr[mr + 1] = rr[mr];
+       rr[Wr] = or
```

#### 173. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L3184-L3252` → after: `L2126-L2129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2126-L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L2126-L2129) · [Before (L3184-L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L3184-L3252)

```diff
-       let Gs = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-       const us = ss.config.segment;
-       if (!us) return ws();
-       const {
-         analytics: ns,
-         filterProperties: cs
-       } = (ss => gG(ss.register))(Es = us) ? {
-         analytics: Es
-       } : Es;
-       var Es;
-       ! function(ss, ws, Gs, us) {
-         const ns = ws => {
-             const ns = () => ws.anonymousId() || KJ();
-             ss.config.get_device_id = ns, us && ws.id() && (ss.register({
-               distinct_id: ws.id(),
-               $device_id: ns()
- ... (53 more removed lines; see GitHub link above)
+       let or = -1,
+         mr = 1e9;
+       for (let xr = 0; xr < Wr.length; xr++)(Wr[xr] - mr || rr[xr].endSide - rr[or].endSide) < 0 && (or = xr, mr = Wr[xr]);
+       return or
```

#### 174. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L3256-L3293` → after: `L2132-L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R2132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L2132-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/323.js#L2132-L2143) · [Before (L3256-L3293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/323.js#L3256-L3293)

```diff
-     function IK(ss) {
-       let {
-         organization: ws,
-         projectId: Gs,
-         prefix: us,
-         severityAllowList: ns = ["error"],
-         sendExceptionsToPostHog: cs = !0
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       return Es => {
-         var Ks, bs, os, Zs, Us;
-         if ("*" !== ns && !ns.includes(Es.level) || !ss.__loaded) return Es;
-         Es.tags || (Es.tags = {});
-         const Ps = ss.requestRouter.endpointFor("ui", `/project/${ss.config.token}/person/${ss.get_distinct_id()}`);
-         Es.tags["PostHog Person URL"] = Ps, ss.sessionRecordingStarted() && (Es.tags["PostHog Recording URL"] = ss.get_session_replay_url({
-           withTimestamp: !0
-         }));
- ... (22 more removed lines; see GitHub link above)
+     function ro(rr, Wr) {
+       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : rr.length,
+         mr = 0;
+       for (let xr = 0; xr < or && xr < rr.length;) 9 == rr.charCodeAt(xr) ? (mr += Wr - mr % Wr, xr++) : (mr++, xr = ar(rr, xr));
+       return mr
+     }
+ 
+     function Wo(rr, Wr, or, mr) {
+       for (let xr = 0, Vr = 0;;) {
+         if (Vr >= Wr) return xr;
+         if (xr == rr.length) break;
+         Vr += 9 == rr.charCodeAt(xr) ? or - Vr % or : 1, xr = ar(rr, xr)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/324.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/324.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2)

#### 1. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L4-L6` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/324.js#L4-L14) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/324.js#L4-L6)

```diff
-   44330: (ss, ws, Gs) => {
-     Gs.r(ws), Gs.d(ws, {
-       playDocsSound: () => bs
+   53314: rr => {
+     function Wr(rr) {
+       var Wr = new Error("Cannot find module '" + rr + "'");
+       throw Wr.code = "MODULE_NOT_FOUND", Wr
+     }
+     Wr.keys = () => [], Wr.resolve = Wr, Wr.id = 53314, rr.exports = Wr
+   },
+   53382: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => mr,
+       h: () => xr
```

#### 2. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L8-L72` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L16-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/324.js#L16-L19) · [Before (L8-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/324.js#L8-L72)

```diff
-     var us = Gs(7143),
-       ns = Gs(40179),
-       cs = Gs(1396),
-       Es = Gs(40181);
-     const Ks = new Map;
- 
-     function bs(ss, ws, Gs, bs, os) {
-       let Zs, Us = 0;
-       if (ws) Zs = new us.Howl({
-         src: [`${cs.clientSideServerUrls.staticUrl}/sounds/music/${ss}.mp3`],
-         html5: !0,
-         volume: Gs
-       });
-       else {
-         const ws = (0, ns.r)(ss);
-         Us = ws.ms / 1e3, Zs = Ks.get(ss), Zs || (Zs = new us.Howl({
- ... (49 more removed lines; see GitHub link above)
+     const mr = "Sends one question to the AI",
+       xr = {
+         title: mr,
+         "data-asks-ai": !0
```

#### 3. `bundles/bloxd.io/chunks/js/324.js` (Changed code · before: `L75` → after: `L4339-L4348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2R4339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1339c2ba5696d55bfc330bb693f43fe327bb9cb7a71b7e0479a9b35f967966f2) · [After (L4339-L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/324.js#L4339-L4348) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/324.js#L75)

```diff
-   }
+     Wr.keys = () => [], Wr.resolve = Wr, Wr.id = 53363, rr.exports = Wr
+   },
+   53305: () => {},
+   53351: () => {},
+   53336: () => {},
+   53366: () => {},
+   53348: () => {},
+   53343: () => {},
+   53328: () => {},
+   53355: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/325.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/325.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5)

#### 1. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L4-L642` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/325.js#L4) · [Before (L4-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/325.js#L4-L642)

```diff
-   44732: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => Qs,
-       h: () => Cs
-     });
-     var us = Gs(44511),
-       ns = Gs(44513),
-       cs = Gs(44614),
-       Es = Gs(41119),
-       Ks = Gs(41092),
-       bs = Gs(44736),
-       os = Gs(42727),
-       Zs = Gs(41135),
-       Us = Gs(44391),
-       Ps = Gs(42067),
-       xs = Gs(41738),
- ... (623 more removed lines; see GitHub link above)
+   53298: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L646-L3714` → after: `L8-L6410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L8-L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/325.js#L8-L6410) · [Before (L646-L3714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/325.js#L646-L3714)

```diff
-     var us = Gs(41092);
-     class ns {
-       constructor(ss, ws, Gs) {
-         this._cameraPosition = ws, this._behavior = Gs, this.activeInput = !1, this.speed = 1, this.dss = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia =  … [truncated]
-       }
-       computeCurrentFrameDeltas() {
-         const ss = this._scene.NP().getDeltaTime(),
-           ws = this._getEffectiveDeltaMs(ss);
-         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
-         this.panDeltaCurrentFrame.wus(0), this.rotationDeltaCurrentFrame.wus(0), this.zoomDeltaCurrentFrame = 0;
-         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.Hus(this._calculateCurrentVelocity(this._p … [truncated]
-       }
-       resetRotationVelocity() {
-         this._rotationVelocity.wus(0), this.rotationAccumulatedPixels.wus(0)
-       }
-       resetPanVelocity() {
- ... (3053 more removed lines; see GitHub link above)
+     const mr = String.raw`interface Map<K, V> {
+     clear(): void;
+     /**
+      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
+      */
+     delete(key: K): boolean;
+     /**
+      * Executes a provided function once per each key/value pair in the Map, in insertion order.
+      */
+     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
+     /**
+      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
+      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
+      */
+     get(key: K): V | undefined;
+     /**
+ ... (6387 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L3716` → after: `L6412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/325.js#L6412) · [Before (L3716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/325.js#L3716)

```diff
-   44925: (ss, ws, Gs) => {
+   53296: (rr, Wr, or) => {
```

#### 4. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L3720-L6324` → after: `L6416-L6692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6416-L6692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/325.js#L6416-L6692) · [Before (L3720-L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/325.js#L3720-L6324)

```diff
-     var us = Gs(41092),
-       ns = Gs(41193),
-       cs = Gs(44917),
-       Es = Gs(44657),
-       Ks = Gs(44803),
-       bs = Gs(44927),
-       os = Gs(44813),
-       Zs = Gs(44603),
-       Us = Gs(42727),
-       Ps = Gs(44539),
-       xs = Gs(44818),
-       qs = Gs(41116),
-       ks = Gs(44935),
-       Qs = Gs(44572);
-     class Ms {
-       get boundingBias() {
- ... (2589 more removed lines; see GitHub link above)
+     const mr = String.raw`import type {
+ 	GameApi,
+ 	Console,
+ 	EntityId,
+ 	Pos,
+ 	LifeformId,
+ 	PlayerId,
+ 	PlayerDbId,
+ 	LifeformBodyPart,
+ 	PlayerAttemptDamageOtherPlayerOpts,
+ 	HittingSoundOverride,
+ 	DamageCause,
+ 	ItemName,
+ 	EnchantmentAttributes,
+ 	EnchantmentPerk,
+ 	EnchantmentTier,
+ ... (261 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/325.js` (Changed code · before: `L6326-L7749` → after: `L6694-L7377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5R6694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-3ad1b719eed290ebaa08d7dde9ff55dcc8b03c0a8709fc0532aad1b3b172feb5) · [After (L6694-L7377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/325.js#L6694-L7377) · [Before (L6326-L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/325.js#L6326-L7749)

```diff
-     function ww() {
-       sw || (sw = !0, (0, Vs.c)("BABYLON.Mesh", is))
-     }(us = is.prototype).o_ ?? (us.o_ = (0, Ls.j)("Mesh", "o_")), (ns = is.prototype).simplify ?? (ns.simplify = (0, Ls.j)("Mesh", "simplify")), (cs = is.prototype).thinInstanceAdd ?? (cs.thinInstanceAdd = (0, Ls.j)("Mesh", "thinInstanceAdd")), (Es = is.prototype).thinInstanceAdd … [truncated]
-   },
-   44917: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => qs
-     });
-     var us = Gs(44511),
-       ns = Gs(41092),
-       cs = Gs(44657),
-       Es = Gs(44391),
-       Ks = Gs(41193),
-       bs = Gs(42727),
-       os = Gs(44513),
-       Zs = Gs(44911),
- ... (1408 more removed lines; see GitHub link above)
+ declare global {
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	const myId: string | null
+ 	/** The position of the code block or press to code board */
+ 	const thisPos: [number, number, number]
+ 	/** The owner of the current custom lobby */
+ 	const lobbyOwnerId: string | null
+ 	const console: Console
+ 	/** Game API */
+ 	const api: GameApi
+ 
+ 	/**
+ 	 * Called every tick, 20 times per second
+ ... (668 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/326.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/326.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a)

#### 1. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L4-L56` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/326.js#L4-L9) · [Before (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/326.js#L4-L56)

```diff
-   44657: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => Ks,
-       e: () => ks,
-       f: () => os,
-       h: () => bs
-     });
-     var us = Gs(44430),
-       ns = Gs(42727),
-       cs = Gs(44572),
-       Es = Gs(44483);
-     class Ks {
-       get IH() {
-         return this._isDisposed
-       }
-       constructor(ss, ws, Gs) {
- ... (37 more removed lines; see GitHub link above)
+   53300: (rr, Wr, or) => {
+     function mr() {
+       return mr = Object.assign ? Object.assign.bind() : function(rr) {
+         for (var Wr = 1; Wr < arguments.length; Wr++) {
+           var or = arguments[Wr];
+           for (var mr in or)({}).hasOwnProperty.call(or, mr) && (rr[mr] = or[mr])
```

#### 2. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L58-L71` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/326.js#L11-L12) · [Before (L58-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/326.js#L58-L71)

```diff
-       }
-       update(ss) {
-         this.create(ss)
-       }
-       updateDirectly(ss, ws, Gs) {
-         let us = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this._buffer && this._updatable && (this._engine.updateDynamicVertexBuffer(this._buffer, ss, us ? ws : ws * Float32Array.BYTES_PER_ELEMENT, Gs ? Gs * this.byteStride : void 0), this._data = 0 === ws && void 0 === Gs ? ss : null)
-       }
-       _increaseReferences() {
-         this._buffer && (this._isAlreadyOwned ? this._buffer.references++ : this._isAlreadyOwned = !0)
-       }
-       dispose() {
-         this._buffer && this._engine._releaseBuffer(this._buffer) && (this._isDisposed = !0, this._data = null, this._buffer = null)
-       }
+         return rr
+       }, mr.apply(null, arguments)
```

#### 3. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L73-L119` → after: `L14-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L14-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/326.js#L14-L114) · [Before (L73-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/326.js#L73-L119)

```diff
-     class bs {
-       get IH() {
-         return this._isDisposed
-       }
-       get instanceDivisor() {
-         return this._instanceDivisor
-       }
-       set instanceDivisor(ss) {
-         const ws = 0 != ss;
-         this._instanceDivisor = ss, ws !== this._instanced && (this._instanced = ws, this._computeHashCode())
-       }
-       get _maxVerticesCount() {
-         const ss = this.getData();
-         return ss ? Array.isArray(ss) ? ss.length / (this.byteStride / 4) - this.byteOffset / 4 : (ss.byteLength - this.byteOffset) / this.byteStride : 0
-       }
-       constructor(ss, ws, Gs, us, ns, Es, Us, Ps, xs, qs) {
- ... (31 more removed lines; see GitHub link above)
+     or.d(Wr, {
+       d: () => Sr,
+       f: () => dr
+     });
+     var xr = !1;
+     try {
+       xr = "undefined" !== typeof localStorage
+     } catch (Br) {}
+     var Vr = "undefined" !== typeof process,
+       Zr = xr && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || Vr && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+ ... (85 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L184-L205` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/326.js#L120) · [Before (L184-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/326.js#L184-L205)

```diff
-       switch (ss) {
-         case bs.UVKind:
-         case bs.UV2Kind:
-         case bs.UV3Kind:
-         case bs.UV4Kind:
-         case bs.UV5Kind:
-         case bs.UV6Kind:
-           return 2;
-         case bs.NormalKind:
-         case bs.PositionKind:
-           return 3;
-         case bs.ColorKind:
-         case bs.ColorInstanceKind:
-         case bs.MatricesIndicesKind:
-         case bs.MatricesIndicesExtraKind:
-         case bs.MatricesWeightsKind:
- ... (6 more removed lines; see GitHub link above)
+       throw new Error("Method '" + rr + "' is not implemented.")
```

#### 5. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L208-L210` → after: `L123-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L123-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/326.js#L123-L148) · [Before (L208-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/326.js#L208-L210)

```diff
-     function Zs(ss) {
-       return ss instanceof Int8Array ? bs.BYTE : ss instanceof Uint8Array ? bs.UNSIGNED_BYTE : ss instanceof Int16Array ? bs.SHORT : ss instanceof Uint16Array ? bs.UNSIGNED_SHORT : ss instanceof Int32Array ? bs.INT : ss instanceof Uint32Array ? bs.UNSIGNED_INT : bs.FLOAT
-     }
+     function gr(rr, Wr) {
+       return function() {
+         for (var or = arguments.length, mr = new Array(or), xr = 0; xr < or; xr++) mr[xr] = arguments[xr];
+         var Vr = Wr.apply(void 0, mr),
+           dr = "string" === typeof Vr ? Vr.slice(0, 80) + "..." : Vr;
+         return Zr.apply(void 0, ["> " + rr].concat(mr)), Zr("< " + dr), Vr
+       }
+     }
+     var Xr = function(rr) {
+         return mr({}, rr.getDefaultCompilerOptions(), {
+           jsx: rr.JsxEmit.React,
+           strict: !0,
+           esModuleInterop: !0,
+           module: rr.ModuleKind.ESNext,
+           suppressOutputPathCheck: !0,
+           skipLibCheck: !0,
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L213-L357` → after: `L151-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L151-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/326.js#L151-L195) · [Before (L213-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/326.js#L213-L357)

```diff
-       return (0, cs.m)(ss)
-     }
- 
-     function Ps(ss, ws, Gs, us, ns, Es, Ks, bs) {
-       (0, cs.h)(ss, ws, Gs, us, ns, Es, Ks, ((ss, ws) => {
-         for (let Gs = 0; Gs < us; Gs++) bs(ss[Gs], ws + Gs)
-       }))
-     }
- 
-     function xs(ss, ws, Gs, us, ns, Es, Ks, bs) {
-       return (0, cs.j)(ss, ws, Gs, us, ns, Es, Ks, bs)
-     }
-     bs._Counter = 0, bs.BYTE = 5120, bs.UNSIGNED_BYTE = 5121, bs.SHORT = 5122, bs.UNSIGNED_SHORT = 5123, bs.INT = 5124, bs.UNSIGNED_INT = 5125, bs.FLOAT = 5126, bs.HALF_FLOAT = 5131, bs.PositionKind = "position", bs.NormalKind = "normal", bs.TangentKind = "tangent", bs.UVKind = " … [truncated]
-     let qs = !1;
- 
-     function ks() {
- ... (129 more removed lines; see GitHub link above)
+       return {
+         args: [],
+         createDirectory: function() {
+           return Rr("createDirectory")
+         },
+         directoryExists: gr("directoryExists", (function(Wr) {
+           return Array.from(rr.keys()).some((function(rr) {
+             return rr.startsWith(Wr)
+           }))
+         })),
+         exit: function() {
+           return Rr("exit")
+         },
+         fileExists: gr("fileExists", (function(Wr) {
+           return rr.has(Wr) || rr.has(nr(Wr))
+         })),
+ ... (29 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L618-L763` → after: `L200-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L200-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/326.js#L200-L218) · [Before (L618-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/326.js#L618-L763)

```diff
-     function Ms(ss, ws) {
-       if (ws) {
-         const {
-           requestAnimationFrame: Gs
-         } = ws;
-         if ("function" === typeof Gs) return Gs(ss)
-       }
-       if ((0, ks.i)()) {
-         const {
-           requestAnimationFrame: Gs
-         } = ws || window;
-         if ("function" === typeof Gs) return Gs(ss)
-       } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(ss);
-       return setTimeout(ss, 16)
-     }
-     class ls {
- ... (130 more removed lines; see GitHub link above)
+     function Er(rr, Wr, or) {
+       var xr = new Map;
+       return {
+         compilerHost: mr({}, rr, {
+           getCanonicalFileName: function(rr) {
+             return rr
+           },
+           getDefaultLibFileName: function() {
+             return "/" + or.getDefaultLibFileName(Wr)
+           },
+           getNewLine: function() {
+             return rr.newLine
+           },
+           getSourceFile: function(mr, Vr) {
+             var Zr, dr;
+             return xr.get(mr) || (dr = or.createSourceFile(mr, rr.readFile(mr), null != (Zr = null != Vr ? Vr : Wr.target) ? Zr : Xr(or).target, !1), xr.set(dr.fileName, dr), dr)
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/326.js` (Changed code · before: `L765-L804` → after: `L220-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075aR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-f0abd810d6f9a6f3023e02288c497c1e1609fac18387e44c67847ee3a26b075a) · [After (L220-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/326.js#L220-L227) · [Before (L765-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/326.js#L765-L804)

```diff
-         } else if (0 !== this._frameHandler) {
-           const ss = this._frameHandler;
-           if (this._frameHandler = 0, (0, ks.i)()) {
-             const {
-               cancelAnimationFrame: ws
-             } = this.getHostWindow() || window;
-             if ("function" === typeof ws) return ws(ss)
-           } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(ss);
-           return clearTimeout(ss)
-         }
-       }
-       lF() {
-         this.onBeginFrameObservable.notifyObservers(this)
-       }
-       ho() {
-         this._frameId++, this.onEndFrameObservable.notifyObservers(this)
- ... (24 more removed lines; see GitHub link above)
+         }),
+         updateFile: function(Wr) {
+           var or = xr.has(Wr.fileName);
+           return rr.writeFile(Wr.fileName, Wr.text), xr.set(Wr.fileName, Wr), or
+         },
+         deleteFile: function(Wr) {
+           var or = xr.has(Wr.fileName);
+           return xr.delete(Wr.fileName), rr.deleteFile(Wr.fileName), or
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/327.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/327.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042)

#### 1. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/327.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/327.js#L2)

```diff
- export const ids = [327, 719];
+ export const ids = [327];
```

#### 2. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4-L32` → after: `L4-L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/327.js#L4-L125586) · [Before (L4-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/327.js#L4-L32)

```diff
-   44377: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => us
-     });
-     class us {
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? us.ShadersRepository : us.ShadersRepositoryWGSL
-       }
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? us.ShadersStore : us.ShadersStoreWGSL
-       }
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? us.IncludesShadersStore : us.IncludesShadersStoreWGSL
-       }
-     }
-     us.ShadersRepository = "src/Shaders/", us.ShadersStore = {}, us.IncludesShadersStore = {}, us.ShadersRepositoryWGSL = "src/ShadersWGSL/", us.ShadersStoreWGSL = {}, us.IncludesShadersStoreWGSL = {}
- ... (13 more removed lines; see GitHub link above)
+   53320: (rr, Wr, or) => {
+     var mr = "/index.js",
+       xr = {};
+     (rr => {
+       var Wr = Object.defineProperty,
+         xr = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (rr, or) => {
+           for (var mr in or) Wr(rr, mr, {
+             get: or[mr],
+             enumerable: !0
+           })
+         }),
+         Vr = {};
+       xr(Vr, {
+         ANONYMOUS: () => Y4,
+         AccessFlags: () => gV,
+         AssertionLevel: () => Ko,
+ ... (125567 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/328.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/328.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81)

#### 1. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/328.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/328.js#L4)

```diff
-   44572: (ss, ws, Gs) => {
+   53611: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/328.js#L6) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/328.js#L6-L12)

```diff
-       b: () => Ps,
-       e: () => Us,
-       h: () => bs,
-       i: () => xs,
-       j: () => os,
-       m: () => Ks,
-       q: () => Zs
+       collectImportedWorldCodePluginNames: () => gr
```

#### 3. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L14-L451` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/328.js#L8-L11) · [Before (L14-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/328.js#L14-L451)

```diff
-     var us = Gs(42727),
-       ns = Gs(44575);
- 
-     function cs(ss, ws, Gs, us) {
-       switch (ws) {
-         case 5120: {
-           let ws = ss.getInt8(Gs);
-           return us && (ws = Math.max(ws / 127, -1)), ws
-         }
-         case 5121: {
-           let ws = ss.getUint8(Gs);
-           return us && (ws /= 255), ws
-         }
-         case 5122: {
-           let ws = ss.getInt16(Gs, !0);
-           return us && (ws = Math.max(ws / 32767, -1)), ws
- ... (422 more removed lines; see GitHub link above)
+     var mr = or(3945),
+       xr = or(40667),
+       Vr = or(53320),
+       Zr = or.n(Vr);
```

#### 4. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L454-L538` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/328.js#L14-L22) · [Before (L454-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/328.js#L454-L538)

```diff
-       ss.processor && ss.processor.initializeShaders && ss.processor.initializeShaders(ss.processingContext)
-     }
- 
-     function Ds(ss, ws, Gs, us) {
-       ws.processor?.preProcessShaderCode && (ss = ws.processor.preProcessShaderCode(ss, ws.isFragment)), Hs(ss, ws, (ss => {
-         ws.processCodeAfterIncludes && (ss = ws.processCodeAfterIncludes(ws.isFragment ? "fragment" : "vertex", ss, ws.defines));
-         const ns = function(ss, ws, Gs) {
-           let us = function(ss, ws) {
-             if (ws.processor?.noPrecision) return ss;
-             const Gs = ws.shouldUseHighPrecisionShader; - 1 === ss.indexOf("precision highp float") ? ss = Gs ? "precision highp float;\n" + ss : "precision mediump float;\n" + ss : Gs || (ss = ss.replace("precision highp float", "precision mediump float"));
-             return ss
-           }(ss, ws);
-           if (!ws.processor) return us;
-           if (0 === ws.processor.shaderLanguage && -1 !== us.indexOf("#version 3") && (us = us.replace("#version 300 es", ""), !ws.processor.parseGLES3)) return us;
-           const ns = ws.defines,
-             cs = Bs(ws, Gs);
- ... (69 more removed lines; see GitHub link above)
+       return Zr().isImportDeclaration(rr) && Zr().isStringLiteral(rr.moduleSpecifier) && function(rr) {
+         const Wr = rr.importClause;
+         if (!Wr) return !0;
+         if (Wr.isTypeOnly) return !1;
+         const or = Wr.namedBindings;
+         return !(or && !Zr().isNamespaceImport(or)) || !!Wr.name || or.elements.some((rr => !rr.isTypeOnly))
+       }(rr) || Zr().isExportDeclaration(rr) && rr.moduleSpecifier && Zr().isStringLiteral(rr.moduleSpecifier) && function(rr) {
+         return !rr.isTypeOnly && (!rr.exportClause || !Zr().isNamedExports(rr.exportClause) || 0 === rr.exportClause.elements.length || rr.exportClause.elements.some((rr => !rr.isTypeOnly)))
+       }(rr) ? rr.moduleSpecifier.text : Zr().isImportEqualsDeclaration(rr) && !rr.isTypeOnly && Zr().isExternalModuleReference(rr.moduleReference) && rr.moduleReference.expression && Zr().isStringLiteral(rr.moduleReference.expression) ? rr.moduleReference.expression.text : Zr().i … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L542-L787` → after: `L26-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L26-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/328.js#L26-L37) · [Before (L542-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/328.js#L542-L787)

```diff
-       for (; ss.canRead;) {
-         ss.lineIndex++;
-         const ns = ss.currentLine;
-         if (ns.indexOf("#") >= 0) {
-           const us = gs.exec(ns);
-           if (us && us.length) {
-             switch (us[0]) {
-               case "#ifdef": {
-                 const us = new cs;
-                 ws.children.push(us);
-                 const Es = zs(ns, 6);
-                 us.children.push(Es), Os(ss, us, Es, Gs);
-                 break
-               }
-               case "#else":
-               case "#elif":
- ... (230 more removed lines; see GitHub link above)
+       if (!Wr.startsWith("./") && !Wr.startsWith("../")) return;
+       const xr = ((rr.includes("/") ? rr.slice(0, rr.lastIndexOf("/") + 1) : "") + Wr).split("/"),
+         Vr = [];
+       for (const mr of xr)
+         if ("" !== mr && "." !== mr)
+           if (".." !== mr) Vr.push(mr);
+           else {
+             if (0 === Vr.length) return;
+             Vr.pop()
+           } const Zr = Vr.join("/");
+       for (const dr of [Zr, `${Zr}.ts`, `${Zr}.js`])
+         if (dr in or && !(0, mr.m)(dr)) return dr
```

#### 6. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L791-L1013` → after: `L41-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L41-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/328.js#L41-L57) · [Before (L791-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/328.js#L791-L1013)

```diff
-       let ws = "",
-         Gs = ss.firstChild;
-       for (; Gs;) 3 === Gs.nodeType && (ws += Gs.textContent), Gs = Gs.nextSibling;
-       return ws
-     }
-     Gs.d(ws, {
-       e: () => Es,
-       f: () => cs,
-       h: () => ns,
-       i: () => us
-     })
-   },
-   44562: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => us,
-       f: () => ns,
- ... (207 more removed lines; see GitHub link above)
+       const Wr = new Set,
+         or = (0, xr.c)(rr);
+       if (!or) return [];
+       const mr = [or],
+         Vr = new Set;
+       for (; mr.length > 0;) {
+         const or = mr.pop();
+         if (!or || Vr.has(or)) continue;
+         Vr.add(or);
+         const gr = Zr().createSourceFile(or, rr[or], Zr().ScriptTarget.Latest, !1),
+           Xr = gr => {
+             const nr = dr(gr),
+               Sr = nr ? (0, xr.u)(nr) : null;
+             if (Sr) Wr.add(Sr);
+             else if (nr) {
+               const Wr = Rr(or, nr, rr);
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L1015-L1050` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/328.js#L59) · [Before (L1015-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/328.js#L1015-L1050)

```diff
-           }
-           Ds()
-         }
-         return ks
-       },
-       Ds = (ss, ws, Gs, us, ns) => {
-         const Es = new FileReader,
-           Ks = {
-             onCompleteObservable: new cs.b,
-             abort: () => Es.abort()
-           };
-         return Es.onloadend = () => Ks.onCompleteObservable.notifyObservers(Ks), ns && (Es.onerror = () => {
-           ns(new ls(`Unable to read ${ss.name}`, ss))
-         }), Es.onload = ss => {
-           ws(ss.target.result)
-         }, Gs && (Es.onprogress = Gs), us ? Es.readAsArrayBuffer(ss) : Es.readAsText(ss), Ks
- ... (20 more removed lines; see GitHub link above)
+             Zr().forEachChild(gr, Xr)
```

#### 8. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L1052-L1258` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/328.js#L61) · [Before (L1052-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/328.js#L1052-L1258)

```diff
-           try {
-             const ss = ns ? Bs(Zs) : Hs(Zs);
-             ws(ss, void 0, qs)
-           } catch (Ks) {
-             bs ? bs(void 0, Ks) : Ps.c.Error(Ks.message || "Failed to parse the Data URL")
-           }
-           return xs.b.SetImmediate((() => {
-             ss.onCompleteObservable.notifyObservers(ss)
-           })), ss
-         }
-         return Fs(Zs, ((ss, Gs) => {
-           ws(ss, Gs?.responseURL, Gs?.getResponseHeader("content-type"))
-         }), Gs, us, ns, bs ? ss => {
-           bs(ss.request, new Qs(ss.message, ss.request))
-         } : void 0, os)
-       },
- ... (191 more removed lines; see GitHub link above)
+         Xr(gr)
```

#### 9. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L1260-L1283` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/328.js#L63) · [Before (L1260-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/328.js#L1260-L1283)

```diff
-       const Es = new Uint32Array(2048),
-         Ks = new Uint32Array(64),
-         bs = new Uint32Array(64);
-       for (let us = 1; us < 1024; ++us) {
-         let ss = us << 13,
-           ws = 0;
-         for (; 0 === (8388608 & ss);) ss <<= 1, ws -= 8388608;
-         ss &= -8388609, ws += 947912704, Es[us] = ss | ws
-       }
-       for (let us = 1024; us < 2048; ++us) Es[us] = 939524096 + (us - 1024 << 13);
-       for (let us = 1; us < 31; ++us) Ks[us] = us << 23;
-       Ks[31] = 1199570944, Ks[32] = 2147483648;
-       for (let us = 33; us < 63; ++us) Ks[us] = 2147483648 + (us - 32 << 23);
-       Ks[63] = 3347054592;
-       for (let us = 1; us < 64; ++us) 32 !== us && (bs[us] = 1024);
-       return us = {
- ... (8 more removed lines; see GitHub link above)
+       return [...Wr].sort()
```

#### 10. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L1325-L1357` → after: `L66-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L66-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/328.js#L66-L69) · [Before (L1325-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/328.js#L1325-L1357)

```diff
-   44398: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => ns,
-       d: () => Es
-     });
-     let us = [];
-     class ns {
-       static SetImmediate(ss) {
-         0 === us.length && setTimeout((() => {
-           const ss = us;
-           us = [];
-           for (const ws of ss) ws()
-         }), 1), us.push(ss)
-       }
-     }
- 
- ... (17 more removed lines; see GitHub link above)
+   53363: rr => {
+     function Wr(rr) {
+       var Wr = new Error("Cannot find module '" + rr + "'");
+       throw Wr.code = "MODULE_NOT_FOUND", Wr
```

#### 11. `bundles/bloxd.io/chunks/js/328.js` (Changed code · before: `L1360-L1509` → after: `L73-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-c86b71f4680b934fc9f1c986e9bea6377db94d5166c32d6e6df8f5e29184fe81) · [After (L73-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/328.js#L73-L79) · [Before (L1360-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/328.js#L1360-L1509)

```diff
-   44558: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => us
-     });
-     class us {
-       constructor() {
-         this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
-       }
-       static get IsCustomRequestAvailable() {
-         return Object.keys(us.CustomRequestHeaders).length > 0 || us.CustomRequestModifiers.length > 0
-       }
-       static _CleanUrl(ss) {
-         return ss = (ss = ss.replace("file:http:", "http:")).replace("file:https:", "https:")
-       }
-       static _ShouldSkipRequestModifications(ss) {
-         return us.SkipRequestModificationForBabylonCDN && (ss.includes("preview.babylonjs.com") || ss.includes("cdn.babylonjs.com"))
- ... (134 more removed lines; see GitHub link above)
+   53351: () => {},
+   53336: () => {},
+   53366: () => {},
+   53348: () => {},
+   53343: () => {},
+   53328: () => {},
+   53355: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/329.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/329.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab)

#### 1. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/329.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/329.js#L4-L6)

```diff
-   44610: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => cs
+   53389: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       default: () => lr
```

#### 2. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L8-L46` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/329.js#L8-L18) · [Before (L8-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/329.js#L8-L46)

```diff
-     var us = Gs(42727),
-       ns = Gs(41135);
-     class cs {
-       static Instantiate(ss) {
-         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[ss]) return this.RegisteredExternalClasses[ss];
-         const ws = (0, ns.b)(ss);
-         if (ws) return ws;
-         us.c.Warn(ss + " not found, you may have missed an import.");
-         const Gs = ss.split(".");
-         let cs = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
-         for (let us = 0, ns = Gs.length; us < ns; us++) cs = cs[Gs[us]];
-         return "function" !== typeof cs ? null : cs
-       }
-     }
-     cs.RegisteredExternalClasses = {}
-   },
- ... (23 more removed lines; see GitHub link above)
+     var mr = or(68),
+       xr = or(6925),
+       Vr = or(2016),
+       Zr = or(1247),
+       dr = or.n(Zr),
+       Rr = or(1733),
+       gr = or(1329),
+       Xr = or(6901),
+       nr = or(6916),
+       Sr = or(6920),
+       Er = or(1425);
```

#### 3. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L49-L51` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/329.js#L21) · [Before (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/329.js#L49-L51)

```diff
-       const ws = Es(ss),
-         Gs = Ks(ss);
-       return ws - ss > ss - Gs ? Gs : ws
+       return rr.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
```

#### 4. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L54-L59` → after: `L25-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/329.js#L25-L27) · [Before (L54-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/329.js#L54-L59)

```diff
-     function Es(ss) {
-       return ss--, ss |= ss >> 1, ss |= ss >> 2, ss |= ss >> 4, ss |= ss >> 8, ss |= ss >> 16, ++ss
-     }
- 
-     function Ks(ss) {
-       return ss |= ss >> 1, ss |= ss >> 2, ss |= ss >> 4, ss |= ss >> 8, (ss |= ss >> 16) - (ss >> 1)
+     function Nr(rr, Wr) {
+       const or = Br(rr).replace(/"/g, "&quot;");
+       return `<button type="button" class="DocsCopyButton ${Wr}" title="${or}" aria-label="${or}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L63-L72` → after: `L31-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L31-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/329.js#L31-L44) · [Before (L63-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/329.js#L63-L72)

```diff
-       let Gs;
-       switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
-         case 1:
-           Gs = Ks(ss);
-           break;
-         case 2:
-           Gs = cs(ss);
-           break;
-         default:
-           Gs = Es(ss)
+       const or = [],
+         mr = rr.toLowerCase(),
+         xr = Wr.toLowerCase();
+       let Vr = 0;
+       for (; Vr < rr.length;) {
+         const Zr = mr.indexOf(xr, Vr);
+         if (-1 === Zr) {
+           or.push(rr.slice(Vr));
+           break
+         }
+         Zr > Vr && or.push(rr.slice(Vr, Zr)), or.push((0, Er.jsx)("mark", {
+           className: "DocsHighlight",
+           children: rr.slice(Zr, Zr + Wr.length)
+         }, Zr)), Vr = Zr + Wr.length
```

#### 6. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L74` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/329.js#L46) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/329.js#L74)

```diff
-       return Math.min(Gs, ws)
+       return or
```

#### 7. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L76-L235` → after: `L48-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L48-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/329.js#L48-L277) · [Before (L76-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/329.js#L76-L235)

```diff
-     Gs.d(ws, {
-       b: () => Ks,
-       e: () => bs,
-       h: () => us,
-       k: () => ns,
-       o: () => cs
-     })
-   },
-   44603: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => Cs,
-       g: () => gs,
-       h: () => Ms,
-       i: () => ls
-     });
-     var us, ns = Gs(41119),
- ... (144 more removed lines; see GitHub link above)
+     var zr = or(1644),
+       Dr = or(1618),
+       pr = or(40720),
+       Kr = or(40722);
+     const Lr = {
+         clientOptions: {
+           tabStep: "docsClientOptionsTab",
+           tabText: "codeEditor:tutorialClientOptionsTab",
+           pageStep: "docsClientOptions",
+           pageText: "codeEditor:tutorialClientOptions"
+         },
+         apiReference: {
+           tabStep: "docsApiReferenceTab",
+           tabText: "codeEditor:tutorialApiReferenceTab",
+           pageStep: "docsApiReference",
+           pageText: "codeEditor:tutorialApiReference"
+ ... (214 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/329.js` (Changed code · before: `L237-L613` → after: `L279-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452abR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d6edeacb7e6ab4aa27b279913602c4d078507bbd3f7d578f5144ffa164b452ab) · [After (L279-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/329.js#L279-L423) · [Before (L237-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/329.js#L237-L613)

```diff
-         }))
-       }
-       static GetAssetUrl(ss) {
-         if (!ss) return "";
-         if (us.AssetBaseUrl && ss.startsWith(us._DefaultAssetsUrl)) {
-           const ws = us.AssetBaseUrl.endsWith("/") ? us.AssetBaseUrl.slice(0, -1) : us.AssetBaseUrl;
-           return ss.replace(us._DefaultAssetsUrl, ws)
-         }
-         return ss
-       }
-       static GetBabylonScriptURL(ss, ws) {
-         if (!ss) return "";
-         if (ss.startsWith(us._DefaultCdnUrl))
-           if (us.ScriptBaseUrl) {
-             const ws = us.ScriptBaseUrl.endsWith("/") ? us.ScriptBaseUrl.slice(0, -1) : us.ScriptBaseUrl;
-             ss = ss.replace(us._DefaultCdnUrl, ws)
- ... (361 more removed lines; see GitHub link above)
+         }), [Ar, gW]);
+         const XW = Object.values(Lr).find((rr => (null === rr || void 0 === rr ? void 0 : rr.pageStep) === Hr));
+         return (0, Er.jsx)(pr.g, {
+           tutorial: "docsOverview",
+           step: null !== (lr = null === XW || void 0 === XW ? void 0 : XW.pageStep) && void 0 !== lr ? lr : "docsPanel",
+           text: Pr(null !== (Qr = null === XW || void 0 === XW ? void 0 : XW.pageText) && void 0 !== Qr ? Qr : "codeEditor:tutorialDocsPanel"),
+           enabled: Cr,
+           placement: "left",
+           onPrevious: XW ? void 0 : ar,
+           children: (0, Er.jsxs)("div", {
+             className: "DocsPanel",
+             ref: wr,
+             children: [(0, Er.jsx)("div", {
+               className: "DocsPanelHeader",
+               "data-panel-drag": !0,
+               children: (0, Er.jsx)("span", {
+ ... (129 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/330.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/330.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2)

#### 1. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/330.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/330.js#L4-L6)

```diff
-   44935: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => us
+   53598: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       openSeasonPassRewardsCreditedPopup: () => Zr
```

#### 2. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L8-L738` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/330.js#L8-L10) · [Before (L8-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/330.js#L8-L738)

```diff
-     let us = !1
-   },
-   44504: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => qs
-     });
-     var us = Gs(44511),
-       ns = Gs(44513),
-       cs = Gs(41119),
-       Es = Gs(41092),
-       Ks = Gs(41116),
-       bs = Gs(41901),
-       os = Gs(44526);
-     class Zs {
-       get wrapU() {
-         return this._wrapU
- ... (715 more removed lines; see GitHub link above)
+     var mr = or(1604),
+       xr = or(1613),
+       Vr = or(1425);
```

#### 3. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L741-L1218` → after: `L13-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L13-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/330.js#L13-L32) · [Before (L741-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/330.js#L741-L1218)

```diff
-       let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const us = ss.getInternalTexture();
-       if (!us) return null;
-       const ns = ss._readPixelsSync(ws, Gs);
-       return ns ? qs(ns, ss.getSize(), us.invertY) : null
-     }
-     async function Qs(ss) {
-       let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const us = ss.getInternalTexture();
-       if (!us) return null;
-       const ns = await ss.readPixels(ws, Gs);
-       return ns ? qs(ns, ss.getSize(), us.invertY) : null
-     }
-     var Ms = Gs(44935),
- ... (462 more removed lines; see GitHub link above)
+       mr.NotificationProvider.showCustomPopup({
+         body: Wr => (0, Vr.jsx)(xr.j, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: Wr
+           },
+           children: (0, Vr.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: rr.map((rr => {
+               let {
+                 name: Wr,
+                 amount: or
+               } = rr;
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/330.js` (Changed code · before: `L1220-L1289` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-264c044cdbb36fbe4b454ffbce72e05a4f267ce6cee6d89177cdfe10598ed0e2) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/330.js#L34-L36) · [Before (L1220-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/330.js#L1220-L1289)

```diff
-         })(), ss.SerializeBuffers = !0, ss.ForceSerializeBuffers = !1, ss.OnTextureLoadErrorObservable = new cs.b, ss._SerializeInternalTextureUniqueId = !1, ss._CubeTextureParser = (ss, ws, Gs) => {
-           throw (0, os.n)("CubeTexture")
-         }, ss._CreateMirror = (ss, ws, Gs, us) => {
-           throw (0, os.n)("MirrorTexture")
-         }, ss._CreateRenderTargetTexture = (ss, ws, Gs, us, ns) => {
-           throw (0, os.n)("RenderTargetTexture")
-         }, ss.NEAREST_SAMPLINGMODE = 1, ss.NEAREST_NEAREST_MIPLINEAR = 8, ss.BILINEAR_SAMPLINGMODE = 2, ss.LINEAR_LINEAR_MIPNEAREST = 11, ss.TRILINEAR_SAMPLINGMODE = 3, ss.LINEAR_LINEAR_MIPLINEAR = 3, ss.NEAREST_NEAREST_MIPNEAREST = 4, ss.NEAREST_LINEAR_MIPNEAREST = 5, ss.NEAREST … [truncated]
-       })(),
-       ms = !1;
- 
-     function gs() {
-       ms || (ms = !0, (0, bs.c)("BABYLON.Texture", Cs), ls.b._TextureParser = Cs.Parse)
-     }
-   },
-   44526: (ss, ws, Gs) => {
-     Gs.d(ws, {
- ... (54 more removed lines; see GitHub link above)
+         }),
+         unlockPointerKey: "seasonPassRewardsCredited"
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/331.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/331.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430)

#### 1. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/331.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/331.js#L4)

```diff
-   44759: (ss, ws, Gs) => {
+   53613: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/331.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/331.js#L6-L7)

```diff
-       d: () => Es,
-       g: () => Ks
+       ensureLocalBloxdTypes: () => zr
```

#### 3. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L9-L15` → after: `L8-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L8-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/331.js#L8-L42) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/331.js#L9-L15)

```diff
-     var us = Gs(42727),
-       ns = Gs(44535),
-       cs = Gs(44732),
-       Es = {};
-     class Ks {
-       constructor(ss) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = ss, this.checkInputs = () => {}
+     var mr = or(6953),
+       xr = or(53298),
+       Vr = or(53296),
+       Zr = or(40653),
+       dr = or(40667),
+       Rr = or(40681);
+     const gr = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
+ 
+     function Xr(rr) {
+       return rr.replace(/^\//, "")
+     }
+ 
+     function nr(rr) {
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L17-L19` → after: `L44-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L44-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/331.js#L44-L59) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/331.js#L17-L19)

```diff
-       add(ss) {
-         const ws = ss.getSimpleName();
-         this.attached[ws] ? us.c.Warn("camera input of type " + ws + " already exists on camera") : (this.attached[ws] = ss, ss.camera = this.camera, ss.checkInputs && (this.checkInputs = this._addCheckInputs(ss.checkInputs.bind(ss))), this.attachedToElement && ss.attachControl(t … [truncated]
+       return or
+     }
+     async function Nr(rr, Wr, or) {
+       const mr = nr(Wr),
+         xr = await (0, Rr.h)(rr, mr);
+       if (!xr) return;
+       const Vr = new Set([Sr(Wr), "package.json"]);
+       if (or)
+         for (const Rr of Object.keys(Wr.files)) Vr.add(Rr);
+       const Zr = await Br(xr),
+         dr = new Set;
+       for (const nr of Zr) {
+         if (Vr.has(nr)) continue;
+         await (0, Rr.C)(rr, `${mr}/${nr}`);
+         const Wr = nr.split("/");
+         for (let rr = 1; rr < Wr.length; rr++) dr.add(Wr.slice(0, rr).join("/"))
```

#### 5. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L21-L92` → after: `L61-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L61-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/331.js#L61-L66) · [Before (L21-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/331.js#L21-L92)

```diff
-       remove(ss) {
-         for (const ws in this.attached) {
-           const Gs = this.attached[ws];
-           if (Gs === ss) return Gs.detachControl(), Gs.camera = null, delete this.attached[ws], void this.rebuildInputCheck()
-         }
-       }
-       removeByType(ss) {
-         for (const ws in this.attached) {
-           const Gs = this.attached[ws];
-           Gs.getClassName() === ss && (Gs.detachControl(), Gs.camera = null, delete this.attached[ws], this.rebuildInputCheck())
-         }
-       }
-       _addCheckInputs(ss) {
-         const ws = this.checkInputs;
-         return () => {
-           ws(), ss()
- ... (56 more removed lines; see GitHub link above)
+       const gr = [...dr].sort(((rr, Wr) => Wr.split("/").length - rr.split("/").length));
+       for (const nr of gr) try {
+         await (0, Rr.C)(rr, `${mr}/${nr}`)
+       } catch (Xr) {
+         if (Xr instanceof DOMException && "InvalidModificationError" === Xr.name) continue;
+         throw Xr
```

#### 6. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L438-L441` → after: `L70-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L70-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/331.js#L70-L94) · [Before (L438-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/331.js#L438-L441)

```diff
-     function gs(ss, ws, Gs) {
-       let us = "";
-       for (const ns of ss) us += ns;
-       return new Cs(us, ws, null, Gs, ss)
+     function Ur(rr) {
+       const Wr = {
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       };
+       for (const mr of Object.values(Zr.e)) Wr[mr.specifier] = [`.${mr.typesVfsPath}`];
+       const or = [];
+       for (const mr of rr)
+         for (const rr of Object.keys(mr.files)) or.push(Xr((0, dr.x)(mr.name, rr)));
+       return JSON.stringify({
+         compilerOptions: {
+           allowJs: !0,
+           checkJs: !1,
+           strict: !1,
+           module: "ESNext",
+           moduleResolution: "bundler",
+           target: "ES2015",
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/331.js` (Changed code · before: `L443-L450` → after: `L96-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1efd48ecff22baae80c09acf11e04e22425b4909c43d7968e470212d1c205430) · [After (L96-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/331.js#L96-L107) · [Before (L443-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/331.js#L443-L450)

```diff
- 
-     function rs(ss, ws) {
-       let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-         us = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-       const ns = ws.useDelayedTextureLoading;
-       ws.useDelayedTextureLoading = !1;
-       const cs = new Cs(ss, ws, null, !1, null, null, null, void 0, !0, Gs, us);
-       return ws.useDelayedTextureLoading = ns, cs
+     async function zr(rr) {
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+       const or = new Set(Wr.map((rr => rr.name))),
+         Sr = Object.values(Zr.e).flatMap((Wr => {
+           const mr = Xr(Wr.typesVfsPath),
+             xr = `${nr(Wr)}/package.json`;
+           return [...or.has(Wr.name) ? Object.entries(Wr.files).map((or => {
+             let [mr, xr] = or;
+             return (0, Rr.J)(rr, Xr((0, dr.x)(Wr.name, mr)), xr)
+           })) : [], (0, Rr.J)(rr, mr, Wr.types), (0, Rr.J)(rr, xr, Er(Wr))]
+         }));
+       await Promise.all([(0, Rr.J)(rr, "node_modules/@bloxd/index.d.ts", mr.default), (0, Rr.J)(rr, "node_modules/@bloxd/globals.d.ts", Vr.c), (0, Rr.J)(rr, "node_modules/@bloxd/lib.d.ts", xr.b), (0, Rr.J)(rr, "node_modules/@bloxd/package.json", gr), (0, Rr.J)(rr, "tsconfig.json" … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/332.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/332.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1)

#### 1. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/332.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/332.js#L4)

```diff
-   44716: (ss, ws, Gs) => {
+   53788: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L8-L51` → after: `L8-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L8-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/332.js#L8-L132) · [Before (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/332.js#L8-L51)

```diff
-     var us = Gs(44511),
-       ns = Gs(44513),
-       cs = Gs(41092),
-       Es = Gs(44724),
-       Ks = Gs(44759),
-       bs = Gs(44695),
-       os = Gs(44603);
-     let Zs = (() => {
-       var ss;
-       let ws, Gs, Es, Ks, Zs, Us, Ps, xs, qs, ks, Qs, Ms = [],
-         ls = [],
-         Cs = [],
-         ms = [],
-         gs = [],
-         rs = [],
-         Ds = [],
- ... (28 more removed lines; see GitHub link above)
+     var mr = or(41374),
+       xr = or(41396),
+       Vr = or(41368),
+       Zr = or(41379),
+       dr = or(41457);
+     class Rr {
+       constructor(rr, Wr, or, mr) {
+         this.name = rr, this.worldAxisForNormal = Wr, this.worldAxisForFileX = or, this.worldAxisForFileY = mr
+       }
+     }
+     class gr {
+       static _NearestPow2Floor(rr) {
+         return rr <= 1 ? 1 : 1 << Math.floor(Math.log2(rr))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(rr) {
+         if (!rr.isCube) return null;
+ ... (109 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L53-L724` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/332.js#L134-L136) · [Before (L53-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/332.js#L53-L724)

```diff
-               } else if (-1 !== this.keysUp.indexOf(Gs.keyCode) || -1 !== this.keysDown.indexOf(Gs.keyCode) || -1 !== this.keysLeft.indexOf(Gs.keyCode) || -1 !== this.keysRight.indexOf(Gs.keyCode) || -1 !== this.keysUpward.indexOf(Gs.keyCode) || -1 !== this.keysDownward.indexOf(G … [truncated]
-               const ws = this._keys.indexOf(Gs.keyCode);
-               ws >= 0 && this._keys.splice(ws, 1), ss || Gs.preventDefault()
-             }
-           })))
-         }
-         detachControl() {
-           this._scene && (this._onKeyboardObserver && this._scene.onKeyboardObservable.remove(this._onKeyboardObserver), this._onCanvasBlurObserver && this._engine.onCanvasBlurObservable.remove(this._onCanvasBlurObserver), this._onKeyboardObserver = null, this._onCanvasBlurObserv … [truncated]
-         }
-         checkInputs() {
-           if (this._onKeyboardObserver) {
-             const ss = this.camera,
-               ws = ss.movement.input,
-               Gs = ws.getEntry("keyboard", "translate"),
-               us = ws.getEntry("keyboard", "rotate"),
-               ns = us?.sensitivity ?? 1,
- ... (656 more removed lines; see GitHub link above)
+               } else zr = (0, xr.d)(zr, 0, Kr), Dr = (0, xr.d)(Dr, 0, Kr), pr = (0, xr.d)(pr, 0, Kr);
+               const Lr = new dr.d(zr, Dr, pr);
+               mr.addLight(Sr, Lr, Ur), Rr += Ur, Nr += gr
```

#### 4. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L726` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/332.js#L138) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/332.js#L726)

```diff
-             this._pointerPressed.length = 0, this._offsetX = null, this._offsetY = null
+             Er += Xr
```

#### 5. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L729-L753` → after: `L141-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L141-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/332.js#L141-L201) · [Before (L729-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/332.js#L729-L753)

```diff
-         checkInputs() {
-           if (null === this._offsetX || null === this._offsetY) return;
-           if (0 === this._offsetX && 0 === this._offsetY) return;
-           const ss = this.camera,
-             ws = ss.movement.input,
-             Gs = ws.getEntry("touch", "rotate"),
-             us = ws.getEntry("touch", "translate"),
-             ns = ss._calculateHandednessMultiplier(),
-             Es = this.singleFingerRotate && 1 === this._pointerPressed.length || !this.singleFingerRotate && this._pointerPressed.length > 1;
-           if (Gs) {
-             const ws = Gs.sensitivity ?? 1 / this.touchAngularSensibility;
-             ss.cameraRotation.y = this._offsetX * ns * ws, Es && (ss.cameraRotation.x = -this._offsetY * ns * ws)
-           }
-           if (!Es && us) {
-             const ws = ss._computeLocalCameraSpeed(),
-               Gs = us.sensitivity ?? (0 !== this.touchMoveSensibility ? 1 / this.touchMoveSensibility : 0),
- ... (9 more removed lines; see GitHub link above)
+         const Er = 6 * (4 * Math.PI) / 6 / Rr;
+         return mr.scaleInPlace(Er), mr.convertIncidentRadianceToIrradiance(), mr.convertIrradianceToLambertianRadiance(), Vr.d.FromHarmonics(mr)
+       }
+     }
+     gr._FileFaces = [new Rr("right", new mr.j(1, 0, 0), new mr.j(0, 0, -1), new mr.j(0, -1, 0)), new Rr("left", new mr.j(-1, 0, 0), new mr.j(0, 0, 1), new mr.j(0, -1, 0)), new Rr("up", new mr.j(0, 1, 0), new mr.j(1, 0, 0), new mr.j(0, 0, 1)), new Rr("down", new mr.j(0, -1, 0), ne … [truncated]
+   },
+   53783: (rr, Wr, or) => {
+     or.d(Wr, {
+       DDSTools: () => Br
+     });
+     var mr = or(41396),
+       xr = or(41230),
+       Vr = or(53788),
+       Zr = or(41488);
+     const dr = 131072,
+       Rr = 131072;
+ ... (45 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L797-L798` → after: `L204-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L204-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/332.js#L204-L213) · [Before (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/332.js#L797-L798)

```diff
-       addKeyboard() {
-         return this.add(new Zs), this
+       static _GetHalfFloatAsFloatRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr) {
+         const dr = new Float32Array(mr),
+           Rr = new Uint16Array(xr, or);
+         let gr = 0;
+         for (let Xr = 0; Xr < Wr; Xr++)
+           for (let Wr = 0; Wr < rr; Wr++) {
+             const or = 4 * (Wr + Xr * rr);
+             dr[gr] = (0, Zr.b)(Rr[or]), dr[gr + 1] = (0, Zr.b)(Rr[or + 1]), dr[gr + 2] = (0, Zr.b)(Rr[or + 2]), Br.StoreLODInAlphaChannel ? dr[gr + 3] = Vr : dr[gr + 3] = (0, Zr.b)(Rr[or + 3]), gr += 4
+           }
+         return dr
```

#### 7. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L800-L802` → after: `L215-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L215-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/332.js#L215-L227) · [Before (L800-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/332.js#L800-L802)

```diff
-       addMouse() {
-         let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         return this._mouseInput || (this._mouseInput = new xs(ss), this.add(this._mouseInput)), this
+       static _GetHalfFloatRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr) {
+         if (Br.StoreLODInAlphaChannel) {
+           const dr = new Uint16Array(mr),
+             Rr = new Uint16Array(xr, or);
+           let gr = 0;
+           for (let or = 0; or < Wr; or++)
+             for (let Wr = 0; Wr < rr; Wr++) {
+               const mr = 4 * (Wr + or * rr);
+               dr[gr] = Rr[mr], dr[gr + 1] = Rr[mr + 1], dr[gr + 2] = Rr[mr + 2], dr[gr + 3] = (0, Zr.d)(Vr), gr += 4
+             }
+           return dr
+         }
+         return new Uint16Array(xr, or, mr)
```

#### 8. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L804-L805` → after: `L229-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L229-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/332.js#L229-L241) · [Before (L804-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/332.js#L804-L805)

```diff
-       removeMouse() {
-         return this._mouseInput && this.remove(this._mouseInput), this
+       static _GetFloatRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr) {
+         if (Br.StoreLODInAlphaChannel) {
+           const Zr = new Float32Array(mr),
+             dr = new Float32Array(xr, or);
+           let Rr = 0;
+           for (let or = 0; or < Wr; or++)
+             for (let Wr = 0; Wr < rr; Wr++) {
+               const mr = 4 * (Wr + or * rr);
+               Zr[Rr] = dr[mr], Zr[Rr + 1] = dr[mr + 1], Zr[Rr + 2] = dr[mr + 2], Zr[Rr + 3] = Vr, Rr += 4
+             }
+           return Zr
+         }
+         return new Float32Array(xr, or, mr)
```

#### 9. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L807-L808` → after: `L243-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L243-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/332.js#L243-L249) · [Before (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/332.js#L807-L808)

```diff
-       addMouseWheel() {
-         return this._mouseWheelInput || (this._mouseWheelInput = new Ms, this.add(this._mouseWheelInput)), this
+       static _GetFloatAsHalfFloatRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr) {
+         const dr = new Uint16Array(mr),
+           Rr = new Float32Array(xr, or);
+         let gr = 0;
+         for (let Xr = 0; Xr < Wr; Xr++)
+           for (let Wr = 0; Wr < rr; Wr++) dr[gr] = (0, Zr.d)(Rr[gr]), dr[gr + 1] = (0, Zr.d)(Rr[gr + 1]), dr[gr + 2] = (0, Zr.d)(Rr[gr + 2]), Br.StoreLODInAlphaChannel ? dr[gr + 3] = (0, Zr.d)(Vr) : dr[gr + 3] = (0, Zr.d)(Rr[gr + 3]), gr += 4;
+         return dr
```

#### 10. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L810-L811` → after: `L251-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L251-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/332.js#L251-L260) · [Before (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/332.js#L810-L811)

```diff
-       removeMouseWheel() {
-         return this._mouseWheelInput && this.remove(this._mouseWheelInput), this
+       static _GetFloatAsUIntRGBAArrayBuffer(rr, Wr, or, xr, Vr, Zr) {
+         const dr = new Uint8Array(xr),
+           Rr = new Float32Array(Vr, or);
+         let gr = 0;
+         for (let Xr = 0; Xr < Wr; Xr++)
+           for (let Wr = 0; Wr < rr; Wr++) {
+             const or = 4 * (Wr + Xr * rr);
+             dr[gr] = 255 * (0, mr.d)(Rr[or]), dr[gr + 1] = 255 * (0, mr.d)(Rr[or + 1]), dr[gr + 2] = 255 * (0, mr.d)(Rr[or + 2]), Br.StoreLODInAlphaChannel ? dr[gr + 3] = Zr : dr[gr + 3] = 255 * (0, mr.d)(Rr[or + 3]), gr += 4
+           }
+         return dr
```

#### 11. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L813-L814` → after: `L262-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L262-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/332.js#L262-L271) · [Before (L813-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/332.js#L813-L814)

```diff
-       addTouch() {
-         return this.add(new ls), this
+       static _GetHalfFloatAsUIntRGBAArrayBuffer(rr, Wr, or, xr, Vr, dr) {
+         const Rr = new Uint8Array(xr),
+           gr = new Uint16Array(Vr, or);
+         let Xr = 0;
+         for (let nr = 0; nr < Wr; nr++)
+           for (let Wr = 0; Wr < rr; Wr++) {
+             const or = 4 * (Wr + nr * rr);
+             Rr[Xr] = 255 * (0, mr.d)((0, Zr.b)(gr[or])), Rr[Xr + 1] = 255 * (0, mr.d)((0, Zr.b)(gr[or + 1])), Rr[Xr + 2] = 255 * (0, mr.d)((0, Zr.b)(gr[or + 2])), Br.StoreLODInAlphaChannel ? Rr[Xr + 3] = dr : Rr[Xr + 3] = 255 * (0, mr.d)((0, Zr.b)(gr[or + 3])), Xr += 4
+           }
+         return Rr
```

#### 12. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L816-L817` → after: `L273-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L273-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/332.js#L273-L282) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/332.js#L816-L817)

```diff
-       clear() {
-         super.clear(), this._mouseInput = null
+       static _GetRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
+         const gr = new Uint8Array(mr),
+           Xr = new Uint8Array(xr, or);
+         let nr = 0;
+         for (let Sr = 0; Sr < Wr; Sr++)
+           for (let Wr = 0; Wr < rr; Wr++) {
+             const or = 4 * (Wr + Sr * rr);
+             gr[nr] = Xr[or + Vr], gr[nr + 1] = Xr[or + Zr], gr[nr + 2] = Xr[or + dr], gr[nr + 3] = Xr[or + Rr], nr += 4
+           }
+         return gr
```

#### 13. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L819-L822` → after: `L284-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L284-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/332.js#L284-L360) · [Before (L819-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/332.js#L819-L822)

```diff
-     }(Cs = Ds.prototype).addDeviceOrientation ?? (Cs.addDeviceOrientation = (0, rs.j)("FreeCameraInputsManager", "addDeviceOrientation")), (ms = Ds.prototype).addVirtualJoystick ?? (ms.addVirtualJoystick = (0, rs.j)("FreeCameraInputsManager", "addVirtualJoystick")), (gs = Ds.prot … [truncated]
-     var ys = Gs(44402),
-       Fs = Gs(41135);
-     let zs = (() => {
+       static _ExtractLongWordOrder(rr) {
+         return 0 === rr || 255 === rr || -16777216 === rr ? 0 : 1 + Br._ExtractLongWordOrder(rr >> 8)
+       }
+       static _GetRGBArrayBuffer(rr, Wr, or, mr, xr, Vr, Zr, dr) {
+         const Rr = new Uint8Array(mr),
+           gr = new Uint8Array(xr, or);
+         let Xr = 0;
+         for (let nr = 0; nr < Wr; nr++)
+           for (let Wr = 0; Wr < rr; Wr++) {
+             const or = 3 * (Wr + nr * rr);
+             Rr[Xr] = gr[or + Vr], Rr[Xr + 1] = gr[or + Zr], Rr[Xr + 2] = gr[or + dr], Xr += 3
+           }
+         return Rr
+       }
+       static _GetLuminanceArrayBuffer(rr, Wr, or, mr, xr) {
+         const Vr = new Uint8Array(mr),
+ ... (61 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/332.js` (Changed code · before: `L824-L1033` → after: `L362-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-b95c6434c3d32a8115f68dfde08c1c6653c1ca04c32fd5ae249d4ed24d548cb1) · [After (L362-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/332.js#L362-L429) · [Before (L824-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/332.js#L824-L1033)

```diff
-         let ws, Gs, Ks, bs, Zs = Es.g,
-           Us = [],
-           Ps = [],
-           xs = [],
-           qs = [],
-           ks = [],
-           Qs = [],
-           Ms = [],
-           ls = [];
-         return ss = class extends Zs {
-           get angularSensibility() {
-             const ss = this.inputs.attached.mouse;
-             return ss ? ss.angularSensibility : 0
-           }
-           set angularSensibility(ss) {
-             const ws = this.inputs.attached.mouse;
- ... (194 more removed lines; see GitHub link above)
+         const cr = Br._ExtractLongWordOrder(pr[23]),
+           br = Br._ExtractLongWordOrder(pr[24]),
+           Gr = Br._ExtractLongWordOrder(pr[25]),
+           tr = Br._ExtractLongWordOrder(pr[26]);
+         kr && (fr = rr._getRGBABufferInternalSizedFormat(mr.textureType)), ar = 1, pr[2] & dr && !1 !== Zr && (ar = Math.max(1, pr[7]));
+         const er = Nr || 0,
+           Ir = rr.getCaps();
+         for (let xr = er; xr < Rr; xr++) {
+           for (Lr = pr[4], lr = pr[3], Cr = 0; Cr < ar; ++Cr) {
+             if (-1 === gr || gr === Cr) {
+               const Vr = -1 === gr ? Cr : 0;
+               if (!mr.isCompressed && mr.isFourCC) {
+                 Wr.format = 5, Ar = Lr * lr * 4;
+                 let mr = null;
+                 if (rr._badOS || rr._badDesktopOS || !Ir.textureHalfFloat && !Ir.textureFloat) 128 === Or ? (mr = Br._GetFloatAsUIntRGBAArrayBuffer(Lr, lr, or.byteOffset + Qr, Ar, or.buffer, Vr), zr && 0 == Vr && zr.push(Br._GetFloatRGBAArrayBuffer(Lr, lr, or.byteOffset + Qr, Ar, … [truncated]
+                 else {
+ ... (52 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/333.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/333.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613)

#### 1. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/333.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/333.js#L2)

```diff
- export const ids = [333];
+ export const ids = [332, 333];
```

#### 2. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/333.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/333.js#L4-L6)

```diff
-   44772: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => Ps
+   53799: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       _DDSTextureLoader: () => Vr
```

#### 3. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L8-L293` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/333.js#L8-L24) · [Before (L8-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/333.js#L8-L293)

```diff
-     var us = Gs(44511),
-       ns = Gs(44513),
-       cs = Gs(41092),
-       Es = Gs(41193),
-       Ks = Gs(44736),
-       bs = Gs(44646),
-       os = Gs(41135),
-       Zs = Gs(44713),
-       Us = Gs(44535);
-     let Ps = (() => {
-       var ss, ws;
-       let Gs, Ps, xs, qs, ks, Qs, Ms, ls, Cs, ms, gs, rs, Ds, ys = Ks.b,
-         Fs = [],
-         zs = [],
-         Os = [],
-         Is = [],
- ... (270 more removed lines; see GitHub link above)
+     var mr = or(41368),
+       xr = or(53783);
+     class Vr {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(rr, Wr, or, Vr) {
+         const Zr = Wr.pD();
+         let dr, Rr = !1,
+           gr = 1e3;
+         if (Array.isArray(rr))
+           for (let mr = 0; mr < rr.length; mr++) {
+             const or = rr[mr];
+             dr = xr.DDSTools.GetDDSInfo(or), Wr.width = dr.width, Wr.height = dr.height, Rr = (dr.isRGB || dr.isLuminance || dr.mipmapCount > 1) && Wr.generateMipMaps, Zr._unpackFlipY(dr.isCompressed), xr.DDSTools.UploadDDSLevels(Zr, Wr, or, dr, Rr, 6, -1, mr), dr.isFourCC || 1 ! … [truncated]
+           } else {
+             const Vr = rr;
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L295-L473` → after: `L26-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/333.js#L26-L31) · [Before (L295-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/333.js#L295-L473)

```diff
-           return ws
-         }
-         _reorderLightsInScene() {
-           const ss = this.RY();
-           0 != this._renderPriority && (ss.requireLightSorting = !0), this.RY().sortLightsByPriority()
-         }
-         areLightTexturesReady() {
-           return !0
-         }
-         _isReady() {
-           return !0
-         }
-       }, ws = new WeakMap, (() => {
-         const ws = "function" === typeof Symbol && Symbol.metadata ? Object.create(ys[Symbol.metadata] ?? null) : void 0;
-         Gs = [(0, ns.s)()], Ps = [(0, ns.s)()], xs = [(0, ns.P)()], qs = [(0, ns.P)()], ks = [(0, ns.P)()], Qs = [(0, ns.P)()], Ms = [(0, ns.P)()], ls = [(0, ns.P)()], Cs = [(0, ns.i)("_reorderLightsInScene")], ms = [(0, ns.P)("shadowEnabled")], gs = [(0, ns.P)("excludeWithLayerM … [truncated]
-           kind: "getter",
- ... (163 more removed lines; see GitHub link above)
+         Zr._setCubeMapTextureParams(Wr, Rr, gr), Wr.isReady = !0, Wr.onLoadedObservable.notifyObservers(Wr), Wr.onLoadedObservable.clear(), Vr && Vr({
+           isDDS: !0,
+           width: Wr.width,
+           info: dr,
+           data: rr,
+           texture: Wr
```

#### 5. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L475-L476` → after: `L33-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L33-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/333.js#L33-L41) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/333.js#L475-L476)

```diff
-       })(), ss.FALLOFF_DEFAULT = Zs.e.FALLOFF_DEFAULT, ss.FALLOFF_PHYSICAL = Zs.e.FALLOFF_PHYSICAL, ss.FALLOFF_GLTF = Zs.e.FALLOFF_GLTF, ss.FALLOFF_STANDARD = Zs.e.FALLOFF_STANDARD, ss.LIGHTMAP_DEFAULT = Zs.e.LIGHTMAP_DEFAULT, ss.LIGHTMAP_SPECULAR = Zs.e.LIGHTMAP_SPECULAR, ss.LIG … [truncated]
-     })()
+       }
+       loadData(rr, Wr, or) {
+         const mr = xr.DDSTools.GetDDSInfo(rr),
+           Vr = (mr.isRGB || mr.isLuminance || mr.mipmapCount > 1) && Wr.generateMipMaps && Math.max(mr.width, mr.height) >> mr.mipmapCount - 1 === 1;
+         or(mr.width, mr.height, Vr, mr.isFourCC, (() => {
+           xr.DDSTools.UploadDDSLevels(Wr.pD(), Wr, rr, mr, Vr, 1)
+         }))
+       }
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L478` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/333.js#L43) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/333.js#L478)

```diff
-   44736: (ss, ws, Gs) => {
+   53788: (rr, Wr, or) => {
```

#### 7. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L482-L488` → after: `L47-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L47-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/333.js#L47-L51) · [Before (L482-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/333.js#L482-L488)

```diff
-     var us = Gs(44511),
-       ns = Gs(41092),
-       cs = Gs(44513),
-       Es = Gs(41119),
-       Ks = Gs(41116),
-       bs = Gs(44391),
-       os = Gs(44535);
+     var mr = or(41374),
+       xr = or(41396),
+       Vr = or(41368),
+       Zr = or(41379),
+       dr = or(41457);
```

#### 8. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L490-L491` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/333.js#L53-L54) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/333.js#L490-L491)

```diff
-       constructor() {
-         this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new Es.b, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedO … [truncated]
+       constructor(rr, Wr, or, mr) {
+         this.name = rr, this.worldAxisForNormal = Wr, this.worldAxisForFileX = or, this.worldAxisForFileY = mr
```

#### 9. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L494-L562` → after: `L57-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L57-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/333.js#L57-L123) · [Before (L494-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/333.js#L494-L562)

```diff
-     let Us = (() => {
-       var ss;
-       let ws, Gs, Us, Ps, xs, qs = [],
-         ks = [],
-         Qs = [],
-         Ms = [],
-         ls = [],
-         Cs = [],
-         ms = [],
-         gs = [],
-         rs = [],
-         Ds = [];
-       return ss = class {
-         static AddNodeConstructor(ss, ws) {
-           this._NodeConstructors[ss] = ws
-         }
- ... (53 more removed lines; see GitHub link above)
+     class gr {
+       static _NearestPow2Floor(rr) {
+         return rr <= 1 ? 1 : 1 << Math.floor(Math.log2(rr))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(rr) {
+         if (!rr.isCube) return null;
+         rr.U_()?.pD().flushFramebuffer();
+         const Wr = rr.getSize().width,
+           or = rr._sphericalPolynomialTargetSize,
+           mr = or > 0 ? this._NearestPow2Floor(or) : 0,
+           xr = !rr.noMipmap && !0 === rr._texture?.generateMipMaps,
+           Vr = mr > 0 && mr < Wr && xr,
+           Zr = Vr ? Math.max(0, Math.round(Math.log2(Wr / mr))) : 0,
+           dr = Vr ? Math.max(1, Math.floor(Wr / Math.pow(2, Zr))) : Wr,
+           Rr = rr.readPixels(0, Zr, void 0, !1),
+           gr = rr.readPixels(1, Zr, void 0, !1);
+ ... (51 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L565-L667` → after: `L126-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L126-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/333.js#L126-L142) · [Before (L565-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/333.js#L565-L667)

```diff
-         get animationPropertiesOverride() {
-           return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
-         }
-         set animationPropertiesOverride(ss) {
-           this._animationPropertiesOverride = ss
-         }
-         getClassName() {
-           return "Node"
-         }
-         set onDispose(ss) {
-           this._onDisposeObserver && this.VY.remove(this._onDisposeObserver), this._onDisposeObserver = this.VY.add(ss)
-         }
-         get onEnabledStateChangedObservable() {
-           return this._nodeDataStorage._onEnabledStateChangedObservable
-         }
-         get onEffectiveEnabledStateChangedObservable() {
- ... (87 more removed lines; see GitHub link above)
+         if (rr instanceof Float32Array) return Zr;
+         const gr = new(0, rr.constructor)(Vr);
+         for (let Xr = 0; Xr < Vr; Xr++) gr[Xr] = Zr[Xr] + .5 | 0;
+         return gr
+       }
+       static ConvertCubeMapToSphericalPolynomial(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const or = Wr > 0 ? this._NearestPow2Floor(Wr) : 0;
+         if (or > 0 && rr.size > or) {
+           const Wr = 5 === rr.format ? 4 : 3,
+             mr = ["right", "left", "up", "down", "front", "back"],
+             xr = {};
+           for (const Vr of mr) xr[Vr] = this._DownsampleFace(rr[Vr], rr.size, or, Wr);
+           rr = {
+             ...rr,
+             ...xr,
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L670-L676` → after: `L145-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L145-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/333.js#L145-L177) · [Before (L670-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/333.js#L670-L676)

```diff
-         Rm(ss) {
-           if (this._nodeDataStorage._isEnabled === ss) return;
-           const ws = this._hasEffectiveEnabledStateObservers(),
-             Gs = ws ? this.isEnabled() : null;
-           if (this._nodeDataStorage._isEnabled = ss, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(ss), ws) {
-             const ss = this.isEnabled();
-             ss !== Gs && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(ss)
+         const mr = new Vr.c;
+         let Rr = 0;
+         const gr = 2 / rr.size,
+           Xr = gr,
+           nr = .5 * gr,
+           Sr = nr - 1;
+         for (let Vr = 0; Vr < 6; Vr++) {
+           const Wr = this._FileFaces[Vr],
+             or = rr[Wr.name];
+           let Er = Sr;
+           const Br = 5 === rr.format ? 4 : 3;
+           for (let Vr = 0; Vr < rr.size; Vr++) {
+             let Nr = Sr;
+             for (let Xr = 0; Xr < rr.size; Xr++) {
+               const Sr = Wr.worldAxisForFileX.scale(Nr).add(Wr.worldAxisForFileY.scale(Er)).add(Wr.worldAxisForNormal);
+               Sr.normalize();
+ ... (17 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L679-L688` → after: `L180-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L180-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/333.js#L180-L227) · [Before (L679-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/333.js#L679-L688)

```diff
-         isDescendantOf(ss) {
-           return !!this.parent && (this.parent === ss || this.parent.isDescendantOf(ss))
-         }
-         _getDescendants(ss) {
-           let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-             Gs = arguments.length > 2 ? arguments[2] : void 0;
-           if (this._children)
-             for (let us = 0; us < this._children.length; us++) {
-               const ns = this._children[us];
-               Gs && !Gs(ns) || ss.push(ns), ws || ns._getDescendants(ss, !1, Gs)
+         const Er = 6 * (4 * Math.PI) / 6 / Rr;
+         return mr.scaleInPlace(Er), mr.convertIncidentRadianceToIrradiance(), mr.convertIrradianceToLambertianRadiance(), Vr.d.FromHarmonics(mr)
+       }
+     }
+     gr._FileFaces = [new Rr("right", new mr.j(1, 0, 0), new mr.j(0, 0, -1), new mr.j(0, -1, 0)), new Rr("left", new mr.j(-1, 0, 0), new mr.j(0, 0, 1), new mr.j(0, -1, 0)), new Rr("up", new mr.j(0, 1, 0), new mr.j(1, 0, 0), new mr.j(0, 0, 1)), new Rr("down", new mr.j(0, -1, 0), ne … [truncated]
+   },
+   53783: (rr, Wr, or) => {
+     or.d(Wr, {
+       DDSTools: () => Br
+     });
+     var mr = or(41396),
+       xr = or(41230),
+       Vr = or(53788),
+       Zr = or(41488);
+     const dr = 131072,
+       Rr = 131072;
+ ... (32 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L691-L711` → after: `L230-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L230-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/333.js#L230-L240) · [Before (L691-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/333.js#L691-L711)

```diff
-         getDescendants(ss, ws) {
-           const Gs = [];
-           return this._getDescendants(Gs, ss, ws), Gs
-         }
-         getChildMeshes(ss, ws) {
-           const Gs = [];
-           return this._getDescendants(Gs, ss, (ss => (!ws || ws(ss)) && void 0 !== ss.cullingStrategy)), Gs
-         }
-         getChildren(ss) {
-           let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-           return this.getDescendants(ws, ss)
-         }
-         _setReady(ss) {
-           ss !== this._nodeDataStorage._isReady && (ss ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
-         }
-         getAnimationByName(ss) {
- ... (5 more removed lines; see GitHub link above)
+         return {
+           width: Wr[4],
+           height: Wr[3],
+           mipmapCount: mr,
+           isFourCC: 4 === (4 & Wr[20]),
+           isRGB: 64 === (64 & Wr[20]),
+           isLuminance: (Wr[20] & Rr) === Rr,
+           isCube: 512 === (512 & Wr[28]),
+           isCompressed: xr === Xr || xr === nr || xr === Sr,
+           dxgiFormat: Vr,
+           textureType: Zr
```

#### 14. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L713-L716` → after: `L242-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L242-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/333.js#L242-L250) · [Before (L713-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/333.js#L713-L716)

```diff
-         createAnimationRange(ws, Gs, us) {
-           if (!this._ranges[ws]) {
-             this._ranges[ws] = ss._AnimationRangeFactory(ws, Gs, us);
-             for (let ss = 0, ns = this.animations.length; ss < ns; ss++) this.animations[ss] && this.animations[ss].createRange(ws, Gs, us)
+       }
+       static _GetHalfFloatAsFloatRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr) {
+         const dr = new Float32Array(mr),
+           Rr = new Uint16Array(xr, or);
+         let gr = 0;
+         for (let Xr = 0; Xr < Wr; Xr++)
+           for (let Wr = 0; Wr < rr; Wr++) {
+             const or = 4 * (Wr + Xr * rr);
+             dr[gr] = (0, Zr.b)(Rr[or]), dr[gr + 1] = (0, Zr.b)(Rr[or + 1]), dr[gr + 2] = (0, Zr.b)(Rr[or + 2]), Br.StoreLODInAlphaChannel ? dr[gr + 3] = Vr : dr[gr + 3] = (0, Zr.b)(Rr[or + 3]), gr += 4
```

#### 15. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L718-L733` → after: `L252-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L252-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/333.js#L252-L262) · [Before (L718-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/333.js#L718-L733)

```diff
-         }
-         deleteAnimationRange(ss) {
-           let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-           for (let Gs = 0, us = this.animations.length; Gs < us; Gs++) this.animations[Gs] && this.animations[Gs].deleteRange(ss, ws);
-           this._ranges[ss] = null
-         }
-         getAnimationRange(ss) {
-           return this._ranges[ss] || null
-         }
-         clone(ws, Gs, us) {
-           const ns = os.b.Clone((() => new ss(ws, this.RY())), this);
-           if (Gs && (ns.parent = Gs), !us) {
-             const ss = this.getDescendants(!0);
-             for (let Gs = 0; Gs < ss.length; Gs++) {
-               const us = ss[Gs];
-               us.clone(ws + "." + us.name, ns)
+         return dr
+       }
+       static _GetHalfFloatRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr) {
+         if (Br.StoreLODInAlphaChannel) {
+           const dr = new Uint16Array(mr),
+             Rr = new Uint16Array(xr, or);
+           let gr = 0;
+           for (let or = 0; or < Wr; or++)
+             for (let Wr = 0; Wr < rr; Wr++) {
+               const mr = 4 * (Wr + or * rr);
+               dr[gr] = Rr[mr], dr[gr + 1] = Rr[mr + 1], dr[gr + 2] = Rr[mr + 2], dr[gr + 3] = (0, Zr.d)(Vr), gr += 4
```

#### 16. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L738-L741` → after: `L266-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L266-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/333.js#L266-L277) · [Before (L738-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/333.js#L738-L741)

```diff
-         getAnimationRanges() {
-           const ss = [];
-           let ws;
-           for (ws in this._ranges) ss.push(this._ranges[ws]);
+         return new Uint16Array(xr, or, mr)
+       }
+       static _GetFloatRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr) {
+         if (Br.StoreLODInAlphaChannel) {
+           const Zr = new Float32Array(mr),
+             dr = new Float32Array(xr, or);
+           let Rr = 0;
+           for (let or = 0; or < Wr; or++)
+             for (let Wr = 0; Wr < rr; Wr++) {
+               const mr = 4 * (Wr + or * rr);
+               Zr[Rr] = dr[mr], Zr[Rr + 1] = dr[mr + 1], Zr[Rr + 2] = dr[mr + 2], Zr[Rr + 3] = Vr, Rr += 4
+             }
```

#### 17. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L744-L754` → after: `L280-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L280-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/333.js#L280-L297) · [Before (L744-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/333.js#L744-L754)

```diff
-         beginAnimation(ss, ws, Gs, us) {
-           const ns = this.getAnimationRange(ss);
-           return ns ? this._scene.beginAnimation(this, ns.from, ns.to, ws, Gs, us) : null
-         }
-         serializeAnimationRanges() {
-           const ss = [];
-           for (const ws in this._ranges) {
-             const Gs = this._ranges[ws];
-             if (!Gs) continue;
-             const us = {};
-             us.name = ws, us.from = Gs.from, us.to = Gs.to, ss.push(us)
+         return new Float32Array(xr, or, mr)
+       }
+       static _GetFloatAsHalfFloatRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr) {
+         const dr = new Uint16Array(mr),
+           Rr = new Float32Array(xr, or);
+         let gr = 0;
+         for (let Xr = 0; Xr < Wr; Xr++)
+           for (let Wr = 0; Wr < rr; Wr++) dr[gr] = (0, Zr.d)(Rr[gr]), dr[gr + 1] = (0, Zr.d)(Rr[gr + 1]), dr[gr + 2] = (0, Zr.d)(Rr[gr + 2]), Br.StoreLODInAlphaChannel ? dr[gr + 3] = (0, Zr.d)(Vr) : dr[gr + 3] = (0, Zr.d)(Rr[gr + 3]), gr += 4;
+         return dr
+       }
+       static _GetFloatAsUIntRGBAArrayBuffer(rr, Wr, or, xr, Vr, Zr) {
+         const dr = new Uint8Array(xr),
+           Rr = new Float32Array(Vr, or);
+         let gr = 0;
+         for (let Xr = 0; Xr < Wr; Xr++)
+           for (let Wr = 0; Wr < rr; Wr++) {
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L756-L765` → after: `L299-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L299-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/333.js#L299-L308) · [Before (L756-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/333.js#L756-L765)

```diff
-           return ss
-         }
-         computeWorldMatrix(ss) {
-           return this._worldMatrix || (this._worldMatrix = ns.d.Identity()), this._worldMatrix
-         }
-         dispose(ss) {
-           let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this._nodeDataStorage._isDisposed = !0, !ss) {
-             const Gs = this.getDescendants(!0);
-             for (const us of Gs) us.dispose(ss, ws)
+         return dr
+       }
+       static _GetHalfFloatAsUIntRGBAArrayBuffer(rr, Wr, or, xr, Vr, dr) {
+         const Rr = new Uint8Array(xr),
+           gr = new Uint16Array(Vr, or);
+         let Xr = 0;
+         for (let nr = 0; nr < Wr; nr++)
+           for (let Wr = 0; Wr < rr; Wr++) {
+             const or = 4 * (Wr + nr * rr);
+             Rr[Xr] = 255 * (0, mr.d)((0, Zr.b)(gr[or])), Rr[Xr + 1] = 255 * (0, mr.d)((0, Zr.b)(gr[or + 1])), Rr[Xr + 2] = 255 * (0, mr.d)((0, Zr.b)(gr[or + 2])), Br.StoreLODInAlphaChannel ? Rr[Xr + 3] = dr : Rr[Xr + 3] = 255 * (0, mr.d)((0, Zr.b)(gr[or + 3])), Xr += 4
```

#### 19. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L767-L797` → after: `L310-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L310-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/333.js#L310-L319) · [Before (L767-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/333.js#L767-L797)

```diff
-           this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.VY.notifyObservers(this), this.VY.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
-           for (const Gs of this._behaviors) Gs.detach();
-           this._behaviors.length = 0, this.metadata = null
-         }
-         static ParseAnimationRanges(ss, ws, Gs) {
-           if (ws.Sq)
-             for (let us = 0; us < ws.Sq.length; us++) {
-               const Gs = ws.Sq[us];
-               ss.createAnimationRange(Gs.name, Gs.from, Gs.to)
-             }
-         }
-         getHierarchyBoundingVectors() {
-           let ss, ws, Gs = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-             us = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           this.RY().incrementRenderId(), this.computeWorldMatrix(!0);
-           const cs = this;
- ... (15 more removed lines; see GitHub link above)
+         return Rr
+       }
+       static _GetRGBAArrayBuffer(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
+         const gr = new Uint8Array(mr),
+           Xr = new Uint8Array(xr, or);
+         let nr = 0;
+         for (let Sr = 0; Sr < Wr; Sr++)
+           for (let Wr = 0; Wr < rr; Wr++) {
+             const or = 4 * (Wr + Sr * rr);
+             gr[nr] = Xr[or + Vr], gr[nr + 1] = Xr[or + Zr], gr[nr + 2] = Xr[or + dr], gr[nr + 3] = Xr[or + Rr], nr += 4
```

#### 20. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L799-L801` → after: `L321-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L321-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/333.js#L321-L333) · [Before (L799-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/333.js#L799-L801)

```diff
-           return {
-             min: ss,
-             max: ws
+         return gr
+       }
+       static _ExtractLongWordOrder(rr) {
+         return 0 === rr || 255 === rr || -16777216 === rr ? 0 : 1 + Br._ExtractLongWordOrder(rr >> 8)
+       }
+       static _GetRGBArrayBuffer(rr, Wr, or, mr, xr, Vr, Zr, dr) {
+         const Rr = new Uint8Array(mr),
+           gr = new Uint8Array(xr, or);
+         let Xr = 0;
+         for (let nr = 0; nr < Wr; nr++)
+           for (let Wr = 0; Wr < rr; Wr++) {
+             const or = 3 * (Wr + nr * rr);
+             Rr[Xr] = gr[or + Vr], Rr[Xr + 1] = gr[or + Zr], Rr[Xr + 2] = gr[or + dr], Xr += 3
```

#### 21. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L803-L854` → after: `L335-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L335-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/333.js#L335-L393) · [Before (L803-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/333.js#L803-L854)

```diff
-         }
-       }, (() => {
-         const ns = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         ws = [(0, cs.P)()], Gs = [(0, cs.P)()], Us = [(0, cs.P)()], Ps = [(0, cs.P)()], xs = [(0, cs.P)()], (0, us.f)(null, null, ws, {
-           kind: "field",
-           name: "name",
-           static: !1,
-           private: !1,
-           access: {
-             has: ss => "name" in ss,
-             get: ss => ss.name,
-             set: (ss, ws) => {
-               ss.name = ws
-             }
-           },
-           metadata: ns
- ... (36 more removed lines; see GitHub link above)
+         return Rr
+       }
+       static _GetLuminanceArrayBuffer(rr, Wr, or, mr, xr) {
+         const Vr = new Uint8Array(mr),
+           Zr = new Uint8Array(xr, or);
+         let dr = 0;
+         for (let Rr = 0; Rr < Wr; Rr++)
+           for (let Wr = 0; Wr < rr; Wr++) {
+             const or = Wr + Rr * rr;
+             Vr[dr] = Zr[or], dr++
+           }
+         return Vr
+       }
+       static UploadDDSLevels(rr, Wr, or, mr, Zr, Rr) {
+         let gr = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
+           Nr = arguments.length > 7 ? arguments[7] : void 0,
+ ... (43 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L856-L867` → after: `L395-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L395-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/333.js#L395-L448) · [Before (L856-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/333.js#L856-L867)

```diff
-           },
-           metadata: ns
-         }, ms, gs), (0, us.f)(null, null, xs, {
-           kind: "field",
-           name: "metadata",
-           static: !1,
-           private: !1,
-           access: {
-             has: ss => "metadata" in ss,
-             get: ss => ss.metadata,
-             set: (ss, ws) => {
-               ss.metadata = ws
+             if (rr) break
+           }
+           default:
+             return void xr.c.Error(["Unsupported FourCC code:", (hr = Kr, String.fromCharCode(255 & hr, hr >> 8 & 255, hr >> 16 & 255, hr >> 24 & 255))])
+         }
+         var hr;
+         const cr = Br._ExtractLongWordOrder(pr[23]),
+           br = Br._ExtractLongWordOrder(pr[24]),
+           Gr = Br._ExtractLongWordOrder(pr[25]),
+           tr = Br._ExtractLongWordOrder(pr[26]);
+         kr && (fr = rr._getRGBABufferInternalSizedFormat(mr.textureType)), ar = 1, pr[2] & dr && !1 !== Zr && (ar = Math.max(1, pr[7]));
+         const er = Nr || 0,
+           Ir = rr.getCaps();
+         for (let xr = er; xr < Rr; xr++) {
+           for (Lr = pr[4], lr = pr[3], Cr = 0; Cr < ar; ++Cr) {
+             if (-1 === gr || gr === Cr) {
+ ... (38 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/333.js` (Changed code · before: `L869-L880` → after: `L450-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-aa837cd37897b653939530987eb56c521595c2fcea457d1819dfbcc2c4d34613) · [After (L450-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/333.js#L450-L468) · [Before (L869-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/333.js#L869-L880)

```diff
-           },
-           metadata: ns
-         }, rs, Ds), ns && Object.defineProperty(ss, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: ns
-         })
-       })(), ss._AnimationRangeFactory = (ss, ws, Gs) => {
-         throw (0, bs.n)("AnimationRange")
-       }, ss._NodeConstructors = {}, ss
-     })()
+             Qr += Or ? Lr * lr * (Or / 8) : Ar, Lr *= .5, lr *= .5, Lr = Math.max(1, Lr), lr = Math.max(1, lr)
+           }
+           if (void 0 !== Nr) break
+         }
+         zr && zr.length > 0 ? mr.sphericalPolynomial = Vr.b.ConvertCubeMapToSphericalPolynomial({
+           size: pr[4],
+           right: zr[0],
+           left: zr[1],
+           up: zr[2],
+           down: zr[3],
+           front: zr[4],
+           back: zr[5],
+           format: 5,
+           type: 1,
+           gammaSpace: !1
+         }) : mr.sphericalPolynomial = void 0
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/334.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/334.js` (100 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069)

#### 1. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L4-L6)

```diff
-   45528: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => Ls
+   53814: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       _ENVTextureLoader: () => jr
```

#### 2. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L8-L358` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L8-L22) · [Before (L8-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L8-L358)

```diff
-     var us = Gs(44511),
-       ns = Gs(44513),
-       cs = Gs(41119),
-       Es = Gs(41092),
-       Ks = Gs(41124),
-       bs = Gs(44736),
-       os = Gs(44907),
-       Zs = Gs(44687),
-       Us = Gs(44411),
-       Ps = Gs(41096);
-     class xs {
-       constructor() {
-         this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / … [truncated]
-       }
-       get name() {
-         return "AutoRotation"
- ... (335 more removed lines; see GitHub link above)
+     var mr = or(41317),
+       xr = or(41374),
+       Vr = or(41396),
+       Zr = or(41368),
+       dr = or(41200),
+       Rr = or(41405),
+       gr = (or(41510), or(41414)),
+       Xr = or(41527),
+       nr = or(41203),
+       Sr = or(41222),
+       Er = or(41421),
+       Br = or(41440),
+       Nr = or(41402),
+       Ur = or(41277),
+       zr = or(53821);
```

#### 3. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L361` → after: `L25-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L25-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L25-L52) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L361)

```diff
-         let ws, Gs = [],
+         let Wr, Vr, Zr, dr, Rr, Sr, Ur, Dr, pr, Lr, lr, Qr, Fr, ar, Cr, Ar, fr = [],
+           wr = [],
+           Or = [],
+           kr = [],
+           hr = [],
+           cr = [],
+           br = [],
+           Gr = [],
+           tr = [],
+           er = [],
+           Ir = [],
+           vr = [],
+           Mr = [],
+           Jr = [],
+           qr = [],
+           Hr = [],
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L364-L371` → after: `L55-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L55-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L55-L133) · [Before (L364-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L364-L371)

```diff
-           constructor() {
-             this._currentMousePointerIdDown = -1, this.buttons = (0, us.g)(this, Gs, [0, 1, 2]), this._pointerInput = (0, us.g)(this, cs)
-           }
-           attachControl(ss) {
-             ss = gs.h.BackCompatCameraNoPreventDefault(arguments);
-             const ws = this.camera.NP(),
-               Gs = ws.getInputElement();
-             let us = 0,
+           static get ForceGLSL() {
+             return zr.h.ForceGLSL
+           }
+           static set ForceGLSL(rr) {
+             zr.h.ForceGLSL = rr
+           }
+           static RegisterShaderCodeProcessing(rr, Wr) {
+             zr.h.RegisterShaderCodeProcessing(rr, Wr)
+           }
+           get name() {
+             return this._effectWrapper.name
+           }
+           set name(rr) {
+             this._effectWrapper.name = rr
+           }
+           get alphaMode() {
+ ... (63 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L373-L432` → after: `L135-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L135-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L135-L219) · [Before (L373-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L373-L432)

```diff
-             this._pointA = null, this._pointB = null, this._altKey = !1, this._ctrlKey = !1, this._metaKey = !1, this._shiftKey = !1, this._buttonsPressed = 0, this._pointerInput = cs => {
-               const Es = cs.event,
-                 Ks = "touch" === Es.pointerType;
-               if (cs.type !== Zs.c.POINTERMOVE && -1 === this.buttons.indexOf(Es.button)) return;
-               const bs = Es.target;
-               if (this._altKey = Es.altKey, this._ctrlKey = Es.ctrlKey, this._metaKey = Es.metaKey, this._shiftKey = Es.shiftKey, this._buttonsPressed = Es.buttons, ws.isPointerLock) {
-                 const ss = Es.movementX,
-                   ws = Es.movementY;
-                 this.onTouch(null, ss, ws), this._pointA = null, this._pointB = null
-               } else {
-                 if (cs.type !== Zs.c.POINTERDOWN && cs.type !== Zs.c.POINTERDOUBLETAP && Ks && this._pointA?.pointerId !== Es.pointerId && this._pointB?.pointerId !== Es.pointerId) return;
-                 if (cs.type !== Zs.c.POINTERDOWN || -1 !== this._currentMousePointerIdDown && !Ks)
-                   if (cs.type === Zs.c.POINTERDOUBLETAP) this.onDoubleTap(Es.pointerType, Es);
-                   else if (cs.type !== Zs.c.POINTERUP || this._currentMousePointerIdDown !== Es.pointerId && !Ks) {
-                   if (cs.type === Zs.c.POINTERMOVE)
-                     if (ss || Es.preventDefault(), this._pointA && null === this._pointB) {
- ... (44 more removed lines; see GitHub link above)
+             if (mr && !Array.isArray(mr)) {
+               const rr = mr;
+               mr = rr.uniforms ?? null, Vr = rr.samplers ?? null, ar = rr.size ?? 1, dr = rr.camera ?? null, Rr = rr.samplingMode ?? 1, Sr = rr.engine, Er = rr.reusable, Br = Array.isArray(rr.defines) ? rr.defines.join("\n") : rr.defines ?? null, Nr = rr.textureType ?? 0, Ur = rr … [truncated]
+             } else Zr && (ar = "number" === typeof Zr ? Zr : {
+               width: Zr.width,
+               height: Zr.height
+             });
+             if (this._useExistingThinPostProcess = !!Fr, this._effectWrapper = Fr ?? new zr.h({
+                 name: Wr,
+                 useShaderStore: !0,
+                 useAsPostProcess: !0,
+                 fragmentShader: or,
+                 engine: Sr || dr?.U_().pD(),
+                 uniforms: mr,
+                 samplers: Vr,
+                 uniformBuffers: Cr,
+ ... (69 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L434-L449` → after: `L221-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L221-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L221-L260) · [Before (L434-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L434-L449)

```diff
-             }, this._observer = this.camera.RY()._inputManager._addCameraPointerObserver(this._pointerInput, Zs.c.POINTERDOWN | Zs.c.POINTERUP | Zs.c.POINTERMOVE | Zs.c.POINTERDOUBLETAP), this._onLostFocus = () => {
-               this._pointA = this._pointB = null, us = 0, ns = null, this.onLostFocus()
-             }, this._contextMenuBind = ss => this.onContextMenu(ss), Gs && Gs.addEventListener("contextmenu", this._contextMenuBind, !1);
-             const cs = this.camera.RY().NP().getHostWindow();
-             cs && gs.h.RegisterTopRootEvents(cs, [{
-               name: "blur",
-               handler: this._onLostFocus
-             }])
-           }
-           detachControl() {
-             if (this._onLostFocus) {
-               const ss = this.camera.RY().NP().getHostWindow();
-               ss && gs.h.UnregisterTopRootEvents(ss, [{
-                 name: "blur",
-                 handler: this._onLostFocus
-               }])
+           }
+           resize(rr, Wr) {
+             let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+               mr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+               xr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+             this._textures.length > 0 && this._textures.reset(), this.width = rr, this.height = Wr;
+             let Vr = null;
+             if (or)
+               for (let Rr = 0; Rr < or._postProcesses.length; Rr++)
+                 if (null !== or._postProcesses[Rr]) {
+                   Vr = or._postProcesses[Rr];
+                   break
+                 } const Zr = {
+                 width: this.width,
+                 height: this.height
+               },
+ ... (24 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L451-L454` → after: `L262-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L262-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L262-L316) · [Before (L451-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L451-L454)

```diff
-             if (this._observer) {
-               if (this.camera.RY()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._contextMenuBind) {
-                 const ss = this.camera.RY().NP().getInputElement();
-                 ss && ss.removeEventListener("contextmenu", this._contextMenuBind)
+             return rr
+           }
+           activate(rr) {
+             let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+               or = arguments.length > 2 ? arguments[2] : void 0;
+             const xr = null === rr || void 0 !== rr.cameraRigMode ? rr || this.yor : null,
+               Vr = xr?.U_() ?? rr,
+               Zr = Vr.pD(),
+               dr = Zr.getCaps().maxTextureSize,
+               Rr = (Wr ? Wr.width : this._engine.getRenderWidth(!0)) * this._options | 0,
+               gr = (Wr ? Wr.height : this._engine.getRenderHeight(!0)) * this._options | 0;
+             let Xr = this._options.width || Rr,
+               nr = this._options.height || gr;
+             const Sr = 7 !== this.renderTargetSamplingMode && 1 !== this.renderTargetSamplingMode && 2 !== this.renderTargetSamplingMode;
+             let Er = null;
+             if (!this._shareOutputWithPostProcess && !this._forcedOutputTexture) {
+ ... (39 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L456` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L318) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L456)

```diff
-               this._onLostFocus = null
+               this.onActivateObservable.clear(), this.onAfterRenderObservable.clear(), this.onApplyObservable.clear(), this.onBeforeRenderObservable.clear(), this.onSizeChangedObservable.clear(), this.onEffectCreatedObservable.clear()
```

#### 9. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L460-L461` → after: `L321-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L321-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L321-L324) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L460-L461)

```diff
-           getClassName() {
-             return "BaseCameraPointersInput"
+           serialize() {
+             const rr = Br.c.Serialize(this),
+               Wr = this.getCamera() || this._scene && this._scene.activeCamera;
+             return rr.customType = "BABYLON." + this.getClassName(), rr.cameraId = Wr ? Wr.id : null, rr.reusable = this._reusable, rr.textureType = this._textureType, rr.fragmentUrl = this._fragmentUrl, rr.parameters = this._parameters, rr.samplers = this._samplers, rr.uniformBu … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L463-L464` → after: `L326-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L326-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L326-L330) · [Before (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L463-L464)

```diff
-           getSimpleName() {
-             return "pointers"
+           clone() {
+             const Wr = this.serialize();
+             Wr._engine = this._engine, Wr.cameraId = null;
+             const or = rr.Parse(Wr, this._scene, "");
+             return or ? (or.onActivateObservable = this.onActivateObservable.clone(), or.onSizeChangedObservable = this.onSizeChangedObservable.clone(), or.onApplyObservable = this.onApplyObservable.clone(), or.onBeforeRenderObservable = this.onBeforeRenderObservable.clone(), or. … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L466-L470` → after: `L332-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L332-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L332-L339) · [Before (L466-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L466-L470)

```diff
-           onDoubleTap(ss, ws) {}
-           onTouch(ss, ws, Gs) {}
-           onMultiTouch(ss, ws, Gs, us, ns, cs) {}
-           onContextMenu(ss) {
-             ss.preventDefault()
+           static Parse(rr, Wr, or) {
+             const mr = (0, Nr.d)(rr.customType);
+             if (!mr || !mr._Parse) return null;
+             const xr = Wr ? Wr.getCameraById(rr.cameraId) : null;
+             return mr._Parse(rr, xr, Wr, or)
+           }
+           static _Parse(Wr, or, mr, xr) {
+             return Br.c.Parse((() => new rr(Wr.name, Wr.fragmentUrl, Wr.parameters, Wr.samplers, Wr.options, or, Wr.renderTargetSamplingMode, Wr._engine, Wr.reusable, Wr.defines, Wr.textureType, Wr.vertexUrl, Wr.indexParameters, !1, Wr.textureFormat)), Wr, mr, xr)
```

#### 12. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L477` → after: `L343-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L343-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L343-L363) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L477)

```diff
-           ws = [(0, ns.P)()], (0, us.f)(null, null, ws, {
+           Wr = [(0, Er.G)()], Vr = [(0, Er.G)()], Zr = [(0, Er.G)()], dr = [(0, Er.G)()], Rr = [(0, Er.G)()], Sr = [(0, Er.k)()], Ur = [(0, Er.G)()], Dr = [(0, Er.G)()], pr = [(0, Er.G)()], Lr = [(0, Er.G)()], lr = [(0, Er.G)()], Qr = [(0, Er.G)()], Fr = [(0, Er.G)()], ar = [(0,  … [truncated]
+             kind: "getter",
+             name: "name",
+             static: !1,
+             private: !1,
+             access: {
+               has: rr => "name" in rr,
+               get: rr => rr.name
+             },
+             metadata: or
+           }, null, fr), (0, gr.g)(rr, null, pr, {
+             kind: "getter",
+             name: "alphaMode",
+             static: !1,
+             private: !1,
+             access: {
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L479` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L365) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L479)

```diff
-             name: "buttons",
+             name: "uniqueId",
```

#### 14. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L483-L484` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L369-L370) · [Before (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L483-L484)

```diff
-               has: ss => "buttons" in ss,
-               get: ss => ss.buttons,
+               has: rr => "uniqueId" in rr,
+               get: rr => rr.uniqueId,
```

#### 15. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L486` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L372) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L486)

```diff
-                 ss.buttons = ws
+                 rr.uniqueId = Wr
```

#### 16. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L490-L524` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L376) · [Before (L490-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L490-L524)

```diff
-           }, Gs, cs), Es && Object.defineProperty(ss, Symbol.metadata, {
-             enumerable: !0,
-             configurable: !0,
-             writable: !0,
-             value: Es
-           })
-         })(), ss
-       })(),
-       Ds = (() => {
-         var ss;
-         let ws, Gs, cs, Es = rs,
-           Ks = [],
-           bs = [],
-           os = [],
-           Zs = [],
-           Us = [],
- ... (19 more removed lines; see GitHub link above)
+           }, wr, Or), (0, gr.g)(null, null, Zr, {
```

#### 17. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L526` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L378) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L526)

```diff
-             name: "pinchZoom",
+             name: "width",
```

#### 18. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L530-L531` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L382-L383) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L530-L531)

```diff
-               has: ss => "pinchZoom" in ss,
-               get: ss => ss.pinchZoom,
+               has: rr => "width" in rr,
+               get: rr => rr.width,
```

#### 19. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L533` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L385) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L533)

```diff
-                 ss.pinchZoom = ws
+                 rr.width = Wr
```

#### 20. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L537` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L389) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L537)

```diff
-           }, Ks, bs), (0, us.f)(null, null, Gs, {
+           }, kr, hr), (0, gr.g)(null, null, dr, {
```

#### 21. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L539` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L391) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L539)

```diff
-             name: "multiTouchPanning",
+             name: "height",
```

#### 22. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L543-L544` → after: `L395-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L395-L396) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L543-L544)

```diff
-               has: ss => "multiTouchPanning" in ss,
-               get: ss => ss.multiTouchPanning,
+               has: rr => "height" in rr,
+               get: rr => rr.height,
```

#### 23. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L546` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L398) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L546)

```diff
-                 ss.multiTouchPanning = ws
+                 rr.height = Wr
```

#### 24. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L550` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L402) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L550)

```diff
-           }, os, Zs), (0, us.f)(null, null, cs, {
+           }, cr, br), (0, gr.g)(null, null, Rr, {
```

#### 25. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L552` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L404) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L552)

```diff
-             name: "multiTouchPanAndZoom",
+             name: "renderTargetSamplingMode",
```

#### 26. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L556-L557` → after: `L408-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L408-L409) · [Before (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L556-L557)

```diff
-               has: ss => "multiTouchPanAndZoom" in ss,
-               get: ss => ss.multiTouchPanAndZoom,
+               has: rr => "renderTargetSamplingMode" in rr,
+               get: rr => rr.renderTargetSamplingMode,
```

#### 27. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L559` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L411) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L559)

```diff
-                 ss.multiTouchPanAndZoom = ws
+                 rr.renderTargetSamplingMode = Wr
```

#### 28. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L563-L653` → after: `L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L415) · [Before (L563-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L563-L653)

```diff
-           }, Us, Ps), xs && Object.defineProperty(ss, Symbol.metadata, {
-             enumerable: !0,
-             configurable: !0,
-             writable: !0,
-             value: xs
-           })
-         })(), ss
-       })(),
-       ys = (() => {
-         var ss;
-         let ws, Gs, cs, Es, Ks, bs, os, Zs = Ds,
-           Us = [],
-           Ps = [],
-           xs = [],
-           qs = [],
-           ks = [],
- ... (75 more removed lines; see GitHub link above)
+           }, Gr, tr), (0, gr.g)(null, null, Sr, {
```

#### 29. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L655` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L417) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L655)

```diff
-             name: "buttons",
+             name: "clearColor",
```

#### 30. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L659-L660` → after: `L421-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L421-L422) · [Before (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L659-L660)

```diff
-               has: ss => "buttons" in ss,
-               get: ss => ss.buttons,
+               has: rr => "clearColor" in rr,
+               get: rr => rr.clearColor,
```

#### 31. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L662` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L424) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L662)

```diff
-                 ss.buttons = ws
+                 rr.clearColor = Wr
```

#### 32. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L666` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L428) · [Before (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L666)

```diff
-           }, Us, Ps), (0, us.f)(null, null, Gs, {
+           }, er, Ir), (0, gr.g)(null, null, Ur, {
```

#### 33. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L668` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L430) · [Before (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L668)

```diff
-             name: "angularSensibilityX",
+             name: "autoClear",
```

#### 34. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L672-L673` → after: `L434-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L434-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L434-L435) · [Before (L672-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L672-L673)

```diff
-               has: ss => "angularSensibilityX" in ss,
-               get: ss => ss.angularSensibilityX,
+               has: rr => "autoClear" in rr,
+               get: rr => rr.autoClear,
```

#### 35. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L675` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L437) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L675)

```diff
-                 ss.angularSensibilityX = ws
+                 rr.autoClear = Wr
```

#### 36. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L679` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L441) · [Before (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L679)

```diff
-           }, xs, qs), (0, us.f)(null, null, cs, {
+           }, vr, Mr), (0, gr.g)(null, null, Dr, {
```

#### 37. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L681` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L443) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L681)

```diff
-             name: "angularSensibilityY",
+             name: "forceAutoClearInAlphaMode",
```

#### 38. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L685-L686` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L447-L448) · [Before (L685-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L685-L686)

```diff
-               has: ss => "angularSensibilityY" in ss,
-               get: ss => ss.angularSensibilityY,
+               has: rr => "forceAutoClearInAlphaMode" in rr,
+               get: rr => rr.forceAutoClearInAlphaMode,
```

#### 39. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L688` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L450) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L688)

```diff
-                 ss.angularSensibilityY = ws
+                 rr.forceAutoClearInAlphaMode = Wr
```

#### 40. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L692` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L454) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L692)

```diff
-           }, ks, Qs), (0, us.f)(null, null, Es, {
+           }, Jr, qr), (0, gr.g)(null, null, Lr, {
```

#### 41. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L694` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L456) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L694)

```diff
-             name: "pinchPrecision",
+             name: "alphaConstants",
```

#### 42. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L698-L699` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L460-L461) · [Before (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L698-L699)

```diff
-               has: ss => "pinchPrecision" in ss,
-               get: ss => ss.pinchPrecision,
+               has: rr => "alphaConstants" in rr,
+               get: rr => rr.alphaConstants,
```

#### 43. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L701` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L463) · [Before (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L701)

```diff
-                 ss.pinchPrecision = ws
+                 rr.alphaConstants = Wr
```

#### 44. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L705` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L467) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L705)

```diff
-           }, Ms, ls), (0, us.f)(null, null, Ks, {
+           }, Hr, ur), (0, gr.g)(null, null, lr, {
```

#### 45. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L707` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L469) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L707)

```diff
-             name: "pinchDeltaPercentage",
+             name: "enablePixelPerfectMode",
```

#### 46. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L711-L712` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L473-L474) · [Before (L711-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L711-L712)

```diff
-               has: ss => "pinchDeltaPercentage" in ss,
-               get: ss => ss.pinchDeltaPercentage,
+               has: rr => "enablePixelPerfectMode" in rr,
+               get: rr => rr.enablePixelPerfectMode,
```

#### 47. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L714` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L476) · [Before (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L714)

```diff
-                 ss.pinchDeltaPercentage = ws
+                 rr.enablePixelPerfectMode = Wr
```

#### 48. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L718` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L480) · [Before (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L718)

```diff
-           }, Cs, ms), (0, us.f)(null, null, bs, {
+           }, Tr, Yr), (0, gr.g)(null, null, Qr, {
```

#### 49. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L720` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L482) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L720)

```diff
-             name: "useNaturalPinchZoom",
+             name: "forceFullscreenViewport",
```

#### 50. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L724-L725` → after: `L486-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L486-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L486-L487) · [Before (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L724-L725)

```diff
-               has: ss => "useNaturalPinchZoom" in ss,
-               get: ss => ss.useNaturalPinchZoom,
+               has: rr => "forceFullscreenViewport" in rr,
+               get: rr => rr.forceFullscreenViewport,
```

#### 51. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L727` → after: `L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L489) · [Before (L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L727)

```diff
-                 ss.useNaturalPinchZoom = ws
+                 rr.forceFullscreenViewport = Wr
```

#### 52. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L731` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L493) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L731)

```diff
-           }, gs, rs), (0, us.f)(null, null, os, {
+           }, sr, yr), (0, gr.g)(null, null, Fr, {
```

#### 53. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L733` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L495) · [Before (L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L733)

```diff
-             name: "panningSensibility",
+             name: "scaleMode",
```

#### 54. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L737-L738` → after: `L499-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L499-L500) · [Before (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L737-L738)

```diff
-               has: ss => "panningSensibility" in ss,
-               get: ss => ss.panningSensibility,
+               has: rr => "scaleMode" in rr,
+               get: rr => rr.scaleMode,
```

#### 55. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L740` → after: `L502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L502) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L740)

```diff
-                 ss.panningSensibility = ws
+                 rr.scaleMode = Wr
```

#### 56. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L744-L797` → after: `L506-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L506-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L506-L541) · [Before (L744-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L744-L797)

```diff
-           }, ys, Fs), Ds && Object.defineProperty(ss, Symbol.metadata, {
-             enumerable: !0,
-             configurable: !0,
-             writable: !0,
-             value: Ds
-           })
-         })(), ss.MinimumRadiusForPinch = .001, ss
-       })();
-     ms.d.ArcRotateCameraPointersInput = ys;
-     var Fs = Gs(44695);
-     let zs = (() => {
-       var ss;
-       let ws, Gs, cs, Ks, bs, os, Zs, Us, Ps, xs, qs, ks = [],
-         Qs = [],
-         Ms = [],
-         ls = [],
- ... (38 more removed lines; see GitHub link above)
+           }, ir, Pr), (0, gr.g)(null, null, ar, {
+             kind: "field",
+             name: "alwaysForcePOT",
+             static: !1,
+             private: !1,
+             access: {
+               has: rr => "alwaysForcePOT" in rr,
+               get: rr => rr.alwaysForcePOT,
+               set: (rr, Wr) => {
+                 rr.alwaysForcePOT = Wr
+               }
+             },
+             metadata: or
+           }, jr, rW), (0, gr.g)(null, null, Cr, {
+             kind: "field",
+             name: "_samples",
+ ... (20 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L805` → after: `L544-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L544-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L544-L549) · [Before (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L805)

```diff
-             interaction: "zoom"
+             metadata: or
+           }, mW, xW), or && Object.defineProperty(rr, Symbol.metadata, {
+             enumerable: !0,
+             configurable: !0,
+             writable: !0,
+             value: or
```

#### 58. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L807-L820` → after: `L551-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L551-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L551-L604) · [Before (L807-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L807-L820)

```diff
-         }
-         attachControl(ss) {
-           ss = gs.h.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.RY(), this._engine = this._scene.NP(), this._applyUseAltToZoomToInputMap(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
-             this._keys.length = 0
-           })), this._onKeyboardObserver = this._scene.onKeyboardObservable.add((ws => {
-             const Gs = ws.event;
-             if (!Gs.metaKey)
-               if (ws.type === Fs.c.KEYDOWN) {
-                 if (this._ctrlPressed = Gs.ctrlKey, this._altPressed = Gs.altKey, -1 !== this.keysUp.indexOf(Gs.keyCode) || -1 !== this.keysDown.indexOf(Gs.keyCode) || -1 !== this.keysLeft.indexOf(Gs.keyCode) || -1 !== this.keysRight.indexOf(Gs.keyCode) || -1 !== this.keysReset.i … [truncated]
-                   -1 === this._keys.indexOf(Gs.keyCode) && this._keys.push(Gs.keyCode), Gs.preventDefault && (ss || Gs.preventDefault())
-                 }
-               } else if (-1 !== this.keysUp.indexOf(Gs.keyCode) || -1 !== this.keysDown.indexOf(Gs.keyCode) || -1 !== this.keysLeft.indexOf(Gs.keyCode) || -1 !== this.keysRight.indexOf(Gs.keyCode) || -1 !== this.keysReset.indexOf(Gs.keyCode) || -1 !== this.keysZoomIn.indexOf(Gs.k … [truncated]
-               const ws = this._keys.indexOf(Gs.keyCode);
-               ws >= 0 && this._keys.splice(ws, 1), Gs.preventDefault && (ss || Gs.preventDefault())
+         })(), rr
+       })(),
+       pr = !1;
+ 
+     function Kr() {
+       pr || (pr = !0, Ur.b.prototype.setTextureFromPostProcess = function(rr, Wr, or) {
+         let mr = null;
+         Wr && (Wr._forcedOutputTexture ? mr = Wr._forcedOutputTexture : Wr._textures.data[Wr._currentRenderTextureInd] && (mr = Wr._textures.data[Wr._currentRenderTextureInd])), this._bindTexture(rr, mr?.texture ?? null, or)
+       }, Ur.b.prototype.setTextureFromPostProcessOutput = function(rr, Wr, or) {
+         this._bindTexture(rr, Wr?._outputTexture?.texture ?? null, or)
+       }, Sr.b.prototype.setTextureFromPostProcess = function(rr, Wr) {
+         this._engine.setTextureFromPostProcess(this._samplers[rr], Wr, rr)
+       }, Sr.b.prototype.setTextureFromPostProcessOutput = function(rr, Wr) {
+         this._engine.setTextureFromPostProcessOutput(this._samplers[rr], Wr, rr)
+       }, (0, Nr.f)("BABYLON.PostProcess", Dr))
+     }
+ ... (38 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L827-L845` → after: `L607-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L607-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L607-L703) · [Before (L827-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L827-L845)

```diff
-         checkInputs() {
-           if (this._onKeyboardObserver) {
-             const ss = this.camera,
-               ws = ss.movement.input;
-             this._keyboardModifiers.ctrl = this._ctrlPressed, this._keyboardModifiers.alt = this._altPressed;
-             const Gs = this._rotateDirection.set(0, 0),
-               us = this._panDirection.set(0, 0);
-             let ns = 0,
-               cs = 0;
-             for (let Es = 0; Es < this._keys.length; Es++) {
-               const Ks = this._keys[Es];
-               if (this._keyboardConditions.key = Ks, -1 === this.keysReset.indexOf(Ks)) {
-                 const ss = ws.resolveInteraction("keyboard", this._keyboardConditions);
-                 if (ss)
-                   if ("pan" === ss.interaction) cs = Math.max(cs, ss.sensitivity ?? 1 / this.panningSensibility), -1 !== this.keysLeft.indexOf(Ks) ? us.x -= 1 : -1 !== this.keysRight.indexOf(Ks) ? us.x += 1 : -1 !== this.keysUp.indexOf(Ks) ? us.y += 1 : -1 !== this.keysDown.index … [truncated]
-                   else if ("zoom" === ss.interaction) {
- ... (3 more removed lines; see GitHub link above)
+       }
+       get renderPassIds() {
+         return this._renderPassIds
+       }
+       get currentRefreshId() {
+         return this._currentRefreshId
+       }
+       getActiveMeshes() {
+         return this._activeMeshes
+       }
+       setMaterialForRendering(rr, Wr) {
+         let or;
+         or = Array.isArray(rr) ? rr : [rr];
+         for (let mr = 0; mr < or.length; ++mr)
+           for (let rr = 0; rr < this.options.numPasses; ++rr) {
+             let xr = or[mr];
+ ... (81 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L850-L851` → after: `L708-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L708-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L708-L714) · [Before (L850-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L850-L851)

```diff
-         getClassName() {
-           return "ArcRotateCameraKeyboardMoveInput"
+         if (this.renderListPredicate) {
+           this.renderList ? this.renderList.length = 0 : this.renderList = [];
+           const rr = this._scene.meshes;
+           for (let Wr = 0; Wr < rr.length; Wr++) {
+             const or = rr[Wr];
+             this.renderListPredicate(or) && this.renderList.push(or)
+           }
```

#### 61. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L853-L854` → after: `L716-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L716-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L716-L736) · [Before (L853-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L853-L854)

```diff
-         getSimpleName() {
-           return "keyboard"
+         this._currentApplyByPostProcessSetting = this._scene.imageProcessingConfiguration.applyByPostProcess, this._disableImageProcessing && (this._scene.imageProcessingConfiguration._applyByPostProcess = this._disableImageProcessing)
+       }
+       initRender(rr, Wr) {
+         const or = this.activeCamera ?? this._scene.activeCamera;
+         this._currentSceneCamera = this._scene.activeCamera, this._useUBO && (this._currentSceneUBO = this._scene.getSceneUniformBuffer(), this._currentSceneUBO.unbindEffect(), this._scene.setSceneUniformBuffer(this._getSceneUBO())), this.onInitRenderingObservable.notifyObservers … [truncated]
+       }
+       finishRender() {
+         const rr = this._scene;
+         this._useUBO && this._scene.setSceneUniformBuffer(this._currentSceneUBO), this._disableImageProcessing && (rr.imageProcessingConfiguration._applyByPostProcess = this._currentApplyByPostProcessSetting), rr._activeCamera = this._currentSceneCamera, this._currentSceneCamera  … [truncated]
+       }
+       render() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const or = this._engine.currentRenderPassId;
+         this._engine.currentRenderPassId = this._renderPassIds[rr], this.onBeforeRenderObservable.notifyObservers(rr);
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this.onFastPathRenderObservable.notifyObservers(rr);
+ ... (5 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L856-L994` → after: `L738-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L738-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L738-L763) · [Before (L856-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L856-L994)

```diff
-       }, (() => {
-         const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         ws = [(0, ns.P)()], Gs = [(0, ns.P)()], cs = [(0, ns.P)()], Ks = [(0, ns.P)()], bs = [(0, ns.P)()], os = [(0, ns.P)()], Zs = [(0, ns.P)()], Us = [(0, ns.P)()], Ps = [(0, ns.P)()], xs = [(0, ns.P)()], qs = [(0, ns.P)()], (0, us.f)(ss, null, qs, {
-           kind: "getter",
-           name: "useAltToZoom",
-           static: !1,
-           private: !1,
-           access: {
-             has: ss => "useAltToZoom" in ss,
-             get: ss => ss.useAltToZoom
-           },
-           metadata: Es
-         }, null, ks), (0, us.f)(null, null, ws, {
-           kind: "field",
-           name: "keysUp",
-           static: !1,
- ... (123 more removed lines; see GitHub link above)
+         Wr || this.onAfterRenderObservable.notifyObservers(rr), this._engine.currentRenderPassId = or
+       }
+       _checkReadiness() {
+         const rr = this._scene,
+           Wr = this._engine.currentRenderPassId;
+         let or = !0;
+         rr.getViewMatrix() || rr.updateTransformMatrix();
+         const mr = this.options.numPasses;
+         for (let xr = 0; xr < mr && or; xr++) {
+           const Wr = this.renderList ? this.renderList : rr.frameGraph ? rr.meshes : rr.getActiveMeshes().data,
+             Vr = this.renderList || rr.frameGraph ? Wr.length : rr.getActiveMeshes().length;
+           this._engine.currentRenderPassId = this._renderPassIds[xr], this.onBeforeRenderObservable.notifyObservers(xr);
+           let Zr = null,
+             dr = Vr;
+           this.getCustomRenderList && (Zr = this.getCustomRenderList(xr, Wr, Vr), Zr && (dr = Zr.length)), Zr || (Zr = Wr), this.options.doNotChangeAspectRatio || rr.updateTransformMatrix(!0);
+           for (let rr = 0; rr < dr && or; ++rr) {
+ ... (10 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L996-L1019` → after: `L765-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L765-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L765-L782) · [Before (L996-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L996-L1019)

```diff
-           },
-           metadata: Es
-         }, Rs, Ws), Es && Object.defineProperty(ss, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Es
-         })
-       })(), ss
-     })();
-     ms.d.ArcRotateCameraKeyboardMoveInput = zs;
-     var Os = Gs(41747),
-       Is = Gs(44701);
-     let es = (() => {
-       var ss;
-       let ws, Gs, cs, bs = [],
- ... (8 more removed lines; see GitHub link above)
+             let mr = Wr._edgesRenderer,
+               xr = Wr.hasThinInstances;
+             if (Wr.jor) {
+               const rr = Wr.rmr;
+               rr.edgesShareWithInstances && rr._edgesRenderer?.isEnabled && (mr = rr._edgesRenderer, xr = !0)
+             } else Wr.Wmr && Wr.edgesShareWithInstances && (xr = !0);
+             !this.customRenderFunction && this.renderOpaqueMeshes && mr?.isEnabled && (mr.isReady(xr) || (or = !1))
+           }
+           if (this.renderParticles && rr.particlesEnabled) {
+             const Wr = this.particleSystemList || rr.Gw;
+             for (const rr of Wr) rr.isReady() || (or = !1)
+           }
+           if (this.renderSprites && rr.spritesEnabled) {
+             const Wr = this.spriteManagerList || rr.spriteManagers;
+             if (Wr)
+               for (const mr of Wr) rr.activeCamera && 0 === (mr.layerMask & rr.activeCamera.layerMask) || mr.isReady && !mr.isReady() && (or = !1)
+ ... (2 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1021-L1024` → after: `L784-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L784-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L784-L796) · [Before (L1021-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1021-L1024)

```diff
-         _computeDeltaFromMouseWheelLegacyEvent(ss, ws) {
-           let Gs;
-           const us = .01 * ss * this.wheelDeltaPercentage * ws;
-           return Gs = ss > 0 ? us / (1 + this.wheelDeltaPercentage) : us * (1 + this.wheelDeltaPercentage), Gs
+         return this._engine.currentRenderPassId = Wr, or
+       }
+       _prepareRenderingManager() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const or = this._scene;
+         let mr, xr, Vr = null;
+         const Zr = this.renderList ? this.renderList : or.frameGraph ? or.meshes : or.getActiveMeshes().data,
+           dr = this.renderList || or.frameGraph ? Zr.length : or.getActiveMeshes().length;
+         if (this.getCustomRenderList && (Vr = this.getCustomRenderList(rr, Zr, dr)), Vr) mr = Vr.length, xr = this.forceLayerMaskCheck;
+         else {
+           if (this._defaultRenderListPrepared && !Wr && !this._engine.isWebGPU) return Zr;
+           this._defaultRenderListPrepared = !0, Vr = Zr, mr = dr, xr = !this.renderList || this.forceLayerMaskCheck
```

#### 65. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1026-L1040` → after: `L798-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L798-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L798-L840) · [Before (L1026-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1026-L1040)

```diff
-         attachControl(ss) {
-           ss = gs.h.BackCompatCameraNoPreventDefault(arguments), this._wheel = ws => {
-             if (ws.type !== Zs.c.POINTERWHEEL) return;
-             const Gs = ws.event;
-             let us;
-             const ns = Gs.deltaMode === Is.e.DOM_DELTA_LINE ? 40 : 1,
-               cs = -Gs.deltaY * ns;
-             if (this.customComputeDeltaFromMouseWheel) us = this.customComputeDeltaFromMouseWheel(cs, this, Gs);
-             else if (this.wheelDeltaPercentage) {
-               if (us = this._computeDeltaFromMouseWheelLegacyEvent(cs, this.camera.radius), us > 0) {
-                 const ss = this.zoomToMouseLocation ? this._zoomToMouseRadiusOffset : this.camera.inertialRadiusOffset;
-                 let ws = this.camera.radius,
-                   Gs = ss + us;
-                 for (let us = 0; us < 20 && !(ws <= Gs) && !(Math.abs(Gs * this.camera.inertia) < .001); us++) ws -= Gs, Gs *= this.camera.inertia;
-                 ws = (0, Ks.Clamp)(ws, 0, Number.MAX_VALUE), us = this._computeDeltaFromMouseWheelLegacyEvent(cs, ws)
+         const Rr = or.activeCamera,
+           gr = this.cameraForLOD ?? Rr,
+           Xr = or.getBoundingBoxRenderer?.();
+         if (or._activeMeshesFrozen && this._isFrozen) {
+           if (this._renderingManager.resetSprites(), this.enableBoundingBoxRendering && Xr) {
+             Xr.reset();
+             for (let rr = 0; rr < this._activeBoundingBoxes.length; rr++) {
+               const Wr = this._activeBoundingBoxes.data[rr];
+               Xr.renderList.push(Wr)
+             }
+           }
+           return Vr
+         }
+         if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), Xr && Xr.reset(), this.renderMeshes) {
+           const rr = or.getRenderId(),
+             Wr = or.getFrameId();
+ ... (27 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1046-L1047` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L843) · [Before (L1046-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1046-L1047)

```diff
-             us && (this.zoomToMouseLocation ? (this._hitPlane || this._updateHitPlane(), this._zoomToMouse(us)) : this.camera.movement.zoomAccumulatedPixels += us), Gs.preventDefault && (ss || Gs.preventDefault())
-           }, this._observer = this.camera.RY()._inputManager._addCameraPointerObserver(this._wheel, Zs.c.POINTERWHEEL), this.zoomToMouseLocation && this._inertialPanning.wus(0)
+           }
```

#### 67. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1049-L1050` → after: `L845-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L845-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L845-L858) · [Before (L1049-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1049-L1050)

```diff
-         detachControl() {
-           this._observer && (this.camera.RY()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null)
+         if (this.enableBoundingBoxRendering && Xr && Wr)
+           for (let nr = 0; nr < Xr.renderList.length; nr++) {
+             const rr = Xr.renderList.data[nr];
+             this._activeBoundingBoxes.push(rr)
+           }
+         if (this._scene.particlesEnabled && this.renderParticles) {
+           this._scene.onBeforeParticlesRenderingObservable.notifyObservers(this._scene);
+           const rr = this.particleSystemList || or.Gw;
+           for (let Wr = 0; Wr < rr.length; Wr++) {
+             const or = rr[Wr],
+               mr = or.emitter;
+             or.isStarted() && mr && (!mr.position || mr.isEnabled()) && this._renderingManager.dispatchParticles(or)
+           }
+           this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
```

#### 68. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1052-L1059` → after: `L860-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L860-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L860-L885) · [Before (L1052-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1052-L1059)

```diff
-         checkInputs() {
-           if (!this.zoomToMouseLocation) return;
-           const ss = this.camera;
-           if (Math.abs(this._zoomToMouseRadiusOffset) + this._inertialPanning.lengthSquared() + Math.abs(ss.inertialAlphaOffset) + Math.abs(ss.inertialBetaOffset) + Math.abs(ss.inertialRadiusOffset)) {
-             this._updateHitPlane(), ss.target.addInPlace(this._inertialPanning), ss.radius -= this._zoomToMouseRadiusOffset;
-             const ws = ss.movement.getFrameIndependentDecay(ss.inertia);
-             this._inertialPanning.scaleInPlace(ws), this._zoomToMouseRadiusOffset *= ws, this._zeroIfClose(this._inertialPanning), Math.abs(this._zoomToMouseRadiusOffset) < Ps.d && (this._zoomToMouseRadiusOffset = 0)
-           }
+         return Vr
+       }
+       get renderingManager() {
+         return this._renderingManager
+       }
+       setRenderingOrder(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(rr, Wr, or, mr)
+       }
+       setRenderingAutoClearDepthStencil(rr, Wr) {
+         let or = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           mr = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(rr, Wr, or, mr), this._renderingManager._useSceneAutoClearSetup = !1
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1061-L1062` → after: `L887-L1356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L887-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L887-L1356) · [Before (L1061-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1061-L1062)

```diff
-         getClassName() {
-           return "ArcRotateCameraMouseWheelInput"
+         if (this.onInitRenderingObservable.clear(), this.onFinishRenderingObservable.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderingManagerRenderObservable.clear(), this.onAfterRenderingManagerRenderObservable.clear(),  … [truncated]
+           for (const or of this._sceneUBOs) or.dispose();
+         this._sceneUBOs = void 0, this._scene.removeObjectRenderer(this)
+       }
+       _rebuild() {
+         this.refreshRate === wr.REFRESHRATE_RENDER_ONCE && (this.refreshRate = wr.REFRESHRATE_RENDER_ONCE)
+       }
+       freeRenderingGroups() {
+         this._renderingManager && this._renderingManager.freeRenderingGroups()
+       }
+     }
+     wr.REFRESHRATE_RENDER_ONCE = 0, wr.REFRESHRATE_RENDER_ONEVERYFRAME = 1, wr.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
+     var Or = or(41263);
+     class kr extends lr.h {
+       get renderListPredicate() {
+         return this._objectRenderer.renderListPredicate
+ ... (454 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1064-L1065` → after: `L1358-L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1358-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1358-L1367) · [Before (L1064-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1064-L1065)

```diff
-         getSimpleName() {
-           return "mousewheel"
+       }
+     }
+     br.FragmentUrl = "passCube";
+     (() => {
+       var rr;
+       let Wr, or = Dr,
+         mr = [];
+       rr = class extends or {
+         get face() {
+           return this._effectWrapper.face
```

#### 71. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1067-L1070` → after: `L1369-L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1369-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1369-L1370) · [Before (L1067-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1067-L1070)

```diff
-         _updateHitPlane() {
-           const ss = this.camera,
-             ws = ss.target.subtract(ss.position);
-           this._hitPlane = Os.e.FromPositionAndNormal(ss.target, ws)
+         set face(rr) {
+           this._effectWrapper.face = rr
```

#### 72. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1072-L1078` → after: `L1372-L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1372-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1372-L1373) · [Before (L1072-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1072-L1078)

```diff
-         _getPosition() {
-           const ss = this.camera,
-             ws = ss.RY(),
-             Gs = ws.createPickingRay(ws.pointerX, ws.pointerY, Es.d.Identity(), ss, !1);
-           0 === ss.targetScreenOffset.x && 0 === ss.targetScreenOffset.y || (this._viewOffset.set(ss.targetScreenOffset.x, ss.targetScreenOffset.y, 0), ss.getViewMatrix().invertToRef(ss._cameraTransformMatrix), this._globalOffset = Es.o.TransformNormal(this._viewOffset, ss._camer … [truncated]
-           let us = 0;
-           return this._hitPlane && (us = Gs.intersectsPlane(this._hitPlane) ?? 0), Gs.origin.addInPlace(Gs.direction.scaleInPlace(us))
+         getClassName() {
+           return "PassCubePostProcess"
```

#### 73. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1080-L1095` → after: `L1375-L1390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1375-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1375-L1390) · [Before (L1080-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1080-L1095)

```diff
-         _zoomToMouse(ss) {
-           const ws = this.camera,
-             Gs = 1 - ws.inertia,
-             us = ws.movement.getFrameIndependentInputScale(ws.inertia);
-           if (ws.lowerRadiusLimit) {
-             const ns = ws.lowerRadiusLimit ?? 0;
-             ws.radius - (this._zoomToMouseRadiusOffset + ss * us) / Gs < ns && (ss = ((ws.radius - ns) * Gs - this._zoomToMouseRadiusOffset) / us)
-           }
-           if (ws.upperRadiusLimit) {
-             const ns = ws.upperRadiusLimit ?? 0;
-             ws.radius - (this._zoomToMouseRadiusOffset + ss * us) / Gs > ns && (ss = ((ws.radius - ns) * Gs - this._zoomToMouseRadiusOffset) / us)
-           }
-           const ns = ss / Gs / ws.radius,
-             cs = this._getPosition(),
-             Ks = Es.l.AP[6];
-           cs.subtractToRef(ws.target, Ks), Ks.scaleInPlace(ns), Ks.scaleInPlace(Gs), Ks.scaleInPlace(us), this._inertialPanning.addInPlace(Ks), this._zoomToMouseRadiusOffset += ss * us
+         constructor(rr, Wr) {
+           let or = arguments.length > 4 ? arguments[4] : void 0;
+           const xr = {
+             size: "number" === typeof Wr ? Wr : void 0,
+             camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+             samplingMode: arguments.length > 3 ? arguments[3] : void 0,
+             engine: or,
+             reusable: arguments.length > 5 ? arguments[5] : void 0,
+             textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
+             blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+             ...Wr
+           };
+           super(rr, cr.FragmentUrl, {
+             effectWrapper: "number" !== typeof Wr && Wr.effectWrapper ? void 0 : new br(rr, or, xr),
+             ...xr
+           }), (0, gr.k)(this, mr)
```

#### 74. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1097-L1098` → after: `L1392-L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1392-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1392-L1393) · [Before (L1097-L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1097-L1098)

```diff
-         _zeroIfClose(ss) {
-           Math.abs(ss.x) < Ps.d && (ss.x = 0), Math.abs(ss.y) < Ps.d && (ss.y = 0), Math.abs(ss.z) < Ps.d && (ss.z = 0)
+         static _Parse(Wr, or, mr, xr) {
+           return Br.c.Parse((() => new rr(Wr.name, Wr.options, or, Wr.renderTargetSamplingMode, Wr._engine, Wr.reusable)), Wr, mr, xr)
```

#### 75. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1101-L1117` → after: `L1396-L1399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1396-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1396-L1399) · [Before (L1101-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1101-L1117)

```diff
-         const Es = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         ws = [(0, ns.P)()], Gs = [(0, ns.P)()], cs = [(0, ns.P)()], (0, us.f)(null, null, ws, {
-           kind: "field",
-           name: "wheelPrecision",
-           static: !1,
-           private: !1,
-           access: {
-             has: ss => "wheelPrecision" in ss,
-             get: ss => ss.wheelPrecision,
-             set: (ss, ws) => {
-               ss.wheelPrecision = ws
-             }
-           },
-           metadata: Es
-         }, bs, os), (0, us.f)(null, null, Gs, {
-           kind: "field",
- ... (1 more removed lines; see GitHub link above)
+         const xr = "function" === typeof Symbol && Symbol.metadata ? Object.create(or[Symbol.metadata] ?? null) : void 0;
+         Wr = [(0, Er.G)()], (0, gr.g)(rr, null, Wr, {
+           kind: "getter",
+           name: "face",
```

#### 76. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1121-L1125` → after: `L1403-L1404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1403-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1403-L1404) · [Before (L1121-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1121-L1125)

```diff
-             has: ss => "zoomToMouseLocation" in ss,
-             get: ss => ss.zoomToMouseLocation,
-             set: (ss, ws) => {
-               ss.zoomToMouseLocation = ws
-             }
+             has: rr => "face" in rr,
+             get: rr => rr.face
```

#### 77. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1128-L1141` → after: `L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1407) · [Before (L1128-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1128-L1141)

```diff
-         }, Us, xs), (0, us.f)(null, null, cs, {
-           kind: "field",
-           name: "wheelDeltaPercentage",
-           static: !1,
-           private: !1,
-           access: {
-             has: ss => "wheelDeltaPercentage" in ss,
-             get: ss => ss.wheelDeltaPercentage,
-             set: (ss, ws) => {
-               ss.wheelDeltaPercentage = ws
-             }
-           },
-           metadata: Es
-         }, qs, ks), Es && Object.defineProperty(ss, Symbol.metadata, {
+         }, null, mr), xr && Object.defineProperty(rr, Symbol.metadata, {
```

#### 78. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1147` → after: `L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1413) · [Before (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1147)

```diff
-       })(), ss
+       })()
```

#### 79. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1149-L1153` → after: `L1415-L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1415-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1415-L1438) · [Before (L1149-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1149-L1153)

```diff
-     ms.d.ArcRotateCameraMouseWheelInput = es;
-     var Bs, Hs, Ts = Gs(44391);
-     class hs extends ms.g {
-       constructor(ss) {
-         super(ss)
+     var Gr = or(41488);
+     Gr.d, Gr.b;
+     or(53825);
+     var tr = or(41481);
+     const er = "image/png",
+       Ir = [134, 22, 135, 150, 246, 214, 150, 54];
+ 
+     function vr(rr) {
+       const Wr = new DataView(rr.buffer, rr.byteOffset, rr.byteLength);
+       let or = 0;
+       for (let Zr = 0; Zr < Ir.length; Zr++)
+         if (Wr.getUint8(or++) !== Ir[Zr]) return Lr.c.Error("Not a babylon environment map"), null;
+       let mr, xr = "";
+       for (; mr = Wr.getUint8(or++);) xr += String.fromCharCode(mr);
+       let Vr = JSON.parse(xr);
+       return Vr = Mr(Vr), Vr.binaryDataPosition = or, Vr.specular && (Vr.specular.lodGenerationScale = Vr.specular.lodGenerationScale || .8), Vr
+ ... (8 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1155-L1156` → after: `L1440-L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1440-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1440-L1452) · [Before (L1155-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1155-L1156)

```diff
-       addMouseWheel() {
-         return this.add(new es), this
+     }
+ 
+     function Jr(rr, Wr) {
+       const or = (Wr = Mr(Wr)).specular;
+       let mr = Math.log2(Wr.width);
+       if (mr = Math.round(mr) + 1, or.mipmaps.length !== 6 * mr) throw new Error(`Unsupported specular mipmaps number "${or.mipmaps.length}"`);
+       const xr = new Array(mr);
+       for (let Vr = 0; Vr < mr; Vr++) {
+         xr[Vr] = new Array(6);
+         for (let mr = 0; mr < 6; mr++) {
+           const Zr = or.mipmaps[6 * Vr + mr];
+           xr[Vr][mr] = new Uint8Array(rr.buffer, rr.byteOffset + Wr.binaryDataPosition + Zr.position, Zr.length)
+         }
```

#### 81. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1158-L1159` → after: `L1454-L1466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1454-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1454-L1466) · [Before (L1158-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1158-L1159)

```diff
-       addPointers() {
-         return this.add(new ys), this
+       return xr
+     }
+ 
+     function qr(rr, Wr) {
+       Wr = Mr(Wr);
+       const or = new Array(6),
+         mr = Wr.irradiance?.irradianceTexture;
+       if (mr) {
+         if (6 !== mr.faces.length) throw new Error(`Incorrect irradiance texture faces number "${mr.faces.length}"`);
+         for (let xr = 0; xr < 6; xr++) {
+           const Vr = mr.faces[xr];
+           or[xr] = new Uint8Array(rr.buffer, rr.byteOffset + Wr.binaryDataPosition + Vr.position, Vr.length)
+         }
```

#### 82. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1161-L1162` → after: `L1468-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1468-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1468-L1564) · [Before (L1161-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1161-L1162)

```diff
-       addKeyboard() {
-         return this.add(new zs), this
+       return or
+     }
+ 
+     function Hr(rr, Wr, or) {
+       const mr = (or = Mr(or)).specular;
+       if (!mr) return Promise.resolve([]);
+       rr._lodGenerationScale = mr.lodGenerationScale;
+       const Vr = [],
+         Zr = Jr(Wr, or);
+       Vr.push(Tr(rr, Zr, or.imageType));
+       const dr = or.irradiance?.irradianceTexture;
+       if (dr) {
+         const mr = qr(Wr, or);
+         let Zr = null;
+         or.irradiance?.irradianceTexture?.dominantDirection && (Zr = xr.j.FromArray(or.irradiance.irradianceTexture.dominantDirection)), Vr.push(Yr(rr, mr, dr.size, or.imageType, Zr))
+       }
+ ... (81 more added lines; see GitHub link above)
```

#### 83. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1164-L1178` → after: `L1566-L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1566-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1566-L1590) · [Before (L1164-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1164-L1178)

```diff
-     }(Bs = hs.prototype).addVRDeviceOrientation ?? (Bs.addVRDeviceOrientation = (0, Ts.j)("ArcRotateCameraInputsManager", "addVRDeviceOrientation")), (Hs = hs.prototype).addGamepad ?? (Hs.addGamepad = (0, Ts.j)("ArcRotateCameraInputsManager", "addGamepad"));
-     var Ss = Gs(41135),
-       ts = Gs(44745),
-       Rs = Gs(44751);
-     class Ws extends ts.b {
-       constructor(ss, ws, Gs) {
-         super(ss, ws, Gs), this.input = new Rs.d({
-           pan: (ss, ws) => {
-             this.panAccumulatedPixels.x += ss, this.panAccumulatedPixels.y += ws
-           },
-           rotate: (ss, ws) => {
-             this.rotationAccumulatedPixels.x += ss, this.rotationAccumulatedPixels.y += ws
-           },
-           zoom: ss => {
-             this.zoomAccumulatedPixels += ss
+       const pr = [];
+       for (let or = 0; or < Wr.length; or++)
+         for (let mr = 0; mr < 6; mr++) {
+           const xr = Wr[or][mr],
+             Vr = (0, tr.j)(xr),
+             dr = new Blob([Vr], {
+               type: Zr
+             }),
+             Rr = URL.createObjectURL(dr);
+           let gr;
+           if (Xr._features.forceBitmapOverHTMLImageElement) gr = Xr.createImageBitmap(dr, {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none"
+           }).then((async Wr => await ur(Wr, Xr, nr, Er, Rr, mr, or, Sr, Nr, Br, rr)));
+           else {
+             const Wr = new Image;
+ ... (9 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1180` → after: `L1592-L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1592-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1592-L1609) · [Before (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1180)

```diff
-         }, (() => this._createDefaultInputMap()))
+           pr.push(gr)
+         }
+       if (await Promise.all(pr), Wr.length < gr) {
+         let or;
+         const mr = Math.pow(2, gr - 1 - Wr.length),
+           xr = mr * mr * 4;
+         switch (rr.type) {
+           case 0:
+             or = new Uint8Array(xr);
+             break;
+           case 2:
+             or = new Uint16Array(xr);
+             break;
+           case 1:
+             or = new Float32Array(xr)
+         }
+ ... (2 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1182-L1220` → after: `L1611-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1611-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1611-L1613) · [Before (L1182-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1182-L1220)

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
+       if (Br) {
+         const Wr = rr._irradianceTexture;
+         rr._irradianceTexture = null, Xr._releaseTexture(rr), Br._swapAndDie(rr), rr._irradianceTexture = Wr
```

#### 86. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1225` → after: `L1619-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1619-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1619-L1622) · [Before (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1225)

```diff
-       return isNaN(ss) ? ws : ss
+       const or = (Wr = Mr(Wr)).irradiance;
+       if (!or) return;
+       const mr = new Zr.d;
+       xr.j.FromArrayToRef(or.x, 0, mr.x), xr.j.FromArrayToRef(or.y, 0, mr.y), xr.j.FromArrayToRef(or.z, 0, mr.z), xr.j.FromArrayToRef(or.xx, 0, mr.xx), xr.j.FromArrayToRef(or.yy, 0, mr.yy), xr.j.FromArrayToRef(or.zz, 0, mr.zz), xr.j.FromArrayToRef(or.yz, 0, mr.yz), xr.j.FromArray … [truncated]
```

#### 87. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1227-L1459` → after: `L1624-L1644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1624-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1624-L1644) · [Before (L1227-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1227-L1459)

```diff
-     let Ls = (() => {
-         var ss;
-         let ws, Gs, bs, Zs, Us, qs, ks, ms, rs, Ds, ys, Fs, zs, Os, Is, es, Bs, Hs, Ts, Ss, ts, Rs, Ls, ps, vs, Ys, as, fs, Ns = Cs.g,
-           Xs = [],
-           As = [],
-           ds = [],
-           is = [],
-           sw = [],
-           ww = [],
-           Gw = [],
-           uw = [],
-           nw = [],
-           Ew = [],
-           Jw = [],
-           Kw = [],
-           jw = [],
- ... (217 more removed lines; see GitHub link above)
+     var ir = or(53788);
+     let Pr = !1;
+     class jr {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData(rr, Wr, or, mr, xr) {
+         if (Array.isArray(rr)) return;
+         const Vr = vr(rr);
+         if (Vr) {
+           Wr.width = Vr.width, Wr.height = Vr.width;
+           try {
+             Pr || (Pr = !0, Rr.b.prototype._sphericalPolynomialTargetSize = 0, Rr.b.prototype.forceSphericalPolynomialsRecompute = function() {
+               this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+             }, Object.defineProperty(Rr.b.prototype, "sphericalPolynomial", {
+               get: function() {
+ ... (5 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1461-L1465` → after: `L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1646) · [Before (L1461-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1461-L1465)

```diff
-               });
-             !ss && Gs ? ws.inputMap.splice(ws.inputMap.indexOf(Gs), 1) : ss && !Gs && ws.addEntry({
-               source: "keyboard",
-               modifiers: {
-                 ctrl: !0
+                 return null
```

#### 89. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1467-L1478` → after: `L1648-L1649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1648-L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1648-L1649) · [Before (L1467-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1467-L1478)

```diff
-               interaction: "pan"
-             });
-             const us = ws.getEntry("pointer", "pan", {
-               modifiers: {
-                 ctrl: !0
-               }
-             });
-             !ss && us ? ws.inputMap.splice(ws.inputMap.indexOf(us), 1) : ss && !us && ws.addEntry({
-               source: "pointer",
-               button: 0,
-               modifiers: {
-                 ctrl: !0
+               set: function(rr) {
+                 this._texture && (this._texture._sphericalPolynomial = rr)
```

#### 90. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1480-L1500` → after: `L1651-L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1651-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1651-L1659) · [Before (L1480-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1480-L1500)

```diff
-               interaction: "pan"
-             })
-           }
-           get _panningMouseButton() {
-             return this._panningMouseButtonInternal
-           }
-           set _panningMouseButton(ss) {
-             this._panningMouseButtonInternal = ss;
-             const ws = this.movement.input.getEntry("pointer", "pan", {
-               modifiers: {}
-             });
-             ws && (ws.button = ss)
-           }
-           get isInterpolating() {
-             return this._isInterpolating
-           }
- ... (5 more removed lines; see GitHub link above)
+               enumerable: !0,
+               configurable: !0
+             })), yr(Wr, Vr), Hr(Wr, rr, Vr).then((() => {
+               Wr.isReady = !0, Wr.onLoadedObservable.notifyObservers(Wr), Wr.onLoadedObservable.clear(), mr && mr()
+             }), (rr => {
+               xr?.("Can not upload environment levels", rr)
+             }))
+           } catch (Zr) {
+             xr?.("Can not upload environment file", Zr)
```

#### 91. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1502-L1521` → after: `L1661-L1693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1661-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1661-L1693) · [Before (L1502-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1502-L1521)

```diff
-           set useBouncingBehavior(ss) {
-             ss !== this.useBouncingBehavior && (ss ? (this._bouncingBehavior = new Qs, this.addBehavior(this._bouncingBehavior)) : this._bouncingBehavior && (this.removeBehavior(this._bouncingBehavior), this._bouncingBehavior = null))
-           }
-           get framingBehavior() {
-             return this._framingBehavior
-           }
-           get useFramingBehavior() {
-             return null != this._framingBehavior
-           }
-           set useFramingBehavior(ss) {
-             ss !== this.useFramingBehavior && (ss ? (this._framingBehavior = new Ms, this.addBehavior(this._framingBehavior)) : this._framingBehavior && (this.removeBehavior(this._framingBehavior), this._framingBehavior = null))
-           }
-           get autoRotationBehavior() {
-             return this._autoRotationBehavior
-           }
-           get useAutoRotationBehavior() {
- ... (4 more removed lines; see GitHub link above)
+         } else xr && xr("Can not parse the environment file", null)
+       }
+       loadData() {
+         throw ".env not supported in 2d."
+       }
+     }
+   },
+   53821: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => gr,
+       h: () => Xr
+     });
+     var mr = or(41544),
+       xr = or(41637),
+       Vr = or(41203),
+       Zr = or(41222),
+ ... (17 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1523-L1549` → after: `L1695-L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1695-L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1695-L1898) · [Before (L1523-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1523-L1549)

```diff
-           constructor(ss, ws, Gs, ns, Ks, bs) {
-             var os;
-             let Zs = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
-             super(ss, Es.o.Zero(), bs, Zs), os = this, this.alpha = ((0, us.g)(this, Xs), (0, us.g)(this, As, void 0)), this.beta = ((0, us.g)(this, ds), (0, us.g)(this, is, void 0)), this.radius = ((0, us.g)(this, sw), (0, us.g)(this, ww, void 0)), this.overrideCloneAlphaBetaRad … [truncated]
-               let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-               Gs ? (os.setPosition(ws), os.AZ && os.AZ(Gs)) : os._previousPosition.iW(os._position);
-               const us = Math.cos(os.alpha),
-                 ns = Math.sin(os.alpha),
-                 cs = Math.cos(os.beta);
-               let Es = Math.sin(os.beta);
-               0 === Es && (Es = 1e-4);
-               const Ks = os._getTargetPosition();
-               os._computationVector.Hus(os.radius * us * Es, os.radius * cs, os.radius * ns * Es), Ks.addToRef(os._computationVector, os._newPosition), os._position.iW(os._newPosition);
-               let bs = os.upVector;
-               os.allowUpsideDown && os.beta < 0 && (bs = bs.clone(), bs = bs.Dq()), os._computeViewMatrix(os._position, Ks, bs), os._viewMatrix.addAtIndex(12, os.targetScreenOffset.x), os._viewMatrix.addAtIndex(13, os.targetScreenOffset.y), os._collisionTriggered = !1
-             }, this.Yo = Es.o.Zero(), Ks && this.setTarget(Ks), this.alpha = ws, this.beta = Gs, this.radius = ns, this.getViewMatrix(), this.inputs = new hs(this), this.inputs.addKeyboard().addMouseWheel().addPointers(), this.movement = new Ws(this.RY(), this._position), this.mo … [truncated]
- ... (11 more removed lines; see GitHub link above)
+         }))
+       }
+       setViewport() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
+         this.engine.setViewport(rr)
+       }
+       bindBuffers(rr) {
+         this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, rr)
+       }
+       applyEffectWrapper(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         this.engine.setState(!0), this.engine.depthCullingState.depthTest = Wr, this.engine.stencilState.stencilTest = or, this.engine.enableEffect(rr.drawWrapper), this.bindBuffers(rr.effect), rr.onApplyObservable.notifyObservers({})
+       }
+       saveStates() {
+         this._savedStateDepthTest = this.engine.depthCullingState.depthTest, this._savedStateStencilTest = this.engine.stencilState.stencilTest
+ ... (188 more added lines; see GitHub link above)
```

#### 93. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1551-L1580` → after: `L1900-L1936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1900-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1900-L1936) · [Before (L1551-L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1551-L1580)

```diff
-             const ss = this._getLockedTargetPosition();
-             return ss || this.Yo
-           }
-           storeState() {
-             return this._storedAlpha = this.alpha, this._storedBeta = this.beta, this._storedRadius = this.radius, this._storedTarget = this._getTargetPosition().clone(), this._storedTargetScreenOffset = this.targetScreenOffset.clone(), super.storeState()
-           }
-           _restoreStateValues() {
-             return this.hasStateStored() && this.restoreStateInterpolationFactor > Ps.d && this.restoreStateInterpolationFactor < 1 ? (this.interpolateTo(this._storedAlpha, this._storedBeta, this._storedRadius, this._storedTarget, this._storedTargetScreenOffset, this.restoreState … [truncated]
-           }
-           stopInterpolation() {
-             this._goalAlpha = NaN, this._goalBeta = NaN, this._goalRadius = NaN, this._goalTarget.set(NaN, NaN, NaN), this._goalTargetScreenOffset.set(NaN, NaN)
-           }
-           interpolateTo() {
-             let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.alpha,
-               ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.beta,
-               Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.radius,
- ... (14 more removed lines; see GitHub link above)
+             const Sr = {
+               size: nr,
+               right: Vr,
+               left: xr,
+               up: Zr,
+               down: Rr,
+               front: gr,
+               back: Xr,
+               format: 5,
+               type: xr instanceof Float32Array ? 1 : 0,
+               gammaSpace: Br
+             };
+             rr(this.ConvertCubeMapToSphericalPolynomial(Sr))
+           }))
+         }))
+       }
+ ... (21 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1583-L1608` → after: `L1939-L1956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1939-L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1939-L1956) · [Before (L1583-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1583-L1608)

```diff
-           detachControl() {
-             this.inputs.detachElement(), this._reset && this._reset()
-           }
-           _applyRotationAndZoomDelta(ss, ws, Gs) {
-             const us = this.invertRotation ? -1 : 1;
-             let ns = ss * this._calculateHandednessMultiplier();
-             this.beta < 0 && (ns *= -1), this.alpha += ns * us, this.beta += ws * us, this.radius -= Gs
-           }
-           _applyPanDelta(ss, ws) {
-             const Gs = Es.l.AP[0].Hus(ss, ws, ws);
-             if (this._viewMatrix.invertToRef(this._cameraTransformMatrix), Gs.multiplyInPlace(this.panningAxis), Es.o.TransformNormalToRef(Gs, this._cameraTransformMatrix, this._transformedDirection), this.mapPanning) {
-               const ss = this.upVector,
-                 ws = Es.o.CrossToRef(this._transformedDirection, ss, this._transformedDirection);
-               Es.o.CrossToRef(ss, ws, this._transformedDirection)
-             } else this.panningAxis.y || (this._transformedDirection.y = 0);
-             if (!this._targetHost)
- ... (10 more removed lines; see GitHub link above)
+         }
+         if (rr instanceof Float32Array) return Zr;
+         const gr = new(0, rr.constructor)(Vr);
+         for (let Xr = 0; Xr < Vr; Xr++) gr[Xr] = Zr[Xr] + .5 | 0;
+         return gr
+       }
+       static ConvertCubeMapToSphericalPolynomial(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const or = Wr > 0 ? this._NearestPow2Floor(Wr) : 0;
+         if (or > 0 && rr.size > or) {
+           const Wr = 5 === rr.format ? 4 : 3,
+             mr = ["right", "left", "up", "down", "front", "back"],
+             xr = {};
+           for (const Vr of mr) xr[Vr] = this._DownsampleFace(rr[Vr], rr.size, or, Wr);
+           rr = {
+             ...rr,
+ ... (2 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1610-L1754` → after: `L1958-L1989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1958-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1958-L1989) · [Before (L1610-L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1610-L1754)

```diff
-           _checkInputs() {
-             if (this._collisionTriggered) return;
-             this.inputs.checkInputs();
-             let ss = !1;
-             this.movement.computeCurrentFrameDeltas();
-             const ws = this.movement.rotationDeltaCurrentFrame,
-               Gs = this.movement.zoomDeltaCurrentFrame,
-               us = this.movement.panDeltaCurrentFrame;
-             if (0 === ws.x && 0 === ws.y && 0 === Gs && 0 === us.x && 0 === us.y || (ss = !0, 0 === ws.x && 0 === ws.y && 0 === Gs || this._applyRotationAndZoomDelta(ws.x, ws.y, Gs), 0 === us.x && 0 === us.y || this._applyPanDelta(us.x, us.y)), 0 === this._inertialAlphaOffset &&  … [truncated]
-               this._applyPanDelta(this.inertialPanningX, this.inertialPanningY), this.inertialPanningX *= this.panningInertia, this.inertialPanningY *= this.panningInertia;
-               const ws = this._panningEpsilon;
-               Math.abs(this.inertialPanningX) < ws && (this.inertialPanningX = 0), Math.abs(this.inertialPanningY) < ws && (this.inertialPanningY = 0), ss = !0
-             }
-             if (ss) this.stopInterpolation();
-             else if (this._isInterpolating) {
-               let ss = !1;
- ... (129 more removed lines; see GitHub link above)
+         }
+         const mr = new Vr.c;
+         let Rr = 0;
+         const gr = 2 / rr.size,
+           Xr = gr,
+           nr = .5 * gr,
+           Sr = nr - 1;
+         for (let Vr = 0; Vr < 6; Vr++) {
+           const Wr = this._FileFaces[Vr],
+             or = rr[Wr.name];
+           let Er = Sr;
+           const Br = 5 === rr.format ? 4 : 3;
+           for (let Vr = 0; Vr < rr.size; Vr++) {
+             let Nr = Sr;
+             for (let Xr = 0; Xr < rr.size; Xr++) {
+               const Sr = Wr.worldAxisForFileX.scale(Nr).add(Wr.worldAxisForFileY.scale(Er)).add(Wr.worldAxisForNormal);
+ ... (16 more added lines; see GitHub link above)
```

#### 96. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1756-L1770` → after: `L1991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1991) · [Before (L1756-L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1756-L1770)

```diff
-             super._updateRigCameras()
-           }
-           _calculateLowerRadiusFromModelBoundingSphere(ss, ws) {
-             let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-             const us = Es.o.Distance(ss, ws),
-               ns = this.RY().NP().getAspectRatio(this),
-               cs = Math.tan(this.fov / 2),
-               Ks = cs * ns,
-               bs = .5 * us * Gs,
-               os = bs * Math.sqrt(1 + 1 / (Ks * Ks)),
-               Zs = bs * Math.sqrt(1 + 1 / (cs * cs));
-             return Math.max(os, Zs)
-           }
-           dispose() {
-             this.inputs.clear(), super.dispose()
+             Er += Xr
```

#### 97. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1772-L1773` → after: `L1993-L2054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L1993-L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L1993-L2054) · [Before (L1772-L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1772-L1773)

```diff
-           getClassName() {
-             return "ArcRotateCamera"
+         }
+         const Er = 6 * (4 * Math.PI) / 6 / Rr;
+         return mr.scaleInPlace(Er), mr.convertIncidentRadianceToIrradiance(), mr.convertIrradianceToLambertianRadiance(), Vr.d.FromHarmonics(mr)
+       }
+     }
+     gr._FileFaces = [new Rr("right", new mr.j(1, 0, 0), new mr.j(0, 0, -1), new mr.j(0, -1, 0)), new Rr("left", new mr.j(-1, 0, 0), new mr.j(0, 0, 1), new mr.j(0, -1, 0)), new Rr("up", new mr.j(0, 1, 0), new mr.j(1, 0, 0), new mr.j(0, 0, 1)), new Rr("down", new mr.j(0, -1, 0), ne … [truncated]
+   },
+   53825: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       Dispose: () => Dr,
+       DumpData: () => zr,
+       DumpDataAsync: () => Ur,
+       DumpFramebuffer: () => Nr,
+       DumpTools: () => pr,
+       EncodeImageAsync: () => Br,
+       RegisterDumpTools: () => Lr
+ ... (46 more added lines; see GitHub link above)
```

#### 98. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L1775-L2155` → after: `L2056-L2058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L2056-L2058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L2056-L2058) · [Before (L1775-L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L1775-L2155)

```diff
-         }, (() => {
-           const cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ns[Symbol.metadata] ?? null) : void 0;
-           ws = [(0, ns.P)()], Gs = [(0, ns.P)()], bs = [(0, ns.P)()], Zs = [(0, ns.P)()], Us = [(0, ns.L)("target")], qs = [(0, ns.y)("targetHost")], ks = [(0, ns.P)()], ms = [(0, ns.P)()], rs = [(0, ns.P)()], Ds = [(0, ns.P)()], ys = [(0, ns.P)()], Fs = [(0, ns.P)()], zs = [(0,  … [truncated]
-             kind: "getter",
-             name: "inertialAlphaOffset",
-             static: !1,
-             private: !1,
-             access: {
-               has: ss => "inertialAlphaOffset" in ss,
-               get: ss => ss.inertialAlphaOffset
-             },
-             metadata: cs
-           }, null, Xs), (0, us.f)(ss, null, ms, {
-             kind: "getter",
-             name: "inertialBetaOffset",
-             static: !1,
- ... (365 more removed lines; see GitHub link above)
+         }
+       }()), await nr
+     }
```

#### 99. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L2157-L2232` → after: `L2060-L2141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R2060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L2060-L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L2060-L2141) · [Before (L2157-L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L2157-L2232)

```diff
-         var ss;
-         let ws, Gs, bs = Ks.e,
-           os = [],
-           Zs = [],
-           Us = [],
-           Ps = [];
-         return ss = class extends bs {
-           constructor(ss, ws, Gs, ns) {
-             super(ss, Gs, ns), this.groundColor = (0, us.g)(this, os, new Es.d(0, 0, 0)), this.direction = ((0, us.g)(this, Zs), (0, us.g)(this, Us, void 0)), (0, us.g)(this, Ps), this.direction = ws || cs.o.Up()
-           }
-           _buildUniformLayout() {
-             this._uniformBuffer.addUniform("vLightData", 4), this._uniformBuffer.addUniform("vLightDiffuse", 4), this._uniformBuffer.addUniform("vLightSpecular", 4), this._uniformBuffer.addUniform("vLightGround", 3), this._uniformBuffer.addUniform("shadowsInfo", 3), this._uniform … [truncated]
-           }
-           getClassName() {
-             return "HemisphericLight"
-           }
- ... (60 more removed lines; see GitHub link above)
+       var rr;
+       let Wr, or = [];
+       return rr = class {
+         static async EncodeImageAsync(rr, Wr, or, mr, xr, Zr) {
+           const dr = await Sr(),
+             Rr = dr.dumpEngine;
+           Rr.engine.setSize(Wr, or, !0);
+           const gr = Rr.engine.createRawTexture(rr, Wr, or, 5, !1, !xr, 1);
+           return Rr.renderer.setViewport(), Rr.renderer.applyEffectWrapper(Rr.wrapper), Rr.wrapper.effect._bindTexture("textureSampler", gr), Rr.renderer.draw(), gr.dispose(), await new Promise(((rr, Wr) => {
+             Vr.g.ToBlob(dr.canvas, (or => {
+               or ? rr(or) : Wr(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
+             }), mr, Zr)
+           }))
+         }
+       }, (() => {
+         const xr = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+ ... (66 more added lines; see GitHub link above)
```

#### 100. `bundles/bloxd.io/chunks/js/334.js` (Changed code · before: `L2235` → after: `L2144-L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069R2144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-d07272e6a7dccafd3174ac56c9e6c785ff713b6d16ec8b8844abd0f140722069) · [After (L2144-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/334.js#L2144-L2146) · [Before (L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/334.js#L2235)

```diff
-       Us || (Us = !0, bs.b.AddNodeConstructor("Light_Type_3", ((ss, ws) => () => new Zs(ss, cs.o.Zero(), ws))), (0, os.c)("BABYLON.HemisphericLight", Zs))
+       if (Kr) return;
+       Kr = !0;
+       Vr.g.DumpData = zr, Vr.g.DumpDataAsync = Ur, Vr.g.DumpFramebuffer = Nr
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/335.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/335.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6)

#### 1. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/335.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/335.js#L4-L6)

```diff
-   44899: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => ns
+   53795: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       _IESTextureLoader: () => dr
```

#### 2. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/335.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/335.js#L8)

```diff
-     var us = Gs(44520);
+     var mr = or(41396);
```

#### 3. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L11-L78` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/335.js#L11) · [Before (L11-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/335.js#L11-L78)

```diff
-       return class extends ss {
-         constructor() {
-           super(...arguments);
-           const ss = new.target;
-           if (!ss[Symbol.metadata]) {
-             const ws = Object.getPrototypeOf(ss)?.[Symbol.metadata];
-             ss[Symbol.metadata] = ws ? Object.create(ws) : {}
-           }
-           const ws = (0, us.e)(ss[Symbol.metadata]);
-           ws._imageProcessingConfiguration || (ws._imageProcessingConfiguration = {
-             type: 9,
-             sourceName: void 0
-           })
-         }
-         get imageProcessingConfiguration() {
-           return this._imageProcessingConfiguration
- ... (52 more removed lines; see GitHub link above)
+       return rr.split(" ").filter((rr => "" !== rr)).map((rr => parseFloat(rr)))
```

#### 4. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L88-L114` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/335.js#L14-L17) · [Before (L88-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/335.js#L88-L114)

```diff
-     function ns(ss) {
-       return class extends ss {
-         constructor() {
-           super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING … [truncated]
-         }
-       }
-     }
-     class cs extends us.d {
-       constructor() {
-         super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this. … [truncated]
-       }
-     }
-   },
-   44861: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => Us
- ... (11 more removed lines; see GitHub link above)
+     function Vr(rr, Wr, or) {
+       for (; or.length !== Wr;) {
+         const Wr = xr(rr.lines[rr.index++]);
+         or.push(...Wr)
```

#### 5. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L403-L407` → after: `L21-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L21-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/335.js#L21-L44) · [Before (L403-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/335.js#L403-L407)

```diff
-     function cs(ss, ws) {
-       let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
-       const us = ws(ss);
-       if (!Number.isInteger(us) || us < 0 || us > Gs) throw new Error(`Invalid geometry object ID ${us} for mesh "${ss.name}". Object IDs must be integers between 0 and 0x${Gs.toString(16).toUpperCase()}.`);
-       return us
+     function Zr(rr, Wr, or) {
+       let xr = 0,
+         Vr = 0,
+         Zr = 0,
+         dr = 0,
+         Rr = 0,
+         gr = 0;
+       for (let mr = 0; mr < rr.numberOfHorizontalAngles - 1; mr++)
+         if (or < rr.horizontalAngles[mr + 1] || mr === rr.numberOfHorizontalAngles - 2) {
+           Vr = mr, Zr = rr.horizontalAngles[mr], dr = rr.horizontalAngles[mr + 1];
+           break
+         } for (let mr = 0; mr < rr.numberOfVerticalAngles - 1; mr++)
+         if (Wr < rr.verticalAngles[mr + 1] || mr === rr.numberOfVerticalAngles - 2) {
+           xr = mr, Rr = rr.verticalAngles[mr], gr = rr.verticalAngles[mr + 1];
+           break
+         } const Xr = dr - Zr,
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L982-L1332` → after: `L48-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L48-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/335.js#L48-L88) · [Before (L982-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/335.js#L982-L1332)

```diff
-         this.previousWorldMatrices = {}, this.previousBones = {}
-       }
-       static AddUniforms(ss) {
-         ss.push("previousWorld", "previousViewProjection", "mPreviousBones")
-       }
-       static AddSamplers(ss) {}
-       bindForSubMesh(ss, ws, Gs, us, ns) {
-         if (ws.prePassRenderer && ws.prePassRenderer.enabled && ws.prePassRenderer.currentRTisSceneRT && (-1 !== ws.prePassRenderer.getIndex(2) || -1 !== ws.prePassRenderer.getIndex(11))) {
-           this.previousWorldMatrices[Gs.uniqueId] || (this.previousWorldMatrices[Gs.uniqueId] = us.clone()), this.previousViewProjection || (this.previousViewProjection = ws.getTransformMatrix().clone(), this.currentViewProjection = ws.getTransformMatrix().clone());
-           const ns = ws.NP();
-           this.currentViewProjection.updateFlag !== ws.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = ns.frameId, this.previousViewProjection.iW(this.currentViewProjection), this.currentViewProjection.iW(ws.getTransformMatrix())) : this._lastUpdateFrameId !== ns.fra … [truncated]
-         }
-       }
-     }
-   },
-   44890: (ss, ws, Gs) => {
- ... (335 more removed lines; see GitHub link above)
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".ies not supported in Cube."
+       }
+       loadData(rr, Wr, or) {
+         const mr = function(rr) {
+           const Wr = {
+               lines: new TextDecoder("utf-8").decode(rr).split("\n"),
+               index: 0
+             },
+             or = {
+               version: Wr.lines[0],
+               candelaValues: [],
+               horizontalAngles: [],
+               verticalAngles: [],
+ ... (25 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/335.js` (Changed code · before: `L1334-L2728` → after: `L90-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-1fc111d39c2966543ad4b25abf5338e6e8602b045fd44a750c06c4490d3e7dc6) · [After (L90-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/335.js#L90-L99) · [Before (L1334-L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/335.js#L1334-L2728)

```diff
-           get opacityFresnelParameters() {
-             return (0, us.b)(this, Ns, "f")
-           }
-           set opacityFresnelParameters(ss) {
-             (0, us.e)(this, Ns, ss, "f")
-           }
-           get reflectionFresnelParameters() {
-             return (0, us.b)(this, Xs, "f")
-           }
-           set reflectionFresnelParameters(ss) {
-             (0, us.e)(this, Xs, ss, "f")
-           }
-           get refractionFresnelParameters() {
-             return (0, us.b)(this, As, "f")
-           }
-           set refractionFresnelParameters(ss) {
- ... (1379 more removed lines; see GitHub link above)
+           return {
+             width: 180,
+             height: 1,
+             data: Xr
+           }
+         }(new Uint8Array(rr.buffer, rr.byteOffset, rr.byteLength));
+         or(mr.width, mr.height, !!Wr.useMipMaps, !1, (() => {
+           const rr = Wr.pD();
+           Wr.type = 1, Wr.format = 6, Wr._gammaSpace = !1, rr._uploadDataToTextureDirectly(Wr, mr.data)
+         }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/336.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/336.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028)

#### 1. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/336.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/336.js#L4-L6)

```diff
-   44810: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       c: () => us
+   53807: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       _BasisTextureLoader: () => Dr
```

#### 2. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L8-L2029` → after: `L8-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/336.js#L8-L28) · [Before (L8-L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/336.js#L8-L2029)

```diff
-     class us {
-       constructor(ss, ws, Gs) {
-         this.bu = ss, this.bv = ws, this.oU = Gs, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
-       }
-     }
-   },
-   44816: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => Es
-     });
-     var us = Gs(41101),
-       ns = Gs(41092),
-       cs = Gs(41096);
-     class Es {
-       constructor(ss, ws, Gs) {
-         this.vectors = (0, us.b)(8, ns.o.Zero), this.center = ns.o.Zero(), this.centerWorld = ns.o.Zero(), this.extendSize = ns.o.Zero(), this.extendSizeWorld = ns.o.Zero(), this.directions = (0, us.b)(3, ns.o.Zero), this.vectorsWorld = (0, us.b)(8, ns.o.Zero), this.minimumWorld  … [truncated]
- ... (2006 more removed lines; see GitHub link above)
+     var mr, xr = or(41513),
+       Vr = or(41230),
+       Zr = or(43383),
+       dr = or(41200);
+ 
+     function Rr() {
+       const rr = 0,
+         Wr = 1,
+         or = 2,
+         mr = 3,
+         xr = 6,
+         Vr = 8,
+         Zr = 9,
+         dr = 10,
+         Rr = 14;
+       let gr = null;
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2031-L2032` → after: `L30-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L30-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/336.js#L30-L46) · [Before (L2031-L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/336.js#L2031-L2032)

```diff
-           const ss = ws.getShadowMap();
-           ss && ss.renderList && ss.renderList.length > 0 && (Ks.shadowEnabled = !0, ws.prepareDefines(ns, us))
+           Zr = function(rr, Wr, or, mr) {
+             const xr = new Uint16Array(4),
+               Vr = new Uint16Array(or * mr),
+               Zr = or / 4,
+               dr = mr / 4;
+             for (let Rr = 0; Rr < dr; Rr++)
+               for (let mr = 0; mr < Zr; mr++) {
+                 const dr = Wr + 8 * (Rr * Zr + mr);
+                 xr[0] = rr[dr] | rr[dr + 1] << 8, xr[1] = rr[dr + 2] | rr[dr + 3] << 8, xr[2] = (2 * (31 & xr[0]) + 1 * (31 & xr[1])) / 3 | (2 * (2016 & xr[0]) + 1 * (2016 & xr[1])) / 3 & 2016 | (2 * (63488 & xr[0]) + 1 * (63488 & xr[1])) / 3 & 63488, xr[3] = (2 * (31 & xr[1]) +  … [truncated]
+                 for (let Wr = 0; Wr < 4; Wr++) {
+                   const Zr = rr[dr + 4 + Wr];
+                   let gr = (4 * Rr + Wr) * or + 4 * mr;
+                   Vr[gr++] = xr[3 & Zr], Vr[gr++] = xr[Zr >> 2 & 3], Vr[gr++] = xr[Zr >> 4 & 3], Vr[gr] = xr[Zr >> 6 & 3]
+                 }
+               }
+             return Vr
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2035-L2048` → after: `L50-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L50-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/336.js#L50-L58) · [Before (L2035-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/336.js#L2035-L2048)

```diff
-       Gs.lightmapMode != cs.e.LIGHTMAP_DEFAULT ? (Ks.lightmapMode = !0, ns["LIGHTMAPEXCLUDED" + us] = !0, ns["LIGHTMAPNOSPECULAR" + us] = Gs.lightmapMode == cs.e.LIGHTMAP_SHADOWSONLY) : (ns["LIGHTMAPEXCLUDED" + us] = !1, ns["LIGHTMAPNOSPECULAR" + us] = !1)
-     }
- 
-     function ts(ss, ws, Gs, us, ns) {
-       let cs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-         Ks = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         bs = function(ss, ws) {
-           let Gs = !1;
-           if (ss.activeCamera) {
-             const us = ws.CAMERA_ORTHOGRAPHIC ? 1 : 0,
-               ns = ws.CAMERA_PERSPECTIVE ? 1 : 0,
-               cs = 1 === ss.activeCamera.mode ? 1 : 0,
-               Es = 0 === ss.activeCamera.mode ? 1 : 0;
-             (us ^ cs || ns ^ Es) && (ws.CAMERA_ORTHOGRAPHIC = 1 === cs, ws.CAMERA_PERSPECTIVE = 1 === Es, Gs = !0)
+       onmessage = nr => {
+         if ("init" === nr.data.action) {
+           if (nr.data.url) try {
+             importScripts(nr.data.url)
+           } catch (Sr) {
+             postMessage({
+               action: "error",
+               error: Sr
+             })
```

#### 5. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2050-L2092` → after: `L60-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L60-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/336.js#L60-L116) · [Before (L2050-L2092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/336.js#L2050-L2092)

```diff
-           return Gs
-         }(ss, us);
-       !1 !== cs && (bs = (0, Es.k)(Gs, ss, us)), us.DEPTHPREPASS !== !ws.getColorWrite() && (us.DEPTHPREPASS = !us.DEPTHPREPASS, bs = !0), us.INSTANCES !== ns && (us.INSTANCES = ns, bs = !0), us.THIN_INSTANCES !== Ks && (us.THIN_INSTANCES = Ks, bs = !0), bs && us.markAsUnprocesse … [truncated]
-     }
-     const Rs = 40,
-       Ws = 64,
-       Vs = new WeakMap,
-       Ls = new WeakSet;
- 
-     function ps(ss, ws, Gs, ns) {
-       let cs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-         Es = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-         Ks = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
-       if (!ws._areAttributesDirty && ws._needNormals === ws._normals && ws._needUVs === ws._uvs) return !1;
-       ws._normals = ws._needNormals, ws._uvs = ws._needUVs, ws.NORMAL = ws._needNormals && ss.isVerticesDataPresent("normal"), ws._needNormals && ss.isVerticesDataPresent("tangent") && (ws.TANGENT = !0);
-       for (let us = 1; us <= 6; ++us) ws["UV" + us] = !!ws._needUVs && ss.isVerticesDataPresent(`uv${1===us?"":us}`);
- ... (27 more removed lines; see GitHub link above)
+           gr || (gr = BASIS({
+             wasmBinary: nr.data.wasmBinary
+           })), null !== gr && gr.then((rr => {
+             BASIS = rr, rr.initializeBasis(), postMessage({
+               action: "init"
+             })
+           }))
+         } else if ("transcode" === nr.data.action) {
+           const gr = nr.data.config,
+             Sr = nr.data.imageData,
+             Er = new BASIS.BasisFile(Sr),
+             Br = function(rr) {
+               const Wr = rr.getHasAlpha(),
+                 or = rr.getNumImages(),
+                 mr = [];
+               for (let xr = 0; xr < or; xr++) {
+ ... (41 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2096-L2293` → after: `L120-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L120-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/336.js#L120-L129) · [Before (L2096-L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/336.js#L2096-L2293)

```diff
-         } else ws.NUM_BONE_INFLUENCERS = 0, ws.BonesPerMesh = 0, void 0 !== ws.BONETEXTURE && (ws.BONETEXTURE = !1)
-       }(ss, ws), cs && function(ss, ws) {
-         const Gs = ss.morphTargetManager;
-         Gs ? (ws.MORPHTARGETS_UV = Gs.supportsUVs && ws.UV1, ws.MORPHTARGETS_UV2 = Gs.supportsUV2s && ws.UV2, ws.MORPHTARGETS_TANGENT = Gs.supportsTangents && ws.TANGENT, ws.MORPHTARGETS_NORMAL = Gs.supportsNormals && ws.NORMAL, ws.MORPHTARGETS_POSITION = Gs.supportsPositions, ws … [truncated]
-       }(ss, ws), Ks && function(ss, ws) {
-         const Gs = ss.bakedVertexAnimationManager;
-         ws.BAKED_VERTEX_ANIMATION_TEXTURE = !(!Gs || !Gs.isEnabled)
-       }(ss, ws), !0
-     }
- 
-     function vs(ss, ws) {
-       if (ss.activeCamera) {
-         const Gs = ws.MULTIVIEW;
-         ws.MULTIVIEW = null !== ss.activeCamera.outputRenderTarget && ss.activeCamera.outputRenderTarget.getViewCount() > 1, ws.MULTIVIEW != Gs && ws.markAsUnprocessed()
-       }
-     }
- ... (182 more removed lines; see GitHub link above)
+           Er.close(), Er.delete(), Ur && (Nr = -1), zr ? postMessage({
+             action: "transcode",
+             success: zr,
+             id: nr.data.id,
+             fileInfo: Br,
+             format: Nr
+           }, Dr) : postMessage({
+             action: "transcode",
+             success: zr,
+             id: nr.data.id
```

#### 7. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2297-L2303` → after: `L133-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L133-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/336.js#L133-L181) · [Before (L2297-L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/336.js#L2297-L2303)

```diff
-       return Gs
-     }
- 
-     function cs(ss, ws) {
-       ws.forEach(((ws, Gs) => {
-         const us = `vp_${Gs}_info`;
-         ss.setFloat4(us, ws.offset, ws.stride, ws.type, ws.normalized ? 1 : 0)
+     }! function(rr) {
+       rr[rr.cTFETC1 = 0] = "cTFETC1", rr[rr.cTFETC2 = 1] = "cTFETC2", rr[rr.cTFBC1 = 2] = "cTFBC1", rr[rr.cTFBC3 = 3] = "cTFBC3", rr[rr.cTFBC4 = 4] = "cTFBC4", rr[rr.cTFBC5 = 5] = "cTFBC5", rr[rr.cTFBC7 = 6] = "cTFBC7", rr[rr.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", rr[rr.cTFPVR … [truncated]
+     }(mr || (mr = {}));
+     const gr = {
+       JSModuleURL: `${xr.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
+       WasmModuleURL: `${xr.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
+     };
+     let Xr = null,
+       nr = null,
+       Sr = 0;
+     const Er = async () => (Xr || (Xr = new Promise(((rr, Wr) => {
+       nr ? rr(nr) : xr.g.LoadFileAsync(xr.g.GetBabylonScriptURL(gr.WasmModuleURL)).then((or => {
+         if ("function" !== typeof URL) return Wr("Basis transcoder requires an environment with a URL constructor");
+         const mr = URL.createObjectURL(new Blob([`(${Rr})()`], {
+           type: "application/javascript"
+         }));
+ ... (33 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2305-L2333` → after: `L183-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L183-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/336.js#L183-L196) · [Before (L2305-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/336.js#L2305-L2333)

```diff
-     }
-   },
-   44818: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => Ks,
-       f: () => bs
-     });
-     var us = Gs(44511),
-       ns = Gs(41092),
-       cs = Gs(44513);
-     let Es = (() => {
-       var ss;
-       let ws, Gs, ns = [];
-       return ss = class {
-         static extractMinAndMaxIndexed(ss, ws, Gs, us, ns, cs) {
-           for (let Es = Gs; Es < Gs + us; Es++) {
- ... (13 more removed lines; see GitHub link above)
+     }, Nr = (rr, Wr) => {
+       let or = Wr._gl?.TEXTURE_2D;
+       rr.isCube && (or = Wr._gl?.TEXTURE_CUBE_MAP), Wr._bindTextureDirectly(or, rr, !0)
+     }, Ur = (rr, Wr) => {
+       const or = rr.pD();
+       for (let xr = 0; xr < Wr.fileInfo.images.length; xr++) {
+         const Rr = Wr.fileInfo.images[xr].levels[0];
+         if (rr._invertVScale = rr.invertY, -1 === Wr.format || Wr.format === mr.cTFRGB565)
+           if (rr.type = 10, rr.format = 4, !or._features.basisNeedsPOT || Math.log2(Rr.width) % 1 === 0 && Math.log2(Rr.height) % 1 === 0) rr._invertVScale = !rr.invertY, rr.width = Rr.width + 3 & -4, rr.height = Rr.height + 3 & -4, rr.samplingMode = 2, Nr(rr, or), or._uploadData … [truncated]
+           else {
+             const Wr = new dr.e(or, 2);
+             rr._invertVScale = rr.invertY, Wr.type = 10, Wr.format = 4, Wr.width = Rr.width + 3 & -4, Wr.height = Rr.height + 3 & -4, Nr(Wr, or), or._uploadDataToTextureDirectly(Wr, new Uint16Array(Rr.transcodedPixels.buffer), xr, 0, 4, !0), or._rescaleTexture(Wr, rr, or.scenes[0 … [truncated]
+               or._releaseTexture(Wr), Nr(rr, or)
+             }))
```

#### 9. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2490-L2494` → after: `L209-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L209-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/336.js#L209-L212) · [Before (L2490-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/336.js#L2490-L2494)

```diff
-       refreshBoundingInfo() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
-         if (ss || (ss = this._renderingMesh.getVerticesData(ns.h.PositionKind)), !ss) return this._boundingInfo = this._mesh.P_(), this;
-         const ws = this._renderingMesh.lJs();
+     }, zr = {
+       JSModuleURL: gr.JSModuleURL,
+       WasmModuleURL: gr.WasmModuleURL,
+       GetInternalFormatFromBasisFormat: (rr, Wr) => {
```

#### 10. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2496-L2624` → after: `L214-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L214-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/336.js#L214-L231) · [Before (L2496-L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/336.js#L2496-L2624)

```diff
-         if (0 === this.indexStart && this.indexCount === ws.length) {
-           const ss = this._renderingMesh.P_();
-           Gs = {
-             minimum: ss.minimum.clone(),
-             maximum: ss.maximum.clone()
-           }
-         } else Gs = (0, Ks.d)(ss, ws, this.indexStart, this.indexCount, this._renderingMesh.geometry.boundingBias);
-         return this._boundingInfo ? this._boundingInfo.reConstruct(Gs.minimum, Gs.maximum) : this._boundingInfo = new Es.c(Gs.minimum, Gs.maximum), this
-       }
-       _checkCollision(ss) {
-         return this.P_()._checkCollision(ss)
-       }
-       updateBoundingInfo(ss) {
-         let ws = this.P_();
-         return ws || (this.refreshBoundingInfo(), ws = this.P_()), ws && ws.update(ss), this
-       }
- ... (113 more removed lines; see GitHub link above)
+         switch (rr) {
+           case mr.cTFETC1:
+             or = 36196;
+             break;
+           case mr.cTFBC1:
+             or = 33776;
+             break;
+           case mr.cTFBC4:
+             or = 33779;
+             break;
+           case mr.cTFASTC_4x4:
+             or = 37808;
+             break;
+           case mr.cTFETC2:
+             or = 37496;
+             break;
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2628-L2646` → after: `L243-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L243-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/336.js#L243-L283) · [Before (L2628-L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/336.js#L2628-L2646)

```diff
-       dispose() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._linesIndexBuffer && (this._mesh.RY().NP()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
-         const ws = this._mesh.JI.indexOf(this);
-         this._mesh.JI.splice(ws, 1), this.resetDrawCache(void 0, ss)
-       }
-       getClassName() {
-         return "SubMesh"
-       }
-       static CreateFromIndices(ss, ws, Gs, us, ns) {
-         let cs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           Es = Number.MAX_VALUE,
-           Ks = -Number.MAX_VALUE;
-         const bs = (ns || us).lJs();
-         for (let os = ws; os < ws + Gs; os++) {
-           const ss = bs[os];
- ... (3 more removed lines; see GitHub link above)
+       loadCubeData(rr, Wr, or, mr, Vr) {
+         if (Array.isArray(rr)) return;
+         const Zr = Wr.pD().getCaps(),
+           dr = {
+             supportedCompressionFormats: {
+               etc1: !!Zr.etc1,
+               s3tc: !!Zr.s3tc,
+               pvrtc: !!Zr.pvrtc,
+               etc2: !!Zr.etc2,
+               astc: !!Zr.astc,
+               bc7: !!Zr.bptc
+             }
+           };
+         Br(rr, dr).then((rr => {
+           const or = rr.fileInfo.images[0].levels.length > 1 && Wr.generateMipMaps;
+           Ur(Wr, rr), Wr.pD()._setCubeMapTextureParams(Wr, or), Wr.isReady = !0, Wr.onLoadedObservable.notifyObservers(Wr), Wr.onLoadedObservable.clear(), mr && mr()
+ ... (25 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/336.js` (Changed code · before: `L2648` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53597d18b27904ff0832b929ba44e8fd5a93e0b658dd4fe96d73316477dc7028) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/336.js#L285) · [Before (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/336.js#L2648)

```diff
-     }(us = Zs.prototype).projectToRef ?? (us.projectToRef = (0, os.j)("SubMesh", "projectToRef"))
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/337.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/337.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557)

#### 1. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/337.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/337.js#L4-L6)

```diff
-   57476: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => us
+   53834: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       _HDRTextureLoader: () => Xr
```

#### 2. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L8-L26` → after: `L8-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/337.js#L8-L28) · [Before (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/337.js#L8-L26)

```diff
-     class us {}
-     us.AUTOSAMPLERSUFFIX = "Sampler", us.DISABLEUA = "#define DISABLE_UNIFORMITY_ANALYSIS", us.ALPHA_DISABLE = 0, us.ALPHA_ADD = 1, us.ALPHA_COMBINE = 2, us.ALPHA_SUBTRACT = 3, us.ALPHA_MULTIPLY = 4, us.ALPHA_MAXIMIZED = 5, us.ALPHA_ONEONE = 6, us.ALPHA_PREMULTIPLIED = 7, us.ALPH … [truncated]
-   },
-   57455: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       d: () => bs
-     });
-     var us = Gs(44511),
-       ns = Gs(44513),
-       cs = Gs(41092),
-       Es = Gs(44772),
-       Ks = Gs(44741);
-     let bs = (() => {
-       var ss;
-       let ws, Gs, bs, os, Zs = Es.e,
-         Us = [];
- ... (3 more removed lines; see GitHub link above)
+     var mr = or(41374);
+     class xr {
+       static ConvertPanoramaToCubemap(rr, Wr, or, mr) {
+         let xr, Vr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           Zr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!rr) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (rr.length != Wr * or * 3) {
+           if (rr.length != Wr * or * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           xr = 4
+         } else xr = 3;
+         return {
+           front: this.CreateCubemapTexture(mr, this.FACE_FRONT, rr, Wr, or, Vr, Zr, xr),
+           back: this.CreateCubemapTexture(mr, this.FACE_BACK, rr, Wr, or, Vr, Zr, xr),
+           left: this.CreateCubemapTexture(mr, this.FACE_LEFT, rr, Wr, or, Vr, Zr, xr),
+           right: this.CreateCubemapTexture(mr, this.FACE_RIGHT, rr, Wr, or, Vr, Zr, xr),
+           up: this.CreateCubemapTexture(mr, this.FACE_UP, rr, Wr, or, Vr, Zr, xr),
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L28-L29` → after: `L30-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L30-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/337.js#L30-L72) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/337.js#L28-L29)

```diff
-         _setPosition(ss) {
-           this._position = ss
+       }
+       static CreateCubemapTexture(rr, Wr, or, mr, xr, Vr, Zr, dr) {
+         const Rr = new ArrayBuffer(rr * rr * 4 * 3),
+           gr = new Float32Array(Rr),
+           Xr = Vr ? Math.max(1, Math.round(mr / 4 / rr)) : 1,
+           nr = 1 / Xr,
+           Sr = nr * nr,
+           Er = Wr[1].subtract(Wr[0]).scale(nr / rr),
+           Br = Wr[3].subtract(Wr[2]).scale(nr / rr),
+           Nr = 1 / rr;
+         let Ur = 0;
+         for (let zr = 0; zr < rr; zr++)
+           for (let Vr = 0; Vr < Xr; Vr++) {
+             let Vr = Wr[0],
+               Rr = Wr[2];
+             for (let Wr = 0; Wr < rr; Wr++)
+ ... (27 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L232-L261` → after: `L76-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L76-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/337.js#L76-L108) · [Before (L232-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/337.js#L232-L261)

```diff
-   },
-   57506: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => us.e
-     });
-     var us = Gs(44937);
-     (0, us.i)()
-   },
-   57459: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => us.d
-     });
-     var us = Gs(44960);
-     (0, us.f)()
-   },
-   44960: (ss, ws, Gs) => {
- ... (14 more removed lines; see GitHub link above)
+ 
+     function Vr(rr, Wr, or, mr, xr, Vr) {
+       xr > 0 ? (xr = function(rr, Wr) {
+         return Wr > 1023 ? rr * Math.pow(2, 1023) * Math.pow(2, Wr - 1023) : Wr < -1074 ? rr * Math.pow(2, -1074) * Math.pow(2, Wr + 1074) : rr * Math.pow(2, Wr)
+       }(1, xr - 136), rr[Vr + 0] = Wr * xr, rr[Vr + 1] = or * xr, rr[Vr + 2] = mr * xr) : (rr[Vr + 0] = 0, rr[Vr + 1] = 0, rr[Vr + 2] = 0)
+     }
+ 
+     function Zr(rr, Wr) {
+       let or, mr = "";
+       for (let xr = Wr; xr < rr.length - Wr && (or = String.fromCharCode(rr[xr]), "\n" != or); xr++) mr += or;
+       return mr
+     }
+ 
+     function dr(rr) {
+       let Wr = Zr(rr, 0);
+       if ("#" != Wr[0] || "?" != Wr[1]) throw "Bad HDR Format.";
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L263-L340` → after: `L110-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L110-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/337.js#L110-L134) · [Before (L263-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/337.js#L263-L340)

```diff
-       constructor(ss) {
-         let ws = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-           us = arguments.length > 5 ? arguments[5] : void 0,
-           ns = arguments.length > 6 ? arguments[6] : void 0,
-           Ks = arguments.length > 7 ? arguments[7] : void 0;
-         super(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null, ws, arguments.length > 4 ? arguments[4] : void 0), this.useVertexColor = us, this.useVertexAlpha = ns, this.color = new  … [truncated]
-         const bs = {
-           attributes: [Es.h.PositionKind],
-           uniforms: ["world", "viewProjection"],
-           needAlphaBlending: !0,
-           defines: [],
-           useClipPlane: null,
-           shaderLanguage: 0
-         };
-         if (this.useVertexAlpha ? bs.defines.push("#define VERTEXALPHA") : bs.needAlphaBlending = !1, this.useVertexColor ? (bs.defines.push("#define VERTEXCOLOR"), bs.attributes.push(Es.h.ColorKind)) : (bs.uniforms.push("color"), this._color4 = new cs.e), Ks) this.material = Ks;
-         else {
- ... (62 more removed lines; see GitHub link above)
+     }
+ 
+     function Rr(rr, Wr) {
+       return function(rr, Wr) {
+         let or = Wr.height;
+         const mr = Wr.width;
+         let xr, Zr, dr, Rr, Xr, nr, Sr, Er, Br = Wr.dataPosition;
+         const Nr = new ArrayBuffer(4 * mr),
+           Ur = new Uint8Array(Nr),
+           zr = new ArrayBuffer(Wr.width * Wr.height * 4 * 3),
+           Dr = new Float32Array(zr);
+         for (; or > 0;) {
+           if (xr = rr[Br++], Zr = rr[Br++], dr = rr[Br++], Rr = rr[Br++], 2 != xr || 2 != Zr || 128 & dr || Wr.width < 8 || Wr.width > 32767) return gr(rr, Wr);
+           if ((dr << 8 | Rr) != mr) throw "HDR Bad header format, wrong scan line width";
+           for (nr = 0, Er = 0; Er < 4; Er++)
+             for (Sr = (Er + 1) * mr; nr < Sr;)
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L344-L345` → after: `L150-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L150-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/337.js#L150-L155) · [Before (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/337.js#L344-L345)

```diff
-       serialize(ss) {
-         super.serialize(ss), ss.color = this.color.MJs(), ss.alpha = this.alpha
+       return Sr
+     }
+     xr.FACE_LEFT = [new mr.j(-1, -1, -1), new mr.j(1, -1, -1), new mr.j(-1, 1, -1), new mr.j(1, 1, -1)], xr.FACE_RIGHT = [new mr.j(1, -1, 1), new mr.j(-1, -1, 1), new mr.j(1, 1, 1), new mr.j(-1, 1, 1)], xr.FACE_FRONT = [new mr.j(1, -1, -1), new mr.j(1, -1, 1), new mr.j(1, 1, -1), … [truncated]
+     class Xr {
+       constructor() {
+         this.supportCascades = !1
```

#### 7. `bundles/bloxd.io/chunks/js/337.js` (Changed code · before: `L347-L349` → after: `L157-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-04bbaa8729ec150b341b1704e960b628ad4ef194a268bda69f43568ba9955557) · [After (L157-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/337.js#L157-L170) · [Before (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/337.js#L347-L349)

```diff
-       static Parse(ss, ws) {
-         const Gs = new Ps(ss.name, ws);
-         return Gs.color = cs.d.FromArray(ss.color), Gs.alpha = ss.alpha, Gs
+       loadCubeData() {
+         throw ".hdr not supported in Cube."
+       }
+       loadData(rr, Wr, or) {
+         const mr = new Uint8Array(rr.buffer, rr.byteOffset, rr.byteLength),
+           xr = dr(mr),
+           Vr = Rr(mr, xr),
+           Zr = xr.width * xr.height,
+           gr = new Float32Array(4 * Zr);
+         for (let dr = 0; dr < Zr; dr += 1) gr[4 * dr] = Vr[3 * dr], gr[4 * dr + 1] = Vr[3 * dr + 1], gr[4 * dr + 2] = Vr[3 * dr + 2], gr[4 * dr + 3] = 1;
+         or(xr.width, xr.height, Wr.generateMipMaps, !1, (() => {
+           const rr = Wr.pD();
+           Wr.type = 1, Wr.format = 5, Wr._gammaSpace = !1, rr._uploadDataToTextureDirectly(Wr, gr)
+         }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/338.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/338.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07)

#### 1. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4-L11` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/338.js#L4-L6) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/338.js#L4-L11)

```diff
-   44976: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       e: () => Ds,
-       f: () => gs,
-       j: () => Cs,
-       n: () => ms,
-       o: () => ls,
-       p: () => Ms
+   53840: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       _KTXTextureLoader: () => Nr
```

#### 2. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L13-L45` → after: `L8-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/338.js#L8-L23) · [Before (L13-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/338.js#L13-L45)

```diff
-     var us = Gs(44535),
-       ns = Gs(44595),
-       cs = Gs(41092),
-       Es = Gs(44657),
-       Ks = Gs(44985),
-       bs = Gs(44854),
-       os = Gs(44558),
-       Zs = Gs(44852),
-       Us = Gs(41116),
-       Ps = Gs(44839),
-       xs = Gs(44832),
-       qs = Gs(44874),
-       ks = Gs(41135);
-     const Qs = {
-       effect: null,
-       subMesh: null
- ... (17 more removed lines; see GitHub link above)
+     var mr = or(41230);
+     class xr {
+       constructor(rr, Wr) {
+         if (this.data = rr, this.isInvalid = !1, !xr.IsValid(rr)) return this.isInvalid = !0, void mr.c.Error("texture missing KTX identifier");
+         const or = Uint32Array.BYTES_PER_ELEMENT,
+           Vr = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * or),
+           Zr = 67305985 === Vr.getUint32(0, !0);
+         return this.glType = Vr.getUint32(1 * or, Zr), this.glTypeSize = Vr.getUint32(2 * or, Zr), this.glFormat = Vr.getUint32(3 * or, Zr), this.glInternalFormat = Vr.getUint32(4 * or, Zr), this.glBaseInternalFormat = Vr.getUint32(5 * or, Zr), this.pixelWidth = Vr.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(rr, Wr) {
+         switch (this.loadType) {
+           case xr.COMPRESSED_2D:
+             this._upload2DCompressedLevels(rr, Wr);
+           case xr.TEX_2D:
+           case xr.COMPRESSED_3D:
+           case xr.TEX_3D:
```

#### 3. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L48-L133` → after: `L26-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L26-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/338.js#L26-L38) · [Before (L48-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/338.js#L48-L133)

```diff
-       get shaderPath() {
-         return this._shaderPath
-       }
-       set shaderPath(ss) {
-         this._shaderPath = ss
-       }
-       get options() {
-         return this._options
-       }
-       get isMultiview() {
-         return this._multiview
-       }
-       getClassName() {
-         return "ShaderMaterial"
-       }
-       needAlphaBlending() {
- ... (70 more removed lines; see GitHub link above)
+       _upload2DCompressedLevels(rr, Wr) {
+         let or = xr.HEADER_LEN + this.bytesOfKeyValueData,
+           mr = this.pixelWidth,
+           Vr = this.pixelHeight;
+         const Zr = Wr ? this.numberOfMipmapLevels : 1;
+         for (let xr = 0; xr < Zr; xr++) {
+           const Wr = new Int32Array(this.data.buffer, this.data.byteOffset + or, 1)[0];
+           or += 4;
+           for (let Zr = 0; Zr < this.numberOfFaces; Zr++) {
+             const dr = new Uint8Array(this.data.buffer, this.data.byteOffset + or, Wr);
+             rr.pD()._uploadCompressedDataToTextureDirectly(rr, rr.format, mr, Vr, dr, Zr, xr), or += Wr, or += 3 - (Wr + 3) % 4
+           }
+           mr = Math.max(1, .5 * mr), Vr = Math.max(1, .5 * Vr)
```

#### 4. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L149-L156` → after: `L41-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L41-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/338.js#L41-L46) · [Before (L149-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/338.js#L149-L156)

```diff
-       setArray4(ss, ws) {
-         return this._checkUniform(ss), this._vectors4Arrays[ss] = ws, this
-       }
-       setUniformBuffer(ss, ws) {
-         return -1 === this._options.uniformBuffers.indexOf(ss) && this._options.uniformBuffers.push(ss), this._uniformBuffers[ss] = ws, this
-       }
-       setTextureSampler(ss, ws) {
-         return -1 === this._options.samplerObjects.indexOf(ss) && this._options.samplerObjects.push(ss), this._textureSamplers[ss] = ws, this
+       static IsValid(rr) {
+         if (rr.byteLength >= 12) {
+           const Wr = new Uint8Array(rr.buffer, rr.byteOffset, 12);
+           if (171 === Wr[0] && 75 === Wr[1] && 84 === Wr[2] && 88 === Wr[3] && 32 === Wr[4] && 49 === Wr[5] && 49 === Wr[6] && 187 === Wr[7] && 13 === Wr[8] && 10 === Wr[9] && 26 === Wr[10] && 10 === Wr[11]) return !0
+         }
+         return !1
```

#### 5. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L158-L159` → after: `L48-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L48-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/338.js#L48-L69) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/338.js#L158-L159)

```diff
-       setStorageBuffer(ss, ws) {
-         return -1 === this._options.storageBuffers.indexOf(ss) && this._options.storageBuffers.push(ss), this._storageBuffers[ss] = ws, this
+     }
+     xr.HEADER_LEN = 64, xr.COMPRESSED_2D = 0, xr.COMPRESSED_3D = 1, xr.TEX_2D = 2, xr.TEX_3D = 3;
+     class Vr {
+       constructor(rr) {
+         this._pendingActions = new Array, this._workerInfos = rr.map((rr => ({
+           workerPromise: Promise.resolve(rr),
+           idle: !0
+         })))
+       }
+       dispose() {
+         for (const rr of this._workerInfos) rr.workerPromise.then((rr => {
+           rr.terminate()
+         }));
+         this._workerInfos.length = 0, this._pendingActions.length = 0
+       }
+       push(rr) {
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L161-L164` → after: `L71-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L71-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/338.js#L71-L77) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/338.js#L161-L164)

```diff
-       setDefine(ss, ws) {
-         const Gs = ss.trimEnd() + " ",
-           us = this.options.defines.findIndex((ws => ws === ss || ws.startsWith(Gs)));
-         return us >= 0 && this.options.defines.splice(us, 1), ("boolean" !== typeof ws || ws) && this.options.defines.push(Gs + ws), this
+       _execute(rr, Wr) {
+         rr.idle = !1, rr.workerPromise.then((or => {
+           Wr(or, (() => {
+             const Wr = this._pendingActions.shift();
+             Wr ? this._execute(rr, Wr) : rr.idle = !0
+           }))
+         }))
```

#### 7. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L166-L167` → after: `L79-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L79-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/338.js#L79-L105) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/338.js#L166-L167)

```diff
-       isReadyForSubMesh(ss, ws, Gs) {
-         return this.isReady(ss, Gs, ws)
+     }
+     class Zr extends Vr {
+       constructor(rr, Wr) {
+         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zr.DefaultOptions;
+         super([]), this._maxWorkers = rr, this._createWorkerAsync = Wr, this._options = or
+       }
+       push(rr) {
+         if (!this._executeOnIdleWorker(rr))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const Wr = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(Wr), this._execute(Wr, rr)
+           } else this._pendingActions.push(rr)
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L169-L321` → after: `L107-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L107-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/338.js#L107-L130) · [Before (L169-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/338.js#L169-L321)

```diff
-       isReady(ss, ws, Gs) {
-         const us = Gs && this._storeEffectOnSubMeshes;
-         if (this.isFrozen) {
-           const ss = us ? Gs._drawWrapper : this._drawWrapper;
-           if (ss.effect && ss._wasPreviouslyReady && ss._wasPreviouslyUsingInstances === ws) return !0
-         }
-         const cs = this.RY(),
-           Ks = cs.NP(),
-           os = [],
-           Zs = [];
-         let Us = null,
-           ks = this._shaderPath,
-           Ms = this._options.uniforms,
-           ls = this._options.uniformBuffers,
-           Cs = this._options.samplers;
-         Ks.getCaps().multiview && cs.activeCamera && cs.activeCamera.outputRenderTarget && cs.activeCamera.outputRenderTarget.getViewCount() > 1 && (this._multiview = !0, os.push("#define MULTIVIEW"), -1 !== Ms.indexOf("viewProjection") && -1 === Ms.indexOf("viewProjectionR") &&  … [truncated]
- ... (137 more removed lines; see GitHub link above)
+     }
+     Zr.DefaultOptions = {
+       idleTimeElapsedBeforeRelease: 1e3
+     };
+     var dr, Rr, gr, Xr = or(41513);
+ 
+     function nr(rr, Wr) {
+       const or = Wr?.jsDecoderModule || KTX2DECODER;
+       rr && (rr.wasmBaseUrl && (or.Transcoder.WasmBaseUrl = rr.wasmBaseUrl), rr.wasmUASTCToASTC && (or.LiteTranscoder_UASTC_ASTC.WasmModuleURL = rr.wasmUASTCToASTC), rr.wasmUASTCToBC7 && (or.LiteTranscoder_UASTC_BC7.WasmModuleURL = rr.wasmUASTCToBC7), rr.wasmUASTCToRGBA_UNORM &&  … [truncated]
+     }
+ 
+     function Sr(rr) {
+       let Wr;
+       "undefined" === typeof rr && "undefined" !== typeof KTX2DECODER && (rr = KTX2DECODER), onmessage = or => {
+         if (or.data) switch (or.data.action) {
+           case "init": {
+ ... (8 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L349-L354` → after: `L156-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L156-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/338.js#L156-L182) · [Before (L349-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/338.js#L349-L354)

```diff
-       clone(ss) {
-         const ws = us.b.Clone((() => new Ms(ss, this.RY(), this._shaderPath, this._options, this._storeEffectOnSubMeshes)), this);
-         ws.name = ss, ws.id = ss, "object" === typeof ws._shaderPath && (ws._shaderPath = {
-           ...ws._shaderPath
-         }), this._options = {
-           ...this._options
+     }! function(rr) {
+       rr[rr.ETC1S = 0] = "ETC1S", rr[rr.UASTC4x4 = 1] = "UASTC4x4", rr[rr.RGBA32 = 2] = "RGBA32"
+     }(dr || (dr = {})),
+     function(rr) {
+       rr[rr.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", rr[rr.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", rr[rr.BC7_RGBA = 1] = "BC7_RGBA", rr[rr.BC3_RGBA = 2] = "BC3_RGBA", rr[rr.BC1_RGB = 3] = "BC1_RGB", rr[rr.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", rr[rr.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB",  … [truncated]
+     }(Rr || (Rr = {})),
+     function(rr) {
+       rr[rr.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", rr[rr.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", rr[rr.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", rr[rr.COMPRESSED_RGBA_S3TC_DXT5_EXT  … [truncated]
+     }(gr || (gr = {}));
+     class Er {
+       static GetDefaultNumWorkers() {
+         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
+       }
+       static _Initialize(rr) {
+         if (Er._WorkerPoolPromise || Er._DecoderModulePromise) return;
+         const Wr = {
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L356-L399` → after: `L184-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L184-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/338.js#L184-L214) · [Before (L356-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/338.js#L356-L399)

```diff
-         const Gs = Object.keys(this._options);
-         for (const us of Gs) {
-           const ss = this._options[us];
-           Array.isArray(ss) && (this._options[us] = ss.slice(0))
-         }
-         this.stencil.copyTo(ws.stencil);
-         for (const us in this._textures) ws.setTexture(us, this._textures[us]);
-         for (const us in this._internalTextures) ws.setInternalTexture(us, this._internalTextures[us]);
-         for (const us in this._textureArrays) ws.setTextureArray(us, this._textureArrays[us]);
-         for (const us in this._externalTextures) ws.setExternalTexture(us, this._externalTextures[us]);
-         for (const us in this._ints) ws.setInt(us, this._ints[us]);
-         for (const us in this._uints) ws.setUInt(us, this._uints[us]);
-         for (const us in this._floats) ws.setFloat(us, this._floats[us]);
-         for (const us in this._floatsArrays) ws.setFloats(us, this._floatsArrays[us]);
-         for (const us in this._colors3) ws.setColor3(us, this._colors3[us]);
-         for (const us in this._colors3Arrays) ws._colors3Arrays[us] = this._colors3Arrays[us];
- ... (28 more removed lines; see GitHub link above)
+         rr && "function" === typeof Worker && "undefined" !== typeof URL ? Er._WorkerPoolPromise = new Promise((or => {
+           const mr = `${nr}(${Sr})()`,
+             xr = URL.createObjectURL(new Blob([mr], {
+               type: "application/javascript"
+             }));
+           or(new Zr(rr, (async () => await async function(rr, Wr, or) {
+             return await new Promise(((mr, xr) => {
+               const Vr = Wr => {
+                   rr.removeEventListener("error", Vr), rr.removeEventListener("message", Zr), xr(Wr)
+                 },
+                 Zr = Wr => {
+                   "init" === Wr.data.action && (rr.removeEventListener("error", Vr), rr.removeEventListener("message", Zr), mr(rr))
+                 };
+               rr.addEventListener("error", Vr), rr.addEventListener("message", Zr), rr.postMessage({
+                 action: "init",
+                 urls: or,
+ ... (15 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L401-L418` → after: `L216-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L216-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/338.js#L216-L255) · [Before (L401-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/338.js#L401-L418)

```diff
-         this._textures = {}, this._internalTextures = {}, super.dispose(ss, ws, Gs)
-       }
-       serialize() {
-         const ss = us.b.Serialize(this);
-         let ws;
-         for (ws in ss.customType = "BABYLON.ShaderMaterial", ss.uniqueId = this.uniqueId, ss.options = this._options, ss.shaderPath = this._shaderPath, ss.storeEffectOnSubMeshes = this._storeEffectOnSubMeshes, ss.stencil = this.stencil.serialize(), ss.textures = {}, this._texture … [truncated]
-         for (ws in ss.textureArrays = {}, this._textureArrays) {
-           ss.textureArrays[ws] = [];
-           const Gs = this._textureArrays[ws];
-           for (let us = 0; us < Gs.length; us++) ss.textureArrays[ws].push(Gs[us].serialize())
-         }
-         for (ws in ss.ints = {}, this._ints) ss.ints[ws] = this._ints[ws];
-         for (ws in ss.uints = {}, this._uints) ss.uints[ws] = this._uints[ws];
-         for (ws in ss.floats = {}, this._floats) ss.floats[ws] = this._floats[ws];
-         for (ws in ss.floatsArrays = {}, this._floatsArrays) ss.floatsArrays[ws] = this._floatsArrays[ws];
-         for (ws in ss.colors3 = {}, this._colors3) {
- ... (2 more removed lines; see GitHub link above)
+       }
+       async _uploadAsync(rr, Wr, or) {
+         const mr = await this._decodeAsync(rr, or);
+         this._createTexture(mr, Wr, or)
+       }
+       async _decodeAsync(rr, Wr) {
+         const or = this._engine.getCaps(),
+           mr = {
+             astc: !!or.astc,
+             bptc: !!or.bptc,
+             s3tc: !!or.s3tc,
+             pvrtc: !!or.pvrtc,
+             etc2: !!or.etc2,
+             etc1: !!or.etc1
+           };
+         if (Er._WorkerPoolPromise) {
+ ... (24 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L420-L423` → after: `L257-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L257-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/338.js#L257-L267) · [Before (L420-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/338.js#L420-L423)

```diff
-         for (ws in ss.colors3Arrays = {}, this._colors3Arrays) ss.colors3Arrays[ws] = this._colors3Arrays[ws];
-         for (ws in ss.colors4 = {}, this._colors4) {
-           const Gs = this._colors4[ws];
-           ss.colors4[ws] = [Gs.r, Gs.g, Gs.b, Gs.a]
+         if (Er._DecoderModulePromise) {
+           const mr = await Er._DecoderModulePromise;
+           return Er.DefaultDecoderOptions.isDirty && (Er._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = Er.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((xr, Vr) => {
+             mr.decode(rr, or, Wr).then((rr => {
+               xr(rr)
+             })).catch((rr => {
+               Vr({
+                 message: rr
+               })
+             }))
+           }))
```

#### 13. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L425-L428` → after: `L269-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L269-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/338.js#L269-L286) · [Before (L425-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/338.js#L425-L428)

```diff
-         for (ws in ss.colors4Arrays = {}, this._colors4Arrays) ss.colors4Arrays[ws] = this._colors4Arrays[ws];
-         for (ws in ss.vectors2 = {}, this._vectors2) {
-           const Gs = this._vectors2[ws];
-           ss.vectors2[ws] = [Gs.x, Gs.y]
+         throw new Error("KTX2 decoder module is not available")
+       }
+       _createTexture(rr, Wr, or) {
+         if ((rr.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
+         this._engine._bindTextureDirectly(3553, Wr), or && (or.transcodedFormat = rr.transcodedFormat, or.isInGammaSpace = rr.isInGammaSpace, or.hasAlpha = rr.hasAlpha, or.transcoderName = rr.transcoderName);
+         let mr = !0;
+         switch (rr.transcodedFormat) {
+           case 32856:
+             Wr.type = 0, Wr.format = 5;
+             break;
+           case 33321:
+             Wr.type = 0, Wr.format = 6;
+             break;
+           case 33323:
+             Wr.type = 0, Wr.format = 7;
+             break;
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L430-L432` → after: `L288-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L288-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/338.js#L288-L292) · [Before (L430-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/338.js#L430-L432)

```diff
-         for (ws in ss.vectors3 = {}, this._vectors3) {
-           const Gs = this._vectors3[ws];
-           ss.vectors3[ws] = [Gs.x, Gs.y, Gs.z]
+         if (Wr._gammaSpace = rr.isInGammaSpace, Wr.generateMipMaps = rr.mipmaps.length > 1, Wr.width = rr.mipmaps[0].width, Wr.height = rr.mipmaps[0].height, rr.errors) throw new Error("KTX2 container - could not transcode the data. " + rr.errors);
+         for (let xr = 0; xr < rr.mipmaps.length; ++xr) {
+           const or = rr.mipmaps[xr];
+           if (!or || !or.data) throw new Error("KTX2 container - could not transcode one of the image");
+           mr ? (Wr.width = or.width, Wr.height = or.height, this._engine._uploadDataToTextureDirectly(Wr, or.data, 0, xr, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(Wr, rr.transcodedFormat, or.width, or.height, or.data, 0, xr)
```

#### 15. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L434-L436` → after: `L294-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L294-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/338.js#L294-L299) · [Before (L434-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/338.js#L434-L436)

```diff
-         for (ws in ss.vectors4 = {}, this._vectors4) {
-           const Gs = this._vectors4[ws];
-           ss.vectors4[ws] = [Gs.x, Gs.y, Gs.z, Gs.w]
+         Wr._extension = ".ktx2", Wr.isReady = !0, this._engine._bindTextureDirectly(3553, null)
+       }
+       static IsValid(rr) {
+         if (rr.byteLength >= 12) {
+           const Wr = new Uint8Array(rr.buffer, rr.byteOffset, 12);
+           if (171 === Wr[0] && 75 === Wr[1] && 84 === Wr[2] && 88 === Wr[3] && 32 === Wr[4] && 50 === Wr[5] && 48 === Wr[6] && 187 === Wr[7] && 13 === Wr[8] && 10 === Wr[9] && 26 === Wr[10] && 10 === Wr[11]) return !0
```

#### 16. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L438-L447` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/338.js#L301) · [Before (L438-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/338.js#L438-L447)

```diff
-         for (ws in ss.quaternions = {}, this._quaternions) ss.quaternions[ws] = this._quaternions[ws].MJs();
-         for (ws in ss.matrices = {}, this._matrices) ss.matrices[ws] = this._matrices[ws].MJs();
-         for (ws in ss.matrixArray = {}, this._matrixArrays) ss.matrixArray[ws] = this._matrixArrays[ws];
-         for (ws in ss.matrices3x3 = {}, this._matrices3x3) ss.matrices3x3[ws] = this._matrices3x3[ws];
-         for (ws in ss.matrices2x2 = {}, this._matrices2x2) ss.matrices2x2[ws] = this._matrices2x2[ws];
-         for (ws in ss.vectors2Arrays = {}, this._vectors2Arrays) ss.vectors2Arrays[ws] = this._vectors2Arrays[ws];
-         for (ws in ss.vectors3Arrays = {}, this._vectors3Arrays) ss.vectors3Arrays[ws] = this._vectors3Arrays[ws];
-         for (ws in ss.vectors4Arrays = {}, this._vectors4Arrays) ss.vectors4Arrays[ws] = this._vectors4Arrays[ws];
-         for (ws in ss.quaternionsArrays = {}, this._quaternionsArrays) ss.quaternionsArrays[ws] = this._quaternionsArrays[ws];
-         return ss
+         return !1
```

#### 17. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L451-L561` → after: `L305-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L305-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/338.js#L305-L350) · [Before (L451-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/338.js#L451-L561)

```diff
-     function ls(ss, ws, Gs) {
-       const ns = us.b.Parse((() => new Ms(ss.name, ws, ss.shaderPath, ss.options, ss.storeEffectOnSubMeshes)), ss, ws, Gs);
-       let Es;
-       for (Es in ss.stencil && ns.stencil.parse(ss.stencil, ws, Gs), ss.textures) ns.setTexture(Es, Ks.d.Parse(ss.textures[Es], ws, Gs));
-       for (Es in ss.textureArrays) {
-         const us = ss.textureArrays[Es],
-           cs = [];
-         for (let ss = 0; ss < us.length; ss++) cs.push(Ks.d.Parse(us[ss], ws, Gs));
-         ns.setTextureArray(Es, cs)
-       }
-       for (Es in ss.ints) ns.setInt(Es, ss.ints[Es]);
-       for (Es in ss.uints) ns.setUInt(Es, ss.uints[Es]);
-       for (Es in ss.floats) ns.setFloat(Es, ss.floats[Es]);
-       for (Es in ss.floatsArrays) ns.setFloats(Es, ss.floatsArrays[Es]);
-       for (Es in ss.colors3) {
-         const ws = ss.colors3[Es];
- ... (95 more removed lines; see GitHub link above)
+     function Br(rr) {
+       switch (rr) {
+         case 35916:
+           return 33776;
+         case 35918:
+           return 33778;
+         case 35919:
+           return 33779;
+         case 37493:
+           return 37492;
+         case 37497:
+           return 37496;
+         case 37495:
+           return 37494;
+         case 37840:
+           return 37808;
+ ... (30 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L563-L568` → after: `L352-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L352-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/338.js#L352-L451) · [Before (L563-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/338.js#L563-L568)

```diff
-     Ms.SnippetUrl = "https://snippet.babylonjs.com";
-     const gs = ms;
-     let rs = !1;
- 
-     function Ds() {
-       rs || (rs = !0, Ms.Parse = ls, Ms.ParseFromFileAsync = Cs, Ms.ParseFromSnippetAsync = ms, Ms.CreateFromSnippetAsync = gs, (0, ks.c)("BABYLON.ShaderMaterial", Ms))
+     Er.URLConfig = {
+       jsDecoderModule: "https://cdn.babylonjs.com/babylon.ktx2Decoder.js",
+       wasmUASTCToASTC: null,
+       wasmUASTCToBC7: null,
+       wasmUASTCToRGBA_UNORM: null,
+       wasmUASTCToRGBA_SRGB: null,
+       wasmUASTCToR8_UNORM: null,
+       wasmUASTCToRG8_UNORM: null,
+       jsMSCTranscoder: null,
+       wasmMSCTranscoder: null,
+       wasmZSTDDecoder: null
+     }, Er.DefaultNumWorkers = Er.GetDefaultNumWorkers(), Er.DefaultDecoderOptions = new class {
+       constructor() {
+         this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
+       }
+       get isDirty() {
+ ... (84 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/339.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/339.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2)

#### 1. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/339.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/339.js#L4)

```diff
-   44993: (ss, ws, Gs) => {
+   53842: (rr, Wr, or) => {
```

#### 2. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/339.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/339.js#L6)

```diff
-       default: () => WG
+       _TGATextureLoader: () => dr
```

#### 3. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L8-L12` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/339.js#L8) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/339.js#L8-L12)

```diff
-     var us = Gs(67),
-       ns = Gs(1294),
-       cs = Gs.n(ns);
-     const Es = ["forward", "backward", "left", "right", "jump", "sprint", "crouch", "primary", "secondary", "middle"],
-       Ks = 3e3;
+     var mr = or(41230);
```

#### 4. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L15-L23` → after: `L11-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L11-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/339.js#L11-L49) · [Before (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/339.js#L15-L23)

```diff
-       return ss.down && ss.inPlay && !ss.bound
-     }
- 
-     function os(ss, ws) {
-       let Gs = 0,
-         us = ss.length;
-       for (; Gs < us;) {
-         const ns = Gs + us >> 1;
-         ss[ns].atMs <= ws ? Gs = ns + 1 : us = ns
+       let Wr = 0;
+       return {
+         id_length: rr[Wr++],
+         colormap_type: rr[Wr++],
+         image_type: rr[Wr++],
+         colormap_index: rr[Wr++] | rr[Wr++] << 8,
+         colormap_length: rr[Wr++] | rr[Wr++] << 8,
+         colormap_size: rr[Wr++],
+         origin: [rr[Wr++] | rr[Wr++] << 8, rr[Wr++] | rr[Wr++] << 8],
+         width: rr[Wr++] | rr[Wr++] << 8,
+         height: rr[Wr++] | rr[Wr++] << 8,
+         pixel_size: rr[Wr++],
+         flags: rr[17]
+       }
+     }
+ 
+ ... (23 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L25-L103` → after: `L51-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L51-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/339.js#L51-L69) · [Before (L25-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/339.js#L25-L103)

```diff
-       return Gs - 1
-     }
- 
-     function Zs(ss) {
-       let {
-         code: ws,
-         unbound: Gs
-       } = ss;
-       return `${ws}:${Gs}`
-     }
- 
-     function Us(ss, ws) {
-       return ws[1] - ss[1] || (ss[0] < ws[0] ? -1 : 1)
-     }
-     const Ps = {
-       Mouse1: "Left click",
- ... (63 more removed lines; see GitHub link above)
+       const nr = Vr.pixel_size >> 3,
+         Sr = Vr.width * Vr.height * nr;
+       let Er, Br, Nr, Ur, zr, Dr, pr;
+       if (gr && (Er = Wr.subarray(or, or += Vr.colormap_length * (Vr.colormap_size >> 3))), Rr) {
+         let rr, mr, xr;
+         dr = new Uint8Array(Sr);
+         let Vr = 0;
+         const Zr = new Uint8Array(nr);
+         for (; or < Sr && Vr < Sr;)
+           if (rr = Wr[or++], mr = 1 + (127 & rr), 128 & rr) {
+             for (xr = 0; xr < nr; ++xr) Zr[xr] = Wr[or++];
+             for (xr = 0; xr < mr; ++xr) dr.set(Zr, Vr + xr * nr);
+             Vr += nr * mr
+           } else {
+             for (mr *= nr, xr = 0; xr < mr; ++xr) dr[Vr + xr] = Wr[or++];
+             Vr += mr
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L105-L127` → after: `L71-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L71-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/339.js#L71-L85) · [Before (L105-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/339.js#L105-L127)

```diff
-           return ws[ss.kind]
-       }
-     }
- 
-     function gs(ss) {
-       let {
-         draw: ws,
-         className: Gs
-       } = ss;
-       const ns = (0, us.useRef)(null);
-       return (0, us.useEffect)((() => {
-         const ss = ns.current,
-           Gs = ss.getContext("2d");
-         if (null === ws || null === Gs) return;
-         const {
-           clientWidth: us,
- ... (7 more removed lines; see GitHub link above)
+         case 2:
+           Br = 0, Ur = 1, pr = Vr.width, Nr = 0, zr = 1, Dr = Vr.height;
+           break;
+         case 0:
+           Br = 0, Ur = 1, pr = Vr.width, Nr = Vr.height - 1, zr = -1, Dr = -1;
+           break;
+         case 3:
+           Br = Vr.width - 1, Ur = -1, pr = -1, Nr = 0, zr = 1, Dr = Vr.height;
+           break;
+         case 1:
+           Br = Vr.width - 1, Ur = -1, pr = -1, Nr = Vr.height - 1, zr = -1, Dr = -1
+       }
+       const Kr = "_getImageData" + (Xr ? "Grey" : "") + Vr.pixel_size + "bits",
+         Lr = Zr[Kr](Vr, Er, dr, Nr, zr, Dr, Br, Ur, pr);
+       rr.pD()._uploadDataToTextureDirectly(rr, Lr)
```

#### 7. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L129-L253` → after: `L87-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L87-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/339.js#L87-L113) · [Before (L129-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/339.js#L129-L253)

```diff
- 
-     function rs(ss) {
-       let {
-         controller: ws,
-         frames: Gs,
-         input: ns,
-         markers: cs,
-         inactiveRanges: Es,
-         videoGaps: os,
-         labels: Zs
-       } = ss;
-       const {
-         timeline: Ps
-       } = ws, rs = (0, us.useRef)(null), [Ds, ys] = (0, us.useState)(0), [Fs, zs] = (0, us.useState)(null), Os = (0, us.useRef)(null), Is = Math.max(1, Ps.durationMs);
-       ! function(ss, ws, Gs) {
-         (0, us.useEffect)((() => {
- ... (109 more removed lines; see GitHub link above)
+     const Zr = {
+       GetTGAHeader: xr,
+       UploadContent: Vr,
+       _getImageData8bits: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
+         const gr = or,
+           Xr = Wr,
+           nr = rr.width,
+           Sr = rr.height;
+         let Er, Br, Nr, Ur = 0;
+         const zr = new Uint8Array(nr * Sr * 4);
+         for (Nr = mr; Nr !== Vr; Nr += xr)
+           for (Br = Zr; Br !== Rr; Br += dr, Ur++) Er = gr[Ur], zr[4 * (Br + nr * Nr) + 3] = 255, zr[4 * (Br + nr * Nr) + 2] = Xr[3 * Er + 0], zr[4 * (Br + nr * Nr) + 1] = Xr[3 * Er + 1], zr[4 * (Br + nr * Nr) + 0] = Xr[3 * Er + 2];
+         return zr
+       },
+       _getImageData16bits: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
+         const gr = or,
+ ... (11 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L525-L533` → after: `L116-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L116-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/339.js#L116-L124) · [Before (L525-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/339.js#L525-L533)

```diff
-       }(function(ss) {
-         const ws = [];
-         for (const Gs of ss) {
-           const ss = ws.at(-1);
-           void 0 !== ss && Gs.atMs - ss.endMs <= 5e3 ? ss.endMs = Gs.atMs : ws.push({
-             startMs: Gs.atMs,
-             endMs: Gs.atMs
-           })
-         }
+       },
+       _getImageData24bits: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
+         const gr = or,
+           Xr = rr.width,
+           nr = rr.height;
+         let Sr, Er, Br = 0;
+         const Nr = new Uint8Array(Xr * nr * 4);
+         for (Er = mr; Er !== Vr; Er += xr)
+           for (Sr = Zr; Sr !== Rr; Sr += dr, Br += 3) Nr[4 * (Sr + Xr * Er) + 3] = 255, Nr[4 * (Sr + Xr * Er) + 2] = gr[Br + 0], Nr[4 * (Sr + Xr * Er) + 1] = gr[Br + 1], Nr[4 * (Sr + Xr * Er) + 0] = gr[Br + 2];
```

#### 9. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L546-L1107` → after: `L127-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L127-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/339.js#L127-L134) · [Before (L546-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/339.js#L546-L1107)

```diff
-       is = {
-         [hs.f.MouseUp]: "mouse",
-         [hs.f.TouchEnd]: "touch",
-         [hs.f.TouchCancel]: "touch"
-       };
- 
-     function sw(ss) {
-       var ws, Gs;
-       const us = ss.data;
-       if (ss.type !== hs.b.IncrementalSnapshot || (null === us || void 0 === us ? void 0 : us.source) !== hs.c.MouseInteraction) return null;
-       const ns = ds[null !== (ws = us.type) && void 0 !== ws ? ws : -1],
-         cs = null !== ns && void 0 !== ns ? ns : is[null !== (Gs = us.type) && void 0 !== Gs ? Gs : -1];
-       return void 0 === cs ? null : {
-         kind: 1 === us.pointerType ? "touch" : cs,
-         change: void 0 === ns ? -1 : 1
-       }
- ... (546 more removed lines; see GitHub link above)
+       _getImageData32bits: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
+         const gr = or,
+           Xr = rr.width,
+           nr = rr.height;
+         let Sr, Er, Br = 0;
+         const Nr = new Uint8Array(Xr * nr * 4);
+         for (Er = mr; Er !== Vr; Er += xr)
+           for (Sr = Zr; Sr !== Rr; Sr += dr, Br += 4) Nr[4 * (Sr + Xr * Er) + 2] = gr[Br + 0], Nr[4 * (Sr + Xr * Er) + 1] = gr[Br + 1], Nr[4 * (Sr + Xr * Er) + 0] = gr[Br + 2], Nr[4 * (Sr + Xr * Er) + 3] = gr[Br + 3];
```

#### 10. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1163-L1167` → after: `L137-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L137-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/339.js#L137-L145) · [Before (L1163-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/339.js#L1163-L1167)

```diff
-       Rw = {
-         pointer: ["none", "coarse", "fine"],
-         "any-pointer": ["none", "coarse", "fine"],
-         hover: ["none", "hover"],
-         "any-hover": ["none", "hover"]
+       _getImageDataGrey8bits: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
+         const gr = or,
+           Xr = rr.width,
+           nr = rr.height;
+         let Sr, Er, Br, Nr = 0;
+         const Ur = new Uint8Array(Xr * nr * 4);
+         for (Br = mr; Br !== Vr; Br += xr)
+           for (Er = Zr; Er !== Rr; Er += dr, Nr++) Sr = gr[Nr], Ur[4 * (Er + Xr * Br) + 0] = Sr, Ur[4 * (Er + Xr * Br) + 1] = Sr, Ur[4 * (Er + Xr * Br) + 2] = Sr, Ur[4 * (Er + Xr * Br) + 3] = 255;
+         return Ur
```

#### 11. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1169-L1346` → after: `L147-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L147-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/339.js#L147-L155) · [Before (L1169-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/339.js#L1169-L1346)

```diff
-       Ww = "(min-width: 0px)",
-       Vw = "(not (min-width: 0px))",
-       Lw = /@media\b[^{;]*/gi,
-       pw = /\(\s*((?:any-)?(?:pointer|hover))\s*(?::\s*([a-z]+)\s*)?\)/gi,
-       vw = /([{;]\s*)(mask-clip\s*:\s*([^;}]*\btext\b[^;}]*))/gi,
-       Yw = new Set(["_cssText", "rule", "replace", "replaceSync"]);
- 
-     function aw(ss) {
-       const ws = ss.attributes,
-         Gs = null === ws || void 0 === ws ? void 0 : ws.rel,
-         us = null === ws || void 0 === ws ? void 0 : ws.href;
-       return "link" === ss.tagName && "string" === typeof Gs && Gs.toLowerCase().split(/\s+/).includes("stylesheet") && "string" === typeof us ? us : null
-     }
- 
-     function fw(ss) {
-       const ws = new Map;
- ... (162 more removed lines; see GitHub link above)
+       _getImageDataGrey16bits: function(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
+         const gr = or,
+           Xr = rr.width,
+           nr = rr.height;
+         let Sr, Er, Br = 0;
+         const Nr = new Uint8Array(Xr * nr * 4);
+         for (Er = mr; Er !== Vr; Er += xr)
+           for (Sr = Zr; Sr !== Rr; Sr += dr, Br += 2) Nr[4 * (Sr + Xr * Er) + 0] = gr[Br + 0], Nr[4 * (Sr + Xr * Er) + 1] = gr[Br + 0], Nr[4 * (Sr + Xr * Er) + 2] = gr[Br + 0], Nr[4 * (Sr + Xr * Er) + 3] = gr[Br + 1];
+         return Nr
```

#### 12. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1463-L1560` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/339.js#L160) · [Before (L1463-L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/339.js#L1463-L1560)

```diff
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cG,
-           ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
-         this.fetchPart = ss, this.capacity = ws, this.blobs = new Map
-       }
-       get(ss, ws) {
-         const Gs = JG(ss, ws),
-           us = this.blobs.get(Gs);
-         return void 0 === us ? null : (this.remember(Gs, us), us)
-       }
-       async load(ss, ws, Gs) {
-         const us = await uG(ws, this.fetchPart, Gs),
-           ns = function(ss) {
-             const ws = ss.map((ss => new Uint8Array(ss))),
-               Gs = nG(ws);
-             return null === Gs ? null : new Blob(function(ss, ws) {
-               const Gs = [];
- ... (82 more removed lines; see GitHub link above)
+         this.supportCascades = !1
```

#### 13. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1562-L1564` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/339.js#L162-L163) · [Before (L1562-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/339.js#L1562-L1564)

```diff
-       failedAt(ss) {
-         const ws = jG(this.segments, ss);
-         return null !== ws && this.failed.has(ws.sequence)
+       loadCubeData() {
+         throw ".env not supported in Cube."
```

#### 14. `bundles/bloxd.io/chunks/js/339.js` (Changed code · before: `L1566-L2611` → after: `L165-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-53fabf09f45be8af27d3bef676e2273fd8f9a2075a87fed53f28757a028b7ca2) · [After (L165-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/339.js#L165-L169) · [Before (L1566-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/339.js#L1566-L2611)

```diff
-       replaceSegments(ss, ws) {
-         for (const Gs of this.slots.values()) this.release(Gs);
-         this.slots.clear(), this.failed.clear(), this.segments = KG(ss), this.segmentUrls.reset(this.segments), this.still = ws
-       }
-       update(ss) {
-         var ws, Gs;
-         this.segmentUrls.update(this.segments, ss, this.clock.speed);
-         const us = jG(this.segments, ss),
-           ns = function(ss, ws) {
-             const Gs = ss.find((ss => ss.startMs > ws));
-             return void 0 === Gs ? null : Gs.startMs - ws <= ("parts" in Gs ? 15e3 : 8e3) ? Gs : null
-           }(this.segments, ss);
-         this.evictExcept([us, ns, null !== (ws = null === (Gs = this.shown) || void 0 === Gs ? void 0 : Gs.segment) && void 0 !== ws ? ws : null]), null !== ns && this.getSlot(ns), this.showStill(null === us ? function(ss, ws, Gs) {
-           if (null === ws) return null;
-           const us = ss.at(-1);
-           return void 0 === us ? Gs >= ws.atMs - 1e4 ? ws : null : Gs >= us.endMs && Math.abs(ws.atMs - us.endMs) <= 1e4 ? ws : null
- ... (1030 more removed lines; see GitHub link above)
+       loadData(rr, Wr, or) {
+         const mr = new Uint8Array(rr.buffer, rr.byteOffset, rr.byteLength),
+           Zr = xr(mr);
+         or(Zr.width, Zr.height, Wr.generateMipMaps, !1, (() => {
+           Vr(Wr, mr)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/340.js` (usu52f.2792ba6c → u5xdw.1043d2f9)

- **File**: `bundles/bloxd.io/chunks/js/340.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f)

#### 1. `bundles/bloxd.io/chunks/js/340.js` (Changed code · before: `L5-L10` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-8c06987749ef597acc7cb5efb25f5d67941e8368771c78e9c166ea294269df4f) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/chunks/js/340.js#L4-L7) · [Before (L5-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/chunks/js/340.js#L5-L10)

```diff
-   44999: (ss, ws, Gs) => {
-     Gs.d(ws, {
-       b: () => HE,
-       c: () => TE,
-       f: () => hE,
-       i: () => UK
+   53847: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       ReadExrDataAsync: () => nW,
+       _ExrTextureLoader: () => XW
```
