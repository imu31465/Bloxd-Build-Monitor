# Changed — Bundle Modifications Report (Part 100 / 143)

- **Updated at**: `2026-12-15T20:42 JST`
- **Part**: `100 / 143` (**403** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 099](part-099.md) · [Part 101 →](part-101.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (v5qzeo.0542a4bb → bgtm8b.a4ed267c · continued)

- **File**: `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (727 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90)

#### 96. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1485` → after: `L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1519) · [Before (L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1485)

```diff
-         this.searchAreas[YY] = this.Sf ? null : QY, this.render(this.frame)
+         this.searchAreas[OO] = this.zt ? null : yO, this.render(this.frame)
```

#### 97. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1488` → after: `L1522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1522) · [Before (L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1488)

```diff
-         if (this.Sf) return;
+         if (this.zt) return;
```

#### 98. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1500` → after: `L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1534) · [Before (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1500)

```diff
-             qY || (qY = document.createElement("span"), qY.className = "SkyblockCompassMarker", this.markers.set(lY.id, qY), this.compass.track.appendChild(qY)), qY.dataset.icon !== lY.icon && (qY.dataset.icon = lY.icon, qY.replaceChildren((0, jQ.d)(lY.icon))), qY.style.color = n … [truncated]
+             nO || (nO = document.createElement("span"), nO.className = "SkyblockCompassMarker", this.markers.set(kO.id, nO), this.compass.track.appendChild(nO)), nO.dataset.icon !== kO.icon && (nO.dataset.icon = kO.icon, nO.replaceChildren((0, vy.c)(kO.icon))), nO.style.color = n … [truncated]
```

#### 99. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1516-L1517` → after: `L1550-L1551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1550-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1550-L1551) · [Before (L1516-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1516-L1517)

```diff
-             bY.style.left = `${QY.left}%`, bY.style.top = `${QY.top}%`, bY.style.width = `${QY.width}%`, bY.style.height = `${QY.height}%`
-           } if (this.player && (OQ(this.player, !(null !== YY && void 0 !== YY && YY.player) || YY.player.hidden), null !== YY && void 0 !== YY && YY.player && (this.player.style.left = `${YY.player.left}%`, this.player.style.top = `${YY.player.top}%`, this.player.style.setProper … [truncated]
+             EO.style.left = `${yO.left}%`, EO.style.top = `${yO.top}%`, EO.style.width = `${yO.width}%`, EO.style.height = `${yO.height}%`
+           } if (this.player && (Ty(this.player, !(null !== OO && void 0 !== OO && OO.player) || OO.player.hidden), null !== OO && void 0 !== OO && OO.player && (this.player.style.left = `${OO.player.left}%`, this.player.style.top = `${OO.player.top}%`, this.player.style.setProper … [truncated]
```

#### 100. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1549` → after: `L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1583) · [Before (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1549)

```diff
-               ZY = (0, rQ.e)(VY, QY, this.viewport),
+               hO = (0, Zy.c)(BO, yO, this.viewport),
```

#### 101. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1551-L1553` → after: `L1585-L1587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1585-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1585-L1587) · [Before (L1551-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1551-L1553)

```diff
-               CY = yY < 1 ? pY.x + (ZY.x - pY.x) * fY : ZY.x,
-               oY = yY < 1 ? pY.y + (ZY.y - pY.y) * fY : ZY.y;
-             bY.style.translate = `${CY}vw ${oY}vh`, lY.style.clipPath = `inset(${QY.top}px ${QY.x}px ${QY.bottom}px)`, OQ(HY, yY < 1 || !YY.waypoint.text), HY.style.opacity = String(1 - YY.waypoint.nearness), YY.waypoint.text && (HY.style.translate = `${YY.waypoint.text.x}vw ${YY … [truncated]
+               tO = HO < 1 ? QO.x + (hO.x - QO.x) * VO : hO.x,
+               gO = HO < 1 ? QO.y + (hO.y - QO.y) * VO : hO.y;
+             EO.style.translate = `${tO}vw ${gO}vh`, kO.style.clipPath = `inset(${yO.top}px ${yO.x}px ${yO.bottom}px)`, Ty(LO, HO < 1 || !OO.waypoint.text), LO.style.opacity = String(1 - OO.waypoint.nearness), OO.waypoint.text && (LO.style.translate = `${OO.waypoint.text.x}vw ${OO … [truncated]
```

#### 102. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1562` → after: `L1596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1596) · [Before (L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1562)

```diff
-         }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.Sf = !0
+         }, this.player = null, this.waypoint = null, this.markers.clear(), this.cardinals = [], this.zt = !0
```

#### 103. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1571` → after: `L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1605) · [Before (L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1571)

```diff
-     var EQ = bY(66204);
+     var xy = EO(65789);
```

#### 104. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1578` → after: `L1612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1612) · [Before (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1578)

```diff
-         this.map = YY, this.quests = QY, this.compass = bY, this.display = new uQ, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.Sf = !1, this.snapshot = null, this.texts = new Map, this.translate = lY
+         this.map = OO, this.quests = yO, this.compass = EO, this.display = new ly, this.translate = void 0, this.locale = "en-GB", this.metresFormat = new Intl.NumberFormat(this.locale), this.zt = !1, this.snapshot = null, this.texts = new Map, this.translate = kO
```

#### 105. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1584` → after: `L1618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1618) · [Before (L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1584)

```diff
-         const bY = void 0 === QY ? YY : `${YY} ${QY}`;
+         const EO = void 0 === yO ? OO : `${OO} ${yO}`;
```

#### 106. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1594` → after: `L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1628) · [Before (L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1594)

```diff
-         if (this.Sf) return;
+         if (this.zt) return;
```

#### 107. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1635` → after: `L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1669) · [Before (L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1635)

```diff
-             return null !== (QY = YY.displayName) && void 0 !== QY ? QY : this.translateCached(YY.nameKey)
+             return null !== (yO = OO.displayName) && void 0 !== yO ? yO : this.translateCached(OO.nameKey)
```

#### 108. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1651` → after: `L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1685) · [Before (L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1651)

```diff
-                 const lY = oY(fY.d.computeShortestRotation(HY, bY), qY);
+                 const kO = gO(VO.c.computeShortestRotation(LO, EO), nO);
```

#### 109. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1654` → after: `L1688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1688) · [Before (L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1654)

```diff
-                   left: null !== lY && void 0 !== lY ? lY : 0,
+                   left: null !== kO && void 0 !== kO ? kO : 0,
```

#### 110. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1658` → after: `L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1692) · [Before (L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1658)

```diff
-               label: yY ? `${pY(yY)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",AY(yY.distance,this.locale))}` : ""
+               label: HO ? `${QO(HO)} \xb7 ${this.translateCached("skyblockGame:waypointDistance",cO(HO.distance,this.locale))}` : ""
```

#### 111. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1723` → after: `L1757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1757) · [Before (L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1723)

```diff
-         this.Sf = !0, this.snapshot = null, this.display.dispose()
+         this.zt = !0, this.snapshot = null, this.display.dispose()
```

#### 112. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1750-L1751` → after: `L1784-L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1784-L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1784-L1785) · [Before (L1750-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1750-L1751)

```diff
-           label: this.translate(`skyblockGame:${YY}`),
-           description: this.translate(`skyblockGame:${YY}Description`)
+           label: this.translate(`skyblockGame:${OO}`),
+           description: this.translate(`skyblockGame:${OO}Description`)
```

#### 113. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1771` → after: `L1805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1805) · [Before (L1771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1771)

```diff
-         }), QY("skyblockGame:noYoungCropXp")] : Object.entries("mining" === YY ? FQ : KQ).map((YY => {
+         }), yO("skyblockGame:noYoungCropXp")] : Object.entries("mining" === OO ? wy : Dy).map((OO => {
```

#### 114. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1789` → after: `L1823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1823) · [Before (L1789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1789)

```diff
-         if (!this.Sf) {
+         if (!this.zt) {
```

#### 115. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1815` → after: `L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1849) · [Before (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1815)

```diff
-         if (!this.progress || this.Sf || bY) return;
+         if (!this.progress || this.zt || EO) return;
```

#### 116. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1818` → after: `L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1852) · [Before (L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1818)

```diff
-           return "Air" === QY || QY === `Barkless ${YY}` ? Object.hasOwn(CQ, bY) ? {
+           return "Air" === yO || yO === `Barkless ${OO}` ? Object.hasOwn(ty, EO) ? {
```

#### 117. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1851` → after: `L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1885) · [Before (L1851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1851)

```diff
-         if (this.Sf) return;
+         if (this.zt) return;
```

#### 118. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1868` → after: `L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1902) · [Before (L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1868)

```diff
-           levelUpToken: null !== HY && void 0 !== HY ? HY : qY
+           levelUpToken: null !== LO && void 0 !== LO ? LO : nO
```

#### 119. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1914` → after: `L1948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1948) · [Before (L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1914)

```diff
-           detail: null !== (YY = lY.find((YY => YY.selected))) && void 0 !== YY ? YY : null,
+           detail: null !== (OO = kO.find((OO => OO.selected))) && void 0 !== OO ? OO : null,
```

#### 120. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1921` → after: `L1955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1955) · [Before (L1921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1921)

```diff
-             levelUpToken: null !== (QY = null === (bY = this.recent) || void 0 === bY ? void 0 : bY.levelUpToken) && void 0 !== QY ? QY : null,
+             levelUpToken: null !== (yO = null === (EO = this.recent) || void 0 === EO ? void 0 : EO.levelUpToken) && void 0 !== yO ? yO : null,
```

#### 121. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1955` → after: `L1989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1989) · [Before (L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1955)

```diff
-           this.selected = null !== (YY = null === (QY = this.authoritative) || void 0 === QY ? void 0 : QY.trackedQuestId) && void 0 !== YY ? YY : null, this.show()
+           this.selected = null !== (OO = null === (yO = this.authoritative) || void 0 === yO ? void 0 : yO.trackedQuestId) && void 0 !== OO ? OO : null, this.show()
```

#### 122. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1962` → after: `L1996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R1996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1996) · [Before (L1962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1962)

```diff
-           !this.Sf && null !== YY && void 0 !== YY && YY.canTrack && (this.trackReplyDeadline = this.now() + lY.c, this.requestTracking(YY.id), this.emit())
+           !this.zt && null !== OO && void 0 !== OO && OO.canTrack && (this.trackReplyDeadline = this.now() + kO.e, this.requestTracking(OO.id), this.emit())
```

#### 123. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1971` → after: `L2005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2005) · [Before (L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1971)

```diff
-         return null !== (YY = null === (QY = this.authoritative) || void 0 === QY ? void 0 : QY.trackedQuestId) && void 0 !== YY ? YY : null
+         return null !== (OO = null === (yO = this.authoritative) || void 0 === yO ? void 0 : yO.trackedQuestId) && void 0 !== OO ? OO : null
```

#### 124. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1974` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2008) · [Before (L1974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1974)

```diff
-         !this.Sf && this.notifications.enqueue(YY) && this.emitNotification()
+         !this.zt && this.notifications.enqueue(OO) && this.emitNotification()
```

#### 125. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1981-L1982` → after: `L2015-L2016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2015-L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2015-L2016) · [Before (L1981-L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1981-L1982)

```diff
-         if (this.Sf) return;
-         this.notifications.AZ() && this.emitNotification();
+         if (this.zt) return;
+         this.notifications.xh() && this.emitNotification();
```

#### 126. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L1993` → after: `L2027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2027) · [Before (L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L1993)

```diff
-         if (!this.Sf)
+         if (!this.zt)
```

#### 127. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2005-L2007` → after: `L2039-L2041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2039-L2041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2039-L2041) · [Before (L2005-L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2005-L2007)

```diff
-             params: null !== (QY = YY.npcNoteParams) && void 0 !== QY ? QY : {},
-             nameKeys: null !== (bY = YY.npcNoteNameKeys) && void 0 !== bY ? bY : {},
-             iconItem: null !== (lY = YY.npcNoteIconItem) && void 0 !== lY ? lY : null
+             params: null !== (yO = OO.npcNoteParams) && void 0 !== yO ? yO : {},
+             nameKeys: null !== (EO = OO.npcNoteNameKeys) && void 0 !== EO ? EO : {},
+             iconItem: null !== (kO = OO.npcNoteIconItem) && void 0 !== kO ? kO : null
```

#### 128. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2016` → after: `L2050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2050) · [Before (L2016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2016)

```diff
-           this.authoritative = YY.snapshot, this.notifications.AZ() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
+           this.authoritative = OO.snapshot, this.notifications.xh() && this.emitNotification(), this.receivedAt = this.now(), this.trackReplyDeadline = null;
```

#### 129. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2025` → after: `L2059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2059) · [Before (L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2025)

```diff
-         this.Sf || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
+         this.zt || (this.notificationSnapshot = this.notifications.getView(this.translate, this.questTextTranslator(), this.locale), this.publishNotification(this.notificationSnapshot))
```

#### 130. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2029` → after: `L2063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2063) · [Before (L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2029)

```diff
-         return null !== (YY = this.translateWithIcons) && void 0 !== YY ? YY : this.translate
+         return null !== (OO = this.translateWithIcons) && void 0 !== OO ? OO : this.translate
```

#### 131. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2060-L2061` → after: `L2094-L2095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2094-L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2094-L2095) · [Before (L2060-L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2060-L2061)

```diff
-           finished: new Set([...null !== (bY = null === VY || void 0 === VY ? void 0 : VY.finished) && void 0 !== bY ? bY : [], ...qY]),
-           unlocked: new Set([...null !== (lY = null === VY || void 0 === VY ? void 0 : VY.unlocked) && void 0 !== lY ? lY : [], ...BY])
+           finished: new Set([...null !== (EO = null === BO || void 0 === BO ? void 0 : BO.finished) && void 0 !== EO ? EO : [], ...nO]),
+           unlocked: new Set([...null !== (kO = null === BO || void 0 === BO ? void 0 : BO.unlocked) && void 0 !== kO ? kO : [], ...dO])
```

#### 132. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2071` → after: `L2105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2105) · [Before (L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2071)

```diff
-             const pY = null !== (bY = QY.handInNpcName) && void 0 !== bY ? bY : YY.giverName,
+             const QO = null !== (EO = yO.handInNpcName) && void 0 !== EO ? EO : OO.giverName,
```

#### 133. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2093` → after: `L2127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2127) · [Before (L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2093)

```diff
-               iconItem: CY && null !== (lY = QY.questIconItem) && void 0 !== lY ? lY : null,
+               iconItem: tO && null !== (kO = yO.questIconItem) && void 0 !== kO ? kO : null,
```

#### 134. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2114` → after: `L2148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2148) · [Before (L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2114)

```diff
-           focusStep: null !== (lY = BY.find((YY => null !== YY.barPercent))) && void 0 !== lY ? lY : null,
+           focusStep: null !== (kO = dO.find((OO => null !== OO.barPercent))) && void 0 !== kO ? kO : null,
```

#### 135. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2123` → after: `L2157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2157) · [Before (L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2123)

```diff
-         const pY = [...null !== (YY = null === (QY = this.authoritative) || void 0 === QY ? void 0 : QY.active) && void 0 !== YY ? YY : [], ...null !== (bY = null === (lY = this.authoritative) || void 0 === lY ? void 0 : lY.completed) && void 0 !== bY ? bY : []];
+         const QO = [...null !== (OO = null === (yO = this.authoritative) || void 0 === yO ? void 0 : yO.active) && void 0 !== OO ? OO : [], ...null !== (EO = null === (kO = this.authoritative) || void 0 === kO ? void 0 : kO.completed) && void 0 !== EO ? EO : []];
```

#### 136. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2125-L2126` → after: `L2159-L2160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2159-L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2159-L2160) · [Before (L2125-L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2125-L2126)

```diff
-         pY.some((YY => YY.id === this.selected)) || (this.selected = null !== (ZY = null !== (fY = null === (CY = this.authoritative) || void 0 === CY ? void 0 : CY.trackedQuestId) && void 0 !== fY ? fY : null === (oY = pY[0]) || void 0 === oY ? void 0 : oY.id) && void 0 !== ZY ? … [truncated]
-         const FY = null !== (HY = null === (vY = this.authoritative) || void 0 === vY ? void 0 : vY.active.map((YY => this.entry(YY, !1)))) && void 0 !== HY ? HY : [];
+         QO.some((OO => OO.id === this.selected)) || (this.selected = null !== (hO = null !== (VO = null === (tO = this.authoritative) || void 0 === tO ? void 0 : tO.trackedQuestId) && void 0 !== VO ? VO : null === (gO = QO[0]) || void 0 === gO ? void 0 : gO.id) && void 0 !== hO ? … [truncated]
+         const wO = null !== (LO = null === (zO = this.authoritative) || void 0 === zO ? void 0 : zO.active.map((OO => this.entry(OO, !1)))) && void 0 !== LO ? LO : [];
```

#### 137. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2128` → after: `L2162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2162) · [Before (L2128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2128)

```diff
-         const xY = null !== (qY = null === (BY = this.authoritative) || void 0 === BY ? void 0 : BY.completed.map((YY => this.entry(YY, !0)))) && void 0 !== qY ? qY : [];
+         const bO = null !== (nO = null === (dO = this.authoritative) || void 0 === dO ? void 0 : dO.completed.map((OO => this.entry(OO, !0)))) && void 0 !== nO ? nO : [];
```

#### 138. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2135-L2136` → after: `L2169-L2170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2169-L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2169-L2170) · [Before (L2135-L2136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2135-L2136)

```diff
-           detail: null !== (VY = [...FY, ...xY].find((YY => YY.selected))) && void 0 !== VY ? VY : null,
-           tracked: null !== (yY = FY.find((YY => YY.tracked))) && void 0 !== yY ? yY : null,
+           detail: null !== (BO = [...wO, ...bO].find((OO => OO.selected))) && void 0 !== BO ? BO : null,
+           tracked: null !== (HO = wO.find((OO => OO.tracked))) && void 0 !== HO ? HO : null,
```

#### 139. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2146` → after: `L2180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2180) · [Before (L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2146)

```diff
-       return null !== (QY = null === YY || void 0 === YY ? void 0 : YY.active.find((QY => QY.id === YY.trackedQuestId))) && void 0 !== QY ? QY : null
+       return null !== (yO = null === OO || void 0 === OO ? void 0 : OO.active.find((yO => yO.id === OO.trackedQuestId))) && void 0 !== yO ? yO : null
```

#### 140. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2177` → after: `L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2211) · [Before (L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2177)

```diff
-         if (!this.Sf) return "open" === YY.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== YY.kind ? "snapshot" === YY.kind && (this.authoritative = YY.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (QY = null === (bY = this.p … [truncated]
+         if (!this.zt) return "open" === OO.kind ? (this.pickerDungeonId = null, void this.show()) : void("choose" !== OO.kind ? "snapshot" === OO.kind && (this.authoritative = OO.snapshot, this.pageIndex = Math.min(this.pageIndex, Math.max(0, (null !== (yO = null === (EO = this.p … [truncated]
```

#### 141. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2188` → after: `L2222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2222) · [Before (L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2188)

```diff
-         void 0 !== bY ? this.open && this.pickerDungeonId === YY || (this.pickerDungeonId = YY, this.pageIndex = Math.max(0, bY.difficulties.findLastIndex((YY => null !== YY.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknow … [truncated]
+         void 0 !== EO ? this.open && this.pickerDungeonId === OO || (this.pickerDungeonId = OO, this.pageIndex = Math.max(0, EO.difficulties.findLastIndex((OO => null !== OO.unlockedBoss))), this.showOrRefresh()) : console.warn(`Skyblock dungeons: asked to choose a boss in unknow … [truncated]
```

#### 142. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2192` → after: `L2226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2226) · [Before (L2192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2192)

```diff
-         const lY = null !== (QY = null === (bY = this.pickerEntry()) || void 0 === bY ? void 0 : bY.difficulties.length) && void 0 !== QY ? QY : 0;
+         const kO = null !== (yO = null === (EO = this.pickerEntry()) || void 0 === EO ? void 0 : EO.difficulties.length) && void 0 !== yO ? yO : 0;
```

#### 143. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2197` → after: `L2231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2231) · [Before (L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2197)

```diff
-         return null !== (YY = null === (QY = this.authoritative) || void 0 === QY ? void 0 : QY.dungeons.find((YY => YY.id === this.pickerDungeonId))) && void 0 !== YY ? YY : null
+         return null !== (OO = null === (yO = this.authoritative) || void 0 === yO ? void 0 : yO.dungeons.find((OO => OO.id === this.pickerDungeonId))) && void 0 !== OO ? OO : null
```

#### 144. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2223` → after: `L2257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2257) · [Before (L2223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2223)

```diff
-           beatenSummary: `${bY} / ${QY.length}`,
+           beatenSummary: `${EO} / ${yO.length}`,
```

#### 145. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2238-L2241` → after: `L2272-L2275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2272-L2275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2272-L2275) · [Before (L2238-L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2238-L2241)

```diff
-             bossMobType: null !== (lY = null === BY || void 0 === BY ? void 0 : BY.bossMobType) && void 0 !== lY ? lY : null,
-             bossMobVariation: null !== (HY = null === BY || void 0 === BY ? void 0 : BY.bossMobVariation) && void 0 !== HY ? HY : null,
-             lockedHint: null !== (vY = null === VY || void 0 === VY ? void 0 : VY.text) && void 0 !== vY ? vY : null,
-             lockedHintHighlight: null !== (qY = null === VY || void 0 === VY ? void 0 : VY.highlight) && void 0 !== qY ? qY : null,
+             bossMobType: null !== (kO = null === dO || void 0 === dO ? void 0 : dO.bossMobType) && void 0 !== kO ? kO : null,
+             bossMobVariation: null !== (LO = null === dO || void 0 === dO ? void 0 : dO.bossMobVariation) && void 0 !== LO ? LO : null,
+             lockedHint: null !== (zO = null === BO || void 0 === BO ? void 0 : BO.text) && void 0 !== zO ? zO : null,
+             lockedHintHighlight: null !== (nO = null === BO || void 0 === BO ? void 0 : BO.highlight) && void 0 !== nO ? nO : null,
```

#### 146. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2265-L2266` → after: `L2299-L2300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2299-L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2299-L2300) · [Before (L2265-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2265-L2266)

```diff
-         const vY = null !== (bY = null === (lY = this.authoritative) || void 0 === lY ? void 0 : lY.dungeons) && void 0 !== bY ? bY : [],
-           qY = QY > 0 ? YY : null !== (HY = vY[vY.indexOf(YY) - 1]) && void 0 !== HY ? HY : null,
+         const zO = null !== (EO = null === (kO = this.authoritative) || void 0 === kO ? void 0 : kO.dungeons) && void 0 !== EO ? EO : [],
+           nO = yO > 0 ? OO : null !== (LO = zO[zO.indexOf(OO) - 1]) && void 0 !== LO ? LO : null,
```

#### 147. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2320` → after: `L2354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2354) · [Before (L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2320)

```diff
-         const lY = null !== (YY = null === (QY = this.authoritative) || void 0 === QY ? void 0 : QY.dungeons) && void 0 !== YY ? YY : [];
+         const kO = null !== (OO = null === (yO = this.authoritative) || void 0 === yO ? void 0 : yO.dungeons) && void 0 !== OO ? OO : [];
```

#### 148. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2322` → after: `L2356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2356) · [Before (L2322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2322)

```diff
-         lY.some((YY => YY.id === this.selected)) || (this.selected = null !== (HY = null === (vY = lY[0]) || void 0 === vY ? void 0 : vY.id) && void 0 !== HY ? HY : null);
+         kO.some((OO => OO.id === this.selected)) || (this.selected = null !== (LO = null === (zO = kO[0]) || void 0 === zO ? void 0 : zO.id) && void 0 !== LO ? LO : null);
```

#### 149. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2328` → after: `L2362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2362) · [Before (L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2328)

```diff
-           detail: null !== (bY = qY.find((YY => YY.selected))) && void 0 !== bY ? bY : null,
+           detail: null !== (EO = nO.find((OO => OO.selected))) && void 0 !== EO ? EO : null,
```

#### 150. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2509` → after: `L2543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2543) · [Before (L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2509)

```diff
-       for (const [YY, QY] of Object.entries(null !== (Cb = uB.blocks) && void 0 !== Cb ? Cb : {})) {
+       for (const [OO, yO] of Object.entries(null !== (tE = Nd.blocks) && void 0 !== tE ? tE : {})) {
```

#### 151. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2516` → after: `L2550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2550) · [Before (L2516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2516)

```diff
-       for (const YY of null !== (ob = uB.drops) && void 0 !== ob ? ob : []) {
+       for (const OO of null !== (gE = Nd.drops) && void 0 !== gE ? gE : []) {
```

#### 152. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2554` → after: `L2588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2588) · [Before (L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2554)

```diff
-         if (!this.Sf)
+         if (!this.zt)
```

#### 153. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2584` → after: `L2618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2618) · [Before (L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2584)

```diff
-           detail: null !== (YY = QY.find((YY => YY.selected))) && void 0 !== YY ? YY : null,
+           detail: null !== (OO = yO.find((OO => OO.selected))) && void 0 !== OO ? OO : null,
```

#### 154. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2596` → after: `L2630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2630) · [Before (L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2596)

```diff
-           label: this.translate(`skyblockGame:${YY}`),
+           label: this.translate(`skyblockGame:${OO}`),
```

#### 155. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2607` → after: `L2641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2641) · [Before (L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2607)

```diff
-         const lY = null !== (QY = this.counts.get(YY.id)) && void 0 !== QY ? QY : 0,
+         const kO = null !== (yO = this.counts.get(OO.id)) && void 0 !== yO ? yO : 0,
```

#### 156. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2609` → after: `L2643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2643) · [Before (L2609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2609)

```diff
-           vY = null !== (bY = YY.tiers[HY]) && void 0 !== bY ? bY : null,
+           zO = null !== (EO = OO.tiers[LO]) && void 0 !== EO ? EO : null,
```

#### 157. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2633` → after: `L2667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2667) · [Before (L2633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2633)

```diff
-           skill: this.translate(`skyblockGame:${YY.category}`)
+           skill: this.translate(`skyblockGame:${OO.category}`)
```

#### 158. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2643` → after: `L2677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2677) · [Before (L2643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2643)

```diff
-         return Fb(YY, null !== (QY = this.counts.get(YY.id)) && void 0 !== QY ? QY : 0)
+         return wE(OO, null !== (yO = this.counts.get(OO.id)) && void 0 !== yO ? yO : 0)
```

#### 159. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2657` → after: `L2691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2691) · [Before (L2657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2657)

```diff
-         this.Rp = YY, this.storage = QY, this.now = bY, this.view = null, this.token = 0, this.hideTimer = null
+         this.Bh = OO, this.storage = yO, this.now = EO, this.view = null, this.token = 0, this.hideTimer = null
```

#### 160. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2679` → after: `L2713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2713) · [Before (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2679)

```diff
-         "arrival" === (null === (QY = this.view) || void 0 === QY ? void 0 : QY.phase) && this.view.token === YY && (this.clearTimer(), this.view = null, this.Rp(null))
+         "arrival" === (null === (yO = this.view) || void 0 === yO ? void 0 : yO.phase) && this.view.token === OO && (this.clearTimer(), this.view = null, this.Bh(null))
```

#### 161. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2691-L2692` → after: `L2725-L2726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2725-L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2725-L2726) · [Before (L2691-L2692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2691-L2692)

```diff
-         }, this.Rp(this.view), this.hideTimer = setTimeout((() => {
-           this.hideTimer = null, this.view = null, this.Rp(null), null === vY || void 0 === vY || vY()
+         }, this.Bh(this.view), this.hideTimer = setTimeout((() => {
+           this.hideTimer = null, this.view = null, this.Bh(null), null === zO || void 0 === zO || zO()
```

#### 162. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2708` → after: `L2742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2742) · [Before (L2708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2708)

```diff
-         this.Rp = YY, this.isBusy = QY, this.holdQuestPopups = bY, this.onHeldCoinsChanged = lY, this.onCoinLanded = HY, this.onStarted = vY, this.onFinished = qY, this.onItemLanded = BY, this.now = VY, this.held = [], this.queue = [], this.playing = null, this.token = 0
+         this.Bh = OO, this.isBusy = yO, this.holdQuestPopups = EO, this.onHeldCoinsChanged = kO, this.onCoinLanded = LO, this.onStarted = zO, this.onFinished = nO, this.onItemLanded = dO, this.now = BO, this.held = [], this.queue = [], this.playing = null, this.token = 0
```

#### 163. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2712` → after: `L2746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2746) · [Before (L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2712)

```diff
-         return null !== (YY = null === (QY = this.playing) || void 0 === QY ? void 0 : QY.view) && void 0 !== YY ? YY : null
+         return null !== (OO = null === (yO = this.playing) || void 0 === yO ? void 0 : yO.view) && void 0 !== OO ? OO : null
```

#### 164. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2718` → after: `L2752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2752) · [Before (L2718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2718)

```diff
-         return bY - (null !== (YY = null === (QY = this.playing) || void 0 === QY ? void 0 : QY.released) && void 0 !== YY ? YY : 0)
+         return EO - (null !== (OO = null === (yO = this.playing) || void 0 === yO ? void 0 : yO.released) && void 0 !== OO ? OO : 0)
```

#### 165. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2721` → after: `L2755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2755) · [Before (L2721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2721)

```diff
-         "dailyRewardClaimed" !== YY.kind ? (this.queue.push(YY), this.AZ()) : this.held.push({
+         "dailyRewardClaimed" !== OO.kind ? (this.queue.push(OO), this.xh()) : this.held.push({
```

#### 166. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2745` → after: `L2779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2779) · [Before (L2745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2745)

```diff
-         null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.Rp(null)
+         null !== this.playing && this.holdQuestPopups(!1), this.playing = null, this.queue = [], this.held = [], this.Bh(null)
```

#### 167. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2765` → after: `L2799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2799) · [Before (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2765)

```diff
-         }, this.holdQuestPopups(!0), this.Rp(bY), this.onStarted(bY)
+         }, this.holdQuestPopups(!0), this.Bh(EO), this.onStarted(EO)
```

#### 168. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2768` → after: `L2802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2802) · [Before (L2768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2768)

```diff
-         this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.Rp(null), this.onHeldCoinsChanged(), this.onFinished()
+         this.held.shift(), this.playing = null, this.holdQuestPopups(!1), this.Bh(null), this.onHeldCoinsChanged(), this.onFinished()
```

#### 169. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2789` → after: `L2823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2823) · [Before (L2789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2789)

```diff
-         this.Rp = YY, this.isBusy = QY, this.onStarted = bY, this.now = lY, this.waiting = [], this.playing = null, this.token = 0, this.itemName = YY => YY
+         this.Bh = OO, this.isBusy = yO, this.onStarted = EO, this.now = kO, this.waiting = [], this.playing = null, this.token = 0, this.itemName = OO => OO
```

#### 170. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2793` → after: `L2827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2827) · [Before (L2793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2793)

```diff
-         return null !== (YY = null === (QY = this.playing) || void 0 === QY ? void 0 : QY.view) && void 0 !== YY ? YY : null
+         return null !== (OO = null === (yO = this.playing) || void 0 === yO ? void 0 : yO.view) && void 0 !== OO ? OO : null
```

#### 171. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2799` → after: `L2833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2833) · [Before (L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2799)

```diff
-         this.waiting.push(...YY.mailLetters), this.AZ()
+         this.waiting.push(...OO.mailLetters), this.xh()
```

#### 172. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2803` → after: `L2837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2837) · [Before (L2803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2803)

```diff
-         null !== this.playing && YY - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.Rp(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(YY)
+         null !== this.playing && OO - this.playing.startedAt >= this.playing.view.durationMs && (this.playing = null, this.Bh(null)), null === this.playing && this.waiting.length > 0 && !this.isBusy() && this.start(OO)
```

#### 173. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2806` → after: `L2840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2840) · [Before (L2806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2806)

```diff
-         this.playing = null, this.waiting = [], this.Rp(null)
+         this.playing = null, this.waiting = [], this.Bh(null)
```

#### 174. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2820` → after: `L2854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2854) · [Before (L2820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2820)

```diff
-         }, this.Rp(bY), this.onStarted(bY)
+         }, this.Bh(EO), this.onStarted(EO)
```

#### 175. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2830` → after: `L2864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2864) · [Before (L2830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2830)

```diff
-               label: null !== (QY = YY.mailItemLabel) && void 0 !== QY ? QY : this.itemName(YY.mailItemName)
+               label: null !== (yO = OO.mailItemLabel) && void 0 !== yO ? yO : this.itemName(OO.mailItemName)
```

#### 176. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2843` → after: `L2877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2877) · [Before (L2843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2843)

```diff
-       const QY = [`M ${YY[0].x} ${YY[0].y}`];
+       const yO = [`M ${OO[0].x} ${OO[0].y}`];
```

#### 177. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2846` → after: `L2880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2880) · [Before (L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2846)

```diff
-         QY.push(`Q ${YY[lY].x} ${YY[lY].y} ${(YY[lY].x+bY.x)/2} ${(YY[lY].y+bY.y)/2}`)
+         yO.push(`Q ${OO[kO].x} ${OO[kO].y} ${(OO[kO].x+EO.x)/2} ${(OO[kO].y+EO.y)/2}`)
```

#### 178. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2849` → after: `L2883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2883) · [Before (L2849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2849)

```diff
-       return QY.push(`L ${bY.x} ${bY.y}`), QY.join(" ")
+       return yO.push(`L ${EO.x} ${EO.y}`), yO.join(" ")
```

#### 179. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2853` → after: `L2887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2887) · [Before (L2853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2853)

```diff
-       return YY < QY ? `${YY}|${QY}` : `${QY}|${YY}`
+       return OO < yO ? `${OO}|${yO}` : `${yO}|${OO}`
```

#### 180. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2882` → after: `L2916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2916) · [Before (L2882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2882)

```diff
-         if (!this.Sf)
+         if (!this.zt)
```

#### 181. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2895` → after: `L2929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2929) · [Before (L2895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2895)

```diff
-             bY.e(153).then((() => bY(9195))).then((bY => {
+             EO.e(153).then((() => EO(8926))).then((EO => {
```

#### 182. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2899` → after: `L2933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2933) · [Before (L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2899)

```diff
-               this.Sf || QY !== this.graphCount || (this.layout = function(YY, QY, bY) {
+               this.zt || yO !== this.graphCount || (this.layout = function(OO, yO, EO) {
```

#### 183. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2923-L2924` → after: `L2957-L2958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2957-L2958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2957-L2958) · [Before (L2923-L2924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2923-L2924)

```diff
-                   width: Math.ceil(null !== (lY = yY.width) && void 0 !== lY ? lY : 0),
-                   height: Math.ceil(null !== (HY = yY.height) && void 0 !== HY ? HY : 0),
+                   width: Math.ceil(null !== (kO = HO.width) && void 0 !== kO ? kO : 0),
+                   height: Math.ceil(null !== (LO = HO.height) && void 0 !== LO ? LO : 0),
```

#### 184. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2930-L2931` → after: `L2964-L2965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2964-L2965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2964-L2965) · [Before (L2930-L2931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2930-L2931)

```diff
-                       left: (null !== (QY = lY.x) && void 0 !== QY ? QY : 0) - 95,
-                       top: (null !== (bY = lY.y) && void 0 !== bY ? bY : 0) - 26
+                       left: (null !== (yO = kO.x) && void 0 !== yO ? yO : 0) - 95,
+                       top: (null !== (EO = kO.y) && void 0 !== EO ? EO : 0) - 26
```

#### 185. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2937` → after: `L2971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2971) · [Before (L2937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2937)

```diff
-                       lY = null !== (QY = vY.edge(bY.graphFromId, bY.graphToId).points) && void 0 !== QY ? QY : [];
+                       kO = null !== (yO = zO.edge(EO.graphFromId, EO.graphToId).points) && void 0 !== yO ? yO : [];
```

#### 186. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2940-L2941` → after: `L2974-L2975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R2974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L2974-L2975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2974-L2975) · [Before (L2940-L2941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2940-L2941)

```diff
-                       key: `${YY.graphFromId}|${YY.graphToId}|${YY.graphEdgeKind}`,
-                       path: zb(bY.graphFromId === YY.graphFromId ? lY : [...lY].reverse())
+                       key: `${OO.graphFromId}|${OO.graphToId}|${OO.graphEdgeKind}`,
+                       path: oE(EO.graphFromId === OO.graphFromId ? kO : [...kO].reverse())
```

#### 187. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2970` → after: `L3004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3004) · [Before (L2970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2970)

```diff
-         return null !== (YY = null === this.hoveredId || null === (QY = this.layout) || void 0 === QY ? void 0 : QY.plans.get(this.hoveredId)) && void 0 !== YY ? YY : new Set
+         return null !== (OO = null === this.hoveredId || null === (yO = this.layout) || void 0 === yO ? void 0 : yO.plans.get(this.hoveredId)) && void 0 !== OO ? OO : new Set
```

#### 188. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L2998` → after: `L3032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3032) · [Before (L2998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L2998)

```diff
-               detail: null === bY.graphGiverName ? bY.graphZoneId : `${bY.graphGiverName} \xb7 ${bY.graphZoneId}`,
+               detail: null === EO.graphGiverName ? EO.graphZoneId : `${EO.graphGiverName} \xb7 ${EO.graphZoneId}`,
```

#### 189. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3023` → after: `L3057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3057) · [Before (L3023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3023)

```diff
-     var Ob = bY(42346);
+     var TE = EO(41979);
```

#### 190. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3052-L3053` → after: `L3086-L3087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3086-L3087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3086-L3087) · [Before (L3052-L3053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3052-L3053)

```diff
-             "--from-x": `calc(var(--sword-size) * ${(Math.cos(bY)*lY).toFixed(3)})`,
-             "--from-y": `calc(var(--sword-size) * ${(Math.sin(bY)*lY).toFixed(3)})`,
+             "--from-x": `calc(var(--sword-size) * ${(Math.cos(EO)*kO).toFixed(3)})`,
+             "--from-y": `calc(var(--sword-size) * ${(Math.sin(EO)*kO).toFixed(3)})`,
```

#### 191. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3056-L3057` → after: `L3090-L3091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3090-L3091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3090-L3091) · [Before (L3056-L3057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3056-L3057)

```diff
-             "--duration": `${(1.8+7*QY%5*.35).toFixed(2)}s`,
-             "--delay": `${(-.83*QY%3).toFixed(2)}s`
+             "--duration": `${(1.8+7*yO%5*.35).toFixed(2)}s`,
+             "--delay": `${(-.83*yO%3).toFixed(2)}s`
```

#### 192. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3075-L3078` → after: `L3109-L3112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3109-L3112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3109-L3112) · [Before (L3075-L3078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3075-L3078)

```diff
-           "--distance": `${HY.toFixed(2)}rem`,
-           "--length": `${vY.toFixed(2)}rem`,
-           "--width": `${qY}rem`,
-           "--duration": `${Math.round(BY)}ms`,
+           "--distance": `${LO.toFixed(2)}rem`,
+           "--length": `${zO.toFixed(2)}rem`,
+           "--width": `${nO}rem`,
+           "--duration": `${Math.round(dO)}ms`,
```

#### 193. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3130` → after: `L3164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3164) · [Before (L3130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3130)

```diff
-           BY.push(`${(VY/qY*100).toFixed(3)}% { opacity: ${CY.toFixed(3)}; transform: translate(${oY.toFixed(3)}rem, ${FY.toFixed(3)}rem) rotate(${xY.toFixed(2)}deg) scale(${ZY.toFixed(3)}); filter: brightness(${fY.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier … [truncated]
+           dO.push(`${(BO/nO*100).toFixed(3)}% { opacity: ${tO.toFixed(3)}; transform: translate(${gO.toFixed(3)}rem, ${wO.toFixed(3)}rem) rotate(${bO.toFixed(2)}deg) scale(${hO.toFixed(3)}); filter: brightness(${VO.toFixed(2)}) drop-shadow(0 0 0.8rem color-mix(in srgb, var(--tier … [truncated]
```

#### 194. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3132` → after: `L3166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3166) · [Before (L3132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3132)

```diff
-         return `@keyframes SkyblockForgeSwordBurst { ${BY.join(" ")} }`
+         return `@keyframes SkyblockForgeSwordBurst { ${dO.join(" ")} }`
```

#### 195. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3149` → after: `L3183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3183) · [Before (L3149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3149)

```diff
-           null !== this.forging || (null !== (bY = this.owned[(0, Ob.o)(QY, YY)]) && void 0 !== bY ? bY : 0) <= 0 || (this.selected[YY] = this.selected[YY] === QY ? null : QY, this.status = null, null === (lY = this.onPartSelected) || void 0 === lY || lY.call(this), this.emit())
+           null !== this.forging || (null !== (EO = this.owned[(0, TE.r)(yO, OO)]) && void 0 !== EO ? EO : 0) <= 0 || (this.selected[OO] = this.selected[OO] === yO ? null : yO, this.status = null, null === (kO = this.onPartSelected) || void 0 === kO || kO.call(this), this.emit())
```

#### 196. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3154` → after: `L3188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3188) · [Before (L3154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3154)

```diff
-           const vY = (0, Ob.m)(HY);
+           const zO = (0, TE.n)(LO);
```

#### 197. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3157` → after: `L3191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3191) · [Before (L3157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3157)

```diff
-             BY = null !== (QY = null === (bY = this.onForgeStarted) || void 0 === bY ? void 0 : bY.call(this, qY.tier, qY.named, YY)) && void 0 !== QY ? QY : () => {};
+             dO = null !== (yO = null === (EO = this.onForgeStarted) || void 0 === EO ? void 0 : EO.call(this, nO.tier, nO.named, OO)) && void 0 !== yO ? yO : () => {};
```

#### 198. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3175` → after: `L3209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3209) · [Before (L3175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3175)

```diff
-           }), lY.c), this.emit(), this.requestForge(HY)
+           }), kO.e), this.emit(), this.requestForge(LO)
```

#### 199. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3189` → after: `L3223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3223) · [Before (L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3189)

```diff
-           const bY = (0, Ob.m)(YY.forgeForgedSwordId);
+           const EO = (0, TE.n)(OO.forgeForgedSwordId);
```

#### 200. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3194` → after: `L3228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3228) · [Before (L3194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3194)

```diff
-               sword: null !== (QY = null === bY || void 0 === bY ? void 0 : bY.displayName) && void 0 !== QY ? QY : ""
+               sword: null !== (yO = null === EO || void 0 === EO ? void 0 : EO.displayName) && void 0 !== yO ? yO : ""
```

#### 201. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3221` → after: `L3255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3255) · [Before (L3221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3221)

```diff
-           sameSword: null !== bY && (null === (QY = (0, Ob.m)(bY)) || void 0 === QY ? void 0 : QY.displayName) === YY.preview.name,
+           sameSword: null !== EO && (null === (yO = (0, TE.n)(EO)) || void 0 === yO ? void 0 : yO.displayName) === OO.preview.name,
```

#### 202. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3242-L3243` → after: `L3276-L3277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3276-L3277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3276-L3277) · [Before (L3242-L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3242-L3243)

```diff
-           HY = null === lY ? null : (0, Ob.m)(lY),
-           vY = null !== (YY = null === (QY = this.forging) || void 0 === QY ? void 0 : QY.preview) && void 0 !== YY ? YY : null === HY ? null : this.preview(HY);
+           LO = null === kO ? null : (0, TE.n)(kO),
+           zO = null !== (OO = null === (yO = this.forging) || void 0 === yO ? void 0 : yO.preview) && void 0 !== OO ? OO : null === LO ? null : this.preview(LO);
```

#### 203. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3254` → after: `L3288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3288) · [Before (L3254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3254)

```diff
-           unformedSword: Ob.h[null !== (bY = this.selected.Blade) && void 0 !== bY ? bY : "Iron"].baseSword,
+           unformedSword: TE.f[null !== (EO = this.selected.Blade) && void 0 !== EO ? EO : "Iron"].baseSword,
```

#### 204. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3287` → after: `L3321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3321) · [Before (L3287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3287)

```diff
-         for (const lY of Ob.d) {
+         for (const kO of TE.e) {
```

#### 205. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3289-L3290` → after: `L3323-L3324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3323-L3324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3323-L3324) · [Before (L3289-L3290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3289-L3290)

```diff
-           const HY = (0, Ob.o)(lY, YY),
-             vY = null !== (bY = this.owned[HY]) && void 0 !== bY ? bY : 0;
+           const LO = (0, TE.r)(kO, OO),
+             zO = null !== (EO = this.owned[LO]) && void 0 !== EO ? EO : 0;
```

#### 206. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3300` → after: `L3334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3334) · [Before (L3300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3300)

```diff
-           const bY = Ob.d[0];
+           const EO = TE.e[0];
```

#### 207. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3303` → after: `L3337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3337) · [Before (L3303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3303)

```diff
-             itemName: (0, Ob.o)(bY, YY),
+             itemName: (0, TE.r)(EO, OO),
```

#### 208. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3314` → after: `L3348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3348) · [Before (L3314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3314)

```diff
-           value: `\xd7${YY.powerMultiplier.toFixed(2)}`,
+           value: `\xd7${OO.powerMultiplier.toFixed(2)}`,
```

#### 209. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3318` → after: `L3352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3352) · [Before (L3318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3318)

```diff
-           value: `\xd7${YY.damageMultiplier.toFixed(2)}`,
+           value: `\xd7${OO.damageMultiplier.toFixed(2)}`,
```

#### 210. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3322` → after: `L3356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3356) · [Before (L3322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3322)

```diff
-           value: `\xd7${(1/YY.cooldownMultiplier).toFixed(2)}`,
+           value: `\xd7${(1/OO.cooldownMultiplier).toFixed(2)}`,
```

#### 211. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3326` → after: `L3360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3360) · [Before (L3326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3326)

```diff
-           value: `\xd7${YY.knockbackMultiplier.toFixed(2)}`,
+           value: `\xd7${OO.knockbackMultiplier.toFixed(2)}`,
```

#### 212. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3331` → after: `L3365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3365) · [Before (L3331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3331)

```diff
-           value: `+${YY.reachBonus.toFixed(1)}`,
+           value: `+${OO.reachBonus.toFixed(1)}`,
```

#### 213. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3335` → after: `L3369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3369) · [Before (L3335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3335)

```diff
-           value: `${Math.round(100*YY.damageReduction)}%`,
+           value: `${Math.round(100*OO.damageReduction)}%`,
```

#### 214. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3355` → after: `L3389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3389) · [Before (L3355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3355)

```diff
-           if (null !== lY && (null !== (QY = this.owned[(0, Ob.o)(lY, bY)]) && void 0 !== QY ? QY : 0) > 0) continue;
+           if (null !== kO && (null !== (yO = this.owned[(0, TE.r)(kO, EO)]) && void 0 !== yO ? yO : 0) > 0) continue;
```

#### 215. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3360` → after: `L3394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3394) · [Before (L3360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3360)

```diff
-           const HY = [...Ob.d].reverse().find((YY => {
+           const LO = [...TE.e].reverse().find((OO => {
```

#### 216. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3362` → after: `L3396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3396) · [Before (L3362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3362)

```diff
-             return (null !== (QY = this.owned[(0, Ob.o)(YY, bY)]) && void 0 !== QY ? QY : 0) > 0
+             return (null !== (yO = this.owned[(0, TE.r)(OO, EO)]) && void 0 !== yO ? yO : 0) > 0
```

#### 217. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3364` → after: `L3398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3398) · [Before (L3364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3364)

```diff
-           this.selected[bY] = null !== HY && void 0 !== HY ? HY : null
+           this.selected[EO] = null !== LO && void 0 !== LO ? LO : null
```

#### 218. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3382` → after: `L3416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3416) · [Before (L3382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3382)

```diff
-           }), lY.c), this.emit(), this.requestBuy(this.day, YY))
+           }), kO.e), this.emit(), this.requestBuy(this.day, OO))
```

#### 219. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3395` → after: `L3429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3429) · [Before (L3395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3395)

```diff
-               amount: String(null !== (QY = null === lY || void 0 === lY ? void 0 : lY.smugglerDealAmount) && void 0 !== QY ? QY : 0)
+               amount: String(null !== (yO = null === kO || void 0 === kO ? void 0 : kO.smugglerDealAmount) && void 0 !== yO ? yO : 0)
```

#### 220. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3535` → after: `L3569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3569) · [Before (L3535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3535)

```diff
-           }), lY.c), this.emit(), this.requestAim(YY))
+           }), kO.e), this.emit(), this.requestAim(OO))
```

#### 221. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3544` → after: `L3578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3578) · [Before (L3544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3544)

```diff
-         return this.islands = YY.keepersChairIslands, this.favoured = YY.keepersChairFavoured, this.passage = null !== (QY = YY.keepersChairPassage) && void 0 !== QY ? QY : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (bY = YY.keepersChairAtChair) || void  … [truncated]
+         return this.islands = OO.keepersChairIslands, this.favoured = OO.keepersChairFavoured, this.passage = null !== (yO = OO.keepersChairPassage) && void 0 !== yO ? yO : null, this.passageReceivedAtMs = this.now(), this.atChair = null === (EO = OO.keepersChairAtChair) || void  … [truncated]
```

#### 222. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3578` → after: `L3612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3612) · [Before (L3578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3578)

```diff
-         return void 0 === QY ? YY : this.translate(QY.keepersChairIslandNameKey)
+         return void 0 === yO ? OO : this.translate(yO.keepersChairIslandNameKey)
```

#### 223. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3643` → after: `L3677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3677) · [Before (L3643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3643)

```diff
-           }), lY.c), this.emit(), this.requestOpen()))
+           }), kO.e), this.emit(), this.requestOpen()))
```

#### 224. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3677` → after: `L3711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3711) · [Before (L3677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3677)

```diff
-         return null !== (YY = null !== (QY = null === (bY = this.pages.filter((YY => YY.reachLogIslandAwake)).at(-1)) || void 0 === bY ? void 0 : bY.reachLogIslandId) && void 0 !== QY ? QY : null === (lY = this.pages[0]) || void 0 === lY ? void 0 : lY.reachLogIslandId) && void 0  … [truncated]
+         return null !== (OO = null !== (yO = null === (EO = this.pages.filter((OO => OO.reachLogIslandAwake)).at(-1)) || void 0 === EO ? void 0 : EO.reachLogIslandId) && void 0 !== yO ? yO : null === (kO = this.pages[0]) || void 0 === kO ? void 0 : kO.reachLogIslandId) && void 0  … [truncated]
```

#### 225. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3733` → after: `L3767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3767) · [Before (L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3733)

```diff
-             returner: this.buildReturner(null !== (QY = YY.reachLogPageReturner) && void 0 !== QY ? QY : null)
+             returner: this.buildReturner(null !== (yO = OO.reachLogPageReturner) && void 0 !== yO ? yO : null)
```

#### 226. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3757` → after: `L3791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3791) · [Before (L3757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3757)

```diff
-         this.Rp = YY, this.translate = QY, this.requestCommand = bY, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGaine … [truncated]
+         this.Bh = OO, this.translate = yO, this.requestCommand = EO, this.snapshot = void 0, this.message = null, this.shop = null, this.situation = "open", this.pending = null, this.pendingOff = null, this.lastTag = 0, this.refusalKey = null, this.gainedCount = 0, this.lastGaine … [truncated]
```

#### 227. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3764` → after: `L3798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3798) · [Before (L3764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3764)

```diff
-           this.send("socket", null !== YY && void 0 !== YY ? YY : iY)
+           this.send("socket", null !== OO && void 0 !== OO ? OO : iO)
```

#### 228. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3766` → after: `L3800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3800) · [Before (L3766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3766)

```diff
-           this.send("tint", null !== YY && void 0 !== YY ? YY : iY)
+           this.send("tint", null !== OO && void 0 !== OO ? OO : iO)
```

#### 229. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3779` → after: `L3813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3813) · [Before (L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3779)

```diff
-             count: (null !== (lY = null === (HY = this.sparkle) || void 0 === HY ? void 0 : HY.count) && void 0 !== lY ? lY : 0) + 1
+             count: (null !== (kO = null === (LO = this.sparkle) || void 0 === LO ? void 0 : LO.count) && void 0 !== kO ? kO : 0) + 1
```

#### 230. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3788` → after: `L3822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3822) · [Before (L3788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3788)

```diff
-         this.translate = YY, this.locale = null !== QY && void 0 !== QY ? QY : this.locale, this.emit()
+         this.translate = OO, this.locale = null !== yO && void 0 !== yO ? yO : this.locale, this.emit()
```

#### 231. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3794` → after: `L3828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3828) · [Before (L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3794)

```diff
-         this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.Sf = !0
+         this.settleReply(), this.settleOff(), this.message = null, this.shop = null, this.emit(), this.zt = !0
```

#### 232. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3806` → after: `L3840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3840) · [Before (L3806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3806)

```diff
-           }), lY.c);
+           }), kO.e);
```

#### 233. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3823` → after: `L3857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3857) · [Before (L3823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3823)

```diff
-         this.Sf || (this.snapshot = this.buildSnapshot(), this.Rp(this.snapshot))
+         this.zt || (this.snapshot = this.buildSnapshot(), this.Bh(this.snapshot))
```

#### 234. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3860` → after: `L3894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3894) · [Before (L3860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3860)

```diff
-             } [YY]) && void 0 !== bY ? bY : 0
+             } [OO]) && void 0 !== EO ? EO : 0
```

#### 235. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3890-L3891` → after: `L3924-L3925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3924-L3925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3924-L3925) · [Before (L3890-L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3890-L3891)

```diff
-           name: this.translate(`skyblockGame:lampLightCharm${lY}`),
-           effect: this.translate(`skyblockGame:lampLightCharm${lY}Effect`),
+           name: this.translate(`skyblockGame:lampLightCharm${kO}`),
+           effect: this.translate(`skyblockGame:lampLightCharm${kO}Effect`),
```

#### 236. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3905` → after: `L3939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3939) · [Before (L3905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3905)

```diff
-           qY = null !== (YY = null === HY || void 0 === HY ? void 0 : HY.lampLightBalance) && void 0 !== YY ? YY : 0,
+           nO = null !== (OO = null === LO || void 0 === LO ? void 0 : LO.lampLightBalance) && void 0 !== OO ? OO : 0,
```

#### 237. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3908` → after: `L3942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3942) · [Before (L3908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3908)

```diff
-           yY = "ready" !== (null === HY || void 0 === HY ? void 0 : HY.lampLightStatus) || BY ? null !== (QY = this.refusalKey) && void 0 !== QY ? QY : VY : "skyblockGame:lampLightTooFar";
+           HO = "ready" !== (null === LO || void 0 === LO ? void 0 : LO.lampLightStatus) || dO ? null !== (yO = this.refusalKey) && void 0 !== yO ? yO : BO : "skyblockGame:lampLightTooFar";
```

#### 238. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3911` → after: `L3945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3945) · [Before (L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3911)

```diff
-           status: null !== (bY = null === HY || void 0 === HY ? void 0 : HY.lampLightStatus) && void 0 !== bY ? bY : "loading",
+           status: null !== (EO = null === LO || void 0 === LO ? void 0 : LO.lampLightStatus) && void 0 !== EO ? EO : "loading",
```

#### 239. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3936` → after: `L3970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3970) · [Before (L3936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3936)

```diff
-                 name: this.translate(`skyblockGame:lampLightTint${QY.charAt(0).toUpperCase()}${QY.slice(1)}`),
+                 name: this.translate(`skyblockGame:lampLightTint${yO.charAt(0).toUpperCase()}${yO.slice(1)}`),
```

#### 240. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3943` → after: `L3977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3977) · [Before (L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3943)

```diff
-                 colour: `rgb(${bY}, ${lY}, ${HY})`
+                 colour: `rgb(${EO}, ${kO}, ${LO})`
```

#### 241. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3957` → after: `L3991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3991) · [Before (L3957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3957)

```diff
-         this.Rp = YY, this.now = QY, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = NY.map((() => 0)), this.wornAt = NY.map((() => -1 / 0))
+         this.Bh = OO, this.now = yO, this.snapshot = null, this.pulseToken = 0, this.pulseAt = -1 / 0, this.flareToken = 0, this.flareAt = -1 / 0, this.setLitToken = 0, this.setLitAt = -1 / 0, this.wornTokens = IO.map((() => 0)), this.wornAt = IO.map((() => -1 / 0))
```

#### 242. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3965` → after: `L3999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R3999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3999) · [Before (L3965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3965)

```diff
-         if (!lY.includes(!0)) return this.snapshot = null, void this.Rp(null);
+         if (!kO.includes(!0)) return this.snapshot = null, void this.Bh(null);
```

#### 243. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3971-L3972` → after: `L4005-L4006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4005-L4006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4005-L4006) · [Before (L3971-L3972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3971-L3972)

```diff
-         let VY = null !== (QY = null === vY || void 0 === vY ? void 0 : vY.pulse) && void 0 !== QY ? QY : null,
-           yY = null !== (bY = null === vY || void 0 === vY ? void 0 : vY.flare) && void 0 !== bY ? bY : null;
+         let BO = null !== (yO = null === zO || void 0 === zO ? void 0 : zO.pulse) && void 0 !== yO ? yO : null,
+           HO = null !== (EO = null === zO || void 0 === zO ? void 0 : zO.flare) && void 0 !== EO ? EO : null;
```

#### 244. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3986` → after: `L4020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4020) · [Before (L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3986)

```diff
-           pulse: this.isPlaying(this.pulseAt, HY) ? VY : null,
+           pulse: this.isPlaying(this.pulseAt, LO) ? BO : null,
```

#### 245. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3988` → after: `L4022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4022) · [Before (L3988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3988)

```diff
-           flare: this.isPlaying(this.flareAt, HY) ? yY : null,
+           flare: this.isPlaying(this.flareAt, LO) ? HO : null,
```

#### 246. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3992` → after: `L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4026) · [Before (L3992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3992)

```diff
-         }, this.Rp(this.snapshot)
+         }, this.Bh(this.snapshot)
```

#### 247. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L3995` → after: `L4029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4029) · [Before (L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L3995)

```diff
-         this.snapshot = null, this.Rp(null)
+         this.snapshot = null, this.Bh(null)
```

#### 248. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4004` → after: `L4038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4038) · [Before (L4004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4004)

```diff
-         this.Rp = YY, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = YY => {
+         this.Bh = OO, this.bloom = null, this.snapshot = null, this.inRangeToken = 0, this.arrow = null, this.arrowTurn = NaN, this.mountArrow = OO => {
```

#### 249. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4012` → after: `L4046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4046) · [Before (L4012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4012)

```diff
-         this.bloom = YY.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.Rp(null))
+         this.bloom = OO.glowtideBloom, null === this.bloom && null !== this.snapshot && (this.snapshot = null, this.Bh(null))
```

#### 250. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4030-L4032` → after: `L4064-L4066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4064-L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4064-L4066) · [Before (L4030-L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4030-L4032)

```diff
-         (null === qY || yY.colour !== qY.colour || yY.inRange !== qY.inRange || !VY && yY.distance !== qY.distance) && (this.snapshot = yY, this.Rp(yY));
-         const pY = fY.d.computeShortestRotation(QY, (0, fY.Fb)([lY, 0, HY]));
-         null === this.arrow || Math.abs(pY - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${pY}rad)`, this.arrowTurn = pY)
+         (null === nO || HO.colour !== nO.colour || HO.inRange !== nO.inRange || !BO && HO.distance !== nO.distance) && (this.snapshot = HO, this.Bh(HO));
+         const QO = VO.c.computeShortestRotation(yO, (0, VO.nb)([kO, 0, LO]));
+         null === this.arrow || Math.abs(QO - this.arrowTurn) < .01 || (this.arrow.style.transform = `rotate(${QO}rad)`, this.arrowTurn = QO)
```

#### 251. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4035` → after: `L4069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4069) · [Before (L4035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4035)

```diff
-         this.bloom = null, this.arrow = null, this.snapshot = null, this.Rp(null)
+         this.bloom = null, this.arrow = null, this.snapshot = null, this.Bh(null)
```

#### 252. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4042` → after: `L4076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4076) · [Before (L4042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4042)

```diff
-         this.Rp = YY, this.now = QY, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
+         this.Bh = OO, this.now = yO, this.snapshot = null, this.fullToken = 0, this.fullAt = -1 / 0, this.burstToken = 0, this.burstAt = -1 / 0, this.gainToken = 0, this.gainAt = -1 / 0
```

#### 253. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4067` → after: `L4101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4101) · [Before (L4067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4067)

```diff
-         }, this.Rp(this.snapshot)
+         }, this.Bh(this.snapshot)
```

#### 254. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4070` → after: `L4104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4104) · [Before (L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4070)

```diff
-         this.snapshot = null, this.Rp(null)
+         this.snapshot = null, this.Bh(null)
```

#### 255. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4079` → after: `L4113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4113) · [Before (L4079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4079)

```diff
-         this.Rp = YY, this.snapshot = null, this.token = 0, this.timers = []
+         this.Bh = OO, this.snapshot = null, this.token = 0, this.timers = []
```

#### 256. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4101` → after: `L4135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4135) · [Before (L4101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4101)

```diff
-         const HY = Math.max(null !== bY && void 0 !== bY ? bY : QY, QY),
+         const LO = Math.max(null !== EO && void 0 !== EO ? EO : yO, yO),
```

#### 257. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4128` → after: `L4162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4162) · [Before (L4128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4128)

```diff
-         this.snapshot = YY, this.Rp(YY)
+         this.snapshot = OO, this.Bh(OO)
```

#### 258. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4180` → after: `L4214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4214) · [Before (L4180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4180)

```diff
-         }, this.Jf = YY => {
+         }, this.nt = OO => {
```

#### 259. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4190` → after: `L4224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4224) · [Before (L4190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4190)

```diff
-               HY = lY.tideChartLit & ~(null !== (bY = null === YY || void 0 === YY ? void 0 : YY.tideChartLit) && void 0 !== bY ? bY : 0);
+               LO = kO.tideChartLit & ~(null !== (EO = null === OO || void 0 === OO ? void 0 : OO.tideChartLit) && void 0 !== EO ? EO : 0);
```

#### 260. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4203` → after: `L4237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4237) · [Before (L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4203)

```diff
-           HY = null !== (bY = null === lY || void 0 === lY ? void 0 : lY.tideChartIsland) && void 0 !== bY ? bY : null,
+           LO = null !== (EO = null === kO || void 0 === kO ? void 0 : kO.tideChartIsland) && void 0 !== EO ? EO : null,
```

#### 261. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4253` → after: `L4287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4287) · [Before (L4253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4253)

```diff
-         return null !== (bY = YY.tideCharts.find((YY => YY.tideChartIsland === QY))) && void 0 !== bY ? bY : null
+         return null !== (EO = OO.tideCharts.find((OO => OO.tideChartIsland === yO))) && void 0 !== EO ? EO : null
```

#### 262. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4276` → after: `L4310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4310) · [Before (L4276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4276)

```diff
-           fY = [`${VY}: ${yY}.`];
+           VO = [`${BO}: ${HO}.`];
```

#### 263. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4300` → after: `L4334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4334) · [Before (L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4300)

```diff
-           castToken: null !== (bY = null === (lY = this.cast) || void 0 === lY ? void 0 : lY.token) && void 0 !== bY ? bY : 0
+           castToken: null !== (EO = null === (kO = this.cast) || void 0 === kO ? void 0 : kO.token) && void 0 !== EO ? EO : 0
```

#### 264. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4316` → after: `L4350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4350) · [Before (L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4316)

```diff
-           vY = null !== (YY = null !== (QY = null !== (bY = this.findChart(lY, this.open ? this.picked : null)) && void 0 !== bY ? bY : HY) && void 0 !== QY ? QY : this.findChart(lY, this.lastIsland)) && void 0 !== YY ? YY : lY.tideCharts[0],
+           zO = null !== (OO = null !== (yO = null !== (EO = this.findChart(kO, this.open ? this.picked : null)) && void 0 !== EO ? EO : LO) && void 0 !== yO ? yO : this.findChart(kO, this.lastIsland)) && void 0 !== OO ? OO : kO.tideCharts[0],
```

#### 265. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4322` → after: `L4356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4356) · [Before (L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4322)

```diff
-           card: vY === HY ? qY : this.describe(vY),
+           card: zO === LO ? nO : this.describe(zO),
```

#### 266. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4443` → after: `L4477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4477) · [Before (L4443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4443)

```diff
-           qY = null !== (YY = null !== (QY = null === (bY = vY.find((YY => YY.id === this.selected))) || void 0 === bY ? void 0 : bY.id) && void 0 !== QY ? QY : null === (lY = vY[0]) || void 0 === lY ? void 0 : lY.id) && void 0 !== YY ? YY : "";
+           nO = null !== (OO = null !== (yO = null === (EO = zO.find((OO => OO.id === this.selected))) || void 0 === EO ? void 0 : EO.id) && void 0 !== yO ? yO : null === (kO = zO[0]) || void 0 === kO ? void 0 : kO.id) && void 0 !== OO ? OO : "";
```

#### 267. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4458` → after: `L4492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4492) · [Before (L4458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4458)

```diff
-         this.Rp = YY, this.snapshot = null
+         this.Bh = OO, this.snapshot = null
```

#### 268. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4471` → after: `L4505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4505) · [Before (L4471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4471)

```diff
-             const YY = null !== (vY = HY.get(qY)) && void 0 !== vY ? vY : [];
+             const OO = null !== (zO = LO.get(nO)) && void 0 !== zO ? zO : [];
```

#### 269. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4497` → after: `L4531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4531) · [Before (L4497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4497)

```diff
-         }(YY), this.Rp(this.snapshot)
+         }(OO), this.Bh(this.snapshot)
```

#### 270. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4561` → after: `L4595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4595) · [Before (L4561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4561)

```diff
-         const HY = null !== bY.npcId && lY.includes(bY.npcId) ? bY.npcId : null !== (YY = lY[0]) && void 0 !== YY ? YY : null;
+         const LO = null !== EO.npcId && kO.includes(EO.npcId) ? EO.npcId : null !== (OO = kO[0]) && void 0 !== OO ? OO : null;
```

#### 271. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4568` → after: `L4602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4602) · [Before (L4568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4568)

```diff
-               styling: null !== (QY = null === (bY = this.speakers.get(YY)) || void 0 === bY ? void 0 : bY.dialogueSpeakerStyling) && void 0 !== QY ? QY : YY,
+               styling: null !== (yO = null === (EO = this.speakers.get(OO)) || void 0 === EO ? void 0 : EO.dialogueSpeakerStyling) && void 0 !== yO ? yO : OO,
```

#### 272. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4602` → after: `L4636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4636) · [Before (L4602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4602)

```diff
-           return [QY, "string" === typeof bY ? bY : this.translate(bY.translationKey)]
+           return [yO, "string" === typeof EO ? EO : this.translate(EO.translationKey)]
```

#### 273. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4606-L4608` → after: `L4640-L4642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4640-L4642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4640-L4642) · [Before (L4606-L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4606-L4608)

```diff
-     var Ml = bY(717),
-       al = bY(1577),
-       Xl = bY(105);
+     var Pk = EO(681),
+       rk = EO(1418),
+       Wk = EO(92);
```

#### 274. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4612` → after: `L4646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4646) · [Before (L4612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4612)

```diff
-       const QY = Ml.m[YY];
+       const yO = Pk.k[OO];
```

#### 275. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4645` → after: `L4679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4679) · [Before (L4645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4645)

```diff
-         const QY = null !== (YY = this.signatures) && void 0 !== YY ? YY : [],
+         const yO = null !== (OO = this.signatures) && void 0 !== OO ? OO : [],
```

#### 276. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4650-L4651` → after: `L4684-L4685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4684-L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4684-L4685) · [Before (L4650-L4651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4650-L4651)

```diff
-             key: `${YY.autographSignedAtMs}|${YY.autographSignerName}`,
-             name: (0, al.b)(YY.autographSignerName, !Xl.featureFlags.canSeeRealPlayerNames),
+             key: `${OO.autographSignedAtMs}|${OO.autographSignerName}`,
+             name: (0, rk.c)(OO.autographSignerName, !Wk.featureFlags.canSeeRealPlayerNames),
```

#### 277. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4769` → after: `L4803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4803) · [Before (L4769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4769)

```diff
-         }), kY), this.mailbox = new wb(FY, (() => iY() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), EY), this.quests.translateWithIcons = null !== bY && void 0 !== bY ? bY : null, this.skills.onLevelUp = YY => {
+         }), MO), this.mailbox = new mE(wO, (() => iO() || null !== this.portalTransit.getSnapshot() || null !== this.dailyReward.getSnapshot()), xO), this.quests.translateWithIcons = null !== EO && void 0 !== EO ? EO : null, this.skills.onLevelUp = OO => {
```

#### 278. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4776` → after: `L4810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4810) · [Before (L4776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4776)

```diff
-         return null === YY || QY <= 0 || !("hudPurseCoins" in YY) ? YY : {
+         return null === OO || yO <= 0 || !("hudPurseCoins" in OO) ? OO : {
```

#### 279. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4793` → after: `L4827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4827) · [Before (L4793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4793)

```diff
-         this.quests.translateWithIcons = null !== bY && void 0 !== bY ? bY : null, this.navigation.setTranslator(YY, QY), this.lampLight.setTranslator(YY, QY), this.mailbox.setItemName(lY);
+         this.quests.translateWithIcons = null !== EO && void 0 !== EO ? EO : null, this.navigation.setTranslator(OO, yO), this.lampLight.setTranslator(OO, yO), this.mailbox.setItemName(kO);
```

#### 280. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4801` → after: `L4835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4835) · [Before (L4801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4801)

```diff
-     var bH = bY(1391),
+     var kL = EO(1230),
```

#### 281. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4803-L4811` → after: `L4837-L4845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4837-L4845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4837-L4845) · [Before (L4803-L4811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4803-L4811)

```diff
-       HH = bY(16),
-       vH = bY(41701),
-       qH = bY(6046),
-       BH = bY(2676),
-       VH = bY(2503),
-       yH = bY(38443),
-       pH = bY(1517),
-       ZH = bY(1897),
-       fH = bY(1418);
+       zL = EO(21),
+       nL = EO(41363),
+       dL = EO(5910),
+       BL = EO(2574),
+       HL = EO(2391),
+       QL = EO(38142),
+       hL = EO(1358),
+       VL = EO(1759),
+       tL = EO(1265);
```

#### 282. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4819` → after: `L4853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4853) · [Before (L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4819)

```diff
-       const HY = (0, ZH.f)(Jl, QY.getHudSnapshot()),
+       const LO = (0, VL.k)(Mk, yO.getHudSnapshot()),
```

#### 283. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4821` → after: `L4855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4855) · [Before (L4821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4821)

```diff
-       (0, ZH.e)(IQ, (YY => {
+       (0, VL.g)(Yy, (OO => {
```

#### 284. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4825` → after: `L4859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4859) · [Before (L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4825)

```diff
-       (0, ZH.e)(Pb, (YY => {
+       (0, VL.g)(GE, (OO => {
```

#### 285. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4832` → after: `L4866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4866) · [Before (L4832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4832)

```diff
-             transform: `scale(${bY})`
+             transform: `scale(${EO})`
```

#### 286. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4845-L4846` → after: `L4879-L4880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4879-L4880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4879-L4880) · [Before (L4845-L4846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4845-L4846)

```diff
-       } = (0, HH.o)(["isTouchScreen"]), [pY, ZY] = (0, PY.useState)(null);
-       return (0, qH.o)(pY, ".SkyblockRightHud"), null !== HY || bY ? (0, fH.jsx)(vH.g, {
+       } = (0, zL.r)(["isTouchScreen"]), [QO, hO] = (0, GO.useState)(null);
+       return (0, dL.q)(QO, ".SkyblockRightHud"), null !== LO || EO ? (0, tL.jsx)(nL.d, {
```

#### 287. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4865` → after: `L4899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4899) · [Before (L4865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4865)

```diff
-                       color: fY.C.cyanUiText
+                       color: VO.v.cyanUiText
```

#### 288. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4870` → after: `L4904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4904) · [Before (L4870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4870)

```diff
-                       color: fY.C.goldUiText
+                       color: VO.v.goldUiText
```

#### 289. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4873` → after: `L4907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4907) · [Before (L4873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4873)

```diff
-                       level: (0, yH.g)(vY)
+                       level: (0, QL.c)(zO)
```

#### 290. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4881` → after: `L4915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4915) · [Before (L4881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4881)

```diff
-                     children: (0, fH.jsx)(BH.d, {
+                     children: (0, tL.jsx)(BL.c, {
```

#### 291. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4885` → after: `L4919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4919) · [Before (L4885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4885)

```diff
-                   }), (0, yH.g)(HY.hudPurseCoins)]
+                   }), (0, QL.c)(LO.hudPurseCoins)]
```

#### 292. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4901` → after: `L4935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4935) · [Before (L4901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4901)

```diff
-     var oH = bY(66027);
+     var wL = EO(65604);
```

#### 293. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4914` → after: `L4948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4948) · [Before (L4914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4914)

```diff
-         children: (0, fH.jsx)(oH.b, {
+         children: (0, tL.jsx)(wL.c, {
```

#### 294. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4919` → after: `L4953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4953) · [Before (L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4919)

```diff
-     const xH = bY(66223),
+     const DL = EO(65813),
```

#### 295. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4924` → after: `L4958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R4958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L4958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4958) · [Before (L4924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4924)

```diff
-       return null !== (bY = KH[YY]) && void 0 !== bY ? bY : KH[QY]
+       return null !== (EO = UL[OO]) && void 0 !== EO ? EO : UL[yO]
```

#### 296. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L4975-L4976` → after: `L5009-L5010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5009-L5010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5009-L5010) · [Before (L4975-L4976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L4975-L4976)

```diff
-     var GH = bY(6682),
-       AH = bY(1900);
+     var cL = EO(6501),
+       FL = EO(1768);
```

#### 297. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5016` → after: `L5050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5050) · [Before (L5016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5016)

```diff
-             transform: `scaleX(${QY/100})`
+             transform: `scaleX(${yO/100})`
```

#### 298. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5100` → after: `L5134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5134) · [Before (L5100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5100)

```diff
-               YY.style.left = `${QY.x}px`, YY.style.top = `${QY.y}px`
+               OO.style.left = `${yO.x}px`, OO.style.top = `${yO.y}px`
```

#### 299. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5112-L5113` → after: `L5146-L5147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5146-L5147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5146-L5147) · [Before (L5112-L5113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5112-L5113)

```diff
-     var cH = bY(66019),
-       hH = bY(66010);
+     var pL = EO(65594),
+       mL = EO(65585);
```

#### 300. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5121` → after: `L5155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5155) · [Before (L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5121)

```diff
-       const BY = (0, ZH.f)(pY, vY.getSnapshot()),
+       const dO = (0, VL.k)(QO, zO.getSnapshot()),
```

#### 301. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5130` → after: `L5164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5164) · [Before (L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5130)

```diff
-         FY = (0, cH.c)(fY, oY, `${BY.open}|${BY.tab}|${null===ZY||void 0===ZY||null===(QY=ZY.background)||void 0===QY?void 0:QY.geometryKey}`, null !== (bY = null === ZY || void 0 === ZY || null === (lY = ZY.background) || void 0 === lY ? void 0 : lY.ratio) && void 0 !== bY ? bY  … [truncated]
+         wO = (0, pL.e)(VO, gO, `${dO.open}|${dO.tab}|${null===hO||void 0===hO||null===(yO=hO.background)||void 0===yO?void 0:yO.geometryKey}`, null !== (EO = null === hO || void 0 === hO || null === (kO = hO.background) || void 0 === kO ? void 0 : kO.ratio) && void 0 !== EO ? EO  … [truncated]
```

#### 302. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5134` → after: `L5168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5168) · [Before (L5134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5134)

```diff
-           "--map-ratio": String(null !== (HY = null === xY || void 0 === xY ? void 0 : xY.ratio) && void 0 !== HY ? HY : 2),
+           "--map-ratio": String(null !== (LO = null === bO || void 0 === bO ? void 0 : bO.ratio) && void 0 !== LO ? LO : 2),
```

#### 303. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5139` → after: `L5173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5173) · [Before (L5139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5139)

```diff
-           transform: `translate(${100*FY.view.x}%, ${100*FY.view.y}%) scale(${FY.view.zoom})`
+           transform: `translate(${100*wO.view.x}%, ${100*wO.view.y}%) scale(${wO.view.zoom})`
```

#### 304. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5141` → after: `L5175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5175) · [Before (L5141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5141)

```diff
-       return (0, fH.jsx)(GH.c, {
+       return (0, tL.jsx)(cL.e, {
```

#### 305. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5180` → after: `L5214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5214) · [Before (L5180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5180)

```diff
-             }), (0, fH.jsx)(AH.j, {
+             }), (0, tL.jsx)(FL.h, {
```

#### 306. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5196` → after: `L5230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5230) · [Before (L5196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5196)

```diff
-                 style: oY ? eY : void 0,
+                 style: gO ? UO : void 0,
```

#### 307. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5229-L5230` → after: `L5263-L5264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5263-L5264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5263-L5264) · [Before (L5229-L5230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5229-L5230)

```diff
-                         left: `${YY.position[0]}%`,
-                         top: `${YY.position[1]}%`
+                         left: `${OO.position[0]}%`,
+                         top: `${OO.position[1]}%`
```

#### 308. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5232` → after: `L5266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5266) · [Before (L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5232)

```diff
-                       children: [(0, fH.jsxs)(AH.e, {
+                       children: [(0, tL.jsxs)(FL.d, {
```

#### 309. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5248` → after: `L5282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5282) · [Before (L5248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5248)

```diff
-                           children: (0, fH.jsx)(oH.b, {
+                           children: (0, tL.jsx)(wL.c, {
```

#### 310. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5265-L5266` → after: `L5299-L5300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5299-L5300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5299-L5300) · [Before (L5265-L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5265-L5266)

```diff
-                       left: `clamp(3rem, ${YY.position[0]}%, calc(100% - 3rem))`,
-                       top: `clamp(2rem, ${YY.position[1]}%, calc(100% - 2rem))`
+                       left: `clamp(3rem, ${OO.position[0]}%, calc(100% - 3rem))`,
+                       top: `clamp(2rem, ${OO.position[1]}%, calc(100% - 2rem))`
```

#### 311. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5268` → after: `L5302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5302) · [Before (L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5268)

```diff
-                     children: (0, fH.jsxs)(AH.e, {
+                     children: (0, tL.jsxs)(FL.d, {
```

#### 312. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5280` → after: `L5314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5314) · [Before (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5280)

```diff
-                         children: (0, fH.jsx)(oH.b, {
+                         children: (0, tL.jsx)(wL.c, {
```

#### 313. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5292` → after: `L5326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5326) · [Before (L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5292)

```diff
-               }), oY && (0, fH.jsx)(hH.e, {
+               }), gO && (0, tL.jsx)(mL.c, {
```

#### 314. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5334` → after: `L5368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5368) · [Before (L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5334)

```diff
-       } = (0, HH.o)(["isTouchScreen"]);
+       } = (0, zL.r)(["isTouchScreen"]);
```

#### 315. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5338` → after: `L5372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5372) · [Before (L5338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5338)

```diff
-         children: [vY && (0, fH.jsx)(AH.e, {
+         children: [zO && (0, tL.jsx)(FL.d, {
```

#### 316. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5364-L5365` → after: `L5398-L5399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5398-L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5398-L5399) · [Before (L5364-L5365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5364-L5365)

```diff
-                 left: `${YY.position[0]}%`,
-                 top: `${YY.position[1]}%`,
+                 left: `${OO.position[0]}%`,
+                 top: `${OO.position[1]}%`,
```

#### 317. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5369` → after: `L5403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5403) · [Before (L5369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5369)

```diff
-               children: (0, fH.jsx)(oH.b, {
+               children: (0, tL.jsx)(wL.c, {
```

#### 318. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5376` → after: `L5410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5410) · [Before (L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5376)

```diff
-             children: (0, fH.jsx)(oH.b, {
+             children: (0, tL.jsx)(wL.c, {
```

#### 319. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5414` → after: `L5448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5448) · [Before (L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5414)

```diff
-       } = (0, pH.B)(), HY = (0, ZH.f)(IQ, QY.getSnapshot()), vY = mH();
+       } = (0, hL.B)(), LO = (0, VL.k)(Yy, yO.getSnapshot()), zO = GL();
```

#### 320. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5416` → after: `L5450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5450) · [Before (L5416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5416)

```diff
-         children: ["hud" === bY && (0, fH.jsx)(vH.g, {
+         children: ["hud" === EO && (0, tL.jsx)(nL.d, {
```

#### 321. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5437` → after: `L5471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5471) · [Before (L5437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5437)

```diff
-         }), "hud" === bY && (0, fH.jsx)(vH.g, {
+         }), "hud" === EO && (0, tL.jsx)(nL.d, {
```

#### 322. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5461` → after: `L5495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5495) · [Before (L5461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5461)

```diff
-         }), "menu" === bY && (0, fH.jsx)(GH.c, {
+         }), "menu" === EO && (0, tL.jsx)(cL.e, {
```

#### 323. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5483` → after: `L5517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5517) · [Before (L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5483)

```diff
-               }), (0, fH.jsx)(AH.j, {
+               }), (0, tL.jsx)(FL.h, {
```

#### 324. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5492` → after: `L5526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5526) · [Before (L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5492)

```diff
-                 children: HY.skills.map((YY => (0, fH.jsxs)(AH.e, {
+                 children: LO.skills.map((OO => (0, tL.jsxs)(FL.d, {
```

#### 325. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5502` → after: `L5536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5536) · [Before (L5502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5502)

```diff
-                     children: (0, fH.jsx)(BH.d, {
+                     children: (0, tL.jsx)(BL.c, {
```

#### 326. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5517` → after: `L5551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5551) · [Before (L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5517)

```diff
-                       label: `${YY.label}: ${YY.xp}`
+                       label: `${OO.label}: ${OO.xp}`
```

#### 327. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5528` → after: `L5562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5562) · [Before (L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5528)

```diff
-                   children: (0, fH.jsx)(BH.d, {
+                   children: (0, tL.jsx)(BL.c, {
```

#### 328. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5564-L5566` → after: `L5598-L5600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5598-L5600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5598-L5600) · [Before (L5564-L5566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5564-L5566)

```diff
-     var iH = bY(1792),
-       uH = bY(7515),
-       OH = bY(438);
+     var lL = EO(1643),
+       TL = EO(7318),
+       uL = EO(399);
```

#### 329. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5575` → after: `L5609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5609) · [Before (L5575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5575)

```diff
-         children: (0, fH.jsx)(BH.d, {
+         children: (0, tL.jsx)(BL.c, {
```

#### 330. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5592` → after: `L5626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5626) · [Before (L5592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5592)

```diff
-           label: `${(0,OH.Bb)(QY)}: ${lY}`
+           label: `${(0,uL.kb)(yO)}: ${kO}`
```

#### 331. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5624` → after: `L5658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5658) · [Before (L5624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5624)

```diff
-                   children: (0, fH.jsx)(uH.b, {
+                   children: (0, tL.jsx)(TL.c, {
```

#### 332. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5628` → after: `L5662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5662) · [Before (L5628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5628)

```diff
-                   children: (0, fH.jsx)(uH.b, {
+                   children: (0, tL.jsx)(TL.c, {
```

#### 333. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5646` → after: `L5680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5680) · [Before (L5646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5646)

```diff
-                 children: (0, fH.jsx)(uH.b, {
+                 children: (0, tL.jsx)(TL.c, {
```

#### 334. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5667` → after: `L5701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5701) · [Before (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5667)

```diff
-       return (0, fH.jsxs)(AH.e, {
+       return (0, tL.jsxs)(FL.d, {
```

#### 335. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5678` → after: `L5712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5712) · [Before (L5678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5678)

```diff
-             children: (0, fH.jsx)(uH.b, {
+             children: (0, tL.jsx)(TL.c, {
```

#### 336. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5706` → after: `L5740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5740) · [Before (L5706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5706)

```diff
-       const lY = (0, ZH.f)(aQ, QY.getSnapshot()),
+       const kO = (0, VL.k)(Py, yO.getSnapshot()),
```

#### 337. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5727` → after: `L5761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5761) · [Before (L5727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5727)

```diff
-                   children: (0, fH.jsx)(uH.b, {
+                   children: (0, tL.jsx)(TL.c, {
```

#### 338. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5739` → after: `L5773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5773) · [Before (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5739)

```diff
-         }), "menu" === bY && (0, fH.jsx)(GH.c, {
+         }), "menu" === EO && (0, tL.jsx)(cL.e, {
```

#### 339. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5759` → after: `L5793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5793) · [Before (L5759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5759)

```diff
-               }), (0, fH.jsx)(AH.j, {
+               }), (0, tL.jsx)(FL.h, {
```

#### 340. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5804` → after: `L5838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5838) · [Before (L5804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5804)

```diff
-                   children: (0, fH.jsx)(uH.b, {
+                   children: (0, tL.jsx)(TL.c, {
```

#### 341. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5809` → after: `L5843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5843) · [Before (L5809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5809)

```diff
-                   children: (0, fH.jsx)(uH.b, {
+                   children: (0, tL.jsx)(TL.c, {
```

#### 342. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5824` → after: `L5858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5858) · [Before (L5824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5824)

```diff
-                 }), !lY.detail.completed && !lY.detail.tracked && (0, fH.jsx)(AH.n, {
+                 }), !kO.detail.completed && !kO.detail.tracked && (0, tL.jsx)(FL.j, {
```

#### 343. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5828` → after: `L5862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5862) · [Before (L5828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5828)

```diff
-                 }), lY.detail.canViewDialogue && (0, fH.jsx)(AH.e, {
+                 }), kO.detail.canViewDialogue && (0, tL.jsx)(FL.d, {
```

#### 344. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5839-L5840` → after: `L5873-L5874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5873-L5874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5873-L5874) · [Before (L5839-L5840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5839-L5840)

```diff
-     var IH = bY(1813),
-       sH = bY(4723);
+     var XL = EO(1674),
+       aL = EO(4618);
```

#### 345. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5843-L5844` → after: `L5877-L5878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5877-L5878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5877-L5878) · [Before (L5843-L5844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5843-L5844)

```diff
-       const vY = YY => "linear" === HY ? YY : {
-           Iv: HY,
+       const zO = OO => "linear" === LO ? OO : {
+           Wz: LO,
```

#### 346. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5853` → after: `L5887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5887) · [Before (L5853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5853)

```diff
-         Wv: QY,
+         Xz: yO,
```

#### 347. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L5855` → after: `L5889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R5889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5889) · [Before (L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L5855)

```diff
-         Ev: qY
+         Cz: nO
```

#### 348. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6013-L6015` → after: `L6047-L6049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6047-L6049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6047-L6049) · [Before (L6013-L6015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6013-L6015)

```diff
-     var lv = bY(41388),
-       Hv = bY(44706),
-       vv = bY(41385);
+     var Lz = EO(41084),
+       zz = EO(44369),
+       nz = EO(41077);
```

#### 349. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6023-L6024` → after: `L6057-L6058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6057-L6058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6057-L6058) · [Before (L6023-L6024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6023-L6024)

```diff
-         [qY, BY] = null !== (lY = YY.legs) && void 0 !== lY ? lY : [0, 0],
-         [VY, yY] = null !== (HY = QY.legs) && void 0 !== HY ? HY : [0, 0];
+         [nO, dO] = null !== (kO = OO.legs) && void 0 !== kO ? kO : [0, 0],
+         [BO, HO] = null !== (LO = yO.legs) && void 0 !== LO ? LO : [0, 0];
```

#### 350. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6230` → after: `L6264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6264) · [Before (L6230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6230)

```diff
-         return [QY, (0, vv.c)((0, lv.h)(bY), QY)]
+         return [yO, (0, nz.e)((0, Lz.c)(EO), yO)]
```

#### 351. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6236-L6237` → after: `L6270-L6271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6270-L6271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6270-L6271) · [Before (L6236-L6237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6236-L6237)

```diff
-         const bY = (0, Hv.c)(YY).poseRig;
-         return null !== (QY = ov[YY]) && void 0 !== QY ? QY : void 0 === bY ? null : Cv[bY]
+         const EO = (0, zz.b)(OO).poseRig;
+         return null !== (yO = wz[OO]) && void 0 !== yO ? yO : void 0 === EO ? null : gz[EO]
```

#### 352. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6247` → after: `L6281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6281) · [Before (L6247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6247)

```diff
-     const ev = (0, PY.lazy)((() => (0, sH.d)(bY.e(276).then((() => bY(68278))), (YY => YY.MobPreview))));
+     const Rz = (0, GO.lazy)((() => (0, aL.e)(EO.e(276).then((() => EO(67693))), (OO => OO.MobPreview))));
```

#### 353. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6276` → after: `L6310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6310) · [Before (L6276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6276)

```diff
-           }), (0, fH.jsx)(AH.j, {
+           }), (0, tL.jsx)(FL.h, {
```

#### 354. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6284` → after: `L6318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6318) · [Before (L6284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6284)

```diff
-             children: [(0, fH.jsx)(AH.e, {
+             children: [(0, tL.jsx)(FL.d, {
```

#### 355. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6290` → after: `L6324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6324) · [Before (L6290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6290)

```diff
-                 children: (0, fH.jsx)(IH.e, {
+                 children: (0, tL.jsx)(XL.c, {
```

#### 356. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6306` → after: `L6340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6340) · [Before (L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6306)

```diff
-                   animation: null !== (QY = xv(VY.bossMobType)) && void 0 !== QY ? QY : void 0
+                   animation: null !== (yO = Dz(BO.bossMobType)) && void 0 !== yO ? yO : void 0
```

#### 357. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6313` → after: `L6347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6347) · [Before (L6313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6313)

```diff
-             }), (0, fH.jsx)(AH.e, {
+             }), (0, tL.jsx)(FL.d, {
```

#### 358. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6319` → after: `L6353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6353) · [Before (L6319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6319)

```diff
-                 children: (0, fH.jsx)(IH.e, {
+                 children: (0, tL.jsx)(XL.c, {
```

#### 359. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6334` → after: `L6368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6368) · [Before (L6334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6334)

```diff
-               children: null !== (bY = VY.bossName) && void 0 !== bY ? bY : "???"
+               children: null !== (EO = BO.bossName) && void 0 !== EO ? EO : "???"
```

#### 360. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6346` → after: `L6380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6380) · [Before (L6346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6346)

```diff
-                     children: (0, fH.jsx)(BH.d, {
+                     children: (0, tL.jsx)(BL.c, {
```

#### 361. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6352` → after: `L6386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6386) · [Before (L6352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6352)

```diff
-               }), null === VY.lockedHintHighlight && (null !== (lY = VY.lockedHint) && void 0 !== lY ? lY : VY.summary)]
+               }), null === BO.lockedHintHighlight && (null !== (kO = BO.lockedHint) && void 0 !== kO ? kO : BO.summary)]
```

#### 362. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6364` → after: `L6398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6398) · [Before (L6364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6364)

```diff
-           }), (0, fH.jsx)(AH.s, {
+           }), (0, tL.jsx)(FL.o, {
```

#### 363. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6379` → after: `L6413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6413) · [Before (L6379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6379)

```diff
-       return (0, fH.jsxs)(AH.e, {
+       return (0, tL.jsxs)(FL.d, {
```

#### 364. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6414` → after: `L6448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6448) · [Before (L6414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6414)

```diff
-       const bY = (0, ZH.f)(SQ, QY.getSnapshot()),
+       const EO = (0, VL.k)(ey, yO.getSnapshot()),
```

#### 365. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6419` → after: `L6453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6453) · [Before (L6419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6419)

```diff
-       return bY.enabled ? (0, fH.jsxs)(GH.c, {
+       return EO.enabled ? (0, tL.jsxs)(cL.e, {
```

#### 366. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6444` → after: `L6478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6478) · [Before (L6444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6444)

```diff
-             }), (0, fH.jsx)(AH.j, {
+             }), (0, tL.jsx)(FL.h, {
```

#### 367. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6490` → after: `L6524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6524) · [Before (L6490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6490)

```diff
-       return (0, fH.jsxs)(AH.e, {
+       return (0, tL.jsxs)(FL.d, {
```

#### 368. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6501` → after: `L6535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6535) · [Before (L6501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6501)

```diff
-           children: (0, fH.jsx)(BH.d, {
+           children: (0, tL.jsx)(BL.c, {
```

#### 369. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6516` → after: `L6550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6550) · [Before (L6516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6516)

```diff
-             label: `${QY.name}: ${QY.progress}`
+             label: `${yO.name}: ${yO.progress}`
```

#### 370. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6536` → after: `L6570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6570) · [Before (L6536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6536)

```diff
-           children: (0, fH.jsx)(BH.d, {
+           children: (0, tL.jsx)(BL.c, {
```

#### 371. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6567` → after: `L6601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6601) · [Before (L6567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6567)

```diff
-       const bY = (0, ZH.f)(eb, QY.getSnapshot()),
+       const EO = (0, VL.k)(UE, yO.getSnapshot()),
```

#### 372. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6572` → after: `L6606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6606) · [Before (L6572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6572)

```diff
-       return bY.enabled ? (0, fH.jsx)(GH.c, {
+       return EO.enabled ? (0, tL.jsx)(cL.e, {
```

#### 373. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6594` → after: `L6628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6628) · [Before (L6594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6594)

```diff
-             }), (0, fH.jsx)(AH.j, {
+             }), (0, tL.jsx)(FL.h, {
```

#### 374. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6601` → after: `L6635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6635) · [Before (L6601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6601)

```diff
-             children: bY.categories.map((YY => (0, fH.jsxs)(AH.e, {
+             children: EO.categories.map((OO => (0, tL.jsxs)(FL.d, {
```

#### 375. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6612` → after: `L6646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6646) · [Before (L6612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6612)

```diff
-                 children: (0, fH.jsx)(BH.d, {
+                 children: (0, tL.jsx)(BL.c, {
```

#### 376. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6648` → after: `L6682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6682) · [Before (L6648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6648)

```diff
-       const bY = (0, ZH.f)(db, QY.getSnapshot()),
+       const EO = (0, VL.k)(jE, yO.getSnapshot()),
```

#### 377. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6653` → after: `L6687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6687) · [Before (L6653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6653)

```diff
-       return bY.enabled ? (0, fH.jsx)(GH.c, {
+       return EO.enabled ? (0, tL.jsx)(cL.e, {
```

#### 378. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6675` → after: `L6709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6709) · [Before (L6675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6675)

```diff
-             }), (0, fH.jsx)(AH.j, {
+             }), (0, tL.jsx)(FL.h, {
```

#### 379. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6682` → after: `L6716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6716) · [Before (L6682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6682)

```diff
-               children: lY(`skyblockDevQuests:state_${YY}`)
+               children: kO(`skyblockDevQuests:state_${OO}`)
```

#### 380. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6696` → after: `L6730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6730) · [Before (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6696)

```diff
-               }), lY(`skyblockDevQuests:edge_${YY}`)]
+               }), kO(`skyblockDevQuests:edge_${OO}`)]
```

#### 381. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6777` → after: `L6811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6811) · [Before (L6777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6777)

```diff
-         "--pop-at": `${nb}ms`,
+         "--pop-at": `${aE}ms`,
```

#### 382. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6783` → after: `L6817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6817) · [Before (L6783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6783)

```diff
-         "--ember-left": `${(4+92*(.618034*QY%1)).toFixed(1)}%`,
+         "--ember-left": `${(4+92*(.618034*yO%1)).toFixed(1)}%`,
```

#### 383. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6786-L6787` → after: `L6820-L6821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6820-L6821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6820-L6821) · [Before (L6786-L6787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6786-L6787)

```diff
-         "--ember-duration": `${(5.5+7*QY%5*.9).toFixed(1)}s`,
-         "--ember-delay": `${(-1.37*QY%8).toFixed(2)}s`
+         "--ember-duration": `${(5.5+7*yO%5*.9).toFixed(1)}s`,
+         "--ember-delay": `${(-1.37*yO%8).toFixed(2)}s`
```

#### 384. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6811` → after: `L6845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6845) · [Before (L6811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6811)

```diff
-       YY.style.setProperty("--part-size", `${Math.floor(Math.max(lY,Math.min(...vY)))}px`)
+       OO.style.setProperty("--part-size", `${Math.floor(Math.max(kO,Math.min(...zO)))}px`)
```

#### 385. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6819` → after: `L6853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6853) · [Before (L6819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6819)

```diff
-       const BY = (0, ZH.f)(Jb, qY.getSnapshot()),
+       const dO = (0, VL.k)(SE, nO.getSnapshot()),
```

#### 386. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6851` → after: `L6885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6885) · [Before (L6851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6851)

```diff
-         xY = null !== (bY = null === FY || void 0 === FY ? void 0 : FY.preview.tier) && void 0 !== bY ? bY : 0,
+         bO = null !== (EO = null === wO || void 0 === wO ? void 0 : wO.preview.tier) && void 0 !== EO ? EO : 0,
```

#### 387. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6867-L6870` → after: `L6901-L6904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6901-L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6901-L6904) · [Before (L6867-L6870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6867-L6870)

```diff
-                 "--x0": `${(.15*vY).toFixed(2)}rem`,
-                 "--y0": `${(.15*qY).toFixed(2)}rem`,
-                 "--x": `${vY.toFixed(2)}rem`,
-                 "--y": `${qY.toFixed(2)}rem`,
+                 "--x0": `${(.15*zO).toFixed(2)}rem`,
+                 "--y0": `${(.15*nO).toFixed(2)}rem`,
+                 "--x": `${zO.toFixed(2)}rem`,
+                 "--y": `${nO.toFixed(2)}rem`,
```

#### 388. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6872-L6873` → after: `L6906-L6907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6906-L6907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6906-L6907) · [Before (L6872-L6873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6872-L6873)

```diff
-                 "--size": `${yY.toFixed(2)}rem`,
-                 "--duration": `${Math.round(pY)}ms`,
+                 "--size": `${HO.toFixed(2)}rem`,
+                 "--duration": `${Math.round(QO)}ms`,
```

#### 389. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6885` → after: `L6919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6919) · [Before (L6885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6885)

```diff
-         LY = null !== DY && (0, fH.jsx)(BH.d, {
+         FO = null !== RO && (0, tL.jsx)(BL.c, {
```

#### 390. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6890` → after: `L6924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6924) · [Before (L6890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6890)

```diff
-       return (0, fH.jsx)(GH.c, {
+       return (0, tL.jsx)(cL.e, {
```

#### 391. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6918` → after: `L6952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6952) · [Before (L6918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6918)

```diff
-             }), (0, fH.jsx)(AH.j, {
+             }), (0, tL.jsx)(FL.h, {
```

#### 392. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6946` → after: `L6980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6980) · [Before (L6946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6946)

```diff
-                     children: (0, fH.jsx)(BH.d, {
+                     children: (0, tL.jsx)(BL.c, {
```

#### 393. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6958` → after: `L6992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R6992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L6992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6992) · [Before (L6958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6958)

```diff
-                 "--tier": null === DY ? "transparent" : fY.mb[DY.enchantmentTier]
+                 "--tier": null === RO ? "transparent" : VO.cb[RO.enchantmentTier]
```

#### 394. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L6971` → after: `L7005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7005) · [Before (L6971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L6971)

```diff
-                     children: (0, fH.jsx)(BH.d, {
+                     children: (0, tL.jsx)(BL.c, {
```

#### 395. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7043` → after: `L7077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7077) · [Before (L7043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7043)

```diff
-               }), (0, fH.jsxs)(AH.s, {
+               }), (0, tL.jsxs)(FL.o, {
```

#### 396. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7054-L7055` → after: `L7088-L7089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7088-L7089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7088-L7089) · [Before (L7054-L7055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7054-L7055)

```diff
-                       "--settle-y": `${bY.f.toFixed(2)}px`,
-                       "--settle-turn": `${(180*Math.atan2(bY.b,bY.a)/Math.PI).toFixed(2)}deg`
+                       "--settle-y": `${EO.f.toFixed(2)}px`,
+                       "--settle-turn": `${(180*Math.atan2(EO.b,EO.a)/Math.PI).toFixed(2)}deg`
```

#### 397. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7057` → after: `L7091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7091) · [Before (L7057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7057)

```diff
-                   }(CY.current), Sb(), qY.forge(!(0, zQ.e)())
+                   }(tO.current), eE(), nO.forge(!(0, oy.b)())
```

#### 398. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7065-L7066` → after: `L7099-L7100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7099-L7100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7099-L7100) · [Before (L7065-L7066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7065-L7066)

```diff
-                     children: (0, fH.jsx)(BH.d, {
-                       itemName: Ob.c,
+                     children: (0, tL.jsx)(BL.c, {
+                       itemName: TE.d,
```

#### 399. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7116` → after: `L7150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7150) · [Before (L7116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7116)

```diff
-     var iv = bY(66059);
+     var lz = EO(65641);
```

#### 400. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7130` → after: `L7164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7164) · [Before (L7130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7130)

```diff
-           children: (0, fH.jsx)(BH.d, {
+           children: (0, tL.jsx)(BL.c, {
```

#### 401. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7135` → after: `L7169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7169) · [Before (L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7135)

```diff
-           children: (0, yH.g)(bY)
+           children: (0, QL.c)(EO)
```

#### 402. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7174` → after: `L7208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7208) · [Before (L7174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7174)

```diff
-           children: [(0, fH.jsx)(BH.d, {
+           children: [(0, tL.jsx)(BL.c, {
```

#### 403. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7193` → after: `L7227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7227) · [Before (L7193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7193)

```diff
-           }), (0, fH.jsx)(AH.e, {
+           }), (0, tL.jsx)(FL.d, {
```

#### 404. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7202` → after: `L7236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7236) · [Before (L7202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7202)

```diff
-       }, bY.justBought ? HY : 0)
+       }, EO.justBought ? LO : 0)
```

#### 405. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7223` → after: `L7257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7257) · [Before (L7223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7223)

```diff
-       return (0, fH.jsx)(GH.c, {
+       return (0, tL.jsx)(cL.e, {
```

#### 406. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7267` → after: `L7301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7301) · [Before (L7267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7267)

```diff
-               }), (0, fH.jsx)(AH.j, {
+               }), (0, tL.jsx)(FL.h, {
```

#### 407. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7311` → after: `L7345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7345) · [Before (L7311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7311)

```diff
-       const bY = (0, ZH.f)(Ql, QY.getSnapshot()),
+       const EO = (0, VL.k)(yk, yO.getSnapshot()),
```

#### 408. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7357` → after: `L7391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7391) · [Before (L7357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7357)

```diff
-         className: lH()("SkyblockMoon", `Moon-${QY}`, bY),
+         className: LL()("SkyblockMoon", `Moon-${yO}`, EO),
```

#### 409. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7366` → after: `L7400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7400) · [Before (L7366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7366)

```diff
-       const bY = (0, ZH.f)(Hl, QY.getSnapshot()),
+       const EO = (0, VL.k)(Lk, yO.getSnapshot()),
```

#### 410. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7370` → after: `L7404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7404) · [Before (L7370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7370)

```diff
-       return bY.enabled ? (0, fH.jsx)(vH.g, {
+       return EO.enabled ? (0, tL.jsx)(nL.d, {
```

#### 411. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7401` → after: `L7435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7435) · [Before (L7401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7401)

```diff
-           children: (0, fH.jsx)(BH.d, {
+           children: (0, tL.jsx)(BL.c, {
```

#### 412. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7422` → after: `L7456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7456) · [Before (L7422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7422)

```diff
-       const bY = (0, ZH.f)(Hl, QY.getSnapshot()),
+       const EO = (0, VL.k)(Lk, yO.getSnapshot()),
```

#### 413. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7427` → after: `L7461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7461) · [Before (L7427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7427)

```diff
-       return bY.enabled ? (0, fH.jsx)(GH.c, {
+       return EO.enabled ? (0, tL.jsx)(cL.e, {
```

#### 414. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7453` → after: `L7487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7487) · [Before (L7453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7453)

```diff
-             }), (0, fH.jsx)(AH.j, {
+             }), (0, tL.jsx)(FL.h, {
```

#### 415. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7547` → after: `L7581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7581) · [Before (L7547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7547)

```diff
-             }), (0, fH.jsx)(AH.Y, {
+             }), (0, tL.jsx)(FL.X, {
```

#### 416. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7557` → after: `L7591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7591) · [Before (L7557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7557)

```diff
-           }) : (0, fH.jsx)(AH.e, {
+           }) : (0, tL.jsx)(FL.d, {
```

#### 417. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7566` → after: `L7600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7600) · [Before (L7566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7566)

```diff
-           }) : (0, fH.jsx)(AH.e, {
+           }) : (0, tL.jsx)(FL.d, {
```

#### 418. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7605` → after: `L7639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7639) · [Before (L7605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7605)

```diff
-         }) : (0, fH.jsx)(AH.e, {
+         }) : (0, tL.jsx)(FL.d, {
```

#### 419. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7625` → after: `L7659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7659) · [Before (L7625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7625)

```diff
-       const bY = (0, ZH.f)(Kl, QY.getSnapshot()),
+       const EO = (0, VL.k)(Dk, yO.getSnapshot()),
```

#### 420. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7710` → after: `L7744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7744) · [Before (L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7710)

```diff
-               }) : (0, fH.jsx)(AH.e, {
+               }) : (0, tL.jsx)(FL.d, {
```

#### 421. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7734` → after: `L7768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7768) · [Before (L7734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7734)

```diff
-       const bY = (0, ZH.f)(Kl, QY.getSnapshot()),
+       const EO = (0, VL.k)(Dk, yO.getSnapshot()),
```

#### 422. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7738` → after: `L7772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7772) · [Before (L7738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7738)

```diff
-       return bY.releasing ? (0, fH.jsx)(vH.g, {
+       return EO.releasing ? (0, tL.jsx)(nL.d, {
```

#### 423. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7773` → after: `L7807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7807) · [Before (L7773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7773)

```diff
-         className: lH()("SkyblockKeepersChairIsland", `Island-${QY.id}`, QY.favoured && "Aimed", !QY.relit && "Dark"),
+         className: LL()("SkyblockKeepersChairIsland", `Island-${yO.id}`, yO.favoured && "Aimed", !yO.relit && "Dark"),
```

#### 424. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7783` → after: `L7817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7817) · [Before (L7783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7783)

```diff
-             children: (0, fH.jsx)(BH.d, {
+             children: (0, tL.jsx)(BL.c, {
```

#### 425. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7800` → after: `L7834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7834) · [Before (L7800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7800)

```diff
-         }) : (0, fH.jsx)(AH.e, {
+         }) : (0, tL.jsx)(FL.d, {
```

#### 426. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7819-L7820` → after: `L7853-L7854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7853-L7854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7853-L7854) · [Before (L7819-L7820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7819-L7820)

```diff
-       const lY = (0, ZH.f)(yl, QY.getSnapshot()),
-         HY = (0, ZH.f)(Kl, bY.getSnapshot()),
+       const kO = (0, VL.k)(Hk, yO.getSnapshot()),
+         LO = (0, VL.k)(Dk, EO.getSnapshot()),
```

#### 427. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7828` → after: `L7862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7862) · [Before (L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7828)

```diff
-       return (0, fH.jsx)(GH.c, {
+       return (0, tL.jsx)(cL.e, {
```

#### 428. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7850` → after: `L7884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7884) · [Before (L7850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7850)

```diff
-             }), (0, fH.jsx)(AH.j, {
+             }), (0, tL.jsx)(FL.h, {
```

#### 429. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7921` → after: `L7955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7955) · [Before (L7921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7921)

```diff
-           }), QY.aimed && (0, fH.jsx)(AH.Y, {
+           }), yO.aimed && (0, tL.jsx)(FL.X, {
```

#### 430. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7943` → after: `L7977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7977) · [Before (L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7943)

```diff
-       } = (0, pH.B)(), lY = (0, ZH.f)(Zl, QY.getSnapshot());
+       } = (0, hL.B)(), kO = (0, VL.k)(hk, yO.getSnapshot());
```

#### 431. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7948` → after: `L7982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7982) · [Before (L7948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7948)

```diff
-       return (0, fH.jsx)(vH.g, {
+       return (0, tL.jsx)(nL.d, {
```

#### 432. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7959` → after: `L7993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7993) · [Before (L7959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7959)

```diff
-           }, `pulse:${lY.newsToken}`), (0, fH.jsx)("span", {
+           }, `pulse:${kO.newsToken}`), (0, tL.jsx)("span", {
```

#### 433. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7962` → after: `L7996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R7996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L7996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7996) · [Before (L7962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7962)

```diff
-             children: (0, fH.jsx)(BH.d, {
+             children: (0, tL.jsx)(BL.c, {
```

#### 434. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7966` → after: `L8000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8000) · [Before (L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7966)

```diff
-           }, `icon:${lY.newsToken}`), lY.freshCount > 0 && (0, fH.jsx)("span", {
+           }, `icon:${kO.newsToken}`), kO.freshCount > 0 && (0, tL.jsx)("span", {
```

#### 435. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L7998` → after: `L8032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8032) · [Before (L7998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L7998)

```diff
-             children: (0, fH.jsx)(BH.d, {
+             children: (0, tL.jsx)(BL.c, {
```

#### 436. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8047` → after: `L8081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8081) · [Before (L8047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8047)

```diff
-       } = (0, pH.B)(), HY = (0, ZH.f)(Ol, QY.getSnapshot()), vY = HY.islands.find((YY => YY.id === bY));
+       } = (0, hL.B)(), LO = (0, VL.k)(uk, yO.getSnapshot()), zO = LO.islands.find((OO => OO.id === EO));
```

#### 437. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8064` → after: `L8098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8098) · [Before (L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8064)

```diff
-           children: (0, fH.jsx)(BH.d, {
+           children: (0, tL.jsx)(BL.c, {
```

#### 438. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8077` → after: `L8111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8111) · [Before (L8077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8077)

```diff
-       const lY = (0, ZH.f)(Ol, bY.getSnapshot()),
+       const kO = (0, VL.k)(uk, EO.getSnapshot()),
```

#### 439. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8083-L8084` → after: `L8117-L8118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8117-L8118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8117-L8118) · [Before (L8083-L8084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8083-L8084)

```diff
-       const qY = null !== (QY = lY.islands.find((YY => YY.id === lY.selected))) && void 0 !== QY ? QY : null;
-       return (0, fH.jsx)(GH.c, {
+       const nO = null !== (yO = kO.islands.find((OO => OO.id === kO.selected))) && void 0 !== yO ? yO : null;
+       return (0, tL.jsx)(cL.e, {
```

#### 440. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8106` → after: `L8140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8140) · [Before (L8106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8106)

```diff
-             }), (0, fH.jsx)(AH.j, {
+             }), (0, tL.jsx)(FL.h, {
```

#### 441. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8122` → after: `L8156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8156) · [Before (L8122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8122)

```diff
-                 className: lH()("SkyblockReachLogTab", `Island-${YY.id}`, QY && "Selected", YY.charm.given && "GoldPage"),
+                 className: LL()("SkyblockReachLogTab", `Island-${OO.id}`, yO && "Selected", OO.charm.given && "GoldPage"),
```

#### 442. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8133` → after: `L8167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8167) · [Before (L8133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8133)

```diff
-             className: lH()("SkyblockRegularsPage", null !== qY && `Island-${qY.id}`),
+             className: LL()("SkyblockRegularsPage", null !== nO && `Island-${nO.id}`),
```

#### 443. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8168-L8169` → after: `L8202-L8203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8202-L8203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8202-L8203) · [Before (L8168-L8169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8168-L8169)

```diff
-         "--x": `${(88*(.618034*QY%1)).toFixed(1)}%`,
-         "--y": `${(10+37*QY%70).toFixed(1)}%`,
+         "--x": `${(88*(.618034*yO%1)).toFixed(1)}%`,
+         "--y": `${(10+37*yO%70).toFixed(1)}%`,
```

#### 444. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8179` → after: `L8213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8213) · [Before (L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8179)

```diff
-         "--left": `${(3+94*((.618034*QY+.3)%1)).toFixed(1)}%`,
+         "--left": `${(3+94*((.618034*yO+.3)%1)).toFixed(1)}%`,
```

#### 445. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8182-L8183` → after: `L8216-L8217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8216-L8217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8216-L8217) · [Before (L8182-L8183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8182-L8183)

```diff
-         "--duration": `${(8+7*QY%6*1.1).toFixed(1)}s`,
-         "--delay": `${(-1.73*QY%12).toFixed(2)}s`
+         "--duration": `${(8+7*yO%6*1.1).toFixed(1)}s`,
+         "--delay": `${(-1.73*yO%12).toFixed(2)}s`
```

#### 446. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8190` → after: `L8224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8224) · [Before (L8190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8190)

```diff
-           className: lH()("SkyblockReachLogDepths", null !== QY && `Island-${QY}`),
+           className: LL()("SkyblockReachLogDepths", null !== yO && `Island-${yO}`),
```

#### 447. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8195` → after: `L8229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8229) · [Before (L8195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8195)

```diff
-           }, `shaft${QY}`))), Vq.map(((YY, QY) => (0, fH.jsx)("span", {
+           }, `shaft${yO}`))), Hn.map(((OO, yO) => (0, tL.jsx)("span", {
```

#### 448. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8198` → after: `L8232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8232) · [Before (L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8198)

```diff
-           }, `mote${QY}`))), yq.map(((YY, QY) => (0, fH.jsx)("span", {
+           }, `mote${yO}`))), Qn.map(((OO, yO) => (0, tL.jsx)("span", {
```

#### 449. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8201` → after: `L8235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8235) · [Before (L8201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8201)

```diff
-           }, `bubble${QY}`)))]
+           }, `bubble${yO}`)))]
```

#### 450. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8221` → after: `L8255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8255) · [Before (L8221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8221)

```diff
-         title: `${bY("skyblockGame:hiddenWatersTitle")}: ${HY}`,
+         title: `${EO("skyblockGame:hiddenWatersTitle")}: ${LO}`,
```

#### 451. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8224` → after: `L8258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8258) · [Before (L8224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8224)

```diff
-           viewBox: `0 0 100 ${lY}`,
+           viewBox: `0 0 100 ${kO}`,
```

#### 452. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8269` → after: `L8303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8303) · [Before (L8269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8269)

```diff
-             children: (0, fH.jsx)(BH.d, {
+             children: (0, tL.jsx)(BL.c, {
```

#### 453. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8294` → after: `L8328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8328) · [Before (L8294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8294)

```diff
-       return YY ? Fq : xq
+       return OO ? bn : Dn
```

#### 454. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8369` → after: `L8403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8403) · [Before (L8369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8369)

```diff
-           children: (0, fH.jsx)(BH.d, {
+           children: (0, tL.jsx)(BL.c, {
```

#### 455. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8403` → after: `L8437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8437) · [Before (L8403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8403)

```diff
-           }), (0, fH.jsx)(BH.d, {
+           }), (0, tL.jsx)(BL.c, {
```

#### 456. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8459` → after: `L8493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8493) · [Before (L8459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8459)

```diff
-       const qY = (0, ZH.f)(Zl, lY.getSnapshot()),
+       const nO = (0, VL.k)(hk, kO.getSnapshot()),
```

#### 457. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8461` → after: `L8495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8495) · [Before (L8461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8461)

```diff
-           return (0, ZH.f)(Nl, YY.getSnapshot())
+           return (0, VL.k)(Yk, OO.getSnapshot())
```

#### 458. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8463` → after: `L8497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8497) · [Before (L8463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8463)

```diff
-         VY = (0, ZH.f)(Ol, HY.getSnapshot()),
+         BO = (0, VL.k)(uk, LO.getSnapshot()),
```

#### 459. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8469-L8470` → after: `L8503-L8504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8503-L8504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8503-L8504) · [Before (L8469-L8470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8469-L8470)

```diff
-       const ZY = null !== (QY = qY.pages.find((YY => YY.id === qY.selected))) && void 0 !== QY ? QY : null;
-       return (0, fH.jsx)(GH.c, {
+       const hO = null !== (yO = nO.pages.find((OO => OO.id === nO.selected))) && void 0 !== yO ? yO : null;
+       return (0, tL.jsx)(cL.e, {
```

#### 460. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8484` → after: `L8518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8518) · [Before (L8484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8484)

```diff
-             island: null !== (bY = null === ZY || void 0 === ZY ? void 0 : ZY.id) && void 0 !== bY ? bY : null
+             island: null !== (EO = null === hO || void 0 === hO ? void 0 : hO.id) && void 0 !== EO ? EO : null
```

#### 461. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8496` → after: `L8530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8530) · [Before (L8496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8496)

```diff
-             }), (0, fH.jsx)(AH.j, {
+             }), (0, tL.jsx)(FL.h, {
```

#### 462. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8513` → after: `L8547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8547) · [Before (L8513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8513)

```diff
-                 className: lH()("SkyblockReachLogTab", `Island-${YY.id}`, QY && "Selected", !YY.awake && "Asleep", YY.gold && "GoldPage", bY && "HasNews"),
+                 className: LL()("SkyblockReachLogTab", `Island-${OO.id}`, yO && "Selected", !OO.awake && "Asleep", OO.gold && "GoldPage", EO && "HasNews"),
```

#### 463. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8530` → after: `L8564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8564) · [Before (L8530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8530)

```diff
-             className: lH()("SkyblockReachLogPage", null !== ZY && `Island-${ZY.id}`),
+             className: LL()("SkyblockReachLogPage", null !== hO && `Island-${hO.id}`),
```

#### 464. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8543` → after: `L8577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8577) · [Before (L8543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8543)

```diff
-             className: lH()("SkyblockReachLogFooter", null !== ZY && `Island-${ZY.id}`, !0 === (null === ZY || void 0 === ZY ? void 0 : ZY.gold) && "GoldPage"),
+             className: LL()("SkyblockReachLogFooter", null !== hO && `Island-${hO.id}`, !0 === (null === hO || void 0 === hO ? void 0 : hO.gold) && "GoldPage"),
```

#### 465. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8560` → after: `L8594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8594) · [Before (L8560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8560)

```diff
-     var Pq = bY(7507);
+     var Zn = EO(7316);
```

#### 466. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8576` → after: `L8610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8610) · [Before (L8576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8576)

```diff
-         }), QY.lines.map((YY => (0, fH.jsx)(Pq.b, {
+         }), yO.lines.map((OO => (0, tL.jsx)(Zn.d, {
```

#### 467. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8588` → after: `L8622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8622) · [Before (L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8588)

```diff
-       } = (0, pH.B)(), lY = (0, ZH.f)(sl, QY.getSnapshot()), HY = mH();
+       } = (0, hL.B)(), kO = (0, VL.k)(ak, yO.getSnapshot()), LO = GL();
```

#### 468. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8591` → after: `L8625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8625) · [Before (L8591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8591)

```diff
-       return (0, fH.jsx)(GH.c, {
+       return (0, tL.jsx)(cL.e, {
```

#### 469. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8613` → after: `L8647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8647) · [Before (L8613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8613)

```diff
-             }), (0, fH.jsx)(AH.j, {
+             }), (0, tL.jsx)(FL.h, {
```

#### 470. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8623` → after: `L8657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8657) · [Before (L8623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8623)

```diff
-               children: lY.characters.map((YY => (0, fH.jsx)(AH.e, {
+               children: kO.characters.map((OO => (0, tL.jsx)(FL.d, {
```

#### 471. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8636` → after: `L8670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8670) · [Before (L8636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8636)

```diff
-               children: [null !== lY.questFocus && (0, fH.jsx)(AH.e, {
+               children: [null !== kO.questFocus && (0, tL.jsx)(FL.d, {
```

#### 472. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8660` → after: `L8694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8694) · [Before (L8660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8660)

```diff
-       const bY = (0, ZH.f)(Tl, QY.getSnapshot()),
+       const EO = (0, VL.k)(Ak, yO.getSnapshot()),
```

#### 473. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8665` → after: `L8699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8699) · [Before (L8665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8665)

```diff
-       return bY.enabled ? (0, fH.jsx)(GH.c, {
+       return EO.enabled ? (0, tL.jsx)(cL.e, {
```

#### 474. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8687` → after: `L8721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8721) · [Before (L8687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8687)

```diff
-             }), (0, fH.jsx)(AH.j, {
+             }), (0, tL.jsx)(FL.h, {
```

#### 475. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8722` → after: `L8756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8756) · [Before (L8722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8722)

```diff
-                 children: [null !== YY.rank && (0, fH.jsx)(IH.e, {
+                 children: [null !== OO.rank && (0, tL.jsx)(XL.c, {
```

#### 476. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8725` → after: `L8759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8759) · [Before (L8725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8725)

```diff
-                   kit: (0, IH.i)(YY.rank.icon)
+                   kit: (0, XL.e)(OO.rank.icon)
```

#### 477. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8790` → after: `L8824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8824) · [Before (L8790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8790)

```diff
-       const lY = (0, ZH.f)(XQ, QY.getNotificationSnapshot()),
+       const kO = (0, VL.k)(ry, yO.getNotificationSnapshot()),
```

#### 478. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8792` → after: `L8826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8826) · [Before (L8792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8792)

```diff
-       return (0, ZH.e)("qteStateUpdated", (YY => {
+       return (0, VL.g)("qteStateUpdated", (OO => {
```

#### 479. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8800` → after: `L8834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8834) · [Before (L8800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8800)

```diff
-           className: `SkyblockQuestNotification ${lY.kind} ${lY.phase}`,
+           className: `SkyblockQuestNotification ${kO.kind} ${kO.phase}`,
```

#### 480. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8802` → after: `L8836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8836) · [Before (L8802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8802)

```diff
-             "--quest-notification-duration": `${lY.durationMs}ms`,
+             "--quest-notification-duration": `${kO.durationMs}ms`,
```

#### 481. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8815` → after: `L8849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8849) · [Before (L8815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8815)

```diff
-               children: (0, fH.jsx)(BH.d, {
+               children: (0, tL.jsx)(BL.c, {
```

#### 482. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8827` → after: `L8861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8861) · [Before (L8827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8827)

```diff
-               children: (0, fH.jsx)(uH.b, {
+               children: (0, tL.jsx)(TL.c, {
```

#### 483. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8832` → after: `L8866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8866) · [Before (L8832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8832)

```diff
-               children: (0, fH.jsx)(uH.b, {
+               children: (0, tL.jsx)(TL.c, {
```

#### 484. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8837` → after: `L8871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8871) · [Before (L8837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8837)

```diff
-               children: (0, fH.jsx)(uH.b, {
+               children: (0, tL.jsx)(TL.c, {
```

#### 485. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8848` → after: `L8882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8882) · [Before (L8848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8848)

```diff
-         }, `waypoint-${lY.token}`)]
+         }, `waypoint-${kO.token}`)]
```

#### 486. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8854` → after: `L8888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8888) · [Before (L8854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8854)

```diff
-       return `${QY>>16&255}, ${QY>>8&255}, ${255&QY}`
+       return `${yO>>16&255}, ${yO>>8&255}, ${255&yO}`
```

#### 487. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8862` → after: `L8896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8896) · [Before (L8862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8862)

```diff
-       } = (0, pH.B)(), lY = (0, ZH.f)(Gb, QY.getSnapshot());
+       } = (0, hL.B)(), kO = (0, VL.k)(KE, yO.getSnapshot());
```

#### 488. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8872` → after: `L8906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8906) · [Before (L8872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8872)

```diff
-           "--portal-duration": `${lY.durationMs}ms`
+           "--portal-duration": `${kO.durationMs}ms`
```

#### 489. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8942-L8943` → after: `L8976-L8977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8976-L8977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8976-L8977) · [Before (L8942-L8943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8942-L8943)

```diff
-               left: `${HY.x}px`,
-               top: `${HY.y}px`,
+               left: `${LO.x}px`,
+               top: `${LO.y}px`,
```

#### 490. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8949` → after: `L8983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R8983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L8983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8983) · [Before (L8949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8949)

```diff
-             children: (0, fH.jsx)(BH.d, {
+             children: (0, tL.jsx)(BL.c, {
```

#### 491. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8979-L8982` → after: `L9013-L9016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9013-L9016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9013-L9016) · [Before (L8979-L8982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8979-L8982)

```diff
-             left: `${QY.x}px`,
-             top: `${QY.y}px`,
-             "--coin-bx": `${YY.x}px`,
-             "--coin-by": `${YY.y}px`,
+             left: `${yO.x}px`,
+             top: `${yO.y}px`,
+             "--coin-bx": `${OO.x}px`,
+             "--coin-by": `${OO.y}px`,
```

#### 492. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8985` → after: `L9019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9019) · [Before (L8985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8985)

```diff
-             "--coin-delay": `${jb(vY,lY)}ms`,
+             "--coin-delay": `${vE(zO,kO)}ms`,
```

#### 493. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L8988` → after: `L9022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9022) · [Before (L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L8988)

```diff
-           children: (0, fH.jsx)(BH.d, {
+           children: (0, tL.jsx)(BL.c, {
```

#### 494. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9008` → after: `L9042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9042) · [Before (L9008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9008)

```diff
-           children: [(0, fH.jsx)(BH.d, {
+           children: [(0, tL.jsx)(BL.c, {
```

#### 495. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9011` → after: `L9045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9045) · [Before (L9011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9011)

```diff
-           }), (0, yH.g)(bY.dailyRewardCoins)]
+           }), (0, QL.c)(EO.dailyRewardCoins)]
```

#### 496. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9014` → after: `L9048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9048) · [Before (L9014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9014)

```diff
-           children: [(0, fH.jsx)(BH.d, {
+           children: [(0, tL.jsx)(BL.c, {
```

#### 497. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9043` → after: `L9077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9077) · [Before (L9043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9043)

```diff
-               children: [(0, fH.jsx)(BH.d, {
+               children: [(0, tL.jsx)(BL.c, {
```

#### 498. `bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js` (Changed code · before: `L9046` → after: `L9080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90R9080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/20d78c37e8517cd1b03503fba497709e0c0012b2...build/bloxd.io/bgtm8b.a4ed267c#diff-1cc96937428652b95025cb2147ac158edbaa814532069d3a33a4eed6eb26dd90) · [After (L9080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bgtm8b.a4ed267c/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9080) · [Before (L9046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/20d78c37e8517cd1b03503fba497709e0c0012b2/bundles/bloxd.io/chunks/js/clientGame-skyblock-skyblockClient.js#L9046)

```diff
-               }), (0, yH.g)(YY.dailyRewardCoins)]
+               }), (0, QL.c)(OO.dailyRewardCoins)]
```
