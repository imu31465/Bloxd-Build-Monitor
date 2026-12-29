# Changed — Bundle Modifications Report (Part 021 / 093)

- **Updated at**: `2026-12-30T01:09 JST`
- **Part**: `21 / 93` (**311** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 020](part-020.md) · [Part 022 →](part-022.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/283.js` (vulf6.a745cd61 → vzkonn.8dead62b · continued)

- **File**: `bundles/bloxd.io/chunks/js/283.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e)

#### 27. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9517-L9538` → after: `L623-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L623-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/283.js#L623-L627) · [Before (L9517-L9538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/283.js#L9517-L9538)

```diff
-         function GZ(ZZ, fZ, QZ, sZ) {
-           var GZ, pZ, yZ, rZ, NZ = [{
-               x: Math.floor(ZZ.x),
-               y: Math.floor(ZZ.y)
-             }],
-             gZ = Math.abs(fZ.y - ZZ.y) > Math.abs(fZ.x - ZZ.x);
-           gZ ? (GZ = Math.floor(ZZ.y), pZ = Math.floor(ZZ.x), yZ = Math.floor(fZ.y), rZ = Math.floor(fZ.x)) : (GZ = Math.floor(ZZ.x), pZ = Math.floor(ZZ.y), yZ = Math.floor(fZ.x), rZ = Math.floor(fZ.y));
-           for (var IZ = Math.abs(yZ - GZ), CZ = Math.abs(rZ - pZ), KZ = Math.floor(-IZ / 2), vZ = GZ < yZ ? 1 : -1, uZ = pZ < rZ ? 1 : -1, qZ = !0, zZ = GZ, hZ = pZ; zZ !== yZ + vZ; zZ += vZ) {
-             var oZ = gZ ? hZ : zZ,
-               nZ = gZ ? zZ : hZ;
-             if (QZ.get(oZ, nZ) !== qZ && (qZ = !qZ, NZ.push({
-                 x: oZ,
-                 y: nZ
-               }), NZ.length === sZ + 1)) break;
-             if ((KZ += CZ) > 0) {
-               if (hZ === rZ) break;
- ... (6 more removed lines; see GitHub link above)
+     function Gh(hh, bh) {
+       return eh(16, bh, ((bh, Bh) => {
+         bh.fillStyle = hh, bh.fillRect(.3 * Bh, 0, .4 * Bh, Bh)
+       }))
+     }
```

#### 28. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9540-L9550` → after: `L629-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L629-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/283.js#L629-L633) · [Before (L9540-L9550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/283.js#L9540-L9550)

```diff
-         function pZ(ZZ, fZ, QZ, aZ) {
-           var sZ, pZ = fZ.y - ZZ.y,
-             yZ = fZ.x - ZZ.x,
-             rZ = GZ(ZZ, fZ, QZ, Math.ceil(aZ / 2)),
-             NZ = GZ(ZZ, {
-               x: ZZ.x - yZ,
-               y: ZZ.y - pZ
-             }, QZ, Math.ceil(aZ / 2)),
-             gZ = rZ.shift() + NZ.shift() - 1;
-           return (sZ = NZ.concat(gZ)).concat.apply(sZ, rZ)
-         }
+     function yh(hh, bh, Bh) {
+       return eh(14, Bh, ((Bh, xh) => {
+         Bh.fillStyle = bh, Bh.fillRect(0, 0, xh, xh), Bh.fillStyle = hh, Bh.fillRect(0, 0, xh, .35 * xh)
+       }))
+     }
```

#### 29. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9552-L9560` → after: `L635-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L635-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/283.js#L635-L642) · [Before (L9552-L9560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/283.js#L9552-L9560)

```diff
-         function yZ(ZZ, fZ) {
-           var QZ = sZ(ZZ) / sZ(fZ),
-             aZ = 0;
-           return fZ.forEach((function(fZ, sZ) {
-             aZ += Math.pow(ZZ[sZ] - fZ * QZ, 2)
-           })), {
-             averageSize: QZ,
-             error: aZ
-           }
+     function Ph(hh, bh) {
+       return eh(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, bh, ((bh, Bh) => {
+         const xh = Bh / 2;
+         bh.fillStyle = hh, bh.beginPath();
+         for (let hh = 0; hh < 10; hh++) {
+           const Bh = hh % 2 === 0 ? xh : .45 * xh,
+             Vh = -Math.PI / 2 + hh * Math.PI / 5;
+           bh.lineTo(xh + Math.cos(Vh) * Bh, xh + Math.sin(Vh) * Bh)
```

#### 30. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9563-L9591` → after: `L648-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L648-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/283.js#L648-L697) · [Before (L9563-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/283.js#L9563-L9591)

```diff
-         function rZ(ZZ, fZ, QZ) {
-           try {
-             var aZ = pZ(ZZ, {
-                 x: -1,
-                 y: ZZ.y
-               }, QZ, fZ.length),
-               sZ = pZ(ZZ, {
-                 x: ZZ.x,
-                 y: -1
-               }, QZ, fZ.length),
-               GZ = pZ(ZZ, {
-                 x: Math.max(0, ZZ.x - ZZ.y) - 1,
-                 y: Math.max(0, ZZ.y - ZZ.x) - 1
-               }, QZ, fZ.length),
-               rZ = pZ(ZZ, {
-                 x: Math.min(QZ.width, ZZ.x + ZZ.y) + 1,
- ... (13 more removed lines; see GitHub link above)
+     function rh(hh, bh) {
+       return eh(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, bh, ((bh, Bh) => {
+         const xh = bh.createRadialGradient(Bh / 2, Bh / 2, 0, Bh / 2, Bh / 2, Bh / 2);
+         xh.addColorStop(0, "rgba(255,255,255,1)"), xh.addColorStop(.25, hh), xh.addColorStop(1, "rgba(0,0,0,0)"), bh.fillStyle = xh, bh.fillRect(0, 0, Bh, Bh)
+       }))
+     }
+     const Uh = {
+       classic: hh => [Gh("#e63946", hh), Gh("#ffffff", hh), Gh("#ffd166", hh), Gh("#2a9d8f", hh), Ph("#ffd166", hh, 14)],
+       blocks: hh => [yh("#6abe30", "#8a5a33", hh), yh("#8a5a33", "#6d4426", hh), yh("#9da3a6", "#7b8083", hh), yh("#7ff3f0", "#3fb7c0", hh)],
+       sweater: hh => [rh("#ffffff", hh, 18), rh("#dff3ff", hh, 12), Ph("#ffffff", hh, 12)],
+       festive: hh => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((bh => function(hh, bh) {
+         return eh(26, bh, ((bh, Bh) => {
+           bh.font = `${Math.round(.8*Bh)}px sans-serif`, bh.textAlign = "center", bh.textBaseline = "middle", bh.fillText(hh, Bh / 2, Bh / 2 + .05 * Bh)
+         }))
+       }(bh, hh)))
+     };
+ ... (34 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9593-L9598` → after: `L699-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L699-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/283.js#L699-L758) · [Before (L9593-L9598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/283.js#L9593-L9598)

```diff
-         function NZ(ZZ, fZ) {
-           for (var QZ = Math.round(fZ.x); ZZ.get(QZ, Math.round(fZ.y));) QZ--;
-           for (var aZ = Math.round(fZ.x); ZZ.get(aZ, Math.round(fZ.y));) aZ++;
-           for (var sZ = (QZ + aZ) / 2, GZ = Math.round(fZ.y); ZZ.get(Math.round(sZ), GZ);) GZ--;
-           for (var pZ = Math.round(fZ.y); ZZ.get(Math.round(sZ), pZ);) pZ++;
-           return {
+     function Mh(hh) {
+       let [bh, Bh] = hh;
+       return bh + Math.random() * (Bh - bh)
+     }
+ 
+     function Eh(hh) {
+       return hh[Math.floor(Math.random() * hh.length)]
+     }
+     class uh {
+       constructor(hh, bh) {
+         var Bh, xh, Vh;
+         this.canvas = hh, this.options = bh, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const bh = Math.min(hh - this.lastAt, 50);
+           this.lastAt = hh, this.spawnLingering(bh), this.step(bh), this.draw();
+           const Bh = hh < this.embersUntil || hh < this.rainUntil;
+           this.frame = this.particles.length > 0 || Bh ? requestAnimationFrame(this.pW) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+ ... (44 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9600` → after: `L760-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L760-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/283.js#L760-L881) · [Before (L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/283.js#L9600)

```diff
-             y: (GZ + pZ) / 2
+             y: bh,
+             fromX: hh + Math.cos(xh) * Vh,
+             fromY: bh + Math.sin(xh) * Vh,
+             size: Mh([.5, 1]),
+             lifeMs: Bh * Mh([.55, 1]),
+             additive: !0
+           })
+         }
+       }
+       burst(hh, bh, Bh, xh) {
+         const Vh = Ah[this.options.wrap];
+         for (let kh = 0; kh < this.count(Bh); kh++) {
+           const Bh = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             kh = Mh(Vh.speed);
+           this.add({
+             sprite: Eh(this.sprites.burst),
+ ... (106 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9604-L9634` → after: `L894-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L894-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/283.js#L894-L928) · [Before (L9604-L9634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/283.js#L9604-L9634)

```diff
-         function gZ(ZZ, fZ, QZ, GZ, yZ) {
-           var NZ, gZ, IZ;
-           try {
-             NZ = function(ZZ, fZ, QZ, GZ) {
-               var yZ = (sZ(pZ(ZZ, QZ, GZ, 5)) / 7 + sZ(pZ(ZZ, fZ, GZ, 5)) / 7 + sZ(pZ(QZ, ZZ, GZ, 5)) / 7 + sZ(pZ(fZ, ZZ, GZ, 5)) / 7) / 4;
-               if (yZ < 1) throw new Error("Invalid module size");
-               var rZ = Math.round(aZ(ZZ, fZ) / yZ),
-                 NZ = Math.round(aZ(ZZ, QZ) / yZ),
-                 gZ = Math.floor((rZ + NZ) / 2) + 7;
-               switch (gZ % 4) {
-                 case 0:
-                   gZ++;
-                   break;
-                 case 2:
-                   gZ--
-               }
- ... (15 more removed lines; see GitHub link above)
+     function Ob(hh) {
+       let {
+         request: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, Oh.D)(), {
+         userContext: Vh
+       } = (0, fh.e)(), {
+         gift: mh,
+         preview: Ch
+       } = bh, {
+         isTouchScreen: ih
+       } = (0, vh.m)(["isTouchScreen"]), Yh = function(hh) {
+         var bh;
+         const Bh = qh.g.find((bh => bh.id === hh));
+ ... (19 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9636-L9657` → after: `L930-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L930-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/283.js#L930-L934) · [Before (L9636-L9657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/283.js#L9636-L9657)

```diff
-             zZ = fZ.map((function(fZ) {
-               var QZ = (fZ.top.startX + fZ.top.endX + fZ.bottom.startX + fZ.bottom.endX) / 4,
-                 GZ = (fZ.top.y + fZ.bottom.y + 1) / 2;
-               if (ZZ.get(Math.floor(QZ), Math.floor(GZ))) {
-                 var pZ = [fZ.top.endX - fZ.top.startX, fZ.bottom.endX - fZ.bottom.startX, fZ.bottom.y - fZ.top.y + 1];
-                 return sZ(pZ), {
-                   x: QZ,
-                   y: GZ,
-                   score: rZ({
-                     x: Math.floor(QZ),
-                     y: Math.floor(GZ)
-                   }, [1, 1, 1], ZZ) + aZ({
-                     x: QZ,
-                     y: GZ
-                   }, qZ)
-                 }
- ... (6 more removed lines; see GitHub link above)
+             vh = new Set;
+           for (const Zh of (0, xb.k)(Bh)) {
+             const [hh, bh] = Zh.split("|");
+             vh.has(hh) || (vh.add(hh), Oh[hh] = bh)
+           }
```

#### 35. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9659-L9660` → after: `L936-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L936-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/283.js#L936-L937) · [Before (L9659-L9660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/283.js#L9659-L9660)

```diff
-             alignmentPattern: vZ >= 15 && zZ.length ? zZ[0] : qZ,
-             dimension: gZ
+             cosmetics: Oh,
+             badge: xh
```

#### 36. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9663-L9758` → after: `L968-L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L968-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/283.js#L968-L1128) · [Before (L9663-L9758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/283.js#L9663-L9758)

```diff
-         fZ.locate = function(ZZ) {
-           for (var fZ = [], QZ = [], GZ = [], pZ = [], yZ = function(aZ) {
-               for (var yZ = 0, rZ = !1, NZ = [0, 0, 0, 0, 0], gZ = function(fZ) {
-                   var GZ = ZZ.get(fZ, aZ);
-                   if (GZ === rZ) yZ++;
-                   else {
-                     NZ = [NZ[1], NZ[2], NZ[3], NZ[4], yZ], yZ = 1, rZ = GZ;
-                     var gZ = sZ(NZ) / 7,
-                       IZ = Math.abs(NZ[0] - gZ) < gZ && Math.abs(NZ[1] - gZ) < gZ && Math.abs(NZ[2] - 3 * gZ) < 3 * gZ && Math.abs(NZ[3] - gZ) < gZ && Math.abs(NZ[4] - gZ) < gZ && !GZ,
-                       CZ = sZ(NZ.slice(-3)) / 3,
-                       KZ = Math.abs(NZ[2] - CZ) < CZ && Math.abs(NZ[3] - CZ) < CZ && Math.abs(NZ[4] - CZ) < CZ && GZ;
-                     if (IZ) {
-                       var vZ = fZ - NZ[3] - NZ[4],
-                         uZ = vZ - NZ[2],
-                         qZ = {
-                           startX: uZ,
- ... (80 more removed lines; see GitHub link above)
+       }), []), (0, xh.useEffect)((() => {
+         const hh = (0, Vb.d)(),
+           Bh = Ob.canvas.current,
+           xh = Bh && !hh ? new uh(Bh, {
+             wrap: Yh,
+             tier: Qh,
+             phone: ih
+           }) : null,
+           Vh = () => {
+             null === xh || void 0 === xh || xh.resize()
+           };
+         window.addEventListener("resize", Vh),
+           function(hh) {
+             for (const bh of ["wobble", "pop", "sparkle", "sting"]) Ih.soundManager.preload(Nh(bh, hh))
+           }(Qh), Fh("arrive");
+         const kh = new sh({
+ ... (145 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9760-L9788` → after: `L1130-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L1130-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/283.js#L1130-L1141) · [Before (L9760-L9788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/283.js#L9760-L9788)

```diff
-           })).filter((function(ZZ) {
-             return !!ZZ
-           })).sort((function(ZZ, fZ) {
-             return ZZ.score - fZ.score
-           }));
-           if (0 === CZ.length) return null;
-           var KZ = function(ZZ, fZ, QZ) {
-               var sZ, GZ, pZ, yZ, rZ, NZ, gZ, IZ = aZ(ZZ, fZ),
-                 CZ = aZ(fZ, QZ),
-                 KZ = aZ(ZZ, QZ);
-               return CZ >= IZ && CZ >= KZ ? (rZ = (sZ = [fZ, ZZ, QZ])[0], NZ = sZ[1], gZ = sZ[2]) : KZ >= CZ && KZ >= IZ ? (rZ = (GZ = [ZZ, fZ, QZ])[0], NZ = GZ[1], gZ = GZ[2]) : (rZ = (pZ = [ZZ, QZ, fZ])[0], NZ = pZ[1], gZ = pZ[2]), (gZ.x - NZ.x) * (rZ.y - NZ.y) - (gZ.y - NZ.y)  … [truncated]
-                 bottomLeft: rZ,
-                 topLeft: NZ,
-                 topRight: gZ
-               }
-             }(CZ[0].points[0], CZ[0].points[1], CZ[0].points[2]),
- ... (13 more removed lines; see GitHub link above)
+           }), ob && (0, Kh.jsxs)(oh.f, {
+             className: "GiftOpeningSkip",
+             onClick: Zb,
+             children: [Bh("giftOpening:skip"), " ", (0, Kh.jsx)(Wh.b, {
+               name: "arrow-right"
+             })]
+           }), "done" === gh && (0, Kh.jsx)(dh, {
+             gift: mh,
+             preview: Ch,
+             analyticsValue: Sh,
+             onReplay: () => {
+               eh(ch + 1)
```

#### 38. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9790-L9797` → after: `L1143-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L1143-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/283.js#L1143-L1248) · [Before (L9790-L9797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/283.js#L9790-L9797)

```diff
-             dimension: zZ.dimension,
-             topLeft: {
-               x: uZ.x,
-               y: uZ.y
-             },
-             topRight: {
-               x: vZ.x,
-               y: vZ.y
+             onClose: vb
+           })]
+         })
+       })
+     }
+   },
+   39489: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       soundManager: () => Xh,
+       soundVolumes: () => th
+     });
+     var xh = Bh(14148),
+       Vh = Bh(8465),
+       kh = Bh(14134),
+       Oh = Bh(39497),
+       vh = Bh(39514),
+ ... (90 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9799-L9822` → after: `L1250-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L1250-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/283.js#L1250-L1259) · [Before (L9799-L9822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/283.js#L9799-L9822)

```diff
-           });
-           var oZ = NZ(ZZ, vZ),
-             nZ = NZ(ZZ, uZ),
-             JZ = NZ(ZZ, qZ),
-             cZ = gZ(ZZ, GZ, oZ, nZ, JZ);
-           return cZ && hZ.push({
-             alignmentPattern: {
-               x: cZ.alignmentPattern.x,
-               y: cZ.alignmentPattern.y
-             },
-             bottomLeft: {
-               x: JZ.x,
-               y: JZ.y
-             },
-             topLeft: {
-               x: nZ.x,
- ... (8 more removed lines; see GitHub link above)
+           }
+         })
+       }
+       loadSound(hh, bh) {
+         const Bh = hh[bh];
+         if (Bh) return Bh;
+         const Vh = this.makeSound(hh, bh);
+         for (const Oh of null !== (kh = (0, xh.q)(bh)) && void 0 !== kh ? kh : []) {
+           var kh;
+           hh[Oh] || this.makeSound(hh, Oh)
```

#### 40. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L9824-L9825` → after: `L1261-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L1261-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/283.js#L1261-L1274) · [Before (L9824-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/283.js#L9824-L9825)

```diff
-       }]).default
-     }, ZZ.exports = fZ()
+         return Vh
+       }
+       makeSound(hh, bh) {
+         (0, Th.e)(bh);
+         const Bh = new fh(bh, Rh.d.get("soundVolume"));
+         return hh[bh] = Bh, Bh
+       }
+       freeSoundsAfterGame() {
+         (0, Hh.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       }
+       freeSounds() {
+         for (const [hh, bh] of Object.entries(this.stereoSounds)) !nh.c.has((0, xh.h)(hh)) && bh.loaded() && (bh.unloadOnceIdle(), delete this.stereoSounds[hh])
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/284.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/284.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887)

#### 1. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/284.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/284.js#L2)

```diff
- export const ids = [284];
+ export const ids = [282, 284];
```

#### 2. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/284.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/284.js#L4)

```diff
-   39653: (ZZ, fZ, QZ) => {
+   42632: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/284.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/284.js#L6-L7)

```diff
-       coreDevTools: () => sZ,
-       devTools: () => GZ
+       openTeamRace: () => pb,
+       showTeamRaceResult: () => db
```

#### 4. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L9` → after: `L9-L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L9-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/284.js#L9-L1368) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/284.js#L9)

```diff
-     var aZ = QZ(1614);
+     Bh(5341), Bh(39968), Bh(39971);
+     var xh = Bh(1326),
+       Vh = Bh.n(xh),
+       kh = Bh(52),
+       Oh = Bh(1467),
+       vh = Bh(1804),
+       Zh = Bh(5760),
+       Rh = Bh(39489),
+       nh = Bh(39464),
+       oh = Bh(5219),
+       Wh = Bh(4732),
+       Th = Bh(1835),
+       Hh = Bh(3920),
+       th = Bh(1924),
+       fh = Bh(1569),
+       Xh = Bh(1388),
+ ... (1344 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L11-L23` → after: `L1370-L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1370-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/284.js#L1370-L1374) · [Before (L11-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/284.js#L11-L23)

```diff
-       tools: QZ(39658).c,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
-       },
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
-       },
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
-       },
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
-       }
+       gunHeadshot: .96,
+       bulletShellBounce: .18,
+       firstPersonReload: .24,
+       thirdPersonReload: .08,
+       gunShot: .4
```

#### 6. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L27-L50` → after: `L1425-L1477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1425-L1477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/284.js#L1425-L1477) · [Before (L27-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/284.js#L27-L50)

```diff
-         this.host = sZ
-       }
-       setHost(ZZ) {
-         this.host = null !== ZZ && void 0 !== ZZ ? ZZ : sZ
-       }
-       supports(ZZ) {
-         return this.host.tools.has(ZZ)
-       }
-       downloadScene(ZZ, fZ) {
-         return this.host.downloadScene(ZZ, fZ)
-       }
-       setAmbientLightIntensity(ZZ) {
-         return this.host.setAmbientLightIntensity(ZZ)
-       }
-       capturePhoto(ZZ, fZ, QZ) {
-         return this.host.capturePhoto(ZZ, fZ, QZ)
- ... (8 more removed lines; see GitHub link above)
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Zh.i.subscribe("appManagerUpdated|soundVolume", (hh => {
+           for (const bh of Object.values(this.stereoSounds)) bh.setGlobalVolume(hh)
+         }))
+       }
+       play(hh, bh) {
+         const Bh = this.loadSound(this.stereoSounds, hh).play();
+         return Bh.setRelativeVolume(bh), Bh
+       }
+       preload(hh) {
+         const bh = (0, xh.p)(hh) ? [hh] : (0, xh.u)(hh);
+         if (0 === bh.length) throw new Error(`Invalid sound name ${hh} (no sound has it or starts with it)`);
+         for (const Bh of bh) this.loadSound(this.stereoSounds, Bh)
+       }
+       preloadAtIdle(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wh.c;
+         const Bh = hh.filter((hh => !this.idlePreloads.has(hh)));
+ ... (37 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/285.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/285.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2)

#### 1. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/285.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/285.js#L2)

```diff
- export const ids = [284, 285];
+ export const ids = [285];
```

#### 2. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L4-L56` → after: `L4-L9825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L4-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/285.js#L4-L9825) · [Before (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/285.js#L4-L56)

```diff
-   39658: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => aZ
-     });
-     const aZ = new Set(["chunkBorders"])
-   },
-   39653: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       coreDevTools: () => sZ,
-       devTools: () => GZ
-     });
-     var aZ = QZ(1614);
-     const sZ = {
-       tools: QZ(39658).c,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
- ... (37 more removed lines; see GitHub link above)
+   39522: function(hh) {
+     var bh;
+     "undefined" !== typeof self && self, bh = function() {
+       return function(hh) {
+         var bh = {};
+ 
+         function Bh(xh) {
+           if (bh[xh]) return bh[xh].exports;
+           var Vh = bh[xh] = {
+             i: xh,
+             l: !1,
+             exports: {}
+           };
+           return hh[xh].call(Vh.exports, Vh, Vh.exports, Bh), Vh.l = !0, Vh.exports
+         }
+         return Bh.m = hh, Bh.c = bh, Bh.d = function(hh, bh, xh) {
+ ... (9806 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/286.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/286.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469)

#### 1. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/286.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/286.js#L4-L6)

```diff
-   39671: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => EZ
+   39579: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       coreDevTools: () => Vh,
+       devTools: () => kh
```

#### 2. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L8-L51` → after: `L9-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/286.js#L9-L22) · [Before (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/286.js#L8-L51)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(39688),
-       GZ = QZ(20),
-       pZ = QZ(1509),
-       yZ = QZ(4988),
-       rZ = QZ(7652),
-       NZ = QZ(1918),
-       gZ = QZ(2994),
-       IZ = QZ(1923),
-       CZ = QZ(4513),
-       KZ = QZ(1909),
-       vZ = QZ(1599),
-       uZ = QZ(2253),
-       qZ = QZ(3012),
-       zZ = QZ(3040),
-       hZ = QZ(1422),
- ... (28 more removed lines; see GitHub link above)
+     var xh = Bh(1594);
+     const Vh = {
+       tools: Bh(39585).e,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 3. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L53-L65` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/286.js#L24-L27) · [Before (L53-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/286.js#L53-L65)

```diff
-       try {
-         sZ = await ZZ(cZ.c, {
-           code: QZ,
-           trafficCode: aZ
-         })
-       } catch (pZ) {
-         return pZ instanceof oZ.e && 435 === pZ.httpCode && pZ.errorMessageForUser === cZ.d ? {
-           ok: !1,
-           reason: "tooFast"
-         } : (console.error("Redeeming a gift card failed:", pZ), {
-           ok: !1,
-           reason: "failed"
-         })
+     };
+     const kh = new class {
+       constructor() {
+         this.host = Vh
```

#### 4. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L67-L198` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/286.js#L29-L30) · [Before (L67-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/286.js#L67-L198)

```diff
-       const GZ = function(ZZ) {
-         if ("object" !== typeof ZZ || null === ZZ) return null;
-         const fZ = ZZ;
-         if (!0 === fZ.ok) {
-           if ("number" !== typeof fZ.gems || "number" !== typeof fZ.balance) return null;
-           const ZZ = {
-             ok: !0,
-             gems: fZ.gems,
-             balance: fZ.balance
-           };
-           return !0 === fZ.alreadyRedeemed ? {
-             ...ZZ,
-             alreadyRedeemed: !0
-           } : ZZ
-         }
-         if (!1 !== fZ.ok || "string" !== typeof fZ.reason) return null;
- ... (116 more removed lines; see GitHub link above)
+       setHost(hh) {
+         this.host = null !== hh && void 0 !== hh ? hh : Vh
```

#### 5. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L200-L298` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/286.js#L32-L33) · [Before (L200-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/286.js#L200-L298)

```diff
-       const ff = YZ && (0, eZ.jsx)("div", {
-           className: ("notYetRedeemable" === YZ.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
-           children: (0, LZ.d)(cZ, YZ)
-         }),
-         Qf = (0, eZ.jsx)(qZ.b, {
-           disabled: VZ,
-           onClick: () => {
-             OZ(null), kZ({
-               kind: "enter"
-             })
-           },
-           children: cZ("giftCardRedeem:changeCode")
-         });
-       if ("done" === UZ.kind) return (0, eZ.jsxs)("div", {
-         className: "GiftCardRedeemStep GiftCardRedeemDone",
-         children: [(0, eZ.jsx)(NZ.c, {
- ... (83 more removed lines; see GitHub link above)
+       supports(hh) {
+         return this.host.tools.has(hh)
```

#### 6. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L300-L397` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/286.js#L35-L36) · [Before (L300-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/286.js#L300-L397)

```diff
-       const af = null !== wZ && wZ !== FZ,
-         sf = () => {
-           af && (OZ(null), kZ({
-             kind: "confirm"
-           }))
-         };
-       return (0, eZ.jsxs)("div", {
-         className: "GiftCardRedeemStep",
-         "data-replay-mask-input": !0,
-         children: [(0, eZ.jsx)(vZ.d, {
-           children: cZ("giftCardRedeem:title")
-         }), (0, eZ.jsx)(uZ.e, {
-           className: "GiftCardRedeemInput",
-           domRef: lZ,
-           defaultValue: HZ,
-           placeholderText: cZ("giftCardRedeem:codePlaceholder"),
- ... (82 more removed lines; see GitHub link above)
+       downloadScene(hh, bh) {
+         return this.host.downloadScene(hh, bh)
```

#### 7. `bundles/bloxd.io/chunks/js/286.js` (Changed code · before: `L399-L446` → after: `L38-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-ffd7a3818e01c89a550c6fc217357115db6824091eb76d79e8c4f69ea16d0469) · [After (L38-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/286.js#L38-L50) · [Before (L399-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/286.js#L399-L446)

```diff
-     }
- 
-     function yZ(ZZ) {
-       return "invalid" === ZZ.reason || "notYetRedeemable" === ZZ.reason
-     }
-   },
-   39675: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       b: () => sZ,
-       c: () => aZ,
-       d: () => GZ,
-       h: () => yZ,
-       k: () => pZ
-     });
-     const aZ = "/index/gift-cards/redeem",
-       sZ = "/index/gift-cards/purchased",
- ... (32 more removed lines; see GitHub link above)
+       setAmbientLightIntensity(hh) {
+         return this.host.setAmbientLightIntensity(hh)
+       }
+       capturePhoto(hh, bh, Bh) {
+         return this.host.capturePhoto(hh, bh, Bh)
+       }
+       snapshotNextFrame() {
+         return this.host.snapshotNextFrame()
+       }
+     };
+     (0, xh.Db)((() => {
+       kh.setHost(Vh)
+     }))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/287.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/287.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1)

#### 1. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/287.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/287.js#L2)

```diff
- export const ids = [287];
+ export const ids = [286, 287];
```

#### 2. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L4` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/287.js#L4-L10) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/287.js#L4)

```diff
-   43271: (ZZ, fZ, QZ) => {
+   39585: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => xh
+     });
+     const xh = new Set(["chunkBorders"])
+   },
+   39579: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L6` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/287.js#L12-L13) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/287.js#L6)

```diff
-       default: () => Sf
+       coreDevTools: () => Vh,
+       devTools: () => kh
```

#### 4. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L8-L192` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/287.js#L15) · [Before (L8-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/287.js#L8-L192)

```diff
-     QZ(43275);
-     var aZ = QZ(2075),
-       sZ = QZ(1509),
-       GZ = QZ(5055),
-       pZ = QZ(6551),
-       yZ = QZ(7682),
-       rZ = QZ(1970),
-       NZ = QZ(39911),
-       gZ = QZ(1581),
-       IZ = (QZ(5422), QZ(74)),
-       CZ = QZ(1360),
-       KZ = QZ.n(CZ),
-       vZ = QZ(5435),
-       uZ = QZ(5447),
-       qZ = QZ(1909),
-       zZ = QZ(7242),
- ... (169 more removed lines; see GitHub link above)
+     var xh = Bh(1594);
```

#### 5. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L194-L195` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/287.js#L17-L19) · [Before (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/287.js#L194-L195)

```diff
-         redeemed: "giftCard:statusRedeemed",
-         voided: "giftCard:statusVoided"
+       tools: Bh(39585).e,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
```

#### 6. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L197-L204` → after: `L21-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L21-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/287.js#L21-L28) · [Before (L197-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/287.js#L197-L204)

```diff
-       YZ = [3e3, 6e3, 12e3, 24e3];
- 
-     function OZ(ZZ, fZ) {
-       const QZ = fZ.filter((fZ => void 0 !== fZ.intentId && ZZ.includes(fZ.intentId))),
-         aZ = new Set(QZ.map((ZZ => ZZ.intentId)));
-       return {
-         bought: QZ,
-         unlisted: ZZ.filter((ZZ => !aZ.has(ZZ)))
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 7. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L206-L350` → after: `L30-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L30-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/287.js#L30-L33) · [Before (L206-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/287.js#L206-L350)

```diff
-     }
- 
-     function FZ(ZZ) {
-       let {
-         card: fZ
-       } = ZZ;
-       const {
-         t: QZ
-       } = (0, sZ.J)(), aZ = fZ.gems.toLocaleString();
-       return (0, cZ.jsxs)("li", {
-         className: "GiftCardCode",
-         children: [(0, cZ.jsx)("span", {
-           className: "SmallTextBold",
-           children: QZ("giftCard:codeGems", {
-             gems: aZ
-           })
- ... (129 more removed lines; see GitHub link above)
+     };
+     const kh = new class {
+       constructor() {
+         this.host = Vh
```

#### 8. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L352-L357` → after: `L35-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L35-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/287.js#L35-L52) · [Before (L352-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/287.js#L352-L357)

```diff
-     }
-     var sf = QZ(5120),
-       Gf = QZ(167);
-     const pf = {
-       day: Gf.e,
-       week: 7 * Gf.e
+       setHost(hh) {
+         this.host = null !== hh && void 0 !== hh ? hh : Vh
+       }
+       supports(hh) {
+         return this.host.tools.has(hh)
+       }
+       downloadScene(hh, bh) {
+         return this.host.downloadScene(hh, bh)
+       }
+       setAmbientLightIntensity(hh) {
+         return this.host.setAmbientLightIntensity(hh)
+       }
+       capturePhoto(hh, bh, Bh) {
+         return this.host.capturePhoto(hh, bh, Bh)
+       }
+       snapshotNextFrame() {
+ ... (2 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/287.js` (Changed code · before: `L359-L937` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-caf6d8e7496ebdd3014379e3ced412d884eb2993db6db7aec1a62e618e9c2fb1) · [After (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/287.js#L54-L57) · [Before (L359-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/287.js#L359-L937)

```diff
-     Gf.f;
- 
-     function yf(ZZ, fZ) {
-       const QZ = pf[ZZ];
-       return (Math.floor(fZ / QZ) + 1) * QZ
-     }
-     var rf = QZ(5261),
-       Nf = QZ(5207),
-       gf = QZ(5269),
-       If = QZ(23),
-       Cf = QZ(1559);
-     const Kf = 6e5;
-     let vf = !1;
- 
-     function uf(ZZ) {
-       return {
- ... (563 more removed lines; see GitHub link above)
+     (0, xh.Db)((() => {
+       kh.setHost(Vh)
+     }))
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/288.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/288.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1)

#### 1. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L4)

```diff
-   39722: (ZZ, fZ, QZ) => {
+   39595: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L6-L42` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L6) · [Before (L6-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L6-L42)

```diff
-       b: () => GZ,
-       e: () => sZ,
-       g: () => aZ
-     });
-     const aZ = 64,
-       sZ = 1e6;
-     class GZ {
-       constructor() {
-         this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
-       }
-       read(ZZ, fZ) {
-         const QZ = ZZ - this.timedTotal >>> 0,
-           GZ = fZ - this.usTotal >>> 0,
-           pZ = this.primed;
-         return this.timedTotal = ZZ, this.usTotal = fZ, this.primed = !0, !(!pZ || QZ > aZ || GZ > QZ * sZ) && (this.timed = QZ, this.us = GZ, !0)
-       }
- ... (21 more removed lines; see GitHub link above)
+       c: () => ah
```

#### 3. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L44-L85` → after: `L8-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L8-L50) · [Before (L44-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L44-L85)

```diff
-     var aZ = QZ(965),
-       sZ = QZ(20),
-       GZ = QZ(116),
-       pZ = QZ(2126),
-       yZ = QZ(7401),
-       rZ = QZ(6416),
-       NZ = QZ(6424),
-       gZ = QZ(6397),
-       IZ = QZ(6410);
-     new Map, new Set;
-     QZ(7022);
-     let CZ = null;
- 
-     function KZ() {
-       return null !== CZ && !(0, GZ.isMobile)()
-     }
- ... (26 more removed lines; see GitHub link above)
+     var xh = Bh(52),
+       Vh = Bh(39606),
+       kh = Bh(19),
+       Oh = Bh(1467),
+       vh = Bh(5300),
+       Zh = Bh(7686),
+       Rh = Bh(1931),
+       nh = Bh(2981),
+       oh = Bh(1937),
+       Wh = Bh(4803),
+       Th = Bh(1924),
+       Hh = Bh(1569),
+       th = Bh(2240),
+       fh = Bh(2989),
+       Xh = Bh(3026),
+       Kh = Bh(1388),
+ ... (27 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L88-L265` → after: `L53-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L53-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L53-L64) · [Before (L88-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L88-L265)

```diff
-       reset() {
-         this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
-       }
-     }
-     const {
-       windows: hZ,
-       target: oZ,
-       stepDown: nZ,
-       stepUp: JZ,
-       noGain: cZ,
-       probe: bZ,
-       gpuBoundStep: AZ
-     } = NZ.c, WZ = 1e3 / 60 * 1.08, SZ = 1e3 / 55, LZ = 1e3 / 45, eZ = 1e3 / 30 * .92, MZ = 1e3 / 30 * 1.08;
-     class XZ {
-       constructor() {
-         this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
- ... (162 more removed lines; see GitHub link above)
+       try {
+         Vh = await hh(Ch.e, {
+           code: Bh,
+           trafficCode: xh
+         })
+       } catch (Oh) {
+         return Oh instanceof mh.d && 435 === Oh.httpCode && Oh.errorMessageForUser === Ch.h ? {
+           ok: !1,
+           reason: "tooFast"
+         } : (console.error("Redeeming a gift card failed:", Oh), {
+           ok: !1,
+           reason: "failed"
```

#### 5. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L268-L339` → after: `L67-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L67-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L67-L80) · [Before (L268-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L268-L339)

```diff
-       decide(ZZ, fZ, QZ, aZ) {
-         const {
-           dropping: sZ,
-           masked: GZ
-         } = QZ;
-         128 === this.windows.length && this.windows.shift(), this.windows.push({
-           atMs: aZ,
-           step: this.step,
-           fps: Math.round(10 * ZZ) / 10,
-           windows: fZ,
-           masked: GZ,
-           dropping: sZ
-         });
-         const pZ = this.phase;
-         switch (pZ.kind) {
-           case "watch": {
- ... (56 more removed lines; see GitHub link above)
+       const kh = function(hh) {
+         if ("object" !== typeof hh || null === hh) return null;
+         const bh = hh;
+         if (!0 === bh.ok) {
+           if ("number" !== typeof bh.gems || "number" !== typeof bh.balance) return null;
+           const hh = {
+             ok: !0,
+             gems: bh.gems,
+             balance: bh.balance
+           };
+           return !0 === bh.alreadyRedeemed ? {
+             ...hh,
+             alreadyRedeemed: !0
+           } : hh
```

#### 6. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L341-L376` → after: `L82-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L82-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L82-L96) · [Before (L341-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L341-L376)

```diff
-       }
-       watch(ZZ, fZ, QZ, aZ, sZ) {
-         const {
-           dropping: GZ,
-           masked: pZ
-         } = aZ, yZ = this.climbed;
-         if (null !== yZ && !GZ && !pZ && ++yZ.heldWindows >= JZ.heldWindows && (this.climbed = null, this.record(sZ, ZZ, "held"), this.hooks.held(this.step)), GZ ? this.dropRun.add(ZZ, fZ, aZ) : this.dropRun.reset(), "hold" !== QZ && (this.cleanRun = "rise" === QZ ? this.cleanRun … [truncated]
-         const rZ = null !== this.climbed ? JZ : nZ,
-           NZ = this.dropRun;
-         if (NZ.windows >= (NZ.masked ? rZ.maskedWindows : rZ.dropWindows)) {
-           const fZ = NZ.fps(),
-             QZ = NZ.clean >= nZ.dropWindows && fZ < this.noGainFps[this.step] * cZ.heavierShare,
-             aZ = NZ.cause(fZ);
-           this.dropRun.reset();
-           const GZ = this.climbed;
-           if (this.step !== this.causeStep || null !== GZ || this.slowReported || (this.slowReported = !0, this.hooks.slow(aZ)), null !== GZ) this.failUp(this.step, GZ.from, ZZ, sZ), this.climbed = GZ.below;
- ... (20 more removed lines; see GitHub link above)
+         if (!1 !== bh.ok || "string" !== typeof bh.reason) return null;
+         switch (bh.reason) {
+           case "notYetRedeemable":
+             return "number" === typeof bh.redeemableAt ? {
+               ok: !1,
+               reason: "notYetRedeemable",
+               redeemableAt: bh.redeemableAt
+             } : null;
+           case "rateLimited":
+           case "dailyLimit":
+             return "number" === typeof bh.retryAt ? {
+               ok: !1,
+               reason: bh.reason,
+               retryAt: bh.retryAt
+             } : null
```

#### 7. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L378-L537` → after: `L98-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L98-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L98-L112) · [Before (L378-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L378-L537)

```diff
-         const IZ = this.step - 1;
-         IZ < 0 || sZ < this.upUntilMs[IZ] || (this.cleanRun >= (this.climbing ? JZ.climbWindows : JZ.cleanWindows) ? this.tryUp(ZZ, sZ, "up") : this.probeShare > 0 && this.keptAfterDip(this.step) && this.probeQuiet >= bZ.windows && this.baseCount > 0 && sZ >= this.probeUntilMs[IZ … [truncated]
-       }
-       rungBlock(ZZ) {
-         let {
-           mainShare: fZ,
-           gpuBusy: QZ
-         } = ZZ;
-         return null !== fZ && fZ >= AZ.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === QZ ? "gpu_unread" : QZ < AZ.gpuBusyShare ? "gpu_light" : null : null
-       }
-       tryUp(ZZ, fZ, QZ) {
-         const aZ = this.probeShare > 0 ? this.baseMedian() : 0;
-         this.phase = {
-           kind: "up",
-           from: this.step,
-           judged: 0,
- ... (144 more removed lines; see GitHub link above)
+         return {
+           ok: !1,
+           reason: Yh.has(bh.reason) ? bh.reason : "unavailable"
+         }
+       }(Vh);
+       return null === kh ? (console.error("Redeeming a gift card got an answer it can't read:", Vh), {
+         ok: !1,
+         reason: "failed"
+       }) : kh
+     }
+     var Lh = Bh(39587),
+       ph = Bh(39604),
+       dh = Bh(1364);
+     const Ih = 6e4,
+       Jh = 5e3;
```

#### 8. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L540-L543` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L115) · [Before (L540-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L540-L543)

```diff
-       var fZ;
-       const QZ = Math.floor(ZZ + 1e-6),
-         aZ = null !== (fZ = lZ[QZ]) && void 0 !== fZ ? fZ : "many";
-       return ZZ - QZ < .001 ? aZ : `${aZ} plus`
+       return null === (0, Vh.e)(hh) && hh.replace(/[\s-]/g, "").length >= Vh.b
```

#### 9. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L548-L549` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L120-L121) · [Before (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L548-L549)

```diff
-         fps: fZ,
-         targetFps: QZ
+         initialCode: bh,
+         onSpend: Bh
```

#### 10. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L553-L724` → after: `L124-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L124-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L124-L157) · [Before (L553-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L553-L724)

```diff
-         cleanShare: aZ,
-         dropShare: sZ
-       } = NZ.c.target;
-       return fZ >= QZ * aZ ? "fps at target" : fZ < QZ * sZ ? "fps dropping" : "fps near target"
-     }
- 
-     function jZ(ZZ) {
-       let {
-         dpr: fZ,
-         displayScale: QZ
-       } = ZZ;
-       return null === QZ ? "display scale none" : Math.abs(fZ - QZ) < .001 ? "display scale same" : "display scale zoomed"
-     }
- 
-     function BZ() {
-       var ZZ, fZ;
- ... (156 more removed lines; see GitHub link above)
+         t: Ch
+       } = (0, Oh.D)(), ih = function() {
+         const hh = (0, Lh.d)(),
+           [bh, Bh] = (0, xh.useState)(!1);
+         return (0, xh.useEffect)((() => {
+           if (null !== hh) return;
+           const bh = setTimeout((() => {
+             Bh(!0)
+           }), Jh);
+           return () => {
+             clearTimeout(bh)
+           }
+         }), [hh]), null !== hh && void 0 !== hh ? hh : bh ? "on" : null
+       }(), {
+         userContext: Yh,
+         isUserContextUpdating: ah
+ ... (18 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L726-L812` → after: `L159-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L159-L161) · [Before (L726-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L726-L812)

```diff
-       }
-       return kf
-     }
- 
-     function Yf(ZZ, fZ) {
-       return (0, rZ.D)(ZZ, (0, rZ.G)(fZ))
-     }
- 
-     function Of(ZZ, fZ, QZ) {
-       const aZ = ZZ.length - 1;
-       if (!(0, GZ.isMobile)()) return (0, vZ.i)() ? aZ : Math.max(QZ, (0, rZ.m)(ZZ, fZ));
-       const sZ = (0, rZ.D)(ZZ, (0, rZ.G)(fZ));
-       return Sf() > 0 && (0, Qf.f)() ? aZ : Math.min(aZ, Math.max(QZ, sZ + NZ.c.pixels.mobileRungsBelowStart))
-     }
- 
-     function Ff(ZZ, fZ) {
- ... (71 more removed lines; see GitHub link above)
+       }), [Gh]);
+       const uh = null === jh || void 0 === jh ? void 0 : jh.reason;
+       if ((0, xh.useEffect)((() => {
```

#### 12. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L814-L866` → after: `L163-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L163-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L163-L193) · [Before (L814-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L814-L866)

```diff
-           null === (ZZ = nf) || void 0 === ZZ || ZZ.stop(), null === (fZ = Tf) || void 0 === fZ || fZ.hidden()
-         } catch (QZ) {
-           LQ("hidden", QZ), console.error("The quality steps stopped", QZ)
-         }
-       }))
-     }
-     let yQ = 0,
-       rQ = !0,
-       NQ = !0;
- 
-     function gQ(ZZ) {
-       NQ && zQ(ZZ)
-     }
- 
-     function IQ() {
-       var ZZ;
- ... (37 more removed lines; see GitHub link above)
+           "enter" === qh.kind && "invalid" === uh && (null === (hh = Uh.current) || void 0 === hh || hh.focus(), null === (bh = Uh.current) || void 0 === bh || bh.select())
+         }), [qh.kind, uh]), "on" !== ih) return (0, dh.jsxs)("div", {
+         className: "GiftCardRedeemStep",
+         children: [(0, dh.jsx)(Hh.e, {
+           children: Ch("giftCardRedeem:title")
+         }), null === ih ? (0, dh.jsx)(oh.c, {}) : (0, dh.jsx)("div", {
+           className: "GiftCardRedeemText",
+           children: Ch("offSite" === ih ? "giftCardRedeem:notHere" : "giftCardRedeem:unavailable")
+         })]
+       });
+       async function hb() {
+         if (null === Mh || ch) return;
+         Dh(!0), eh(null);
+         const hh = await
+         function(hh) {
+           return Qh(((hh, bh) => (0, lh.postJsonWithMetricsCookiesAndJsonResponse)(`${wh.clientSideServerUrls.indexUrl}${hh}`, bh, {
+ ... (15 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L868-L896` → after: `L195-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L195-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L195-L208) · [Before (L868-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L868-L896)

```diff
-         }(ZZ, sZ);
-         null !== fZ && Af(fZ, {
-           milestone: "desktop_floor_step",
-           value: fZ,
-           atMs: performance.now()
-         })
-       };
-       Tf = new YZ({
-           changed: (ZZ, fZ) => {
-             wf(), qQ(fZ.why, uQ(fZ)), GZ(fZ)
-           },
-           judged: ZZ => {
-             qQ(ZZ.why, uQ(ZZ), !0), GZ(ZZ)
-           },
-           slow: ZZ => {
-             let {
- ... (13 more removed lines; see GitHub link above)
+           eh(bh), (0, ph.k)(bh) && (yh(Mh), zh({
+             kind: "enter"
+           }))
+         }
+       }
+       const bb = jh && (0, dh.jsx)("div", {
+           className: ("notYetRedeemable" === jh.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
+           children: (0, ph.e)(Ch, jh)
+         }),
+         Bb = (0, dh.jsx)(fh.b, {
+           disabled: ch,
+           onClick: () => {
+             eh(null), zh({
+               kind: "enter"
```

#### 14. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L899-L912` → after: `L211-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L211-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L211-L245) · [Before (L899-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L899-L912)

```diff
-           held: ZZ => {
-             var fZ;
-             const QZ = zf()[ZZ],
-               aZ = {
-                 heldN: QZ,
-                 heldAt: Date.now(),
-                 heldTarget: uf()
-               };
-             (null === (fZ = ef()) || void 0 === fZ ? void 0 : fZ.failedUpN) === QZ && (aZ.failedUpN = void 0), gQ(aZ)
-           },
-           upFailed: ZZ => {
-             gQ({
-               failedUpN: zf()[ZZ],
-               failedUpAt: Date.now()
+           children: Ch("giftCardRedeem:changeCode")
+         });
+       if ("done" === qh.kind) return (0, dh.jsxs)("div", {
+         className: "GiftCardRedeemStep GiftCardRedeemDone",
+         children: [(0, dh.jsx)(Rh.d, {
+           showSignal: Ph
+         }), qh.alreadyRedeemed ? (0, dh.jsxs)(dh.Fragment, {
+           children: [(0, dh.jsx)(Hh.e, {
+             children: Ch("giftCardRedeem:title")
+           }), (0, dh.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: Ch("giftCardRedeem:alreadyRedeemed")
+           })]
+         }) : (0, dh.jsxs)(dh.Fragment, {
+           children: [(0, dh.jsx)(Hh.e, {
+             children: Ch("giftCardRedeem:doneTitle")
+ ... (19 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L915-L917` → after: `L248-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L248-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L248-L273) · [Before (L915-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L915-L917)

```diff
-           noGain: ZZ => {
-             zQ({
-               noGain: null === ZZ ? void 0 : Mf(ZZ)
+           children: Ch("giftCardRedeem:another")
+         })]
+       });
+       if ("confirm" === qh.kind && (ah || !Eh)) return (0, dh.jsxs)("div", {
+         className: "GiftCardRedeemStep",
+         children: [(0, dh.jsx)(Hh.e, {
+           children: Ch("giftCardRedeem:loginTitle")
+         }), ah ? (0, dh.jsx)(oh.c, {}) : (0, dh.jsxs)(dh.Fragment, {
+           children: [(0, dh.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: Ch("giftCardRedeem:loginText")
+           }), (0, dh.jsx)(nh.e, {
+             showProgressUpdateMessage: !1
+           })]
+         }), Bb]
+       });
+ ... (10 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L919-L949` → after: `L275-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L275-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L275-L283) · [Before (L919-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L919-L949)

```diff
-           }
-         }, {
-           lowest: Of(QZ, yQ, aZ),
-           startStep: aZ,
-           noGain: rQ ? Xf(fZ.noGain) : null,
-           storesNoGain: rQ,
-           upWait: Ff(fZ, QZ),
-           probeShare: Sf(),
-           fpsCap: (0, gZ.h)(),
-           gpuBoundRung: sZ,
-           gpuBoundOnly: "floor075_gpu" === (0, IZ.f)(),
-           causeStep: of(yQ)
-         }), Rf.reset(),
-         function(ZZ) {
-           const fZ = {
-             get step() {
- ... (15 more removed lines; see GitHub link above)
+           }), (0, dh.jsx)("div", {
+             className: "GiftCardRedeemCode",
+             children: (0, Vh.c)(Mh)
+           }), bb, (0, dh.jsx)(Th.l, {
+             className: "GiftCardRedeemPrimary",
+             loading: ch,
+             padDefaultFocus: !0,
+             onClick: () => {
+               hb()
```

#### 17. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L951-L964` → after: `L285-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L285-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L285-L298) · [Before (L951-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L951-L964)

```diff
-             log: ZZ.log,
-             windows: ZZ.windows
-           };
-           Object.defineProperty(window, "__qualitySteps", {
-             value: fZ,
-             configurable: !0
-           })
-         }(Tf), wf()
-     }
- 
-     function CQ() {
-       if (null !== Tf && uf() !== yQ) {
-         const ZZ = vQ();
-         kf = null, IQ(), qQ("target", ZZ)
+             children: Ch("giftCardRedeem:redeem")
+           }), (0, dh.jsxs)("div", {
+             className: "GiftCardRedeemLinks",
+             children: [Bb, !(0, kh.f)(Nh) && (0, dh.jsx)(fh.b, {
+               disabled: ch,
+               onClick: () => {
+                 (0, Zh.g)(Yh.whamm)
+               },
+               children: Ch("giftCardRedeem:switchAccount", {
+                 name: hh
+               })
+             })]
+           })]
+         })
```

#### 18. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L967-L1073` → after: `L336-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L336-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L336-L343) · [Before (L967-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L967-L1073)

```diff
-     const KQ = new class {
-       constructor(ZZ, fZ) {
-         this.send = ZZ, this.read = fZ, this.last = null
-       }
-       start() {
-         this.guarded((() => {
-           this.last = this.read()
-         }))
-       }
-       lastAuto() {
-         return null === this.last ? null : this.last.auto
-       }
-       note(ZZ, fZ) {
-         let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const aZ = this.last;
-         null !== aZ && this.guarded((() => {
- ... (91 more removed lines; see GitHub link above)
+   },
+   39587: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => kh,
+       h: () => Oh
+     });
+     var xh = Bh(87),
+       Vh = Bh(4793);
```

#### 19. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1076-L1080` → after: `L346-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L346-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L346-L348) · [Before (L1076-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L1076-L1080)

```diff
-       var ZZ, fZ, QZ, aZ, sZ;
-       return {
-         fps: null !== (ZZ = null === (fZ = Tf) || void 0 === fZ || null === (QZ = fZ.windows.at(-1)) || void 0 === QZ ? void 0 : QZ.fps) && void 0 !== ZZ ? ZZ : null,
-         targetFps: null !== (aZ = null === (sZ = Tf) || void 0 === sZ ? void 0 : sZ.lastTarget()) && void 0 !== aZ ? aZ : null
-       }
+       const hh = xh.featureFlags.isOwnTopLevelSite,
+         bh = Vh.c.useAnswer(hh);
+       return hh ? null === bh ? null : bh ? "on" : "off" : "offSite"
```

#### 20. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1083-L1093` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L351-L352) · [Before (L1083-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L1083-L1093)

```diff
-     function uQ(ZZ) {
-       const fZ = {
-         fps: "left" === ZZ.why ? null : ZZ.fps,
-         targetFps: ZZ.targetFps
-       };
-       return void 0 !== ZZ.evidence && (fZ.evidence = ZZ.evidence), fZ
-     }
- 
-     function qQ(ZZ, fZ) {
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       null !== Tf && uf() !== yQ || KQ.note(ZZ, fZ, QZ)
+     function Oh() {
+       return "on" === kh()
```

#### 21. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1097-L1100` → after: `L364-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L364-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L364-L366) · [Before (L1097-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L1097-L1100)

```diff
-       qZ.j.setItem(Lf(), {
-         ...ef(),
-         ...ZZ,
-         gpu: lf
+       return new Date(hh).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
```

#### 22. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1108-L1109` → after: `L370-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L370-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L370-L374) · [Before (L1108-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L1108-L1109)

```diff
-     function cQ() {
-       hQ++
+     function kh(hh) {
+       const bh = new Date(hh);
+       return bh.toDateString() === (new Date).toDateString() ? bh.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : Vh(hh)
```

#### 23. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1112-L1121` → after: `L377-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L377-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L377-L398) · [Before (L1112-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L1112-L1121)

```diff
-     function bQ(ZZ, fZ, QZ) {
-       let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       if (CQ(), null === Tf) return;
-       ZZ - nQ >= 1e3 && (JQ = hQ - oQ > NZ.c.sceneChange.meshesPerSecond, oQ = hQ, nQ = ZZ);
-       const sZ = Pf(),
-         GZ = KQ.lastAuto();
-       var yZ;
-       if (null !== GZ && sZ !== GZ && qQ("chosen", vQ()), sf.b.isHeld() || af.e.isHeld() || KZ()) return null === (yZ = nf) || void 0 === yZ || yZ.stop(), void Tf.paused(ZZ);
-       const rZ = QZ && !document.hidden;
-       null !== nf && (rZ ? nf.frame(ZZ, fZ, sZ && Tf.currentStep() === Jf) : nf.stop()), Tf.frame(ZZ, fZ, rZ && sZ, JQ || aZ > 0 || (0, pZ.o)())
+     function Oh(hh, bh) {
+       switch (bh.reason) {
+         case "notYetRedeemable":
+           return hh("giftCardRedeem:notYetRedeemable", {
+             time: Vh(bh.redeemableAt)
+           });
+         case "verifyHuman":
+           return hh("accountRecovery:verifyHuman");
+         case "tooFast":
+           return hh(xh.h);
+         case "rateLimited":
+         case "dailyLimit":
+           return hh(`giftCardRedeem:${bh.reason}`, {
+             time: kh(bh.retryAt)
+           });
+         case "invalid":
+ ... (6 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1124-L1126` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L401-L402) · [Before (L1124-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L1124-L1126)

```diff
-     function AQ() {
-       var ZZ, fZ;
-       return null !== (ZZ = null === (fZ = Tf) || void 0 === fZ ? void 0 : fZ.wantsCause()) && void 0 !== ZZ && ZZ
+     function vh(hh) {
+       return "invalid" === hh.reason || "notYetRedeemable" === hh.reason
```

#### 25. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1129-L1131` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L417-L418) · [Before (L1129-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L1129-L1131)

```diff
-     function WQ(ZZ, fZ) {
-       var QZ;
-       ZZ >= 0 && (null === (QZ = Tf) || void 0 === QZ || QZ.mainWork(ZZ, fZ))
+     function Oh(hh) {
+       return "notRequired" !== (null === hh || void 0 === hh ? void 0 : hh.cancellationWaiver)
```

#### 26. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1133-L1135` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L420-L421) · [Before (L1133-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L1133-L1135)

```diff
- 
-     function SQ(ZZ, fZ) {
-       Rf.read(ZZ, fZ) && null !== Tf && Tf.gpuFrames(Rf.timed, Rf.us)
+     const vh = {
+       cancellationWaiver: "1"
```

#### 27. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1138-L1157` → after: `L434-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L434-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L434-L439) · [Before (L1138-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L1138-L1157)

```diff
-     function LQ(ZZ, fZ) {
-       if (mf) return;
-       mf = !0;
-       const aZ = vQ();
-       null !== Tf && (Tf = null, rQ && zQ({
-         noGain: void 0
-       }));
-       try {
-         wf()
-       } catch (sZ) {
-         console.error("The quality steps' resize to the player's n failed", sZ)
-       }
-       qQ("stopped", aZ), Promise.all([QZ.e(105), QZ.e(121), QZ.e(304), QZ.e(151), QZ.e(171)]).then((() => QZ(42360))).then((QZ => {
-         let {
-           reportQualityStepsThrew: aZ
-         } = QZ;
- ... (4 more removed lines; see GitHub link above)
+     function Oh(hh) {
+       const bh = hh.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (bh.length !== Vh) return null;
+       for (const Bh of bh)
+         if (!xh.includes(Bh)) return null;
+       return bh
```

#### 28. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L1160-L1162` → after: `L442-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L442-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/288.js#L442-L445) · [Before (L1160-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/288.js#L1160-L1162)

```diff
-     function eQ() {
-       var ZZ;
-       null === (ZZ = Tf) || void 0 === ZZ || ZZ.resized(performance.now())
+     function vh(hh) {
+       const bh = [];
+       for (let Bh = 0; Bh < hh.length; Bh += kh) bh.push(hh.slice(Bh, Bh + kh));
+       return bh.join("-")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/289.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/289.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848)

#### 1. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L4)

```diff
-   39836: (ZZ, fZ, QZ) => {
+   43171: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L6-L31` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L6) · [Before (L6-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L6-L31)

```diff
-       MAX_BLOCK_ID: () => aZ,
-       armourReductionOf: () => OZ,
-       clipSizeOf: () => YZ,
-       creativeAltNames: () => If,
-       creativeCategoryOf: () => af,
-       creativeItemCategories: () => rZ,
-       creativeItemCategoryIcons: () => NZ,
-       creativeItemIds: () => Zf,
-       dashImpulseOf: () => FZ,
-       descriptionOf: () => kZ,
-       displayNameOf: () => UZ,
-       dropsNothing: () => mZ,
-       enchantmentPerksOf: () => jZ,
-       gunTypeOf: () => RZ,
-       harvestsNullLevelOf: () => lZ,
-       isDevOnlyItem: () => yf,
- ... (10 more removed lines; see GitHub link above)
+       default: () => pb
```

#### 3. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L33-L54` → after: `L8-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L8-L28) · [Before (L33-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L33-L54)

```diff
-     const aZ = 13186,
-       sZ = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
-       GZ = "O]<%%%%%UF%%%%%'%%%%3%%%%'%%%%'%%%%HH%+-+-D$+-+-D$+-+-D$+-+-%%'%&T$55W/+++++++++5MV$%%%%ZL$)&[$&3Z$&[$>.'/'>3?.Z1'%4'$_a<bP=]2:9/@%'%+OX$VH$%IO$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%C$%'%&)%'%&)%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%% … [truncated]
-       pZ = "S-$SW$$R&$bN2$GY'$/$/$/$/$/$/$/$/$/$/$/$/$/$/$/$`b&$MU$$]D9$+$QQ7$)$'$)$4$)$X*$I6$-$%$%$JE:$`E:$%%%$]5$b7$ZI=$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$Wa9$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%VN?$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$ … [truncated]
-       yZ = "Crafting Table|Cauldron|Sign|One-Way Glass|Green One-Way Glass|White One-Way Glass|Light Gray One-Way Glass|Gray One-Way Glass|Black One-Way Glass|Brown One-Way Glass|Red One-Way Glass|Orange One-Way Glass|Yellow One-Way Glass|Lime One-Way Glass|Cyan One-Way Glass|Lig … [truncated]
-       rZ = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
-       NZ = {
-         building: "Stone Bricks",
-         colours: "Magenta Wool",
-         nature: "Grass Block",
-         decoration: "Lantern",
-         utility: "Workbench",
-         tools: "Iron Pickaxe",
-         combat: "Iron Sword",
-         food: "Apple",
-         mobs: "Pig Spawn Orb",
- ... (6 more removed lines; see GitHub link above)
+     Bh(43173);
+     var xh = Bh(2076),
+       Vh = Bh(1467),
+       kh = Bh(5160),
+       Oh = Bh(6647),
+       vh = Bh(7714),
+       Zh = Bh(1974),
+       Rh = Bh(39879),
+       nh = Bh(1546),
+       oh = (Bh(5622), Bh(52)),
+       Wh = Bh(1326),
+       Th = Bh.n(Wh),
+       Hh = Bh(5634),
+       th = Bh(5643),
+       fh = Bh(1924),
+       Xh = Bh(7290),
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L57-L61` → after: `L31-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L31-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L31-L38) · [Before (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L57-L61)

```diff
-       let fZ = null;
-       return QZ => {
-         var aZ;
-         return fZ ??= (0, IZ.D)(ZZ, 14759), null !== (aZ = fZ[QZ]) && void 0 !== aZ ? aZ : 0
-       }
+       let {
+         close: bh,
+         children: Bh
+       } = hh;
+       return (0, mh.createPortal)((0, Ch.jsx)(wh.d, {
+         close: bh,
+         body: Bh
+       }), (0, lh.e)())
```

#### 5. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L64-L71` → after: `L41-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L41-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L41-L71) · [Before (L64-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L64-L71)

```diff
-     function vZ(ZZ, fZ, QZ) {
-       const aZ = KZ(ZZ);
-       let sZ = null,
-         GZ = [];
-       return ZZ => {
-         const pZ = aZ(ZZ);
-         if (0 !== pZ) return null === sZ && (sZ = fZ.split(IZ.t), GZ = new Array(sZ.length)), GZ[pZ - 1] ??= QZ(sZ[pZ - 1])
-       }
+     function Yh(hh) {
+       let {
+         title: bh,
+         close: Bh,
+         onContinue: xh
+       } = hh;
+       const {
+         t: kh
+       } = (0, Vh.D)(), [Oh, vh] = (0, oh.useState)(!1);
+       return (0, Ch.jsx)(ih, {
+         close: Bh,
+         children: (0, Ch.jsxs)("div", {
+           className: "GiftCardCheckoutStep",
+           children: [(0, Ch.jsx)(Kh.e, {
+             children: bh
+           }), (0, Ch.jsxs)("label", {
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L75` → after: `L84-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L84-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L84-L121) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L75)

```diff
-       return ZZ
+       let {
+         card: bh,
+         to: Bh,
+         from: xh,
+         message: kh
+       } = hh;
+       const {
+         t: Oh
+       } = (0, Vh.D)();
+       return (0, Ch.jsxs)("div", {
+         className: "GiftCardPrintCard",
+         children: [(0, Ch.jsx)("div", {
+           className: "GiftCardPrintCardBrand",
+           children: "bloxd.io"
+         }), "" !== Bh && (0, Ch.jsx)("div", {
+           children: Oh("giftCard:printCardTo", {
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L79` → after: `L125-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L125-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L125-L187) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L79)

```diff
-       return ZZ === IZ.c ? null : (0, IZ.H)(ZZ)
+       var bh;
+       let {
+         cards: Bh
+       } = hh;
+       const {
+         t: xh
+       } = (0, Vh.D)(), [kh, Oh] = (0, oh.useState)(Bh[0].code), [vh, Zh] = (0, oh.useState)(""), [Rh, nh] = (0, oh.useState)(""), [Wh, Th] = (0, oh.useState)(""), Hh = null !== (bh = Bh.find((hh => hh.code === kh))) && void 0 !== bh ? bh : Bh[0];
+       (0, Jh.b)(Nh, !0);
+       const th = hh => `${xh("giftCard:codeGems",{gems:hh.gems.toLocaleString()})} \xb7 ${(0,Qh.c)(hh.code)}`,
+         Xh = {
+           card: Hh,
+           to: vh,
+           from: Rh,
+           message: Wh
+         };
+       return (0, Ch.jsxs)("div", {
+ ... (47 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L81-L85` → after: `L189-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L189-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L189-L197) · [Before (L81-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L81-L85)

```diff
-     const zZ = vZ("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
-       hZ = vZ("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$*T+$*($&TM%$b(#-$b … [truncated]
-       oZ = new Map,
-       nZ = new Map;
-     let JZ = -1;
+     var sh = Bh(39604),
+       qh = Bh(39602),
+       zh = Bh(1473),
+       ch = Bh(1391);
+     const Dh = {
+         redeemed: "giftCard:statusRedeemed",
+         voided: "giftCard:statusVoided"
+       },
+       jh = [3e3, 6e3, 12e3, 24e3];
```

#### 9. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L87-L90` → after: `L199-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L199-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L199-L205) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L87-L90)

```diff
-     function cZ(ZZ, fZ, QZ) {
-       JZ !== (0, gZ.h)() && (JZ = (0, gZ.h)(), oZ.clear(), nZ.clear());
-       let aZ = ZZ.get(fZ);
-       return void 0 === aZ && (aZ = QZ(), void 0 !== aZ && ZZ.set(fZ, aZ)), aZ
+     function eh(hh, bh) {
+       const Bh = bh.filter((bh => void 0 !== bh.intentId && hh.includes(bh.intentId))),
+         xh = new Set(Bh.map((hh => hh.intentId)));
+       return {
+         bought: Bh,
+         unlisted: hh.filter((hh => !xh.has(hh)))
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L108-L112` → after: `L209-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L209-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L209-L233) · [Before (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L108-L112)

```diff
-       const fZ = zZ(ZZ);
-       return null !== fZ ? fZ : cZ(oZ, ZZ, (() => {
-         const fZ = (0, gZ.g)(ZZ);
-         return void 0 === fZ ? void 0 : (0, IZ.K)(fZ)
-       }))
+       let {
+         card: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, Vh.D)(), xh = bh.gems.toLocaleString();
+       return (0, Ch.jsxs)("li", {
+         className: "GiftCardCode",
+         children: [(0, Ch.jsx)("span", {
+           className: "SmallTextBold",
+           children: Bh("giftCard:codeGems", {
+             gems: xh
+           })
+         }), "active" === bh.status ? (0, Ch.jsx)(Lh.e, {
+           text: (0, Qh.c)(bh.code)
+         }) : (0, Ch.jsx)("span", {
+ ... (9 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L116-L117` → after: `L237-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L237-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L237-L330) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L116-L117)

```diff
-       const fZ = hZ(ZZ);
-       return null !== fZ ? fZ : cZ(nZ, ZZ, (() => {
+       let {
+         intentIds: bh
+       } = hh;
+       const {
+         t: Bh
+       } = (0, Vh.D)(), [xh, kh] = (0, oh.useState)(null), [Oh, vh] = (0, oh.useState)(!1), [Zh, Rh] = (0, oh.useState)(!0), [nh, Wh] = (0, oh.useState)(0), [Th, Hh] = (0, oh.useState)(bh);
+       Th !== bh && (Hh(bh), Wh(0)), (0, oh.useEffect)((() => {
+         let hh, Bh = !1;
+         Rh(!0);
+         const xh = bh => {
+           Rh(!1);
+           const Bh = jh[nh];
+           bh || void 0 === Bh || (hh = setTimeout((() => {
+             Wh(nh + 1)
+           }), Bh))
+         };
+ ... (78 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L119-L120` → after: `L332-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L332-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L332-L342) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L119-L120)

```diff
-         return null !== (fZ = (0, IZ.J)(UZ(ZZ))) && void 0 !== fZ ? fZ : void 0
-       }))
+         await ch.userContextManager.getCurrentUserContext().catch((() => {}));
+         const {
+           offering: bh
+         } = await (0, uh.getBillingClient)().getOfferings(rh.h);
+         return {
+           packages: new Map((null !== (hh = null === bh || void 0 === bh ? void 0 : bh.packages) && void 0 !== hh ? hh : []).filter(Eh.f).map((hh => [hh.productId, hh]))),
+           waiverRequired: (0, qh.k)(null === bh || void 0 === bh ? void 0 : bh.hostDetails)
+         }
+       }().catch((hh => {
+         throw xb = null, hh
+       })), xb
```

#### 13. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L123-L124` → after: `L345-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L345-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L345-L356) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L123-L124)

```diff
-     function VZ(ZZ) {
-       return bZ(ZZ)
+     function kb(hh, bh, Bh, xh) {
+       var Vh;
+       return {
+         definition: hh,
+         tier: null !== (Vh = Bb.get(hh.sku)) && void 0 !== Vh ? Vh : 0,
+         bonusPercent: (0, Ah.c)({
+           usdPrice: hh.usdPrice,
+           amount: hh.gems
+         }, xh),
+         package: bh,
+         price: Bh
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L127-L128` → after: `L366-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L366-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L366-L368) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L127-L128)

```diff
-     function DZ(ZZ) {
-       return AZ(ZZ)
+     function Rb(hh, bh) {
+       const Bh = Zb[hh];
+       return (Math.floor(bh / Bh) + 1) * Bh
```

#### 15. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L132` → after: `L379-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L379-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L379-L385) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L132)

```diff
-       return WZ(ZZ)
+       return {
+         kind: "info",
+         key: "giftCard:paymentUnconfirmed",
+         values: {
+           reference: hh
+         }
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L135-L136` → after: `L388-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L388-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L388-L503) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L135-L136)

```diff
-     function OZ(ZZ) {
-       return SZ(ZZ)
+     function Kb() {
+       const hh = (0, Wb.c)(),
+         [bh, Bh] = (0, oh.useState)(null),
+         [xh, Vh] = (0, oh.useState)([]),
+         [kh, Oh] = (0, oh.useState)((() => fb)),
+         [vh] = (0, oh.useState)((() => new nb.d(uh.getBillingClient, uh.addPurchaseRecordOrTimerListener))),
+         Zh = (0, oh.useRef)(new Set),
+         Rh = (0, oh.useRef)(!1);
+ 
+       function nh(hh) {
+         Vh((bh => bh.includes(hh) ? bh : [...bh, hh]))
+       }(0, oh.useEffect)((() => {
+         Rh.current = !0;
+         const hh = vh.listen(),
+           bh = Zh.current;
+         return () => {
+ ... (100 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L140` → after: `L507-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L507-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L507-L511) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L140)

```diff
-       return LZ(ZZ)
+       const bh = Math.max(1, hh);
+       return {
+         "--gift-card-columns": bh,
+         "--gift-card-phone-columns": 4 === bh ? 2 : bh
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L143-L144` → after: `L514-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L514-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L514-L623) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L143-L144)

```diff
-     function TZ(ZZ) {
-       return eZ(ZZ)
+     function wb() {
+       const {
+         t: hh
+       } = (0, Vh.D)(), {
+         onSale: bh,
+         cards: Bh,
+         waiverRequired: xh
+       } = function() {
+         var hh, bh, Bh;
+         const xh = null !== (hh = (0, Mh.f)().hidden) && void 0 !== hh && hh,
+           [Vh, kh] = (0, oh.useState)(null),
+           [Oh, vh] = (0, oh.useState)(!0),
+           [Zh, Rh] = (0, oh.useState)(0);
+         (0, oh.useEffect)((() => {
+           let hh, bh = !1;
+           return Vb().then((hh => {
+ ... (94 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L147-L148` → after: `L629-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L629-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L629-L654) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L147-L148)

```diff
-     function RZ(ZZ) {
-       return MZ(ZZ)
+     function Yb() {
+       const {
+         t: hh
+       } = (0, Vh.D)(), [bh, Bh] = (0, oh.useState)(!1);
+       return (0, Ch.jsxs)(Ch.Fragment, {
+         children: [(0, Ch.jsx)(Cb.b, {
+           onClick: () => {
+             Bh(!0)
+           },
+           children: hh("giftCard:termsTitle")
+         }), bh && (0, Ch.jsx)(ih, {
+           close: () => {
+             Bh(!1)
+           },
+           children: (0, Ch.jsxs)("div", {
+             className: "GiftCardTerms",
+ ... (10 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L151-L152` → after: `L659-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L659-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L659-L743) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L151-L152)

```diff
-     function mZ(ZZ) {
-       return 0 !== dZ(ZZ)
+     function pb() {
+       const {
+         t: hh
+       } = (0, Vh.D)();
+       return (0, lb.p)() ? (0, Ch.jsxs)(vh.f, {
+         children: [(0, Ch.jsxs)("main", {
+           className: "GiftCardPageBody",
+           children: [(0, Ch.jsxs)("header", {
+             className: "GiftCardPageHeader",
+             children: [(0, Ch.jsx)("h1", {
+               className: "FullyFancyText",
+               children: hh("giftCard:heading")
+             }), (0, Ch.jsx)("p", {
+               className: "SmallTextBold",
+               children: hh("giftCard:subline")
+             })]
+ ... (69 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L155-L156` → after: `L746-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L746-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L746-L752) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L155-L156)

```diff
-     function lZ(ZZ) {
-       return EZ(ZZ)
+     function db() {
+       const {
+         t: hh
+       } = (0, Vh.D)();
+       return null === (0, kh.e)() ? null : (0, Ch.jsx)("li", {
+         children: hh("giftCard:what3")
+       })
```

#### 22. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L160` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L773) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L160)

```diff
-       return 0 !== XZ(ZZ)
+       return Zh.get(hh)
```

#### 23. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L164-L167` → after: `L786-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L786-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L786-L789) · [Before (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L164-L167)

```diff
-       const fZ = tZ(ZZ);
-       if (void 0 === fZ || fZ.startsWith(IZ.q)) return null === fZ || void 0 === fZ ? void 0 : fZ.slice(IZ.q.length);
-       const QZ = (0, gZ.g)(ZZ);
-       return void 0 === QZ ? void 0 : `${QZ}${IZ.t}${fZ}`
+       return new Date(hh).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
+       })
```

#### 24. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L171-L172` → after: `L793-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L793-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L793-L796) · [Before (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L171-L172)

```diff
-       var fZ;
-       return null !== (fZ = iZ(ZZ)) && void 0 !== fZ ? fZ : CZ
+       const bh = new Date(hh);
+       return bh.toDateString() === (new Date).toDateString() ? bh.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : Vh(hh)
```

#### 25. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L176-L182` → after: `L799-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L799-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L799-L819) · [Before (L176-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L176-L182)

```diff
-     function Zf() {
-       if (null === BZ) {
-         const ZZ = [],
-           fZ = new IZ.w(sZ);
-         let QZ = 0;
-         for (; !fZ.done;) QZ += (0, IZ.M)(fZ.next()), ZZ.push(QZ);
-         BZ = Object.freeze(ZZ)
+     function Oh(hh, bh) {
+       switch (bh.reason) {
+         case "notYetRedeemable":
+           return hh("giftCardRedeem:notYetRedeemable", {
+             time: Vh(bh.redeemableAt)
+           });
+         case "verifyHuman":
+           return hh("accountRecovery:verifyHuman");
+         case "tooFast":
+           return hh(xh.h);
+         case "rateLimited":
+         case "dailyLimit":
+           return hh(`giftCardRedeem:${bh.reason}`, {
+             time: kh(bh.retryAt)
+           });
+         case "invalid":
+ ... (5 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L189-L203` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L824) · [Before (L189-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L189-L203)

```diff
-       const fZ = Zf(),
-         QZ = function() {
-           if (null === ff) {
-             const ZZ = new Map,
-               fZ = new IZ.w(GZ);
-             let QZ = 0;
-             for (; !fZ.done;) QZ += (0, IZ.M)(fZ.next()), ZZ.set(QZ, ZZ.size);
-             ff = ZZ
-           }
-           return ff
-         }();
-       return ZZ.some((ZZ => QZ.has(fZ[ZZ]))) ? ZZ.sort(((ZZ, aZ) => {
-         var sZ, GZ;
-         return (null !== (sZ = QZ.get(fZ[ZZ])) && void 0 !== sZ ? sZ : 0) - (null !== (GZ = QZ.get(fZ[aZ])) && void 0 !== GZ ? GZ : 0)
-       })) : ZZ
+       return "invalid" === hh.reason || "notYetRedeemable" === hh.reason
```

#### 27. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L207-L212` → after: `L834-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L834-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L834-L843) · [Before (L207-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L207-L212)

```diff
-       return HZ(ZZ)
-     }
- 
-     function sf(ZZ, fZ) {
-       var QZ;
-       return 0 !== ((null !== (QZ = PZ(ZZ)) && void 0 !== QZ ? QZ : 0) & fZ)
+       let {
+         title: bh
+       } = hh;
+       return (0, xh.jsx)("h2", {
+         className: "StoreSectionDivider",
+         children: (0, xh.jsx)("span", {
+           className: "StoreSectionDividerTitle",
+           children: bh
+         })
+       })
```

#### 28. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L216` → after: `L857-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L857-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L857-L884) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L216)

```diff
-       return sf(ZZ, IZ.b.OnlyInSearch)
+       let {
+         text: bh,
+         shareLabel: Bh
+       } = hh;
+       const {
+         t: Zh
+       } = (0, Vh.D)(), [Rh, nh] = (0, kh.k)(), oh = void 0 !== Bh && (0, kh.d)();
+       return (0, vh.jsxs)("div", {
+         className: "CopyTextRow",
+         children: [(0, vh.jsx)("div", {
+           className: "CopyTextRowText",
+           children: bh
+         }), (0, vh.jsx)(Oh.c, {
+           className: "CopyTextRowButton",
+           onClick: () => {
+             oh ? (0, kh.g)(bh, {
+ ... (12 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L219-L220` → after: `L893-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L893-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L893-L900) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L219-L220)

```diff
-     function pf(ZZ) {
-       return sf(ZZ, IZ.b.OnlyInCategory)
+     function Vh(hh, bh) {
+       (0, xh.useLayoutEffect)((() => {
+         if (!bh) return;
+         const Bh = document.documentElement.classList;
+         return Bh.add(hh), () => {
+           Bh.remove(hh)
+         }
+       }), [hh, bh])
```

#### 30. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L224` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L916) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L224)

```diff
-       return sf(ZZ, IZ.b.DevOnly)
+       return "notRequired" !== (null === hh || void 0 === hh ? void 0 : hh.cancellationWaiver)
```

#### 31. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L226-L228` → after: `L918-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L918-L919) · [Before (L226-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L226-L228)

```diff
- 
-     function rf(ZZ) {
-       return !sf(ZZ, IZ.b.HiddenByDefault) && void 0
+     const vh = {
+       cancellationWaiver: "1"
```

#### 32. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L231-L234` → after: `L932-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L932-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L932-L937) · [Before (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L231-L234)

```diff
-     function Nf(ZZ, fZ, QZ, aZ) {
-       var sZ;
-       const GZ = null !== (sZ = PZ(ZZ)) && void 0 !== sZ ? sZ : 0;
-       return 0 !== (GZ & IZ.b.DisabledInPublicLobbies) && fZ || 0 !== (GZ & IZ.b.DisabledInProduction) && !0 || !QZ || !aZ && 0 !== (GZ & IZ.b.DevOnly)
+     function Oh(hh) {
+       const bh = hh.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (bh.length !== Vh) return null;
+       for (const Bh of bh)
+         if (!xh.includes(Bh)) return null;
+       return bh
```

#### 33. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L238-L252` → after: `L940-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L940-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L940-L943) · [Before (L238-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L238-L252)

```diff
-     function If() {
-       if (null === gf) {
-         const ZZ = yZ.split(IZ.t),
-           fZ = new Map,
-           QZ = new IZ.w(pZ);
-         let aZ = 0,
-           sZ = 0;
-         for (; !QZ.done;) {
-           aZ += (0, IZ.M)(QZ.next());
-           const GZ = QZ.next();
-           fZ.set(aZ, Object.freeze(ZZ.slice(sZ, sZ + GZ))), sZ += GZ
-         }
-         gf = fZ
-       }
-       return gf
+     function vh(hh) {
+       const bh = [];
+       for (let Bh = 0; Bh < hh.length; Bh += kh) bh.push(hh.slice(Bh, Bh + kh));
+       return bh.join("-")
```

#### 34. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L254` → after: `L945-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/289.js#L945-L946) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/289.js#L254)

```diff
-   }
+   },
+   43173: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/290.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/290.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b)

#### 1. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L4)

```diff
-   42100: (ZZ, fZ, QZ) => {
+   39651: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L6-L16` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L6-L8) · [Before (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L6-L16)

```diff
-       b: () => bZ,
-       c: () => AZ,
-       g: () => SZ
-     });
-     var aZ = QZ(42087),
-       sZ = QZ(6883),
-       GZ = QZ(42102),
-       pZ = QZ(6890);
-     const yZ = new(QZ(42108).d)(new URL(QZ.p + QZ.u(43), QZ.b), {
-       name: "figurePictureWorker",
-       type: "module"
+       d: () => kh,
+       h: () => Vh,
+       j: () => xh
```

#### 3. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L18-L20` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L10) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L18-L20)

```diff
-     var rZ = QZ(1149),
-       NZ = QZ(116);
-     const gZ = 3e4,
+     const xh = 64,
```

#### 4. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L22-L38` → after: `L12-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L12-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L12-L24) · [Before (L22-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L22-L38)

```diff
-     let CZ = null,
-       KZ = !1,
-       vZ = 0;
-     const uZ = new Map;
-     const qZ = !1;
- 
-     function zZ() {
-       return !KZ && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, NZ.isWebKit)()
-     }
- 
-     function hZ(ZZ) {
-       var fZ;
-       KZ || console.warn(`[loading-character] pictures are taken on the page, as their worker ${ZZ}`), KZ = !0, null === (fZ = CZ) || void 0 === fZ || fZ.then((ZZ => {
-         ZZ.terminate()
-       }), (() => {})), CZ = null;
-       for (const QZ of uZ.values()) QZ("failed");
- ... (1 more removed lines; see GitHub link above)
+     class kh {
+       constructor() {
+         this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
+       }
+       read(hh, bh) {
+         const Bh = hh - this.timedTotal >>> 0,
+           kh = bh - this.usTotal >>> 0,
+           Oh = this.primed;
+         return this.timedTotal = hh, this.usTotal = bh, this.primed = !0, !(!Oh || Bh > xh || kh > Bh * Vh) && (this.timed = Bh, this.us = kh, !0)
+       }
+       reset() {
+         this.primed = !1
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L42-L77` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L58) · [Before (L42-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L42-L77)

```diff
-       return CZ ??= (async () => {
-         const ZZ = await async function() {
-           return await yZ.ready(), yZ.start()
-         }(), fZ = new Promise(((fZ, QZ) => {
-           ZZ.onmessage = QZ => {
-             var aZ;
-             let {
-               data: sZ
-             } = QZ;
-             "started" !== sZ.type ? "failed" !== sZ.type ? (null === (aZ = uZ.get(sZ.id)) || void 0 === aZ || aZ(sZ.url), uZ.delete(sZ.id)) : hZ(`failed a picture (${sZ.message})`) : fZ(ZZ)
-           }, ZZ.onerror = ZZ => {
-             ZZ.preventDefault();
-             const fZ = ZZ.message || "its script did not load or run";
-             hZ(`stopped (${fZ})`), QZ(new Error(fZ))
-           }
-         }));
- ... (20 more removed lines; see GitHub link above)
+       return null !== Wh && !(0, kh.isMobile)()
```

#### 6. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L79-L188` → after: `L60-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L60-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L60-L90) · [Before (L79-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L79-L188)

```diff
- 
-     function bZ(ZZ) {
-       const fZ = Math.min(ZZ.width, Math.round(ZZ.height * sZ.h));
-       return {
-         canvas: ZZ,
-         x: Math.round((ZZ.width - fZ) / 2),
-         width: fZ,
-         y: 0,
-         height: ZZ.height
-       }
-     }
- 
-     function AZ(ZZ, fZ, QZ, sZ) {
-       let GZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : aZ.d;
-       return new Promise((aZ => {
-         let yZ = !1;
- ... (94 more removed lines; see GitHub link above)
+     var Hh = Bh(6506),
+       th = Bh(6521),
+       fh = Bh(34);
+     class Xh {
+       constructor() {
+         this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
+       }
+       add(hh, bh, Bh) {
+         this.windows += bh, this.fpsSum += hh * bh, this.minFps = Math.min(this.minFps, hh), this.masked ||= Bh.masked, Bh.masked || (this.clean += bh, this.cleanFpsSum += hh * bh, this.cleanMinFps = Math.min(this.cleanMinFps, hh)), this.held += Bh.held, this.mainMs += Bh.mainMs, … [truncated]
+       }
+       fps() {
+         return this.clean > 0 ? this.cleanFpsSum / this.clean : this.fpsSum / this.windows
+       }
+       slowestFps() {
+         return this.clean > 0 ? this.cleanMinFps : this.minFps
+       }
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L190-L200` → after: `L92-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L92-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L92-L117) · [Before (L190-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L190-L200)

```diff
- 
-     function WZ(ZZ) {
-       let {
-         width: fZ,
-         height: QZ
-       } = ZZ;
-       if (fZ <= 0 || QZ <= 0) return null;
-       const aZ = Math.min(1, nZ / QZ);
-       return {
-         width: Math.max(1, Math.round(fZ * aZ)),
-         height: Math.max(1, Math.round(QZ * aZ))
+     const {
+       windows: Kh,
+       target: mh,
+       stepDown: wh,
+       stepUp: lh,
+       noGain: Ch,
+       probe: ih,
+       gpuBoundStep: Yh
+     } = Rh.c, Qh = 1e3 / 60 * 1.08, Lh = 1e3 / 55, ph = 1e3 / 45, dh = 1e3 / 30 * .92, Ih = 1e3 / 30 * 1.08;
+     class Jh {
+       constructor() {
+         this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
+       }
+       frame(hh, bh) {
+         const Bh = hh - this.lastMs;
+         this.lastMs = hh;
+ ... (10 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L204-L206` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L121) · [Before (L204-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L204-L206)

```diff
-     function SZ(ZZ) {
-       const fZ = WZ(ZZ);
-       if (null === fZ) return null;
+     function Sh(hh, bh, Bh) {
```

#### 9. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L208-L244` → after: `L123-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L123-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L123-L128) · [Before (L208-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L208-L244)

```diff
-         canvas: QZ,
-         x: aZ,
-         width: sZ,
-         y: pZ,
-         height: yZ
-       } = ZZ, rZ = document.createElement("canvas");
-       rZ.width = fZ.width, rZ.height = fZ.height;
-       const NZ = rZ.getContext("2d", {
-         willReadFrequently: !0
-       });
-       return NZ ? (NZ.drawImage(QZ, aZ, pZ, sZ, yZ, 0, 0, rZ.width, rZ.height), (0, GZ.d)(NZ.getImageData(0, 0, rZ.width, rZ.height).data) ? rZ.toDataURL("image/webp", .85) : null) : null
-     }
-   },
-   42102: (ZZ, fZ, QZ) => {
-     function aZ(ZZ) {
-       for (let fZ = 3; fZ < ZZ.length; fZ += 4)
- ... (21 more removed lines; see GitHub link above)
+         fast: xh,
+         masked: Vh,
+         longFrame: kh,
+         paced: Oh
+       } = hh;
+       return !kh && (xh && !Oh || bh) ? Vh && !Bh ? "hold" : "rise" : Vh ? hh.dropping ? "break" : "hold" : (kh ? xh || bh : xh && !Bh) ? "hold" : "break"
```

#### 10. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L248-L250` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L140) · [Before (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L248-L250)

```diff
-       ZZ instanceof Promise ? ZZ.then(fZ).catch((ZZ => {
-         console.error("Couldn't open the preview", ZZ)
-       })) : fZ(ZZ)
+       return bh > 0 ? Math.round(hh / bh * 1e3) / 1e3 : 0
```

#### 11. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L253-L256` → after: `L143-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L143-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L143-L161) · [Before (L253-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L253-L256)

```diff
-       constructor(ZZ) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, pZ(ZZ, (ZZ => {
-           this.closed ? ZZ.close() : (this.opened = ZZ, null !== this.size && ZZ.resize(this.size.width, this.size.height), null !== this.view && ZZ.show(this.view))
-         }))
+       constructor(hh, bh) {
+         let {
+           lowest: Bh,
+           startStep: xh = 0,
+           noGain: Vh = null,
+           storesNoGain: kh = !0,
+           upWait: Oh = null,
+           probeShare: vh = 0,
+           fpsCap: Zh = null,
+           gpuBoundRung: Rh = null,
+           gpuBoundOnly: nh = !1,
+           causeStep: oh = null,
+           refresh: Wh = new Jh
+         } = bh;
+         this.hooks = hh, this.step = void 0, this.lowest = void 0, this.held = !1, this.phase = {
+           kind: "watch"
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L258-L260` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L163-L164) · [Before (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L258-L260)

```diff
-       show(ZZ) {
-         var fZ;
-         this.view = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.show(ZZ)
+       currentStep() {
+         return this.step
```

#### 13. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L262-L267` → after: `L166-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L166-L167) · [Before (L262-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L262-L267)

```diff
-       resize(ZZ, fZ) {
-         var QZ;
-         this.size = {
-           width: ZZ,
-           height: fZ
-         }, null === (QZ = this.opened) || void 0 === QZ || QZ.resize(ZZ, fZ)
+       hold() {
+         this.held = !0
```

#### 14. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L269-L271` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L169-L170) · [Before (L269-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L269-L271)

```diff
-       close() {
-         var ZZ;
-         this.closed = !0, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.close(), this.opened = null
+       lastTarget() {
+         return this.lastTargetFps
```

#### 15. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L273-L283` → after: `L172-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L172-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L172-L176) · [Before (L273-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L273-L283)

```diff
-     }
-     class rZ {
-       constructor(ZZ) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ZZ).then((ZZ => ZZ.ready)), pZ(ZZ, (ZZ => {
-           if (this.closed) ZZ.close();
-           else {
-             this.opened = ZZ, null !== this.size && ZZ.resize(...this.size);
-             for (const [fZ, QZ] of this.cosmetics) ZZ.setCosmetic(fZ, QZ);
-             null !== this.armour && ZZ.setArmour(this.armour), this.still && ZZ.setStill(!0), this.sceneShown && ZZ.showScene(!0), this.parked && ZZ.setParked(!0)
-           }
-         }))
+       wantsCause() {
+         return this.causeStep >= 0 || this.gpuBoundRung >= 0
+       }
+       gpuFrames(hh, bh) {
+         this.windowGpuTimed += hh, this.windowGpuUs += bh
```

#### 16. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L285-L286` → after: `L178-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L178-L180) · [Before (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L285-L286)

```diff
-       get dev() {
-         return this.opened.dev
+       mainWork(hh) {
+         let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         this.wantsCause() && (bh ? this.ownMainMs += hh : this.pendingMainMs += hh)
```

#### 17. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L288` → after: `L182-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L182-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L182-L259) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L288)

```diff
-       isReady() {
+       frame(hh, bh, Bh) {
+         let xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this.windowMainMs += this.pendingMainMs, this.slowMainMs += this.pendingMainMs, this.pendingMainMs = this.ownMainMs, this.ownMainMs = 0, this.refresh.frame(hh, Bh && !xh), !Bh) return void this.leave(hh);
+         const Vh = hh - this.lastFrameMs,
+           kh = this.resizeStall(hh);
+         if (Vh > 2e3 && !kh && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = hh, this.quietUntilMs = Math.max(this.quietUntilMs, hh + gh), this.graceUntilMs = hh + gh, this.windowStartMs = -1, void(this.slowStartMs = -1);
+         Vh > 500 && (this.hitch(hh), kh && (this.slowStartMs = -1)), this.lastFrameMs = hh, hh >= this.quietUntilMs && this.countWindow(hh, bh, xh) || bh && hh >= this.graceUntilMs && this.countSlow(hh, xh)
+       }
+       countWindow(hh, bh, Bh) {
+         if (this.windowStartMs < 0) return !!bh && (this.windowStartMs = hh, this.lastDrawnMs = hh, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = Bh, this.windowGpuTimed = 0, this.windowGpuUs = 0, this.windowMainMs = 0, !1);
+         if (this.windowMasked ||= Bh, !bh) return this.windowHeld++, !1;
+         this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, hh - this.lastDrawnMs), this.lastDrawnMs = hh;
+         const xh = hh - this.windowStartMs;
+         if (xh < ah) return !1;
+         const Vh = this.windowIntervals,
+           kh = 1e3 * Vh / xh,
+ ... (62 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L290` → after: `L261-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L261-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L261-L265) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L290)

```diff
-         return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.isReady()) && void 0 !== ZZ && ZZ
+         this.windowStartMs = -1, this.slowStartMs = -1, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset(), this.rungSlow.reset();
+         const xh = this.phase;
+         "watch" !== xh.kind && (this.phase = {
+           kind: "watch"
+         }, "recheck" === xh.kind && (this.recheckUntilMs = Math.max(this.recheckUntilMs, hh + zh)), "down" !== xh.kind && "confirm" !== xh.kind || this.unjudgedDown(xh.from, hh), this.setStep(xh.from, 0, hh, "left"), "up" === xh.kind && (this.climbed = xh.fromClimbed)), null ===  … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L292-L294` → after: `L267-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L267-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L267-L271) · [Before (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L292-L294)

```diff
-       setCosmetic(ZZ, fZ) {
-         var QZ;
-         this.cosmetics.set(ZZ, fZ), null === (QZ = this.opened) || void 0 === QZ || QZ.setCosmetic(ZZ, fZ)
+       unjudgedDown(hh, bh) {
+         this.downUntilMs[hh] = bh + zh, this.noGainFps[hh] = 0, 0 === hh && null !== this.noGain && (this.noGain = {
+           ...this.noGain,
+           untilMs: Math.min(this.noGain.untilMs, bh + zh)
+         })
```

#### 20. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L296-L298` → after: `L273-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L273-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L273-L288) · [Before (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L296-L298)

```diff
-       setNametag(ZZ) {
-         var fZ;
-         null === (fZ = this.opened) || void 0 === fZ || fZ.setNametag(ZZ)
+       decide(hh, bh, Bh, xh) {
+         var Vh, kh, Oh, vh;
+         const {
+           dropping: Zh,
+           masked: Rh
+         } = Bh;
+         128 === this.windows.length && this.windows.shift();
+         const nh = {
+           atMs: xh,
+           step: this.step,
+           fps: Math.round(10 * hh) / 10,
+           windows: bh,
+           masked: Rh,
+           dropping: Zh
+         };
+         this.windows.push(nh), null === (Vh = (kh = this.hooks).window) || void 0 === Vh || Vh.call(kh, nh), this.decideFrom(hh, bh, Bh, xh), null === (Oh = (vh = this.hooks).decided) || void 0 === Oh || Oh.call(vh)
```

#### 21. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L300-L302` → after: `L290-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L290-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L290-L354) · [Before (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L300-L302)

```diff
-       playEmote(ZZ) {
-         var fZ;
-         null === (fZ = this.opened) || void 0 === fZ || fZ.playEmote(ZZ)
+       decideFrom(hh, bh, Bh, xh) {
+         const {
+           dropping: Vh,
+           masked: kh
+         } = Bh, Oh = this.phase;
+         switch (Oh.kind) {
+           case "watch": {
+             if (this.held) return;
+             kh || 1 !== bh || (this.baseFps[this.baseNext] = hh, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
+             const Oh = !Vh && this.keptAfterDip(this.step) && hh >= this.keptFps[this.step] * lh.recoverGain;
+             return void this.watch(hh, bh, Sh(Bh, Oh, !1), Bh, xh)
+           }
+           case "down": {
+             const Vh = Oh.judged;
+             if (Vh.add(hh, bh, Bh), Vh.windows < wh.judgeWindows) return;
+             const kh = Vh.fps(),
+ ... (49 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L304-L306` → after: `L356-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L356-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L356-L393) · [Before (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L304-L306)

```diff
-       setArmour(ZZ) {
-         var fZ;
-         this.armour = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setArmour(ZZ)
+       watch(hh, bh, Bh, xh, Vh) {
+         const {
+           dropping: kh,
+           masked: Oh
+         } = xh, vh = this.climbed;
+         if (null !== vh && !kh && !Oh && ++vh.heldWindows >= lh.heldWindows && (this.climbed = null, this.record(Vh, hh, "held"), this.hooks.held(this.step)), kh ? this.dropRun.add(hh, bh, xh) : this.dropRun.reset(), "hold" !== Bh && (this.cleanRun = "rise" === Bh ? this.cleanRun … [truncated]
+         const Zh = null !== this.climbed ? lh : wh,
+           Rh = this.dropRun;
+         if (Rh.windows >= (Rh.masked ? Zh.maskedWindows : Zh.dropWindows)) {
+           const bh = Rh.fps(),
+             Bh = Rh.clean >= wh.dropWindows && bh < this.noGainFps[this.step] * Ch.heavierShare,
+             xh = Rh.cause(bh);
+           this.dropRun.reset();
+           const kh = this.climbed;
+           if (this.step !== this.causeStep || null !== kh || this.slowReported || (this.slowReported = !0, this.hooks.slow(xh)), null !== kh) this.failUp(this.step, kh.from, hh, Vh), this.climbed = kh.below;
+           else if (this.step < this.lowest && (Bh || this.waitOver(Vh))) {
+ ... (22 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L308-L310` → after: `L395-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L395-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L395-L400) · [Before (L308-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L308-L310)

```diff
-       showScene(ZZ) {
-         var fZ;
-         this.sceneShown = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.showScene(ZZ)
+       rungBlock(hh) {
+         let {
+           mainShare: bh,
+           gpuBusy: Bh
+         } = hh;
+         return null !== bh && bh >= Yh.cpuBoundShare ? "cpu_bound" : this.gpuBoundOnly ? null === Bh ? "gpu_unread" : Bh < Yh.gpuBusyShare ? "gpu_light" : null : null
```

#### 24. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L312-L314` → after: `L402-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L402-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L402-L416) · [Before (L312-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L312-L314)

```diff
-       setParked(ZZ) {
-         var fZ;
-         this.parked = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setParked(ZZ)
+       tryUp(hh, bh, Bh) {
+         const xh = this.probeShare > 0 ? this.baseMedian() : 0;
+         this.phase = {
+           kind: "up",
+           from: this.step,
+           judged: 0,
+           fpsSum: 0,
+           holds: 0,
+           maskedHolds: 0,
+           fromClimbed: this.climbed,
+           baseFps: xh,
+           probe: "probe" === Bh,
+           cleanJudged: 0,
+           cleanFpsSum: 0
+         }, this.setStep(this.step - 1, hh, bh, Bh)
```

#### 25. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L316-L318` → after: `L418-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L418-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L418-L439) · [Before (L316-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L316-L318)

```diff
-       setStill(ZZ) {
-         var fZ;
-         this.still = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.setStill(ZZ)
+       judgeRung(hh, bh, Bh, xh) {
+         const Vh = {
+           gain: Dh(bh, hh.fromFps),
+           afterGain: null,
+           ...hh.cause
+         };
+         if (!this.gpuBoundBarMet(bh, hh.fromFps)) return void this.noGainFrom(hh, this.rungNoGainFps(bh, hh.fromFps), xh, Vh);
+         const {
+           from: kh,
+           fromFps: Oh,
+           early: vh
+         } = hh;
+         this.watchAt(this.step), this.phase = {
+           kind: "confirm",
+           from: kh,
+           fromFps: Oh,
+ ... (6 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L320-L322` → after: `L441-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L441-L442) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L320-L322)

```diff
-       setOrbit(ZZ) {
-         var fZ;
-         null === (fZ = this.opened) || void 0 === fZ || fZ.setOrbit(ZZ)
+       rungNoGainFps(hh, bh) {
+         return Math.min(hh, bh * wh.keepGain)
```

#### 27. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L324-L326` → after: `L444-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L444-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L444-L445) · [Before (L324-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L324-L326)

```diff
-       resetCamera() {
-         var ZZ;
-         null === (ZZ = this.opened) || void 0 === ZZ || ZZ.resetCamera()
+       judgingRungTrial(hh, bh, Bh, xh, Vh, kh) {
+         return Bh === qh ? (this.spoilRungTrial(hh, bh, kh), !1) : (hh.judged.add(bh, Bh, xh), !(hh.judged.windows < Vh) && (0 !== hh.judged.clean || (this.spoilRungTrial(hh, bh, kh), !1)))
```

#### 28. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L328-L330` → after: `L447-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L447-L448) · [Before (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L328-L330)

```diff
-       setZoom(ZZ) {
-         var fZ;
-         null === (fZ = this.opened) || void 0 === fZ || fZ.setZoom(ZZ)
+       spoilRungTrial(hh, bh, Bh) {
+         "confirm" === hh.kind ? this.unjudgedDown(hh.from, Bh) : this.recheckUntilMs = Math.max(this.recheckUntilMs, Bh + zh), this.watchAt(hh.from), this.setStep(hh.from, bh, Bh, "spoiled")
```

#### 29. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L332-L334` → after: `L450-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L450-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L450-L456) · [Before (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L332-L334)

```diff
-       async untilDrawn(ZZ) {
-         var fZ;
-         await this.ready, await (null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.untilDrawn(ZZ))
+       gpuBoundBarMet(hh, bh) {
+         const {
+           keepGain: Bh,
+           cleanShare: xh,
+           cleanKeepGain: Vh
+         } = Yh;
+         return hh >= bh * Bh || hh >= this.lastTargetFps * xh && hh >= bh * Vh
```

#### 30. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L336-L338` → after: `L458-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L458-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L458-L490) · [Before (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L336-L338)

```diff
-       async untilShown() {
-         var ZZ, fZ;
-         await this.ready, await (null === (ZZ = this.opened) || void 0 === ZZ || null === (fZ = ZZ.untilShown) || void 0 === fZ ? void 0 : fZ.call(ZZ))
+       recheckWhenSlow(hh, bh, Bh, xh) {
+         const Vh = this.rungSlow;
+         if (!Bh.dropping) return Vh.reset(), !1;
+         if (Vh.add(hh, bh, Bh), Vh.windows < Yh.releaseDropWindows || xh < this.recheckUntilMs) return !1;
+         const kh = Vh.fps(),
+           Oh = this.step;
+         return this.watchAt(Oh), this.phase = {
+           kind: "recheck",
+           from: Oh,
+           rungFps: kh,
+           cause: Vh.cause(kh),
+           judged: new Xh
+         }, this.setStep(Oh - 1, kh, xh, "recheck"), !0
+       }
+       probeBarMet(hh, bh) {
+         return 0 === this.probeShare || 0 === bh || hh >= Math.min(bh, this.lastTargetFps) * this.probeShare
+ ... (17 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L340` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L492) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L340)

```diff
-       lastShown() {
+       noGainFrom(hh, bh, Bh, xh) {
```

#### 32. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L342` → after: `L494-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L494-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L494-L507) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L342)

```diff
-         return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.lastShown()) && void 0 !== ZZ ? ZZ : null
+         let {
+           from: Oh,
+           fromFps: vh,
+           early: Zh
+         } = hh, Rh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "no_gain";
+         const nh = 0 === Oh && this.storesNoGain,
+           oh = nh ? null !== (Vh = null === (kh = this.noGain) || void 0 === kh ? void 0 : kh.backoffMs) && void 0 !== Vh ? Vh : 0 : this.downBackoffMs[Oh],
+           Wh = 0 === oh ? zh : Zh ? oh : Math.min(2 * oh, ch),
+           Th = Math.max(vh, bh);
+         this.downBackoffMs[Oh] = Wh, this.downUntilMs[Oh] = Bh + Wh, this.noGainFps[Oh] = Th, nh && (this.noGain = {
+           untilMs: Bh + Wh,
+           backoffMs: Wh,
+           fps: Th
+         }, this.hooks.noGain(this.noGain)), this.watchAt(Oh), this.setStep(Oh, bh, Bh, Rh, xh)
```

#### 33. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L344-L348` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L509-L510) · [Before (L344-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L344-L348)

```diff
-       drawWaitState() {
-         var ZZ, fZ, QZ;
-         return null === this.opened ? {
-           opened: "false"
-         } : null !== (ZZ = null === (fZ = (QZ = this.opened).drawWaitState) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : {}
+       spoilTrial(hh, bh, Bh) {
+         hh.probe && (this.probeUntilMs[this.step] = Bh + lh.failWaitsMs[0]), this.watchAt(hh.from), this.setStep(hh.from, bh, Bh, "spoiled")
```

#### 34. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L350-L352` → after: `L512-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L512-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L512-L515) · [Before (L350-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L350-L352)

```diff
-       cantDraw() {
-         var ZZ, fZ, QZ;
-         return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ || null === (QZ = fZ.cantDraw) || void 0 === QZ ? void 0 : QZ.call(fZ)) && void 0 !== ZZ && ZZ
+       failTrialOf(hh, bh, Bh) {
+         if (!hh.probe) return void this.failUp(this.step, hh.from, bh, Bh);
+         const xh = lh.failWaitsMs;
+         this.climbing = !1, this.lenientUpFps[this.step] = 0, this.probeUntilMs[this.step] = Bh + xh[Math.min(++this.probeFailures[this.step], xh.length) - 1], this.watchAt(hh.from), this.setStep(hh.from, bh, Bh, "up_failed")
```

#### 35. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L354-L356` → after: `L517-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L517-L518) · [Before (L354-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L354-L356)

```diff
-       resize() {
-         for (var ZZ, fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
-         this.size = QZ, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.resize(...QZ)
+       failUp(hh, bh, Bh, xh) {
+         this.failTrial(hh, xh), this.watchAt(bh), this.setStep(bh, Bh, xh, "up_failed")
```

#### 36. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L358-L360` → after: `L520-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L520-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L520-L543) · [Before (L358-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L358-L360)

```diff
-       close() {
-         var ZZ;
-         this.closed = !0, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.close(), this.opened = null
+       failTrial(hh, bh) {
+         this.climbing = !1, this.lenientUpFps[hh] = 0;
+         const Bh = lh.failWaitsMs;
+         this.upUntilMs[hh] = bh + Bh[Math.min(++this.upFailures[hh], Bh.length) - 1], this.hooks.upFailed(hh)
+       }
+       watchAt(hh) {
+         this.phase = {
+           kind: "watch"
+         }, this.climbed = hh === this.step ? this.climbed : null, this.cleanRun = 0, this.probeQuiet = 0, this.dropRun.reset()
+       }
+       setStep(hh, bh, Bh, xh, Vh) {
+         const kh = hh !== this.step;
+         kh && (this.climbed = null, this.baseCount = 0, this.baseNext = 0, this.rungSlow.reset()), this.step = hh, this.record(Bh, bh, xh, Vh), kh ? (this.slowStartMs = -1, this.resized(Bh), this.hooks.changed(hh, this.log[this.log.length - 1])) : void 0 !== Vh && this.hooks.judg … [truncated]
+       }
+       record(hh, bh, Bh, xh) {
+         64 === this.log.length && this.log.shift();
+ ... (8 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L365` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L589) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L365)

```diff
-         this.host = null, this.makeDefault = null
+         this.sent = new Set, this.governorSent = 0
```

#### 38. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L367-L368` → after: `L591-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L591-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L591-L593) · [Before (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L367-L368)

```diff
-       setHost(ZZ) {
-         this.host = ZZ
+       take(hh) {
+         const bh = !Ph.includes(hh) && !rh.includes(hh);
+         return !(this.sent.has(hh) || bh && this.governorSent >= 3) && (this.sent.add(hh), bh && this.governorSent++, !0)
```

#### 39. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L370-L371` → after: `L595-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L595-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L595-L601) · [Before (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L370-L371)

```diff
-       setDefaultHost(ZZ) {
-         this.makeDefault = ZZ
+     };
+     var bb = Bh(39660);
+     const Bb = 0,
+       xb = 1;
+     class Vb {
+       constructor(hh, bh, Bh, xh) {
+         this.ZW = hh, this.target = bh, this.now = Bh, this.hooks = xh, this.held = !1, this.settled = !1, this.clean = 0, this.all = 0, this.run = 0, this.runClean = 0, this.trial = null, this.bad = 0
```

#### 40. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L373-L374` → after: `L603-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L603-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L603-L606) · [Before (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L373-L374)

```diff
-       hostNow() {
-         return this.current()
+       start(hh, bh) {
+         var Bh, xh;
+         const Vh = null !== (Bh = null === (xh = this.ZW) || void 0 === xh ? void 0 : xh.sharpness) && void 0 !== Bh ? Bh : "coarse_once";
+         !hh && bh && this.hooks.mark("coarse_once" === Vh ? "steady_open_unpicked" : "coarse" === Vh ? "steady_open_coarse" : "steady_open_sharp"), (hh || "coarse_once" !== Vh) && this.hold(!0)
```

#### 41. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L376-L381` → after: `L608-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L608-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L608-L615) · [Before (L376-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L376-L381)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
+       window(hh) {
+         let {
+           windows: bh,
+           masked: Bh,
+           dropping: xh
+         } = hh;
+         const Vh = Bh ? 0 : bh;
+         this.held ? this.watchPick(Vh, xh) : (this.all += bh, this.clean += Vh, null === this.trial ? (this.run = xh ? this.run + bh : 0, this.runClean = xh ? this.runClean + Vh : 0) : this.trial.clean += Vh)
```

#### 42. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L383-L384` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L617-L618) · [Before (L383-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L383-L384)

```diff
-       openMob(ZZ) {
-         return new yZ(this.current().openMob(ZZ))
+       settle() {
+         this.held || null !== this.trial || (this.clean >= 40 && 0 === this.run ? this.pickSharp(!1) : this.all >= 120 && this.unread())
```

#### 43. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L386-L387` → after: `L620-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L620-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L620-L627) · [Before (L386-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L386-L387)

```diff
-       openPet(ZZ) {
-         return new yZ(this.current().openPet(ZZ))
+       changed(hh) {
+         if (this.held) return;
+         if ("down" === hh) return void(this.trial = {
+           clean: 0,
+           runRead: this.runClean >= 2
+         });
+         const bh = this.trialRead();
+         this.trial = null, "no_gain" === hh && bh ? this.pickSharp(!0) : this.unread()
```

#### 44. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L389-L390` → after: `L629-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L629-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L629-L635) · [Before (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L389-L390)

```diff
-       openMobLineup(ZZ) {
-         return new yZ(this.current().openMobLineup(ZZ))
+       keptCoarse() {
+         var hh;
+         if (this.held) return;
+         const bh = this.trialRead();
+         if (this.trial = null, !bh) return void this.unread();
+         const Bh = "coarse_once" === (null === (hh = this.ZW) || void 0 === hh ? void 0 : hh.sharpness);
+         this.store(Bh ? "coarse" : "coarse_once"), this.hooks.mark(Bh ? "steady_picked_coarse" : "steady_coarse_once"), this.hold(Bh)
```

#### 45. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L392-L393` → after: `L637-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L637-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L637-L638) · [Before (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L392-L393)

```diff
-       client() {
-         return this.current().client
+       stopped() {
+         this.run = 0, this.runClean = 0
```

#### 46. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L395-L396` → after: `L640-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L640-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L640-L671) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L395-L396)

```diff
-       openCharacter(ZZ, fZ) {
-         return new rZ(this.current().openCharacter(ZZ, fZ))
+       disturbed() {
+         this.stopped(), this.clean = 0, this.all = 0, this.bad = 0
+       }
+       reopens() {
+         return !this.settled
+       }
+       trialRead() {
+         return null !== this.trial && this.trial.runRead && this.trial.clean >= 2
+       }
+       pickSharp(hh) {
+         this.store(hh ? "sharp_no_gain" : "sharp"), this.hooks.mark(hh ? "steady_picked_sharp_no_gain" : "steady_picked_sharp"), this.hold(!0)
+       }
+       unread() {
+         this.hooks.mark("steady_unread"), this.hold(!1)
+       }
+       hold(hh) {
+ ... (16 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L399-L406` → after: `L674-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L674-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L674-L680) · [Before (L399-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L399-L406)

```diff
-   },
-   39895: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => aZ.d,
-       g: () => GZ,
-       j: () => aZ.h
-     });
-     var aZ = QZ(39902);
+     var kb = Bh(6785),
+       Ob = Bh(3166),
+       vb = Bh(6600),
+       Zb = Bh(7420),
+       Rb = Bh(7427);
+     const nb = Rh.c.windows.windowMs,
+       ob = Rh.c.target.maxFps * Rh.c.target.dropShare;
```

#### 48. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L409-L416` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L683) · [Before (L409-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L409-L416)

```diff
-         this.client = "wasm"
-       }
-       open(ZZ) {
-         return QZ.e(232).then((() => QZ(13584))).then((ZZ => ZZ.loadWasmPreviews())).then((() => {
-           const fZ = aZ.h.hostNow();
-           if (fZ === this) throw new Error("the wasm client's previews set no host");
-           return ZZ(fZ)
-         }))
+         this.startMs = -1, this.lastMs = -1, this.drawn = 0, this.lowMs = 0
```

#### 49. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L418-L419` → after: `L685-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L685-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L685-L691) · [Before (L418-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L418-L419)

```diff
-       openMob(ZZ) {
-         return this.open((fZ => fZ.openMob(ZZ)))
+       frame(hh, bh, Bh) {
+         const xh = hh - this.lastMs;
+         if (this.lastMs = hh, this.startMs < 0 || xh > 15e3) return this.startMs = bh ? hh : -1, this.drawn = 0, void(this.lowMs = 0);
+         if (Bh && (this.lowMs += xh), !bh) return;
+         this.drawn++;
+         const Vh = hh - this.startMs;
+         Vh < nb || ((0, Rb.e)(Vh, 1e3 * this.drawn / Vh < ob, this.lowMs), this.startMs = hh, this.drawn = 0, this.lowMs = 0)
```

#### 50. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L421-L422` → after: `L693-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L693-L694) · [Before (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L421-L422)

```diff
-       openPet(ZZ) {
-         return this.open((fZ => fZ.openPet(ZZ)))
+       stop() {
+         this.startMs = -1
```

#### 51. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L424-L428` → after: `L696-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L696-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L696-L725) · [Before (L424-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L424-L428)

```diff
-       openMobLineup(ZZ) {
-         return this.open((fZ => fZ.openMobLineup(ZZ)))
-       }
-       openCharacter(ZZ, fZ) {
-         return this.open((QZ => QZ.openCharacter(ZZ, fZ)))
+     }
+     var Tb = Bh(1594),
+       Hb = Bh(886);
+     const tb = "autoGraphics",
+       fb = "autoGraphicsProbe",
+       Xb = 6048e5,
+       Kb = "startScale";
+ 
+     function mb() {
+       return (0, Zh.H)(Vh.d.get("clientEscMenuOptions").pixelScale) * (0, Zh.D)()
+     }
+ 
+     function wb() {
+       return (0, nh.d)() || (0, th.j)()
+     }
+ 
+ ... (14 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L433` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L739) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L433)

```diff
-       return aZ.h.openMobLineup(ZZ)
+       return null === (0, oh.g)() || ib() ? null : (0, oh.e)((0, Zh.u)(hh), hh)
```

#### 53. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L435-L467` → after: `L741-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L741-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L741-L748) · [Before (L435-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L435-L467)

```diff
-     aZ.h.setDefaultHost((() => new sZ))
-   },
-   42087: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       A: () => LZ,
-       B: () => cZ,
-       F: () => AZ,
-       d: () => dZ,
-       h: () => oZ,
-       i: () => XZ,
-       j: () => WZ,
-       m: () => JZ,
-       q: () => bZ,
-       r: () => nZ,
-       u: () => EZ,
-       y: () => SZ
- ... (17 more removed lines; see GitHub link above)
+     let Lb = null,
+       pb = -1;
+     const db = new Set;
+ 
+     function Ib(hh, bh) {
+       db.has(hh) || (db.add(hh), (0, Tb.t)(bh))
+     }
+     let Jb = null;
```

#### 54. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L470-L473` → after: `L751-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L751-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L751-L762) · [Before (L470-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L470-L473)

```diff
-       0 === NZ && (IZ = !1, CZ = !1, KZ = null, vZ = !1), NZ++;
-       let ZZ = !1;
-       return () => {
-         ZZ || (ZZ = !0, NZ--)
+       if (null === Jb) {
+         const hh = new URLSearchParams(window.location.search).get("stepProbe"),
+           {
+             keepShare: bh,
+             weakKeepShare: Bh
+           } = Rh.c.probe;
+         if (null === hh) Jb = 0;
+         else {
+           const xh = Number(hh),
+             Vh = 1 === xh ? (0, Ob.d)() ? Bh : bh : xh > .5 && xh < 1 ? xh : 0;
+           0 !== xh && 0 === Vh && console.warn(`?stepProbe=${hh} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Jb = Vh
+         }
```

#### 55. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L478-L488` → after: `L768-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L768-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L768-L780) · [Before (L478-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L478-L488)

```diff
-       var ZZ;
-       let fZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sZ,
-         QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-       NZ + gZ.length === 0 && (IZ = !1);
-       const aZ = {
-         fps: fZ,
-         costAware: null !== (ZZ = QZ.costAware) && void 0 !== ZZ && ZZ
-       };
-       return aZ.costAware && !gZ.some(eZ) && (zZ = []), gZ.push(aZ), () => {
-         const ZZ = gZ.indexOf(aZ);
-         ZZ >= 0 && gZ.splice(ZZ, 1)
+       return Sb() > 0 ? fb : tb
+     }
+ 
+     function Nb() {
+       const hh = fh.e.getItem(ab());
+       return "object" !== typeof hh || null === hh || "string" !== typeof hh.gpu ? null : hh
+     }
+ 
+     function gb(hh) {
+       return {
+         untilEpochMs: Date.now() + (hh.untilMs - performance.now()),
+         backoffMs: hh.backoffMs,
+         fps: hh.fps
```

#### 56. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L493` → after: `L785-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L785-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L785-L789) · [Before (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L493)

```diff
-       ZZ && !CZ && (CZ = !0, KZ = performance.now())
+       return void 0 === hh || "number" !== typeof hh.fps ? null : {
+         untilMs: performance.now() + (hh.untilEpochMs - Date.now()),
+         backoffMs: hh.backoffMs,
+         fps: hh.fps
+       }
```

#### 57. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L501` → after: `L806-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L806-L807) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L501)

```diff
-       vZ = ZZ
+       const bh = "number" === typeof hh ? Date.now() - hh : -1;
+       return bh >= 0 && bh < Xb
```

#### 58. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L505` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L812) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L505)

```diff
-       return vZ
+       return Db ??= (0, kh.getDeviceDefaultPixelScale)(), eb(Db)
```

#### 59. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L509` → after: `L816-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L816-L817) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L509)

```diff
-       IZ = ZZ
+       const bh = Vh.d.get("clientEscMenuOptions");
+       return bh.pixelSmoothing && !(0, vh.d)("pixelScale") && bh.pixelScale === hh
```

#### 60. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L513` → after: `L821-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L821-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L821-L823) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L513)

```diff
-       return NZ > 0
+       var hh;
+       const bh = null === (hh = Nb()) || void 0 === hh ? void 0 : hh.steady;
+       return (null === bh || void 0 === bh ? void 0 : bh.target) === mb() && cb(bh.at) ? bh : null
```

#### 61. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L516-L521` → after: `L826-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L826-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L826-L845) · [Before (L516-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L516-L521)

```diff
-     function LZ(ZZ) {
-       if ((0, aZ.c)(ZZ), NZ + gZ.length > 0) {
-         const fZ = MZ() ? zZ.length < rZ ? 0 : Math.min(...zZ) : 0;
-         if (IZ || ZZ - uZ < function(ZZ, fZ) {
-             return Math.max(1e3 / ZZ, pZ * fZ)
-           }(Math.min(NZ > 0 ? sZ : 1 / 0, ...gZ.map((ZZ => ZZ.fps))), fZ) - GZ) return !1
+     function yb() {
+       return Zb.d.isHeld() || vb.c.isHeld()
+     }
+     let Pb = null,
+       rb = 0;
+ 
+     function Ub() {
+       if (null === Pb || rb !== mb()) {
+         var hh;
+         rb = mb();
+         const Bh = Number(null !== (hh = new URLSearchParams(window.location.search).get(Kb)) && void 0 !== hh ? hh : ""),
+           xh = Cb();
+         if (Bh > 0 && Bh <= 1) Pb = (0, Zh.B)(xh, xh[0] / Bh);
+         else if (lb()) Pb = Math.min("coarse" === (null === (bh = Gb()) || void 0 === bh ? void 0 : bh.sharpness) ? xb : Bb, xh.length - 1);
+         else {
+           const hh = Nb(),
+ ... (4 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L523` → after: `L847-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L847-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L847-L848) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L523)

```diff
-       return uZ = ZZ, !0
+       var bh;
+       return Pb
```

#### 63. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L526-L527` → after: `L851-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L851-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L851-L861) · [Before (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L526-L527)

```diff
-     function eZ(ZZ) {
-       return ZZ.costAware
+     function Ab(hh, bh) {
+       return (0, Zh.B)(hh, (0, Zh.C)(bh))
+     }
+ 
+     function Mb(hh, bh) {
+       var Bh;
+       const xh = bh.indexOf(null !== (Bh = hh.failedUpN) && void 0 !== Bh ? Bh : -1);
+       return xh >= 0 && cb(hh.failedUpAt) ? {
+         step: xh,
+         untilMs: performance.now() + Rh.c.stepUp.failWaitsMs[0]
+       } : null
```

#### 64. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L531` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L870) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L531)

```diff
-       return 0 === NZ && gZ.length > 0 && gZ.every(eZ)
+       for (const hh of BB) hh()
```

#### 65. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L535-L540` → after: `L874-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L874-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L874-L911) · [Before (L535-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L535-L540)

```diff
-       const ZZ = {
-         draws: 0,
-         costMs: 0,
-         maxMs: 0
-       };
-       return hZ.push(ZZ), () => (hZ = hZ.filter((fZ => fZ !== ZZ)), ZZ)
+       return hB ? null : (CB(), null === Eb ? (null !== Db || null !== (0, kh.peekGpuVendor)() ? jb() : eb(1)) ? Ub() : null : jb() ? Eb.currentStep() : null)
+     }
+ 
+     function kB() {
+       const hh = function(hh) {
+         return Th() ? Wh ? (0, oh.n)(hh) : (0, Zh.C)(hh) : null
+       }(mb());
+       if (null !== hh) return hh === OB() ? null : hh;
+       const bh = VB();
+       if (null === bh) return null;
+       const Bh = Cb(),
+         xh = Bh[Math.min(bh, Bh.length - 1)];
+       return xh === OB() ? null : xh
+     }
+ 
+     function OB() {
+ ... (22 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L544-L545` → after: `L915-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L915-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L915-L916) · [Before (L544-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L544-L545)

```diff
-       return qZ.push(ZZ), () => {
-         qZ = qZ.filter((fZ => fZ !== ZZ))
+       return BB.add(hh), () => {
+         BB.delete(hh)
```

#### 67. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L550-L558` → after: `L953-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L953-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L953-L1132) · [Before (L550-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L550-L558)

```diff
-       MZ() && (zZ.push(ZZ), zZ.length > yZ && zZ.shift());
-       for (const aZ of hZ) aZ.draws++, aZ.costMs += ZZ, aZ.maxMs = Math.max(aZ.maxMs, ZZ);
-       if (0 === qZ.length) return;
-       const fZ = qZ;
-       qZ = [];
-       for (const aZ of fZ) try {
-         aZ()
-       } catch (QZ) {
-         console.warn("[bloxd-previews] an after-draw callback threw", QZ)
+       tB && pB(hh)
+     }
+ 
+     function lB(hh) {
+       var bh;
+       const Bh = null !== (bh = Nb()) && void 0 !== bh ? bh : {
+           gpu: bB
+         },
+         xh = Cb();
+       TB = mb();
+       const Vh = Ub(),
+         Oh = lb();
+       HB = !Oh && xh[0] === (0, Zh.u)(TB)[0] && null === (0, nh.l)(), tB = !Oh && !(0, th.j)();
+       const vh = function(hh, bh, Bh) {
+           const xh = hh.length - 1;
+           if (!(0, kh.isMobile)()) return (0, Hh.j)() ? xh : Math.max(Bh, (0, Zh.m)(hh, bh));
+ ... (164 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L561-L585` → after: `L1135-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1135-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L1135-L1137) · [Before (L561-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L561-L585)

```diff
-   },
-   42108: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => sZ
-     });
-     const aZ = {
-       wait: function(ZZ) {
-         return new Promise((fZ => {
-           setTimeout(fZ, ZZ)
-         }))
-       },
-       stallMs: 2e4
-     };
-     class sZ {
-       constructor(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
- ... (9 more removed lines; see GitHub link above)
+     const iB = new class {
+       constructor(hh, bh) {
+         this.send = hh, this.read = bh, this.last = null
```

#### 69. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L587-L588` → after: `L1139-L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1139-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L1139-L1142) · [Before (L587-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L587-L588)

```diff
-       cancel() {
-         null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
+       start() {
+         this.guarded((() => {
+           this.last = this.read()
+         }))
```

#### 70. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L590-L591` → after: `L1144-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1144-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L1144-L1145) · [Before (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L590-L591)

```diff
-       forgetFailedFetch() {
-         this.fetched = null
+       lastAuto() {
+         return null === this.last ? null : this.last.auto
```

#### 71. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L593-L594` → after: `L1147-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1147-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L1147-L1165) · [Before (L593-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L593-L594)

```diff
-       get href() {
-         return this.url.href
+       note(hh, bh) {
+         let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const xh = this.last;
+         null !== xh && this.guarded((() => {
+           const Vh = this.read();
+           if (Bh || Vh.n !== xh.n || Vh.target !== xh.target) {
+             const Bh = "target" === hh && Vh.pixelScale !== xh.pixelScale ? "chosen" : hh;
+             this.send({
+               fromN: xh.n,
+               toN: Vh.n,
+               fromTarget: xh.target,
+               toTarget: Vh.target,
+               pixelScale: Vh.pixelScale,
+               why: Bh,
+               ...bh
+             })
+ ... (3 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L596-L604` → after: `L1167-L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1167-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L1167-L1171) · [Before (L596-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L596-L604)

```diff
-       start() {
-         return new Worker(this.scriptUrl, this.options)
-       }
-       async fetchWithRetries(ZZ) {
-         for (let fZ = 0;; fZ++) {
-           const QZ = new URL(this.url);
-           if (fZ > 0 && QZ.searchParams.set("cache-bust", `${Date.now()}-${fZ}`), await this.fetchWhole(QZ, ZZ)) return this.scriptUrl = QZ, !0;
-           if (fZ >= 3 || ZZ.aborted) return !1;
-           if (await this.timing.wait(500 * 2 ** fZ), ZZ.aborted) return !1
+       guarded(hh) {
+         try {
+           hh()
+         } catch (bh) {
+           console.warn("[bloxd-wasm-client] the CORE-pixelNChange line failed", bh)
```

#### 73. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L607-L629` → after: `L1174-L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1174-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L1174-L1188) · [Before (L607-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L607-L629)

```diff
-       async fetchWhole(ZZ, fZ) {
-         const QZ = new AbortController;
-         let aZ;
-         const sZ = () => {
-             clearTimeout(aZ), aZ = setTimeout((() => {
-               QZ.abort()
-             }), this.timing.stallMs)
-           },
-           GZ = () => {
-             QZ.abort()
-           };
-         fZ.addEventListener("abort", GZ, {
-           once: !0
-         }), sZ();
-         try {
-           var pZ;
- ... (7 more removed lines; see GitHub link above)
+     }((function(hh) {
+       try {
+         if (!hb.take(hh.why)) return;
+         const bh = function(hh) {
+             var bh;
+             return {
+               ...hh,
+               dpr: (0, Zh.j)(),
+               displayScale: null !== (bh = (0, Gh.d)()) && void 0 !== bh ? bh : null,
+               fullscreen: uh(),
+               iframe: (0, yh.c)(),
+               pageMs: performance.now()
+             }
+           }(hh),
+           xh = function(hh) {
```

#### 74. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L631-L640` → after: `L1190-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1190-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/290.js#L1190-L1230) · [Before (L631-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/290.js#L631-L640)

```diff
-               done: ZZ
-             } = await aZ.read();
-             if (ZZ) return !0;
-             sZ()
-           }
-         } catch {
-           return !1
-         } finally {
-           clearTimeout(aZ), fZ.removeEventListener("abort", GZ)
-         }
+               fromN: bh,
+               toN: Bh,
+               why: xh,
+               fullscreen: Vh,
+               iframe: kh
+             } = hh;
+             return [`pixel n ${Ah(bh)} to ${Ah(Bh)}`, xh, Mh(hh), Eh(hh), "fullscreen " + (Vh ? "yes" : "no"), "iframe " + (kh ? "yes" : "no")].join(", ")
+           }(bh),
+           Vh = function(hh) {
+             return {
+               why: hh.why,
+               fps: null === hh.fps ? "unread" : "read",
+               displayScale: null === hh.displayScale ? "none" : "measured",
+               fullscreen: String(hh.fullscreen),
+               iframe: String(hh.iframe)
+             }
+ ... (25 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/291.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/291.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4)

#### 1. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L4-L6` → after: `L4-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L4-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L4-L31) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/291.js#L4-L6)

```diff
-   42698: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => GZ
+   39790: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       MAX_BLOCK_ID: () => xh,
+       armourReductionOf: () => eh,
+       clipSizeOf: () => jh,
+       creativeAltNames: () => ob,
+       creativeCategoryOf: () => xb,
+       creativeItemCategories: () => Zh,
+       creativeItemCategoryIcons: () => Rh,
+       creativeItemIds: () => hb,
+       dashImpulseOf: () => Gh,
+       descriptionOf: () => zh,
+       displayNameOf: () => qh,
+       dropsNothing: () => rh,
+       enchantmentPerksOf: () => Eh,
+       gunTypeOf: () => Ph,
+ ... (12 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L8-L9` → after: `L33-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L33-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L33-L62) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/291.js#L8-L9)

```diff
-     var aZ = QZ(74),
-       sZ = QZ(6141);
+     const xh = 13186,
+       Vh = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       kh = "O]<%%%%%UF%%%%%'%%%%3%%%%'%%%%'%%%%HH%+-+-D$+-+-D$+-+-D$+-+-%%'%&T$55W/+++++++++5MV$%%%%ZL$)&[$&3Z$&[$>.'/'>3?.Z1'%4'$_a<bP=]2:9/@%'%+OX$VH$%IO$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%M$1+-%'%%(B%%%%C$%'%&)%'%&)%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%%%%%'%&+%+-%%%% … [truncated]
+       Oh = "S-$SW$$R&$bN2$GY'$/$/$/$/$/$/$/$/$/$/$/$/$/$/$/$`b&$MU$$]D9$+$QQ7$)$'$)$4$)$X*$I6$-$%$%$JE:$`E:$%%%$]5$b7$ZI=$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$Wa9$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$IY%$'%'$/%VN?$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$ … [truncated]
+       vh = "Crafting Table|Cauldron|Sign|One-Way Glass|Green One-Way Glass|White One-Way Glass|Light Gray One-Way Glass|Gray One-Way Glass|Black One-Way Glass|Brown One-Way Glass|Red One-Way Glass|Orange One-Way Glass|Yellow One-Way Glass|Lime One-Way Glass|Cyan One-Way Glass|Lig … [truncated]
+       Zh = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       Rh = {
+         building: "Stone Bricks",
+         colours: "Magenta Wool",
+         nature: "Grass Block",
+         decoration: "Lantern",
+         utility: "Workbench",
+         tools: "Iron Pickaxe",
+         combat: "Iron Sword",
+         food: "Apple",
+         mobs: "Pig Spawn Orb",
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L12-L26` → after: `L65-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L65-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L65-L71) · [Before (L12-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/291.js#L12-L26)

```diff
-       const GZ = (0, aZ.useRef)(null),
-         {
-           width: pZ,
-           height: yZ
-         } = (0, sZ.b)(ZZ);
-       (0, aZ.useEffect)((() => {
-         const QZ = fZ(ZZ.current);
-         return GZ.current = QZ, () => {
-           QZ.close(), GZ.current = null
-         }
-       }), [ZZ, fZ]), (0, aZ.useEffect)((() => {
-         pZ <= 0 || yZ <= 0 || GZ.current.resize(pZ, yZ)
-       }), [pZ, yZ]), (0, aZ.useEffect)((() => {
-         GZ.current.show(QZ)
-       }), [QZ])
+       const xh = Th(hh);
+       let Vh = null,
+         kh = [];
+       return hh => {
+         const Oh = xh(hh);
+         if (0 !== Oh) return null === Vh && (Vh = bh.split(oh.t), kh = new Array(Vh.length)), kh[Oh - 1] ??= Bh(Vh[Oh - 1])
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L38-L46` → after: `L74-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L74-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L74-L79) · [Before (L38-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/291.js#L38-L46)

```diff
-     function GZ(ZZ, fZ) {
-       let [QZ, aZ, sZ] = ZZ;
-       return [0, .5, 1].map((ZZ => ({
-         timeFraction: ZZ,
-         rotation: {
-           hG: "catmull-rom-spline",
-           point: [QZ, aZ, sZ + (.5 === ZZ ? fZ : 0)]
-         }
-       })))
+     function th(hh) {
+       return hh
+     }
+ 
+     function fh(hh) {
+       return hh === oh.d ? null : (0, oh.C)(hh)
```

#### 5. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L50-L79` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L88-L90) · [Before (L50-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/291.js#L50-L79)

```diff
-       return {
-         KG: 3200,
-         loop: !0,
-         uG: {
-           Root: {
-             timeline: [0, .5, 1].map((ZZ => ({
-               timeFraction: ZZ,
-               position: {
-                 hG: "catmull-rom-spline",
-                 point: [0, .5 === ZZ ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((ZZ => ({
-               timeFraction: ZZ,
- ... (14 more removed lines; see GitHub link above)
+       lh !== (0, nh.e)() && (lh = (0, nh.e)(), mh.clear(), wh.clear());
+       let xh = hh.get(bh);
+       return void 0 === xh && (xh = Bh(), void 0 !== xh && hh.set(bh, xh)), xh
```

#### 6. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L81-L94` → after: `L92-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L92-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L92-L105) · [Before (L81-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/291.js#L81-L94)

```diff
-     const yZ = pZ([0, 0, 0], [0, 0, 0], .07),
-       rZ = (0, sZ.c)((0, aZ.e)(yZ), "mobIdle"),
-       NZ = pZ([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       gZ = pZ([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       IZ = (0, sZ.c)((0, aZ.e)(NZ), "gunReady"),
-       CZ = (0, sZ.c)((0, aZ.e)(gZ), "gunAimed")
-   },
-   39902: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => GZ,
-       h: () => NZ
-     });
-     var aZ = QZ(2017),
-       sZ = QZ(4822);
+     const ih = Hh("_$E`/###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
+       Yh = Hh("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
+       Qh = Hh(".KM0#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
+       Lh = Hh("&Da/#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
+       ph = Hh("$Vb0#######%#$J&($<($<($<($A($7($7($7(", "18|20|22|25|28", Number),
+       dh = Hh(">KM0#%#)$)%9$", "none|sniper", th),
+       Ih = Hh("*KM0#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", th),
+       Jh = Th("]%aF0#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
+       Sh = Th("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$.G)$" … [truncated]
+       ah = Hh("$X`/#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (hh => "" === hh ? null : Number(hh))),
+       Nh = Hh("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
+       gh = Hh(",E`/####$/#+#+###+#4####1+##S(+$$#2A#$H%#$%0$%0$%0$%0$%0$%0$%0$%0$%0$U.0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0:C/(:.($Y$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$(?+$#(#0$%0&&(&#(,#+$#(#0$%0&&(&#(,#+$#(#0$%0 … [truncated]
+       Fh = Hh(",$#0#$-#-$&#%2#%(#$$$$'%B$##%b$&)$$#$#%A&$&#)%,$%#$#%$&%###%:#$$$$##$%)$%%#)$1).)$$#)$))%$#)$%$$&)B%&#)#&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%$$'$&#$$%%$/)$))$))$))$))$))$))$))$))$))$))$))$))$))$))$))&)$#)$%%#$,#%2%%($$$*$$#%#$#)$1)$1)$1)$1)$1)$1)$))$))$) … [truncated]
+       sh = Hh("$b&#$R)#$)%$)%$)%$)%$1%$)%$)%$)%$)%$)%$)%$)%$)%$)%$_7%$'%$'%$'%$'%$'%$'%$-%$'%$'%$'%$'%$'%$'%$'%$a$#$T%%$)%$)%$)%$)%$1%$)%$)%$)%$)%$)%$)%$)%$)%$)%$>#B#'$V$&4%'$%'6%'$)#$b%#$%)$G$%$'%$'%$'%$'%$'%$'%$-%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$-%$'%$'%$'%$'%$'%$'%$' … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L97-L101` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L108-L112) · [Before (L97-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/291.js#L97-L101)

```diff
-       var fZ;
-       return {
-         ...sZ.c.store,
-         yaw: sZ.c.store.yaw + (null !== (fZ = aZ.e[ZZ].previewYaw) && void 0 !== fZ ? fZ : 0)
-       }
+       const bh = Xh(hh);
+       return null !== bh ? bh : Ch(mh, hh, (() => {
+         const bh = (0, nh.d)(hh);
+         return void 0 === bh ? void 0 : (0, oh.F)(bh)
+       }))
```

#### 8. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L104-L126` → after: `L115-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L115-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L115-L117) · [Before (L104-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/291.js#L104-L126)

```diff
-     function pZ(ZZ, fZ) {
-       ZZ instanceof Promise ? ZZ.then(fZ).catch((ZZ => {
-         console.error("Couldn't open the preview", ZZ)
-       })) : fZ(ZZ)
-     }
-     class yZ {
-       constructor(ZZ) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, pZ(ZZ, (ZZ => {
-           this.closed ? ZZ.close() : (this.opened = ZZ, null !== this.size && ZZ.resize(this.size.width, this.size.height), null !== this.view && ZZ.show(this.view))
-         }))
-       }
-       show(ZZ) {
-         var fZ;
-         this.view = ZZ, null === (fZ = this.opened) || void 0 === fZ || fZ.show(ZZ)
-       }
-       resize(ZZ, fZ) {
- ... (7 more removed lines; see GitHub link above)
+     function zh(hh) {
+       const bh = Kh(hh);
+       return null !== bh ? bh : Ch(wh, hh, (() => {
```

#### 9. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L128-L129` → after: `L119-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L119-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L119-L136) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/291.js#L128-L129)

```diff
-         this.closed = !0, null === (ZZ = this.opened) || void 0 === ZZ || ZZ.close(), this.opened = null
-       }
+         return null !== (bh = (0, oh.D)(qh(hh))) && void 0 !== bh ? bh : void 0
+       }))
+     }
+ 
+     function ch(hh) {
+       return ih(hh)
+     }
+ 
+     function Dh(hh) {
+       return Yh(hh)
+     }
+ 
+     function jh(hh) {
+       return Qh(hh)
+     }
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L131-L138` → after: `L138-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L138-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L138-L196) · [Before (L131-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/291.js#L131-L138)

```diff
-     class rZ {
-       constructor(ZZ) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(ZZ).then((ZZ => ZZ.ready)), pZ(ZZ, (ZZ => {
-           if (this.closed) ZZ.close();
-           else {
-             this.opened = ZZ, null !== this.size && ZZ.resize(...this.size);
-             for (const [fZ, QZ] of this.cosmetics) ZZ.setCosmetic(fZ, QZ);
-             null !== this.armour && ZZ.setArmour(this.armour), this.still && ZZ.setStill(!0), this.sceneShown && ZZ.showScene(!0), this.parked && ZZ.setParked(!0)
+ 
+     function Gh(hh) {
+       return ph(hh)
+     }
+ 
+     function yh(hh) {
+       return dh(hh)
+     }
+ 
+     function Ph(hh) {
+       return Ih(hh)
+     }
+ 
+     function rh(hh) {
+       return 0 !== Sh(hh)
+     }
+ ... (43 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L140-L145` → after: `L198-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L198-L200) · [Before (L140-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/291.js#L140-L145)

```diff
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
+           return bb
+         }();
+       return hh.some((hh => Bh.has(bh[hh]))) ? hh.sort(((hh, xh) => {
```

#### 12. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L147-L218` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L202-L203) · [Before (L147-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/291.js#L147-L218)

```diff
-         return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.isReady()) && void 0 !== ZZ && ZZ
-       }
-       setCosmetic(ZZ, fZ) {
-         var QZ;
-         this.cosmetics.set(ZZ, fZ), null === (QZ = this.opened) || void 0 === QZ || QZ.setCosmetic(ZZ, fZ)
-       }
-       setNametag(ZZ) {
-         var fZ;
-         null === (fZ = this.opened) || void 0 === fZ || fZ.setNametag(ZZ)
-       }
-       playEmote(ZZ) {
-         var fZ;
-         null === (fZ = this.opened) || void 0 === fZ || fZ.playEmote(ZZ)
-       }
-       setArmour(ZZ) {
-         var fZ;
- ... (56 more removed lines; see GitHub link above)
+         return (null !== (Vh = Bh.get(bh[hh])) && void 0 !== Vh ? Vh : 0) - (null !== (kh = Bh.get(bh[xh])) && void 0 !== kh ? kh : 0)
+       })) : hh
```

#### 13. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L220-L254` → after: `L205-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L205-L207) · [Before (L220-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/291.js#L220-L254)

```diff
-     const NZ = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(ZZ) {
-         this.host = ZZ
-       }
-       setDefaultHost(ZZ) {
-         this.makeDefault = ZZ
-       }
-       hostNow() {
-         return this.current()
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
- ... (19 more removed lines; see GitHub link above)
+ 
+     function xb(hh) {
+       return Fh(hh)
```

#### 14. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L256-L286` → after: `L209-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L209-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L209-L212) · [Before (L256-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/291.js#L256-L286)

```diff
-   },
-   39895: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => aZ.d,
-       g: () => GZ,
-       j: () => aZ.h
-     });
-     var aZ = QZ(39902);
-     class sZ {
-       constructor() {
-         this.client = "wasm"
-       }
-       open(ZZ) {
-         return QZ.e(232).then((() => QZ(13584))).then((ZZ => ZZ.loadWasmPreviews())).then((() => {
-           const fZ = aZ.h.hostNow();
-           if (fZ === this) throw new Error("the wasm client's previews set no host");
- ... (15 more removed lines; see GitHub link above)
+ 
+     function Vb(hh, bh) {
+       var Bh;
+       return 0 !== ((null !== (Bh = sh(hh)) && void 0 !== Bh ? Bh : 0) & bh)
```

#### 15. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L290` → after: `L216-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L216-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/291.js#L216-L252) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/291.js#L290)

```diff
-       return aZ.h.openMobLineup(ZZ)
+       return Vb(hh, oh.c.OnlyInSearch)
+     }
+ 
+     function Ob(hh) {
+       return Vb(hh, oh.c.OnlyInCategory)
+     }
+ 
+     function vb(hh) {
+       return Vb(hh, oh.c.DevOnly)
+     }
+ 
+     function Zb(hh) {
+       return !Vb(hh, oh.c.HiddenByDefault) && void 0
+     }
+ 
+     function Rb(hh, bh, Bh, xh) {
+ ... (21 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/292.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/292.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76)

#### 1. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L4-L38` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L4) · [Before (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/292.js#L4-L38)

```diff
-   68814: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       MobPreview: () => IZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(42698),
-       yZ = QZ(39895),
-       rZ = QZ(42682),
-       NZ = QZ(1395);
- 
-     function gZ(ZZ) {
-       return yZ.j.openMob(ZZ)
-     }
-     const IZ = (0, aZ.memo)((function(ZZ) {
- ... (19 more removed lines; see GitHub link above)
+   42041: (hh, bh, Bh) => {
```

#### 2. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L40-L65` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L6) · [Before (L40-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/292.js#L40-L65)

```diff
-       e: () => GZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(6141);
- 
-     function GZ(ZZ, fZ, QZ) {
-       const GZ = (0, aZ.useRef)(null),
-         {
-           width: pZ,
-           height: yZ
-         } = (0, sZ.b)(ZZ);
-       (0, aZ.useEffect)((() => {
-         const QZ = fZ(ZZ.current);
-         return GZ.current = QZ, () => {
-           QZ.close(), GZ.current = null
-         }
- ... (10 more removed lines; see GitHub link above)
+       b: () => ih,
```

#### 3. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L69-L70` → after: `L10-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L10-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L10-L69) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/292.js#L69-L70)

```diff
-     var aZ = QZ(42695),
-       sZ = QZ(42688);
+     var xh = Bh(42027),
+       Vh = Bh(6950),
+       kh = Bh(42048),
+       Oh = Bh(6954);
+     const vh = new(Bh(42054).b)(new URL(Bh.p + Bh.u(43), Bh.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var Zh = Bh(1093),
+       Rh = Bh(87);
+     const nh = 3e4,
+       oh = 1e4;
+     let Wh = null,
+       Th = !1,
+       Hh = 0;
+     const th = new Map;
+ ... (44 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L73-L83` → after: `L72-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L72-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L72-L81) · [Before (L73-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/292.js#L73-L83)

```diff
-       let [QZ, aZ, sZ] = ZZ;
-       return [0, .5, 1].map((ZZ => ({
-         timeFraction: ZZ,
-         rotation: {
-           hG: "catmull-rom-spline",
-           point: [QZ, aZ, sZ + (.5 === ZZ ? fZ : 0)]
-         }
-       })))
-     }
- 
-     function pZ(ZZ, fZ, QZ) {
+       try {
+         performance.measure(hh, {
+           start: bh,
+           end: performance.now()
+         })
+       } catch {}
+     }
+ 
+     function ih(hh) {
+       const bh = Math.min(hh.width, Math.round(hh.height * Vh.e));
```

#### 5. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L85-L93` → after: `L83-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L83-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L83-L153) · [Before (L85-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/292.js#L85-L93)

```diff
-         KG: 3200,
-         loop: !0,
-         uG: {
-           Root: {
-             timeline: [0, .5, 1].map((ZZ => ({
-               timeFraction: ZZ,
-               position: {
-                 hG: "catmull-rom-spline",
-                 point: [0, .5 === ZZ ? .18 : 0, 0]
+         canvas: hh,
+         x: Math.round((hh.width - bh) / 2),
+         width: bh,
+         y: 0,
+         height: hh.height
+       }
+     }
+ 
+     function Yh(hh, bh, Bh, Vh) {
+       let kh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : xh.c;
+       return new Promise((xh => {
+         let vh = !1;
+         const nh = Vh => {
+           kh((() => {
+             if (!bh() || !hh.isConnected) return void xh();
+             const kh = ih(hh),
+ ... (55 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L95-L120` → after: `L155-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L155-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L155-L219) · [Before (L95-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/292.js#L95-L120)

```diff
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((ZZ => ({
-               timeFraction: ZZ,
-               rotation: {
-                 hG: "catmull-rom-spline",
-                 point: [0, .25 === ZZ ? .12 : .75 === ZZ ? -.12 : 0, 0]
-               }
-             })))
-           },
-           ArmLeftMesh: {
-             timeline: GZ(ZZ, QZ)
-           },
-           ArmRightMesh: {
-             timeline: GZ(fZ, -QZ)
- ... (10 more removed lines; see GitHub link above)
+               const bh = await async function(hh, bh, Bh, xh) {
+                 let Vh = null;
+                 if (!Th) try {
+                   Vh = await mh()
+                 } catch (nh) {
+                   Kh(`did not start (${String(nh)})`)
+                 }
+                 if (null === Vh || Th) return hh.close(), "failed";
+                 const kh = ++Hh,
+                   Oh = new Promise((hh => {
+                     th.set(kh, hh)
+                   })),
+                   vh = {
+                     type: "picture",
+                     id: kh,
+                     bitmap: hh,
+ ... (49 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L122` → after: `L221-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L221-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L221-L226) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/292.js#L122)

```diff
-   39902: (ZZ, fZ, QZ) => {
+   42048: (hh, bh, Bh) => {
+     function xh(hh) {
+       for (let bh = 3; bh < hh.length; bh += 4)
+         if (0 !== hh[bh]) return !0;
+       return !1
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L124-L125` → after: `L228-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L228-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L228-L234) · [Before (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/292.js#L124-L125)

```diff
-       d: () => GZ,
-       h: () => NZ
+       e: () => xh
+     })
+   },
+   39872: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => kh,
+       g: () => Rh
```

#### 9. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L127-L128` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L236-L237) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/292.js#L127-L128)

```diff
-     var aZ = QZ(2017),
-       sZ = QZ(4822);
+     var xh = Bh(2022),
+       Vh = Bh(3675);
```

#### 10. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L133-L134` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L242-L243) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/292.js#L133-L134)

```diff
-         ...sZ.c.store,
-         yaw: sZ.c.store.yaw + (null !== (fZ = aZ.e[ZZ].previewYaw) && void 0 !== fZ ? fZ : 0)
+         ...Vh.e.store,
+         yaw: Vh.e.store.yaw + (null !== (bh = xh.d[hh].previewYaw) && void 0 !== bh ? bh : 0)
```

#### 11. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L233` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L342) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/292.js#L233)

```diff
-         return null !== (ZZ = null === (fZ = this.opened) || void 0 === fZ ? void 0 : fZ.lastShown()) && void 0 !== ZZ ? ZZ : null
+         return null !== (hh = null === (bh = this.opened) || void 0 === bh ? void 0 : bh.lastShown()) && void 0 !== hh ? hh : null
```

#### 12. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L239` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L348) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/292.js#L239)

```diff
-         } : null !== (ZZ = null === (fZ = (QZ = this.opened).drawWaitState) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : {}
+         } : null !== (hh = null === (bh = (Bh = this.opened).drawWaitState) || void 0 === bh ? void 0 : bh.call(Bh)) && void 0 !== hh ? hh : {}
```

#### 13. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L291` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L400) · [Before (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/292.js#L291)

```diff
-   39895: (ZZ, fZ, QZ) => {
+   39863: (hh, bh, Bh) => {
```

#### 14. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L293-L295` → after: `L402-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L402-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L402-L404) · [Before (L293-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/292.js#L293-L295)

```diff
-       e: () => aZ.d,
-       g: () => GZ,
-       j: () => aZ.h
+       c: () => xh.c,
+       f: () => kh,
+       i: () => xh.g
```

#### 15. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L297` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L406) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/292.js#L297)

```diff
-     var aZ = QZ(39902);
+     var xh = Bh(39872);
```

#### 16. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L303-L304` → after: `L412-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L412-L413) · [Before (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/292.js#L303-L304)

```diff
-         return QZ.e(232).then((() => QZ(13584))).then((ZZ => ZZ.loadWasmPreviews())).then((() => {
-           const fZ = aZ.h.hostNow();
+         return Bh.e(234).then((() => Bh(13710))).then((hh => hh.loadWasmPreviews())).then((() => {
+           const bh = xh.g.hostNow();
```

#### 17. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L324-L326` → after: `L433-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L433-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/292.js#L433-L642) · [Before (L324-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/292.js#L324-L326)

```diff
-       return aZ.h.openMobLineup(ZZ)
-     }
-     aZ.h.setDefaultHost((() => new sZ))
+       return xh.g.openMobLineup(hh)
+     }
+     xh.g.setDefaultHost((() => new Vh))
+   },
+   42027: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       A: () => ph,
+       B: () => Ch,
+       F: () => Yh,
+       c: () => Sh,
+       g: () => mh,
+       j: () => Jh,
+       l: () => Qh,
+       n: () => lh,
+       q: () => ih,
+       s: () => wh,
+ ... (194 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 1. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4-L17` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/293.js#L4-L9) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/293.js#L4-L17)

```diff
-   42644: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       default: () => pf
-     });
-     var aZ = QZ(74),
-       sZ = QZ(1979);
-     const GZ = "newPlayerDeal",
-       pZ = 36e5,
-       yZ = [4, 12, 20, 20, 30];
-     const rZ = 12 * pZ;
- 
-     function NZ(ZZ) {
-       return ZZ - rZ
-     }
+   42665: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       d: () => kh
+     });
+     var xh = Bh(52),
+       Vh = Bh(6195);
```

#### 2. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L20-L80` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/293.js#L12-L16) · [Before (L20-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/293.js#L20-L80)

```diff
-       const aZ = NZ(QZ);
-       return fZ >= aZ && fZ < QZ && (null === ZZ.lastShownAt || ZZ.lastShownAt < aZ)
-     }
- 
-     function IZ(ZZ, fZ) {
-       const {
-         arrival: QZ,
-         now: aZ,
-         endsAt: sZ,
-         playedOnDevice: GZ
-       } = fZ;
-       return !(aZ >= sZ || !GZ) && (!(!gZ(ZZ, aZ, sZ) && 0 !== ZZ.shownCount && null !== ZZ.lastShownAt) || "open" === QZ && aZ - ZZ.lastShownAt >= (rZ = ZZ.shownCount, yZ[Math.min(Math.max(rZ, 1), yZ.length) - 1] * pZ));
-       var rZ
-     }
-     var CZ = QZ(481),
-       KZ = QZ(1937),
- ... (45 more removed lines; see GitHub link above)
+       const kh = (0, xh.useRef)(null),
+         {
+           width: Oh,
+           height: vh
+         } = (0, Vh.d)(hh);
```

#### 3. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L82-L259` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/293.js#L18-L20) · [Before (L82-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/293.js#L82-L259)

```diff
-         IZ && QZ(!1)
-       }), [IZ, QZ]);
-       const CZ = null !== pZ && void 0 !== pZ ? pZ : fZ;
-       (0, DZ.f)(CZ, NZ), (0, aZ.useLayoutEffect)((() => {
-         sZ.current = performance.now()
-       }), [sZ]);
-       const KZ = ZZ => {
-         (0, VZ.i)(sZ.current, performance.now()) || ZZ()
-       };
-       return (0, YZ.jsxs)("div", {
-         className: "NewPlayerDealPopup",
-         children: [(0, YZ.jsx)(PZ.d, {
-           children: GZ("newPlayerDeal:title")
-         }), (0, YZ.jsx)("div", {
-           className: "NewPlayerDealPopupSub",
-           children: GZ("newPlayerDeal:samePrice")
- ... (162 more removed lines; see GitHub link above)
+         const Bh = bh(hh.current);
+         return kh.current = Bh, () => {
+           Bh.close(), kh.current = null
```

#### 4. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L261-L396` → after: `L22-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/293.js#L22-L26) · [Before (L261-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/293.js#L261-L396)

```diff
-       }), [KZ, XZ]);
-       const dZ = null !== (yZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.endsAt) && void 0 !== yZ ? yZ : null;
-       (0, aZ.useEffect)((() => {
-         if (!KZ || null === dZ) return;
-         const ZZ = NZ(dZ) - Date.now();
-         if (ZZ <= 0 || ZZ > oZ.c) return;
-         const fZ = setTimeout((() => {
-           XZ(!1)
-         }), ZZ);
-         return () => {
-           clearTimeout(fZ)
-         }
-       }), [KZ, dZ, XZ]);
-       const EZ = null !== ZZ && null !== GZ && null === pZ;
-       (0, aZ.useEffect)((() => {
-         if (null === JZ || !EZ || eZ.current >= JZ.seq) return;
- ... (120 more removed lines; see GitHub link above)
+       }), [hh, bh]), (0, xh.useEffect)((() => {
+         Oh <= 0 || vh <= 0 || kh.current.resize(Oh, vh)
+       }), [Oh, vh]), (0, xh.useEffect)((() => {
+         kh.current.show(Bh)
+       }), [Bh])
```

#### 5. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L399` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/293.js#L29) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/293.js#L399)

```diff
-   39954: (ZZ, fZ, QZ) => {
+   42646: (hh, bh, Bh) => {
```

#### 6. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L402-L406` → after: `L32-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L32-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/293.js#L32-L299) · [Before (L402-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/293.js#L402-L406)

```diff
-       f: () => zZ
-     });
-     QZ(39957);
-     var aZ = QZ(74),
-       sZ = QZ(1360),
+       f: () => oh,
+       g: () => Zh
+     });
+     var xh = Bh(42657),
+       Vh = Bh(42648);
+ 
+     function kh(hh, bh) {
+       let [Bh, xh, Vh] = hh;
+       return [0, .5, 1].map((hh => ({
+         timeFraction: hh,
+         rotation: {
+           yx: "catmull-rom-spline",
+           point: [Bh, xh, Vh + (.5 === hh ? bh : 0)]
+         }
+       })))
+     }
+ ... (252 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L408-L418` → after: `L301-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L301-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/293.js#L301-L305) · [Before (L408-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/293.js#L408-L418)

```diff
-       pZ = QZ(1509),
-       yZ = QZ(1581),
-       rZ = QZ(1909),
-       NZ = QZ(4977),
-       gZ = QZ(1829),
-       IZ = QZ(4513),
-       CZ = QZ(5414),
-       KZ = QZ(3289),
-       vZ = QZ(1395);
- 
-     function uZ(ZZ) {
+       Oh = Bh(39863),
+       vh = Bh(42646),
+       Zh = Bh(42665),
+       Rh = Bh(1364);
+     const nh = (0, xh.memo)((function(hh) {
```

#### 8. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L420-L422` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/293.js#L307-L308) · [Before (L420-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/293.js#L420-L422)

```diff
-         endsAt: fZ,
-         className: QZ,
-         children: aZ
+         players: bh,
+         className: Bh
```

#### 9. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L424-L432` → after: `L310-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L310-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/293.js#L310-L347) · [Before (L424-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/293.js#L424-L432)

```diff
-       return (0, vZ.jsxs)(yZ.d, {
-         level: 2,
-         as: "span",
-         className: GZ()("NewPlayerDealClock", QZ),
-         children: [(0, vZ.jsx)(gZ.d, {
-           name: "hourglass"
-         }), (0, vZ.jsx)(NZ.e, {
-           toTime: fZ
-         }), aZ]
+       const Vh = (0, xh.useRef)(null),
+         nh = (0, xh.useMemo)((() => bh.map((hh => {
+           let {
+             cosmetics: bh,
+             size: Bh,
+             heldGun: xh
+           } = hh;
+           return {
+             cosmetics: bh,
+             size: Bh,
+             QJ: xh.name,
+             animation: xh.aimed ? vh.c : vh.f
+           }
+         }))), [bh]),
+         oh = function(hh) {
+           const [bh, Bh] = (0, xh.useState)([]);
+ ... (22 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L434-L700` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/293.js#L349-L350) · [Before (L434-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/293.js#L434-L700)

```diff
-     }
- 
-     function qZ(ZZ) {
-       let {
-         offered: fZ,
-         needsLogin: QZ,
-         busy: aZ,
-         highlight: sZ,
-         lit: NZ,
-         onBuy: gZ
-       } = ZZ;
-       const {
-         t: uZ
-       } = (0, pZ.J)(), {
-         pack: qZ
-       } = fZ, zZ = (0, CZ.e)(fZ.package), hZ = uZ("newPlayerDeal:split", {
- ... (251 more removed lines; see GitHub link above)
+     }))
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/294.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/294.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b)

#### 1. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L4` → after: `L4-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/294.js#L4-L38) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/294.js#L4)

```diff
-   39965: (ZZ, fZ, QZ) => {
+   68770: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       MobPreview: () => oh
+     });
+     var xh = Bh(52),
+       Vh = Bh(1326),
+       kh = Bh.n(Vh),
+       Oh = Bh(42665),
+       vh = Bh(39863),
+       Zh = Bh(42646),
+       Rh = Bh(1364);
+ 
+     function nh(hh) {
+       return vh.i.openMob(hh)
+     }
+     const oh = (0, xh.memo)((function(hh) {
+ ... (19 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L6-L8` → after: `L40-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L40-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/294.js#L40-L326) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/294.js#L6-L8)

```diff
-       b: () => aZ
-     });
-     const aZ = 10
+       d: () => kh
+     });
+     var xh = Bh(52),
+       Vh = Bh(6195);
+ 
+     function kh(hh, bh, Bh) {
+       const kh = (0, xh.useRef)(null),
+         {
+           width: Oh,
+           height: vh
+         } = (0, Vh.d)(hh);
+       (0, xh.useEffect)((() => {
+         const Bh = bh(hh.current);
+         return kh.current = Bh, () => {
+           Bh.close(), kh.current = null
+         }
+ ... (271 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/295.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/295.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617)

#### 1. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/295.js#L2)

```diff
- export const ids = [294, 295, 317];
+ export const ids = [295];
```

#### 2. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/295.js#L4-L8)

```diff
-   42557: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => qZ,
-       d: () => KZ,
-       g: () => uZ
+   42612: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       default: () => vb
```

#### 3. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L10-L18` → after: `L8-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L8-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L8-L64) · [Before (L10-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/295.js#L10-L18)

```diff
-     var aZ = QZ(1360),
-       sZ = QZ.n(aZ),
-       GZ = QZ(4768),
-       pZ = QZ(42574),
-       yZ = QZ(42606),
-       rZ = QZ(1509),
-       NZ = QZ(42560),
-       gZ = QZ(42598),
-       IZ = QZ(1395);
+     var xh = Bh(52),
+       Vh = Bh(1986);
+     const kh = "newPlayerDeal",
+       Oh = 36e5,
+       vh = [4, 12, 20, 20, 30];
+     const Zh = 12 * Oh;
+ 
+     function Rh(hh) {
+       return hh - Zh
+     }
+ 
+     function nh(hh, bh, Bh) {
+       const xh = Rh(Bh);
+       return bh >= xh && bh < Bh && (null === hh.lastShownAt || hh.lastShownAt < xh)
+     }
+ 
+ ... (41 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L22-L46` → after: `L68-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L68-L70) · [Before (L22-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/295.js#L22-L46)

```diff
-         achievementKey: fZ,
-         unlockedAt: QZ
-       } = ZZ;
-       const {
-         t: aZ,
-         selectedLanguage: sZ
-       } = (0, rZ.J)(), yZ = (0, GZ.i)(fZ), CZ = pZ.e.getDefinition(fZ);
-       if (!yZ || !CZ) return null;
-       const KZ = null === QZ ? CZ.title : `${CZ.title}\n${aZ("achievements:unlockedOn",{date:(0,gZ.c)(sZ.code,QZ)})}`;
-       return (0, IZ.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: KZ,
-         children: (0, IZ.jsx)(NZ.d, {
-           scope: yZ.scope,
-           id: yZ.name,
-           locked: !1
- ... (9 more removed lines; see GitHub link above)
+         shownView: bh,
+         close: Bh,
+         shownAt: Vh
```

#### 5. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L50-L59` → after: `L74-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L74-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L74-L248) · [Before (L50-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/295.js#L50-L59)

```diff
-       } = (0, rZ.J)(), GZ = null === QZ.achKey ? null : pZ.e.getDefinition(QZ.achKey);
-       if (null !== QZ.achKey && !GZ) return null;
-       const yZ = null !== QZ.achKey ? (0, IZ.jsx)(CZ, {
-         achievementKey: QZ.achKey,
-         unlockedAt: QZ.achUnlockedAt
-       }) : (0, IZ.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: sZ("achievements:secretTitle"),
-         children: (0, IZ.jsx)(vZ, {
-           scope: QZ.achScope
+       } = (0, gh.D)(), Oh = (0, ah.T)(), {
+         purchaseUnderWay: vh,
+         notice: Zh,
+         needsLogin: Rh,
+         buyPack: nh
+       } = (0, jh.e)("popup", (() => {
+         Bh(!1)
+       })), oh = null === Oh;
+       (0, xh.useEffect)((() => {
+         oh && Bh(!1)
+       }), [oh, Bh]);
+       const Wh = null !== Oh && void 0 !== Oh ? Oh : bh;
+       return (0, jh.f)(Wh, Rh), (0, xh.useLayoutEffect)((() => {
+         Vh.current = performance.now()
+       }), [Vh]), (0, eh.jsxs)("div", {
+         className: "NewPlayerDealPopup",
+ ... (159 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L61-L66` → after: `L250-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L250-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L250-L420) · [Before (L61-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/295.js#L61-L66)

```diff
-       });
-       return aZ ? (0, IZ.jsx)("button", {
-         type: "button",
-         className: "RecentAchievementButton",
-         "aria-label": null !== (fZ = null === GZ || void 0 === GZ ? void 0 : GZ.title) && void 0 !== fZ ? fZ : sZ("achievements:secretTitle"),
-         onClick: aZ,
+       }), []);
+       (0, xh.useEffect)((() => {
+         if (!Th) return void Ch(null);
+         Jh(!0);
+         const hh = () => {
+           "visible" === document.visibilityState && Jh(!0)
+         };
+         return document.addEventListener("visibilitychange", hh), () => {
+           document.removeEventListener("visibilitychange", hh)
+         }
+       }), [Th, Jh]);
+       const Sh = null !== (vh = null === hh || void 0 === hh ? void 0 : hh.endsAt) && void 0 !== vh ? vh : null;
+       (0, xh.useEffect)((() => {
+         if (!Th || null === Sh) return;
+         const hh = Rh(Sh) - Date.now();
+         if (hh <= 0 || hh > mh.c) return;
+ ... (155 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L68` → after: `L422-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L422-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L422-L432) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/295.js#L68)

```diff
-       }) : yZ
+       } = hh;
+       return (0, Hh.jsxs)(vh.c, {
+         level: 2,
+         as: "span",
+         className: kh()("NewPlayerDealClock", Bh),
+         children: [(0, Hh.jsx)(nh.b, {
+           name: "hourglass"
+         }), (0, Hh.jsx)(Rh.c, {
+           toTime: bh
+         }), xh]
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L73-L159` → after: `L437-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L437-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L437-L442) · [Before (L73-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/295.js#L73-L159)

```diff
-         scope: fZ
-       } = ZZ;
-       return (0, IZ.jsx)(NZ.d, {
-         scope: fZ,
-         id: "",
-         locked: !1,
-         hidden: !0
-       })
-     }
- 
-     function uZ(ZZ) {
-       return pZ.e.getKnownKeys(ZZ)
-     }
- 
-     function qZ(ZZ) {
-       let {
- ... (71 more removed lines; see GitHub link above)
+         offered: bh,
+         needsLogin: Bh,
+         busy: xh,
+         highlight: Vh,
+         lit: Rh,
+         onBuy: nh
```

#### 9. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L162-L178` → after: `L445-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L445-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L445-L479) · [Before (L162-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/295.js#L162-L178)

```diff
-         t: rZ,
-         selectedLanguage: NZ
-       } = (0, sZ.J)();
-       if (!aZ.c && 0 === QZ.achShowcase.length) return null;
-       const IZ = (0, aZ.m)(null !== (fZ = QZ.achXp) && void 0 !== fZ ? fZ : 0);
-       return (0, gZ.jsxs)("div", {
-         className: "ProfileCardAchievements",
-         children: [aZ.c && (0, gZ.jsxs)("span", {
-           className: "ProfileCardAchievementsLevel SmallTextBold",
-           title: (0, yZ.R)(rZ, NZ.code, IZ),
-           style: {
-             color: (0, aZ.i)(IZ.level)
-           },
-           children: [(0, gZ.jsx)(GZ.d, {
-             name: "trophy"
-           }), rZ("achievements:accountLevel", {
- ... (1 more removed lines; see GitHub link above)
+         t: th
+       } = (0, Oh.D)(), {
+         pack: fh
+       } = bh, Xh = (0, Wh.h)(bh.package), Kh = th("newPlayerDeal:split", {
+         usual: fh.usualGems.toLocaleString(),
+         bonus: (fh.gems - fh.usualGems).toLocaleString()
+       });
+       return (0, Hh.jsxs)(vh.c, {
+         level: 2,
+         className: kh()("NewPlayerDealPack", {
+           NewPlayerDealPackHighlight: Vh
+         }),
+         children: [(0, Hh.jsxs)("div", {
+           className: "NewPlayerDealPackArt",
+           children: [Rh && (0, Hh.jsxs)("span", {
+             className: "NewPlayerDealPackLight",
+ ... (19 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L180-L182` → after: `L481-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L481-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L481-L505) · [Before (L180-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/295.js#L180-L182)

```diff
-         }), (0, gZ.jsx)(pZ.c, {
-           showcase: QZ.achShowcase,
-           compact: !0
+         }), (0, Hh.jsxs)("div", {
+           className: "NewPlayerDealPackText",
+           children: [(0, Hh.jsx)(oh.j, {
+             className: "NewPlayerDealPackAmount",
+             amount: fh.gems
+           }), Rh && (0, Hh.jsx)(vh.c, {
+             level: 2,
+             as: "span",
+             className: "NewPlayerDealSplit",
+             children: Kh
+           }), !Rh && (0, Hh.jsx)("span", {
+             className: "NewPlayerDealSplit",
+             children: Kh
+           })]
+         }), (0, Hh.jsx)(Zh.l, {
+           className: "NewPlayerDealBuy",
+ ... (9 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L187-L327` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L552) · [Before (L187-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/295.js#L187-L327)

```diff
-   42612: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       getPlayerAchievementsRequest: () => JZ,
-       invalidatePlayerAchievements: () => uZ,
-       prefetchPlayerAchievements: () => cZ,
-       usePlayerAchievements: () => bZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(2174),
-       GZ = QZ.n(sZ),
-       pZ = QZ(459),
-       yZ = QZ(472),
-       rZ = QZ(2379),
-       NZ = QZ(1957),
-       gZ = QZ(2195),
-       IZ = QZ(2188),
- ... (125 more removed lines; see GitHub link above)
+   39930: (hh, bh, Bh) => {
```

#### 12. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L331-L334` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L556) · [Before (L331-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/295.js#L331-L334)

```diff
-       h: () => IZ,
-       l: () => NZ,
-       p: () => pZ,
-       t: () => yZ
+       f: () => Lh
```

#### 13. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L336-L342` → after: `L558-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L558-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L558-L578) · [Before (L336-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/295.js#L336-L342)

```diff
-     var aZ = QZ(42574),
-       sZ = QZ(4775),
-       GZ = QZ(4768);
- 
-     function pZ(ZZ) {
-       return ZZ.achRecent.length > 0 || ZZ.achSets.some((ZZ => ZZ.achUnlocked > 0))
-     }
+     Bh(39926);
+     var xh = Bh(5363),
+       Vh = Bh(1950),
+       kh = Bh(5355),
+       Oh = Bh(5424),
+       vh = Bh(5489),
+       Zh = Bh(5473),
+       Rh = Bh(5390),
+       nh = Bh(1467),
+       oh = Bh(1804),
+       Wh = Bh(1388),
+       Th = Bh(1924),
+       Hh = Bh(1835),
+       th = Bh(4803),
+       fh = Bh(5300),
+       Xh = Bh(5433),
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L345-L347` → after: `L581-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L581-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L581-L586) · [Before (L345-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/295.js#L345-L347)

```diff
-       var QZ;
-       return fZ || (null !== (QZ = ZZ.achXp) && void 0 !== QZ ? QZ : 0) > 0 || pZ(ZZ)
-     }
+       return (null === hh || !(0, Kh.q)(hh)) && ((0, Vh.reportAnalyticsClick)({
+         id: "store.purchase_done",
+         value: `self:${bh.pack.packageId}`
+       }), null !== hh && (0, Kh.u)(hh), (0, Xh.t)() || ph(bh.pack.gems), !0)
+     }
+     const Yh = "newPlayerDeal";
```

#### 15. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L350-L356` → after: `L589-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L589-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L589-L592) · [Before (L350-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/295.js#L350-L356)

```diff
-       let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aZ.e;
-       const pZ = [],
-         yZ = [];
-       let rZ = 0;
-       for (const aZ of ZZ) {
-         const ZZ = QZ.getDefinition(aZ);
-         ZZ && QZ.givesClaimAt(aZ, fZ) && (QZ.isClaimableIn(aZ, []) ? (pZ.push(aZ), rZ += (0, sZ.ib)(ZZ)) : yZ.push((0, GZ.i)(aZ).scope))
+       const Bh = hh.packs[bh];
+       return void 0 === Bh ? null : {
+         pkg: Bh.package,
+         hostInput: (0, Zh.b)(Yh, null)
```

#### 16. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L358-L359` → after: `L594-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L594-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L594-L651) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/295.js#L358-L359)

```diff
-       if (0 === pZ.length && 0 === yZ.length) return null;
-       const NZ = new Set(yZ);
+     }
+ 
+     function Lh(hh, bh) {
+       const Bh = null === (0, mh.i)() && !bh;
+       (0, Zh.l)(Bh ? Qh(hh, 0) : null), (0, Zh.l)(Bh ? Qh(hh, 1) : null)
+     }
+ 
+     function ph(hh) {
+       oh.NotificationProvider.showCustomPopup({
+         body: bh => (0, lh.jsx)(dh, {
+           gems: hh,
+           close: bh
+         }),
+         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
+         disableExitButton: !0
+       })
+ ... (42 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L361-L364` → after: `L653-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L653-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L653-L695) · [Before (L361-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/295.js#L361-L364)

```diff
-         keys: pZ,
-         xp: rZ,
-         inGames: yZ.length,
-         inGameScope: 1 === NZ.size ? [...NZ][0] : null
+         purchaseUnderWay: vh,
+         notice: Zh,
+         needsLogin: Hh,
+         buyPack: function(bh, kh) {
+           (0, Kh.F)("new_player_deal.buy", (0, wh.e)(bh.arm, hh, kh.pack.packageId)), null === Th ? nh(function(hh) {
+             return {
+               sku: hh.pack.packageId,
+               tier: hh.tier,
+               amount: hh.pack.gems,
+               bonusPercent: 0,
+               package: hh.package
+             }
+           }(kh), null, Yh, {
+             followPending: !1
+           }).then((hh => {
+             ! function(hh, bh, Bh) {
+ ... (27 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L381-L503` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/295.js#L699) · [Before (L381-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/295.js#L381-L503)

```diff
-   42144: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       c: () => sZ,
-       f: () => uZ,
-       i: () => vZ,
-       m: () => IZ
-     });
-     var aZ = QZ(39965);
-     const sZ = !1,
-       GZ = 12e3,
-       pZ = 101,
-       yZ = aZ.b,
-       rZ = (() => {
-         const ZZ = (GZ / 1e3) ** (1 / (pZ - 2)),
-           fZ = 1e3 / yZ,
-           QZ = [0, 0];
- ... (107 more removed lines; see GitHub link above)
+   39926: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/296.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/296.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486)

#### 1. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/296.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/296.js#L2)

```diff
- export const ids = [294, 296];
+ export const ids = [296];
```

#### 2. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L4-L262` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/296.js#L4) · [Before (L4-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/296.js#L4-L262)

```diff
-   44922: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       GameAchievementsPanel: () => XZ,
-       default: () => MZ
-     });
-     QZ(42554);
-     var aZ = QZ(74),
-       sZ = QZ(1360),
-       GZ = QZ.n(sZ),
-       pZ = QZ(1331),
-       yZ = QZ(42574),
-       rZ = QZ(44944),
-       NZ = QZ(1509),
-       gZ = QZ(44931),
-       IZ = QZ(1581),
-       CZ = QZ(1909),
- ... (243 more removed lines; see GitHub link above)
+   39936: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/296.js` (Changed code · before: `L264` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-45ae3962ac3016c8103592b8e498f4abdf21b9b08fe7c32a00e2bcb372865486) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/296.js#L6) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/296.js#L264)

```diff
-       b: () => aZ
+       c: () => xh
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/297.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/297.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3)

#### 1. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L2)

```diff
- export const ids = [294, 297];
+ export const ids = [296, 297, 320];
```

#### 2. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L4)

```diff
-   45096: (ZZ, fZ, QZ) => {
+   42519: (hh, bh, Bh) => {
```

#### 3. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L6)

```diff
-       e: () => uZ,
+       b: () => fh,
+       c: () => Th,
```

#### 4. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L9-L11` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L10) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L9-L11)

```diff
-     QZ(44987);
-     var aZ = QZ(74),
-       sZ = QZ(1360),
+     var xh = Bh(1326),
```

#### 5. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L13-L30` → after: `L12-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L12-L18) · [Before (L13-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L13-L30)

```diff
-       pZ = QZ(1509),
-       yZ = QZ(1581),
-       rZ = QZ(42560),
-       NZ = QZ(44979),
-       gZ = QZ(42598),
-       IZ = QZ(45099),
-       CZ = QZ(1395);
- 
-     function KZ() {
-       const {
-         t: ZZ
-       } = (0, pZ.J)();
-       return (0, CZ.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: ZZ("achievements:unverifiedHint"),
-         children: ZZ("achievements:unverified")
- ... (2 more removed lines; see GitHub link above)
+       kh = Bh(5049),
+       Oh = Bh(42542),
+       vh = Bh(42566),
+       Zh = Bh(1467),
+       Rh = Bh(42527),
+       nh = Bh(42561),
+       oh = Bh(1364);
```

#### 6. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L34` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L22-L23) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L34)

```diff
-         snapshot: fZ
+         achievementKey: bh,
+         unlockedAt: Bh
```

#### 7. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L39-L66` → after: `L28-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L28-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L28-L38) · [Before (L39-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L39-L66)

```diff
-       } = (0, pZ.J)(), sZ = aZ.code, yZ = (0, IZ.g)(fZ);
-       return (0, CZ.jsxs)("div", {
-         className: "AchievementCreatorGames",
-         children: [(0, CZ.jsx)("p", {
-           className: "AchievementCreatorGamesNotice",
-           children: 0 === yZ.length ? QZ("achievements:creatorGamesEmpty") : QZ((0, gZ.V)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
-         }), yZ.map((ZZ => (0, CZ.jsxs)("section", {
-           className: GZ()("AchievementCreatorGame", {
-             Current: ZZ.current
-           }),
-           children: [(0, CZ.jsxs)("div", {
-             className: "AchievementCreatorGameHeading",
-             children: [(0, CZ.jsx)("span", {
-               className: "AchievementCreatorGameName",
-               children: ZZ.name
-             }), (0, CZ.jsx)(KZ, {}), (0, CZ.jsx)("span", {
- ... (12 more removed lines; see GitHub link above)
+       } = (0, Zh.D)(), vh = (0, kh.q)(bh), Wh = Oh.e.getDefinition(bh);
+       if (!vh || !Wh) return null;
+       const Th = null === Bh ? Wh.title : `${Wh.title}\n${xh("achievements:unlockedOn",{date:(0,nh.b)(Vh.code,Bh)})}`;
+       return (0, oh.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: Th,
+         children: (0, oh.jsx)(Rh.e, {
+           scope: vh.scope,
+           id: vh.name,
+           locked: !1
+         })
```

#### 8. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L69` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L41-L43) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L69)

```diff
-     const uZ = (0, aZ.memo)((function(ZZ) {
+ 
+     function Th(hh) {
+       var bh;
```

#### 9. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L71` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L45-L46) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L71)

```diff
-         snapshot: fZ
+         unlock: Bh,
+         onPick: xh
```

#### 10. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L75-L83` → after: `L50-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L50-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L50-L79) · [Before (L75-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L75-L83)

```diff
-       } = (0, pZ.J)();
-       return 0 === (0, IZ.g)(fZ).length ? null : (0, CZ.jsxs)("section", {
-         className: "AchievementCreatorGamesSection",
-         children: [(0, CZ.jsx)("h3", {
-           className: "AchievementCreatorGamesSectionTitle",
-           children: QZ("achievements:creatorGames")
-         }), (0, CZ.jsx)(vZ, {
-           snapshot: fZ
-         })]
+       } = (0, Zh.D)(), kh = null === Bh.achKey ? null : Oh.e.getDefinition(Bh.achKey);
+       if (null !== Bh.achKey && !kh) return null;
+       const vh = null !== Bh.achKey ? (0, oh.jsx)(Wh, {
+         achievementKey: Bh.achKey,
+         unlockedAt: Bh.achUnlockedAt
+       }) : (0, oh.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: Vh("achievements:secretTitle"),
+         children: (0, oh.jsx)(Hh, {
+           scope: Bh.achScope
+         })
+       });
+       return xh ? (0, oh.jsx)("button", {
+         type: "button",
+         className: "RecentAchievementButton",
+         "aria-label": null !== (bh = null === kh || void 0 === kh ? void 0 : kh.title) && void 0 !== bh ? bh : Vh("achievements:secretTitle"),
+ ... (14 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L85-L87` → after: `L81-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L81-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L81-L157) · [Before (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L85-L87)

```diff
-     }));
- 
-     function qZ(ZZ) {
+     }
+ 
+     function th(hh) {
+       return Oh.e.getKnownKeys(hh)
+     }
+ 
+     function fh(hh) {
+       let {
+         showcase: bh,
+         compact: Bh = !1,
+         showsEmptySlots: xh = !1,
+         onPick: kh
+       } = hh;
+       const Zh = th(bh);
+       return (0, oh.jsx)("div", {
+         className: Vh()("AchievementShowcaseBanner", {
+ ... (61 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L94-L123` → after: `L164-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L164-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L164-L178) · [Before (L94-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L94-L123)

```diff
-       } = (0, pZ.J)(), sZ = null === fZ.unlockedAt;
-       return (0, CZ.jsxs)(yZ.d, {
-         level: 2,
-         surface: sZ ? "panel" : "card",
-         className: GZ()("AchievementRow", {
-           Locked: sZ
-         }),
-         children: [(0, CZ.jsx)(rZ.d, {
-           className: "AchievementRowIcon",
-           scope: fZ.scope,
-           id: fZ.id,
-           locked: sZ
-         }), (0, CZ.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, CZ.jsx)("span", {
-             className: "AchievementRowTitle",
- ... (14 more removed lines; see GitHub link above)
+       } = (0, Vh.D)();
+       if (!xh.c && 0 === Bh.achShowcase.length) return null;
+       const oh = (0, xh.j)(null !== (bh = Bh.achXp) && void 0 !== bh ? bh : 0);
+       return (0, nh.jsxs)("div", {
+         className: "ProfileCardAchievements",
+         children: [xh.c && (0, nh.jsxs)("span", {
+           className: "ProfileCardAchievementsLevel SmallTextBold",
+           title: (0, vh.M)(Zh, Rh.code, oh),
+           style: {
+             color: (0, xh.f)(oh.level)
+           },
+           children: [(0, nh.jsx)(kh.b, {
+             name: "trophy"
+           }), Zh("achievements:accountLevel", {
+             level: oh.level.toLocaleString(Rh.code)
```

#### 13. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L129-L147` → after: `L187-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L187-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L187-L270) · [Before (L129-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L129-L147)

```diff
-   44994: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       e: () => rZ,
-       f: () => yZ
-     });
-     var aZ = QZ(4775),
-       sZ = QZ(1509),
-       GZ = QZ(42598),
-       pZ = QZ(1395);
- 
-     function yZ(ZZ) {
-       return `AchievementDifficulty-${ZZ}`
-     }
- 
-     function rZ(ZZ) {
-       let {
- ... (3 more removed lines; see GitHub link above)
+   42568: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       getPlayerAchievementsRequest: () => lh,
+       invalidatePlayerAchievements: () => th,
+       prefetchPlayerAchievements: () => Ch,
+       usePlayerAchievements: () => ih
+     });
+     var xh = Bh(52),
+       Vh = Bh(2185),
+       kh = Bh.n(Vh),
+       Oh = Bh(395),
+       vh = Bh(419),
+       Zh = Bh(2419),
+       Rh = Bh(1965),
+       nh = Bh(2198),
+       oh = Bh(2192),
+ ... (68 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L149-L202` → after: `L272-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L272-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L272-L308) · [Before (L149-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L149-L202)

```diff
-         t: rZ
-       } = (0, sZ.J)(), NZ = aZ.f.indexOf(fZ) + 1;
-       return (0, pZ.jsxs)("span", {
-         className: `AchievementDifficultyPips ${yZ(fZ)}`,
-         children: [(0, pZ.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: aZ.f.map(((ZZ, fZ) => (0, pZ.jsx)("span", {
-             className: fZ < NZ ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, ZZ)))
-         }), (0, pZ.jsx)("span", {
-           className: QZ ? "AchievementDifficultyLabel" : "VisuallyHidden",
-           children: (0, GZ.n)(rZ, fZ)
-         })]
-       })
-     }
- ... (38 more removed lines; see GitHub link above)
+         userContext: bh,
+         isUserContextUpdating: Bh
+       } = (0, Wh.e)(), Vh = null === hh || void 0 === hh ? void 0 : hh.playerUrlId, kh = null === hh || void 0 === hh ? void 0 : hh.playerLowerCaseName, Oh = null === hh || void 0 === hh ? void 0 : hh.achScope, vh = null === hh || void 0 === hh ? void 0 : hh.achAll, Zh = hh && fh … [truncated]
+         key: null,
+         userContext: null,
+         state: {
+           status: "loading"
+         }
+       }), [oh, Th] = (0, xh.useState)(0);
+       return (0, xh.useEffect)((() => {
+         const hh = () => {
+           Th((hh => hh + 1))
+         };
+         return Hh.add(hh), () => {
+           Hh.delete(hh)
+         }
+ ... (21 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L205-L209` → after: `L311-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L311-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L311-L324) · [Before (L205-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L205-L209)

```diff
-         }), (0, pZ.jsx)("span", {
-           className: "AchievementProgressLabel",
-           children: NZ
-         })]
-       })
+         })).catch((Bh => {
+           console.error("Failed to load player achievements", Bh), hh && nh({
+             key: Zh,
+             userContext: bh,
+             state: {
+               status: "failed"
+             }
+           })
+         })), () => {
+           hh = !1
+         }
+       }), [Zh, Bh, bh, oh]), Rh.key === Zh ? Rh.state : {
+         status: "loading"
+       }
```

#### 16. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L212-L265` → after: `L327-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L327-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L327-L342) · [Before (L212-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L212-L265)

```diff
-   55086: (ZZ, fZ, QZ) => {
-     QZ.r(fZ), QZ.d(fZ, {
-       default: () => FZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(481),
-       GZ = QZ(20),
-       pZ = QZ(1364),
-       yZ = QZ(1381),
-       rZ = QZ(44959),
-       NZ = QZ(2158),
-       gZ = QZ(44962);
- 
-     function IZ(ZZ) {
-       switch (ZZ.kind) {
-         case "unlock":
- ... (38 more removed lines; see GitHub link above)
+   42577: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       b: () => Wh,
+       d: () => Zh,
+       e: () => oh,
+       f: () => Rh,
+       h: () => Oh,
+       l: () => vh
+     });
+     var xh = Bh(42542),
+       Vh = Bh(5052),
+       kh = Bh(5049);
+ 
+     function Oh(hh) {
+       return hh.achRecent.length > 0 || hh.achSets.some((hh => hh.achUnlocked > 0))
+     }
```

#### 17. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L269-L290` → after: `L346-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L346-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L346-L356) · [Before (L269-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L269-L290)

```diff
-       const aZ = null !== (QZ = (0, qZ.e)(fZ.companions, ZZ)) && void 0 !== QZ ? QZ : null,
-         sZ = (0, MZ.d)(fZ, ZZ);
-       if (sZ) {
-         const {
-           scope: fZ,
-           id: QZ,
-           title: GZ,
-           description: pZ,
-           gameName: yZ
-         } = sZ;
-         return {
-           key: ZZ,
-           scope: fZ,
-           id: QZ,
-           title: GZ,
-           description: pZ,
- ... (6 more removed lines; see GitHub link above)
+       return bh || (null !== (Bh = hh.achXp) && void 0 !== Bh ? Bh : 0) > 0 || Oh(hh)
+     }
+ 
+     function Zh(hh, bh) {
+       let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xh.e;
+       const Oh = [],
+         vh = [];
+       let Zh = 0;
+       for (const xh of hh) {
+         const hh = Bh.getDefinition(xh);
+         hh && Bh.givesClaimAt(xh, bh) && (Bh.isClaimableIn(xh, []) ? (Oh.push(xh), Zh += (0, Vh.mb)(hh)) : vh.push((0, kh.q)(xh).scope))
```

#### 18. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L292-L333` → after: `L358-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L358-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L358-L364) · [Before (L292-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L292-L333)

```diff
-       const GZ = (0, zZ.i)(ZZ),
-         pZ = hZ.e.getDefinition(ZZ);
-       return GZ && pZ ? {
-         key: ZZ,
-         scope: GZ.scope,
-         id: GZ.name,
-         title: pZ.title,
-         description: pZ.description,
-         difficulty: (0, oZ.T)(pZ),
-         claimXp: (0, oZ.ib)(pZ),
-         reward: hZ.e.getReward(ZZ),
-         creatorGameName: null,
-         companion: aZ
-       } : (console.warn(`No achievement ${ZZ} to announce`), null)
-     }
- 
- ... (26 more removed lines; see GitHub link above)
+       if (0 === Oh.length && 0 === vh.length) return null;
+       const Rh = new Set(vh);
+       return {
+         keys: Oh,
+         xp: Zh,
+         inGames: vh.length,
+         inGameScope: 1 === Rh.size ? [...Rh][0] : null
```

#### 19. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L335-L643` → after: `L366-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L366-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L366-L378) · [Before (L335-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L335-L643)

```diff
-       const yZ = function(ZZ, fZ, QZ, aZ) {
-           const sZ = QZ.filter((ZZ => aZ.unclaimed.includes(ZZ.key)));
-           let GZ = 0;
-           for (const NZ of sZ) GZ += NZ.claimXp;
-           const pZ = ZZ => aZ.rewardScopes.includes(ZZ.scope),
-             [yZ] = sZ;
-           if (1 === sZ.length && yZ.reward && !pZ(yZ)) return (0, eZ.L)(ZZ, fZ, GZ, [yZ.reward], yZ.scope);
-           const rZ = (0, gZ.h)(sZ.map((ZZ => pZ(ZZ) ? ZZ.reward : null)));
-           return (0, eZ.L)(ZZ, fZ, GZ, rZ, null)
-         }(ZZ, fZ, aZ, sZ),
-         rZ = GZ && null !== yZ ? ZZ("achievements:toastToClaim", {
-           what: yZ
-         }) : yZ;
-       if ("backfill" === QZ.kind) return {
-         name: (0, eZ.H)(ZZ, fZ, QZ.backfill.scope, QZ.backfill.keys),
-         happened: null,
- ... (293 more removed lines; see GitHub link above)
+     }
+ 
+     function Rh(hh) {
+       return hh.achSets.filter((hh => hh.achScope !== Vh.qb && hh.achUnlocked > 0)).sort(((hh, bh) => bh.achUnlocked - hh.achUnlocked || bh.achUnlocked / bh.achTotal - hh.achUnlocked / hh.achTotal))
+     }
+     const nh = 4;
+ 
+     function oh(hh) {
+       return hh > nh + 1 ? nh : hh
+     }
+ 
+     function Wh(hh) {
+       return hh.achRecent.filter((bh => null === bh.achKey || !hh.achShowcase.includes(bh.achKey)))
```

#### 20. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L646` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L381) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L646)

```diff
-   44955: (ZZ, fZ, QZ) => {
+   42090: (hh, bh, Bh) => {
```

#### 21. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L650-L672` → after: `L385-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L385-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L385-L469) · [Before (L650-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L650-L672)

```diff
-       g: () => KZ
-     });
-     var aZ = QZ(74),
-       sZ = QZ(44959);
- 
-     function GZ(ZZ) {
-       let {
-         achRarities: fZ
-       } = ZZ;
-       return new Map(Object.entries(fZ).map((ZZ => {
-         let [fZ, {
-           achPercent: QZ,
-           achTier: aZ
-         }] = ZZ;
-         return [fZ, {
-           percent: QZ,
- ... (7 more removed lines; see GitHub link above)
+       f: () => Hh,
+       j: () => oh
+     });
+     var xh = Bh(39936);
+     const Vh = !1,
+       kh = 12e3,
+       Oh = 101,
+       vh = xh.c,
+       Zh = (() => {
+         const hh = (kh / 1e3) ** (1 / (Oh - 2)),
+           bh = 1e3 / vh,
+           Bh = [0, 0];
+         for (let xh = 2; xh <= Oh; xh++) Bh.push(Bh[xh - 1] + Math.round(bh * hh ** (xh - 2)) * vh);
+         return Bh
+       })();
+ 
+ ... (69 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L675-L683` → after: `L472-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L472-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L472-L485) · [Before (L675-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L675-L683)

```diff
-       const [ZZ, fZ] = (0, aZ.useState)((() => sZ.achievementClientState.getSnapshot()));
-       return (0, aZ.useEffect)((() => (fZ(sZ.achievementClientState.getSnapshot()), sZ.achievementClientState.subscribe((() => {
-         fZ(sZ.achievementClientState.getSnapshot())
-       })))), []), ZZ
-     }
-     const gZ = new class {
-       constructor(ZZ) {
-         let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
-         this.fetchRarities = ZZ, this.now = fZ, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
+       return {
+         unlocks: (0, xh.f)(),
+         claims: (0, xh.f)(),
+         counters: (0, xh.f)(),
+         modesPlayed: [],
+         showcase: [],
+         showcaseChosenAt: 0,
+         creatorGames: [],
+         seeds: (0, xh.f)(),
+         companions: (0, xh.f)(),
+         announcedOutOfGame: [],
+         allowanceFullAt: (0, xh.f)(),
+         schema: oh,
+         unknownFields: (0, xh.f)()
```

#### 23. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L685-L728` → after: `L487-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L487-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L487-L495) · [Before (L685-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L685-L728)

```diff
-       get() {
-         return this.rarities
-       }
-       subscribe(ZZ) {
-         return this.listeners.add(ZZ), () => {
-           this.listeners.delete(ZZ)
-         }
-       }
-       load() {
-         const ZZ = this.now();
-         this.mocked || this.fetching || null !== this.fetchedAtMs && ZZ - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = ZZ, this.fetchRarities().then((ZZ => {
-           this.mocked || this.set(GZ(ZZ))
-         }), (ZZ => {
-           console.error("Failed to load achievement rarities", ZZ)
-         })).finally((() => {
-           this.fetching = !1
- ... (28 more removed lines; see GitHub link above)
+     }
+ 
+     function Th(hh) {
+       const bh = new Set(hh.filter((hh => {
+           var bh;
+           return "string" === typeof hh && (null === (bh = (0, Vh.q)(hh)) || void 0 === bh ? void 0 : bh.scope) === kh.qb
+         }))),
+         Bh = Oh.f.filter((hh => bh.has(hh)));
+       return [...new Set([...Bh, ...bh])].slice(0, nh)
```

#### 24. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L731` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L498) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L731)

```diff
-   45114: (ZZ, fZ, QZ) => {
+   39936: (hh, bh, Bh) => {
```

#### 25. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L733-L828` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L500) · [Before (L733-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L733-L828)

```diff
-       e: () => yZ,
-       i: () => pZ,
-       k: () => GZ
-     });
-     const aZ = 5e3;
-     let sZ = null;
- 
-     function GZ(ZZ) {
-       sZ = {
-         key: ZZ,
-         atMs: performance.now()
-       }
-     }
- 
-     function pZ() {
-       return sZ && performance.now() - sZ.atMs < aZ ? sZ.key : null
- ... (80 more removed lines; see GitHub link above)
+       c: () => xh
```

#### 26. `bundles/bloxd.io/chunks/js/297.js` (Changed code · before: `L831-L832` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-d08d5796a41d67a200b71ba909a28b419d1cff443465172c429eb85ca3dc6ee3) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/297.js#L503) · [Before (L831-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/297.js#L831-L832)

```diff
-   },
-   44987: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/298.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/298.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89)

#### 1. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/298.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/298.js#L2)

```diff
- export const ids = [298];
+ export const ids = [296, 298];
```

#### 2. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L4` → after: `L4-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L4-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/298.js#L4-L262) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/298.js#L4)

```diff
-   40074: (ZZ, fZ, QZ) => {
+   44867: (hh, bh, Bh) => {
+     Bh.r(bh), Bh.d(bh, {
+       GameAchievementsPanel: () => Jh,
+       default: () => Ih
+     });
+     Bh(42515);
+     var xh = Bh(52),
+       Vh = Bh(1326),
+       kh = Bh.n(Vh),
+       Oh = Bh(1305),
+       vh = Bh(42542),
+       Zh = Bh(44881),
+       Rh = Bh(1467),
+       nh = Bh(44869),
+       oh = Bh(1546),
+       Wh = Bh(1924),
+ ... (243 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L6-L7` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/298.js#L264) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/298.js#L6-L7)

```diff
-       c: () => sZ,
-       g: () => GZ
+       c: () => xh
```

#### 4. `bundles/bloxd.io/chunks/js/298.js` (Changed code · before: `L9-L458` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-b0212652d46ea5e56e0283bcc5d5e736f4f602a47c5e52aae21e1ef0ae7f0c89) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/298.js#L266) · [Before (L9-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/298.js#L9-L458)

```diff
-     var aZ = QZ(6689);
- 
-     function sZ() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const ZZ = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const fZ = new BroadcastChannel(aZ.i);
-         fZ.postMessage({
-           stored: ZZ
-         }), fZ.close()
-       } catch {
-         return null
-       }
-       return ZZ
-     }
- 
- ... (434 more removed lines; see GitHub link above)
+     const xh = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/299.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/299.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8)

#### 1. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/299.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/299.js#L2)

```diff
- export const ids = [299];
+ export const ids = [296, 299];
```

#### 2. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L4` → after: `L4-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L4-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/299.js#L4-L212) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/299.js#L4)

```diff
-   40076: (ZZ, fZ, QZ) => {
+   45009: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => th,
+       i: () => Th
+     });
+     Bh(44905);
+     var xh = Bh(52),
+       Vh = Bh(1326),
+       kh = Bh.n(Vh),
+       Oh = Bh(1467),
+       vh = Bh(1546),
+       Zh = Bh(42527),
+       Rh = Bh(44902),
+       nh = Bh(42561),
+       oh = Bh(45012),
+       Wh = Bh(1364);
+ ... (193 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L6-L9` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/299.js#L214) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/299.js#L6-L9)

```diff
-       packDisplayName: () => uZ,
-       packModelMessage: () => qZ,
-       packModelSummary: () => hZ,
-       refusedPackModels: () => zZ
+       default: () => Gh
```

#### 4. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L11-L21` → after: `L216-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L216-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/299.js#L216-L762) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/299.js#L11-L21)

```diff
-     var aZ = QZ(6615),
-       sZ = QZ(6619);
-     const GZ = "DRACO",
-       pZ = 0,
-       yZ = 1,
-       rZ = 0,
-       NZ = 1,
-       gZ = 32768;
- 
-     function IZ(ZZ) {
-       const fZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength);
+     var xh = Bh(52),
+       Vh = Bh(429),
+       kh = Bh(19),
+       Oh = Bh(1334),
+       vh = Bh(1342),
+       Zh = Bh(44890),
+       Rh = Bh(2150),
+       nh = Bh(44892);
+ 
+     function oh(hh) {
+       switch (hh.kind) {
+         case "unlock":
+           return [hh.event.key];
+         case "moreUnlocks":
+           return hh.events.map((hh => hh.key));
+         case "backfill":
+ ... (531 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L23-L36` → after: `L764-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L764-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/299.js#L764-L793) · [Before (L23-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/299.js#L23-L36)

```diff
-       const aZ = () => {
-           if (QZ >= ZZ.byteLength) throw new RangeError("past the stream");
-           return ZZ[QZ++]
-         },
-         sZ = () => {
-           if (QZ + 4 > ZZ.byteLength) throw new RangeError("past the stream");
-           const aZ = fZ.getUint32(QZ, !0);
-           return QZ += 4, aZ
-         },
-         IZ = () => {
-           let ZZ = 0;
-           for (let fZ = 0; fZ < 35; fZ += 7) {
-             const QZ = aZ();
-             if (ZZ += (127 & QZ) * 2 ** fZ, 0 === (128 & QZ)) return ZZ
+       for (const kh in hh.unlocks) {
+         var Vh;
+         (null === (Vh = (0, xh.q)(kh)) || void 0 === Vh ? void 0 : Vh.scope) === bh && Bh++
+       }
+       return Bh
+     }
+ 
+     function kh(hh) {
+       const {
+         creatorSet: bh
+       } = hh, Bh = [];
+       if (bh) {
+         const {
+           scope: kh,
+           name: Oh
+         } = bh.game, vh = bh.achievements.map((bh => {
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L38-L152` → after: `L795-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L795-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/299.js#L795-L812) · [Before (L38-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/299.js#L38-L152)

```diff
-           throw new RangeError("varint too long")
-         };
-       try {
-         for (let ZZ = 0; ZZ < GZ.length; ZZ++)
-           if (aZ() !== GZ.charCodeAt(ZZ)) return null;
-         const fZ = aZ(),
-           CZ = aZ(),
-           KZ = aZ(),
-           vZ = aZ(),
-           uZ = aZ() | aZ() << 8;
-         if (2 !== fZ) return null;
-         0 !== (uZ & gZ) && function(ZZ, fZ, QZ) {
-           const aZ = () => {
-               fZ(QZ())
-             },
-             sZ = () => {
- ... (99 more removed lines; see GitHub link above)
+         }));
+         Bh.push({
+           scope: kh,
+           name: Oh,
+           current: !0,
+           unlocked: Vh(hh, kh),
+           total: vh.length,
+           achievements: [...vh.filter((hh => null !== hh.unlockedAt)), ...vh.filter((hh => null === hh.unlockedAt))]
+         })
+       }
+       for (const xh of hh.creatorGames) xh.scope !== (null === bh || void 0 === bh ? void 0 : bh.game.scope) && Bh.push({
+         scope: xh.scope,
+         name: xh.name,
+         current: !1,
+         unlocked: Vh(hh, xh.scope),
+         total: null,
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/299.js` (Changed code · before: `L157-L163` → after: `L817-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-303a93c84060ace13cd882d4e0a29b1e2bd8a511f222b179bc76f58ef9fbd0a8) · [After (L817-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/299.js#L817-L832) · [Before (L157-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/299.js#L157-L163)

```diff
-       const QZ = Object.keys(fZ);
-       if (0 === QZ.length) return null;
-       if (1 === QZ.length) return qZ(ZZ, QZ[0], fZ[QZ[0]]);
-       const aZ = QZ.map((ZZ => `"${ZZ}" ${fZ[ZZ]}`)).join("; ");
-       return `Texture pack "${ZZ}": ${QZ.length} models were not loaded (${aZ}). The default models are used instead.`
-     }
-   }
+       const Bh = (0, xh.q)(bh);
+       if (!Bh || !(0, xh.m)(Bh.scope)) return null;
+       const [Vh] = kh(hh), Oh = null !== Vh && void 0 !== Vh && Vh.current && Vh.scope === Bh.scope ? Vh.achievements.find((hh => hh.key === bh)) : void 0;
+       return Oh ? {
+         ...Oh,
+         gameName: Vh.name
+       } : null
+     }
+   },
+   39936: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => xh
+     });
+     const xh = 10
+   },
+   44905: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/300.js` (vulf6.a745cd61 → vzkonn.8dead62b)

- **File**: `bundles/bloxd.io/chunks/js/300.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008)

#### 1. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L5` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L4-L10) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L5)

```diff
-   43296: (ZZ, fZ, QZ) => {
+   40017: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       e: () => Vh,
+       h: () => kh
+     });
+     var xh = Bh(6768);
+ 
```

#### 2. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L7` → after: `L12-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L12-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L12-L22) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L7)

```diff
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const hh = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const bh = new BroadcastChannel(xh.n);
+         bh.postMessage({
+           stored: hh
+         }), bh.close()
+       } catch {
+         return null
+       }
+       return hh
```

#### 3. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L11` → after: `L26-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L26-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L26-L47) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L11)

```diff
-       return ZZ instanceof Uint8Array && (!aZ() || !Buffer.isBuffer(ZZ))
+       const bh = "object" === typeof hh && null !== hh ? hh.stored : null;
+       return "string" === typeof bh ? bh : null
+     }
+   },
+   40010: (hh, bh, Bh) => {
+     Bh.d(bh, {
+       c: () => Oh,
+       e: () => Vh,
+       g: () => kh
+     });
+     var xh = Bh(6768);
+     async function Vh(hh, bh, Bh) {
+       let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
+       const kh = Oh(await hh.getItem(xh.h, bh));
+       if (null === kh || Vh()) return null;
+       const vh = await hh.getItem(xh.l, bh);
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L15` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L51-L53) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L15)

```diff
-       return ZZ instanceof ArrayBuffer
+       return (0, xh.w)() ? Promise.resolve(null) : Vh(hh, !1, (hh => {
+         console.error("Error removing temporary texture pack: ", hh)
+       }), xh.w)
```

#### 5. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L19-L37` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L57-L59) · [Before (L19-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L19-L37)

```diff
-       return !!aZ() && Buffer.isBuffer(ZZ)
-     }
-     var yZ = QZ(43301).d,
-       rZ = QZ(43303).c,
-       NZ = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     fZ.c = function(ZZ) {
-       if (!sZ(ZZ) && !GZ(ZZ) && !pZ(ZZ)) throw new TypeError(NZ);
-       var fZ = !1,
-         QZ = !1;
-       sZ(ZZ) ? fZ = !0 : GZ(ZZ) && (QZ = !0, ZZ = new Uint8Array(ZZ));
-       var aZ, yZ, gZ, IZ = new rZ(ZZ),
-         CZ = IZ.maxCompressedLength();
-       if (fZ ? (aZ = new Uint8Array(CZ), gZ = IZ.compressToBuffer(aZ)) : QZ ? (aZ = new ArrayBuffer(CZ), yZ = new Uint8Array(aZ), gZ = IZ.compressToBuffer(yZ)) : (aZ = Buffer.alloc(CZ), gZ = IZ.compressToBuffer(aZ)), !aZ.slice) {
-         var KZ = new Uint8Array(Array.prototype.slice.call(aZ, 0, gZ));
-         if (fZ) return KZ;
-         if (QZ) return KZ.buffer;
- ... (3 more removed lines; see GitHub link above)
+       if ("object" !== typeof hh || null === hh) return null;
+       const bh = hh.metaData;
+       return "object" !== typeof bh || null === bh || "string" !== typeof bh.id ? null : hh
```

#### 6. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L40-L48` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L62-L64) · [Before (L40-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L40-L48)

```diff
-   43303: (ZZ, fZ) => {
-     var QZ = new Array(15);
- 
-     function aZ(ZZ, fZ) {
-       return 506832829 * ZZ >>> fZ
-     }
- 
-     function sZ(ZZ, fZ) {
-       return ZZ[fZ] + (ZZ[fZ + 1] << 8) + (ZZ[fZ + 2] << 16) + (ZZ[fZ + 3] << 24)
+   56081: (hh, bh, Bh) => {
+     function xh(hh) {
+       return null === hh.gameSource ? "player" : "customGame"
```

#### 7. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L51-L52` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L74-L75) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L51-L52)

```diff
-     function GZ(ZZ, fZ, QZ) {
-       return ZZ[fZ] === ZZ[QZ] && ZZ[fZ + 1] === ZZ[QZ + 1] && ZZ[fZ + 2] === ZZ[QZ + 2] && ZZ[fZ + 3] === ZZ[QZ + 3]
+     function kh(hh) {
+       return "" === hh || "string" === typeof hh && Vh.test(hh)
```

#### 8. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L55-L61` → after: `L78-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L78-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L78-L89) · [Before (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L55-L61)

```diff
-     function pZ(ZZ, fZ, QZ, aZ, sZ) {
-       return QZ <= 60 ? (aZ[sZ] = QZ - 1 << 2, sZ += 1) : QZ < 256 ? (aZ[sZ] = 240, aZ[sZ + 1] = QZ - 1, sZ += 2) : (aZ[sZ] = 244, aZ[sZ + 1] = QZ - 1 & 255, aZ[sZ + 2] = QZ - 1 >>> 8, sZ += 3),
-         function(ZZ, fZ, QZ, aZ, sZ) {
-           var GZ;
-           for (GZ = 0; GZ < sZ; GZ++) QZ[aZ + GZ] = ZZ[fZ + GZ]
-         }(ZZ, fZ, aZ, sZ, QZ), sZ + QZ
-     }
+     function Oh(hh) {
+       return "object" === typeof hh && null !== hh && ("earth" === hh.type || Object.entries(hh).every((hh => {
+         let [bh, Bh] = hh;
+         return "type" === bh || kh(Bh)
+       })))
+     }
+     const vh = /(?:src|image|image-set|cross-fade)\(/i,
+       Zh = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
+       Rh = /url\(/gi,
+       nh = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
+       oh = new Set([...nh.map((hh => new URL(hh).origin)), "https://fonts.gstatic.com"]),
+       Wh = new Set(["https://i.imgur.com/MEcjBFQ.png"]);
```

#### 9. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L63-L64` → after: `L91-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L91-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L91-L110) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L63-L64)

```diff
-     function yZ(ZZ, fZ, QZ, aZ) {
-       return aZ < 12 && QZ < 2048 ? (ZZ[fZ] = 1 + (aZ - 4 << 2) + (QZ >>> 8 << 5), ZZ[fZ + 1] = 255 & QZ, fZ + 2) : (ZZ[fZ] = 2 + (aZ - 1 << 2), ZZ[fZ + 1] = 255 & QZ, ZZ[fZ + 2] = QZ >>> 8, fZ + 3)
+     function Th(hh) {
+       var bh, Bh;
+       if (hh.includes("\\") || vh.test(hh)) return !0;
+       const xh = [...hh.matchAll(Zh)];
+       return xh.length !== (null !== (bh = null === (Bh = hh.match(Rh)) || void 0 === Bh ? void 0 : Bh.length) && void 0 !== bh ? bh : 0) || !xh.every((hh => {
+         var bh, Bh, xh;
+         let {
+           groups: Vh
+         } = hh;
+         return function(hh) {
+           try {
+             return nh.every((bh => {
+               const Bh = new URL(hh, bh);
+               return "data:" === Bh.protocol || oh.has(Bh.origin) || Wh.has(Bh.href)
+             }))
+           } catch {
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L67-L69` → after: `L113-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L113-L117) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L67-L69)

```diff
-     function rZ(ZZ, fZ, QZ, aZ) {
-       for (; aZ >= 68;) fZ = yZ(ZZ, fZ, QZ, 64), aZ -= 64;
-       return aZ > 64 && (fZ = yZ(ZZ, fZ, QZ, 60), aZ -= 60), yZ(ZZ, fZ, QZ, aZ)
+     function Hh(hh) {
+       var bh, Bh, xh, Vh, vh, Zh, Rh;
+       const nh = [...Object.values(null !== (bh = hh.textureOverrides) && void 0 !== bh ? bh : {}), ...Object.values(null !== (Bh = hh.modelOverrides) && void 0 !== Bh ? Bh : {})],
+         oh = [...Object.values(null !== (xh = null === (Vh = hh.customCss) || void 0 === Vh ? void 0 : Vh.fontFaces) && void 0 !== xh ? xh : {}), ...Object.values(null !== (vh = null === (Zh = hh.customCss) || void 0 === Zh ? void 0 : Zh.classStyles) && void 0 !== vh ? vh : {})]. … [truncated]
+       return !nh.every(kh) || !Object.values(null !== (Rh = hh.skyBoxes) && void 0 !== Rh ? Rh : {}).every(Oh) || oh.some((hh => "string" === typeof hh && Th(hh)))
```

#### 11. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L72-L103` → after: `L120-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L120-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L120-L135) · [Before (L72-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L72-L103)

```diff
-     function NZ(ZZ, fZ, yZ, NZ, gZ) {
-       for (var IZ = 1; 1 << IZ <= yZ && IZ <= 14;) IZ += 1;
-       var CZ = 32 - (IZ -= 1);
-       "undefined" === typeof QZ[IZ] && (QZ[IZ] = new Uint16Array(1 << IZ));
-       var KZ, vZ = QZ[IZ];
-       for (KZ = 0; KZ < vZ.length; KZ++) vZ[KZ] = 0;
-       var uZ, qZ, zZ, hZ, oZ, nZ, JZ, cZ, bZ, AZ, WZ = fZ + yZ,
-         SZ = fZ,
-         LZ = fZ,
-         eZ = !0;
-       if (yZ >= 15)
-         for (uZ = WZ - 15, zZ = aZ(sZ(ZZ, fZ += 1), CZ); eZ;) {
-           nZ = 32, hZ = fZ;
-           do {
-             if (qZ = zZ, JZ = nZ >>> 5, nZ += 1, hZ = (fZ = hZ) + JZ, fZ > uZ) {
-               eZ = !1;
- ... (16 more removed lines; see GitHub link above)
+     function th(hh, bh) {
+       if (null === hh || "player" === bh || !Hh(hh)) return hh;
+       const Bh = {
+         ...hh
+       };
+       return hh.textureOverrides && (Bh.textureOverrides = Xh(hh.textureOverrides, kh, "texture")), hh.modelOverrides && (Bh.modelOverrides = Xh(hh.modelOverrides, kh, "model")), hh.skyBoxes && (Bh.skyBoxes = Xh(hh.skyBoxes, Oh, "sky")), hh.customCss && (Bh.customCss = function(h … [truncated]
+         const bh = hh => Xh(hh, (hh => "string" === typeof hh && !Th(hh)), "CSS"),
+           {
+             fontFaces: Bh,
+             classStyles: xh
+           } = fh(hh) ? hh : {},
+           Vh = {};
+         for (const [kh, Oh] of Object.entries(fh(xh) ? xh : {})) Vh[kh] = bh(Oh);
+         return {
+           fontFaces: (Array.isArray(Bh) ? Bh : []).map(bh),
+           classStyles: Vh
```

#### 12. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L105` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L137) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L105)

```diff
-       return LZ < WZ && (gZ = pZ(ZZ, LZ, WZ - LZ, NZ, gZ)), gZ
+       }(hh.customCss)), Bh
```

#### 13. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L109-L133` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L141) · [Before (L109-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L109-L133)

```diff
-       this.array = ZZ
-     }
-     gZ.prototype.maxCompressedLength = function() {
-       var ZZ = this.array.length;
-       return 32 + ZZ + Math.floor(ZZ / 6)
-     }, gZ.prototype.compressToBuffer = function(ZZ) {
-       var fZ, QZ = this.array,
-         aZ = QZ.length,
-         sZ = 0,
-         GZ = 0;
-       for (GZ = function(ZZ, fZ, QZ) {
-           do {
-             fZ[QZ] = 127 & ZZ, (ZZ >>>= 7) > 0 && (fZ[QZ] += 128), QZ += 1
-           } while (ZZ > 0);
-           return QZ
-         }(aZ, ZZ, GZ); sZ < aZ;) GZ = NZ(QZ, sZ, fZ = Math.min(aZ - sZ, 65536), ZZ, GZ), sZ += fZ;
- ... (9 more removed lines; see GitHub link above)
+       return "object" === typeof hh && null !== hh && !Array.isArray(hh)
```

#### 14. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L136-L198` → after: `L144-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L144-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L144-L155) · [Before (L136-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L136-L198)

```diff
-     function sZ(ZZ, fZ, QZ, aZ) {
-       var sZ;
-       for (sZ = 0; sZ < aZ; sZ++) ZZ[fZ + sZ] = ZZ[fZ - QZ + sZ]
-     }
- 
-     function GZ(ZZ) {
-       this.array = ZZ, this.pos = 0
-     }
-     GZ.prototype.readUncompressedLength = function() {
-       for (var ZZ, fZ, QZ = 0, aZ = 0; aZ < 32 && this.pos < this.array.length;) {
-         if (ZZ = this.array[this.pos], this.pos += 1, (fZ = 127 & ZZ) << aZ >>> aZ !== fZ) return -1;
-         if (QZ |= fZ << aZ, ZZ < 128) return QZ;
-         aZ += 7
-       }
-       return -1
-     }, GZ.prototype.uncompressToBuffer = function(ZZ) {
- ... (47 more removed lines; see GitHub link above)
+     function Xh(hh, bh, Bh) {
+       const xh = Object.entries(fh(hh) ? hh : {}),
+         Vh = xh.filter((hh => {
+           let [, Bh] = hh;
+           return !bh(Bh)
+         }));
+       if (Vh.length > 0) {
+         const hh = Vh.map((hh => {
+           let [bh] = hh;
+           return bh
+         }));
+         console.warn(`Ignoring a custom game texture pack's ${Bh} files that name another site: ${hh.join(", ")}`)
```

#### 15. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L202` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L163) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L202)

```diff
-   43439: (ZZ, fZ, QZ) => {
+   56090: (hh, bh, Bh) => {
```

#### 16. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L310-L313` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L185) · [Before (L310-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L310-L313)

```diff
-         this.bytes = ZZ, this.pos = 0
-       }
-       seekToByte(ZZ) {
-         this.pos = 8 * ZZ
+         this.host = hh, this.ready = void 0, this.state = Th, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L315-L320` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L187-L190) · [Before (L315-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L315-L320)

```diff
-       readBit() {
-         const ZZ = Math.floor(this.pos / 8),
-           fZ = this.bytes[ZZ] ?? 0,
-           QZ = 7 - (7 & this.pos),
-           aZ = (fZ & 1 << QZ) >> QZ;
-         return this.pos++, aZ
+       readyWithin(hh) {
+         return Promise.race([this.ready, new Promise((bh => {
+           setTimeout(bh, hh)
+         }))])
```

#### 18. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L322-L326` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L192-L193) · [Before (L322-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L322-L326)

```diff
-       readBits(ZZ) {
-         if (1 === ZZ) return this.readBit();
-         let fZ = 0;
-         for (let QZ = 0; QZ < ZZ; QZ++) fZ <<= 1, fZ |= this.readBit();
-         return fZ
+       current() {
+         return this.state
```

#### 19. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L328-L334` → after: `L195-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L195-L198) · [Before (L328-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L328-L334)

```diff
-       writeBits(ZZ, fZ) {
-         const QZ = this.pos + ZZ;
-         for (let aZ = this.pos; aZ < QZ; aZ++) {
-           const ZZ = Math.floor(aZ / 8);
-           let sZ = this.bytes[ZZ];
-           const GZ = 7 - (7 & aZ);
-           sZ &= ~(1 << GZ), sZ |= (fZ & 1 << QZ - aZ - 1) >> QZ - aZ - 1 << GZ, this.bytes[ZZ] = sZ
+       playerState() {
+         return {
+           pack: this.playerPack,
+           gameSource: null
```

#### 20. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L338-L342` → after: `L201-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L201-L204) · [Before (L338-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L338-L342)

```diff
-       copyBits(ZZ, fZ) {
-         let QZ = 0;
-         for (; QZ < ZZ - 7; QZ += 8) this.writeBits(8, fZ.readBits(8));
-         const aZ = ZZ - QZ;
-         aZ > 0 && this.writeBits(aZ, fZ.readBits(aZ))
+       onPlayerPackChange(hh) {
+         return this.ownListeners.add(hh), () => {
+           this.ownListeners.delete(hh)
+         }
```

#### 21. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L344-L348` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L206-L207) · [Before (L344-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L344-L348)

```diff
-       readAlignedByte() {
-         if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
-         const ZZ = this.pos / 8,
-           fZ = this.bytes[ZZ] ?? 0;
-         return this.pos += 8, fZ
+       isUsingCustomGameTexturePack(hh) {
+         return (0, oh.h)(this.state, hh)
```

#### 22. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L350-L351` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L209-L210) · [Before (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L350-L351)

```diff
-       skipBits(ZZ) {
-         this.pos += ZZ
+       setGamePackConfirm(hh) {
+         this.confirmGamePack = hh
```

#### 23. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L353-L354` → after: `L212-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L212-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L212-L217) · [Before (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L353-L354)

```diff
-       getBitsLeft() {
-         return 8 * this.bytes.length - this.pos
+       subscribe(hh) {
+         return this.listeners.set(hh, null), this.ready.then((() => {
+           this.deliver(hh)
+         })), () => {
+           this.listeners.delete(hh)
+         }
```

#### 24. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L356-L358` → after: `L219-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L219-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L219-L226) · [Before (L356-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L356-L358)

```diff
-       clone() {
-         const ZZ = new aZ(this.bytes);
-         return ZZ.pos = this.pos, ZZ
+       async setPlayerPack(hh) {
+         const bh = fh(hh) ? null : hh;
+         this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(bh), this.change({
+           pack: bh,
+           gameSource: null
+         }, !1);
+         const Bh = await this.storePlayerPack(bh);
+         return Bh && this.announce(), Bh
```

#### 25. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L360-L427` → after: `L228-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L228-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L228-L240) · [Before (L360-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L360-L427)

```diff
-     }
-   },
-   43460: (ZZ, fZ, QZ) => {
-     QZ.d(fZ, {
-       d: () => BZ,
-       h: () => rZ,
-       j: () => Zf,
-       m: () => xZ,
-       q: () => NZ,
-       u: () => OZ,
-       x: () => vf,
-       A: () => zZ,
-       E: () => hZ,
-       I: () => wZ,
-       M: () => JZ,
-       Q: () => PZ,
- ... (52 more removed lines; see GitHub link above)
+       async packForGame(hh, bh, Bh) {
+         let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
+         await this.readyWithin(Math.max(0, (null !== Bh && void 0 !== Bh ? Bh : performance.now() + nh.b) - performance.now()));
+         const kh = ++this.picks,
+           Oh = () => this.UH || this.picks !== kh || !Vh(),
+           vh = () => {
+             this.UH || this.picks !== kh || Vh() || this.usePlayerPack()
+           },
+           Zh = (0, xh.i)(hh) ? (0, xh.s)(hh) : null;
+         if (null === Zh) return void this.usePlayerPack();
+         let oh = null,
+           Th = null;
+         const Hh = function(hh) {
```

#### 26. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L429-L467` → after: `L242-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L242-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L242-L251) · [Before (L429-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L429-L467)

```diff
-           1 === fZ ? ZZ = aZ.getUint8(QZ) : 2 === fZ ? ZZ = aZ.getUint16(QZ, !1) : 3 === fZ ? ZZ = (0, sZ.Eb)(aZ, QZ, !1) : ((0, sZ.V)(4 === fZ), ZZ = aZ.getUint32(QZ, !1)), QZ += fZ, yield {
-             offset: QZ,
-             length: ZZ
-           }, QZ += ZZ
-         }
-       },
-       vZ = ZZ => 31 & ZZ,
-       uZ = ZZ => {
-         const fZ = [],
-           QZ = ZZ.length;
-         for (let aZ = 0; aZ < QZ; aZ++) aZ + 2 < QZ && 0 === ZZ[aZ] && 0 === ZZ[aZ + 1] && 3 === ZZ[aZ + 2] ? (fZ.push(0, 0), aZ += 2) : fZ.push(ZZ[aZ]);
-         return new Uint8Array(fZ)
-       },
-       qZ = new Uint8Array([0, 0, 0, 1]),
-       zZ = ZZ => {
-         const fZ = ZZ.reduce(((ZZ, fZ) => ZZ + qZ.byteLength + fZ.byteLength), 0),
- ... (23 more removed lines; see GitHub link above)
+           const Bh = new Promise(((Bh, xh) => {
+             bh = setTimeout((() => {
+               xh(new Error(`no answer in ${hh} ms`))
+             }), hh)
+           }));
+           return Bh.catch((() => {})), {
+             passed: Bh,
+             clear: () => {
+               clearTimeout(bh)
+             }
```

#### 27. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L469-L473` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L253) · [Before (L469-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L469-L473)

```diff
-           GZ += fZ, aZ.set(pZ, GZ), GZ += pZ.byteLength
-         }
-         return aZ
-       },
-       oZ = ZZ => {
+         }(2e4);
```

#### 28. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L475-L501` → after: `L255-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L255-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L255-L258) · [Before (L475-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L475-L501)

```diff
-           const fZ = [],
-             QZ = [],
-             aZ = [];
-           for (const sZ of CZ(ZZ)) {
-             const GZ = ZZ.subarray(sZ.offset, sZ.offset + sZ.length),
-               pZ = vZ(GZ[0]);
-             pZ === rZ.SPS ? fZ.push(GZ) : pZ === rZ.PPS ? QZ.push(GZ) : pZ === rZ.SPS_EXT && aZ.push(GZ)
-           }
-           if (0 === fZ.length) return null;
-           if (0 === QZ.length) return null;
-           const GZ = fZ[0],
-             pZ = bZ(GZ);
-           (0, sZ.V)(null !== pZ);
-           const yZ = 100 === pZ.profileIdc || 110 === pZ.profileIdc || 122 === pZ.profileIdc || 144 === pZ.profileIdc;
-           return {
-             configurationVersion: 1,
- ... (11 more removed lines; see GitHub link above)
+           const hh = await Promise.race([bh.packKey(Zh), Hh.passed]);
+           if (null !== hh && this.onGamePack && this.state.gameSource === hh) return void vh();
+           if (null !== hh && hh === this.skippedKey) return void(this.UH || this.picks !== kh || this.usePlayerPack());
+           oh = null === hh ? null : await Promise.race([th(Zh, hh, bh), Hh.passed])
```

#### 29. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L503-L525` → after: `L260-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L260-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L260-L262) · [Before (L503-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L503-L525)

```diff
-           return GZ.b._error("Error building AVC Decoder Configuration Record:", fZ), null
-         }
-       },
-       nZ = ZZ => {
-         const fZ = [];
-         fZ.push(ZZ.configurationVersion), fZ.push(ZZ.avcProfileIndication), fZ.push(ZZ.profileCompatibility), fZ.push(ZZ.avcLevelIndication), fZ.push(252 | 3 & ZZ.lengthSizeMinusOne), fZ.push(224 | 31 & ZZ.sequenceParameterSets.length);
-         for (const QZ of ZZ.sequenceParameterSets) {
-           const ZZ = QZ.byteLength;
-           fZ.push(ZZ >> 8), fZ.push(255 & ZZ);
-           for (let aZ = 0; aZ < ZZ; aZ++) fZ.push(QZ[aZ])
-         }
-         fZ.push(ZZ.pictureParameterSets.length);
-         for (const QZ of ZZ.pictureParameterSets) {
-           const ZZ = QZ.byteLength;
-           fZ.push(ZZ >> 8), fZ.push(255 & ZZ);
-           for (let aZ = 0; aZ < ZZ; aZ++) fZ.push(QZ[aZ])
- ... (7 more removed lines; see GitHub link above)
+           const hh = !this.UH && this.picks === kh && this.holdsOtherGamePack(Zh);
+           this.host.warn(`the texture pack of ${Zh} didn't load: ${hh?"the player's own shows":"the pack in play stays"}`, Kh), hh && this.usePlayerPack(), vh(), Th = {
+             error: Kh
```

#### 30. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L527-L530` → after: `L264-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L264-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L264-L285) · [Before (L527-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L527-L530)

```diff
-         }
-         return new Uint8Array(fZ)
-       },
-       JZ = ZZ => {
+         } finally {
+           Hh.clear()
+         }
+         if (null !== Th) return void(Oh() || this.isUsingCustomGameTexturePack(Zh) || !await this.retryAfterFailure(Zh, Th.error) || Oh() || await this.packForGame(hh, bh, void 0, Vh));
+         if (Oh()) return void vh();
+         null !== oh && (0, Rh.f)(oh.pack) && (this.host.warn(`the texture pack of ${Zh} names files on other sites: the player's own shows`, null), oh = null);
+         const fh = null !== oh && null !== this.playerPack && (0, Wh.c)(oh.pack, this.playerPack),
+           Xh = null === oh || fh || await this.confirmed(oh.pack, Zh) ? null : oh.key;
+         Oh() ? vh() : (null !== Xh && (this.skippedKey = Xh, oh = null), null === oh ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
+           pack: oh.pack,
+           gameSource: oh.key
+         }, !0)))
+       }
+       endGamePack() {
+         this.picks++, this.usePlayerPack()
+       }
+ ... (6 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L532-L577` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L287) · [Before (L532-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L532-L577)

```diff
-           const fZ = (0, sZ.xd)(ZZ);
-           let QZ = 0;
-           const aZ = fZ.getUint8(QZ++),
-             GZ = fZ.getUint8(QZ++),
-             pZ = fZ.getUint8(QZ++),
-             yZ = fZ.getUint8(QZ++),
-             rZ = 3 & fZ.getUint8(QZ++),
-             NZ = 31 & fZ.getUint8(QZ++),
-             gZ = [];
-           for (let sZ = 0; sZ < NZ; sZ++) {
-             const aZ = fZ.getUint16(QZ, !1);
-             QZ += 2, gZ.push(ZZ.subarray(QZ, QZ + aZ)), QZ += aZ
-           }
-           const IZ = fZ.getUint8(QZ++),
-             CZ = [];
-           for (let sZ = 0; sZ < IZ; sZ++) {
- ... (30 more removed lines; see GitHub link above)
+           return await Bh(hh, bh)
```

#### 32. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L579-L645` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L289) · [Before (L579-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L579-L645)

```diff
-           return GZ.b._error("Error deserializing AVC Decoder Configuration Record:", fZ), null
-         }
-       },
-       cZ = {
-         1: {
-           num: 1,
-           den: 1
-         },
-         2: {
-           num: 12,
-           den: 11
-         },
-         3: {
-           num: 10,
-           den: 11
-         },
- ... (51 more removed lines; see GitHub link above)
+           return this.host.warn(`the texture pack prompt of ${bh} failed: the pack is skipped`, xh), !1
```

#### 33. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L647-L648` → after: `L291-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L291-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L291-L295) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L647-L648)

```diff
-       },
-       bZ = ZZ => {
+       }
+       async retryAfterFailure(hh, bh) {
+         var Bh;
+         const xh = null === (Bh = this.confirmGamePack) || void 0 === Bh ? void 0 : Bh.failed;
+         if (void 0 === xh) return !1;
```

#### 34. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L650-L776` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L297) · [Before (L650-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L650-L776)

```diff
-           const fZ = uZ(ZZ),
-             QZ = new gZ.e(fZ);
-           QZ.skipBits(1), QZ.skipBits(2);
-           if (7 !== QZ.readBits(5)) return null;
-           const GZ = QZ.readAlignedByte(),
-             pZ = QZ.readAlignedByte(),
-             yZ = QZ.readAlignedByte();
-           (0, sZ.Pc)(QZ);
-           let rZ = 1,
-             NZ = 0,
-             IZ = 0,
-             CZ = 0;
-           if (100 === GZ || 110 === GZ || 122 === GZ || 244 === GZ || 44 === GZ || 83 === GZ || 86 === GZ || 118 === GZ || 128 === GZ) {
-             rZ = (0, sZ.Pc)(QZ), 3 === rZ && (CZ = QZ.readBits(1)), NZ = (0, sZ.Pc)(QZ), IZ = (0, sZ.Pc)(QZ), QZ.skipBits(1);
-             if (QZ.readBits(1))
-               for (let ZZ = 0; ZZ < (3 !== rZ ? 8 : 12); ZZ++) {
- ... (111 more removed lines; see GitHub link above)
+           return await xh(hh, bh)
```

#### 35. `bundles/bloxd.io/chunks/js/300.js` (Changed code · before: `L778-L790` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6d5b221a71e6453faa013f4c585a5aaaf2505fc7...build/bloxd.io/vzkonn.8dead62b#diff-0975527c8c47d9ecfd551a8595a846cc45eb5382c17dabf5e8c880ff5e5e0008) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/vzkonn.8dead62b/bundles/bloxd.io/chunks/js/300.js#L299) · [Before (L778-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6d5b221a71e6453faa013f4c585a5aaaf2505fc7/bundles/bloxd.io/chunks/js/300.js#L778-L790)

```diff
-           return GZ.b._error("Error parsing AVC SPS:", fZ), null
-         }
-       },
-       AZ = ZZ => {
-         const fZ = (0, sZ.Pc)(ZZ);
-         ZZ.skipBits(4), ZZ.skipBits(4);
-         for (let QZ = 0; QZ <= fZ; QZ++)(0, sZ.Pc)(ZZ), (0, sZ.Pc)(ZZ), ZZ.skipBits(1);
-         ZZ.skipBits(5), ZZ.skipBits(5), ZZ.skipBits(5), ZZ.skipBits(5)
-       },
-       WZ = (ZZ, fZ) => {
-         if (fZ.description) {
-           const QZ = 3 & (0, sZ.yd)(fZ.description)[21];
-           return KZ(ZZ, QZ + 1)
+           return this.host.warn(`the texture pack failure prompt of ${hh} failed: the pack is skipped`, bh), !1
```
