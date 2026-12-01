# Changed — Bundle Modifications Report (Part 026 / 134)

- **Updated at**: `2026-12-02T03:48 JST`
- **Part**: `26 / 134` (**440** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 025](part-025.md) · [Part 027 →](part-027.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/115.js` (1zrnn8.1a81ae0c → 31brog.767ccb17 · continued)

- **File**: `bundles/bloxd.io/chunks/js/115.js` (3997 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387)

#### 2108. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16752-L16758` → after: `L16653-L16659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16653-L16659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16653-L16659) · [Before (L16752-L16758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16752-L16758)

```diff
-     var fe = Pe(59),
-       Ee = Pe(3547),
-       Ne = Pe(42117),
-       Qe = Pe(39497),
-       Fe = Pe(39177),
-       ge = Pe(2034),
-       Ue = Pe(26);
+     var sr = tr(72),
+       Kr = tr(3672),
+       Cr = tr(41937),
+       br = tr(39212),
+       kr = tr(38874),
+       Sr = tr(1995),
+       Rr = tr(33);
```

#### 2109. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16852` → after: `L16753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16753) · [Before (L16852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16852)

```diff
-         for (let Ne = 0; Ne < 4; Ne++) Pe.push((fe = Ne * Me + .35, Ee = (Ne + 1) * Me - .35, me(`M${ke+(Be=6+ee)*Math.cos(fe)} ${ke+Be*Math.sin(fe)} A${Be} ${Be} 0 0 1 ${ke+Be*Math.cos(Ee)} ${ke+Be*Math.sin(Ee)}`, 2)));
+         for (let Cr = 0; Cr < 4; Cr++) tr.push((sr = Cr * Lr + .35, Kr = (Cr + 1) * Lr - .35, ar(`M${yr+(pr=6+rr)*Math.cos(sr)} ${yr+pr*Math.sin(sr)} A${pr} ${pr} 0 0 1 ${yr+pr*Math.cos(Kr)} ${yr+pr*Math.sin(Kr)}`, 2)));
```

#### 2110. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16857` → after: `L16758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16758) · [Before (L16857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16857)

```diff
-       marksman: ee => [me(`M${26-ee/2} ${39+ee/2} L32 33 L${38+ee/2} ${39+ee/2}`, 2), ie(14 - ee, ke, 24 - ee, ke, 1.5), ie(40 + ee, ke, 50 + ee, ke, 1.5), ie(14 - ee, 30, 14 - ee, 34, 1.5), ie(50 + ee, 30, 50 + ee, 34, 1.5)],
+       marksman: rr => [ar(`M${26-rr/2} ${39+rr/2} L32 33 L${38+rr/2} ${39+rr/2}`, 2), qr(14 - rr, yr, 24 - rr, yr, 1.5), qr(40 + rr, yr, 50 + rr, yr, 1.5), qr(14 - rr, 30, 14 - rr, 34, 1.5), qr(50 + rr, 30, 50 + rr, 34, 1.5)],
```

#### 2111. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16866` → after: `L16767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16767) · [Before (L16866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16866)

```diff
-           ]) Pe.push(me(`M${ke+Be*Me} ${ke+fe*(Me-5)} L${ke+Be*Me} ${ke+fe*Me} L${ke+Be*(Me-5)} ${ke+fe*Me}`, 2));
+           ]) tr.push(ar(`M${yr+pr*Lr} ${yr+sr*(Lr-5)} L${yr+pr*Lr} ${yr+sr*Lr} L${yr+pr*(Lr-5)} ${yr+sr*Lr}`, 2));
```

#### 2112. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16879-L16881` → after: `L16780-L16782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16780-L16782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16780-L16782) · [Before (L16879-L16881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16879-L16881)

```diff
-       } = ee, fe = `<${Me}`;
-       for (const [Ee, Ne] of Object.entries(Pe)) fe += ` ${Ee}="${Ne}"`;
-       return void 0 === Be ? `${fe}/>` : `${fe}>${Be}</${Me}>`
+       } = rr, sr = `<${Lr}`;
+       for (const [Kr, Cr] of Object.entries(tr)) sr += ` ${Kr}="${Cr}"`;
+       return void 0 === pr ? `${sr}/>` : `${sr}>${pr}</${Lr}>`
```

#### 2113. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16889` → after: `L16790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16790) · [Before (L16889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16889)

```diff
-         }, this.tokens = [Ue.i.subscribe("aimingOverlay", (ee => {
+         }, this.tokens = [Rr.l.subscribe("aimingOverlay", (rr => {
```

#### 2114. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16891` → after: `L16792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16792) · [Before (L16891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16891)

```diff
-         })), Ue.i.subscribe("mouseState", (ee => {
+         })), Rr.l.subscribe("mouseState", (rr => {
```

#### 2115. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16906` → after: `L16807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16807) · [Before (L16906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16906)

```diff
-         } = this, Ee = fe.isAlive(this.localPlayerId) && null !== (Pe = null === (Be = fe.Pfe(this.localPlayerId)) || void 0 === Be ? void 0 : Be.name) && void 0 !== Pe ? Pe : null, Ne = (Qe = Ee) && Ke[Qe] || null;
+         } = this, Kr = sr.isAlive(this.localPlayerId) && null !== (tr = null === (pr = sr.csr(this.localPlayerId)) || void 0 === pr ? void 0 : pr.name) && void 0 !== tr ? tr : null, Cr = (br = Kr) && Nr[br] || null;
```

#### 2116. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16916` → after: `L16817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16817) · [Before (L16916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16916)

```diff
-           ie = null !== Fe && void 0 !== Fe ? Fe : 0;
+           qr = null !== kr && void 0 !== kr ? kr : 0;
```

#### 2117. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16922` → after: `L16823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16823) · [Before (L16922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16922)

```diff
-         for (const ee of this.tokens) Ue.i.unsubscribe(ee);
+         for (const rr of this.tokens) Rr.l.unsubscribe(rr);
```

#### 2118. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16928-L16929` → after: `L16829-L16830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16829-L16830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16829-L16830) · [Before (L16928-L16929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16928-L16929)

```diff
-           return `<svg viewBox="0 0 64 64">${ue[ee](Me).map(Ze).join("")}</svg>`
-         }(ee, Me), this.shapes = Array.from(null !== (Pe = null === (Be = this.element.firstElementChild) || void 0 === Be ? void 0 : Be.children) && void 0 !== Pe ? Pe : [])) : Me !== this.drawnGap && (this.drawnGap = Me, function(ee, Me, Pe) {
+           return `<svg viewBox="0 0 64 64">${vr[rr](Lr).map(wr).join("")}</svg>`
+         }(rr, Lr), this.shapes = Array.from(null !== (tr = null === (pr = this.element.firstElementChild) || void 0 === pr ? void 0 : pr.children) && void 0 !== tr ? tr : [])) : Lr !== this.drawnGap && (this.drawnGap = Lr, function(rr, Lr, tr) {
```

#### 2119. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16943` → after: `L16844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16844) · [Before (L16943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16943)

```diff
-         const Pe = ee * Qe.h / 2;
+         const tr = rr * br.i / 2;
```

#### 2120. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16947` → after: `L16848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16848) · [Before (L16947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16947)

```diff
-         const Me = 2 + ((0, Fe.f)(ee) - 1) * this.gapPerVh;
+         const Lr = 2 + ((0, kr.h)(rr) - 1) * this.gapPerVh;
```

#### 2121. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16954` → after: `L16855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16855) · [Before (L16954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16954)

```diff
-     var re = Pe(1251),
+     var jr = tr(1218),
```

#### 2122. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16956-L16963` → after: `L16857-L16864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16857-L16864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16857-L16864) · [Before (L16956-L16963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16956-L16963)

```diff
-       De = Pe(39134),
-       be = Pe(36302),
-       ve = Pe(2452),
-       ne = Pe(1355),
-       Ae = Pe(1697),
-       ae = Pe(39165),
-       oe = Pe(42123),
-       we = Pe(41887);
+       cr = tr(38839),
+       lr = tr(36100),
+       fr = tr(2441),
+       ur = tr(1317),
+       Hr = tr(1669),
+       Er = tr(38865),
+       Yr = tr(41940),
+       Fr = tr(41681);
```

#### 2123. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16980` → after: `L16881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16881) · [Before (L16980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16980)

```diff
-         this.wire = ee, Ue.i.cU(Je, ee, !0)
+         this.wire = rr, Rr.l.qN(ir, rr, !0)
```

#### 2124. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16983` → after: `L16884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16884) · [Before (L16983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16983)

```diff
-         const Me = "scoreboard" === ee[0] ? (0, we.e)(ee[5], this.scoreboard.endsAt) : 0;
+         const Lr = "scoreboard" === rr[0] ? (0, Fr.c)(rr[5], this.scoreboard.endsAt) : 0;
```

#### 2125. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16987` → after: `L16888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16888) · [Before (L16987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16987)

```diff
-         }, Ue.i.cU(Xe, this.scoreboard, !0)
+         }, Rr.l.qN(nr, this.scoreboard, !0)
```

#### 2126. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L16990` → after: `L16891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16891) · [Before (L16990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L16990)

```diff
-     var Ge = Pe(1456);
+     var Tr = tr(1423);
```

#### 2127. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17003` → after: `L16904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16904) · [Before (L17003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17003)

```diff
-         className: Ie()(Me, `Owner-${fe||"None"}`, `Leader-${Ne||"None"}`, {
+         className: gr()(Lr, `Owner-${sr||"None"}`, `Leader-${Cr||"None"}`, {
```

#### 2128. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17013` → after: `L16914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16914) · [Before (L17013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17013)

```diff
-             width: `${Ee}%`
+             width: `${Kr}%`
```

#### 2129. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17025` → after: `L16926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16926) · [Before (L17025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17025)

```diff
-         } = (0, ne.A)();
+         } = (0, ur.z)();
```

#### 2130. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17039` → after: `L16940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16940) · [Before (L17039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17039)

```diff
-                   className: Ie()("FrontlinePointMarkerHomeTurf", `Team-${fe}`),
+                   className: gr()("FrontlinePointMarkerHomeTurf", `Team-${sr}`),
```

#### 2131. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17072-L17073` → after: `L16973-L16974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16973-L16974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16973-L16974) · [Before (L17072-L17073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17072-L17073)

```diff
-       const Ee = (0, Ae.i)(Je, Me.getWire()),
-         Ne = (0, Ae.i)(Xe, Me.getScoreboard());
+       const Kr = (0, Hr.g)(ir, Lr.getWire()),
+         Cr = (0, Hr.g)(nr, Lr.getScoreboard());
```

#### 2132. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17085` → after: `L16986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16986) · [Before (L17085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17085)

```diff
-         }), (0, Ge.jsx)(De.i, {
+         }), (0, Tr.jsx)(cr.g, {
```

#### 2133. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17098` → after: `L16999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R16999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L16999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L16999) · [Before (L17098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17098)

```diff
-         } = (0, ne.A)();
+         } = (0, ur.z)();
```

#### 2134. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17102` → after: `L17003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17003) · [Before (L17102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17102)

```diff
-             className: Ie()("FrontlinePlate", `Status-${Be}`, `Leader-${Ee||"None"}`),
+             className: gr()("FrontlinePlate", `Status-${pr}`, `Leader-${Kr||"None"}`),
```

#### 2135. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17136` → after: `L17037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17037) · [Before (L17136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17136)

```diff
-             className: Ie()("FrontlinePlate", "FrontlineAlert", `Tone-${fe}`),
+             className: gr()("FrontlinePlate", "FrontlineAlert", `Tone-${sr}`),
```

#### 2136. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17154` → after: `L17055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17055) · [Before (L17154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17154)

```diff
-         } = (0, ne.A)(), Be = (0, fe.useRef)(null), Ee = function(ee, Me) {
+         } = (0, ur.z)(), pr = (0, sr.useRef)(null), Kr = function(rr, Lr) {
```

#### 2137. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17159-L17160` → after: `L17060-L17061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17060-L17061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17060-L17061) · [Before (L17159-L17160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17159-L17160)

```diff
-             const Pe = document.querySelector(`.${be.g}`),
-               fe = document.querySelector(`.${be.k}`),
+             const tr = document.querySelector(`.${lr.g}`),
+               sr = document.querySelector(`.${lr.i}`),
```

#### 2138. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17165` → after: `L17066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17066) · [Before (L17165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17165)

```diff
-                   Qe = Me.getBoundingClientRect().width - 2 * (null !== (ee = null === Ee || void 0 === Ee ? void 0 : Ee.getBoundingClientRect().width) && void 0 !== ee ? ee : 0),
+                   br = Lr.getBoundingClientRect().width - 2 * (null !== (rr = null === Kr || void 0 === Kr ? void 0 : Kr.getBoundingClientRect().width) && void 0 !== rr ? rr : 0),
```

#### 2139. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17172` → after: `L17073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17073) · [Before (L17172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17172)

```diff
-                 Me.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(de,14*Ne)))}px`), Be(ie)
+                 Lr.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(Br,14*Cr)))}px`), pr(qr)
```

#### 2140. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17234` → after: `L17135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17135) · [Before (L17234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17234)

```diff
-       } = (0, ne.A)(), Ne = String(Pe).padStart(3, "0"), Qe = Ne.search(/[1-9]/), Fe = -1 === Qe ? Ne : Ne.slice(0, Qe), ge = Math.min(20, Math.floor(Pe / Be * 20));
+       } = (0, ur.z)(), Cr = String(tr).padStart(3, "0"), br = Cr.search(/[1-9]/), kr = -1 === br ? Cr : Cr.slice(0, br), Sr = Math.min(20, Math.floor(tr / pr * 20));
```

#### 2141. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17236` → after: `L17137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17137) · [Before (L17236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17236)

```diff
-         className: Ie()("FrontlineTeamScore", fe, `Team-${Me}`),
+         className: gr()("FrontlineTeamScore", sr, `Team-${Lr}`),
```

#### 2142. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17277` → after: `L17178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17178) · [Before (L17277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17277)

```diff
-       const Pe = (0, ae.g)(Me);
+       const tr = (0, Er.h)(Lr);
```

#### 2143. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17282` → after: `L17183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17183) · [Before (L17282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17282)

```diff
-         children: (0, ae.c)(Pe)
+         children: (0, Er.b)(tr)
```

#### 2144. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17295` → after: `L17196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17196) · [Before (L17295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17295)

```diff
-     var ce = Pe(42127);
+     var Gr = tr(41949);
```

#### 2145. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17310-L17311` → after: `L17211-L17212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17211-L17212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17211-L17212) · [Before (L17310-L17311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17310-L17311)

```diff
-     var se = Pe(7605),
-       he = Pe(3847);
+     var Vr = tr(7705),
+       zr = tr(3966);
```

#### 2146. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17330` → after: `L17231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17231) · [Before (L17330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17330)

```diff
-         }, Ue.i.cU(te, this.view, !0)
+         }, Rr.l.qN(Ur, this.view, !0)
```

#### 2147. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17333-L17334` → after: `L17234-L17235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17234-L17235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17234-L17235) · [Before (L17333-L17334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17333-L17334)

```diff
-     var MM = Pe(3303);
-     const PM = (0, fe.lazy)((() => (0, he.e)(Promise.all([Pe.e(280), Pe.e(241)]).then((() => Pe(55422))), (ee => ee.FrontlineMvpLineup)))),
+     var LL = tr(3362);
+     const tL = (0, sr.lazy)((() => (0, zr.b)(Promise.all([tr.e(281), tr.e(242)]).then((() => tr(55026))), (rr => rr.FrontlineMvpLineup)))),
```

#### 2148. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17348` → after: `L17249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17249) · [Before (L17348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17348)

```diff
-       const Pe = (0, Ae.i)(te, Me.getView()),
+       const tr = (0, Hr.g)(Ur, Lr.getView()),
```

#### 2149. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17362-L17363` → after: `L17263-L17264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17263-L17264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17263-L17264) · [Before (L17362-L17363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17362-L17363)

```diff
-       } = (0, ne.A)();
-       (0, fe.useEffect)((() => (0, MM.f)()), []);
+       } = (0, ur.z)();
+       (0, sr.useEffect)((() => (0, LL.h)()), []);
```

#### 2150. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17377` → after: `L17278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17278) · [Before (L17377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17377)

```diff
-         className: Ie()("FrontlineRoundEnd", `Result-${Ne}`),
+         className: gr()("FrontlineRoundEnd", `Result-${Cr}`),
```

#### 2151. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17391` → after: `L17292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17292) · [Before (L17391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17391)

```diff
-             }), (de = Ee(EM[Ne]), /\p{Script=Arabic}/u.test(de) ? [de] : (0, se.b)(de)).map(((ee, Me) => (0, Ge.jsx)("span", {
+             }), (Br = Kr(KL[Cr]), /\p{Script=Arabic}/u.test(Br) ? [Br] : (0, Vr.e)(Br)).map(((rr, Lr) => (0, Tr.jsx)("span", {
```

#### 2152. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17446-L17447` → after: `L17347-L17348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17347-L17348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17347-L17348) · [Before (L17446-L17447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17446-L17447)

```diff
-       } = (0, ne.A)(), [fe, Ee, Ne, Qe, Fe] = Me, [ge, Ue] = Be(function(ee, Me) {
-         return 1 === Me && "damage" !== ee ? `frontlineRoundEnd:${ee}One` : `frontlineRoundEnd:${ee}`
+       } = (0, ur.z)(), [sr, Kr, Cr, br, kr] = Lr, [Sr, Rr] = pr(function(rr, Lr) {
+         return 1 === Lr && "damage" !== rr ? `frontlineRoundEnd:${rr}One` : `frontlineRoundEnd:${rr}`
```

#### 2153. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17453` → after: `L17354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17354) · [Before (L17453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17453)

```diff
-         className: Ie()("FrontlineMvpCard", `Place-${Pe+1}`, `Team-${Ee}`),
+         className: gr()("FrontlineMvpCard", `Place-${tr+1}`, `Team-${Kr}`),
```

#### 2154. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17455` → after: `L17356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17356) · [Before (L17455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17455)

```diff
-           "--revealMs": `${BM[Pe]}ms`
+           "--revealMs": `${pL[tr]}ms`
```

#### 2155. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17491` → after: `L17392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17392) · [Before (L17491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17491)

```diff
-         null === (ee = Ke) || void 0 === ee || ee.qD(!Pe), null === (Me = ke) || void 0 === Me || Me.qD(!Be)
+         null === (rr = Nr) || void 0 === rr || rr.UH(!tr), null === (Lr = yr) || void 0 === Lr || Lr.UH(!pr)
```

#### 2156. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17495` → after: `L17396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17396) · [Before (L17495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17495)

```diff
-           Ue = ee, Ke = new Se(ee, Qe), ke = new Ne.b(ee, Qe), ie = new je(Fe), Oe(), de = (0, Ee.S)((0, fe.createElement)(fe.Fragment, null, (0, fe.createElement)(Ye, {
+           Rr = rr, Nr = new xr(rr, br), yr = new Cr.d(rr, br), qr = new Qr(kr), er(), Br = (0, Kr.P)((0, sr.createElement)(sr.Fragment, null, (0, sr.createElement)(Ar, {
```

#### 2157. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17510` → after: `L17411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17411) · [Before (L17510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17510)

```diff
-           null === (Pe = Ke) || void 0 === Pe || Pe.frame(ee, Me.tanHalfFovY), null === (Be = ke) || void 0 === Be || Be.frame(Me.cameraHeading), null === (fe = ie) || void 0 === fe || fe.frame(Me, null !== (Ee = null === (Ne = Ue) || void 0 === Ne ? void 0 : Ne.getPositionView(Q … [truncated]
+           null === (tr = Nr) || void 0 === tr || tr.frame(rr, Lr.tanHalfFovY), null === (pr = yr) || void 0 === pr || pr.frame(Lr.cameraHeading), null === (sr = qr) || void 0 === sr || sr.frame(Lr, null !== (Kr = null === (Cr = Rr) || void 0 === Cr ? void 0 : Cr.getPositionView(b … [truncated]
```

#### 2158. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17513` → after: `L17414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17414) · [Before (L17513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17513)

```diff
-           "frontlineHud" === ee ? Fe.ZK(Me) : "frontlineScoreboard" === ee ? Fe.receiveScoreboard(Me) : "frontlineRoundEnd" === ee ? ge.ZK(Me) : "frontlinePrefs" === ee && (me = Me, Oe())
+           "frontlineHud" === rr ? kr.WN(Lr) : "frontlineScoreboard" === rr ? kr.receiveScoreboard(Lr) : "frontlineRoundEnd" === rr ? Sr.WN(Lr) : "frontlinePrefs" === rr && (ar = Lr, er())
```

#### 2159. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17518` → after: `L17419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17419) · [Before (L17518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17518)

```diff
-   42131: (ee, Me, Pe) => {
+   41955: (rr, Lr, tr) => {
```

#### 2160. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17577` → after: `L17478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17478) · [Before (L17577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17577)

```diff
-             "ballState" === ee ? (Fe = null !== (Pe = Me.eId) && void 0 !== Pe ? Pe : null, Fe || me()) : "frozen" === ee ? Qe = Me.frozen : "pitchInfo" === ee && (ge = Me.goalZRed, Ue = Me.goalZBlue, Ke = Math.abs(Ue - ge) / 2)
+             "ballState" === rr ? (kr = null !== (tr = Lr.eId) && void 0 !== tr ? tr : null, kr || ar()) : "frozen" === rr ? br = Lr.frozen : "pitchInfo" === rr && (Sr = Lr.goalZRed, Rr = Lr.goalZBlue, Nr = Math.abs(Rr - Sr) / 2)
```

#### 2161. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17579` → after: `L17480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17480) · [Before (L17579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17579)

```diff
-           IK: ee => {
+           ON: rr => {
```

#### 2162. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17585` → after: `L17486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17486) · [Before (L17585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17585)

```diff
-   42170: (ee, Me, Pe) => {
+   42001: (rr, Lr, tr) => {
```

#### 2163. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17595` → after: `L17496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17496) · [Before (L17595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17595)

```diff
-   42178: (ee, Me, Pe) => {
+   42007: (rr, Lr, tr) => {
```

#### 2164. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17609-L17611` → after: `L17510-L17512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17510-L17512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17510-L17512) · [Before (L17609-L17611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17609-L17611)

```diff
-     var fe = Pe(59),
-       Ee = Pe(40546),
-       Ne = Pe(349);
+     var sr = tr(72),
+       Kr = tr(40261),
+       Cr = tr(388);
```

#### 2165. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17615` → after: `L17516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17516) · [Before (L17615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17615)

```diff
-       return `${"Basic"===Me?"":`${Me} `}${"Simple"===ee?"":`${ee} `}Lucky Block`
+       return `${"Basic"===Lr?"":`${Lr} `}${"Simple"===rr?"":`${rr} `}Lucky Block`
```

#### 2166. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17628` → after: `L17529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17529) · [Before (L17628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17628)

```diff
-       ie = [...["Red", "Blue", "Green", "Yellow"].map((ee => `${(0,Ne.W)(ee)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", Ke, ...ke];
+       qr = [...["Red", "Blue", "Green", "Yellow"].map((rr => `${(0,Cr.cb)(rr)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", Nr, ...yr];
```

#### 2167. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17633` → after: `L17534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17534) · [Before (L17633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17633)

```diff
-     var me = Pe(666);
+     var ar = tr(674);
```

#### 2168. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17649-L17651` → after: `L17550-L17552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17550-L17552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17550-L17552) · [Before (L17649-L17651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17649-L17651)

```diff
-       length: me.v - me.r
-     }, ((ee, Me) => me.r + Me)), ...Array.from({
-       length: me.r
+       length: ar.s - ar.p
+     }, ((rr, Lr) => ar.p + Lr)), ...Array.from({
+       length: ar.p
```

#### 2169. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17661` → after: `L17562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17562) · [Before (L17661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17661)

```diff
-         (null === Be || void 0 === Be ? void 0 : Be.name) === ee && (null !== (Me = Be.amount) && void 0 !== Me ? Me : 1) <= 1 && Ze(ee) && this.pending.set(Pe, ee)
+         (null === pr || void 0 === pr ? void 0 : pr.name) === rr && (null !== (Lr = pr.amount) && void 0 !== Lr ? Lr : 1) <= 1 && wr(rr) && this.pending.set(tr, rr)
```

#### 2170. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17664` → after: `L17565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17565) · [Before (L17664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17664)

```diff
-         Me < me.r && null === this.inventory.itemAt(Me) && Ze(ee) && this.refill(Me, ee)
+         Lr < ar.p && null === this.inventory.itemAt(Lr) && wr(rr) && this.refill(Lr, rr)
```

#### 2171. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17677` → after: `L17578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17578) · [Before (L17677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17677)

```diff
-             if (!Qe || Ne < me.r && Me !== Pe) continue;
+             if (!br || Cr < ar.p && Lr !== tr) continue;
```

#### 2172. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17690-L17692` → after: `L17591-L17593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17591-L17593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17591-L17593) · [Before (L17690-L17692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17690-L17692)

```diff
-     var Se = Pe(3547),
-       re = Pe(80),
-       Ie = Pe(1251),
+     var xr = tr(3672),
+       jr = tr(88),
+       gr = tr(1218),
```

#### 2173. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17708-L17716` → after: `L17609-L17617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17609-L17617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17609-L17617) · [Before (L17708-L17716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17708-L17716)

```diff
-     var ae = Pe(340),
-       oe = Pe(3529),
-       we = Pe(24),
-       Je = Pe(3817),
-       Xe = Pe(2261),
-       le = Pe(39134),
-       Ge = Pe(1585);
-     var Ve = Pe(4545),
-       ye = Pe(1456);
+     var Er = tr(375),
+       Yr = tr(3644),
+       Fr = tr(26),
+       ir = tr(3939),
+       nr = tr(2227),
+       Dr = tr(38839),
+       Tr = tr(1554);
+     var Jr = tr(4648),
+       Wr = tr(1423);
```

#### 2174. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17718-L17720` → after: `L17619-L17621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17619-L17621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17619-L17621) · [Before (L17718-L17720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17718-L17720)

```diff
-       Basic: Ne.D.whiteUiText,
-       Rare: Ne.D.goldUiText,
-       Super: Ne.D.cyanUiText
+       Basic: Cr.P.whiteUiText,
+       Rare: Cr.P.goldUiText,
+       Super: Cr.P.cyanUiText
```

#### 2175. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17725` → after: `L17626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17626) · [Before (L17725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17725)

```diff
-       const ee = (0, oe.k)("currencyAmounts"),
+       const rr = (0, Yr.g)("currencyAmounts"),
```

#### 2176. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17727` → after: `L17628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17628) · [Before (L17727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17727)

```diff
-       return !Me || Me.hidden ? null : (0, ye.jsx)(le.i, {
+       return !Lr || Lr.hidden ? null : (0, Wr.jsx)(Dr.g, {
```

#### 2177. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17741` → after: `L17642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17642) · [Before (L17741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17741)

```diff
-       } = (0, we.o)(["openEverythingMenuName"]), ge = (0, Je.e)(), [Ue, Ke] = (0, fe.useState)(Ee), [ke, ie] = (0, fe.useState)(null), [de, me] = (0, fe.useState)(0), [Oe, Re] = (0, fe.useState)([]), ue = (0, fe.useRef)(Ee), Ze = (0, fe.useRef)(!1), Se = (0, fe.useRef)(null), Ie  … [truncated]
+       } = (0, Fr.q)(["openEverythingMenuName"]), Sr = (0, ir.d)(), [Rr, Nr] = (0, sr.useState)(Kr), [yr, qr] = (0, sr.useState)(null), [Br, ar] = (0, sr.useState)(0), [er, Zr] = (0, sr.useState)([]), vr = (0, sr.useRef)(Kr), wr = (0, sr.useRef)(!1), xr = (0, sr.useRef)(null), gr  … [truncated]
```

#### 2178. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17745` → after: `L17646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17646) · [Before (L17745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17745)

```diff
-         const Me = ge || Oe.length > 0 || (0, Ve.d)() ? 0 : (Pe = Ee - ee, Be = !Ze.current, Pe <= 0 || !Be && Pe < 40 ? 0 : Math.min(4, Math.ceil(Pe / 30)));
+         const Lr = Sr || er.length > 0 || (0, Jr.e)() ? 0 : (tr = Kr - rr, pr = !wr.current, tr <= 0 || !pr && tr < 40 ? 0 : Math.min(4, Math.ceil(tr / 30)));
```

#### 2179. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17765` → after: `L17666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17666) · [Before (L17765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17765)

```diff
-           const Pe = Ne.b.clamp((Me - Qe) / 600, 0, 1);
+           const tr = Cr.d.clamp((Lr - br) / 600, 0, 1);
```

#### 2180. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17774` → after: `L17675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17675) · [Before (L17774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17774)

```diff
-           const Pe = null !== (Me = Qe.find((Me => ee < ne(Me)))) && void 0 !== Me ? Me : "Super";
+           const tr = null !== (Lr = br.find((Lr => rr < ur(Lr)))) && void 0 !== Lr ? Lr : "Super";
```

#### 2181. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17777` → after: `L17678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17678) · [Before (L17777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17777)

```diff
-             progress: Ne.b.clamp(ee / ne(Pe), 0, 1)
+             progress: Cr.d.clamp(rr / ur(tr), 0, 1)
```

#### 2182. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17794` → after: `L17695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17695) · [Before (L17794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17794)

```diff
-                 transform: `scaleX(${ve.progress})`
+                 transform: `scaleX(${fr.progress})`
```

#### 2183. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17799` → after: `L17700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17700) · [Before (L17799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17799)

```diff
-                 animationDelay: `${null!==(Me=null===ke||void 0===ke?void 0:ke.delayMs)&&void 0!==Me?Me:0}ms`
+                 animationDelay: `${null!==(Lr=null===yr||void 0===yr?void 0:yr.delayMs)&&void 0!==Lr?Lr:0}ms`
```

#### 2184. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17805` → after: `L17706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17706) · [Before (L17805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17805)

```diff
-                 animationDelay: `${null!==(Be=null===ke||void 0===ke?void 0:ke.delayMs)&&void 0!==Be?Be:0}ms`
+                 animationDelay: `${null!==(pr=null===yr||void 0===yr?void 0:yr.delayMs)&&void 0!==pr?pr:0}ms`
```

#### 2185. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17807` → after: `L17708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17708) · [Before (L17807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17807)

```diff
-               children: (0, ye.jsx)(Xe.d, {
+               children: (0, Wr.jsx)(nr.b, {
```

#### 2186. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17811` → after: `L17712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17712) · [Before (L17811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17811)

```diff
-             }, null !== (Pe = null === ke || void 0 === ke ? void 0 : ke.id) && void 0 !== Pe ? Pe : 0), (0, ye.jsx)("span", {
+             }, null !== (tr = null === yr || void 0 === yr ? void 0 : yr.id) && void 0 !== tr ? tr : 0), (0, Wr.jsx)("span", {
```

#### 2187. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17814` → after: `L17715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17715) · [Before (L17814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17814)

```diff
-             }), oe && (0, ye.jsx)(Ge.c, {
+             }), Yr && (0, Wr.jsx)(Tr.d, {
```

#### 2188. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17844` → after: `L17745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17745) · [Before (L17844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17844)

```diff
-           transform: `translate(${Ne}px, ${Qe}px) scale(0.3)`,
+           transform: `translate(${Cr}px, ${br}px) scale(0.3)`,
```

#### 2189. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17847` → after: `L17748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17748) · [Before (L17847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17847)

```diff
-           transform: `translate(${Fe}px, ${ge}px) scale(1.3)`,
+           transform: `translate(${kr}px, ${Sr}px) scale(1.3)`,
```

#### 2190. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17851` → after: `L17752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17752) · [Before (L17851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17851)

```diff
-           transform: `translate(${fe.left}px, ${fe.top}px) scale(0.8)`,
+           transform: `translate(${sr.left}px, ${sr.top}px) scale(0.8)`,
```

#### 2191. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17865` → after: `L17766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17766) · [Before (L17865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17865)

```diff
-         children: (0, ye.jsx)(Xe.d, {
+         children: (0, Wr.jsx)(nr.b, {
```

#### 2192. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17871` → after: `L17772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17772) · [Before (L17871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17871)

```diff
-     var xe = Pe(26);
+     var Ir = tr(33);
```

#### 2193. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17883` → after: `L17784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17784) · [Before (L17883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17883)

```diff
-       return null !== (Me = qe[ee.split(" ")[0]]) && void 0 !== Me ? Me : "#e07bff"
+       return null !== (Lr = Mr[rr.split(" ")[0]]) && void 0 !== Lr ? Lr : "#e07bff"
```

#### 2194. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17906` → after: `L17807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17807) · [Before (L17906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17906)

```diff
-         this.cU()
+         this.qN()
```

#### 2195. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17921` → after: `L17822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17822) · [Before (L17921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17921)

```diff
-         Pe && this.cU()
+         tr && this.qN()
```

#### 2196. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17927` → after: `L17828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17828) · [Before (L17927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17927)

```diff
-         }, xe.i.cU(He, this.view)
+         }, Ir.l.qN(Xr, this.view)
```

#### 2197. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17930-L17931` → after: `L17831-L17832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17831-L17832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17831-L17832) · [Before (L17930-L17931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17930-L17931)

```diff
-     var ce = Pe(1697),
-       je = Pe(42137);
+     var Gr = tr(1669),
+       Qr = tr(41962);
```

#### 2198. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17940` → after: `L17841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17841) · [Before (L17940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17940)

```diff
-         Be(null !== (ee = null === (Pe = (0, je.e)(Me.slot)) || void 0 === Pe ? void 0 : Pe.getBoundingClientRect()) && void 0 !== ee ? ee : null)
+         pr(null !== (rr = null === (tr = (0, Qr.c)(Lr.slot)) || void 0 === tr ? void 0 : tr.getBoundingClientRect()) && void 0 !== rr ? rr : null)
```

#### 2199. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17966` → after: `L17867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17867) · [Before (L17966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17966)

```diff
-           const Ne = null !== (fe = null !== (Ee = document.querySelector(".BottomMiddleElements")) && void 0 !== Ee ? Ee : document.querySelector(".InGameUi")) && void 0 !== fe ? fe : document.body;
+           const Cr = null !== (sr = null !== (Kr = document.querySelector(".BottomMiddleElements")) && void 0 !== Kr ? Kr : document.querySelector(".InGameUi")) && void 0 !== sr ? sr : document.body;
```

#### 2200. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17970` → after: `L17871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17871) · [Before (L17970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17970)

```diff
-           }), Pe = Ne), Be((0, je.e)(Me))
+           }), tr = Cr), pr((0, Qr.c)(Lr))
```

#### 2201. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L17984` → after: `L17885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17885) · [Before (L17984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L17984)

```diff
-       const Pe = (0, ce.i)(He, Me.getView());
+       const tr = (0, Gr.g)(Xr, Lr.getView());
```

#### 2202. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18011` → after: `L17912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17912) · [Before (L18011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18011)

```diff
-           placeAgainstBeds: (0, Ee.b)()
+           placeAgainstBeds: (0, Kr.d)()
```

#### 2203. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18014` → after: `L17915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17915) · [Before (L18014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18014)

```diff
-           Qe = ee, ge = (0, Se.S)((0, fe.createElement)(fe.Fragment, null, (0, fe.createElement)(We), (0, fe.createElement)(te, {
+           br = rr, Sr = (0, xr.P)((0, sr.createElement)(sr.Fragment, null, (0, sr.createElement)(Or), (0, sr.createElement)(Ur, {
```

#### 2204. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18022-L18023` → after: `L17923-L17924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17923-L17924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17923-L17924) · [Before (L18022-L18023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18022-L18023)

```diff
-         IK: () => {
-           Ue.IK(), Ke.IK()
+         ON: () => {
+           Rr.ON(), Nr.ON()
```

#### 2205. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18026` → after: `L17927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17927) · [Before (L18026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18026)

```diff
-           "luckyGearUpgrade" === ee && Ke.ZK(Me)
+           "luckyGearUpgrade" === rr && Nr.WN(Lr)
```

#### 2206. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18043` → after: `L17944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17944) · [Before (L18043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18043)

```diff
-   42187: (ee, Me, Pe) => {
+   42013: (rr, Lr, tr) => {
```

#### 2207. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18053` → after: `L17954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17954) · [Before (L18053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18053)

```diff
-   42192: (ee, Me, Pe) => {
+   42018: (rr, Lr, tr) => {
```

#### 2208. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18057` → after: `L17958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17958) · [Before (L18057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18057)

```diff
-     var Be = Pe(26);
+     var pr = tr(33);
```

#### 2209. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18065` → after: `L17966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17966) · [Before (L18065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18065)

```diff
-           Me || "Workbench" !== fe.getMetaInfo(Qe).rootName || Be.i.cU("toggleMenu", "inventory|Workbench")
+           Lr || "Workbench" !== sr.getMetaInfo(br).rootName || pr.l.qN("toggleMenu", "inventory|Workbench")
```

#### 2210. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18070` → after: `L17971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17971) · [Before (L18070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18070)

```diff
-   42197: (ee, Me, Pe) => {
+   42027: (rr, Lr, tr) => {
```

#### 2211. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18074-L18076` → after: `L17975-L17977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17975-L17977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17975-L17977) · [Before (L18074-L18076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18074-L18076)

```diff
-     var Be = Pe(59),
-       fe = Pe(3547),
-       Ee = Pe(42206);
+     var pr = tr(72),
+       sr = tr(3672),
+       Kr = tr(42029);
```

#### 2212. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18094` → after: `L17995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R17995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L17995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L17995) · [Before (L18094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18094)

```diff
-           Pe = new Ee.l,
+           tr = new Kr.k,
```

#### 2213. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18100` → after: `L18001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18001) · [Before (L18100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18100)

```diff
-         const fe = `${Qe.indexOf(Me)}|${Be.join(",")}`;
+         const sr = `${br.indexOf(Lr)}|${pr.join(",")}`;
```

#### 2214. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18107-L18108` → after: `L18008-L18009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18008-L18009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18008-L18009) · [Before (L18107-L18108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18107-L18108)

```diff
-     var ge = Pe(26),
-       Ue = Pe(41046);
+     var Sr = tr(33),
+       Rr = tr(40768);
```

#### 2215. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18120` → after: `L18021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18021) · [Before (L18120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18120)

```diff
-         null === this.holdTimeout ? (this.card = ee, ge.i.cU(Ke, ee, !0), "task" === ee[0] && ee[4] && (this.holdTimeout = setTimeout((() => {
+         null === this.holdTimeout ? (this.card = rr, Sr.l.qN(Nr, rr, !0), "task" === rr[0] && rr[4] && (this.holdTimeout = setTimeout((() => {
```

#### 2216. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18130` → after: `L18031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18031) · [Before (L18130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18130)

```diff
-         ge.i.cU(ke, ee, !0)
+         Sr.l.qN(yr, rr, !0)
```

#### 2217. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18133` → after: `L18034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18034) · [Before (L18133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18133)

```diff
-         ge.i.cU(ie, ee, !0)
+         Sr.l.qN(qr, rr, !0)
```

#### 2218. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18144` → after: `L18045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18045) · [Before (L18144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18144)

```diff
-         (0, Ue.g)(Me, !fe), fe && (0, Ue.c)(Me, Math.round(100 * Be.x) / 100, Math.round(100 * Be.y) / 100)
+         (0, Rr.c)(Lr, !sr), sr && (0, Rr.b)(Lr, Math.round(100 * pr.x) / 100, Math.round(100 * pr.y) / 100)
```

#### 2219. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18147-L18150` → after: `L18048-L18051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18048-L18051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18048-L18051) · [Before (L18147-L18150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18147-L18150)

```diff
-     var me = Pe(2261),
-       Oe = Pe(1697),
-       Re = Pe(1355),
-       ue = Pe(1456);
+     var ar = tr(2227),
+       er = tr(1669),
+       Zr = tr(1317),
+       vr = tr(1423);
```

#### 2220. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18155` → after: `L18056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18056) · [Before (L18155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18155)

```diff
-       return (0, Oe.h)(ke, (() => {
+       return (0, er.d)(yr, (() => {
```

#### 2221. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18163` → after: `L18064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18064) · [Before (L18163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18163)

```diff
-       })), (0, Oe.h)(ie, (ee => {
+       })), (0, er.d)(qr, (rr => {
```

#### 2222. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18174` → after: `L18075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18075) · [Before (L18174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18174)

```diff
-               "--ob-pop-drift": `${ee.driftRem}rem`
+               "--ob-pop-drift": `${rr.driftRem}rem`
```

#### 2223. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18216` → after: `L18117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18117) · [Before (L18216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18216)

```diff
-       } = (0, Re.A)(), [Ee, Ne, Qe, Fe] = Me, ge = Object.hasOwn(re, Ee) ? fe(re[Ee]) : Ee, Ue = (0, Be.useRef)(Pe);
+       } = (0, Zr.z)(), [Kr, Cr, br, kr] = Lr, Sr = Object.hasOwn(jr, Kr) ? sr(jr[Kr]) : Kr, Rr = (0, pr.useRef)(tr);
```

#### 2224. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18255` → after: `L18156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18156) · [Before (L18255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18255)

```diff
-               children: (0, ue.jsx)(me.d, {
+               children: (0, vr.jsx)(ar.b, {
```

#### 2225. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18264` → after: `L18165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18165) · [Before (L18264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18264)

```diff
-               children: (0, ue.jsx)(me.d, {
+               children: (0, vr.jsx)(ar.b, {
```

#### 2226. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18273` → after: `L18174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18174) · [Before (L18273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18273)

```diff
-     var De = Pe(1251),
+     var cr = tr(1218),
```

#### 2227. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18275` → after: `L18176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18176) · [Before (L18275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18275)

```diff
-       ve = Pe(36302);
+       fr = tr(36100);
```

#### 2228. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18318` → after: `L18219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18219) · [Before (L18318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18318)

```diff
-       const Pe = (0, Oe.i)(Ke, Me.getCard());
+       const tr = (0, er.g)(Nr, Lr.getCard());
```

#### 2229. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18353` → after: `L18254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18254) · [Before (L18353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18353)

```diff
-       } = (0, Re.A)(), [Ke, ke] = (0, Be.useState)(null), ie = (0, ve.n)(Ke);
+       } = (0, Zr.z)(), [Nr, yr] = (0, pr.useState)(null), qr = (0, fr.k)(Nr);
```

#### 2230. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18372` → after: `L18273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18273) · [Before (L18372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18372)

```diff
-             children: [(0, ue.jsx)(me.d, {
+             children: [(0, vr.jsx)(ar.b, {
```

#### 2231. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18427` → after: `L18328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18328) · [Before (L18427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18427)

```diff
-               transform: `scaleX(${Be>0?Ee/Be:0})`
+               transform: `scaleX(${pr>0?Kr/pr:0})`
```

#### 2232. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18482` → after: `L18383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18383) · [Before (L18482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18482)

```diff
-           Ne = ee, Ue = new Fe(Ne), Ke = (0, fe.S)((0, Be.createElement)(Be.Fragment, null, (0, Be.createElement)(Ae, {
+           Cr = rr, Rr = new kr(Cr), Nr = (0, sr.P)((0, pr.createElement)(pr.Fragment, null, (0, pr.createElement)(Hr, {
```

#### 2233. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18495` → after: `L18396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18396) · [Before (L18495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18495)

```diff
-             null === (Pe = Ue) || void 0 === Pe || Pe.ZK(Me)
+             null === (tr = Rr) || void 0 === tr || tr.WN(Lr)
```

#### 2234. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18502` → after: `L18403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18403) · [Before (L18502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18502)

```diff
-         IK: () => {
+         ON: () => {
```

#### 2235. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18523` → after: `L18424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18424) · [Before (L18523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18523)

```diff
-   42206: (ee, Me, Pe) => {
+   42029: (rr, Lr, tr) => {
```

#### 2236. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18525` → after: `L18426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18426) · [Before (L18525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18525)

```diff
-       b: () => Qe,
+       c: () => br,
```

#### 2237. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18527-L18528` → after: `L18428-L18429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18428-L18429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18428-L18429) · [Before (L18527-L18528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18527-L18528)

```diff
-       h: () => Ne,
-       l: () => ge,
+       i: () => Cr,
+       k: () => Sr,
```

#### 2238. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18531-L18532` → after: `L18432-L18433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18432-L18433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18432-L18433) · [Before (L18531-L18532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18531-L18532)

```diff
-     var Be = Pe(42209),
-       fe = Pe(41082);
+     var pr = tr(42038),
+       sr = tr(40800);
```

#### 2239. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18550` → after: `L18451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18451) · [Before (L18550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18550)

```diff
-         let Ne = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Be.e;
+         let Cr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : pr.c;
```

#### 2240. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18640` → after: `L18541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18541) · [Before (L18640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18640)

```diff
-   42214: (ee, Me, Pe) => {
+   42041: (rr, Lr, tr) => {
```

#### 2241. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18646-L18652` → after: `L18547-L18553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18547-L18553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18547-L18553) · [Before (L18646-L18652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18646-L18652)

```diff
-     var Ee = Pe(59),
-       Ne = Pe(3547),
-       Qe = Pe(24),
-       Fe = Pe(1697),
-       ge = Pe(2329),
-       Ue = Pe(1355),
-       Ke = Pe(1251),
+     var Kr = tr(72),
+       Cr = tr(3672),
+       br = tr(26),
+       kr = tr(1669),
+       Sr = tr(2309),
+       Rr = tr(1317),
+       Nr = tr(1218),
```

#### 2242. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18654-L18661` → after: `L18555-L18562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18555-L18562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18555-L18562) · [Before (L18654-L18661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18654-L18661)

```diff
-       ie = Pe(1901),
-       de = Pe(42217),
-       me = Pe(39134),
-       Oe = Pe(1585),
-       Re = Pe(2261),
-       ue = Pe(2317),
-       Ze = Pe(4860),
-       Se = Pe(2034);
+       qr = tr(1864),
+       Br = tr(42050),
+       ar = tr(38839),
+       er = tr(1554),
+       Zr = tr(2227),
+       vr = tr(2299),
+       wr = tr(4978),
+       xr = tr(1995);
```

#### 2243. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18670` → after: `L18571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18571) · [Before (L18670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18670)

```diff
-     var De = Pe(26);
+     var cr = tr(33);
```

#### 2244. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18760` → after: `L18661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18661) · [Before (L18760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18760)

```diff
-       return null !== (Me = ae.get(ee)) && void 0 !== Me ? Me : null
+       return null !== (Lr = Er.get(rr)) && void 0 !== Lr ? Lr : null
```

#### 2245. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18824` → after: `L18725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18725) · [Before (L18824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18824)

```diff
-           this.placement.stop(), this.BK(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
+           this.placement.stop(), this.jN(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
```

#### 2246. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18826` → after: `L18727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18727) · [Before (L18826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18826)

```diff
-           this.placement.start(ee), (0, Ne.n)()
+           this.placement.start(rr), (0, Cr.i)()
```

#### 2247. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18828` → after: `L18729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18729) · [Before (L18828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18828)

```diff
-           this.api.sendCommand(`${fe} cancel`)
+           this.api.sendCommand(`${sr} cancel`)
```

#### 2248. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18836` → after: `L18737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18737) · [Before (L18836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18836)

```diff
-         this.pages = Je(Me, Pe), De.i.cU(Xe, this.pages, !0)
+         this.pages = ir(Lr, tr), cr.l.qN(nr, this.pages, !0)
```

#### 2249. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18840` → after: `L18741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18741) · [Before (L18840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18840)

```diff
-         this.openRequested = Me, this.IK()
+         this.openRequested = Lr, this.ON()
```

#### 2250. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18844` → after: `L18745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18745) · [Before (L18844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18844)

```diff
-         null === ee || Qe.d.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, ie.s)() || (0, Se.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = ee, (0, Ne.I)()))
+         null === rr || br.d.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, qr.s)() || (0, xr.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = rr, (0, Cr.C)()))
```

#### 2251. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18847` → after: `L18748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18748) · [Before (L18847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18847)

```diff
-         this.reported.has(ee) || (this.reported.add(ee), this.api.sendCommand(`${fe} report ${ee}`))
+         this.reported.has(rr) || (this.reported.add(rr), this.api.sendCommand(`${sr} report ${rr}`))
```

#### 2252. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18850` → after: `L18751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18751) · [Before (L18850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18850)

```diff
-     var Ge = Pe(1456);
+     var Tr = tr(1423);
```

#### 2253. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18857` → after: `L18758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18758) · [Before (L18857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18857)

```diff
-       const Pe = (0, Fe.i)(Xe, Me.getPages()),
+       const tr = (0, kr.g)(nr, Lr.getPages()),
```

#### 2254. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18860` → after: `L18761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18761) · [Before (L18860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18860)

```diff
-         } = (0, Qe.o)(["isTouchScreen"]),
+         } = (0, br.q)(["isTouchScreen"]),
```

#### 2255. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18863` → after: `L18764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18764) · [Before (L18863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18863)

```diff
-         } = (0, Ue.A)(),
+         } = (0, Rr.z)(),
```

#### 2256. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18866-L18868` → after: `L18767-L18769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18767-L18769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18767-L18769) · [Before (L18866-L18868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18866-L18868)

```diff
-       return (0, Ee.useEffect)((() => Ke ? (0, de.d)(Ve) : void 0), [Ke]), (0, Ze.e)((ee => Ke && ee.code === Ve && !ee.repeat && !(0, Se.isTypingInInput)()), (ee => {
-         (0, ie.T)(ee, !0, Ne.I)
-       })), null === Pe ? null : (0, Ge.jsx)(me.i, {
+       return (0, Kr.useEffect)((() => Nr ? (0, Br.b)(Jr) : void 0), [Nr]), (0, wr.e)((rr => Nr && rr.code === Jr && !rr.repeat && !(0, xr.isTypingInInput)()), (rr => {
+         (0, qr.V)(rr, !0, Cr.C)
+       })), null === tr ? null : (0, Tr.jsx)(ar.g, {
```

#### 2257. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18878` → after: `L18779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18779) · [Before (L18878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18878)

```diff
-             onClick: Ne.I,
+             onClick: Cr.C,
```

#### 2258. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18881` → after: `L18782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18782) · [Before (L18881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18881)

```diff
-               children: (0, Ge.jsx)(Re.d, {
+               children: (0, Tr.jsx)(Zr.b, {
```

#### 2259. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18885` → after: `L18786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18786) · [Before (L18885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18885)

```diff
-             }), fe("plotsGame:journalButton"), !Be && (0, Ge.jsx)(ue.e, {
+             }), sr("plotsGame:journalButton"), !pr && (0, Tr.jsx)(vr.d, {
```

#### 2260. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18888` → after: `L18789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18789) · [Before (L18888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18888)

```diff
-             }), "openJournal" === ge.hint && (0, Ge.jsx)(Oe.c, {
+             }), "openJournal" === Sr.hint && (0, Tr.jsx)(er.d, {
```

#### 2261. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18896` → after: `L18797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18797) · [Before (L18896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18896)

```diff
-     var Le = Pe(10699);
+     var Pr = tr(10657);
```

#### 2262. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18927` → after: `L18828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18828) · [Before (L18927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18927)

```diff
-         return `r${ee}|m${Number(Me)}`
+         return `r${rr}|m${Number(Lr)}`
```

#### 2263. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18961` → after: `L18862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18862) · [Before (L18961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18961)

```diff
-         const [, ie, de] = null !== (fe = Te.exec(Ke)) && void 0 !== fe ? fe : [];
+         const [, qr, Br] = null !== (sr = dr.exec(Nr)) && void 0 !== sr ? sr : [];
```

#### 2264. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18964` → after: `L18865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18865) · [Before (L18964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18964)

```diff
-           ke = null !== (me = null === (Oe = Ee[`${Ue}|meta|${[Ye.split("").filter(((ee,Me)=>ie.split("").some((ee=>{const Pe=Ye.indexOf(ee);return((Be?3-Pe:Pe)+Ne)%4===Me})))).join(""),de].filter(Boolean).join("|")}`]) || void 0 === Oe ? void 0 : Oe.id) && void 0 !== me ? me : Q … [truncated]
+           yr = null !== (ar = null === (er = Kr[`${Rr}|meta|${[Ar.split("").filter(((rr,Lr)=>qr.split("").some((rr=>{const tr=Ar.indexOf(rr);return((pr?3-tr:tr)+Cr)%4===Lr})))).join(""),Br].filter(Boolean).join("|")}`]) || void 0 === er ? void 0 : er.id) && void 0 !== ar ? ar : b … [truncated]
```

#### 2265. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18969` → after: `L18870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18870) · [Before (L18969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18969)

```diff
-           let Me = Ke.replace(`rot${ge}`, `rot${ee}`);
+           let Lr = Nr.replace(`rot${Sr}`, `rot${rr}`);
```

#### 2266. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18974` → after: `L18875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18875) · [Before (L18974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18974)

```diff
-             Me = `${fe[1]}|${ee.join("")}`
+             Lr = `${sr[1]}|${rr.join("")}`
```

#### 2267. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18976-L18977` → after: `L18877-L18878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18877-L18878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18877-L18878) · [Before (L18976-L18977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18976-L18977)

```diff
-           const Ne = `${Ue}|${Me}`;
-           if (ke = null !== (Re = null === (ue = Ee[Ne]) || void 0 === ue ? void 0 : ue.id) && void 0 !== Re ? Re : null, null === ke) {
+           const Cr = `${Rr}|${Lr}`;
+           if (yr = null !== (Zr = null === (vr = Kr[Cr]) || void 0 === vr ? void 0 : vr.id) && void 0 !== Zr ? Zr : null, null === yr) {
```

#### 2268. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L18991-L18992` → after: `L18892-L18893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18892-L18893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18892-L18893) · [Before (L18991-L18992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L18991-L18992)

```diff
-       const Ee = fe ? Me : ee;
-       return null === Be ? Ee : Be - Ee
+       const Kr = sr ? Lr : rr;
+       return null === pr ? Kr : pr - Kr
```

#### 2269. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19000-L19001` → after: `L18901-L18902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18901-L18902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18901-L18902) · [Before (L19000-L19001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19000-L19001)

```diff
-       const Ee = fe ? ee : Me;
-       return null === Be ? Ee : Be - Ee
+       const Kr = sr ? rr : Lr;
+       return null === pr ? Kr : pr - Kr
```

#### 2270. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19068` → after: `L18969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18969) · [Before (L19068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19068)

```diff
-       const Pe = `${ee}|${Me}`;
+       const tr = `${rr}|${Lr}`;
```

#### 2271. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19092` → after: `L18993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R18993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L18993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L18993) · [Before (L19092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19092)

```diff
-               throw new Error(`Invalid rotation: ${ee}`)
+               throw new Error(`Invalid rotation: ${rr}`)
```

#### 2272. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19099` → after: `L19000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19000) · [Before (L19099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19099)

```diff
-         }(Me, Fe, ge), Ke = He.for(Le.h), ke = Ee.map((ee => (0, Le.f)(Ke.turnBlockId((0, Le.j)(ee), Me, !1)))), ie = [];
+         }(Lr, kr, Sr), Nr = Xr.for(Pr.i), yr = Kr.map((rr => (0, Pr.f)(Nr.turnBlockId((0, Pr.m)(rr), Lr, !1)))), qr = [];
```

#### 2273. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19133` → after: `L19034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19034) · [Before (L19133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19133)

```diff
-             Be[Me[1]] = (null !== (Pe = Be[Me[1]]) && void 0 !== Pe ? Pe : 0) + 1
+             pr[Lr[1]] = (null !== (tr = pr[Lr[1]]) && void 0 !== tr ? tr : 0) + 1
```

#### 2274. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19154` → after: `L19055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19055) · [Before (L19154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19154)

```diff
-         this.shown = ee, this.topOpen = 0, null === ee && this.cU(null)
+         this.shown = rr, this.topOpen = 0, null === rr && this.qN(null)
```

#### 2275. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19158` → after: `L19059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19059) · [Before (L19158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19158)

```diff
-         null !== Be && (ee >= Me && (this.topOpen = Pe), this.cU(te(Be.id, Me - Be.y, ee >= Me ? Pe : this.topOpen + Pe)))
+         null !== pr && (rr >= Lr && (this.topOpen = tr), this.qN(Ur(pr.id, Lr - pr.y, rr >= Lr ? tr : this.topOpen + tr)))
```

#### 2276. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19162` → after: `L19063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19063) · [Before (L19162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19162)

```diff
-         (null === ee || void 0 === ee ? void 0 : ee.id) === (null === Me || void 0 === Me ? void 0 : Me.id) && (null === ee || void 0 === ee ? void 0 : ee.filled) === (null === Me || void 0 === Me ? void 0 : Me.filled) && (null === ee || void 0 === ee ? void 0 : ee.total) === (nu … [truncated]
+         (null === rr || void 0 === rr ? void 0 : rr.id) === (null === Lr || void 0 === Lr ? void 0 : Lr.id) && (null === rr || void 0 === rr ? void 0 : rr.filled) === (null === Lr || void 0 === Lr ? void 0 : Lr.filled) && (null === rr || void 0 === rr ? void 0 : rr.total) === (nu … [truncated]
```

#### 2277. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19176` → after: `L19077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19077) · [Before (L19176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19176)

```diff
-         this.plot = ee, De.i.cU(MM, ee, !0)
+         this.plot = rr, cr.l.qN(LL, rr, !0)
```

#### 2278. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19182` → after: `L19083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19083) · [Before (L19182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19182)

```diff
-         this.guide = ee, De.i.cU(PM, ee, !0)
+         this.guide = rr, cr.l.qN(tL, rr, !0)
```

#### 2279. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19185` → after: `L19086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19086) · [Before (L19185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19185)

```diff
-         De.i.cU(BM, void 0, !0)
+         cr.l.qN(pL, void 0, !0)
```

#### 2280. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19188-L19191` → after: `L19089-L19092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19089-L19092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19089-L19092) · [Before (L19188-L19191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19188-L19191)

```diff
-     var EM = Pe(1442),
-       NM = Pe(41129),
-       QM = Pe(39368),
-       FM = Pe(1727);
+     var KL = tr(1415),
+       CL = tr(40850),
+       bL = tr(39067),
+       kL = tr(1696);
```

#### 2281. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19200` → after: `L19101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19101) · [Before (L19200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19200)

```diff
-       } = (0, Ue.A)();
+       } = (0, Rr.z)();
```

#### 2282. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19204` → after: `L19105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19105) · [Before (L19204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19204)

```diff
-         ...(0, FM.d)(Me, "pointerup"),
+         ...(0, kL.e)(Lr, "pointerup"),
```

#### 2283. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19218-L19219` → after: `L19119-L19120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19119-L19120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19119-L19120) · [Before (L19218-L19219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19218-L19219)

```diff
-       } = (0, Ue.A)(), Qe = (0, Ee.useRef)(Me);
-       return Qe.current = Me, (0, EM.y)("popup", Qe, null === Be ? null : Be.onSkip, null !== Be, null, "controller:menusSkipTutorial"), (0, Ge.jsxs)(QM.d, {
+       } = (0, Rr.z)(), br = (0, Kr.useRef)(Lr);
+       return br.current = Lr, (0, KL.u)("popup", br, null === pr ? null : pr.onSkip, null !== pr, null, "controller:menusSkipTutorial"), (0, Tr.jsxs)(bL.h, {
```

#### 2284. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19260` → after: `L19161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19161) · [Before (L19260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19260)

```diff
-           children: (0, Ge.jsx)(Oe.c, {
+           children: (0, Tr.jsx)(er.d, {
```

#### 2285. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19290` → after: `L19191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19191) · [Before (L19290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19290)

```diff
-               transform: `scaleX(${Be/Pe})`
+               transform: `scaleX(${pr/tr})`
```

#### 2286. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19307` → after: `L19208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19208) · [Before (L19307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19307)

```diff
-       } = (0, Ue.A)(), {
+       } = (0, Rr.z)(), {
```

#### 2287. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19309` → after: `L19210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19210) · [Before (L19309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19309)

```diff
-       } = (0, Qe.o)(["isTouchScreen"]), Ee = Me.filled < 5;
+       } = (0, br.q)(["isTouchScreen"]), Kr = Lr.filled < 5;
```

#### 2288. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19316` → after: `L19217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19217) · [Before (L19316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19316)

```diff
-             children: (0, Ge.jsx)(Oe.c, {
+             children: (0, Tr.jsx)(er.d, {
```

#### 2289. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19321` → after: `L19222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19222) · [Before (L19321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19321)

```diff
-         }), (0, Ge.jsx)(me.i, {
+         }), (0, Tr.jsx)(ar.g, {
```

#### 2290. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19339` → after: `L19240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19240) · [Before (L19339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19339)

```diff
-       const Me = ge.s["alt-fire"][0];
+       const Lr = Sr.u["alt-fire"][0];
```

#### 2291. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19348` → after: `L19249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19249) · [Before (L19348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19348)

```diff
-         children: (0, Ge.jsx)(Oe.c, {
+         children: (0, Tr.jsx)(er.d, {
```

#### 2292. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19354-L19362` → after: `L19255-L19263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19255-L19263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19255-L19263) · [Before (L19354-L19362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19354-L19362)

```diff
-     var OM = Pe(1465),
-       RM = Pe(3817),
-       uM = Pe(40961),
-       ZM = Pe(40699),
-       SM = Pe(39400),
-       rM = Pe(10737),
-       IM = Pe(10761),
-       DM = Pe(349),
-       bM = Pe(40292);
+     var eL = tr(1429),
+       ZL = tr(3939),
+       vL = tr(40668),
+       wL = tr(40401),
+       xL = tr(39103),
+       jL = tr(10687),
+       gL = tr(10706),
+       cL = tr(388),
+       lL = tr(40049);
```

#### 2293. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19383` → after: `L19284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19284) · [Before (L19383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19383)

```diff
-       nM = [...SM.b.blockRemoveActionRoots, ...ZM.d, ...rM.i, "Board", "Code Block", "Custom Lobby Block"],
+       uL = [...xL.c.blockRemoveActionRoots, ...wL.e, ...jL.f, "Board", "Code Block", "Custom Lobby Block"],
```

#### 2294. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19390` → after: `L19291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19291) · [Before (L19390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19390)

```diff
-           Me = Math.max(...ee.map((ee => Le.h[ee].id))) + 1,
+           Lr = Math.max(...rr.map((rr => Pr.i[rr].id))) + 1,
```

#### 2295. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19410` → after: `L19311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19311) · [Before (L19410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19410)

```diff
-           } = Le.h[ke];
+           } = Pr.i[yr];
```

#### 2296. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19416` → after: `L19317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19317) · [Before (L19416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19416)

```diff
-             Be[ee] = ge(`${Me.rootName}|rot${Pe?Me.rot%4+1:Me.rot}|${Me.halfblockPlacement}|${de.replace("Right","Left")}`)
+             pr[rr] = Sr(`${Lr.rootName}|rot${tr?Lr.rot%4+1:Lr.rot}|${Lr.halfblockPlacement}|${Br.replace("Right","Left")}`)
```

#### 2297. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19418` → after: `L19319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19319) · [Before (L19418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19418)

```diff
-           fe[ee] = ie ? 1 : 0, Ee[ee] = Fe || null !== Me.open || ke in bM.b || Ue.has(Me.rootName) || void 0 !== (0, ZM.f)(Me.rootName) ? 1 : 0;
+           sr[rr] = qr ? 1 : 0, Kr[rr] = kr || null !== Lr.open || yr in lL.e || Rr.has(Lr.rootName) || void 0 !== (0, wL.g)(Lr.rootName) ? 1 : 0;
```

#### 2298. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19422` → after: `L19323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19323) · [Before (L19422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19422)

```diff
-           Ne[ee] = null !== Me.open || ZM.d.includes(me) || me.includes("Bookshelf") || me.includes("Mailbox") ? 1 : 0, Qe[ee] = null !== (Ke = (0, uM.g)(ee)) && void 0 !== Ke ? Ke : me
+           Cr[rr] = null !== Lr.open || wL.e.includes(ar) || ar.includes("Bookshelf") || ar.includes("Mailbox") ? 1 : 0, br[rr] = null !== (Nr = (0, vL.g)(rr)) && void 0 !== Nr ? Nr : ar
```

#### 2299. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19436` → after: `L19337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19337) · [Before (L19436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19436)

```diff
-       return Object.keys(Le.h).filter((ee => Le.h[ee].name === ee))
+       return Object.keys(Pr.i).filter((rr => Pr.i[rr].name === rr))
```

#### 2300. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19441` → after: `L19342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19342) · [Before (L19441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19441)

```diff
-       const Pe = Le.h[ee],
+       const tr = Pr.i[rr],
```

#### 2301. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19446-L19448` → after: `L19347-L19349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19347-L19349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19347-L19349) · [Before (L19446-L19448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19446-L19448)

```diff
-         [, ...Ee] = (null !== (Me = Pe.rootMetaDesc) && void 0 !== Me ? Me : ee).split("|"),
-         Ne = Ee.filter((ee => !("meta" === ee || AM.test(ee) || (0, IM.z)(Pe) && /^[nesw]+$/.test(ee) || rM.i.includes(Be) && /^[lrud]+$/.test(ee) || DM.A.includes(Be) && /^(left|right)$/.test(ee))));
-       return [Be, ...Ne].map((ee => "fenceGate" === Pe.model && ee === `rot${fe}` ? "rot" + ((fe - 1) % 2 + 1) : ee)).join("|")
+         [, ...Kr] = (null !== (Lr = tr.rootMetaDesc) && void 0 !== Lr ? Lr : rr).split("|"),
+         Cr = Kr.filter((rr => !("meta" === rr || HL.test(rr) || (0, gL.E)(tr) && /^[nesw]+$/.test(rr) || jL.f.includes(pr) && /^[lrud]+$/.test(rr) || cL.O.includes(pr) && /^(left|right)$/.test(rr))));
+       return [pr, ...Cr].map((rr => "fenceGate" === tr.model && rr === `rot${sr}` ? "rot" + ((sr - 1) % 2 + 1) : rr)).join("|")
```

#### 2302. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19468` → after: `L19369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19369) · [Before (L19468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19468)

```diff
-       return vM.get(Le.h[ee].meta.rootName)
+       return fL.get(Pr.i[rr].meta.rootName)
```

#### 2303. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19470-L19471` → after: `L19371-L19372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19371-L19372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19371-L19372) · [Before (L19470-L19471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19470-L19471)

```diff
-     var yM = Pe(42209),
-       LM = Pe(219);
+     var WL = tr(42038),
+       PL = tr(192);
```

#### 2304. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19477` → after: `L19378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19378) · [Before (L19477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19477)

```diff
-         const Me = LM.e.UK;
+         const Lr = PL.i.EN;
```

#### 2305. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19504` → after: `L19405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19405) · [Before (L19504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19504)

```diff
-     var WM = Pe(42206);
+     var OL = tr(42029);
```

#### 2306. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19529` → after: `L19430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19430) · [Before (L19529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19529)

```diff
-         Me.set(Ne, (null !== (Pe = Me.get(Ne)) && void 0 !== Pe ? Pe : 0) + 1)
+         Lr.set(Cr, (null !== (tr = Lr.get(Cr)) && void 0 !== tr ? tr : 0) + 1)
```

#### 2307. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19571` → after: `L19472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19472) · [Before (L19571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19571)

```diff
-           const Ne = null !== (Me = null === (Pe = this.placing) || void 0 === Pe ? void 0 : Pe.rotation) && void 0 !== Me ? Me : 0,
+           const Cr = null !== (Lr = null === (tr = this.placing) || void 0 === tr ? void 0 : tr.rotation) && void 0 !== Lr ? Lr : 0,
```

#### 2308. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19575` → after: `L19476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19476) · [Before (L19575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19575)

```diff
-             Fe = this.api.pI(this.localPlayerId),
+             kr = this.api.ZH(this.localPlayerId),
```

#### 2309. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19601` → after: `L19502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19502) · [Before (L19601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19601)

```diff
-             }(this.api, Qe, Fe, this.camera.forward)) && void 0 !== Ee ? Ee : this.cornerOnTarget(Qe)) && void 0 !== Be ? Be : [Math.floor(Fe[0]) + 2, Math.floor(Fe[2])];
+             }(this.api, br, kr, this.camera.forward)) && void 0 !== Kr ? Kr : this.cornerOnTarget(br)) && void 0 !== pr ? pr : [Math.floor(kr[0]) + 2, Math.floor(kr[2])];
```

#### 2310. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19612` → after: `L19513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19513) · [Before (L19612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19612)

```diff
-           }, this.update(), this.api.sendCommand(`${fe} preview`)
+           }, this.update(), this.api.sendCommand(`${sr} preview`)
```

#### 2311. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19654` → after: `L19555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19555) · [Before (L19654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19654)

```diff
-           ee.waiting || (ee.blocked ? this.cU({
+           rr.waiting || (rr.blocked ? this.qN({
```

#### 2312. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19665` → after: `L19566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19566) · [Before (L19665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19665)

```diff
-           this.api.sendCommand(`${fe} place ${Me} ${Be.join(" ")} ${Pe}`), ee.sent = {
+           this.api.sendCommand(`${sr} place ${Lr} ${pr.join(" ")} ${tr}`), rr.sent = {
```

#### 2313. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19672` → after: `L19573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19573) · [Before (L19672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19672)

```diff
-           null !== this.placing && (this.close(), this.api.sendCommand(`${fe} preview off`))
+           null !== this.placing && (this.close(), this.api.sendCommand(`${sr} preview off`))
```

#### 2314. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19713` → after: `L19614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19614) · [Before (L19713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19713)

```diff
-         const [Me, Pe, Be] = this.api.pI(this.localPlayerId);
+         const [Lr, tr, pr] = this.api.ZH(this.localPlayerId);
```

#### 2315. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19754` → after: `L19655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19655) · [Before (L19754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19754)

```diff
-         this.placing = null, this.meshes.dispose(), this.cU(null)
+         this.placing = null, this.meshes.dispose(), this.qN(null)
```

#### 2316. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19762` → after: `L19663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19663) · [Before (L19762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19762)

```diff
-         } = this.placing, fe = new WM.l, Ee = [];
+         } = this.placing, sr = new OL.k, Kr = [];
```

#### 2317. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19775` → after: `L19676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19676) · [Before (L19775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19775)

```diff
-           Ne ||= Fe, Qe += Ue ? 1 : 0, Fe || Ue ? fe.add(ee, Me, Be, WM.e, WM.b) : fe.add(ee, Me, Be, VM(ke), zM, (0, yM.g)(ke))
+           Cr ||= kr, br += Rr ? 1 : 0, kr || Rr ? sr.add(rr, Lr, pr, OL.e, OL.c) : sr.add(rr, Lr, pr, JL(yr), hL, (0, WL.g)(yr))
```

#### 2318. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19781` → after: `L19682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19682) · [Before (L19781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19781)

```diff
-         (null === Fe || void 0 === Fe ? void 0 : Fe.id) === ee && Fe.blocked === Ne && Fe.toClear === Qe && Fe.waiting === ge && Fe.refusals === Be && Fe.settled === Ue || this.cU({
+         (null === kr || void 0 === kr ? void 0 : kr.id) === rr && kr.blocked === Cr && kr.toClear === br && kr.waiting === Sr && kr.refusals === pr && kr.settled === Rr || this.qN({
```

#### 2319. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19791` → after: `L19692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19692) · [Before (L19791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19791)

```diff
-         this.view = ee, De.i.cU(qM, ee, !0)
+         this.view = rr, cr.l.qN(ML, rr, !0)
```

#### 2320. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19809` → after: `L19710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19710) · [Before (L19809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19809)

```diff
-     var sM = Pe(5533);
+     var VL = tr(5684);
```

#### 2321. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19861` → after: `L19762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19762) · [Before (L19861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19861)

```diff
-       return null === (0, Fe.i)(qM, Me.getView()) ? null : (0, Ge.jsx)(MP, {
+       return null === (0, kr.g)(ML, Lr.getView()) ? null : (0, Tr.jsx)(Lt, {
```

#### 2322. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19870` → after: `L19771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19771) · [Before (L19870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19870)

```diff
-       (0, sM.b)(!0, !0, tM);
+       (0, VL.d)(!0, !0, UL);
```

#### 2323. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19915` → after: `L19816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19816) · [Before (L19915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19915)

```diff
-       return (0, OM.s)().some((ee => ee !== OM.d && ee !== tM))
+       return (0, eL.p)().some((rr => rr !== eL.d && rr !== UL))
```

#### 2324. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19929` → after: `L19830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19830) · [Before (L19929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19929)

```diff
-       } = (0, Ue.A)(), {
+       } = (0, Rr.z)(), {
```

#### 2325. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19931` → after: `L19832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19832) · [Before (L19931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19931)

```diff
-       } = (0, Qe.o)(["isTouchScreen"]), ie = (0, Fe.i)(PM, Me.getGuide()), de = (0, Fe.i)(MM, Me.getPlot()), me = (0, Fe.i)(se, Be.get()), Oe = function(ee) {
+       } = (0, br.q)(["isTouchScreen"]), qr = (0, kr.g)(tL, Lr.getGuide()), Br = (0, kr.g)(LL, Lr.getPlot()), ar = (0, kr.g)(Vr, pr.get()), er = function(rr) {
```

#### 2326. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19936` → after: `L19837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19837) · [Before (L19936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19936)

```diff
-         } = (0, Qe.o)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), fe = (0, RM.e)(), [Ne, ge] = (0, Ee.useState)(BP);
+         } = (0, br.q)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), sr = (0, ZL.d)(), [Cr, Sr] = (0, Kr.useState)(pt);
```

#### 2327. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19942` → after: `L19843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19843) · [Before (L19942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19942)

```diff
-           const Me = (0, OM.o)(ee),
+           const Lr = (0, eL.n)(rr),
```

#### 2328. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19948` → after: `L19849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19849) · [Before (L19948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19948)

```diff
-         const Ue = (0, Fe.i)(qM, ee.getView()),
+         const Rr = (0, kr.g)(ML, rr.getView()),
```

#### 2329. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L19960` → after: `L19861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19861) · [Before (L19960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L19960)

```diff
-         return (0, Fe.h)(BM, (() => {
+         return (0, kr.d)(pL, (() => {
```

#### 2330. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20002` → after: `L19903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19903) · [Before (L20002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20002)

```diff
-           target: ke ? ne : be,
+           target: yr ? ur : lr,
```

#### 2331. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20015-L20016` → after: `L19916-L19917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19916-L19917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19916-L19917) · [Before (L20015-L20016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20015-L20016)

```diff
-     var NP = Pe(41046),
-       QP = Pe(41053);
+     var Ct = tr(40768),
+       bt = tr(40773);
```

#### 2332. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20029` → after: `L19930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19930) · [Before (L20029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20029)

```diff
-         if (null === Pe) return void(0, NP.g)(Me, !0);
+         if (null === tr) return void(0, Ct.c)(Lr, !0);
```

#### 2333. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20031` → after: `L19932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19932) · [Before (L20031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20031)

```diff
-         null !== Be && (0, NP.c)(Me, Math.round(100 * Be.x) / 100, Math.round(100 * Be.y) / 100)
+         null !== pr && (0, Ct.b)(Lr, Math.round(100 * pr.x) / 100, Math.round(100 * pr.y) / 100)
```

#### 2334. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20034-L20036` → after: `L19935-L19937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19935-L19937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19935-L19937) · [Before (L20034-L20036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20034-L20036)

```diff
-     var gP = Pe(1702),
-       UP = Pe(5522),
-       KP = Pe(861);
+     var St = tr(1678),
+       Rt = tr(5671),
+       Nt = tr(848);
```

#### 2335. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20066` → after: `L19967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R19967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L19967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L19967) · [Before (L20066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20066)

```diff
-       } = (0, Ue.A)();
+       } = (0, Rr.z)();
```

#### 2336. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20121` → after: `L20022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20022) · [Before (L20121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20121)

```diff
-                   }), (0, Ge.jsx)(gP.o, {
+                   }), (0, Tr.jsx)(St.j, {
```

#### 2337. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20143` → after: `L20044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20044) · [Before (L20143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20143)

```diff
-       } = (0, Ue.A)();
+       } = (0, Rr.z)();
```

#### 2338. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20146` → after: `L20047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20047) · [Before (L20146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20146)

```diff
-         children: (0, Ge.jsx)(gP.h, {
+         children: (0, Tr.jsx)(St.d, {
```

#### 2339. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20152` → after: `L20053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20053) · [Before (L20152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20152)

```diff
-           children: (0, Ge.jsx)(Oe.c, {
+           children: (0, Tr.jsx)(er.d, {
```

#### 2340. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20173` → after: `L20074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20074) · [Before (L20173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20173)

```diff
-       } = (0, Ue.A)(), {
+       } = (0, Rr.z)(), {
```

#### 2341. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20176` → after: `L20077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20077) · [Before (L20176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20176)

```diff
-       } = Ae(Me.id), Fe = je(Me.id, 0).cells.length, ge = "locked" === Me.state, Ke = Pe ? gP.h : gP.o;
+       } = Hr(Lr.id), kr = Qr(Lr.id, 0).cells.length, Sr = "locked" === Lr.state, Nr = tr ? St.d : St.j;
```

#### 2342. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20203` → after: `L20104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20104) · [Before (L20203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20203)

```diff
-             children: (0, Ge.jsx)(Oe.c, {
+             children: (0, Tr.jsx)(er.d, {
```

#### 2343. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20221` → after: `L20122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20122) · [Before (L20221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20221)

```diff
-             }), (0, Ge.jsx)(gP.k, {
+             }), (0, Tr.jsx)(St.e, {
```

#### 2344. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20258` → after: `L20159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20159) · [Before (L20258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20258)

```diff
-     var SP = Pe(2239);
+     var jt = tr(2203);
```

#### 2345. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20261` → after: `L20162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20162) · [Before (L20261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20261)

```diff
-       return Math.cos((0, SP.l)(ee))
+       return Math.cos((0, jt.n)(rr))
```

#### 2346. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20265` → after: `L20166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20166) · [Before (L20265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20265)

```diff
-       return (0, SP.F)(Math.acos(DM.b.clamp(ee, -1, 1)))
+       return (0, jt.B)(Math.acos(cL.d.clamp(rr, -1, 1)))
```

#### 2347. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20270` → after: `L20171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20171) · [Before (L20270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20270)

```diff
-         Ne = (0, SP.F)(fe / (Pe * Math.abs(Math.sin((0, SP.l)(ee))))),
+         Cr = (0, jt.B)(sr / (tr * Math.abs(Math.sin((0, jt.n)(rr))))),
```

#### 2348. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20272` → after: `L20173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20173) · [Before (L20272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20272)

```diff
-         Fe = Ne > 0 ? 3 * Ee / Ne : 1 / 0;
+         kr = Cr > 0 ? 3 * Kr / Cr : 1 / 0;
```

#### 2349. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20291` → after: `L20192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20192) · [Before (L20291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20291)

```diff
-     var vP = Pe(4545);
+     var ut = tr(4648);
```

#### 2350. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20298` → after: `L20199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20199) · [Before (L20298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20298)

```diff
-       ee.style.transform = `rotateY(${-Me}deg)`, ee.classList.add("Turning")
+       rr.style.transform = `rotateY(${-Lr}deg)`, rr.classList.add("Turning")
```

#### 2351. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20307` → after: `L20208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20208) · [Before (L20307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20307)

```diff
-         return null === ee ? Ke : (Qe.current = null, ee.animation.cancel(), (Me = Fe.current[ee.direction]).style.transform = "", Me.classList.remove("Turning"), null === ee.next ? Ke : (fe(ee.next), ee.next));
+         return null === rr ? Nr : (br.current = null, rr.animation.cancel(), (Lr = kr.current[rr.direction]).style.transform = "", Lr.classList.remove("Turning"), null === rr.next ? Nr : (sr(rr.next), rr.next));
```

#### 2352. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20312` → after: `L20213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20213) · [Before (L20312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20312)

```diff
-           Ne = Me === ("Forward" === ee) ? Ue : 0;
+           Cr = Lr === ("Forward" === rr) ? Rr : 0;
```

#### 2353. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20315` → after: `L20216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20216) · [Before (L20315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20315)

```diff
-           transform: `rotateY(${-Ee}deg)`
+           transform: `rotateY(${-Kr}deg)`
```

#### 2354. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20317` → after: `L20218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20218) · [Before (L20317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20317)

```diff
-           transform: `rotateY(${-Ne}deg)`
+           transform: `rotateY(${-Cr}deg)`
```

#### 2355. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20319` → after: `L20220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20220) · [Before (L20319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20319)

```diff
-           duration: (0, vP.d)() ? 0 : DP(Ee, Ne, fe.offsetWidth, Ue, Ne > Ee ? -Pe : Pe),
+           duration: (0, ut.e)() ? 0 : lt(Kr, Cr, sr.offsetWidth, Rr, Cr > Kr ? -tr : tr),
```

#### 2356. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20325` → after: `L20226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20226) · [Before (L20325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20325)

```diff
-           next: Me ? Be + ("Forward" === ee ? ge : -ge) : null
+           next: Lr ? pr + ("Forward" === rr ? Sr : -Sr) : null
```

#### 2357. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20333` → after: `L20234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20234) · [Before (L20333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20333)

```diff
-         ("Forward" === Me ? Pe + ge < ee : Pe > 0) && me(Me, !0, 0, Pe)
+         ("Forward" === Lr ? tr + Sr < rr : tr > 0) && ar(Lr, !0, 0, tr)
```

#### 2358. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20349` → after: `L20250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20250) · [Before (L20349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20349)

```diff
-             return (ee < 0 ? Pe : Be) ? DM.b.clampAbs(ee, Me) : Math.sign(ee) * Me * (1 - 1 / (.55 * Math.abs(ee) / Me + 1))
+             return (rr < 0 ? tr : pr) ? cL.d.clampAbs(rr, Lr) : Math.sign(rr) * Lr * (1 - 1 / (.55 * Math.abs(rr) / Lr + 1))
```

#### 2359. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20362` → after: `L20263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20263) · [Before (L20362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20362)

```diff
-             return ("Forward" === Ee ? Be : fe) ? Ee : null
+             return ("Forward" === Kr ? pr : sr) ? Kr : null
```

#### 2360. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20379` → after: `L20280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20280) · [Before (L20379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20379)

```diff
-                 return (ee < 0 ? Pe : Be) ? ee : Math.sign(ee) * Me * (1 / (1 - Math.min(Math.abs(ee) / Me, .99)) - 1) / .55
+                 return (rr < 0 ? tr : pr) ? rr : Math.sign(rr) * Lr * (1 / (1 - Math.min(Math.abs(rr) / Lr, .99)) - 1) / .55
```

#### 2361. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20391` → after: `L20292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20292) · [Before (L20391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20391)

```diff
-               direction: null !== (Me = null === fe || void 0 === fe ? void 0 : fe.direction) && void 0 !== Me ? Me : null,
+               direction: null !== (Lr = null === sr || void 0 === sr ? void 0 : sr.direction) && void 0 !== Lr ? Lr : null,
```

#### 2362. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20404` → after: `L20305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20305) · [Before (L20404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20404)

```diff
-               return DM.b.clamp(IP(fe / Pe), 0, Be)
+               return cL.d.clamp(ct(sr / tr), 0, pr)
```

#### 2363. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20439` → after: `L20340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20340) · [Before (L20439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20439)

```diff
-       } = (0, Ue.A)(), Qe = (0, Fe.i)(Xe, Me.getPages()), ge = (0, Fe.i)(PM, Pe.getGuide()), Ke = Qe.find((ee => ee.active)), ie = (de = ge, me = void 0 === Ke ? null : Ke.id, "active" === de[0] && null === me);
+       } = (0, Rr.z)(), br = (0, kr.g)(nr, Lr.getPages()), Sr = (0, kr.g)(tL, tr.getGuide()), Nr = br.find((rr => rr.active)), qr = (Br = Sr, ar = void 0 === Nr ? null : Nr.id, "active" === Br[0] && null === ar);
```

#### 2364. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20441` → after: `L20342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20342) · [Before (L20441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20441)

```diff
-       const Oe = (0, KP.p)(oP),
+       const er = (0, Nt.j)(Ft),
```

#### 2365. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20452` → after: `L20353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20353) · [Before (L20452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20452)

```diff
-           return -1 !== Me ? Me : Math.max(0, ee.findIndex((ee => "open" === ee.state)))
+           return -1 !== Lr ? Lr : Math.max(0, rr.findIndex((rr => "open" === rr.state)))
```

#### 2366. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20467-L20468` → after: `L20368-L20369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20368-L20369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20368-L20369) · [Before (L20467-L20468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20467-L20468)

```diff
-       return (0, Ge.jsx)(UP.c, {
-         close: Ne.r,
+       return (0, Tr.jsx)(Rt.d, {
+         close: Cr.l,
```

#### 2367. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20478` → after: `L20379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20379) · [Before (L20478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20478)

```diff
-           children: [(0, Ge.jsx)(gP.n, {
+           children: [(0, Tr.jsx)(St.i, {
```

#### 2368. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20480` → after: `L20381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20381) · [Before (L20480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20480)

```diff
-             onClick: Ne.r
+             onClick: Cr.l
```

#### 2369. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20526` → after: `L20427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20427) · [Before (L20526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20526)

```diff
-       } = Me, ge = [Me.dir[0] / Ee, Me.dir[1] / Ee, Me.dir[2] / Ee], Ue = null === Fe ? Qe : Math.min(Qe, function(ee, Me, Pe) {
+       } = Lr, Sr = [Lr.dir[0] / Kr, Lr.dir[1] / Kr, Lr.dir[2] / Kr], Rr = null === kr ? br : Math.min(br, function(rr, Lr, tr) {
```

#### 2370. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20536` → after: `L20437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20437) · [Before (L20536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20536)

```diff
-           Ee = fe(de) ? Qe : Ue;
+           Kr = sr(Br) ? br : Rr;
```

#### 2371. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20561` → after: `L20462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20462) · [Before (L20561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20561)

```diff
-       return Be <= fe ? Be : 1 / 0
+       return pr <= sr ? pr : 1 / 0
```

#### 2372. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20563-L20565` → after: `L20464-L20466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20464-L20466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20464-L20466) · [Before (L20563-L20565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20563-L20565)

```diff
-     var lP = Pe(39381),
-       GP = Pe(40575),
-       VP = Pe(41082);
+     var Tt = tr(39074),
+       Jt = tr(40288),
+       Wt = tr(40800);
```

#### 2373. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20572` → after: `L20473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20473) · [Before (L20572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20572)

```diff
-         if (!(0, lP.e)(ee, this.shown))
+         if (!(0, Tt.i)(rr, this.shown))
```

#### 2374. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20581-L20582` → after: `L20482-L20483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20482-L20483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20482-L20483) · [Before (L20581-L20582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20581-L20582)

```diff
-           const Me = [GP.g, GP.g, GP.g, 0, 0, 0];
-           this.meshes = [this.build([Me], GP.h, ee), this.build((0, GP.e)(), GP.l, ee)]
+           const Lr = [Jt.i, Jt.i, Jt.i, 0, 0, 0];
+           this.meshes = [this.build([Lr], Jt.m, rr), this.build((0, Jt.e)(), Jt.s, rr)]
```

#### 2375. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20586` → after: `L20487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20487) · [Before (L20586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20586)

```diff
-         for (const Me of null !== (ee = this.meshes) && void 0 !== ee ? ee : []) {
+         for (const Lr of null !== (rr = this.meshes) && void 0 !== rr ? rr : []) {
```

#### 2376. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20608-L20609` → after: `L20509-L20510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20509-L20510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20509-L20510) · [Before (L20608-L20609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20608-L20609)

```diff
-       const Pe = LM.e.gR / 2;
-       return ee[0] < Me[0] + Pe && ee[0] + 1 > Me[0] - Pe && ee[1] < Me[1] + LM.e.UR && ee[1] + 1 > Me[1] && ee[2] < Me[2] + Pe && ee[2] + 1 > Me[2] - Pe
+       const tr = PL.i.wZ / 2;
+       return rr[0] < Lr[0] + tr && rr[0] + 1 > Lr[0] - tr && rr[1] < Lr[1] + PL.i.xZ && rr[1] + 1 > Lr[1] && rr[2] < Lr[2] + tr && rr[2] + 1 > Lr[2] - tr
```

#### 2377. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20630` → after: `L20531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20531) · [Before (L20630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20630)

```diff
-         return this.playerCells.splice(0, 1 / 0, ...TP(Me)), this.next = this.pickFrom(null === ee ? [Me[0], Me[1] + 1, Me[2]] : (0, lP.c)(ee), (() => !1)), this.next
+         return this.playerCells.splice(0, 1 / 0, ...It(Lr)), this.next = this.pickFrom(null === rr ? [Lr[0], Lr[1] + 1, Lr[2]] : (0, Tt.e)(rr), (() => !1)), this.next
```

#### 2378. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20634` → after: `L20535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20535) · [Before (L20634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20634)

```diff
-           Be = [Pe[0], Pe[1] + LM.e.UR * LM.e.playerEyeToHeightRatio, Pe[2]],
+           pr = [tr[0], tr[1] + PL.i.xZ * PL.i.playerEyeToHeightRatio, tr[2]],
```

#### 2379. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20663-L20664` → after: `L20564-L20565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20564-L20565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20564-L20565) · [Before (L20663-L20664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20663-L20664)

```diff
-       const fe = LM.e.gR / 2;
-       return [Math.floor(Me), Math.floor(Pe), Math.floor(Be), Math.floor(Me - fe), Math.floor(Me + fe), Math.floor(Pe + LM.e.UR), Math.floor(Be - fe), Math.floor(Be + fe)]
+       const sr = PL.i.wZ / 2;
+       return [Math.floor(Lr), Math.floor(tr), Math.floor(pr), Math.floor(Lr - sr), Math.floor(Lr + sr), Math.floor(tr + PL.i.xZ), Math.floor(pr - sr), Math.floor(pr + sr)]
```

#### 2380. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20684` → after: `L20585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20585) · [Before (L20684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20684)

```diff
-         null !== ee && Qe.push([Ne, (0, lP.c)(ee)]), this.tap = {
+         null !== rr && br.push([Cr, (0, Tt.e)(rr)]), this.tap = {
```

#### 2381. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20698-L20699` → after: `L20599-L20600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20599-L20600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20599-L20600) · [Before (L20698-L20699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20698-L20699)

```diff
-         const Be = (0, lP.c)(ee);
-         return (0, lP.e)(Pe.next, ee) || Pe.lines.some((ee => {
+         const pr = (0, Tt.e)(rr);
+         return (0, Tt.i)(tr.next, rr) || tr.lines.some((rr => {
```

#### 2382. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20723` → after: `L20624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20624) · [Before (L20723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20723)

```diff
-         const Pe = this.pickNext((0, lP.c)(Me.from), (ee => (0, lP.e)(ee, Me.from)));
+         const tr = this.pickNext((0, Tt.e)(Lr.from), (rr => (0, Tt.i)(rr, Lr.from)));
```

#### 2383. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20729` → after: `L20630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20630) · [Before (L20729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20729)

```diff
-         if (null !== Be && ee < Be.endMs && (0, lP.e)(Be.to, Pe)) return;
+         if (null !== pr && rr < pr.endMs && (0, Tt.i)(pr.to, tr)) return;
```

#### 2384. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20748` → after: `L20649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20649) · [Before (L20748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20748)

```diff
-         const Me = "active" === ee[0] ? `${ee[1]}|${ee[3]}|${ee[4]}|${ee[5]}|${ee[6]}` : "";
+         const Lr = "active" === rr[0] ? `${rr[1]}|${rr[3]}|${rr[4]}|${rr[5]}|${rr[6]}` : "";
```

#### 2385. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20776` → after: `L20677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20677) · [Before (L20776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20776)

```diff
-         for (let fe = 0; fe < ee.length; fe += 4) Me.add(`${ee[fe]},${ee[fe+1]},${ee[fe+2]}`);
+         for (let sr = 0; sr < rr.length; sr += 4) Lr.add(`${rr[sr]},${rr[sr+1]},${rr[sr+2]}`);
```

#### 2386. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20782` → after: `L20683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20683) · [Before (L20782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20782)

```diff
-           const ee = `${Be[fe]},${Be[fe+1]},${Be[fe+2]}`;
+           const rr = `${pr[sr]},${pr[sr+1]},${pr[sr+2]}`;
```

#### 2387. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20792` → after: `L20693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20693) · [Before (L20792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20792)

```diff
-         } = this, Be = new WM.l, fe = new Set, Ee = [], Ne = [];
+         } = this, pr = new OL.k, sr = new Set, Kr = [], Cr = [];
```

#### 2388. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20795-L20796` → after: `L20696-L20697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20696-L20697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20696-L20697) · [Before (L20795-L20796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20795-L20796)

```diff
-           const [Pe, ge, Ue, Ke] = [ee[Fe], ee[Fe + 1], ee[Fe + 2], ee[Fe + 3]], ke = this.api.getBlockId(Pe, ge, Ue), ie = `${Pe},${ge},${Ue}`, de = XM(this.blockIds[Ke], ke);
-           !de && lM(ke) ? Be.add(Pe, ge, Ue, VM(Me[Ke]), WM.h, (0, yM.g)(Me[Ke])) : de ? this.open.has(ie) && Ee.push(this.filledCell(Fe)) : Be.add(Pe, ge, Ue, WM.e, WM.b), de || Qe++, !de && this.api.isBlockInLoadedChunk(Pe, ge, Ue) && (fe.add(ie), Ne.push(Pe, ge, Ue, lM(ke) ? 0 … [truncated]
+           const [tr, Sr, Rr, Nr] = [rr[kr], rr[kr + 1], rr[kr + 2], rr[kr + 3]], yr = this.api.getBlockId(tr, Sr, Rr), qr = `${tr},${Sr},${Rr}`, Br = nL(this.blockIds[Nr], yr);
+           !Br && DL(yr) ? pr.add(tr, Sr, Rr, JL(Lr[Nr]), OL.i, (0, WL.g)(Lr[Nr])) : Br ? this.open.has(qr) && Kr.push(this.filledCell(kr)) : pr.add(tr, Sr, Rr, OL.e, OL.c), Br || br++, !Br && this.api.isBlockInLoadedChunk(tr, Sr, Rr) && (sr.add(qr), Cr.push(tr, Sr, Rr, DL(yr) ? 0 … [truncated]
```

#### 2389. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20801` → after: `L20702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20702) · [Before (L20801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20801)

```diff
-           lM(this.api.getBlockId(ee, Me, fe)) || Be.add(ee, Me, fe, WM.e, WM.b)
+           DL(this.api.getBlockId(rr, Lr, sr)) || pr.add(rr, Lr, sr, OL.e, OL.c)
```

#### 2390. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20828` → after: `L20729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20729) · [Before (L20828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20828)

```diff
-         this.outline.show(null !== (ee = this.aimed) && void 0 !== ee ? ee : this.nextCell.ki(this.lastFilled))
+         this.outline.show(null !== (rr = this.aimed) && void 0 !== rr ? rr : this.nextCell.iq(this.lastFilled))
```

#### 2391. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20834` → after: `L20735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20735) · [Before (L20834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20834)

```diff
-         this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === Pe ? null : Pe.position), this.outline.show(null !== (Me = this.aimed) && void 0 !== Me ? Me : this.nextCell.get())
+         this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === tr ? null : tr.position), this.outline.show(null !== (Lr = this.aimed) && void 0 !== Lr ? Lr : this.nextCell.get())
```

#### 2392. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20855` → after: `L20756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20756) · [Before (L20855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20855)

```diff
-           const Qe = ee.Pfe(Me),
+           const br = rr.csr(Lr),
```

#### 2393. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20896-L20897` → after: `L20797-L20798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20797-L20798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20797-L20798) · [Before (L20896-L20897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20896-L20897)

```diff
-     var pP = Pe(3133),
-       cP = Pe(41740);
+     var Gt = tr(3190),
+       Qt = tr(41508);
```

#### 2394. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20904-L20906` → after: `L20805-L20807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20805-L20807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20805-L20807) · [Before (L20904-L20906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20904-L20906)

```diff
-         TK: 48,
-         minLifeTime: .3 / cP.e,
-         maxLifeTime: .55 / cP.e,
+         Ky: 48,
+         minLifeTime: .3 / Qt.d,
+         maxLifeTime: .55 / Qt.d,
```

#### 2395. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20912` → after: `L20813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20813) · [Before (L20912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20912)

```diff
-         gravity: [0, -14 * cP.e * cP.e, 0],
+         gravity: [0, -14 * Qt.d * Qt.d, 0],
```

#### 2396. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20922` → after: `L20823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20823) · [Before (L20922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20922)

```diff
-         blendMode: pP.g.Standard
+         blendMode: Gt.f.Standard
```

#### 2397. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20928-L20930` → after: `L20829-L20831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20829-L20831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20829-L20831) · [Before (L20928-L20930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20928-L20930)

```diff
-       TK: 96,
-       minLifeTime: .5 / cP.e,
-       maxLifeTime: .9 / cP.e,
+       Ky: 96,
+       minLifeTime: .5 / Qt.d,
+       maxLifeTime: .9 / Qt.d,
```

#### 2398. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20936` → after: `L20837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20837) · [Before (L20936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20936)

```diff
-       gravity: [0, 2 * cP.e * cP.e, 0],
+       gravity: [0, 2 * Qt.d * Qt.d, 0],
```

#### 2399. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20945` → after: `L20846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20846) · [Before (L20945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20945)

```diff
-       blendMode: pP.g.OneOne
+       blendMode: Gt.f.OneOne
```

#### 2400. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20954` → after: `L20855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20855) · [Before (L20954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20954)

```diff
-             const ee = `${fe},${Ee},${Ne}`;
+             const rr = `${sr},${Kr},${Cr}`;
```

#### 2401. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20996` → after: `L20897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20897) · [Before (L20996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20996)

```diff
-       const Pe = (0, Fe.i)(qM, Me.getView()),
+       const tr = (0, kr.g)(ML, Lr.getView()),
```

#### 2402. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L20999` → after: `L20900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20900) · [Before (L20999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L20999)

```diff
-         } = (0, Ue.A)(),
+         } = (0, Rr.z)(),
```

#### 2403. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21002` → after: `L20903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20903) · [Before (L21002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21002)

```diff
-         } = (0, Qe.o)(["isTouchScreen"]),
+         } = (0, br.q)(["isTouchScreen"]),
```

#### 2404. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21010` → after: `L20911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20911) · [Before (L21010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21010)

```diff
-             return ge.s[tP].includes(ee) ? Me.rotate : null
+             return Sr.u[rp].includes(rr) ? Lr.rotate : null
```

#### 2405. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21015` → after: `L20916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20916) · [Before (L21015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21015)

```diff
-       return Pe.blocked ? Oe = "plotsGame:placementOffPlot" : Pe.toClear > 0 ? Oe = "plotsGame:placementClear" : "placeSpot" !== Ne.hint && "placeBuild" !== Ne.hint || (Oe = null), (0, Ge.jsx)(me.i, {
+       return tr.blocked ? er = "plotsGame:placementOffPlot" : tr.toClear > 0 ? er = "plotsGame:placementClear" : "placeSpot" !== Cr.hint && "placeBuild" !== Cr.hint || (er = null), (0, Tr.jsx)(ar.g, {
```

#### 2406. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21030` → after: `L20931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20931) · [Before (L21030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21030)

```diff
-             children: [(0, Ge.jsxs)(gP.h, {
+             children: [(0, Tr.jsxs)(St.d, {
```

#### 2407. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21035` → after: `L20936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20936) · [Before (L21035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21035)

```diff
-             }), (0, Ge.jsxs)(gP.K, {
+             }), (0, Tr.jsxs)(St.F, {
```

#### 2408. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21045` → after: `L20946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20946) · [Before (L21045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21045)

```diff
-               children: (0, Ge.jsxs)(gP.o, {
+               children: (0, Tr.jsxs)(St.j, {
```

#### 2409. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21059` → after: `L20960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20960) · [Before (L21059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21059)

```diff
-       return (0, Ge.jsx)(ue.e, {
+       return (0, Tr.jsx)(vr.d, {
```

#### 2410. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21066-L21069` → after: `L20967-L20970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20967-L20970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20967-L20970) · [Before (L21066-L21069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21066-L21069)

```diff
-     var EB = Pe(3448),
-       NB = Pe(36302),
-       QB = Pe(2306),
-       FB = Pe(1426);
+     var Cp = tr(3534),
+       bp = tr(36100),
+       kp = tr(2282),
+       Sp = tr(1399);
```

#### 2411. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21080` → after: `L20981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20981) · [Before (L21080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21080)

```diff
-       const Pe = (0, Fe.i)(MM, Me.getPlot()),
+       const tr = (0, kr.g)(LL, Lr.getPlot()),
```

#### 2412. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21082` → after: `L20983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20983) · [Before (L21082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21082)

```diff
-         Ne = (0, NB.n)(Be);
+         Cr = (0, bp.k)(pr);
```

#### 2413. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21096` → after: `L20997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R20997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L20997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L20997) · [Before (L21096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21096)

```diff
-         }, `${Qe},${ge}`)
+         }, `${br},${Sr}`)
```

#### 2414. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21112` → after: `L21013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21013) · [Before (L21112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21112)

```diff
-       } = (0, Ue.A)(), Ke = (0, QB.h)("hiddenPlayerNames"), ie = (0, QB.h)("players"), de = null === Ne ? null : null !== (Me = null === (Pe = ie.byId[Ne]) || void 0 === Pe ? void 0 : Pe.cosmetics) && void 0 !== Me ? Me : null, me = ge("plotsGame:plotBannerCoords", {
+       } = (0, Rr.z)(), Nr = (0, kp.i)("hiddenPlayerNames"), qr = (0, kp.i)("players"), Br = null === Cr ? null : null !== (Lr = null === (tr = qr.byId[Cr]) || void 0 === tr ? void 0 : tr.cosmetics) && void 0 !== Lr ? Lr : null, ar = Sr("plotsGame:plotBannerCoords", {
```

#### 2415. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21127` → after: `L21028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21028) · [Before (L21127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21127)

```diff
-           children: [null !== de && (0, Ge.jsx)(EB.c, {
+           children: [null !== Br && (0, Tr.jsx)(Cp.d, {
```

#### 2416. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21129` → after: `L21030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21030) · [Before (L21129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21129)

```diff
-           }), null === de && (0, Ge.jsx)(Oe.c, {
+           }), null === Br && (0, Tr.jsx)(er.d, {
```

#### 2417. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21137` → after: `L21038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21038) · [Before (L21137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21137)

```diff
-               name: (0, FB.g)(Ee, Ke)
+               name: (0, Sp.e)(Kr, Nr)
```

#### 2418. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21165` → after: `L21066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21066) · [Before (L21165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21165)

```diff
-           ge = new HP(ee, fe, Fe, Me), Ue = new pM(ee, fe), Ke = new le(ee, Ue), ke = new FP(ee, fe, ge.nextCell), ie = new zP(ee), de.push((0, Ne.S)((0, Ee.createElement)(EP, {
+           Sr = new Mt(rr, sr, kr, Lr), Rr = new mL(rr, sr), Nr = new Dr(rr, Rr), yr = new kt(rr, sr, Sr.nextCell), qr = new mt(rr), Br.push((0, Cr.P)((0, Kr.createElement)(Kt, {
```

#### 2419. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21186-L21187` → after: `L21087-L21088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21087-L21088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21087-L21088) · [Before (L21186-L21187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21186-L21187)

```diff
-         IK: () => {
-           ie.IK(), ge.IK(), Ue.IK(), Ke.IK()
+         ON: () => {
+           qr.ON(), Sr.ON(), Rr.ON(), Nr.ON()
```

#### 2420. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21208-L21209` → after: `L21109-L21110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21109-L21110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21109-L21110) · [Before (L21208-L21209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21208-L21209)

```diff
-             ge.ZK(ee), Ue.ZK(ee)
-           } else "plotsJournal" === ee ? Ke.ZK(Me) : "plotsJournalOpen" === ee ? Ke.openFromServer(Me) : "plotsPreviewEnd" === ee ? Ue.endFromServer() : "plotsGuide" === ee ? Qe.receiveGuide(Me) : "plotsGuideDone" === ee && Qe.receiveGuideDone()
+             Sr.WN(rr), Rr.WN(rr)
+           } else "plotsJournal" === rr ? Nr.WN(Lr) : "plotsJournalOpen" === rr ? Nr.openFromServer(Lr) : "plotsPreviewEnd" === rr ? Rr.endFromServer() : "plotsGuide" === rr ? br.receiveGuide(Lr) : "plotsGuideDone" === rr && br.receiveGuideDone()
```

#### 2421. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21214` → after: `L21115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21115) · [Before (L21214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21214)

```diff
-   42293: (ee, Me, Pe) => {
+   42105: (rr, Lr, tr) => {
```

#### 2422. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21230` → after: `L21131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21131) · [Before (L21230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21230)

```diff
-   42302: (ee, Me, Pe) => {
+   42112: (rr, Lr, tr) => {
```

#### 2423. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21234` → after: `L21135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21135) · [Before (L21234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21234)

```diff
-     var Be = Pe(219);
+     var pr = tr(192);
```

#### 2424. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21236-L21238` → after: `L21137-L21139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21137-L21139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21137-L21139) · [Before (L21236-L21238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21236-L21238)

```diff
-     var Ee = Pe(59),
-       Ne = Pe(3547),
-       Qe = Pe(1251),
+     var Kr = tr(72),
+       Cr = tr(3672),
+       br = tr(1218),
```

#### 2425. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21240-L21248` → after: `L21141-L21149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21141-L21149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21141-L21149) · [Before (L21240-L21248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21240-L21248)

```diff
-       ge = Pe(24),
-       Ue = Pe(1646),
-       Ke = Pe(36),
-       ke = Pe(1355),
-       ie = Pe(39035),
-       de = Pe(1697),
-       me = Pe(26);
-     var Oe = Pe(41101),
-       Re = Pe(41099);
+       Sr = tr(26),
+       Rr = tr(1622),
+       Nr = tr(50),
+       yr = tr(1317),
+       qr = tr(38727),
+       Br = tr(1669),
+       ar = tr(33);
+     var er = tr(40813),
+       Zr = tr(40806);
```

#### 2426. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21257` → after: `L21158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21158) · [Before (L21257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21257)

```diff
-       return (0, Re.e)(Me, Pe, {
+       return (0, Zr.b)(Lr, tr, {
```

#### 2427. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21307` → after: `L21208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21208) · [Before (L21307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21307)

```diff
-           ge >= 0 && Ee - (null !== (Ke = this.bannerAt[Ue]) && void 0 !== Ke ? Ke : -1 / 0) >= 8e3 ? (this.bannerAt[Ue] = Ee, this.bannerSeq++, this.setBanner({
+           Sr >= 0 && Kr - (null !== (Nr = this.bannerAt[Rr]) && void 0 !== Nr ? Nr : -1 / 0) >= 8e3 ? (this.bannerAt[Rr] = Kr, this.bannerSeq++, this.setBanner({
```

#### 2428. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21320` → after: `L21221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21221) · [Before (L21320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21320)

```diff
-         null === ee && null === this.banner || (this.banner = ee, me.i.cU(re, ee))
+         null === rr && null === this.banner || (this.banner = rr, ar.l.qN(jr, rr))
```

#### 2429. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21337` → after: `L21238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21238) · [Before (L21337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21337)

```diff
-         this.shown = null, this.count = 0, this.oB = null, this.hideTimer = null
+         this.shown = null, this.count = 0, this.Dp = null, this.hideTimer = null
```

#### 2430. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21340` → after: `L21241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21241) · [Before (L21340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21340)

```diff
-         this.clearTimers(), this.oB = setTimeout((() => {
+         this.clearTimers(), this.Dp = setTimeout((() => {
```

#### 2431. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21342` → after: `L21243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21243) · [Before (L21342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21342)

```diff
-           this.oB = null;
+           this.Dp = null;
```

#### 2432. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21356-L21357` → after: `L21257-L21258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21257-L21258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21257-L21258) · [Before (L21356-L21357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21356-L21357)

```diff
-           }(ee, null !== (Me = Ke.k.getItem(ne)) && void 0 !== Me ? Me : 0);
-           "gifted" === ee && Ke.k.setItem(ne, Be), this.set({
+           }(rr, null !== (Lr = Nr.h.getItem(ur)) && void 0 !== Lr ? Lr : 0);
+           "gifted" === rr && Nr.h.setItem(ur, pr), this.set({
```

#### 2433. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21372` → after: `L21273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21273) · [Before (L21372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21372)

```diff
-         ee !== this.shown && (this.shown = ee, me.i.cU(Ae, ee))
+         rr !== this.shown && (this.shown = rr, ar.l.qN(Hr, rr))
```

#### 2434. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21375` → after: `L21276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21276) · [Before (L21375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21375)

```diff
-         this.oB && (clearTimeout(this.oB), this.oB = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
+         this.Dp && (clearTimeout(this.Dp), this.Dp = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
```

#### 2435. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21414-L21415` → after: `L21315-L21316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21315-L21316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21315-L21316) · [Before (L21414-L21415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21414-L21415)

```diff
-         const Ne = Math.max(0, Me.awaySpeed) * ((null !== (Be = this.averageRoundTrip) && void 0 !== Be ? Be : 300) / 1e3);
-         return Me.distance + Ne > 3.5 ? 0 : (this.state = "predicted", this.predictedAt = ee, this.ownRing = !0, this.faded = !1, 500 + (null !== (fe = this.averageRoundTrip) && void 0 !== fe ? fe : 0))
+         const Cr = Math.max(0, Lr.awaySpeed) * ((null !== (pr = this.averageRoundTrip) && void 0 !== pr ? pr : 300) / 1e3);
+         return Lr.distance + Cr > 3.5 ? 0 : (this.state = "predicted", this.predictedAt = rr, this.ownRing = !0, this.faded = !1, 500 + (null !== (sr = this.averageRoundTrip) && void 0 !== sr ? sr : 0))
```

#### 2436. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21438` → after: `L21339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21339) · [Before (L21438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21438)

```diff
-         return !("predicted" !== this.state || ee - this.predictedAt < 1200 + (null !== (Me = this.averageRoundTrip) && void 0 !== Me ? Me : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(ee, ee - this.predictedAt), !this.faded)
+         return !("predicted" !== this.state || rr - this.predictedAt < 1200 + (null !== (Lr = this.averageRoundTrip) && void 0 !== Lr ? Lr : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(rr, rr - this.predictedAt), !this.faded)
```

#### 2437. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21450` → after: `L21351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21351) · [Before (L21450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21450)

```diff
-         }), null !== (ee = this.averageRoundTrip) && void 0 !== ee ? ee : 0);
+         }), null !== (rr = this.averageRoundTrip) && void 0 !== rr ? rr : 0);
```

#### 2438. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21461` → after: `L21362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21362) · [Before (L21461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21461)

```diff
-         this.averageRoundTrip = null === this.averageRoundTrip ? Pe : this.averageRoundTrip + .3 * (Pe - this.averageRoundTrip), this.recentRoundTrips.push({
+         this.averageRoundTrip = null === this.averageRoundTrip ? tr : this.averageRoundTrip + .3 * (tr - this.averageRoundTrip), this.recentRoundTrips.push({
```

#### 2439. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21500` → after: `L21401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21401) · [Before (L21500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21500)

```diff
-           this.stopRing(), this.ring = ee, this.ringFill = null !== (Me = null === ee || void 0 === ee ? void 0 : ee.querySelector(".SecretSantaRingFill")) && void 0 !== Me ? Me : null;
+           this.stopRing(), this.ring = rr, this.ringFill = null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.querySelector(".SecretSantaRingFill")) && void 0 !== Lr ? Lr : null;
```

#### 2440. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21512` → after: `L21413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21413) · [Before (L21512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21512)

```diff
-         this.district.reset(), this.tips.clear(), this.cU({
+         this.district.reset(), this.tips.clear(), this.qN({
```

#### 2441. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21519` → after: `L21420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21420) · [Before (L21519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21519)

```diff
-         ee !== this.view.bells && this.cU({
+         rr !== this.view.bells && this.qN({
```

#### 2442. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21530` → after: `L21431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21431) · [Before (L21530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21530)

```diff
-         Ee !== this.view.pulse && (this.targetFreshAt = performance.now()), this.cU({
+         Kr !== this.view.pulse && (this.targetFreshAt = performance.now()), this.qN({
```

#### 2443. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21543` → after: `L21444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21444) · [Before (L21543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21543)

```diff
-           Qe = null !== (Me = ee.santaStatusTreeLitInMs) && void 0 !== Me ? Me : null,
+           br = null !== (Lr = rr.santaStatusTreeLitInMs) && void 0 !== Lr ? Lr : null,
```

#### 2444. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21545` → after: `L21446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21446) · [Before (L21545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21545)

```diff
-         this.cU({
+         this.qN({
```

#### 2445. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21564` → after: `L21465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21465) · [Before (L21564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21564)

```diff
-         const Pe = this.wrap.ZK(performance.now(), ee, Me);
+         const tr = this.wrap.WN(performance.now(), rr, Lr);
```

#### 2446. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21580` → after: `L21481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21481) · [Before (L21580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21580)

```diff
-         })) && void 0 !== Me ? Me : null
+         })) && void 0 !== Lr ? Lr : null
```

#### 2447. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21590-L21593` → after: `L21491-L21494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21491-L21494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21491-L21494) · [Before (L21590-L21593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21590-L21593)

```diff
-           return ee - Oe.g
-         }(ee) / Math.PI), Ke = `${Fe.toFixed(1)}% ${ge.toFixed(1)}% ${Ue}`;
-         Ke !== this.drawnArrow && (this.drawnArrow = Ke, this.arrow.style.left = `${Fe.toFixed(1)}%`, this.arrow.style.top = `${ge.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${Ue}deg)`), this.district.update(Pe, Ne, Qe, Se(Pe, Me[0], Me[2]), this.ma … [truncated]
-         const ke = "hunting" === (null === Be || void 0 === Be ? void 0 : Be.santaHintState) ? Be : null,
+           return rr - er.f
+         }(rr) / Math.PI), Nr = `${kr.toFixed(1)}% ${Sr.toFixed(1)}% ${Rr}`;
+         Nr !== this.drawnArrow && (this.drawnArrow = Nr, this.arrow.style.left = `${kr.toFixed(1)}%`, this.arrow.style.top = `${Sr.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${Rr}deg)`), this.district.update(tr, Cr, br, xr(tr, Lr[0], Lr[2]), this.ma … [truncated]
+         const yr = "hunting" === (null === pr || void 0 === pr ? void 0 : pr.santaHintState) ? pr : null,
```

#### 2448. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21610` → after: `L21511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21511) · [Before (L21610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21610)

```diff
-         this.view = ee, document.body.classList.toggle(le, ee.shown), document.body.classList.toggle(Ve, ee.shown && 0 !== ee.naughtyEndsAt), ee.shown && (this.clearFinishEnd(), document.body.classList.add(Ge)), me.i.cU(Xe, ee, !0)
+         this.view = rr, document.body.classList.toggle(Dr, rr.shown), document.body.classList.toggle(Jr, rr.shown && 0 !== rr.naughtyEndsAt), rr.shown && (this.clearFinishEnd(), document.body.classList.add(Tr)), ar.l.qN(nr, rr, !0)
```

#### 2449. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21614` → after: `L21515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21515) · [Before (L21614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21614)

```diff
-           this.endTimer = null, this.wrap.stop(), this.cU({
+           this.endTimer = null, this.wrap.stop(), this.qN({
```

#### 2450. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21686` → after: `L21587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21587) · [Before (L21686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21686)

```diff
-       return 0 === ee || Me - ee > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? Me : Math.min(ee, Me)
+       return 0 === rr || Lr - rr > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? Lr : Math.min(rr, Lr)
```

#### 2451. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21688` → after: `L21589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21589) · [Before (L21688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21688)

```diff
-     var Ye = Pe(1456);
+     var Ar = tr(1423);
```

#### 2452. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21696` → after: `L21597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21597) · [Before (L21696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21696)

```diff
-         } = (0, ge.o)(["isTouchScreen"]), Be = (0, Ue.u)(), {
+         } = (0, Sr.q)(["isTouchScreen"]), pr = (0, Rr.v)(), {
```

#### 2453. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21698` → after: `L21599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21599) · [Before (L21698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21698)

```diff
-         } = (0, ke.A)(), Ne = (0, de.i)(Xe, Me.getView()).shown, Qe = (0, ie.k)(), [me] = (0, Ee.useState)((() => {
+         } = (0, yr.z)(), Cr = (0, Br.g)(nr, Lr.getView()).shown, br = (0, qr.i)(), [ar] = (0, Kr.useState)((() => {
```

#### 2454. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21700` → after: `L21601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21601) · [Before (L21700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21700)

```diff
-           return null !== (ee = Ke.k.getItem(Te)) && void 0 !== ee ? ee : 0
+           return null !== (rr = Nr.h.getItem(dr)) && void 0 !== rr ? rr : 0
```

#### 2455. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21711-L21712` → after: `L21612-L21613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21612-L21613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21612-L21613) · [Before (L21711-L21712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21711-L21712)

```diff
-           !re || Qe || Se.current || (Se.current = !0, Ke.k.setItem(Te, me + 1))
-         }), [re, Qe, me]), (0, ie.o)(re ? "secretSanta" : null, Qe, (() => {
+           !jr || br || xr.current || (xr.current = !0, Nr.h.setItem(dr, ar + 1))
+         }), [jr, br, ar]), (0, qr.j)(jr ? "secretSanta" : null, br, (() => {
```

#### 2456. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21718` → after: `L21619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21619) · [Before (L21718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21718)

```diff
-           children: [(0, Ye.jsx)(ie.j, {}), (0, Ye.jsx)(ie.e, {
+           children: [(0, Ar.jsx)(qr.e, {}), (0, Ar.jsx)(qr.c, {
```

#### 2457. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21721` → after: `L21622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21622) · [Before (L21721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21721)

```diff
-           }), (0, Ye.jsx)(ie.e, {
+           }), (0, Ar.jsx)(qr.c, {
```

#### 2458. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21724` → after: `L21625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21625) · [Before (L21724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21724)

```diff
-           }), Be && (0, Ye.jsx)(ie.e, {
+           }), pr && (0, Ar.jsx)(qr.c, {
```

#### 2459. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21730-L21737` → after: `L21631-L21638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21631-L21638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21631-L21638) · [Before (L21730-L21737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21730-L21737)

```diff
-     var He = Pe(39134),
-       qe = Pe(4857),
-       ze = Pe(36302),
-       pe = Pe(1266),
-       ce = Pe(2454),
-       je = Pe(2452),
-       se = Pe(1585),
-       he = Pe(39165);
+     var Xr = tr(38839),
+       Mr = tr(4970),
+       hr = tr(36100),
+       mr = tr(1231),
+       Gr = tr(2444),
+       Qr = tr(2441),
+       Vr = tr(1554),
+       zr = tr(38865);
```

#### 2460. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21776` → after: `L21677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21677) · [Before (L21776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21776)

```diff
-       } = (0, ke.A)(), Be = (0, he.g)(Me);
+       } = (0, yr.z)(), pr = (0, zr.h)(Lr);
```

#### 2461. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21781` → after: `L21682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21682) · [Before (L21781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21781)

```diff
-           children: [(0, Ye.jsx)(se.c, {
+           children: [(0, Ar.jsx)(Vr.d, {
```

#### 2462. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21819` → after: `L21720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21720) · [Before (L21819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21819)

```diff
-         } = (0, ke.A)(), Be = (0, de.i)(re, Me.district.getBanner());
+         } = (0, yr.z)(), pr = (0, Br.g)(jr, Lr.district.getBanner());
```

#### 2463. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21821` → after: `L21722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21722) · [Before (L21821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21821)

```diff
-           className: Fe()(EM, `District-${Be.key}`),
+           className: kr()(KL, `District-${pr.key}`),
```

#### 2464. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21825` → after: `L21726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21726) · [Before (L21825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21825)

```diff
-             children: (0, Ye.jsx)(se.c, {
+             children: (0, Ar.jsx)(Vr.d, {
```

#### 2465. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21828` → after: `L21729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21729) · [Before (L21828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21828)

```diff
-           }), Pe(`secretSantaHud:district_${Be.key}`)]
+           }), tr(`secretSantaHud:district_${pr.key}`)]
```

#### 2466. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21831-L21832` → after: `L21732-L21733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21732-L21733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21732-L21733) · [Before (L21831-L21832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21831-L21832)

```diff
-     var FM = Pe(2306),
-       gM = Pe(1426);
+     var kL = tr(2282),
+       SL = tr(1399);
```

#### 2467. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21843` → after: `L21744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21744) · [Before (L21843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21843)

```diff
-       } = (0, ke.A)();
+       } = (0, yr.z)();
```

#### 2468. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21845` → after: `L21746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21746) · [Before (L21845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21845)

```diff
-         className: Fe()("SecretSantaScarf", `Scarf-${Me}`, Pe),
+         className: kr()("SecretSantaScarf", `Scarf-${Lr}`, tr),
```

#### 2469. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21848` → after: `L21749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21749) · [Before (L21848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21848)

```diff
-         }), Be(`secretSantaHud:scarfName_${Me}`)]
+         }), pr(`secretSantaHud:scarfName_${Lr}`)]
```

#### 2470. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21865` → after: `L21766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21766) · [Before (L21865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21865)

```diff
-       } = (0, ke.A)();
+       } = (0, yr.z)();
```

#### 2471. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21867-L21868` → after: `L21768-L21769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21768-L21769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21768-L21769) · [Before (L21867-L21868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21867-L21868)

```diff
-         className: Fe()("SecretSantaHat", `Hat-${Me}`, Pe),
-         children: [(0, Ye.jsx)(se.c, {
+         className: kr()("SecretSantaHat", `Hat-${Lr}`, tr),
+         children: [(0, Ar.jsx)(Vr.d, {
```

#### 2472. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21870` → after: `L21771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21771) · [Before (L21870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21870)

```diff
-         }), " ", Be(`secretSantaHud:hatName_${Me}`)]
+         }), " ", pr(`secretSantaHud:hatName_${Lr}`)]
```

#### 2473. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21881` → after: `L21782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21782) · [Before (L21881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21881)

```diff
-       } = (0, ke.A)();
+       } = (0, yr.z)();
```

#### 2474. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21926` → after: `L21827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21827) · [Before (L21926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21926)

```diff
-         } = (0, ke.A)(), ie = (0, FM.h)("hiddenPlayerNames"), de = null !== (Me = null === Qe || void 0 === Qe ? void 0 : Qe.santaHintState) && void 0 !== Me ? Me : "none", me = null !== (Pe = null === Qe || void 0 === Qe ? void 0 : Qe.santaHintTargetName) && void 0 !== Pe ? Pe : … [truncated]
+         } = (0, yr.z)(), qr = (0, kL.i)("hiddenPlayerNames"), Br = null !== (Lr = null === br || void 0 === br ? void 0 : br.santaHintState) && void 0 !== Lr ? Lr : "none", ar = null !== (tr = null === br || void 0 === br ? void 0 : br.santaHintTargetName) && void 0 !== tr ? tr : … [truncated]
```

#### 2475. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21928` → after: `L21829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21829) · [Before (L21928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21928)

```diff
-           children: (0, gM.g)(me, ie)
+           children: (0, SL.e)(ar, qr)
```

#### 2476. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21936` → after: `L21837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21837) · [Before (L21936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21936)

```diff
-             Ne = (0, he.g)(fe);
+             Cr = (0, zr.h)(sr);
```

#### 2477. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21942-L21943` → after: `L21843-L21844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21843-L21844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21843-L21844) · [Before (L21942-L21943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21942-L21943)

```diff
-         }(null !== (Be = null === Qe || void 0 === Qe ? void 0 : Qe.santaHintContract) && void 0 !== Be ? Be : 0, Re && Qe.santaHintCircleR > 0 && !ue);
-         let Se, re = `${de}-${null!==me&&void 0!==me?me:""}`;
+         }(null !== (pr = null === br || void 0 === br ? void 0 : br.santaHintContract) && void 0 !== pr ? pr : 0, Zr && br.santaHintCircleR > 0 && !vr);
+         let xr, jr = `${Br}-${null!==ar&&void 0!==ar?ar:""}`;
```

#### 2478. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21946` → after: `L21847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21847) · [Before (L21946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21946)

```diff
-             children: [(0, Ye.jsx)(se.c, {
+             children: [(0, Ar.jsx)(Vr.d, {
```

#### 2479. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21955` → after: `L21856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21856) · [Before (L21955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21955)

```diff
-           re += `-scarf-${Qe.santaHintScarf}-${null!==(Ie=Qe.santaHintHat)&&void 0!==Ie?Ie:""}`, Se = OM(Ke("secretSantaHud:lookingFor", {
+           jr += `-scarf-${br.santaHintScarf}-${null!==(gr=br.santaHintHat)&&void 0!==gr?gr:""}`, xr = eL(Nr("secretSantaHud:lookingFor", {
```

#### 2480. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21960` → after: `L21861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21861) · [Before (L21960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21960)

```diff
-             hat: null !== (De = Qe.santaHintHat) && void 0 !== De ? De : null
+             hat: null !== (cr = br.santaHintHat) && void 0 !== cr ? cr : null
```

#### 2481. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21964` → after: `L21865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21865) · [Before (L21964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21964)

```diff
-           re += `-district-${null!==ee&&void 0!==ee?ee:"?"}`, Se = OM(Ke("secretSantaHud:findIn", {
+           jr += `-district-${null!==rr&&void 0!==rr?rr:"?"}`, xr = eL(Nr("secretSantaHud:findIn", {
```

#### 2482. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21968-L21969` → after: `L21869-L21870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21869-L21870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21869-L21870) · [Before (L21968-L21969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21968-L21969)

```diff
-             className: Fe()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== ee && `District-${ee}`),
-             children: [(0, Ye.jsx)(se.c, {
+             className: kr()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== rr && `District-${rr}`),
+             children: [(0, Ar.jsx)(Vr.d, {
```

#### 2483. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21971` → after: `L21872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21872) · [Before (L21971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21971)

```diff
-             }), " ", void 0 !== ee ? Ke(`secretSantaHud:district_${ee}`) : "?"]
+             }), " ", void 0 !== rr ? Nr(`secretSantaHud:district_${rr}`) : "?"]
```

#### 2484. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21984` → after: `L21885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21885) · [Before (L21984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L21984)

```diff
-           className: Fe()("SecretSantaTarget", `State-${de}`),
+           className: kr()("SecretSantaTarget", `State-${Br}`),
```

#### 2485. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22006` → after: `L21907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21907) · [Before (L22006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22006)

```diff
-       } = (0, ke.A)(), Ne = (0, he.g)(Pe), [Qe, Fe] = (0, Ee.useState)(null), [ge, Ue] = (0, Ee.useState)(null);
+       } = (0, yr.z)(), Cr = (0, zr.h)(tr), [br, kr] = (0, Kr.useState)(null), [Sr, Rr] = (0, Kr.useState)(null);
```

#### 2486. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22012` → after: `L21913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21913) · [Before (L22012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22012)

```diff
-           Ue((Pe => Pe && Pe.width === ee && Pe.height === Me ? Pe : {
+           Rr((tr => tr && tr.width === rr && tr.height === Lr ? tr : {
```

#### 2487. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22029` → after: `L21930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21930) · [Before (L22029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22029)

```diff
-             viewBox: `0 0 ${ge.width} ${ge.height}`,
+             viewBox: `0 0 ${Sr.width} ${Sr.height}`,
```

#### 2488. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22032` → after: `L21933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21933) · [Before (L22032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22032)

```diff
-               d: `M${ge.width/2} 2H${ge.width-2}V${ge.height-2}H2V2Z`,
+               d: `M${Sr.width/2} 2H${Sr.width-2}V${Sr.height-2}H2V2Z`,
```

#### 2489. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22043` → after: `L21944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21944) · [Before (L22043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22043)

```diff
-           children: [(0, Ye.jsx)(se.c, {
+           children: [(0, Ar.jsx)(Vr.d, {
```

#### 2490. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22081` → after: `L21982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21982) · [Before (L22081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22081)

```diff
-       } = (0, ke.A)(), {
+       } = (0, yr.z)(), {
```

#### 2491. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22086` → after: `L21987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21987) · [Before (L22086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22086)

```diff
-         className: Fe()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${Me}`),
+         className: kr()("SecretSantaClueTimer", "SecretSantaClueNote", `Note-${Lr}`),
```

#### 2492. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22089` → after: `L21990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L21990) · [Before (L22089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22089)

```diff
-           children: (0, Ye.jsx)(se.c, {
+           children: (0, Ar.jsx)(Vr.d, {
```

#### 2493. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22102` → after: `L22003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22003) · [Before (L22102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22102)

```diff
-         } = (0, ke.A)(), Be = (0, de.i)(Ae, Me.tips.getShown());
+         } = (0, yr.z)(), pr = (0, Br.g)(Hr, Lr.tips.getShown());
```

#### 2494. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22110` → after: `L22011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22011) · [Before (L22110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22110)

```diff
-             children: (0, Ye.jsx)(se.c, {
+             children: (0, Ar.jsx)(Vr.d, {
```

#### 2495. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22117` → after: `L22018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22018) · [Before (L22117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22117)

```diff
-               children: [(0, Ye.jsx)(se.c, {
+               children: [(0, Ar.jsx)(Vr.d, {
```

#### 2496. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22122` → after: `L22023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22023) · [Before (L22122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22122)

```diff
-               children: Pe(`secretSantaHud:tip_${Be.tip}`)
+               children: tr(`secretSantaHud:tip_${pr.tip}`)
```

#### 2497. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22135` → after: `L22036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22036) · [Before (L22135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22135)

```diff
-       } = (0, ke.A)(), fe = (0, he.g)(Me);
+       } = (0, yr.z)(), sr = (0, zr.h)(Lr);
```

#### 2498. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22142` → after: `L22043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22043) · [Before (L22142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22142)

```diff
-           children: (0, Ye.jsx)(se.c, {
+           children: (0, Ar.jsx)(Vr.d, {
```

#### 2499. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22173` → after: `L22074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22074) · [Before (L22173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22173)

```diff
-       } = (0, ke.A)(), Ke = null !== (Me = null === Ne || void 0 === Ne ? void 0 : Ne.santaHintState) && void 0 !== Me ? Me : "none", ie = "hunting" === Ke && Ne ? Ne.santaHintDistrict : -1, de = null !== (Pe = null === Ee || void 0 === Ee ? void 0 : Ee.santaMarketDistricts) && v … [truncated]
+       } = (0, yr.z)(), Nr = null !== (Lr = null === Cr || void 0 === Cr ? void 0 : Cr.santaHintState) && void 0 !== Lr ? Lr : "none", qr = "hunting" === Nr && Cr ? Cr.santaHintDistrict : -1, Br = null !== (tr = null === Kr || void 0 === Kr ? void 0 : Kr.santaMarketDistricts) && v … [truncated]
```

#### 2500. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22181` → after: `L22082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22082) · [Before (L22181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22181)

```diff
-         const [Ne, Qe] = Ze(ee, Pe, Be), Fe = 200 * fe / ee.santaMarketSize, ge = AM(Ne), Ue = Math.sqrt(Math.max(0, (Fe / 2) ** 2 - (ge - Ne) ** 2)), Ke = AM(Qe - Ue >= 9 ? Qe - Ue : Qe + Ue);
+         const [Cr, br] = wr(rr, tr, pr), kr = 200 * sr / rr.santaMarketSize, Sr = HL(Cr), Rr = Math.sqrt(Math.max(0, (kr / 2) ** 2 - (Sr - Cr) ** 2)), Nr = HL(br - Rr >= 9 ? br - Rr : br + Rr);
```

#### 2501. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22193` → after: `L22094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22094) · [Before (L22193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22193)

```diff
-         className: Fe()("SecretSantaMinimap", `State-${Ke}`, {
+         className: kr()("SecretSantaMinimap", `State-${Nr}`, {
```

#### 2502. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22204` → after: `L22105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22105) · [Before (L22204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22204)

```diff
-             className: Fe()("SecretSantaDistrict", `District-${ee}`, {
+             className: kr()("SecretSantaDistrict", `District-${rr}`, {
```

#### 2503. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22210` → after: `L22111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22111) · [Before (L22210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22210)

```diff
-               children: (0, Ye.jsx)(se.c, {
+               children: (0, Ar.jsx)(Vr.d, {
```

#### 2504. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22215` → after: `L22116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22116) · [Before (L22215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22215)

```diff
-               children: Ue(`secretSantaHud:district_${ee}`)
+               children: Rr(`secretSantaHud:district_${rr}`)
```

#### 2505. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22238-L22241` → after: `L22139-L22142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22139-L22142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22139-L22142) · [Before (L22238-L22241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22238-L22241)

```diff
-               left: `${me.left}%`,
-               top: `${me.top}%`,
-               width: `${me.size}%`,
-               height: `${me.size}%`
+               left: `${ar.left}%`,
+               top: `${ar.top}%`,
+               width: `${ar.size}%`,
+               height: `${ar.size}%`
```

#### 2506. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22246-L22247` → after: `L22147-L22148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22147-L22148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22147-L22148) · [Before (L22246-L22247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22246-L22247)

```diff
-               left: `${me.badgeLeft}%`,
-               top: `${me.badgeTop}%`
+               left: `${ar.badgeLeft}%`,
+               top: `${ar.badgeTop}%`
```

#### 2507. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22249` → after: `L22150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22150) · [Before (L22249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22249)

```diff
-             children: (0, Ye.jsx)(se.c, {
+             children: (0, Ar.jsx)(Vr.d, {
```

#### 2508. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22252` → after: `L22153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22153) · [Before (L22252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22252)

```diff
-           }, `badge-${me.contract}`)]
+           }, `badge-${ar.contract}`)]
```

#### 2509. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22280` → after: `L22181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22181) · [Before (L22280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22280)

```diff
-             children: (0, Ye.jsx)(se.c, {
+             children: (0, Ar.jsx)(Vr.d, {
```

#### 2510. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22300` → after: `L22201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22201) · [Before (L22300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22300)

```diff
-         className: Fe()("SecretSantaFrost", `Bells-${Me}`),
+         className: kr()("SecretSantaFrost", `Bells-${Lr}`),
```

#### 2511. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22314` → after: `L22215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22215) · [Before (L22314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22314)

```diff
-       } = (0, ke.A)();
+       } = (0, yr.z)();
```

#### 2512. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22316` → after: `L22217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22217) · [Before (L22316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22316)

```diff
-         className: Fe()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${Me}`),
+         className: kr()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${Lr}`),
```

#### 2513. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22319` → after: `L22220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22220) · [Before (L22319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22319)

```diff
-           children: (0, Ye.jsx)(se.c, {
+           children: (0, Ar.jsx)(Vr.d, {
```

#### 2514. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22330` → after: `L22231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22231) · [Before (L22330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22330)

```diff
-       const Pe = (0, de.i)(Xe, Me.getView());
+       const tr = (0, Br.g)(nr, Lr.getView());
```

#### 2515. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22354` → after: `L22255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22255) · [Before (L22354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22354)

```diff
-           }), (0, Ye.jsx)(He.i, {
+           }), (0, Ar.jsx)(Xr.g, {
```

#### 2516. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22376` → after: `L22277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22277) · [Before (L22376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22376)

```diff
-       return (0, qe.k)(Qe, XM), (0, ce.k)(ce.h, Qe), (0, Ye.jsx)("div", {
+       return (0, Mr.r)(br, nL), (0, Gr.f)(Gr.e, br), (0, Ar.jsx)("div", {
```

#### 2517. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22394` → after: `L22295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22295) · [Before (L22394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22394)

```diff
-         const Be = (0, qe.i)(Me.left, Me.right, Pe);
+         const pr = (0, Mr.l)(Lr.left, Lr.right, tr);
```

#### 2518. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22408` → after: `L22309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22309) · [Before (L22408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22408)

```diff
-       const Be = null === Pe ? "" : `${Math.ceil(Pe)}px`;
+       const pr = null === tr ? "" : `${Math.ceil(tr)}px`;
```

#### 2519. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22413` → after: `L22314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22314) · [Before (L22413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22413)

```diff
-       const Me = document.querySelector(`.${ze.k}`),
+       const Lr = document.querySelector(`.${hr.i}`),
```

#### 2520. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22415` → after: `L22316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22316) · [Before (L22415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22415)

```diff
-       for (const Ee of [document.querySelector(`.${ze.g}`), Me]) Ee && Pe.observe(Ee);
+       for (const Kr of [document.querySelector(`.${hr.g}`), Lr]) Kr && tr.observe(Kr);
```

#### 2521. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22428-L22429` → after: `L22329-L22330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22329-L22330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22329-L22330) · [Before (L22428-L22429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22428-L22429)

```diff
-       const ee = `.${ze.k}`,
-         Me = document.querySelectorAll(`.${ze.g}, ${ee} .TopRightIcon:not(.TopRightTray *), ${ee} .CondensedSocialBarInner`);
+       const rr = `.${hr.i}`,
+         Lr = document.querySelectorAll(`.${hr.g}, ${rr} .TopRightIcon:not(.TopRightTray *), ${rr} .CondensedSocialBarInner`);
```

#### 2522. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22442` → after: `L22343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22343) · [Before (L22442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22442)

```diff
-       } = (0, ke.A)(), [Fe, ge] = (0, Ee.useState)(null), [Ue, Ke] = (0, Ee.useState)(null);
+       } = (0, yr.z)(), [kr, Sr] = (0, Kr.useState)(null), [Rr, Nr] = (0, Kr.useState)(null);
```

#### 2523. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22475` → after: `L22376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22376) · [Before (L22475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22475)

```diff
-               Fe > 0 && (ee.style.top = `${ee.getBoundingClientRect().top+Fe}px`), ee.style.top !== fe && (fe = ee.style.top, je.c.changed());
+               kr > 0 && (rr.style.top = `${rr.getBoundingClientRect().top+kr}px`), rr.style.top !== sr && (sr = rr.style.top, Qr.e.changed());
```

#### 2524. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22477` → after: `L22378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22378) · [Before (L22477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22477)

```diff
-               (0, pe.e)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (Pe = Math.max(Pe, Math.ceil(ee.getBoundingClientRect().top + ge)), Me.style.setProperty("--ss-top-bar-bottom", `${Pe}px`))
+               (0, mr.e)(window.innerWidth, window.innerHeight) && !document.querySelector(".Chat.Chatting") && (tr = Math.max(tr, Math.ceil(rr.getBoundingClientRect().top + Sr)), Lr.style.setProperty("--ss-top-bar-bottom", `${tr}px`))
```

#### 2525. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22521` → after: `L22422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22422) · [Before (L22521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22521)

```diff
-               children: [(0, Ye.jsx)(se.c, {
+               children: [(0, Ar.jsx)(Vr.d, {
```

#### 2526. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22548` → after: `L22449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22449) · [Before (L22548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22548)

```diff
-       const Pe = (0, he.g)(Me);
+       const tr = (0, zr.h)(Lr);
```

#### 2527. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22555` → after: `L22456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22456) · [Before (L22555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22555)

```diff
-         children: [(0, Ye.jsx)(se.c, {
+         children: [(0, Ar.jsx)(Vr.d, {
```

#### 2528. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22559` → after: `L22460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22460) · [Before (L22559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22559)

```diff
-         }), (0, he.c)(Pe)]
+         }), (0, zr.b)(tr)]
```

#### 2529. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22570` → after: `L22471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22471) · [Before (L22570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22570)

```diff
-       } = (0, ke.A)(), [Ne, Qe] = (0, Ee.useState)(null);
+       } = (0, yr.z)(), [Cr, br] = (0, Kr.useState)(null);
```

#### 2530. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22593` → after: `L22494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22494) · [Before (L22593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22593)

```diff
-           children: [(0, Ye.jsx)(se.c, {
+           children: [(0, Ar.jsx)(Vr.d, {
```

#### 2531. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22606` → after: `L22507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22507) · [Before (L22606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22606)

```diff
-         children: [(0, Ye.jsx)(se.c, {
+         children: [(0, Ar.jsx)(Vr.d, {
```

#### 2532. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22616` → after: `L22517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22517) · [Before (L22616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22616)

```diff
-     var WM = Pe(3133);
+     var OL = tr(3190);
```

#### 2533. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22673` → after: `L22574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22574) · [Before (L22673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22673)

```diff
-         blendMode: WM.g.Standard
+         blendMode: OL.f.Standard
```

#### 2534. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22702` → after: `L22603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22603) · [Before (L22702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22702)

```diff
-         blendMode: WM.g.Standard
+         blendMode: OL.f.Standard
```

#### 2535. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22723` → after: `L22624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22624) · [Before (L22723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22723)

```diff
-         blendMode: WM.g.Add
+         blendMode: OL.f.Add
```

#### 2536. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22748` → after: `L22649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22649) · [Before (L22748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22748)

```diff
-         blendMode: WM.g.Add
+         blendMode: OL.f.Add
```

#### 2537. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22751` → after: `L22652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22652) · [Before (L22751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22751)

```diff
-     var tM = Pe(105);
+     var UL = tr(107);
```

#### 2538. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22785` → after: `L22686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22686) · [Before (L22785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22785)

```diff
-       return 1 === Me ? ee : {
+       return 1 === Lr ? rr : {
```

#### 2539. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22821` → after: `L22722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22722) · [Before (L22821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22821)

```diff
-           const [fe, Ee] = null !== (Be = Me[Pe]) && void 0 !== Be ? Be : [0, ee.rate];
+           const [sr, Kr] = null !== (pr = Lr[tr]) && void 0 !== pr ? pr : [0, rr.rate];
```

#### 2540. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22925` → after: `L22826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22826) · [Before (L22925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22925)

```diff
-         const Ne = Be.e.UK,
+         const Cr = pr.i.EN,
```

#### 2541. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22940-L22942` → after: `L22841-L22843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22841-L22843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22841-L22843) · [Before (L22940-L22942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22940-L22942)

```diff
-     var KP = Pe(41474),
-       kP = Pe(1471),
-       iP = Pe(41147);
+     var Nt = tr(41225),
+       yt = tr(1437),
+       qt = tr(40872);
```

#### 2542. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22946-L22947` → after: `L22847-L22848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22847-L22848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22847-L22848) · [Before (L22946-L22947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22946-L22947)

```diff
-           this.BK()
-         }), 5e3), this.pacer = new iP.d({
+           this.jN()
+         }), 5e3), this.pacer = new qt.c({
```

#### 2543. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22952` → after: `L22853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22853) · [Before (L22952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22952)

```diff
-             this.timer = null, this.BK()
+             this.timer = null, this.jN()
```

#### 2544. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22955-L22956` → after: `L22856-L22857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22856-L22857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22856-L22857) · [Before (L22955-L22956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22955-L22956)

```diff
-           this.heldBack && !this.pacer.isPacing() && (this.heldBack = !1, this.BK())
-         })), this.BK()
+           this.heldBack && !this.pacer.isPacing() && (this.heldBack = !1, this.jN())
+         })), this.jN()
```

#### 2545. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22959` → after: `L22860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22860) · [Before (L22959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22959)

```diff
-         this.sent = null, this.BK()
+         this.sent = null, this.jN()
```

#### 2546. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22966-L22967` → after: `L22867-L22868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22867-L22868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22867-L22868) · [Before (L22966-L22967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22966-L22967)

```diff
-         const Be = (0, kP.ab)().gameRender(),
-           fe = null !== (ee = null === (Me = null !== (Pe = null === Be || void 0 === Be ? void 0 : Be.backing) && void 0 !== Pe ? Pe : null === Be || void 0 === Be ? void 0 : Be.canvas) || void 0 === Me ? void 0 : Me.width) && void 0 !== ee ? ee : 0;
+         const pr = (0, yt.U)().gameRender(),
+           sr = null !== (rr = null === (Lr = null !== (tr = null === pr || void 0 === pr ? void 0 : pr.backing) && void 0 !== tr ? tr : null === pr || void 0 === pr ? void 0 : pr.canvas) || void 0 === Lr ? void 0 : Lr.width) && void 0 !== rr ? rr : 0;
```

#### 2547. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22970` → after: `L22871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/115.js#L22871) · [Before (L22970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/115.js#L22970)

```diff
-           Ne = (0, KP.c)(fe),
+           Cr = (0, Nt.b)(sr),
```
