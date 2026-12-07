# Changed — Bundle Modifications Report (Part 035 / 084)

- **Updated at**: `2026-12-08T00:10 JST`
- **Part**: `35 / 84` (**398** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 034](part-034.md) · [Part 036 →](part-036.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (tjvbl.ddc90569 → c6caxy.bad429cd · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (334 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00)

#### 193. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2929` → after: `L2955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2955) · [Before (L2929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2929)

```diff
-           const FF = `${KF[sF]},${KF[sF+1]},${KF[sF+2]}`;
+           const bb = `${Yb[Vb]},${Yb[Vb+1]},${Yb[Vb+2]}`;
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2939` → after: `L2965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2965) · [Before (L2939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2939)

```diff
-         } = this, KF = new Uc.o, sF = new Set, AF = [], uF = [];
+         } = this, Yb = new qL.m, Vb = new Set, Hb = [], Sb = [];
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2942-L2943` → after: `L2968-L2969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2968-L2969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2968-L2969) · [Before (L2942-L2943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2942-L2943)

```diff
-           const [IF, oF, rF, GF] = [FF[bF], FF[bF + 1], FF[bF + 2], FF[bF + 3]], kF = this.api.getBlockId(IF, oF, rF), QF = `${IF},${oF},${rF}`, YF = Tc(this.blockIds[GF], kF);
-           !YF && dc(kF) ? KF.add(IF, oF, rF, yc(cF[GF]), Uc.l, (0, lc.f)(cF[GF])) : YF ? this.open.has(QF) && AF.push(this.filledCell(bF)) : KF.add(IF, oF, rF, Uc.i, Uc.e), YF || iF++, !YF && this.api.isBlockInLoadedChunk(IF, oF, rF) && (sF.add(QF), uF.push(IF, oF, rF, dc(kF) ? 0 … [truncated]
+           const [Qb, mb, Ab, Fb] = [bb[fb], bb[fb + 1], bb[fb + 2], bb[fb + 3]], wb = this.api.getBlockId(Qb, mb, Ab), Xb = `${Qb},${mb},${Ab}`, Gb = IL(this.blockIds[Fb], wb);
+           !Gb && EL(wb) ? Yb.add(Qb, mb, Ab, BL(Lb[Fb]), qL.j, (0, hL.i)(Lb[Fb])) : Gb ? this.open.has(Xb) && Hb.push(this.filledCell(fb)) : Yb.add(Qb, mb, Ab, qL.h, qL.d), Gb || rb++, !Gb && this.api.isBlockInLoadedChunk(Qb, mb, Ab) && (Vb.add(Xb), Sb.push(Qb, mb, Ab, EL(wb) ? 0 … [truncated]
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2948` → after: `L2974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R2974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L2974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2974) · [Before (L2948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2948)

```diff
-           dc(this.api.getBlockId(FF, cF, sF)) || KF.add(FF, cF, sF, Uc.i, Uc.e)
+           EL(this.api.getBlockId(bb, Lb, Vb)) || Yb.add(bb, Lb, Vb, qL.h, qL.d)
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2975` → after: `L3001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3001) · [Before (L2975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2975)

```diff
-         this.outline.show(null !== (FF = this.aimed) && void 0 !== FF ? FF : this.nextCell.qQ(this.lastFilled))
+         this.outline.show(null !== (bb = this.aimed) && void 0 !== bb ? bb : this.nextCell.wX(this.lastFilled))
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L2981` → after: `L3007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3007) · [Before (L2981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L2981)

```diff
-         this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === IF ? null : IF.position), this.outline.show(null !== (cF = this.aimed) && void 0 !== cF ? cF : this.nextCell.get())
+         this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === Qb ? null : Qb.position), this.outline.show(null !== (Lb = this.aimed) && void 0 !== Lb ? Lb : this.nextCell.get())
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3002` → after: `L3028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3028) · [Before (L3002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3002)

```diff
-           const iF = FF.nsF(cF),
+           const rb = bb.UHb(Lb),
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3043` → after: `L3069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3069) · [Before (L3043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3043)

```diff
-     var EI = IF(3339),
+     var nQ = Qb(3524),
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3101` → after: `L3127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3127) · [Before (L3101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3101)

```diff
-             const FF = `${sF},${AF},${uF}`;
+             const bb = `${Vb},${Hb},${Sb}`;
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3143` → after: `L3169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3169) · [Before (L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3143)

```diff
-       const IF = (0, bF.g)(jc, cF.getView()),
+       const Qb = (0, fb.h)(DL, Lb.getView()),
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3149` → after: `L3175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3175) · [Before (L3149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3149)

```diff
-         } = (0, iF.n)(["isTouchScreen"]),
+         } = (0, rb.m)(["isTouchScreen"]),
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3153` → after: `L3179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3179) · [Before (L3153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3153)

```diff
-       if ((0, VF.d)((FF => GF && !FF.repeat && !(0, tF.isTypingInInput)() && !(0, QF.n)() && !sF), (FF => {
+       if ((0, lb.d)((bb => Fb && !bb.repeat && !(0, Nb.isTypingInInput)() && !(0, Xb.o)() && !Vb), (bb => {
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3157` → after: `L3183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3183) · [Before (L3157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3157)

```diff
-             return oF.u[cK].includes(FF) ? cF.rotate : null
+             return mb.p[LY].includes(bb) ? Lb.rotate : null
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3162` → after: `L3188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3188) · [Before (L3162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3162)

```diff
-       return IF.blocked ? BF = "plotsGame:placementOffPlot" : IF.toClear > 0 ? BF = "plotsGame:placementClear" : "placeSpot" !== uF.hint && "placeBuild" !== uF.hint || (BF = null), (0, dF.jsx)(zF.i, {
+       return Qb.blocked ? kb = "plotsGame:placementOffPlot" : Qb.toClear > 0 ? kb = "plotsGame:placementClear" : "placeSpot" !== Sb.hint && "placeBuild" !== Sb.hint || (kb = null), (0, Eb.jsx)(Tb.e, {
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3182` → after: `L3208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3208) · [Before (L3182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3182)

```diff
-             }), (0, dF.jsxs)(rI.J, {
+             }), (0, Eb.jsxs)(AQ.S, {
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3206` → after: `L3232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3232) · [Before (L3206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3206)

```diff
-       return (0, dF.jsx)(SF.d, {
+       return (0, Eb.jsx)(ab.b, {
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3213-L3216` → after: `L3239-L3242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3239-L3242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3239-L3242) · [Before (L3213-L3216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3213-L3216)

```diff
-     var iK = IF(3675),
-       bK = IF(36654),
-       oK = IF(2361),
-       rK = IF(1460);
+     var rY = Qb(3772),
+       fY = Qb(37009),
+       mY = Qb(2476),
+       AY = Qb(1529);
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3227` → after: `L3253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3253) · [Before (L3227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3227)

```diff
-       const IF = (0, bF.g)(cc, cF.getPlot()),
+       const Qb = (0, fb.h)(LL, Lb.getPlot()),
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3229` → after: `L3255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3255) · [Before (L3229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3229)

```diff
-         uF = (0, bK.n)(KF);
+         Sb = (0, fY.l)(Yb);
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3243` → after: `L3269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3269) · [Before (L3243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3243)

```diff
-         }, `${iF},${oF}`)
+         }, `${rb},${mb}`)
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3259` → after: `L3285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3285) · [Before (L3259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3259)

```diff
-       } = (0, rF.F)(), GF = (0, oK.h)("hiddenPlayerNames"), QF = (0, oK.h)("players"), YF = null === uF ? null : null !== (cF = null === (IF = QF.byId[uF]) || void 0 === IF ? void 0 : IF.cosmetics) && void 0 !== cF ? cF : null, zF = oF("plotsGame:plotBannerCoords", {
+       } = (0, Ab.F)(), Fb = (0, mY.g)("hiddenPlayerNames"), Xb = (0, mY.g)("players"), Gb = null === Sb ? null : null !== (Lb = null === (Qb = Xb.byId[Sb]) || void 0 === Qb ? void 0 : Qb.cosmetics) && void 0 !== Lb ? Lb : null, Tb = mb("plotsGame:plotBannerCoords", {
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3274` → after: `L3300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3300) · [Before (L3274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3274)

```diff
-           children: [null !== YF && (0, dF.jsx)(iK.b, {
+           children: [null !== Gb && (0, Eb.jsx)(rY.c, {
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3312` → after: `L3338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3338) · [Before (L3312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3312)

```diff
-           oF = new jI(FF, sF, bF, cF), rF = new wc(FF, sF), GF = new TF(FF, rF), kF = new oI(FF, sF, oF.nextCell), QF = new wI(FF), YF.push((0, uF.Y)((0, AF.createElement)(uI, {
+           mb = new DQ(bb, Vb, fb, Lb), Ab = new ZL(bb, Vb), Fb = new Ib(bb, Ab), wb = new mQ(bb, Vb, mb.nextCell), Xb = new ZQ(bb), Gb.push((0, Sb.J)((0, Hb.createElement)(SQ, {
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3333-L3334` → after: `L3359-L3360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3359-L3360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3359-L3360) · [Before (L3333-L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3333-L3334)

```diff
-         mG: () => {
-           QF.mG(), oF.mG(), rF.mG(), GF.mG()
+         pF: () => {
+           Xb.pF(), mb.pF(), Ab.pF(), Fb.pF()
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3355-L3356` → after: `L3381-L3382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3381-L3382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3381-L3382) · [Before (L3355-L3356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3355-L3356)

```diff
-             oF.OG(FF), rF.OG(FF)
-           } else "plotsJournal" === FF ? GF.OG(cF) : "plotsJournalOpen" === FF ? GF.openFromServer(cF) : "plotsPreviewEnd" === FF ? rF.endFromServer() : "plotsGuide" === FF ? iF.receiveGuide(cF) : "plotsGuideDone" === FF && iF.receiveGuideDone()
+             mb.JF(bb), Ab.JF(bb)
+           } else "plotsJournal" === bb ? Fb.JF(Lb) : "plotsJournalOpen" === bb ? Fb.openFromServer(Lb) : "plotsPreviewEnd" === bb ? Ab.endFromServer() : "plotsGuide" === bb ? rb.receiveGuide(Lb) : "plotsGuideDone" === bb && rb.receiveGuideDone()
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3361` → after: `L3387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3387) · [Before (L3361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3361)

```diff
-   41520: (FF, cF, IF) => {
+   42105: (bb, Lb, Qb) => {
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3365` → after: `L3391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3391) · [Before (L3365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3365)

```diff
-     var KF = IF(41517);
+     var Yb = Qb(42103);
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3380` → after: `L3406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3406) · [Before (L3380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3380)

```diff
-       return (0, KF.e)(FF, !zF), zF ? (uF.x = YF.x, uF.y = YF.y, uF.distSq = QF, uF) : null
+       return (0, Yb.h)(bb, !Tb), Tb ? (Sb.x = Gb.x, Sb.y = Gb.y, Sb.distSq = Xb, Sb) : null
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3394` → after: `L3420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3420) · [Before (L3394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3394)

```diff
-         this.style = FF, this.capacity = cF, this.half = IF, this.particles = null, this.lastFrame = -1
+         this.style = bb, this.capacity = Lb, this.half = Qb, this.particles = null, this.lastFrame = -1, this.hidden = !1
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3398` → after: `L3424-L3425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3424-L3425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3424-L3425) · [Before (L3398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3398)

```diff
-         return IF !== this.lastFrame && (this.lastFrame = IF, this.particles || (this.particles = FF.createParticles(function(FF, cF) {
+         return Qb !== this.lastFrame && (this.lastFrame = Qb, this.hidden || (this.particles || (this.particles = bb.createParticles(function(bb, Lb) {
+           var Qb;
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3402` → after: `L3429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3429) · [Before (L3402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3402)

```diff
-           ] = FF.colours;
+           ] = bb.colours, [Fb, wb] = "number" === typeof bb.alpha ? [bb.alpha, bb.alpha] : bb.alpha;
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3404` → after: `L3431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3431) · [Before (L3404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3404)

```diff
-             texture: FF.soft ? sF : "square_particle",
+             texture: null !== (Qb = bb.texture) && void 0 !== Qb ? Qb : bb.soft ? Vb : "square_particle",
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3418-L3419` → after: `L3445-L3446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3445-L3446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3445-L3446) · [Before (L3418-L3419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3418-L3419)

```diff
-               minColor: [IF, AF, uF, FF.alpha],
-               maxColor: [iF, bF, oF, FF.alpha]
+               minColor: [Hb, Sb, rb, Fb],
+               maxColor: [fb, mb, Ab, wb]
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3430` → after: `L3457-L3460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3457-L3460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3457-L3460) · [Before (L3430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3430)

```diff
-         })), this.particles.moveTo(cF, this.half), this.particles.emit(AF), !0)
+         })), this.particles.moveTo(Lb, this.half), this.particles.emit(Hb)), !0)
+       }
+       hide() {
+         this.hidden = !0, this.dispose()
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3438` → after: `L3468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3468) · [Before (L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3438)

```diff
-   42677: (FF, cF, IF) => {
+   43360: (bb, Lb, Qb) => {
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3441` → after: `L3471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3471) · [Before (L3441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3441)

```diff
-       e: () => iF,
+       c: () => rb,
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3453` → after: `L3483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3483) · [Before (L3453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3453)

```diff
-       return KF.set(FF, (null !== (cF = KF.get(FF)) && void 0 !== cF ? cF : 0) + 1), AF(), () => {
+       return Yb.set(bb, (null !== (Lb = Yb.get(bb)) && void 0 !== Lb ? Lb : 0) + 1), Hb(), () => {
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3467` → after: `L3497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3497) · [Before (L3467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3467)

```diff
-   39656: (FF, cF, IF) => {
+   39712: (bb, Lb, Qb) => {
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3469` → after: `L3499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3499) · [Before (L3469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3469)

```diff
-       b: () => sF,
+       d: () => Vb,
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3472` → after: `L3502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3502) · [Before (L3472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3472)

```diff
-     var KF = IF(83);
+     var Yb = Qb(73);
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3505` → after: `L3535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3535) · [Before (L3505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3505)

```diff
-   39894: (FF, cF, IF) => {
+   40417: (bb, Lb, Qb) => {
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3507-L3512` → after: `L3537-L3542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3537-L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3537-L3542) · [Before (L3507-L3512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3507-L3512)

```diff
-       B: () => XF,
-       F: () => yF,
-       I: () => TF,
-       L: () => lF,
-       c: () => bF,
-       d: () => CF,
+       C: () => Eb,
+       G: () => Ob,
+       K: () => Bb,
+       N: () => Ib,
+       R: () => hb,
+       e: () => fb,
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3514-L3517` → after: `L3544-L3547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3544-L3547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3544-L3547) · [Before (L3514-L3517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3514-L3517)

```diff
-       k: () => PF,
-       m: () => DF,
-       p: () => pF,
-       t: () => qF,
+       l: () => rb,
+       n: () => jb,
+       o: () => Jb,
+       q: () => xb,
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3519-L3520` → after: `L3549-L3550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3549-L3550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3549-L3550) · [Before (L3519-L3520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3519-L3520)

```diff
-       x: () => eF,
-       y: () => dF
+       w: () => Mb,
+       z: () => gb
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3522` → after: `L3552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3552) · [Before (L3522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3522)

```diff
-     var KF = IF(49);
+     var Yb = Qb(40);
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3557` → after: `L3587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3587) · [Before (L3557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3557)

```diff
-         const FF = KF.g.getItem(oF);
+         const bb = Yb.j.getItem(mb);
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3564` → after: `L3594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3594) · [Before (L3564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3564)

```diff
-           ..."object" === typeof FF && null !== FF ? FF : {}
+           ..."object" === typeof bb && null !== bb ? bb : {}
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3575` → after: `L3605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3605) · [Before (L3575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3575)

```diff
-       }, KF.g.setItem(oF, kF))
+       }, Yb.j.setItem(mb, wb))
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3579` → after: `L3609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3609) · [Before (L3579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3579)

```diff
-       return "docsOverview" === FF ? AF : "aiHelperOverview" === FF ? uF : QF ? sF[QF] : []
+       return "docsOverview" === bb ? Hb : "aiHelperOverview" === bb ? Sb : Xb ? Vb[Xb] : []
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3593` → after: `L3623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3623) · [Before (L3593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3593)

```diff
-           return BF ? BF.name === FF : "welcome" === FF
+           return kb ? kb.name === bb : "welcome" === bb
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3602` → after: `L3632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3632) · [Before (L3602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3602)

```diff
-       return null !== (cF = pF(FF).find((cF => eF(FF, cF)))) && void 0 !== cF ? cF : null
+       return null !== (Lb = xb(bb).find((Lb => gb(bb, Lb)))) && void 0 !== Lb ? Lb : null
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3654` → after: `L3684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3684) · [Before (L3654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3654)

```diff
-       const IF = cF ? FF : QF === FF ? null : QF;
+       const Qb = Lb ? bb : Xb === bb ? null : Xb;
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3668` → after: `L3698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3698) · [Before (L3668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3668)

```diff
-   41517: (FF, cF, IF) => {
+   42103: (bb, Lb, Qb) => {
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3671` → after: `L3701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3701) · [Before (L3671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3671)

```diff
-       e: () => AF
+       h: () => Hb
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3691` → after: `L3721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3721) · [Before (L3691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3691)

```diff
-       KF.x === cF && KF.y === IF || (KF.x = cF, KF.y = IF, FF.style.translate = `${cF}vw ${IF}vh`)
+       Yb.x === Lb && Yb.y === Qb || (Yb.x = Lb, Yb.y = Qb, bb.style.translate = `${Lb}vw ${Qb}vh`)
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3694` → after: `L3724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3724) · [Before (L3694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3694)

```diff
-   41425: (FF, cF, IF) => {
+   42004: (bb, Lb, Qb) => {
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3698-L3706` → after: `L3728-L3737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3728-L3737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3728-L3737) · [Before (L3698-L3706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3698-L3706)

```diff
-       G: () => zF,
-       I: () => JF,
-       K: () => sF,
-       b: () => rF,
-       d: () => bF,
-       f: () => VF,
-       i: () => oF,
-       j: () => iF,
-       n: () => uF,
+       F: () => sb,
+       H: () => Nb,
+       L: () => wb,
+       M: () => Tb,
+       O: () => ib,
+       Q: () => Vb,
+       c: () => Ab,
+       g: () => fb,
+       h: () => lb,
+       l: () => mb,
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3708-L3711` → after: `L3739-L3741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3739-L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3739-L3741) · [Before (L3708-L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3708-L3711)

```diff
-       r: () => QF,
-       u: () => pF,
-       v: () => fF,
-       y: () => RF
+       s: () => Sb,
+       t: () => Hb,
+       x: () => Xb
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3713` → after: `L3743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3743) · [Before (L3713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3713)

```diff
-     var KF = IF(11373);
+     var Yb = Qb(11571);
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3728` → after: `L3758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3758) · [Before (L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3728)

```diff
-       return (0, KF.h)(cF) ? cF === KF.c ? "cryo" : "water" : null
+       return (0, Yb.k)(Lb) ? Lb === Yb.e ? "cryo" : "water" : null
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3824` → after: `L3854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3854) · [Before (L3824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3824)

```diff
-       return 1e3 * (null !== cF && void 0 !== cF ? cF : 0) / FF.opMs
+       return 1e3 * (null !== Lb && void 0 !== Lb ? Lb : 0) / bb.opMs
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3835` → after: `L3865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3865) · [Before (L3835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3835)

```diff
-   42666: (FF, cF, IF) => {
+   43349: (bb, Lb, Qb) => {
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3838` → after: `L3868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3868) · [Before (L3838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3838)

```diff
-       f: () => GF
+       i: () => Fb
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3840-L3842` → after: `L3870-L3872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3870-L3872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3870-L3872) · [Before (L3840-L3842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3840-L3842)

```diff
-     var KF = IF(11284),
-       sF = IF(11315),
-       AF = IF(11338);
+     var Yb = Qb(11506),
+       Vb = Qb(11523),
+       Hb = Qb(11533);
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3853` → after: `L3883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3883) · [Before (L3853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3853)

```diff
-       rF = [0, 1, 2, 3].map((FF => (0, sF.e)((0, sF.q)([
+       Ab = [0, 1, 2, 3].map((bb => (0, Vb.e)((0, Vb.n)([
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3859` → after: `L3889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3889) · [Before (L3859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3859)

```diff
-         aB: cF,
+         Ak: Lb,
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3863-L3864` → after: `L3893-L3894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3893-L3894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3893-L3894) · [Before (L3863-L3864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3863-L3864)

```diff
-       } = KF.g[FF];
-       return void 0 !== cF ? cF : "CentreCross" === IF ? iF : null !== sF && void 0 !== sF && sF.startsWith("torch") ? GF.halfblockPlacement === AF.c.side ? rF[GF.rot - 1] : GF.halfblockPlacement === AF.c.top ? oF : bF : uF
+       } = Yb.f[bb];
+       return void 0 !== Lb ? Lb : "CentreCross" === Qb ? rb : null !== Vb && void 0 !== Vb && Vb.startsWith("torch") ? Fb.halfblockPlacement === Hb.c.side ? Ab[Fb.rot - 1] : Fb.halfblockPlacement === Hb.c.top ? mb : fb : Sb
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3867` → after: `L3897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3897) · [Before (L3867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3867)

```diff
-   41407: (FF, cF, IF) => {
+   41991: (bb, Lb, Qb) => {
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3869-L3870` → after: `L3899-L3900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3899-L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3899-L3900) · [Before (L3869-L3870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3869-L3870)

```diff
-       e: () => TF,
-       f: () => dF
+       c: () => Eb,
+       g: () => Ob
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3872-L3873` → after: `L3902-L3903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3902-L3903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3902-L3903) · [Before (L3872-L3873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3872-L3873)

```diff
-     var KF = IF(11284),
-       sF = IF(11322);
+     var Yb = Qb(11506),
+       Vb = Qb(11526);
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3882-L3884` → after: `L3912-L3914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3912-L3914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3912-L3914) · [Before (L3882-L3884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3882-L3884)

```diff
-     var uF = IF(11345),
-       iF = IF(41219),
-       bF = IF(11338);
+     var Sb = Qb(11542),
+       rb = Qb(41814),
+       fb = Qb(11533);
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3910` → after: `L3940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3940) · [Before (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3910)

```diff
-     var YF = IF(11370);
+     var Gb = Qb(11568);
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3913` → after: `L3943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3943) · [Before (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3913)

```diff
-       return cF < YF.p || cF >= YF.p + YF.s || Math.floor(FF / YF.z) === Math.floor(KF / YF.z) && Math.floor(IF / YF.z) === Math.floor(sF / YF.z)
+       return Lb < Gb.n || Lb >= Gb.n + Gb.p || Math.floor(bb / Gb.w) === Math.floor(Yb / Gb.w) && Math.floor(Qb / Gb.w) === Math.floor(Vb / Gb.w)
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3917-L3919` → after: `L3947-L3949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3947-L3949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3947-L3949) · [Before (L3917-L3919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3917-L3919)

```diff
-       SF = new Set(YF.T),
-       VF = new Set([...YF.T, "Belt Loader", "Fast Loader", JF]),
-       tF = new Set(YF.v),
+       ab = new Set(Gb.I),
+       lb = new Set([...Gb.I, "Belt Loader", "Fast Loader", ib]),
+       Nb = new Set(Gb.s),
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3931` → after: `L3961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3961) · [Before (L3931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3931)

```diff
-       return null !== (cF = null === (IF = KF.g[FF]) || void 0 === IF ? void 0 : IF.meta.rootName) && void 0 !== cF ? cF : ""
+       return null !== (Lb = null === (Qb = Yb.f[bb]) || void 0 === Qb ? void 0 : Qb.meta.rootName) && void 0 !== Lb ? Lb : ""
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3935` → after: `L3965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3965) · [Before (L3935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3935)

```diff
-       return pF(FF) === YF.h && (0, YF.$)(KF.g[FF].name)
+       return xb(bb) === Gb.i && (0, Gb.S)(Yb.f[bb].name)
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3937-L3938` → after: `L3967-L3968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3967-L3968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3967-L3968) · [Before (L3937-L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3937-L3938)

```diff
-     var MF = IF(11329),
-       eF = IF(11359);
+     var Pb = Qb(11531),
+       gb = Qb(11555);
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3948-L3951` → after: `L3978-L3981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3978-L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3978-L3981) · [Before (L3948-L3951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3948-L3951)

```diff
-       const sF = null === (cF = KF.g[FF]) || void 0 === cF ? void 0 : cF.meta;
-       return (null === sF || void 0 === sF ? void 0 : sF.rootName) !== eF.n ? null : {
-         rot: null !== (IF = sF.rot) && void 0 !== IF ? IF : 1,
-         half: (0, eF.g)(sF.rootName, sF.metaStr)
+       const Vb = null === (Lb = Yb.f[bb]) || void 0 === Lb ? void 0 : Lb.meta;
+       return (null === Vb || void 0 === Vb ? void 0 : Vb.rootName) !== gb.k ? null : {
+         rot: null !== (Qb = Vb.rot) && void 0 !== Qb ? Qb : 1,
+         half: (0, gb.d)(Vb.rootName, Vb.metaStr)
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3960` → after: `L3990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3990) · [Before (L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3960)

```diff
-       return null !== cF ? (0, eF.c)(eF.n, FF, cF) : 1 === FF ? eF.n : `${eF.n}|meta|rot${FF}`
+       return null !== Lb ? (0, gb.c)(gb.k, bb, Lb) : 1 === bb ? gb.k : `${gb.k}|meta|rot${bb}`
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3968-L3969` → after: `L3998-L3999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R3998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L3998-L3999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3998-L3999) · [Before (L3968-L3969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3968-L3969)

```diff
-       const [iF, bF] = (0, eF.j)(AF, uF), oF = CF(FF, cF + iF, IF, KF + bF);
-       return null !== oF && oF.rot === AF && oF.half === eF.r[uF]
+       const [rb, fb] = (0, gb.i)(Hb, Sb), mb = Kb(bb, Lb + rb, Qb, Yb + fb);
+       return null !== mb && mb.rot === Hb && mb.half === gb.n[Sb]
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3971` → after: `L4001-L4002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4001-L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4001-L4002) · [Before (L3971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3971)

```diff
-     var qF = IF(41416);
+     var ob = Qb(11599);
+     var jb = Qb(41995);
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3978` → after: `L4009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4009) · [Before (L3978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3978)

```diff
-         return "Stairs" === (null === (cF = KF.g[FF]) || void 0 === cF ? void 0 : cF.model)
+         return "Stairs" === (null === (Lb = Yb.f[bb]) || void 0 === Lb ? void 0 : Lb.model)
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3987` → after: `L4018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4018) · [Before (L3987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3987)

```diff
-         return (0, KF.k)(`${KF.g[AF].meta.rootName}|meta|rot${uF.rot}|${oF}${null===iF?"":`|${iF}`}`)
+         return (0, Yb.j)(`${Yb.f[Hb].meta.rootName}|meta|rot${Sb.rot}|${mb}${null===rb?"":`|${rb}`}`)
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L3993` → after: `L4024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4024) · [Before (L3993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L3993)

```diff
-         } = KF.g[FF].meta;
+         } = Yb.f[bb].meta;
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4028` → after: `L4059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4059) · [Before (L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4028)

```diff
-         this.reshapeOffsets = AF, this.rootIds = new Set(sF.f.map((FF => (0, KF.k)(FF))))
+         this.reshapeOffsets = Hb, this.rootIds = new Set(Vb.j.map((bb => (0, Yb.j)(bb))))
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4032` → after: `L4063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4063) · [Before (L4032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4032)

```diff
-         const IF = null === (cF = KF.g[FF]) || void 0 === cF ? void 0 : cF.meta;
+         const Qb = null === (Lb = Yb.f[bb]) || void 0 === Lb ? void 0 : Lb.meta;
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4039` → after: `L4070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4070) · [Before (L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4039)

```diff
-         return KF.g[FF].meta.rootName === sF.n ? null : sF.n
+         return Yb.f[bb].meta.rootName === Vb.q ? null : Vb.q
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4046` → after: `L4077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4077) · [Before (L4046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4046)

```diff
-         } = KF.g[uF].meta;
+         } = Yb.f[Sb].meta;
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4048` → after: `L4079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4079) · [Before (L4048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4048)

```diff
-         return sF.y[oF].forEach(((sF, uF) => {
+         return Vb.w[mb].forEach(((Vb, Sb) => {
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4051` → after: `L4082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4082) · [Before (L4051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4051)

```diff
-           const YF = null === (bF = KF.g[FF(cF + GF, IF + kF, AF + QF)]) || void 0 === bF ? void 0 : bF.meta;
+           const Gb = null === (fb = Yb.f[bb(Lb + Fb, Qb + wb, Hb + Xb)]) || void 0 === fb ? void 0 : fb.meta;
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4053` → after: `L4084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4084) · [Before (L4053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4053)

```diff
-         })), (0, KF.k)((0, sF.d)(bF, oF, rF))
+         })), (0, Yb.j)((0, Vb.f)(fb, mb, Ab))
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4055` → after: `L4086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4086) · [Before (L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4055)

```diff
-     }, ...uF.c.map((FF => new iF.d(FF))), new class {
+     }, ...Sb.b.map((bb => new rb.c(bb))), new class {
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4061` → after: `L4092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4092) · [Before (L4061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4061)

```diff
-         return SF.has(cF) || cF === YF.h
+         return ab.has(Lb) || Lb === Gb.i
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4065` → after: `L4096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4096) · [Before (L4065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4065)

```diff
-         return VF.has(cF) || tF.has(cF) || cF === BF || cF === YF.h || void 0 !== YF.b[cF]
+         return lb.has(Lb) || Nb.has(Lb) || Lb === kb || Lb === Gb.i || void 0 !== Gb.c[Lb]
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4071-L4072` → after: `L4102-L4103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4102-L4103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4102-L4103) · [Before (L4071-L4072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4071-L4072)

```diff
-         } = KF.g[AF].meta;
-         return iF === YF.h ? uF ? AF : function(FF, cF, IF, sF, AF) {
+         } = Yb.f[Hb].meta;
+         return rb === Gb.i ? Sb ? Hb : function(bb, Lb, Qb, Vb, Hb) {
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4074` → after: `L4105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4105) · [Before (L4074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4074)

```diff
-           for (let bF = 1; bF <= YF.P; bF++) {
+           for (let fb = 1; fb <= Gb.E; fb++) {
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4076` → after: `L4107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4107) · [Before (L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4076)

```diff
-             if (pF(GF) === YF.h && KF.g[GF].meta.rot === AF && zF(cF, IF, sF, oF, rF)) return (0, KF.k)((0, YF.kb)(AF, !fF(GF)))
+             if (xb(Fb) === Gb.i && Yb.f[Fb].meta.rot === Hb && Tb(Lb, Qb, Vb, mb, Ab)) return (0, Yb.j)((0, Gb.Y)(Hb, !zb(Fb)))
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4078-L4079` → after: `L4109-L4110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4109-L4110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4109-L4110) · [Before (L4078-L4079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4078-L4079)

```diff
-           return (0, KF.k)((0, YF.kb)(AF, !1))
-         }(FF, cF, IF, sF, bF) : (0, KF.k)((0, YF.W)(iF, bF, function(FF, cF, IF, sF, AF) {
+           return (0, Yb.j)((0, Gb.Y)(Hb, !1))
+         }(bb, Lb, Qb, Vb, fb) : (0, Yb.j)((0, Gb.M)(rb, fb, function(bb, Lb, Qb, Vb, Hb) {
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4082` → after: `L4113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4113) · [Before (L4082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4082)

```diff
-             const AF = null === (sF = KF.g[FF]) || void 0 === sF ? void 0 : sF.meta;
+             const Hb = null === (Vb = Yb.f[bb]) || void 0 === Vb ? void 0 : Vb.meta;
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4090-L4091` → after: `L4121-L4122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4121-L4122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4121-L4122) · [Before (L4090-L4091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4090-L4091)

```diff
-             const rF = KF.g[FF].name;
-             return (uF === BF ? (0, YF.gb)(rF, bF, oF) : uF === JF ? [(0, YF.Y)(rF, bF, oF)] : []).some((FF => {
+             const Ab = Yb.f[bb].name;
+             return (Sb === kb ? (0, Gb.X)(Ab, fb, mb) : Sb === ib ? [(0, Gb.N)(Ab, fb, mb)] : []).some((bb => {
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4095` → after: `L4126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4126) · [Before (L4095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4095)

```diff
-           }(FF(cF + AF, IF, sF + uF), AF, uF), oF = FF(cF - uF, IF, sF - iF), rF = pF(oF) === BF && KF.g[oF].meta.rot === AF, GF = 1 === YF.b[pF(FF(cF, IF - 1, sF))] || -1 === YF.b[pF(FF(cF, IF + 1, sF))];
+           }(bb(Lb + Hb, Qb, Vb + Sb), Hb, Sb), mb = bb(Lb - Sb, Qb, Vb - rb), Ab = xb(mb) === kb && Yb.f[mb].meta.rot === Hb, Fb = 1 === Gb.c[xb(bb(Lb, Qb - 1, Vb))] || -1 === Gb.c[xb(bb(Lb, Qb + 1, Vb))];
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4105` → after: `L4136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4136) · [Before (L4105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4105)

```diff
-         this.reshapeOffsets = DF, this.rootId = (0, KF.k)(eF.n)
+         this.reshapeOffsets = Jb, this.rootId = (0, Yb.j)(gb.k)
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4109` → after: `L4140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4140) · [Before (L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4109)

```diff
-         return (null === (cF = KF.g[FF]) || void 0 === cF ? void 0 : cF.meta.rootId) === this.rootId
+         return (null === (Lb = Yb.f[bb]) || void 0 === Lb ? void 0 : Lb.meta.rootId) === this.rootId
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4116` → after: `L4147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4147) · [Before (L4116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4116)

```diff
-         return uF ? (0, KF.k)(xF(bF.rot, this.reshapedHalf(FF, cF, IF, sF, bF))) : (0, KF.k)(xF(bF.rot, iF ? null : this.placedHalf(FF, cF, IF, sF, bF.rot)))
+         return Sb ? (0, Yb.j)(pb(fb.rot, this.reshapedHalf(bb, Lb, Qb, Vb, fb))) : (0, Yb.j)(pb(fb.rot, rb ? null : this.placedHalf(bb, Lb, Qb, Vb, fb.rot)))
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4134-L4135` → after: `L4165-L4166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4165-L4166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4165-L4166) · [Before (L4134-L4135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4134-L4135)

```diff
-           const [uF, iF] = (0, eF.j)(sF.rot, AF), bF = CF(FF, cF + uF, IF, KF + iF);
-           if (null !== bF && bF.rot === sF.rot && bF.half === eF.r[AF]) return AF
+           const [Sb, rb] = (0, gb.i)(Vb.rot, Hb), fb = Kb(bb, Lb + Sb, Qb, Yb + rb);
+           if (null !== fb && fb.rot === Vb.rot && fb.half === gb.n[Hb]) return Hb
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4139` → after: `L4170-L4190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4170-L4190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4170-L4190) · [Before (L4139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4139)

```diff
-     }, new qF.c];
+     }, new class {
+       constructor() {
+         this.reshapeOffsets = []
+       }
+       handles(bb) {
+         var Lb;
+         const Qb = null === (Lb = Yb.f[bb]) || void 0 === Lb ? void 0 : Lb.meta.rootId;
+         return void 0 !== Qb && !0 === Yb.f[Qb].connectedTexture
+       }
+       affects() {
+         return !1
+       }
+       shape(bb, Lb, Qb, Vb, Hb, Sb, rb) {
+         if (Sb) return Hb;
+         const {
+           rootId: fb,
+ ... (5 more added lines; see GitHub link above)
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4152` → after: `L4203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4203) · [Before (L4152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4152)

```diff
-         if (KF.handles(FF)) return null !== (cF = null === (IF = KF.placedBy) || void 0 === IF ? void 0 : IF.call(KF, FF)) && void 0 !== cF ? cF : null
+         if (Yb.handles(bb)) return null !== (Lb = null === (Qb = Yb.placedBy) || void 0 === Qb ? void 0 : Qb.call(Yb, bb)) && void 0 !== Lb ? Lb : null
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4157` → after: `L4208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4208) · [Before (L4157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4157)

```diff
-   41416: (FF, cF, IF) => {
+   41995: (bb, Lb, Qb) => {
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4159-L4161` → after: `L4210-L4212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4210-L4212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4210-L4212) · [Before (L4159-L4161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4159-L4161)

```diff
-       c: () => eF,
-       d: () => tF,
-       h: () => VF
+       e: () => gb,
+       h: () => Nb,
+       k: () => lb
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4163-L4170` → after: `L4214-L4221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4214-L4221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4214-L4221) · [Before (L4163-L4170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4163-L4170)

```diff
-     var KF = IF(11284),
-       sF = IF(11308),
-       AF = IF(11373),
-       uF = IF(41425),
-       iF = IF(11370);
-     const bF = (0, uF.G)("pipe"),
-       oF = (0, uF.G)("tank"),
-       rF = (0, uF.G)("port"),
+     var Yb = Qb(11506),
+       Vb = Qb(11521),
+       Hb = Qb(11571),
+       Sb = Qb(42004),
+       rb = Qb(11568);
+     const fb = (0, Sb.M)("pipe"),
+       mb = (0, Sb.M)("tank"),
+       Ab = (0, Sb.M)("port"),
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4174` → after: `L4225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4225) · [Before (L4174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4174)

```diff
-       const KF = new Set([AF.e, AF.c, GF, ...cF, ...IF, ...FF ? [uF.i] : []]);
+       const Yb = new Set([Hb.h, Hb.e, Fb, ...Lb, ...Qb, ...bb ? [Sb.l] : []]);
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4181-L4182` → after: `L4232-L4233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4232-L4233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4232-L4233) · [Before (L4181-L4182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4181-L4182)

```diff
-         water: kF(!0, ["Condenser"], ["Centrifuge", "Synthesizer", uF.b]),
-         cryo: kF(!1, [uF.b], [])
+         water: wb(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Sb.c]),
+         cryo: wb(!1, [Sb.c], [])
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4193` → after: `L4244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4244) · [Before (L4193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4193)

```diff
-       BF = sF.e.map((FF => zF[FF])),
+       kb = Vb.f.map((bb => Tb[bb])),
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4196` → after: `L4247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4247) · [Before (L4196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4196)

```diff
-         return uF.r.findIndex((FF => {
+         return Sb.x.findIndex((bb => {
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4204` → after: `L4255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4255) · [Before (L4204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4204)

```diff
-       const IF = KF.g[FF],
+       const Qb = Yb.f[bb],
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4208-L4210` → after: `L4259-L4261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4259-L4261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4259-L4261) · [Before (L4208-L4210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4208-L4210)

```diff
-       if ((0, AF.h)(sF)) return (0, uF.C)(IF.name) === cF ? bF : null;
-       if (sF === uF.i) return oF;
-       if (sF === GF) return IF.name.endsWith("|Water") ? rF : null;
+       if ((0, Hb.k)(Vb)) return (0, Sb.L)(Qb.name) === Lb ? fb : null;
+       if (Vb === Sb.l) return mb;
+       if (Vb === Fb) return Qb.name.endsWith("|Water") ? Ab : null;
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4212` → after: `L4263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4263) · [Before (L4212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4212)

```diff
-       return (0, uF.G)(kF.makers.has(sF) ? "maker" : "user", [-YF, 0, -zF])
+       return (0, Sb.M)(wb.makers.has(Vb) ? "maker" : "user", [-Gb, 0, -Tb])
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4225` → after: `L4276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4276) · [Before (L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4225)

```diff
-         return null !== VF && iF.has(null !== (GF = null === (kF = KF.g[BF]) || void 0 === kF ? void 0 : kF.meta.rootName) && void 0 !== GF ? GF : "") && !(0, uF.I)(bF, VF, JF[rF])
+         return null !== lb && rb.has(null !== (Fb = null === (wb = Yb.f[kb]) || void 0 === wb ? void 0 : wb.meta.rootName) && void 0 !== Fb ? Fb : "") && !(0, Sb.O)(fb, lb, ib[Ab])
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4230-L4231` → after: `L4281-L4282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4281-L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4281-L4282) · [Before (L4230-L4231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4230-L4231)

```diff
-       const cF = KF.g[FF];
-       return cF ? (0, uF.C)(cF.name) : null
+       const Lb = Yb.f[bb];
+       return Lb ? (0, Sb.L)(Lb.name) : null
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4240-L4241` → after: `L4291-L4292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4291-L4292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4291-L4292) · [Before (L4240-L4241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4240-L4241)

```diff
-             for (const IF of [!1, !0]) RF.set((0, AF.j)(FF, cF, IF), {
-               HQ: FF,
+             for (const Qb of [!1, !0]) sb.set((0, Hb.n)(bb, Lb, Qb), {
+               lX: bb,
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4249-L4250` → after: `L4300-L4301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4300-L4301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4300-L4301) · [Before (L4249-L4250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4249-L4250)

```diff
-       length: AF.f + 1
-     }, ((FF, cF) => [(0, AF.n)(cF), cF])));
+       length: Hb.i + 1
+     }, ((bb, Lb) => [(0, Hb.p)(Lb), Lb])));
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4257` → after: `L4308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4308) · [Before (L4257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4257)

```diff
-         const zF = null !== (oF = null === (rF = KF.g[FF(cF + kF, IF + QF, sF + YF)]) || void 0 === rF ? void 0 : rF.name) && void 0 !== oF ? oF : "",
+         const Tb = null !== (mb = null === (Ab = Yb.f[bb(Lb + wb, Qb + Xb, Vb + Gb)]) || void 0 === Ab ? void 0 : Ab.name) && void 0 !== mb ? mb : "",
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4259` → after: `L4310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4310) · [Before (L4259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4259)

```diff
-         return BF ? BF.HQ === AF && BF.full : (null !== (GF = function(FF) {
+         return kb ? kb.lX === Hb && kb.full : (null !== (Fb = function(bb) {
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4261-L4262` → after: `L4312-L4313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4312-L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4312-L4313) · [Before (L4261-L4262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4261-L4262)

```diff
-           return null !== (cF = fF.get(FF)) && void 0 !== cF ? cF : null
-         }(zF)) && void 0 !== GF ? GF : 0) > 0
+           return null !== (Lb = zb.get(bb)) && void 0 !== Lb ? Lb : null
+         }(Tb)) && void 0 !== Fb ? Fb : 0) > 0
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4274` → after: `L4325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4325) · [Before (L4274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4274)

```diff
-         return YF.has(null !== (cF = null === (IF = KF.g[FF]) || void 0 === IF ? void 0 : IF.meta.rootName) && void 0 !== cF ? cF : "")
+         return Gb.has(null !== (Lb = null === (Qb = Yb.f[bb]) || void 0 === Qb ? void 0 : Qb.meta.rootName) && void 0 !== Lb ? Lb : "")
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4278` → after: `L4329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4329) · [Before (L4278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4278)

```diff
-         return (null === (cF = KF.g[FF]) || void 0 === cF ? void 0 : cF.meta.rootName) === AF.c ? AF.e : null
+         return (null === (Lb = Yb.f[bb]) || void 0 === Lb ? void 0 : Lb.meta.rootName) === Hb.e ? Hb.h : null
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4282-L4283` → after: `L4333-L4334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4333-L4334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4333-L4334) · [Before (L4282-L4283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4282-L4283)

```diff
-         const QF = null !== (rF = null === (GF = KF.g[iF]) || void 0 === GF ? void 0 : GF.name) && void 0 !== rF ? rF : "",
-           YF = oF || QF !== AF.e ? null !== (kF = (0, uF.C)(QF)) && void 0 !== kF ? kF : "water" : function(FF, cF, IF, KF) {
+         const Xb = null !== (Ab = null === (Fb = Yb.f[rb]) || void 0 === Fb ? void 0 : Fb.name) && void 0 !== Ab ? Ab : "",
+           Gb = mb || Xb !== Hb.h ? null !== (wb = (0, Sb.L)(Xb)) && void 0 !== wb ? wb : "water" : function(bb, Lb, Qb, Yb) {
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4287` → after: `L4338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4338) · [Before (L4287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4287)

```diff
-               return null !== GF && "port" !== GF.kind && (0, uF.I)(bF, GF, JF[AF])
+               return null !== Fb && "port" !== Fb.kind && (0, Sb.O)(fb, Fb, ib[Hb])
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4296` → after: `L4347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4347) · [Before (L4296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4296)

```diff
-               QF && (0, uF.I)(bF, QF, JF[oF]) && (AF |= 1 << oF)
+               Xb && (0, Sb.O)(fb, Xb, ib[mb]) && (Hb |= 1 << mb)
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4303` → after: `L4354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4354) · [Before (L4303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4303)

```diff
-         return (0, KF.k)((0, AF.j)(YF, zF, VF))
+         return (0, Yb.j)((0, Hb.n)(Gb, Tb, lb))
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4307` → after: `L4358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4358) · [Before (L4307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4307)

```diff
-   39896: (FF, cF, IF) => {
+   40424: (bb, Lb, Qb) => {
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4309` → after: `L4360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4360) · [Before (L4309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4309)

```diff
-       return null === FF || null === cF ? FF === cF : FF[0] === cF[0] && FF[1] === cF[1] && FF[2] === cF[2]
+       return null === bb || null === Lb ? bb === Lb : bb[0] === Lb[0] && bb[1] === Lb[1] && bb[2] === Lb[2]
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4317` → after: `L4368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4368) · [Before (L4317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4317)

```diff
-       e: () => KF
+       g: () => Yb
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4320` → after: `L4371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4371) · [Before (L4320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4320)

```diff
-   41161: (FF, cF, IF) => {
+   41768: (bb, Lb, Qb) => {
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4322-L4323` → after: `L4373-L4374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4373-L4374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4373-L4374) · [Before (L4322-L4323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4322-L4323)

```diff
-       d: () => KF,
-       e: () => AF
+       c: () => Yb,
+       g: () => Hb
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4350` → after: `L4401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4401) · [Before (L4350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4350)

```diff
-   39930: (FF, cF, IF) => {
+   40465: (bb, Lb, Qb) => {
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4370` → after: `L4420-L4421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4420-L4421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4420-L4421) · [Before (L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4370)

```diff
-       f: () => sF
+       i: () => Hb,
+       l: () => Vb
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4373` → after: `L4424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4424) · [Before (L4373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4373)

```diff
-   39926: (FF, cF, IF) => {
+   40458: (bb, Lb, Qb) => {
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4375` → after: `L4426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4426) · [Before (L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4375)

```diff
-       b: () => oF
+       c: () => mb
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4377-L4378` → after: `L4428-L4429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4428-L4429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4428-L4429) · [Before (L4377-L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4377-L4378)

```diff
-     var KF = IF(39930),
-       sF = IF(11284);
+     var Yb = Qb(40465),
+       Vb = Qb(11506);
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4383` → after: `L4434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4434) · [Before (L4383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4383)

```diff
-     for (const rF of Object.keys(sF.n))(0, KF.c)(rF) ? AF.push(rF) : (0, KF.f)(rF) && uF.push(rF), (0, KF.e)(rF) && iF.push(rF), (rF.includes(" Bed Head") || rF.includes(" Strongbed Head")) && bF.push(rF);
+     for (const Ab of Object.keys(Vb.l))(0, Yb.e)(Ab) ? Hb.push(Ab) : (0, Yb.l)(Ab) && Sb.push(Ab), (0, Yb.i)(Ab) && rb.push(Ab), (Ab.includes(" Bed Head") || Ab.includes(" Strongbed Head")) && fb.push(Ab);
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js` (Changed code · before: `L4393` → after: `L4444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00R4444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-2e62ceb52e2151d37e661136af74bcd27608630f9a7740f0093946b7755ebf00) · [After (L4444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4444) · [Before (L4393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-plots-plotsClient.js#L4393)

```diff
-   41569: FF => {
+   42197: bb => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-pvpCiv-pvpCivClient.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-pvpCiv-pvpCivClient.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f444112d0767c3e18190fd2aa0e71217a31037766c6a8297f4169f39b1381c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-pvpCiv-pvpCivClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f444112d0767c3e18190fd2aa0e71217a31037766c6a8297f4169f39b1381cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b2f444112d0767c3e18190fd2aa0e71217a31037766c6a8297f4169f39b1381c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-pvpCiv-pvpCivClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-pvpCiv-pvpCivClient.js#L4)

```diff
-   42743: (FF, cF, IF) => {
+   43415: (bb, Lb, Qb) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (125 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L4)

```diff
-   39651: (FF, cF, IF) => {
+   40172: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L7-L12` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L8-L12) · [Before (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L7-L12)

```diff
-       i: () => SF,
-       m: () => QF,
-       p: () => tF,
-       q: () => kF,
-       s: () => VF,
-       t: () => JF
+       g: () => Xb,
+       k: () => Nb,
+       n: () => wb,
+       r: () => lb,
+       u: () => ib
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L14-L22` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L14-L22) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L14-L22)

```diff
-     var KF = IF(36439),
-       sF = IF(3793),
-       AF = IF(3798),
-       uF = IF(10705),
-       iF = IF(1710),
-       bF = IF(39656),
-       oF = IF(83),
-       rF = IF(103),
-       GF = IF(1490);
+     var Yb = Qb(36801),
+       Vb = Qb(3852),
+       Hb = Qb(3861),
+       Sb = Qb(10909),
+       rb = Qb(1804),
+       fb = Qb(39712),
+       mb = Qb(73),
+       Ab = Qb(90),
+       Fb = Qb(1569);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L26-L27) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L26-L27)

```diff
-       return (0, iF.g)(sF.f, (0, sF.J)()), (0, GF.jsx)(GF.Fragment, {
-         children: null === (FF = (0, sF.J)()) || void 0 === FF ? void 0 : FF.content
+       return (0, rb.h)(Vb.h, (0, Vb.x)()), (0, Fb.jsx)(Fb.Fragment, {
+         children: null === (bb = (0, Vb.x)()) || void 0 === bb ? void 0 : bb.content
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L36-L37)

```diff
-       (0, iF.g)(sF.f, (0, sF.J)());
-       const bF = null === (cF = (0, sF.J)()) || void 0 === cF ? void 0 : cF.menu;
+       (0, rb.h)(Vb.h, (0, Vb.x)());
+       const fb = null === (Lb = (0, Vb.x)()) || void 0 === Lb ? void 0 : Lb.menu;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L41)

```diff
-       }), [IF, bF]), (0, oF.useEffect)((() => IF ? (0, uF.g)(AF.x, AF.f) : void 0), [IF]), (0, GF.jsx)(KF.e, {
+       }), [Qb, fb]), (0, mb.useEffect)((() => Qb ? (0, Sb.g)(Hb.y, Hb.h) : void 0), [Qb]), (0, Fb.jsx)(Yb.d, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L51)

```diff
-       return cF || (cF = new bF.b, YF.set(FF, cF)), cF
+       return Lb || (Lb = new fb.d, Gb.set(bb, Lb)), Lb
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L61)

```diff
-         id: `clientGameHud-${cF}`,
+         id: `clientGameHud-${Lb}`,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L80)

```diff
-     const VF = new bF.b;
+     const lb = new fb.d;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L87)

```diff
-           "--top-hud-floor": `${FF}px`
+           "--top-hud-floor": `${bb}px`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L95)

```diff
-   39529: (FF, cF, IF) => {
+   39963: (bb, Lb, Qb) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L97-L99` → after: `L97-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L97-L98) · [Before (L97-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L97-L99)

```diff
-       b: () => CF,
-       e: () => eF,
-       h: () => DF,
+       c: () => Kb,
+       f: () => gb,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L101` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L100-L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L101)

```diff
-       k: () => MF
+       n: () => zb,
+       o: () => Pb
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L103-L104` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L103-L104) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L103-L104)

```diff
-     var KF = IF(83),
-       sF = IF(1294),
+     var Yb = Qb(73),
+       Vb = Qb(1385),
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L106-L121` → after: `L106-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L106-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L106-L121) · [Before (L106-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L106-L121)

```diff
-       uF = IF(4905),
-       iF = IF(440),
-       bF = IF(3761),
-       oF = IF(5247),
-       rF = IF(34),
-       GF = IF(2331),
-       kF = IF(49),
-       QF = IF(2361),
-       YF = IF(26),
-       zF = IF(2257),
-       BF = IF(1649),
-       JF = IF(10819),
-       SF = IF(2286),
-       VF = IF(1393),
-       tF = IF(39531),
-       RF = IF(1490);
+       Sb = Qb(4409),
+       rb = Qb(430),
+       fb = Qb(3813),
+       mb = Qb(5521),
+       Ab = Qb(30),
+       Fb = Qb(2454),
+       wb = Qb(40),
+       Xb = Qb(2476),
+       Gb = Qb(23),
+       Tb = Qb(2370),
+       kb = Qb(1744),
+       ib = Qb(11011),
+       ab = Qb(2407),
+       lb = Qb(1477),
+       Nb = Qb(39968),
+       sb = Qb(1569);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L129)

```diff
-       } = (0, YF.n)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), KF = (0, oF.e)();
+       } = (0, Gb.m)(["loadingOverlayVisible", "openInGameMenuName", "openEverythingMenuName"]), Yb = (0, mb.e)();
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L159)

```diff
-       } = (0, YF.n)(["isTouchScreen"]), cF = (0, BF.u)();
+       } = (0, Gb.m)(["isTouchScreen"]), Lb = (0, kb.v)();
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L161) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L161)

```diff
-       const IF = (0, bF.e)("showBasicMovementControls"),
+       const Qb = (0, fb.j)("showBasicMovementControls"),
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L170) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L170)

```diff
-         oF("movement" === sF && (0, BF.h)() ? "padActions" : "done")
+         mb("movement" === Vb && (0, kb.m)() ? "padActions" : "done")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L172) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L172)

```diff
-       const JF = kF.g.getItem(iF.Ub) > 2,
+       const ib = wb.j.getItem(rb.Ob) > 2,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L176)

```diff
-       (0, tF.f)(!JF && !zF && SF, pF), (0, tF.f)(!JF && !zF && VF);
+       (0, Nb.g)(!ib && !Tb && ab, xb), (0, Nb.g)(!ib && !Tb && lb);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L179)

```diff
-         eF && !zF && rF.k.YG("controlsTutorialShown", "movement")
+         gb && !Tb && Ab.i.YF("controlsTutorialShown", "movement")
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L204) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L204)

```diff
-       const FF = (0, BF.u)();
+       const bb = (0, kb.v)();
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L210` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L210) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L210)

```diff
-         }), FF && (0, RF.jsx)(zF.d, {
+         }), bb && (0, sb.jsx)(Tb.b, {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L215` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L215) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L215)

```diff
-             children: (0, RF.jsx)(zF.d, {
+             children: (0, sb.jsx)(Tb.b, {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L220) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L220)

```diff
-             children: [(0, RF.jsx)(zF.d, {
+             children: [(0, sb.jsx)(Tb.b, {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L222` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L222) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L222)

```diff
-             }), (0, RF.jsx)(zF.d, {
+             }), (0, sb.jsx)(Tb.b, {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L224` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L224) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L224)

```diff
-             }), (0, RF.jsx)(zF.d, {
+             }), (0, sb.jsx)(Tb.b, {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L238` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L238) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L238)

```diff
-       } = (0, VF.F)(), KF = (0, bF.e)("useInventory");
+       } = (0, lb.F)(), Yb = (0, fb.j)("useInventory");
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L269` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L269) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L269)

```diff
-         }), (0, RF.jsx)(zF.d, {
+         }), (0, sb.jsx)(Tb.b, {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L281)

```diff
-       } = (0, YF.n)(["isTouchScreen"]), sF = (0, BF.u)(), AF = (0, SF.e)("OpenShop"), [uF, iF] = (0, KF.useState)(!1), oF = `SeenShopControls|${(0,QF.d)("connectedGame",(FF=>FF.gameNameWithVariation))}`, zF = () => (!(0, BF.h)() || null !== (0, JF.d)("OpenShop")) && !kF.g.getItem … [truncated]
+       } = (0, Gb.m)(["isTouchScreen"]), Vb = (0, kb.v)(), Hb = (0, ab.c)("OpenShop"), [Sb, rb] = (0, Yb.useState)(!1), mb = `SeenShopControls|${(0,Xb.f)("connectedGame",(bb=>bb.gameNameWithVariation))}`, Tb = () => (!(0, kb.m)() || null !== (0, ib.e)("OpenShop")) && !wb.j.getItem … [truncated]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L286) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L286)

```diff
-         const cF = rF.k.subscribe("showShopTutorial", (() => {
+         const Lb = Ab.i.subscribe("showShopTutorial", (() => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L290)

```diff
-           clearTimeout(FF), rF.k.unsubscribe(cF)
+           clearTimeout(bb), Ab.i.unsubscribe(Lb)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L294) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L294)

```diff
-       return (0, bF.d)("currencyAmounts", (FF => {
+       return (0, fb.i)("currencyAmounts", (bb => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L322)

```diff
-   39637: (FF, cF, IF) => {
+   40160: (bb, Lb, Qb) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L324` → after: `L324-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L324-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L324-L326) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L324)

```diff
-       e: () => zF,
+       d: () => Tb,
+       f: () => Gb,
+       h: () => lb,
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L327-L330` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L329-L330) · [Before (L327-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L327-L330)

```diff
-       o: () => JF,
-       q: () => SF,
-       s: () => BF,
-       u: () => QF
+       n: () => kb,
+       q: () => Xb
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L332-L333` → after: `L332-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L332-L333) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L332-L333)

```diff
-     var KF = IF(83),
-       sF = IF(1294),
+     var Yb = Qb(73),
+       Vb = Qb(1385),
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L335-L341` → after: `L335-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L335-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L335-L341) · [Before (L335-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L335-L341)

```diff
-       uF = IF(39632),
-       iF = IF(34),
-       bF = IF(3740),
-       oF = IF(1731),
-       rF = IF(5187),
-       GF = IF(39645),
-       kF = IF(1490);
+       Sb = Qb(40156),
+       rb = Qb(30),
+       fb = Qb(3796),
+       mb = Qb(1840),
+       Ab = Qb(5472),
+       Fb = Qb(40169),
+       wb = Qb(1569);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L370-L371` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L370-L371) · [Before (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L370-L371)

```diff
-         return (0, KF.useEffect)((() => (iF.k.YG(rF.b), () => {
-           iF.k.YG(rF.b)
+         return (0, Yb.useEffect)((() => (rb.i.YF(Ab.e), () => {
+           rb.i.YF(Ab.e)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L374) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L374)

```diff
-           className: AF()("TouchKeyHit", `TouchSlot${IF}`, oF, {
+           className: Hb()("TouchKeyHit", `TouchSlot${Qb}`, mb, {
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L393` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L393) · [Before (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L393)

```diff
-         cF.current && (cF.current = !1, (0, bF.E)(FF, !1, {
+         Lb.current && (Lb.current = !1, (0, fb.t)(bb, !1, {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L402) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L402)

```diff
-         (0, oF.h)(IF.currentTarget, cF), FF(cF, IF.nativeEvent)
+         (0, mb.i)(Qb.currentTarget, Lb), bb(Lb, Qb.nativeEvent)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L416` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L416) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L416)

```diff
-           cF && IF.current && (0, bF.E)(FF, !1, KF), IF.current = cF, (0, bF.E)(FF, cF, KF)
+           Lb && Qb.current && (0, fb.t)(bb, !1, Yb), Qb.current = Lb, (0, fb.t)(bb, Lb, Yb)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L419` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L419) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L419)

```diff
-           IF.current && (sF.current && (0, oF.h)(sF.current, !1), AF(!1, {
+           Qb.current && (Vb.current && (0, mb.i)(Vb.current, !1), Hb(!1, {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L427` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L427) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L427)

```diff
-       const iF = (0, GF.b)(uF, {
+       const rb = (0, Fb.c)(Sb, {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L444) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L444)

```diff
-         }, `${FF.id}:${sF}`)
+         }, `${bb.id}:${Vb}`)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L448` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L448) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L448)

```diff
-   36439: (FF, cF, IF) => {
+   36801: (bb, Lb, Qb) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L450` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L450) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L450)

```diff
-       e: () => AF
+       d: () => Hb
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L452-L453` → after: `L452-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L452-L453) · [Before (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L452-L453)

```diff
-     var KF = IF(5867),
-       sF = IF(5869);
+     var Yb = Qb(6108),
+       Vb = Qb(6116);
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L464` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L464) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L464)

```diff
-       return (0, sF.e)(!0, IF, AF, bF), (0, KF.d)(iF, IF), IF || uF ? cF : null
+       return (0, Vb.c)(!0, Qb, Hb, fb), (0, Yb.b)(rb, Qb), Qb || Sb ? Lb : null
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L467` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L467) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L467)

```diff
-   39531: (FF, cF, IF) => {
+   39968: (bb, Lb, Qb) => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L469-L471` → after: `L469-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L469-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L469-L471) · [Before (L469-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L469-L471)

```diff
-       b: () => bF,
-       f: () => iF,
-       h: () => oF
+       e: () => fb,
+       g: () => rb,
+       k: () => mb
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L473` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L473) · [Before (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L473)

```diff
-     var KF = IF(83);
+     var Yb = Qb(73);
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L522` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L522) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L522)

```diff
-   39645: (FF, cF, IF) => {
+   40169: (bb, Lb, Qb) => {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L524` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L524) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L524)

```diff
-       b: () => uF
+       c: () => Sb
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L526` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L526) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L526)

```diff
-     var KF = IF(83);
+     var Yb = Qb(73);
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L582` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L582) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L582)

```diff
-   36654: (FF, cF, IF) => {
+   37009: (bb, Lb, Qb) => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L584` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L584) · [Before (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L584)

```diff
-       e: () => iF,
+       d: () => fb,
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L587-L588` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L589) · [Before (L587-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L587-L588)

```diff
-       n: () => rF,
-       r: () => zF
+       m: () => lb
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L590-L593` → after: `L591-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L591-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L591-L595) · [Before (L590-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L590-L593)

```diff
-     var KF = IF(83),
-       sF = IF(4905),
-       AF = IF(3874),
-       uF = IF(34);
+     var Yb = Qb(73),
+       Vb = Qb(4409),
+       Hb = Qb(3961),
+       Sb = Qb(30),
+       rb = Qb(5724);
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L596` → after: `L598-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L598-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L598-L599) · [Before (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L596)

```diff
-       oF = "TopRightElements";
+       Ab = "TopRightElements",
+       Fb = "TopRightAlerts";
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L602-L603` → after: `L605-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L605-L606) · [Before (L602-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L602-L603)

```diff
-         const cF = document.querySelector(`.${bF}`),
-           IF = document.querySelector(`.${oF}`),
+         const Lb = document.querySelector(`.${mb}`),
+           Qb = document.querySelector(`.${Ab}`),
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L619` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L622) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L619)

```diff
-     const GF = `.InGameUi .${bF}`,
+     const Xb = `.InGameUi .${mb}`,
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L624` → after: `L629-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L629-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L629-L630) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L624)

```diff
-         bottom: null
+         bottom: null,
+         belowToasts: null
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L629` → after: `L635-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L635-L636) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L629)

```diff
-         IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         Vb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L637` → after: `L644-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L644-L645) · [Before (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L637)

```diff
-         let sF = [];
+         let rb = [],
+           wb = null;
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L639-L640` → after: `L647-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L647-L648) · [Before (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L639-L640)

```diff
-         function rF(FF, cF) {
-           bF((IF => IF.top === FF && IF.bottom === cF ? IF : {
+         function ab(bb, Lb, Qb) {
+           mb((Yb => Yb.top === bb && Yb.bottom === Lb && Yb.belowToasts === Qb ? Yb : {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L642` → after: `L650-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L650-L651) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L642)

```diff
-             bottom: cF
+             bottom: Lb,
+             belowToasts: Qb
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L647` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L662) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L647)

```diff
-           var AF, uF, bF;
+           var Lb;
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L660-L664` → after: `L688-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L688-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L688-L690) · [Before (L660-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L660-L664)

```diff
-           if (0 === zF.length && !IF) return void rF(null, QF);
-           const BF = YF.find((FF => FF.matches(GF))),
-             JF = Math.max(null !== (AF = null === BF || void 0 === BF ? void 0 : BF.getBoundingClientRect().bottom) && void 0 !== AF ? AF : 0, ...zF.map((FF => FF.getBoundingClientRect().bottom))),
-             SF = null !== (uF = null === cF || void 0 === cF || null === (bF = cF.offsetParent) || void 0 === bF ? void 0 : bF.getBoundingClientRect().top) && void 0 !== uF ? uF : 0;
-           rF(Math.ceil(JF + iF / 2) - Math.round(SF), QF)
+           if (0 === ib.length && !Qb) return void ab(null, Sb, Ab);
+           const Nb = mb.find((bb => bb.matches(Xb)));
+           ab(lb(Math.max(null !== (Lb = null === Nb || void 0 === Nb ? void 0 : Nb.getBoundingClientRect().bottom) && void 0 !== Lb ? Lb : 0, ...ib.map((bb => bb.getBoundingClientRect().bottom)))), Sb, Ab)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L669` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L695) · [Before (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L669)

```diff
-         const BF = (0, uF.o)(AF.e, YF);
+         const xb = (0, Sb.j)(Hb.f, Nb);
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L673` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L699) · [Before (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L673)

```diff
-       }), [FF, cF, IF]), (0, KF.useLayoutEffect)((() => {
+       }), [bb, Lb, Qb, Vb]), (0, Yb.useLayoutEffect)((() => {
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L676` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L702) · [Before (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L676)

```diff
-       }), [sF.top]), sF
+       }), [rb.top, rb.belowToasts]), rb
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L679` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L705) · [Before (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L679)

```diff
-   39684: (FF, cF, IF) => {
+   40198: (bb, Lb, Qb) => {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L681-L683` → after: `L707-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L707-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L707-L709) · [Before (L681-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L681-L683)

```diff
-       d: () => uF,
-       e: () => sF,
-       f: () => AF
+       c: () => Sb,
+       g: () => Vb,
+       h: () => Hb
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L685` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L711) · [Before (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L685)

```diff
-     var KF = IF(83);
+     var Yb = Qb(73);
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L696` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L722) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L696)

```diff
-       return `${Math.floor(FF/60)}:${String(FF%60).padStart(2,"0")}`
+       return `${Math.floor(bb/60)}:${String(bb%60).padStart(2,"0")}`
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L705` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L731) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L705)

```diff
-           IF((cF => (null === cF || void 0 === cF ? void 0 : cF.endsAt) === FF && cF.value === KF ? cF : {
+           Qb((Lb => (null === Lb || void 0 === Lb ? void 0 : Lb.endsAt) === bb && Lb.value === Yb ? Lb : {
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L724` → after: `L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L750) · [Before (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L724)

```diff
-   10819: (FF, cF, IF) => {
+   11011: (bb, Lb, Qb) => {
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L726` → after: `L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L752) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L726)

```diff
-       d: () => iF,
+       e: () => rb,
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L730-L731` → after: `L756-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L756-L757) · [Before (L730-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L730-L731)

```diff
-       m: () => bF,
-       o: () => QF
+       l: () => fb,
+       n: () => Xb
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L733-L736` → after: `L759-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L759-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L759-L762) · [Before (L733-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L733-L736)

```diff
-     var KF = IF(34),
-       sF = IF(2293),
-       AF = IF(1661),
-       uF = IF(1649);
+     var Yb = Qb(30),
+       Vb = Qb(2412),
+       Hb = Qb(1763),
+       Sb = Qb(1744);
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L739` → after: `L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L765) · [Before (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L739)

```diff
-         return (0, uF.h)() && null !== (cF = null === (IF = (0, AF.g)()) || void 0 === IF ? void 0 : IF.getGlyphForNoaAction(FF)) && void 0 !== cF ? cF : null
+         return (0, Sb.m)() && null !== (Lb = null === (Qb = (0, Hb.d)()) || void 0 === Qb ? void 0 : Qb.getGlyphForNoaAction(bb)) && void 0 !== Lb ? Lb : null
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L744` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L770) · [Before (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L744)

```diff
-         return null !== (cF = null === (IF = (0, AF.g)()) || void 0 === IF ? void 0 : IF.getPadGlyphIconName(FF)) && void 0 !== cF ? cF : `${bF}xbox/${FF}`
+         return null !== (Lb = null === (Qb = (0, Hb.d)()) || void 0 === Qb ? void 0 : Qb.getPadGlyphIconName(bb)) && void 0 !== Lb ? Lb : `${fb}xbox/${bb}`
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L749` → after: `L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L775) · [Before (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L749)

```diff
-         return rF(FF) && null !== (cF = null === (IF = (0, AF.g)()) || void 0 === IF ? void 0 : IF.getPadGlyphIconUrl(FF)) && void 0 !== cF ? cF : null
+         return Ab(bb) && null !== (Lb = null === (Qb = (0, Hb.d)()) || void 0 === Qb ? void 0 : Qb.getPadGlyphIconUrl(bb)) && void 0 !== Lb ? Lb : null
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L751` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L777) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L751)

```diff
-       kF = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", uF.c, sF.e, sF.d],
+       wb = ["customBindingsChanged", "appManagerUpdated|isTouchScreen", Sb.d, Vb.f, Vb.c],
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L753` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L779) · [Before (L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L753)

```diff
-         const cF = kF.map((cF => KF.k.subscribe(cF, FF)));
+         const Lb = wb.map((Lb => Yb.i.subscribe(Lb, bb)));
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L755` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L781) · [Before (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L755)

```diff
-           for (const FF of cF) KF.k.unsubscribe(FF)
+           for (const bb of Lb) Yb.i.unsubscribe(bb)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L759` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L785) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L759)

```diff
-   10705: (FF, cF, IF) => {
+   10909: (bb, Lb, Qb) => {
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L761` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L787) · [Before (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L761)

```diff
-       e: () => AF,
+       c: () => Hb,
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L779` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L805) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L779)

```diff
-   41549: (FF, cF, IF) => {
+   42160: (bb, Lb, Qb) => {
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L781-L782` → after: `L807-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L807-L808) · [Before (L781-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L781-L782)

```diff
-       e: () => AF,
-       h: () => sF
+       d: () => Hb,
+       f: () => Vb
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L784-L785` → after: `L810-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L810-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L810-L811) · [Before (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L784-L785)

```diff
-     var KF = IF(450);
-     const sF = (0, KF.Qb)([0, 0, -1]),
+     var Yb = Qb(445);
+     const Vb = (0, Yb.Nb)([0, 0, -1]),
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L788` → after: `L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L814) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L788)

```diff
-         bearing: (0, KF.Qb)([0, 0, 1])
+         bearing: (0, Yb.Nb)([0, 0, 1])
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L791` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L817) · [Before (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L791)

```diff
-         bearing: (0, KF.Qb)([-1, 0, 0])
+         bearing: (0, Yb.Nb)([-1, 0, 0])
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L797` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L823) · [Before (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L797)

```diff
-         bearing: (0, KF.Qb)([1, 0, 0])
+         bearing: (0, Yb.Nb)([1, 0, 0])
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L800` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L826) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L800)

```diff
-   41546: (FF, cF, IF) => {
+   42156: (bb, Lb, Qb) => {
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L802-L803` → after: `L828-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L828-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L828-L829) · [Before (L802-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L802-L803)

```diff
-       b: () => sF,
-       e: () => AF
+       d: () => Vb,
+       g: () => Hb
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L805` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L831) · [Before (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L805)

```diff
-     var KF = IF(41549);
+     var Yb = Qb(42160);
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L812` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L838) · [Before (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L812)

```diff
-       const [uF, iF] = sF(FF, cF, AF), bF = KF.h - IF;
+       const [Sb, rb] = Vb(bb, Lb, Hb), fb = Yb.f - Qb;
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L815` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L841) · [Before (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L815)

```diff
-         transform: `rotate(${bF}rad) translate(-${uF}%, -${iF}%)`
+         transform: `rotate(${fb}rad) translate(-${Sb}%, -${rb}%)`
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L830` → after: `L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L856) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L830)

```diff
-         this.style = FF, this.capacity = cF, this.half = IF, this.particles = null, this.lastFrame = -1
+         this.style = bb, this.capacity = Lb, this.half = Qb, this.particles = null, this.lastFrame = -1, this.hidden = !1
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L834` → after: `L860-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L860-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L860-L861) · [Before (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L834)

```diff
-         return IF !== this.lastFrame && (this.lastFrame = IF, this.particles || (this.particles = FF.createParticles(function(FF, cF) {
+         return Qb !== this.lastFrame && (this.lastFrame = Qb, this.hidden || (this.particles || (this.particles = bb.createParticles(function(bb, Lb) {
+           var Qb;
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L838` → after: `L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L865) · [Before (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L838)

```diff
-           ] = FF.colours;
+           ] = bb.colours, [Fb, wb] = "number" === typeof bb.alpha ? [bb.alpha, bb.alpha] : bb.alpha;
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L840` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L867) · [Before (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L840)

```diff
-             texture: FF.soft ? sF : "square_particle",
+             texture: null !== (Qb = bb.texture) && void 0 !== Qb ? Qb : bb.soft ? Vb : "square_particle",
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L854-L855` → after: `L881-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L881-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L881-L882) · [Before (L854-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L854-L855)

```diff
-               minColor: [IF, AF, uF, FF.alpha],
-               maxColor: [iF, bF, oF, FF.alpha]
+               minColor: [Hb, Sb, rb, Fb],
+               maxColor: [fb, mb, Ab, wb]
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L866` → after: `L893-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L893-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L893-L896) · [Before (L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L866)

```diff
-         })), this.particles.moveTo(cF, this.half), this.particles.emit(AF), !0)
+         })), this.particles.moveTo(Lb, this.half), this.particles.emit(Hb)), !0)
+       }
+       hide() {
+         this.hidden = !0, this.dispose()
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L874` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L904) · [Before (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L874)

```diff
-   42619: (FF, cF, IF) => {
+   43295: (bb, Lb, Qb) => {
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L878` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L908) · [Before (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L878)

```diff
-     var KF = IF(120);
+     var Yb = Qb(111);
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L931` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L961) · [Before (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L931)

```diff
-   42626: (FF, cF, IF) => {
+   43303: (bb, Lb, Qb) => {
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L934` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L964) · [Before (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L934)

```diff
-       g: () => bF
+       f: () => fb
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L936` → after: `L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L966) · [Before (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L936)

```diff
-     var KF = IF(3339),
+     var Yb = Qb(3524),
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1024` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1054) · [Before (L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1024)

```diff
-   39656: (FF, cF, IF) => {
+   39712: (bb, Lb, Qb) => {
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1026` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1056) · [Before (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1026)

```diff
-       b: () => sF,
+       d: () => Vb,
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1029` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1059) · [Before (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1029)

```diff
-     var KF = IF(83);
+     var Yb = Qb(73);
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1062` → after: `L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1092) · [Before (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1062)

```diff
-   39632: (FF, cF, IF) => {
+   40156: (bb, Lb, Qb) => {
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1067` → after: `L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1097) · [Before (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1067)

```diff
-       i: () => oF
+       k: () => mb
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1069-L1074` → after: `L1099-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1099-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1099-L1104) · [Before (L1069-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1069-L1074)

```diff
-     var KF = IF(26),
-       sF = IF(3736),
-       AF = IF(3740),
-       uF = IF(3742),
-       iF = IF(3874),
-       bF = IF(34);
+     var Yb = Qb(23),
+       Vb = Qb(3789),
+       Hb = Qb(3796),
+       Sb = Qb(3798),
+       rb = Qb(3961),
+       fb = Qb(30);
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1077` → after: `L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1107) · [Before (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1077)

```diff
-       return (!(0, uF.e)() || 0 === FF && 0 === cF) && (0, AF.B)(sF.h.Joystick, 0, FF, cF, 0)
+       return (!(0, Sb.e)() || 0 === bb && 0 === Lb) && (0, Hb.s)(Vb.f.Joystick, 0, bb, Lb, 0)
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1104` → after: `L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1134) · [Before (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1104)

```diff
-       return document.documentElement.classList.contains(iF.k)
+       return document.documentElement.classList.contains(rb.h)
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1168` → after: `L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1198) · [Before (L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1168)

```diff
-         if (!cF) return void this.write(sF.h.TouchZone, FF, 0, 0, 0);
+         if (!Lb) return void this.write(Vb.f.TouchZone, bb, 0, 0, 0);
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1173` → after: `L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1203) · [Before (L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1173)

```diff
-         this.write(sF.h.TouchZone, FF, AF.x - this.canvasLeft, AF.y - this.canvasTop, zF(IF.width, IF.height));
+         this.write(Vb.f.TouchZone, bb, Hb.x - this.canvasLeft, Hb.y - this.canvasTop, Tb(Qb.width, Qb.height));
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1175` → after: `L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1205) · [Before (L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1175)

```diff
-         this.write(sF.h.TouchZone, 256 | FF, 0, 0, uF ? zF(uF.width, uF.height) : 0)
+         this.write(Vb.f.TouchZone, 256 | bb, 0, 0, Sb ? Tb(Sb.width, Sb.height) : 0)
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js` (Changed code · before: `L1187-L1188` → after: `L1217-L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5R1217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-5a3da554cbcd552c04f1ee9aacc1a2c22af6e322d6adc2dcecff04ab16d1e1f5) · [After (L1217-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1217-L1218) · [Before (L1187-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-secretSanta-secretSantaClient.js#L1187-L1188)

```diff
-     }(AF.B);
-     (0, bF.o)(iF.e, (() => {
+     }(Hb.s);
+     (0, fb.j)(rb.f, (() => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (308 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91)

#### 1. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L4)

```diff
-   39651: (FF, cF, IF) => {
+   40172: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L7-L12` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L8-L12) · [Before (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L7-L12)

```diff
-       i: () => SF,
-       m: () => QF,
-       p: () => tF,
-       q: () => kF,
-       s: () => VF,
-       t: () => JF
+       g: () => Xb,
+       k: () => Nb,
+       n: () => wb,
+       r: () => lb,
+       u: () => ib
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L14-L22` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L14-L22) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L14-L22)

```diff
-     var KF = IF(36439),
-       sF = IF(3793),
-       AF = IF(3798),
-       uF = IF(10705),
-       iF = IF(1710),
-       bF = IF(39656),
-       oF = IF(83),
-       rF = IF(103),
-       GF = IF(1490);
+     var Yb = Qb(36801),
+       Vb = Qb(3852),
+       Hb = Qb(3861),
+       Sb = Qb(10909),
+       rb = Qb(1804),
+       fb = Qb(39712),
+       mb = Qb(73),
+       Ab = Qb(90),
+       Fb = Qb(1569);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L26-L27` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L26-L27) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L26-L27)

```diff
-       return (0, iF.g)(sF.f, (0, sF.J)()), (0, GF.jsx)(GF.Fragment, {
-         children: null === (FF = (0, sF.J)()) || void 0 === FF ? void 0 : FF.content
+       return (0, rb.h)(Vb.h, (0, Vb.x)()), (0, Fb.jsx)(Fb.Fragment, {
+         children: null === (bb = (0, Vb.x)()) || void 0 === bb ? void 0 : bb.content
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L36-L37)

```diff
-       (0, iF.g)(sF.f, (0, sF.J)());
-       const bF = null === (cF = (0, sF.J)()) || void 0 === cF ? void 0 : cF.menu;
+       (0, rb.h)(Vb.h, (0, Vb.x)());
+       const fb = null === (Lb = (0, Vb.x)()) || void 0 === Lb ? void 0 : Lb.menu;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L41)

```diff
-       }), [IF, bF]), (0, oF.useEffect)((() => IF ? (0, uF.g)(AF.x, AF.f) : void 0), [IF]), (0, GF.jsx)(KF.e, {
+       }), [Qb, fb]), (0, mb.useEffect)((() => Qb ? (0, Sb.g)(Hb.y, Hb.h) : void 0), [Qb]), (0, Fb.jsx)(Yb.d, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L51)

```diff
-       return cF || (cF = new bF.b, YF.set(FF, cF)), cF
+       return Lb || (Lb = new fb.d, Gb.set(bb, Lb)), Lb
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L61)

```diff
-         id: `clientGameHud-${cF}`,
+         id: `clientGameHud-${Lb}`,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L80)

```diff
-     const VF = new bF.b;
+     const lb = new fb.d;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L87)

```diff
-           "--top-hud-floor": `${FF}px`
+           "--top-hud-floor": `${bb}px`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L95)

```diff
-   6604: (FF, cF, IF) => {
+   6921: (bb, Lb, Qb) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L97)

```diff
-       e: () => kF
+       d: () => wb
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L99` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L99) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L99)

```diff
-     var KF = IF(1294),
+     var Yb = Qb(1385),
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L101-L103` → after: `L101-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L101-L103) · [Before (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L101-L103)

```diff
-       AF = IF(1625),
-       uF = IF(1722),
-       iF = IF(5310),
+       Hb = Qb(1729),
+       Sb = Qb(1821),
+       rb = Qb(4551),
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L105-L107` → after: `L105-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L105-L107) · [Before (L105-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L105-L107)

```diff
-       oF = IF(4338),
-       rF = IF(5337),
-       GF = IF(1490);
+       mb = Qb(4515),
+       Ab = Qb(5607),
+       Fb = Qb(1569);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L114-L115` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L114-L115) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L114-L115)

```diff
-         KF = (0, oF.i)(cF, IF),
-         kF = (0, iF.f)(KF),
+         Yb = (0, mb.g)(Lb, Qb),
+         wb = (0, rb.c)(Yb),
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L119)

```diff
-         children: [kF.isLoading && !QF && (0, GF.jsx)(uF.b, {
+         children: [wb.isLoading && !Xb && (0, Fb.jsx)(Sb.c, {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L122` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L122) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L122)

```diff
-           className: sF()("SchematicImage", rF.j, {
+           className: Vb()("SchematicImage", Ab.e, {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L125)

```diff
-           style: (0, rF.f)(kF),
+           style: (0, Ab.d)(wb),
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L138) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L138)

```diff
-   36460: (FF, cF, IF) => {
+   36823: (bb, Lb, Qb) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L140` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L140) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L140)

```diff
-       d: () => oF
+       e: () => Fb
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L142-L146` → after: `L142-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L142-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L142-L148) · [Before (L142-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L142-L146)

```diff
-     var KF = IF(1745),
-       sF = IF(1740),
-       AF = IF(2460),
-       uF = IF(2249),
-       iF = IF(1490);
+     var Yb = Qb(1385),
+       Vb = Qb.n(Yb),
+       Hb = Qb(1852),
+       Sb = Qb(1845),
+       rb = Qb(2572),
+       fb = Qb(2367),
+       mb = Qb(1569);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L166` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L168-L169) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L166)

```diff
-         touchPressOn: QF
+         touchPressOn: Gb,
+         compact: Tb = !1
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L169` → after: `L172-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L172-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L172-L174) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L169)

```diff
-         className: "ShopHyperOffer",
+         className: Vb()("ShopHyperOffer", {
+           Compact: Tb
+         }),
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L172` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L177) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L172)

```diff
-         ...QF ? (0, sF.h)(GF, QF) : {
+         ...Gb ? (0, Sb.f)(wb, Gb) : {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L175` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L180) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L175)

```diff
-         children: [(0, iF.jsx)(AF.e, {
+         children: [(0, mb.jsx)(rb.c, {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L180` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L185) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L180)

```diff
-             text: null !== (cF = bF(oF)) && void 0 !== cF ? cF : ""
+             text: null !== (Lb = Ab(Yb)) && void 0 !== Lb ? Lb : ""
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L182` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L187) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L182)

```diff
-         }), (0, iF.jsx)("div", {
+         }), !Tb && void 0 !== Fb && (0, mb.jsx)("div", {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L185` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L190) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L185)

```diff
-             text: null !== (IF = bF(rF)) && void 0 !== IF ? IF : ""
+             text: null !== (Qb = Ab(Fb)) && void 0 !== Qb ? Qb : ""
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L191` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L196) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L191)

```diff
-   36439: (FF, cF, IF) => {
+   36801: (bb, Lb, Qb) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L193` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L198) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L193)

```diff
-       e: () => AF
+       d: () => Hb
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L195-L196` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L200-L201) · [Before (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L195-L196)

```diff
-     var KF = IF(5867),
-       sF = IF(5869);
+     var Yb = Qb(6108),
+       Vb = Qb(6116);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L207` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L212) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L207)

```diff
-       return (0, sF.e)(!0, IF, AF, bF), (0, KF.d)(iF, IF), IF || uF ? cF : null
+       return (0, Vb.c)(!0, Qb, Hb, fb), (0, Yb.b)(rb, Qb), Qb || Sb ? Lb : null
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L210` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L215) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L210)

```diff
-   6609: (FF, cF, IF) => {
+   6928: (bb, Lb, Qb) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L212` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L217) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L212)

```diff
-       c: () => iF
+       e: () => rb
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L214-L215` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L219-L220) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L214-L215)

```diff
-     var KF = IF(83),
-       sF = IF(1294),
+     var Yb = Qb(73),
+       Vb = Qb(1385),
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L217` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L222) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L217)

```diff
-       uF = IF(1490);
+       Sb = Qb(1569);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L243` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L248) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L243)

```diff
-   36654: (FF, cF, IF) => {
+   37009: (bb, Lb, Qb) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L245` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L250) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L245)

```diff
-       e: () => iF,
+       d: () => fb,
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L248-L249` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L255) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L248-L249)

```diff
-       n: () => rF,
-       r: () => zF
+       m: () => lb
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L251-L254` → after: `L257-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L257-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L257-L261) · [Before (L251-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L251-L254)

```diff
-     var KF = IF(83),
-       sF = IF(4905),
-       AF = IF(3874),
-       uF = IF(34);
+     var Yb = Qb(73),
+       Vb = Qb(4409),
+       Hb = Qb(3961),
+       Sb = Qb(30),
+       rb = Qb(5724);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L257` → after: `L264-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L264-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L264-L265) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L257)

```diff
-       oF = "TopRightElements";
+       Ab = "TopRightElements",
+       Fb = "TopRightAlerts";
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L263-L264` → after: `L271-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L271-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L271-L272) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L263-L264)

```diff
-         const cF = document.querySelector(`.${bF}`),
-           IF = document.querySelector(`.${oF}`),
+         const Lb = document.querySelector(`.${mb}`),
+           Qb = document.querySelector(`.${Ab}`),
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L280` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L288) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L280)

```diff
-     const GF = `.InGameUi .${bF}`,
+     const Xb = `.InGameUi .${mb}`,
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L285` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L295-L296) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L285)

```diff
-         bottom: null
+         bottom: null,
+         belowToasts: null
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L290` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L301-L302) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L290)

```diff
-         IF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         Vb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L298` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L310-L311) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L298)

```diff
-         let sF = [];
+         let rb = [],
+           wb = null;
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L300-L301` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L313-L314) · [Before (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L300-L301)

```diff
-         function rF(FF, cF) {
-           bF((IF => IF.top === FF && IF.bottom === cF ? IF : {
+         function ab(bb, Lb, Qb) {
+           mb((Yb => Yb.top === bb && Yb.bottom === Lb && Yb.belowToasts === Qb ? Yb : {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L303` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L316-L317) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L303)

```diff
-             bottom: cF
+             bottom: Lb,
+             belowToasts: Qb
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L308` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L328) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L308)

```diff
-           var AF, uF, bF;
+           var Lb;
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L321-L325` → after: `L354-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L354-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L354-L356) · [Before (L321-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L321-L325)

```diff
-           if (0 === zF.length && !IF) return void rF(null, QF);
-           const BF = YF.find((FF => FF.matches(GF))),
-             JF = Math.max(null !== (AF = null === BF || void 0 === BF ? void 0 : BF.getBoundingClientRect().bottom) && void 0 !== AF ? AF : 0, ...zF.map((FF => FF.getBoundingClientRect().bottom))),
-             SF = null !== (uF = null === cF || void 0 === cF || null === (bF = cF.offsetParent) || void 0 === bF ? void 0 : bF.getBoundingClientRect().top) && void 0 !== uF ? uF : 0;
-           rF(Math.ceil(JF + iF / 2) - Math.round(SF), QF)
+           if (0 === ib.length && !Qb) return void ab(null, Sb, Ab);
+           const Nb = mb.find((bb => bb.matches(Xb)));
+           ab(lb(Math.max(null !== (Lb = null === Nb || void 0 === Nb ? void 0 : Nb.getBoundingClientRect().bottom) && void 0 !== Lb ? Lb : 0, ...ib.map((bb => bb.getBoundingClientRect().bottom)))), Sb, Ab)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L330` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L361) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L330)

```diff
-         const BF = (0, uF.o)(AF.e, YF);
+         const xb = (0, Sb.j)(Hb.f, Nb);
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L334` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L365) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L334)

```diff
-       }), [FF, cF, IF]), (0, KF.useLayoutEffect)((() => {
+       }), [bb, Lb, Qb, Vb]), (0, Yb.useLayoutEffect)((() => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L337` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L368) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L337)

```diff
-       }), [sF.top]), sF
+       }), [rb.top, rb.belowToasts]), rb
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L340` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L371) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L340)

```diff
-   39684: (FF, cF, IF) => {
+   40198: (bb, Lb, Qb) => {
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L342-L344` → after: `L373-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L373-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L373-L375) · [Before (L342-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L342-L344)

```diff
-       d: () => uF,
-       e: () => sF,
-       f: () => AF
+       c: () => Sb,
+       g: () => Vb,
+       h: () => Hb
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L346` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L377) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L346)

```diff
-     var KF = IF(83);
+     var Yb = Qb(73);
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L357` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L388) · [Before (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L357)

```diff
-       return `${Math.floor(FF/60)}:${String(FF%60).padStart(2,"0")}`
+       return `${Math.floor(bb/60)}:${String(bb%60).padStart(2,"0")}`
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L366` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L397) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L366)

```diff
-           IF((cF => (null === cF || void 0 === cF ? void 0 : cF.endsAt) === FF && cF.value === KF ? cF : {
+           Qb((Lb => (null === Lb || void 0 === Lb ? void 0 : Lb.endsAt) === bb && Lb.value === Yb ? Lb : {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L385` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L416) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L385)

```diff
-   10705: (FF, cF, IF) => {
+   10909: (bb, Lb, Qb) => {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L387` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L418) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L387)

```diff
-       e: () => AF,
+       c: () => Hb,
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L405` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L436) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L405)

```diff
-   42324: (FF, cF, IF) => {
+   42986: (bb, Lb, Qb) => {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L407` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L438) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L407)

```diff
-       b: () => sF
+       c: () => Vb
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L413` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L444) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L413)

```diff
-       return 0 !== cF && Math.abs(IF - cF) < KF ? cF : IF
+       return 0 !== Lb && Math.abs(Qb - Lb) < Yb ? Lb : Qb
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L416` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L447) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L416)

```diff
-   39550: (FF, cF, IF) => {
+   39984: (bb, Lb, Qb) => {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L420` → after: `L450-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L450-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L450-L452) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L420)

```diff
-       g: () => kF,
+       f: () => Hb,
+       h: () => wb,
+       i: () => rb,
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L422-L424` → after: `L454-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L454-L455) · [Before (L422-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L422-L424)

```diff
-       n: () => bF,
-       r: () => QF,
-       s: () => oF
+       o: () => Xb,
+       p: () => mb
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L426-L427` → after: `L457-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L457-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L457-L458) · [Before (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L426-L427)

```diff
-     var KF = IF(34),
-       sF = IF(1582);
+     var Yb = Qb(30),
+       Vb = Qb(1676);
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L436` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L467) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L436)

```diff
-       KF.k.YG(AF)
+       Yb.i.YF(Hb)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L452-L453` → after: `L483-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L483-L484) · [Before (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L452-L453)

```diff
-       return GF = FF, KF.k.YG(rF), () => {
-         GF === FF && (GF = null, KF.k.YG(rF))
+       return Fb = bb, Yb.i.YF(Ab), () => {
+         Fb === bb && (Fb = null, Yb.i.YF(Ab))
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L457` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L488) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L457)

```diff
-   42321: (FF, cF, IF) => {
+   42980: (bb, Lb, Qb) => {
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L459-L460` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L490-L491) · [Before (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L459-L460)

```diff
-       c: () => AF,
-       f: () => uF
+       e: () => Hb,
+       h: () => Sb
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L462-L463` → after: `L493-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L493-L494) · [Before (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L462-L463)

```diff
-     var KF = IF(34),
-       sF = IF(1657);
+     var Yb = Qb(30),
+       Vb = Qb(1750);
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L472` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L503) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L472)

```diff
-         this.slices[FF] = cF, KF.k.YG(this.sliceEvent(FF), cF, !0)
+         this.slices[bb] = Lb, Yb.i.YF(this.sliceEvent(bb), Lb, !0)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L487` → after: `L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L518) · [Before (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L487)

```diff
-   42756: (FF, cF, IF) => {
+   43428: (bb, Lb, Qb) => {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L491` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L522) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L491)

```diff
-     var KF = IF(83);
+     var Yb = Qb(73);
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L497-L501` → after: `L528-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L528-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L528-L532) · [Before (L497-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L497-L501)

```diff
-     var uF = IF(3793),
-       iF = IF(42561),
-       bF = IF(42553),
-       oF = IF(42293),
-       rF = IF(1294),
+     var Sb = Qb(3852),
+       rb = Qb(43247),
+       fb = Qb(43241),
+       mb = Qb(42953),
+       Ab = Qb(1385),
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L503-L508` → after: `L534-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L534-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L534-L539) · [Before (L503-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L503-L508)

```diff
-       kF = IF(1625),
-       QF = IF(39684),
-       YF = IF(1393),
-       zF = IF(42307),
-       BF = IF(42313),
-       JF = IF(450);
+       wb = Qb(1729),
+       Xb = Qb(40198),
+       Gb = Qb(1477),
+       Tb = Qb(42968),
+       kb = Qb(42974),
+       ib = Qb(445);
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L513` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L544) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L513)

```diff
-       return "tdm" === cF && fF(FF) ? AF[FF] : null !== (IF = (0, JF.Ab)(FF)) && void 0 !== IF ? IF : "#ffffff"
+       return "tdm" === Lb && zb(bb) ? Hb[bb] : null !== (Qb = (0, ib.vb)(bb)) && void 0 !== Qb ? Qb : "#ffffff"
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L522-L523` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L553-L554) · [Before (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L522-L523)

```diff
-         Red: `${SF}teamRed`,
-         Blue: `${SF}teamBlue`
+         Red: `${ab}teamRed`,
+         Blue: `${ab}teamBlue`
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L526-L528` → after: `L557-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L557-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L557-L559) · [Before (L526-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L526-L528)

```diff
-         diamonds: `${SF}mutation_diamonds`,
-         explosives: `${SF}mutation_explosives`,
-         gungame: `${SF}mutation_gungame`
+         diamonds: `${ab}mutation_diamonds`,
+         explosives: `${ab}mutation_explosives`,
+         gungame: `${ab}mutation_gungame`
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L544-L545` → after: `L575-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L575-L576) · [Before (L544-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L544-L545)

```diff
-     var DF = IF(42321),
-       LF = IF(1490);
+     var Jb = Qb(42980),
+       eb = Qb(1569);
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L548-L550` → after: `L579-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L579-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L579-L581) · [Before (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L548-L550)

```diff
-         streak: `${SF}scoreIs_streak`,
-         diamonds: `${SF}scoreIs_diamonds`,
-         kills: `${SF}scoreIs_kills`
+         streak: `${ab}scoreIs_streak`,
+         diamonds: `${ab}scoreIs_diamonds`,
+         kills: `${ab}scoreIs_kills`
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L561-L562` → after: `L592-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L592-L593) · [Before (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L561-L562)

```diff
-       } = (0, YF.F)(), AF = (0, DF.f)(IF, "leaderboard"), uF = (0, DF.f)(IF, "hud"), [, iF = "lobby", , bF = "normal", , , oF = "", , , rF = null] = null !== (cF = uF.wire) && void 0 !== cF ? cF : [], JF = (0, QF.f)("match" === iF ? uF.endsAt : 0), VF = (0, BF.m)(), tF = "tdm" == … [truncated]
-       return (0, LF.jsxs)(zF.g, {
+       } = (0, Gb.F)(), Hb = (0, Jb.h)(Qb, "leaderboard"), Sb = (0, Jb.h)(Qb, "hud"), [, rb = "lobby", , fb = "normal", , , mb = "", , , Ab = null] = null !== (Lb = Sb.wire) && void 0 !== Lb ? Lb : [], ib = (0, Xb.h)("match" === rb ? Sb.endsAt : 0), lb = (0, kb.l)(), Nb = "tdm" == … [truncated]
+       return (0, eb.jsxs)(Tb.f, {
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L564` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L595) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L564)

```diff
-         title: sF(tF ? `${SF}teamDeathmatch` : `${SF}freeForAll`),
+         title: Vb(Nb ? `${ab}teamDeathmatch` : `${ab}freeForAll`),
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L574` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L605) · [Before (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L574)

```diff
-             }), " ", (0, QF.d)(JF)]
+             }), " ", (0, Xb.c)(ib)]
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L581` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L612) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L581)

```diff
-             children: sF(`${SF}kdLegend`)
+             children: Vb(`${ab}kdLegend`)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L594` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L625) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L594)

```diff
-           title: sF(`${SF}players`),
+           title: Vb(`${ab}players`),
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L611` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L642) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L611)

```diff
-       } = (0, YF.F)(), uF = (0, BF.p)(), iF = [{
+       } = (0, Gb.F)(), Sb = (0, kb.q)(), rb = [{
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L618` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L649) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L618)

```diff
-               children: [" \xb7 ", AF(`${SF}you`)]
+               children: [" \xb7 ", Hb(`${ab}you`)]
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L627-L628` → after: `L658-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L658-L659) · [Before (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L627-L628)

```diff
-           title: AF(`${SF}kills`),
-           children: AF(`${SF}killsShort`)
+           title: Hb(`${ab}kills`),
+           children: Hb(`${ab}killsShort`)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L633-L634` → after: `L664-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L664-L665) · [Before (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L633-L634)

```diff
-           title: AF(`${SF}deaths`),
-           children: AF(`${SF}deathsShort`)
+           title: Hb(`${ab}deaths`),
+           children: Hb(`${ab}deathsShort`)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L638` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L669) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L638)

```diff
-         header: AF(`${SF}score`)
+         header: Hb(`${ab}score`)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L640` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L671) · [Before (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L640)

```diff
-       return (0, LF.jsx)(zF.d, {
+       return (0, eb.jsx)(Tb.c, {
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L647` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L678) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L647)

```diff
-           return (0, LF.jsx)(zF.c, {
+           return (0, eb.jsx)(Tb.b, {
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L654` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L685) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L654)

```diff
-               className: GF()("ShootingBoardPlace", `Place${QF}`),
+               className: Fb()("ShootingBoardPlace", `Place${Xb}`),
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L662` → after: `L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L693) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L662)

```diff
-     var PF = IF(42324);
+     var jb = Qb(42986);
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L665` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L696) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L665)

```diff
-       return `shooting:${FF}`
+       return `shooting:${bb}`
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L667` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L698) · [Before (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L667)

```diff
-     class dF extends DF.c {
+     class Eb extends Jb.e {
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L694` → after: `L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L725) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L694)

```diff
-           case sF: {
+           case Vb: {
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L698` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L729) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L698)

```diff
-               startsAt: "lobby" === FF[0] ? (0, PF.b)(FF[2], this.get("lobby").startsAt) : 0
+               startsAt: "lobby" === bb[0] ? (0, jb.c)(bb[2], this.get("lobby").startsAt) : 0
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L724-L725` → after: `L755-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L755-L756) · [Before (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L724-L725)

```diff
-           endsAt: (0, PF.b)(FF[4], KF ? IF.endsAt : 0),
-           spawnProtectionEndsAt: 0 === FF[13] ? 0 : (0, PF.b)(FF[13], IF.spawnProtectionEndsAt)
+           endsAt: (0, jb.c)(bb[4], Yb ? Qb.endsAt : 0),
+           spawnProtectionEndsAt: 0 === bb[13] ? 0 : (0, jb.c)(bb[13], Qb.spawnProtectionEndsAt)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L741-L743` → after: `L772-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L772-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L772-L774) · [Before (L741-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L741-L743)

```diff
-     var XF = IF(42328),
-       yF = IF(42330),
-       lF = IF(42334);
+     var Ob = Qb(42993),
+       Bb = Qb(42997),
+       hb = Qb(43002);
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L754` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L785) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L754)

```diff
-       } = (0, YF.F)(), uF = (0, DF.f)(IF, "lobby");
+       } = (0, Gb.F)(), Sb = (0, Jb.h)(Qb, "lobby");
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L757` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L788) · [Before (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L757)

```diff
-       return (0, LF.jsx)(XF.c, {
+       return (0, eb.jsx)(Ob.e, {
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L763` → after: `L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L794) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L763)

```diff
-         cards: iF[9].length > 0 && (0, LF.jsx)(lF.b, {
+         cards: rb[9].length > 0 && (0, eb.jsx)(hb.d, {
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L765` → after: `L796-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L796-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L796-L797) · [Before (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L765)

```diff
-           myVoteWeight: null !== (cF = iF[10]) && void 0 !== cF ? cF : 1,
+           myVoteWeight: null !== (Lb = rb[10]) && void 0 !== Lb ? Lb : 1,
+           mapAdd: rb[11],
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L781` → after: `L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L813) · [Before (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L781)

```diff
-       return (0, LF.jsxs)(yF.j, {
+       return (0, eb.jsxs)(Bb.i, {
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L785` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L817) · [Before (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L785)

```diff
-           children: [(0, LF.jsx)(yF.c, {
+           children: [(0, eb.jsx)(Bb.b, {
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L791` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L823) · [Before (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L791)

```diff
-           }), (0, LF.jsx)(yF.n, {
+           }), (0, eb.jsx)(Bb.l, {
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L793` → after: `L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L825) · [Before (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L793)

```diff
-           }), (0, LF.jsx)(yF.c, {
+           }), (0, eb.jsx)(Bb.b, {
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L800` → after: `L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L832) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L800)

```diff
-         }), "ffa" === KF && (0, LF.jsx)(yF.g, {
+         }), "ffa" === Yb && (0, eb.jsx)(Bb.f, {
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L806-L811` → after: `L838-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L838-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L838-L843) · [Before (L806-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L806-L811)

```diff
-     var UF = IF(26),
-       hF = IF(1710),
-       mF = IF(39550),
-       nF = IF(36654),
-       ZF = IF(2441),
-       jF = IF(42339);
+     var qb = Qb(23),
+       ub = Qb(1804),
+       cb = Qb(39984),
+       yb = Qb(37009),
+       Wb = Qb(2556),
+       Db = Qb(43010);
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L822` → after: `L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L854) · [Before (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L822)

```diff
-       } = (0, UF.n)(["isTouchScreen"]), [iF, bF] = (0, KF.useState)(null), [oF, rF] = (0, KF.useState)(null), {
+       } = (0, qb.m)(["isTouchScreen"]), [rb, fb] = (0, Yb.useState)(null), [mb, Ab] = (0, Yb.useState)(null), {
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L824-L825` → after: `L856-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L856-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L856-L857) · [Before (L824-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L824-L825)

```diff
-       } = (0, nF.r)(oF, iF, uF);
-       (0, jF.c)(iF, GF);
+       } = (0, yb.m)(mb, rb, Sb);
+       (0, Db.b)(rb, Fb);
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L843` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L875) · [Before (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L843)

```diff
-             target: "diamonds" === QF ? zF : 0,
+             target: "diamonds" === Xb ? Tb : 0,
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L911` → after: `L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L943) · [Before (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L911)

```diff
-       const KF = (0, QF.f)(cF);
+       const Yb = (0, Xb.h)(Lb);
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L918` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L950) · [Before (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L918)

```diff
-           children: (0, QF.d)(KF)
+           children: (0, Xb.c)(Yb)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L940` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L972) · [Before (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L940)

```diff
-         className: GF()("CubeWarfareSide", KF, `Team-${IF.team}`, {
+         className: Fb()("CubeWarfareSide", Yb, `Team-${Qb.team}`, {
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L986` → after: `L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1018) · [Before (L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L986)

```diff
-       } = (0, YF.F)(), KF = (0, BF.p)(), sF = null !== (cF = FF.second) && void 0 !== cF ? cF : FF.spectating || FF.playerCount > 1 ? FF.leader : null;
+       } = (0, Gb.F)(), Yb = (0, kb.q)(), Vb = null !== (Lb = bb.second) && void 0 !== Lb ? Lb : bb.spectating || bb.playerCount > 1 ? bb.leader : null;
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L991` → after: `L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1023) · [Before (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L991)

```diff
-             "--team": (0, JF.Ab)(FF.myTeam)
+             "--team": (0, ib.vb)(bb.myTeam)
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1050` → after: `L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1082) · [Before (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1050)

```diff
-             transform: `scaleX(${Math.min(1,cF/IF)})`
+             transform: `scaleX(${Math.min(1,Lb/Qb)})`
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1055` → after: `L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1087) · [Before (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1055)

```diff
-     var vF = IF(39651);
+     var db = Qb(40172);
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1062` → after: `L1094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1094) · [Before (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1062)

```diff
-       } = (0, UF.n)(["isTouchScreen"]);
+       } = (0, qb.m)(["isTouchScreen"]);
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1069` → after: `L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1101) · [Before (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1069)

```diff
-       }) : (0, LF.jsx)(vF.i, {
+       }) : (0, eb.jsx)(db.e, {
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1111` → after: `L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1143) · [Before (L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1111)

```diff
-                   transform: `scaleY(${BF})`
+                   transform: `scaleY(${kb})`
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1137` → after: `L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1169) · [Before (L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1137)

```diff
-     var Ic = IF(42351);
+     var QL = Qb(43028);
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1144-L1145` → after: `L1176-L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1176-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1176-L1177) · [Before (L1144-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1144-L1145)

```diff
-       const IF = bc((0, DF.f)(cF, "kill"), 2500),
-         KF = (0, BF.p)();
+       const Qb = fL((0, Jb.h)(Lb, "kill"), 2500),
+         Yb = (0, kb.q)();
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1158` → after: `L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1190) · [Before (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1158)

```diff
-       const IF = bc((0, DF.f)(cF, "tier"), 3500);
+       const Qb = fL((0, Jb.h)(Lb, "tier"), 3500);
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js` (Changed code · before: `L1194` → after: `L1226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91R1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-81008ae334e2f2dfbf34ca3ca3c84ba9f8969d1f7fd21f18a34608f4c9a3fa91) · [After (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1226) · [Before (L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/clientGame-shooting-shootingClient.js#L1194)

```diff
-             children: [`+${sF}`, (0, LF.jsx)(kF.b, {
+             children: [`+${Vb}`, (0, eb.jsx)(wb.b, {
```
