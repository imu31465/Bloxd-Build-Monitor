# Changed — Bundle Modifications Report (Part 067 / 076)

- **Updated at**: `2026-12-01T00:53 JST`
- **Part**: `67 / 76` (**355** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 066](part-066.md) · [Part 068 →](part-068.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (1yqdn.8419f1e1 → u1vbvt.471173eb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (1023 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074)

#### 256. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3143` → after: `L3009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3009) · [Before (L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3143)

```diff
-                 WW || (VW.delete(EW), iW(HO.hb.TouchCancel, EW, 0, 0, OW))
+                 CC || (tC.delete(aC), DC(Bl.ub.TouchCancel, aC, 0, 0, lC))
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3149-L3150` → after: `L3015-L3016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3015-L3016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3015-L3016) · [Before (L3149-L3150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3149-L3150)

```diff
-             if (WW === HO.hb.TouchStart && gW(OW) && vW.add(OW.identifier), vW.has(OW.identifier)) {
-               WW !== HO.hb.TouchEnd && WW !== HO.hb.TouchCancel || vW.delete(OW.identifier);
+             if (CC === Bl.ub.TouchStart && eC(lC) && IC.add(lC.identifier), IC.has(lC.identifier)) {
+               CC !== Bl.ub.TouchEnd && CC !== Bl.ub.TouchCancel || IC.delete(lC.identifier);
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3155` → after: `L3021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3021) · [Before (L3155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3155)

```diff
-             WW === HO.hb.TouchStart ? LW && VW.add(NW) : WW !== HO.hb.TouchMove && VW.delete(NW)
+             CC === Bl.ub.TouchStart ? KC && tC.add(PC) : CC !== Bl.ub.TouchMove && tC.delete(PC)
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3158` → after: `L3024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3024) · [Before (L3158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3158)

```diff
-         fW = pW(HO.hb.TouchStart);
+         JC = FC(Bl.ub.TouchStart);
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3160` → after: `L3026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3026) · [Before (L3160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3160)

```diff
-         WW.preventDefault(), (0, gm.d)() || (OW.touchStarting(), fW(WW))
+         CC.preventDefault(), (0, Jo.c)() || (lC.touchStarting(), JC(CC))
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3163` → after: `L3029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3029) · [Before (L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3163)

```diff
-       }), EW(WW, "touchmove", pW(HO.hb.TouchMove), NW), EW(WW, "touchend", pW(HO.hb.TouchEnd), NW), EW(WW, "touchcancel", pW(HO.hb.TouchCancel), NW);
+       }), aC(CC, "touchmove", FC(Bl.ub.TouchMove), PC), aC(CC, "touchend", FC(Bl.ub.TouchEnd), PC), aC(CC, "touchcancel", FC(Bl.ub.TouchCancel), PC);
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3166` → after: `L3032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3032) · [Before (L3166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3166)

```diff
-           PW(WW, CW(iW.pointerId), iW.clientX - jW, iW.clientY - UW, (0, hm.q)(pm(iW), iW.timeStamp))
+           AC(CC, OC(DC.pointerId), DC.clientX - yC, DC.clientY - iC, (0, Uo.l)(oa(DC), DC.timeStamp))
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3169` → after: `L3035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3035) · [Before (L3169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3169)

```diff
-         sW = iW.pointerType, "mouse" === iW.pointerType && iW.target !== WW && OW.viewShown() && (0, wO.S)()
+         RC = DC.pointerType, "mouse" === DC.pointerType && DC.target !== CC && lC.viewShown() && (0, Kl.P)()
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3171` → after: `L3037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3037) · [Before (L3171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3171)

```diff
-         "pen" === WW.pointerType && 0 === WW.button && (0, wO.q)() && (0, um.z)() && (WW.preventDefault(), (0, gm.d)() || (eW.set(WW.pointerId, {
+         "pen" === CC.pointerType && 0 === CC.button && (0, Kl.o)() && (0, Io.z)() && (CC.preventDefault(), (0, Jo.c)() || (MC.set(CC.pointerId, {
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3175` → after: `L3041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3041) · [Before (L3175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3175)

```diff
-         }), OW.touchStarting(), XW(HO.hb.TouchStart, WW)))
+         }), lC.touchStarting(), VC(Bl.ub.TouchStart, CC)))
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3179` → after: `L3045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3045) · [Before (L3179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3179)

```diff
-         sW = WW.pointerType, eW.has(WW.pointerId) && XW(HO.hb.TouchMove, WW), "mouse" !== WW.pointerType && MW() && KW(WW, 0, 0)
+         RC = CC.pointerType, MC.has(CC.pointerId) && VC(Bl.ub.TouchMove, CC), "mouse" !== CC.pointerType && EC() && xC(CC, 0, 0)
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3184` → after: `L3050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3050) · [Before (L3184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3184)

```diff
-       EW(window, "pointerup", BW(HO.hb.TouchEnd), NW), EW(window, "pointercancel", BW(HO.hb.TouchCancel), NW);
+       aC(window, "pointerup", HC(Bl.ub.TouchEnd), PC), aC(window, "pointercancel", HC(Bl.ub.TouchCancel), PC);
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3193` → after: `L3059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3059) · [Before (L3193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3193)

```diff
-           null !== WW && (RW = !0, iW(HO.hb.Resize, 0, WW.cssWidth, WW.cssHeight, (0, hm.i)(WW.renderScale))), kW(), OW.resized(), 0 === qW && (qW = requestAnimationFrame(GW))
+           null !== CC && (mC = !0, DC(Bl.ub.Resize, 0, CC.cssWidth, CC.cssHeight, (0, Uo.g)(CC.renderScale))), XC(), lC.resized(), 0 === WC && (WC = requestAnimationFrame(fC))
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3198` → after: `L3064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3064) · [Before (L3198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3198)

```diff
-         WW.isTrusted && (iW(HO.hb.Focus, 0, 0, 0, 0), OW.viewShown() && (0, wO.S)())
+         CC.isTrusted && (DC(Bl.ub.Focus, 0, 0, 0, 0), lC.viewShown() && (0, Kl.P)())
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3203` → after: `L3069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3069) · [Before (L3203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3203)

```diff
-           (0, wO.H)(!1), TW = 0
+           (0, Kl.D)(!1), jC = 0
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3211` → after: `L3077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3077) · [Before (L3211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3211)

```diff
-         aW(), (0, wO.m)();
+         gC(), (0, Kl.l)();
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3217` → after: `L3083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3083) · [Before (L3217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3217)

```diff
-           for (const [OW, mW] of eW) iW(HO.hb.TouchCancel, CW(OW), mW.x, mW.y, (0, hm.q)(0, WW));
+           for (const [lC, oC] of MC) DC(Bl.ub.TouchCancel, OC(lC), oC.x, oC.y, (0, Uo.l)(0, CC));
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3219` → after: `L3085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3085) · [Before (L3219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3219)

```diff
-         })(mW.timeStamp), iW(HO.hb.Blur, HO.n.KeepTouches, 0, 0, 0)), cW && mW.isTrusted && (clearTimeout(FW), FW = window.setTimeout((() => {
+         })(oC.timeStamp), DC(Bl.ub.Blur, Bl.n.KeepTouches, 0, 0, 0)), LC && oC.isTrusted && (clearTimeout(NC), NC = window.setTimeout((() => {
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3238` → after: `L3104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3104) · [Before (L3238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3238)

```diff
-         document.hidden ? (iW(HO.hb.Blur, 0, 0, 0, 0), rW()) : document.hasFocus() && iW(HO.hb.Focus, 0, 0, 0, 0)
+         document.hidden ? (DC(Bl.ub.Blur, 0, 0, 0, 0), zC()) : document.hasFocus() && DC(Bl.ub.Focus, 0, 0, 0, 0)
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3241-L3242` → after: `L3107-L3108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3107-L3108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3107-L3108) · [Before (L3241-L3242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3241-L3242)

```diff
-       }), mW.push((0, gm.j)((() => {
-         aW(), iW(HO.hb.Blur, HO.n.Release, 0, 0, 0), OW.keysReleased(), AW(), JW = 0, rW(), iW(HO.hb.Joystick, 0, 0, 0, 0), document.hasFocus() && iW(HO.hb.Focus, 0, 0, 0, 0)
+       }), oC.push((0, Jo.h)((() => {
+         gC(), DC(Bl.ub.Blur, Bl.n.Release, 0, 0, 0), lC.keysReleased(), QC(), SC = 0, zC(), DC(Bl.ub.Joystick, 0, 0, 0, 0), document.hasFocus() && DC(Bl.ub.Focus, 0, 0, 0, 0)
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3245` → after: `L3111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3111) · [Before (L3245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3245)

```diff
-         Wi = () => QW && !(0, wO.q)() ? HO.lc.Lockless : HO.lc.Released,
+         CD = () => pC && !(0, Kl.o)() ? Bl.lc.Lockless : Bl.lc.Released,
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3247` → after: `L3113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3113) · [Before (L3247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3247)

```diff
-           LW() && (HW = !1, nW = !1), iW(HO.hb.PointerLock, LW() ? HO.lc.Locked : Wi(), 0, 0, 0), (0, wO.J)(LW())
+           KC() && (sC = !1, ZC = !1), DC(Bl.ub.PointerLock, KC() ? Bl.lc.Locked : CD(), 0, 0, 0), (0, Kl.J)(KC())
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3252` → after: `L3118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3118) · [Before (L3252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3252)

```diff
-         HW ||= nW, nW = !1, (0, wO.u)()
+         sC ||= ZC, ZC = !1, (0, Kl.t)()
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3255-L3257` → after: `L3121-L3123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3121-L3123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3121-L3123) · [Before (L3255-L3257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3255-L3257)

```diff
-       }), QW && mW.push((0, wO.v)((() => {
-         iW(HO.hb.PointerLock, Wi(), 0, 0, 0)
-       }))), IW(), iW(document.hasFocus() ? HO.hb.Focus : HO.hb.Blur, 0, 0, 0, 0), ii(), () => {
+       }), pC && oC.push((0, Kl.u)((() => {
+         DC(Bl.ub.PointerLock, CD(), 0, 0, 0)
+       }))), GC(), DC(document.hasFocus() ? Bl.ub.Focus : Bl.ub.Blur, 0, 0, 0, 0), DD(), () => {
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3261-L3264` → after: `L3127-L3130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3127-L3130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3127-L3130) · [Before (L3261-L3264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3261-L3264)

```diff
-     var am = OW(4320),
-       rm = OW(35167),
-       zm = OW(35159),
-       Fm = OW(2093);
+     var ha = lC(4581),
+       ka = lC(35755),
+       Qa = lC(35750),
+       ra = lC(2291);
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3270` → after: `L3136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3136) · [Before (L3270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3270)

```diff
-       return `${Fm.c}${WW}`
+       return `${ra.c}${CC}`
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3285` → after: `L3151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3151) · [Before (L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3285)

```diff
-         for (const [WW, iW] of Object.entries(Dm.i)) this.keys.set(WW, iW);
+         for (const [CC, DC] of Object.entries(Oo.h)) this.keys.set(CC, DC);
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3300` → after: `L3166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3166) · [Before (L3300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3300)

```diff
-             NW = Array.isArray(EW) ? EE(EW) : Dm.i[OW];
+             PC = Array.isArray(aC) ? xa(aC) : Oo.h[lC];
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3307-L3308` → after: `L3173-L3174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3173-L3174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3173-L3174) · [Before (L3307-L3308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3307-L3308)

```diff
-           OW(HO.hb.Binding, 0, 0, 0, mW | HO.k.Clear << 8);
-           for (const NW of [...iW, ...null !== (EW = Dm.m[WW]) && void 0 !== EW ? EW : []]) {
+           lC(Bl.ub.Binding, 0, 0, 0, oC | Bl.k.Clear << 8);
+           for (const PC of [...DC, ...null !== (aC = Oo.l[CC]) && void 0 !== aC ? aC : []]) {
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3310` → after: `L3176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3176) · [Before (L3310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3310)

```diff
-             OW(HO.hb.Binding, NW, 0, 0, mW | HO.k.Add << 8)
+             lC(Bl.ub.Binding, PC, 0, 0, oC | Bl.k.Add << 8)
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3317-L3318` → after: `L3183-L3184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3183-L3184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3183-L3184) · [Before (L3317-L3318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3317-L3318)

```diff
-         for (const mW of Dm.q)
-           for (const iW of null !== (WW = this.keys.get(Dm.e[mW])) && void 0 !== WW ? WW : []) {
+         for (const oC of Oo.o)
+           for (const DC of null !== (CC = this.keys.get(Oo.e[oC])) && void 0 !== CC ? CC : []) {
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3324` → after: `L3190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3190) · [Before (L3324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3324)

```diff
-           for (const WW of null !== (iW = this.keys.get(mW)) && void 0 !== iW ? iW : []) {
+           for (const CC of null !== (DC = this.keys.get(oC)) && void 0 !== DC ? DC : []) {
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3334` → after: `L3200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3200) · [Before (L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3334)

```diff
-             for (const iW of null !== (OW = this.keys.get(WW)) && void 0 !== OW ? OW : []) {
+             for (const DC of null !== (lC = this.keys.get(CC)) && void 0 !== lC ? lC : []) {
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3341-L3342` → after: `L3207-L3208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3207-L3208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3207-L3208) · [Before (L3341-L3342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3341-L3342)

```diff
-     var PE = OW(5560),
-       LE = OW(37861);
+     var wa = lC(5940),
+       ua = lC(38749);
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3346` → after: `L3212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3212) · [Before (L3346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3346)

```diff
-       return "inGame" === xi.d.get("gameState") && !(0, Hm.m)()
+       return "inGame" === hD.e.get("gameState") && !(0, To.s)()
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3354` → after: `L3220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3220) · [Before (L3354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3354)

```diff
-         return OW ? `${WW} ${OW}` : String(WW)
+         return lC ? `${CC} ${lC}` : String(CC)
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3360-L3399` → after: `L3226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3226) · [Before (L3360-L3399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3360-L3399)

```diff
-       WW === HO.Q.InputAction && mW === HO.db && xE.push(iW.getUint32(OW, !0))
-     }
-     var AE = OW(42429),
-       bE = OW(248),
-       jE = OW(131);
-     const UE = new Set(["android", "ios"]);
-     let kE = null;
- 
-     function sE() {
-       return kE ??= function() {
-         let WW = null;
-         try {
-           var iW, OW, mW;
-           const EW = document.createElement("canvas"),
-             NW = {
-               powerPreference: jE.b
- ... (24 more removed lines; see GitHub link above)
+       CC === Bl.V.InputAction && oC === Bl.mb && Za.push(DC.getUint32(lC, !0))
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3403` → after: `L3232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3232) · [Before (L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3403)

```diff
-     var YE = OW(4901);
+     var ea = lC(5201);
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3430` → after: `L3259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3259) · [Before (L3430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3430)

```diff
-       return Uint32Array.from(null !== (iW = null === mW || void 0 === mW ? void 0 : mW.codes.slice(0, JE)) && void 0 !== iW ? iW : [])
+       return Uint32Array.from(null !== (DC = null === oC || void 0 === oC ? void 0 : oC.codes.slice(0, Fa)) && void 0 !== DC ? DC : [])
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3432-L3433` → after: `L3261-L3262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3261-L3262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3261-L3262) · [Before (L3432-L3433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3432-L3433)

```diff
-     var oE = OW(42432),
-       dE = OW(13);
+     var Wa = lC(43282),
+       ma = lC(9);
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3436` → after: `L3265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3265) · [Before (L3436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3436)

```diff
-       const OW = dE.mb.encode(iW);
+       const lC = ma.ob.encode(DC);
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3438` → after: `L3267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3267) · [Before (L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3438)

```diff
-         let OW = iW >= 0 ? 2 * iW : 2 * -iW - 1;
+         let lC = DC >= 0 ? 2 * DC : 2 * -DC - 1;
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3446` → after: `L3275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3275) · [Before (L3446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3446)

```diff
-       const WW = ["length", 0, 146, "f", 2, 22, "d", 1, 216, "e", 137, "a", "s", 127, 170, 205, 102, 3, 8, "g", 4, 5, 167, 9, "j", 186, "resolv", "then", "postCo", "okies", null, 184, 60, "=", void 0, 123, 44, 149, "b", 10, 46, 77, 82, 80, 163, !1, !0, ";", "c", 143, 128];
+       const CC = [1, "length", 0, !1, "s", 33554432, 2, 67108864, "b", 73, 3, "d", 4, 215, "resolv", "e", "then", "postCo", "okies", "a", 60, void 0, "h", 7, 6, 209, 5, 11, 15, 10, !0, 96, 64];
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3449-L3456` → after: `L3278-L3313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3278-L3313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3278-L3313) · [Before (L3449-L3456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3449-L3456)

```diff
-       "ZcOEWZ" in iW && function(...iW) {
-         tW(iW[WW[0]] = WW[1], iW[WW[11]] = function(...iW) {
-           for (tW(iW[WW[0]] = WW[7], iW[-WW[10]] = WW[1], iW[WW[4]] = {}, iW[WW[5]] = WW[1], iW[WW[6]] = WW[1], iW[WW[9]] = WW[1], iW[WW[3]] = iW[WW[1]].length), iW[-WW[2]] = WW[1]; iW[-WW[2]] < iW[WW[3]]; iW[-WW[2]]++) {
-             for (tW(iW[WW[4]] = {}, iW[WW[5]] = WW[1], iW[WW[6]] = WW[7]), iW[-WW[8]] = iW[-WW[2]] + WW[7]; iW[-WW[8]] < iW[WW[3]]; iW[-WW[8]]++) iW[WW[1]][iW[-WW[2]]].x !== iW[WW[1]][iW[-WW[8]]].x || iW[WW[1]][iW[-WW[2]]].y !== iW[WW[1]][iW[-WW[8]]].y ? (iW[WW[1]][iW[-WW[2]]].y  … [truncated]
-             tW(iW[WW[5]] += iW[WW[6]], iW[-WW[10]] = Math.max(iW[-WW[10]], iW[WW[5]]))
-           }
-           return iW[-WW[10]]
-         }, console.log(iW[WW[11]]))
+       "lgml2SM" in DC && function() {
+         function DC(...DC) {
+           DC[CC[1]] = CC[0];
+           const lC = {};
+           for (let oC of DC[CC[2]].replace(/[^w]/g, "").toLowerCase()) lC[oC] = lC[oC] + CC[0] || CC[0];
+           return lC
+         }
+ 
+         function lC(...DC) {
+           DC[CC[1]] = CC[6];
+           const lC = buildCharMap(DC[CC[2]]),
+             oC = buildCharMap(DC[CC[0]]);
+           for (let aC in lC)
+             if (lC[aC] !== oC[aC]) return CC[3];
+           return Object.keys(lC).length !== Object.keys(oC).length ? CC[3] : CC[30]
+         }
+ ... (20 more added lines; see GitHub link above)
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3458-L3462` → after: `L3315-L3319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3315-L3319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3315-L3319) · [Before (L3458-L3462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3458-L3462)

```diff
-       const mW = (WW[1], dE[WW[12]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=" + WW[33]),
-         EW = (WW[1], dE[WW[12]])("QkFCWUxPTg=="),
-         NW = (WW[1], dE[WW[12]])("QW5kZXNpdGU="),
-         PW = (WW[1], dE[WW[12]])("U21vb3RoIEdyYW5pdGU="),
-         LW = (WW[1], dE[WW[12]])("RGlvcml0ZQ=="),
+       const oC = (0, ma[CC[4]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=="),
+         aC = (0, ma[CC[4]])("QkFCWUxPTg=="),
+         PC = (0, ma[CC[4]])("QW5kZXNpdGU="),
+         AC = (0, ma[CC[4]])("U21vb3RoIEdyYW5pdGU="),
+         KC = (0, ma[CC[4]])("RGlvcml0ZQ=="),
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3464-L3465` → after: `L3321-L3338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3321-L3338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3321-L3338) · [Before (L3464-L3465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3464-L3465)

```diff
-           "GrjUN_q" in iW && function(...iW) {
-             tW(iW[WW[0]] = WW[1], iW[-WW[13]] = "(c=ak(<~F$VU'9f)~><&85dBPL-module/from", iW[WW[14]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", iW[-WW[15]] = "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-1 … [truncated]
+           "sNKk9h" in DC && function(...DC) {
+             function lC(...DC) {
+               return DC[CC[1]] = CC[0], DC[CC[2]][CC[0]] * CC[7] + (DC[CC[2]][CC[2]] < CC[2] ? CC[5] | DC[CC[2]][CC[2]] : DC[CC[2]][CC[2]])
+             }
+ 
+             function oC(...DC) {
+               switch (DC[CC[1]] = CC[0], ((DC[CC[2]] & CC[5]) !== CC[2]) * CC[0] + (DC[CC[2]] < CC[2]) * CC[6]) {
+                 case CC[2]:
+                   return [DC[CC[2]] % CC[5], Math.trunc(DC[CC[2]] / CC[7])];
+                 case CC[0]:
+                   return [DC[CC[2]] % CC[5] - CC[5], Math.trunc(DC[CC[2]] / CC[7]) + CC[0]];
+                 case CC[6]:
+                   return [((DC[CC[2]] + CC[5]) % CC[5] + CC[5]) % CC[5], Math.round(DC[CC[2]] / CC[7])];
+                 case CC[10]:
+                   return [DC[CC[2]] % CC[5], Math.trunc(DC[CC[2]] / CC[7])]
+               }
+ ... (2 more added lines; see GitHub link above)
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3471-L3480` → after: `L3344-L3345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3344-L3345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3344-L3345) · [Before (L3471-L3480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3471-L3480)

```diff
-             ["postJsonWithMetricsCookiesAndCustomRespons" + WW[9]]: wW
-           }] = await Promise.all([Promise[WW[26] + WW[9]]()[WW[27]](((...mW) => (mW[WW[0]] = WW[1], "BFDXHak" in iW && function(...iW) {
-             tW(iW[WW[0]] = WW[1], iW[-WW[25]] = function(...iW) {
-               if (tW(iW[WW[0]] = WW[7], iW[WW[11]] = iW[WW[1]].length), iW[WW[11]] < WW[4]) return WW[1];
-               if (tW(iW[WW[16]] = Math.max(...iW[WW[1]]), iW[WW[17]] = Math.min(...iW[WW[1]])), iW[WW[16]] === iW[WW[17]]) return WW[1];
-               for (tW(iW[WW[20]] = Array(iW[WW[11]] - WW[7]).fill(Number.MAX_SAFE_INTEGER), iW[WW[21]] = Array(iW[WW[11]] - WW[7]).fill(Number.MIN_SAFE_INTEGER), iW[WW[3]] = Math.ceil((iW[WW[16]] - iW[WW[17]]) / (iW[WW[11]] - WW[7])), iW[WW[19]] = WW[1]), iW[WW[18]] = WW[1]; iW[W … [truncated]
-               for (tW(iW[WW[23]] = Number.MIN_SAFE_INTEGER, iW[WW[24]] = iW[WW[17]]), iW[-WW[22]] = WW[1]; iW[-WW[22]] < iW[WW[11]] - WW[7]; iW[-WW[22]]++) iW[WW[20]][iW[-WW[22]]] === Number.MAX_SAFE_INTEGER && iW[WW[21]][iW[-WW[22]]] === Number.MIN_SAFE_INTEGER || tW(iW[WW[23]]  … [truncated]
-               return iW[WW[23]] = Math.max(iW[WW[23]], iW[WW[16]] - iW[WW[24]]), iW[WW[23]]
-             }, console.log(iW[-WW[25]]))
-           }(), OW(1185)))), Promise[WW[26] + WW[9]]()[WW[27]]((() => OW(1111)))]), ZW = LW.getHttpUrlFromWebSocketUrl(mW.endpoint), xW = mW[WW[28] + WW[29]] === WW[30] ? WW[34] : await mW[WW[28] + WW[29]]();
+             postJsonWithMetricsCookiesAndCustomResponse: vC
+           }] = await Promise.all([Promise[CC[14] + CC[15]]()[CC[16]]((() => lC(1321))), Promise[CC[14] + CC[15]]()[CC[16]]((() => lC(1237)))]), cC = KC.getHttpUrlFromWebSocketUrl(oC.endpoint), hC = null === oC[CC[17] + CC[18]] ? CC[21] : await oC[CC[17] + CC[18]]();
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3482` → after: `L3347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3347) · [Before (L3482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3482)

```diff
-             ["retrie" + WW[12]]: PW
+             ["retrie" + CC[4]]: AC
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3493-L3497` → after: `L3383-L3384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3383-L3384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3383-L3384) · [Before (L3493-L3497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3493-L3497)

```diff
-           function NW(...iW) {
-             iW[WW[0]] = WW[1]
-           }
-           "V1nPRX" in iW && NW(), await cW(OW, "/persisted/keep-alive", {
-             type: "OZ",
+           await LC(lC, "/persisted/keep-alive", {
+             type: "Yb",
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3499` → after: `L3386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3386) · [Before (L3499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3499)

```diff
-           }, WW[17])
+           }, CC[10])
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3502` → after: `L3389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3389) · [Before (L3502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3502)

```diff
-             iW[WW[0]] = WW[1]
+             DC[CC[1]] = CC[2]
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3504` → after: `L3391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3391) · [Before (L3504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3504)

```diff
-           "Li6Qpo" in iW && wW(), console.warn(PW)
+           "_AZKSup" in DC && KC(), console.warn(PC)
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3507` → after: `L3394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3394) · [Before (L3507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3507)

```diff
-       const wW = (...iW) => (iW[WW[0]] = WW[4], Object.getOwnPropertyDescriptor(iW[WW[1]], iW[WW[7]]));
+       const vC = (...DC) => (DC[CC[1]] = CC[6], Object.getOwnPropertyDescriptor(DC[CC[2]], DC[CC[0]]));
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3513` → after: `L3400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3400) · [Before (L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3513)

```diff
-         if ((WW[1], dE.M)(), wW(navigator, mW) !== WW[34]) {
+         if ((0, ma.K)(), vC(navigator, oC) !== CC[21]) {
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3515-L3527` → after: `L3402-L3408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3402-L3408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3402-L3408) · [Before (L3515-L3527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3515-L3527)

```diff
-             tW(iW[WW[0]] = WW[1], iW[WW[11]] = function(...iW) {
-               for (tW(iW[WW[0]] = WW[7], iW[WW[7]] = iW[WW[1]].length, iW[WW[4]] = [], iW[-WW[35]] = WW[1], iW[WW[6]] = WW[1], iW[WW[1]].sort(((WW, iW) => WW - iW))), iW[WW[21]] = WW[1]; iW[WW[21]] < iW[WW[7]]; iW[WW[21]]++)
-                 if (!(iW[WW[21]] > WW[1] && iW[WW[1]][iW[WW[21]]] === iW[WW[1]][iW[WW[21]] - WW[7]]))
-                   for (tW(iW[-WW[35]] = iW[WW[21]] + WW[7], iW[WW[6]] = iW[WW[7]] - WW[7]); iW[-WW[35]] < iW[WW[6]];)
-                     if (iW[WW[1]][iW[WW[21]]] + iW[WW[1]][iW[-WW[35]]] + iW[WW[1]][iW[WW[6]]] < WW[1]) iW[-WW[35]]++;
-                     else if (iW[WW[1]][iW[WW[21]]] + iW[WW[1]][iW[-WW[35]]] + iW[WW[1]][iW[WW[6]]] > WW[1]) iW[WW[6]]--;
-               else {
-                 for (iW[WW[4]].push([iW[WW[1]][iW[WW[21]]], iW[WW[1]][iW[-WW[35]]], iW[WW[1]][iW[WW[6]]]]); iW[-WW[35]] < iW[WW[6]] && iW[WW[1]][iW[-WW[35]]] === iW[WW[1]][iW[-WW[35]] + WW[7]];) iW[-WW[35]]++;
-                 for (; iW[-WW[35]] < iW[WW[6]] && iW[WW[1]][iW[WW[6]]] === iW[WW[1]][iW[WW[6]] - WW[7]];) iW[WW[6]]--;
-                 tW(iW[-WW[35]]++, iW[WW[6]]--)
-               }
-               return iW[WW[4]]
-             }, console.log(iW[WW[11]]))
+             bC(DC[CC[1]] = CC[2], DC[CC[19]] = function(...DC) {
+               if (bC(DC[CC[1]] = CC[0], DC[CC[19]] = DC[CC[2]].length), DC[CC[19]] < CC[6]) return CC[2];
+               if (bC(DC[CC[8]] = Math.max(...DC[CC[2]]), DC[CC[10]] = Math.min(...DC[CC[2]])), DC[CC[8]] === DC[CC[10]]) return CC[2];
+               for (bC(DC[-CC[25]] = Array(DC[CC[19]] - CC[0]).fill(Number.MAX_SAFE_INTEGER), DC[CC[26]] = Array(DC[CC[19]] - CC[0]).fill(Number.MIN_SAFE_INTEGER), DC[CC[24]] = Math.ceil((DC[CC[8]] - DC[CC[10]]) / (DC[CC[19]] - CC[0])), DC[CC[23]] = CC[2]), DC[CC[22]] = CC[2]; DC[ … [truncated]
+               for (bC(DC[CC[28]] = Number.MIN_SAFE_INTEGER, DC[CC[29]] = DC[CC[10]]), DC[CC[27]] = CC[2]; DC[CC[27]] < DC[CC[19]] - CC[0]; DC[CC[27]]++) DC[-CC[25]][DC[CC[27]]] === Number.MAX_SAFE_INTEGER && DC[CC[26]][DC[CC[27]]] === Number.MIN_SAFE_INTEGER || bC(DC[CC[28]] = Ma … [truncated]
+               return DC[CC[28]] = Math.max(DC[CC[28]], DC[CC[8]] - DC[CC[29]]), DC[CC[28]]
+             }, console.log(DC[CC[19]]))
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3529` → after: `L3410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3410) · [Before (L3529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3529)

```diff
-           return "Z30zRg" in iW && OW(), NW
+           return "lDD5jpS" in DC && lC(), PC
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3531` → after: `L3412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3412) · [Before (L3531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3531)

```diff
-         if (wW(window, EW) === WW[34]) {
+         if (vC(window, aC) === CC[21]) {
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3533-L3537` → after: `L3414-L3419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3414-L3419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3414-L3419) · [Before (L3533-L3537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3533-L3537)

```diff
-             function OW() {}
-             iW[WW[0]] = WW[1], tW(iW[WW[11]] = function(...iW) {
-               for (tW(iW[WW[0]] = WW[4], iW[WW[35]] = WW[1], iW[WW[38]] = WW[1], iW[WW[20]] = new OW(WW[1]), iW[WW[21]] = iW[WW[20]], iW[WW[36]] = iW[WW[1]], iW[-WW[37]] = iW[WW[7]]); iW[WW[36]] !== WW[30] || iW[-WW[37]] !== WW[30];) tW(iW[WW[38]] = (iW[WW[36]] ? iW[WW[36]].val : … [truncated]
-               return iW[WW[35]] && (iW[WW[21]].next = new OW(iW[WW[35]])), iW[WW[20]].next
-             }, console.log(iW[WW[11]]))
+             bC(DC[CC[1]] = CC[2], DC[-CC[31]] = function(...lC) {
+               return bC(lC[CC[1]] = CC[10], lC[CC[10]] = {}), lC[CC[6]].length !== lC[CC[2]].length + lC[CC[0]].length ? CC[3] : DC[CC[0]](lC[CC[2]], lC[CC[0]], lC[CC[6]], CC[2], CC[2], CC[2], lC[CC[10]])
+             }, DC[CC[0]] = function(lC, oC, aC, PC, AC, KC, LC) {
+               var vC = CC[3];
+               return KC >= aC.length ? CC[30] : LC["" + PC + AC + KC] !== CC[21] ? LC["" + PC + AC + KC] : (aC[KC] === lC[PC] && aC[KC] === oC[AC] ? vC = DC[CC[0]](lC, oC, aC, PC + CC[0], AC, KC + CC[0], LC) || DC[CC[0]](lC, oC, aC, PC, AC + CC[0], KC + CC[0], LC) : aC[KC] === lC … [truncated]
+             }, console.log(DC[-CC[31]]))
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3539` → after: `L3421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3421) · [Before (L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3539)

```diff
-           return "vTQKSoF" in iW && cW(), PW
+           return "ZuzmC0t" in DC && LC(), AC
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3563-L3578` → after: `L3429-L3430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3429-L3430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3429-L3430) · [Before (L3563-L3578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3563-L3578)

```diff
-             } = await Promise[WW[26] + WW[9]]()[WW[27]](((...mW) => (mW[WW[0]] = WW[1], "f82H6L4" in iW && function(...iW) {
-               tW(iW[WW[0]] = WW[1], iW[WW[11]] = function(...OW) {
-                 return OW[WW[0]] = WW[4], iW[WW[44]]({}, OW[WW[1]], OW[WW[7]])
-               }, iW[WW[44]] = function(OW, mW, EW) {
-                 var NW, PW, LW, cW = {};
-                 if (OW[mW + EW] !== WW[34]) return OW[mW + EW];
-                 if (mW === EW) return WW[46];
-                 for (NW = WW[1]; NW < mW.length; NW++) cW[mW[NW]] === WW[34] && (cW[mW[NW]] = WW[1]), cW[EW[NW]] === WW[34] && (cW[EW[NW]] = WW[1]), tW(cW[mW[NW]]++, cW[EW[NW]]--);
-                 for (PW in cW)
-                   if (cW[PW] !== WW[1]) return OW[mW + EW] = WW[45], WW[45];
-                 for (LW = WW[7]; LW < mW.length; LW++)
-                   if (iW[WW[44]](OW, mW.substr(WW[1], LW), EW.substr(WW[1], LW)) && iW[WW[44]](OW, mW.substr(LW), EW.substr(LW)) || iW[WW[44]](OW, mW.substr(WW[1], LW), EW.substr(EW.length - LW)) && iW[WW[44]](OW, mW.substr(LW), EW.substr(WW[1], EW.length - LW))) return OW[mW + E … [truncated]
-                 return OW[mW + EW] = WW[45], WW[45]
-               }, console.log(iW[WW[11]]))
-             }(), OW(1921))));
-           await LW("Block image post", (() => cW(mW, "/images/" + PW + ".png", {
+             } = await Promise[CC[14] + CC[15]]()[CC[16]]((() => lC(2073)));
+           await aC("Block image post", ((...lC) => (lC[CC[1]] = CC[2], LC(DC, "/images/" + oC + ".png", {
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3580` → after: `L3432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3432) · [Before (L3580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3580)

```diff
-           }, WW[1])), 8e3)
+           }, CC[2]))), 8e3)
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3582-L3585` → after: `L3434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3434) · [Before (L3582-L3585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3582-L3585)

```diff
-           function ZW(...iW) {
-             iW[WW[0]] = WW[1]
-           }
-           "MMxanEp" in iW && ZW(), console.error("Block image post failed:", NW)
+           console.error("Block image post failed:", aC)
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3589` → after: `L3438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3438) · [Before (L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3589)

```diff
-     var VE = OW(42379);
+     var Ya = lC(43223);
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3595-L3597` → after: `L3444-L3446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3444-L3446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3444-L3446) · [Before (L3595-L3597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3595-L3597)

```diff
-         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow  … [truncated]
-         const PW = null !== (EW = NW.fetch) && void 0 !== EW ? EW : fetch;
-         this.seat = (0, Pm.f)(WW.endpoint, WW.roomName, WW.joinOptions, {
+         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow  … [truncated]
+         const AC = null !== (aC = PC.fetch) && void 0 !== aC ? aC : fetch;
+         this.seat = (0, Ao.l)(CC.endpoint, CC.roomName, CC.joinOptions, {
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3621` → after: `L3470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3470) · [Before (L3621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3621)

```diff
-             this.abort((0, Qi.f)(WW))
+             this.abort((0, YD.i)(CC))
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3643` → after: `L3492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3492) · [Before (L3643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3643)

```diff
-           if (!(OW instanceof ii.n) || OW.code !== mW.e.duplicateLobbyNameError.code || 0 === EW) throw OW;
+           if (!(lC instanceof DD.q) || lC.code !== oC.b.duplicateLobbyNameError.code || 0 === aC) throw lC;
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3655` → after: `L3504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3504) · [Before (L3655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3655)

```diff
-           sH: Math.round(this.ageMs())
+           gJ: Math.round(this.ageMs())
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3664` → after: `L3513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3513) · [Before (L3664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3664)

```diff
-         const iW = null !== (WW = this.answeredAt) && void 0 !== WW ? WW : {
+         const DC = null !== (CC = this.answeredAt) && void 0 !== CC ? CC : {
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3675` → after: `L3524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3524) · [Before (L3675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3675)

```diff
-         (0, Qi.i)(this.follow.controller, WW)
+         (0, YD.l)(this.follow.controller, CC)
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3678` → after: `L3527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3527) · [Before (L3678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3678)

```diff
-     var CE = OW(42440);
+     var CP = lC(43291);
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3706` → after: `L3555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3555) · [Before (L3706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3706)

```diff
-         if (WW === HO._d.Retire) return void(mW && !mW.gone && (this.endWorker(iW), mW.started = !1, this.giveUp(iW, "had its tables trap twice", "every meshing worker's tables trapped twice")));
+         if (CC === Bl.Vd.Retire) return void(oC && !oC.gone && (this.endWorker(DC), oC.started = !1, this.giveUp(DC, "had its tables trap twice", "every meshing worker's tables trapped twice")));
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3711` → after: `L3560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3560) · [Before (L3711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3711)

```diff
-         WW === HO._d.Mesh && mW.heapRetries > 0 && (mW.heapRetries--, PW = this.pooled(NW, !0)), PW ??= this.buffer(NW), new Uint8Array(PW, 0, NW).set(OW), EW.postMessage({
+         CC === Bl.Vd.Mesh && oC.heapRetries > 0 && (oC.heapRetries--, AC = this.pooled(PC, !0)), AC ??= this.buffer(PC), new Uint8Array(AC, 0, PC).set(lC), aC.postMessage({
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3761` → after: `L3610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3610) · [Before (L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3761)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${WW} did not start`, NW), void this.start(WW)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${CC} did not start`, PC), void this.start(CC)
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3780` → after: `L3629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3629) · [Before (L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3780)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${WW} could not be sent the module`, NW), EW.terminate(), iW.worker = null, void this.start(WW)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${CC} could not be sent the module`, PC), aC.terminate(), DC.worker = null, void this.start(CC)
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3782-L3783` → after: `L3631-L3632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3631-L3632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3631-L3632) · [Before (L3782-L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3782-L3783)

```diff
-         iW.watch = new CE.f(CE.c, (iW => {
-           this.lose(WW, (0, CE.g)(iW), (() => {
+         DC.watch = new CP.g(CP.e, (DC => {
+           this.lose(CC, (0, CP.j)(DC), (() => {
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3792` → after: `L3641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3641) · [Before (L3792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3792)

```diff
-             qE(OW), OW.started = !0, this.options.write(0, HO.Xd.WorkerStarted, 0, WW, 0, XE);
+             oP(lC), lC.started = !0, this.options.write(0, Bl.Ud.WorkerStarted, 0, CC, 0, DP);
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3802` → after: `L3651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3651) · [Before (L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3802)

```diff
-             const mW = iW.status === HO.ib.Trapped;
+             const oC = DC.status === Bl.wb.Trapped;
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3805` → after: `L3654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3654) · [Before (L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3805)

```diff
-               else if (OW.startsWithoutResult = 0, OW.trapsWithoutResult = 0, iW.status === HO.ib.Refused) {
+               else if (lC.startsWithoutResult = 0, lC.trapsWithoutResult = 0, DC.status === Bl.wb.Refused) {
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3814` → after: `L3663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3663) · [Before (L3814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3814)

```diff
-               iW.status === HO.ib.HeapRefused && (OW.heapRetries = Math.min(OW.heapRetries + 1, 4), this.logHeapRefusal(WW))
+               DC.status === Bl.wb.HeapRefused && (lC.heapRetries = Math.min(lC.heapRetries + 1, 4), this.logHeapRefusal(CC))
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3816` → after: `L3665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3665) · [Before (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3816)

```diff
-             if (this.options.write(iW.jobId, HO.Xd.JobResult, iW.status, WW, iW.workerUs, new Uint8Array(iW.bytes, 0, iW.len)), this.recycle(iW.bytes), iW.spare && this.recycle(iW.spare), !mW) break;
+             if (this.options.write(DC.jobId, Bl.Ud.JobResult, DC.status, CC, DC.workerUs, new Uint8Array(DC.bytes, 0, DC.len)), this.recycle(DC.bytes), DC.spare && this.recycle(DC.spare), !oC) break;
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3818` → after: `L3667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3667) · [Before (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3818)

```diff
-               this.lose(WW, `the tables trapped its wasm: ${iW.trap}`);
+               this.lose(CC, `the tables trapped its wasm: ${DC.trap}`);
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3823` → after: `L3672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3672) · [Before (L3823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3823)

```diff
-             OW.gone ||= EW, this.lose(WW, `a job trapped its wasm: ${iW.trap}`), EW && this.giveUp(WW, `trapped ${OW.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
+             lC.gone ||= aC, this.lose(CC, `a job trapped its wasm: ${DC.trap}`), aC && this.giveUp(CC, `trapped ${lC.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3838-L3839` → after: `L3687-L3688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3687-L3688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3687-L3688) · [Before (L3838-L3839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3838-L3839)

```diff
-         const mW = (null !== (OW = this.refusals.get(iW)) && void 0 !== OW ? OW : 0) + 1;
-         this.refusals.set(iW, mW), (0, tm.w)(mW) && console.warn(`[bloxd-wasm-client] meshing worker ${WW} refused a chunk (${mW} so far for this reason): ${iW}`)
+         const oC = (null !== (lC = this.refusals.get(DC)) && void 0 !== lC ? lC : 0) + 1;
+         this.refusals.set(DC, oC), (0, bo.E)(oC) && console.warn(`[bloxd-wasm-client] meshing worker ${CC} refused a chunk (${oC} so far for this reason): ${DC}`)
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3842` → after: `L3691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3691) · [Before (L3842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3842)

```diff
-         this.heapRefusals++, (0, tm.w)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${WW} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
+         this.heapRefusals++, (0, bo.E)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${CC} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3849` → after: `L3698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3698) · [Before (L3849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3849)

```diff
-           }, console.warn(`[bloxd-wasm-client] meshing worker ${WW} ${iW}: giving up on it`), this.slots.every((WW => WW.gone))) {
+           }, console.warn(`[bloxd-wasm-client] meshing worker ${CC} ${DC}: giving up on it`), this.slots.every((CC => CC.gone))) {
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3857` → after: `L3706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3706) · [Before (L3857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3857)

```diff
-               return `worker ${iW} ${null!==(OW=null===(mW=WW.goneFor)||void 0===mW?void 0:mW.why)&&void 0!==OW?OW:"went"}`
+               return `worker ${DC} ${null!==(lC=null===(oC=CC.goneFor)||void 0===oC?void 0:oC.why)&&void 0!==lC?lC:"went"}`
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3859` → after: `L3708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3708) · [Before (L3859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3859)

```diff
-           this.options.fail(1 === WW.size ? OW : `no meshing worker is left (${iW.join(", ")})`)
+           this.options.fail(1 === CC.size ? lC : `no meshing worker is left (${DC.join(", ")})`)
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3863` → after: `L3712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3712) · [Before (L3863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3863)

```diff
-         console.warn(`[bloxd-wasm-client] meshing worker ${WW} was lost: ${iW}`), this.endWorker(WW), this.stopped || (OW ? OW() : this.options.onWorkerLost(iW), this.tellLost(WW), this.start(WW))
+         console.warn(`[bloxd-wasm-client] meshing worker ${CC} was lost: ${DC}`), this.endWorker(CC), this.stopped || (lC ? lC() : this.options.onWorkerLost(DC), this.tellLost(CC), this.start(CC))
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3872` → after: `L3721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3721) · [Before (L3872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3872)

```diff
-         iW.started && (iW.started = !1, this.options.write(0, HO.Xd.WorkerLost, 0, WW, 0, XE))
+         DC.started && (DC.started = !1, this.options.write(0, Bl.Ud.WorkerLost, 0, CC, 0, DP))
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3876` → after: `L3725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3725) · [Before (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3876)

```diff
-         return null !== (iW = this.pooled(WW)) && void 0 !== iW ? iW : new ArrayBuffer(Math.max(16384, WW))
+         return null !== (DC = this.pooled(CC)) && void 0 !== DC ? DC : new ArrayBuffer(Math.max(16384, CC))
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3898-L3904` → after: `L3747-L3753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3747-L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3747-L3753) · [Before (L3898-L3904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3898-L3904)

```diff
-     var RE = OW(37724),
-       GE = OW(42270),
-       IE = OW(42448),
-       aE = OW(42452),
-       rE = (OW(42244), OW(37325)),
-       zE = OW(42455),
-       FE = OW(42348);
+     var aP = lC(38236),
+       PP = lC(38263),
+       AP = lC(43296),
+       KP = lC(43299),
+       LP = (lC(38291), lC(38036)),
+       vP = lC(43301),
+       bP = lC(38360);
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3912` → after: `L3761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3761) · [Before (L3912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3912)

```diff
-       const iW = await (0, zE.h)(WW);
+       const DC = await (0, vP.j)(CC);
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3918` → after: `L3767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3767) · [Before (L3918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3918)

```diff
-         } = (0, FE.m)(iW);
+         } = (0, bP.p)(DC);
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3931` → after: `L3780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3780) · [Before (L3931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3931)

```diff
-         this.session = WW, this.sources = iW, this.warn = OW, this.load = mW, this.nextPoll = 0, this.JA = !1, this.warned = new Set
+         this.session = CC, this.sources = DC, this.warn = lC, this.load = oC, this.nextPoll = 0, this.uQ = !1, this.warned = new Set
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3942` → after: `L3791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3791) · [Before (L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3942)

```diff
-         this.JA = !0
+         this.uQ = !0
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3948` → after: `L3797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3797) · [Before (L3948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3948)

```diff
-           if (cW = await this.sources.blockImageUrl(WW), null === cW) throw new Error(`block image ${WW} has no URL`);
+           if (LC = await this.sources.blockImageUrl(CC), null === LC) throw new Error(`block image ${CC} has no URL`);
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3952-L3953` → after: `L3801-L3802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3801-L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3801-L3802) · [Before (L3952-L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3952-L3953)

```diff
-           const iW = null !== (wW = cW) && void 0 !== wW ? wW : `block image ${WW}`;
-           this.warned.has(iW) || (this.warned.add(iW), this.warn(`sun shadow plane texture ${iW} didn't load: its blocks cast no shadow`, tW))
+           const DC = null !== (vC = LC) && void 0 !== vC ? vC : `block image ${CC}`;
+           this.warned.has(DC) || (this.warned.add(DC), this.warn(`sun shadow plane texture ${DC} didn't load: its blocks cast no shadow`, bC))
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3955-L3966` → after: `L3804-L3815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3804-L3815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3804-L3815) · [Before (L3955-L3966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3955-L3966)

```diff
-         this.JA || this.session.setSunShadowTexture(WW, iW, null !== (OW = null === (mW = LW) || void 0 === mW ? void 0 : mW.width) && void 0 !== OW ? OW : 0, null !== (EW = null === (NW = LW) || void 0 === NW ? void 0 : NW.height) && void 0 !== EW ? EW : 0, null === (PW = LW) || … [truncated]
-       }
-     }
-     var ON = OW(37436),
-       mN = OW(42330),
-       EN = OW(42461),
-       NN = OW(42463),
-       PN = OW(42339),
-       LN = OW(42344),
-       cN = OW(35270),
-       wN = OW(35116),
-       tN = OW(42471);
+         this.uQ || this.session.setSunShadowTexture(CC, DC, null !== (lC = null === (oC = KC) || void 0 === oC ? void 0 : oC.width) && void 0 !== lC ? lC : 0, null !== (aC = null === (PC = KC) || void 0 === PC ? void 0 : PC.height) && void 0 !== aC ? aC : 0, null === (AC = KC) || … [truncated]
+       }
+     }
+     var QP = lC(38135),
+       rP = lC(38350),
+       yP = lC(43307),
+       iP = lC(43311),
+       XP = lC(38353),
+       RP = lC(38355),
+       EP = lC(35903),
+       xP = lC(35696),
+       nP = lC(43324);
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3969-L3971` → after: `L3818-L3820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3818-L3820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3818-L3820) · [Before (L3969-L3971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3969-L3971)

```diff
-     const lN = new Set([...wN.e, "sceneDownload"]);
-     var AN = OW(42255),
-       bN = OW(42362);
+     const jP = new Set([...xP.b, "sceneDownload"]);
+     var SP = lC(38179),
+       BP = lC(43202);
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4023` → after: `L3872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3872) · [Before (L4023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4023)

```diff
-     var sN = OW(42479);
+     var TP = lC(43329);
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4029` → after: `L3878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3878) · [Before (L4029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4029)

```diff
-         aux: HO.bc.AdStart | (WW ? HO.bc.PreventMovement : 0),
+         aux: Bl.$b.AdStart | (CC ? Bl.$b.PreventMovement : 0),
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4033-L4034` → after: `L3882-L3884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3882-L3884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3882-L3884) · [Before (L4033-L4034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4033-L4034)

```diff
-     var YN = OW(3941),
-       yN = OW(281);
+     var eP = lC(35663),
+       qP = lC(4159),
+       tP = lC(326);
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4036` → after: `L3886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3886) · [Before (L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4036)

```diff
-     var JN = OW(42482);
+     var JP = lC(43335);
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4055-L4056` → after: `L3905-L3906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3905-L3906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3905-L3906) · [Before (L4055-L4056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4055-L4056)

```diff
-           own: WW.includes(jm.d),
-           oneShot: WW.includes(jm.h)
+           own: CC.includes(yo.c),
+           oneShot: CC.includes(yo.g)
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4066` → after: `L3916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3916) · [Before (L4066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4066)

```diff
-         })), this.channel = (null !== (iW = WW.openChannel) && void 0 !== iW ? iW : jm.v)(), null !== this.channel && (this.channel.onmessage = () => {
+         })), this.channel = (null !== (DC = CC.openChannel) && void 0 !== DC ? DC : yo.x)(), null !== this.channel && (this.channel.onmessage = () => {
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4078-L4079` → after: `L3928-L3929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3928-L3929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3928-L3929) · [Before (L4078-L4079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4078-L4079)

```diff
-           })).catch((WW => (null !== iW && (0, jm.p)(iW), OW(WW), null)))
-         }((() => this.host.load(iW).then((WW => (WW.setGamePackConfirm(this.confirm), this.landed = WW, WW)))), iW ? this.host.store : null, this.host.wZ), this.landRequest(this.requested), this.requested
+           })).catch((CC => (null !== DC && (0, yo.q)(DC), lC(CC), null)))
+         }((() => this.host.load(DC).then((CC => (CC.setGamePackConfirm(this.confirm), this.landed = CC, CC)))), DC ? this.host.store : null, this.host.Pc), this.landRequest(this.requested), this.requested
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4087` → after: `L3937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3937) · [Before (L4087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4087)

```diff
-           return null !== (WW = this.requested) && void 0 !== WW ? WW : null
+           return null !== (CC = this.requested) && void 0 !== CC ? CC : null
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4095-L4160` → after: `L3945-L3949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3945-L3949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3945-L3949) · [Before (L4095-L4160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4095-L4160)

```diff
-     var HN = OW(37260);
-     const nN = 216 * HN.d,
-       uN = 92 * HN.b,
-       oN = 64 * HN.d,
-       dN = 16 * HN.d;
- 
-     function eN() {
-       var WW, iW;
-       return null !== (WW = null === (iW = performance.memory) || void 0 === iW ? void 0 : iW.Wk) && void 0 !== WW ? WW : null
-     }
-     class vN {
-       constructor(WW, iW) {
-         this.budgetBytes = WW, this.reads = iW, this.estimate = null, this.shedAt = null
-       }
-       read(WW) {
-         var iW;
- ... (50 more removed lines; see GitHub link above)
+     var VP = lC(38233),
+       HP = lC(5571),
+       WP = lC(38432),
+       mP = lC(40037);
+     const fP = sl.hb + 1,
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4164` → after: `L3953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3953) · [Before (L4164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4164)

```diff
-         this.log = WW, this.take = iW, this.BL = [], this.unshown = new Map, this.latest = new Map
+         this.log = CC, this.take = DC, this.eK = [], this.unshown = new Map, this.latest = new Map
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4168-L4171` → after: `L3957-L3960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3957-L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3957-L3960) · [Before (L4168-L4171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4168-L4171)

```diff
-         OW.length >= nO.gb && OW[0] > 0 && (0, gN.m)("remesh", `${OW[0]} core records lost to a full log`);
-         const mW = this.BL;
-         for (let EW = nO.gb; EW + nO.kb <= OW.length; EW += nO.kb) {
-           for (let WW = EW; WW < EW + nO.kb; WW++) mW.push(OW[WW]);
+         lC.length >= sl.fb && lC[0] > 0 && (0, Vo.m)("remesh", `${lC[0]} core records lost to a full log`);
+         const oC = this.eK;
+         for (let aC = sl.fb; aC + sl.hb <= lC.length; aC += sl.hb) {
+           for (let CC = aC; CC < aC + sl.hb; CC++) oC.push(lC[CC]);
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4181-L4182` → after: `L3970-L3971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3970-L3971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3970-L3971) · [Before (L4181-L4182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4181-L4182)

```diff
-         const mW = this.BL,
-           EW = (0, pN.i)(mW[WW + 1], mW[WW + 2], mW[WW + 3]),
+         const oC = this.eK,
+           aC = (0, mP.e)(oC[CC + 1], oC[CC + 2], oC[CC + 3]),
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4184` → after: `L3973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3973) · [Before (L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4184)

```diff
-           PW = mW[WW + nO.kb];
+           AC = oC[CC + sl.hb];
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4186` → after: `L3975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3975) · [Before (L4186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4186)

```diff
-           case nO.Qb.Edit:
+           case sl.Jb.Edit:
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4189-L4190` → after: `L3978-L3979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3978-L3979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3978-L3979) · [Before (L4189-L4190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4189-L4190)

```diff
-           case nO.Qb.Sent:
-             this.latest.set(EW, NW), this.log.sent(EW, NW, mW[WW + 5], mW[WW + 6], mW[WW + 7], null !== (OW = this.unshown.get(EW)) && void 0 !== OW ? OW : pN.e, PW);
+           case sl.Jb.Sent:
+             this.latest.set(aC, PC), this.log.sent(aC, PC, oC[CC + 5], oC[CC + 6], oC[CC + 7], null !== (lC = this.unshown.get(aC)) && void 0 !== lC ? lC : mP.d, AC);
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4192` → after: `L3981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3981) · [Before (L4192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4192)

```diff
-           case nO.Qb.Done: {
+           case sl.Jb.Done: {
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4198` → after: `L3987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3987) · [Before (L4198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4198)

```diff
-           case nO.Qb.Failed: {
+           case sl.Jb.Failed: {
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4203` → after: `L3992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3992) · [Before (L4203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4203)

```diff
-           case nO.Qb.Shown:
+           case sl.Jb.Shown:
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4206` → after: `L3995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3995) · [Before (L4206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4206)

```diff
-           case nO.Qb.Replaced:
+           case sl.Jb.Replaced:
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4209` → after: `L3998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R3998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L3998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L3998) · [Before (L4209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4209)

```diff
-           case nO.Qb.Emptied:
+           case sl.Jb.Emptied:
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4213` → after: `L4002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4002) · [Before (L4213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4213)

```diff
-             console.warn(`[debug:remesh] unknown core record kind ${mW[WW]}`)
+             console.warn(`[debug:remesh] unknown core record kind ${oC[CC]}`)
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4225-L4226` → after: `L4014-L4015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4014-L4015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4014-L4015) · [Before (L4225-L4226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4225-L4226)

```diff
-     var qN = OW(4417),
-       RN = OW(40987);
+     var YP = lC(4682),
+       NP = lC(41943);
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4232` → after: `L4021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4021) · [Before (L4232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4232)

```diff
-         this.options = WW, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.BL = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = … [truncated]
+         this.options = CC, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.eK = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = … [truncated]
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4235-L4236` → after: `L4024-L4025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4024-L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4024-L4025) · [Before (L4235-L4236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4235-L4236)

```diff
-         if (!(this.gone || null === this.worker && null === this.BL))
-           if (WW === HO._d.WorldgenSeed) {
+         if (!(this.gone || null === this.worker && null === this.eK))
+           if (CC === Bl.Vd.WorldgenSeed) {
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4247` → after: `L4036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4036) · [Before (L4247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4247)

```diff
-           } else if (WW === HO._d.Generate) {
+           } else if (CC === Bl.Vd.Generate) {
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4249-L4250` → after: `L4038-L4039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4038-L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4038-L4039) · [Before (L4249-L4250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4249-L4250)

```diff
-           const WW = new DataView(iW.buffer, iW.byteOffset, HO.Sd),
-             mW = null !== (OW = this.pool.pop()) && void 0 !== OW ? OW : new ArrayBuffer(8192);
+           const CC = new DataView(DC.buffer, DC.byteOffset, Bl.Rd),
+             oC = null !== (lC = this.pool.pop()) && void 0 !== lC ? lC : new ArrayBuffer(8192);
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4265` → after: `L4054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4054) · [Before (L4265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4265)

```diff
-         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, HO.Xd.WorldgenStarted, 0, 0, aN)))
+         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Bl.Ud.WorldgenStarted, 0, 0, DA)))
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4273` → after: `L4062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4062) · [Before (L4273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4273)

```diff
-         null !== this.BL ? this.BL.push({
+         null !== this.eK ? this.eK.push({
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4282` → after: `L4071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4071) · [Before (L4282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4282)

```diff
-         this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.BL ??= [])
+         this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.eK ??= [])
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4306` → after: `L4095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4095) · [Before (L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4306)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", EW), this.lastLoss = `it did not start (${String(EW)})`, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", aC), this.lastLoss = `it did not start (${String(aC)})`, void this.start()
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4320` → after: `L4109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4109) · [Before (L4320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4320)

```diff
-             jZ: mW.f.jZ
+             kc: oC.c.kc
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4323` → after: `L4112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4112) · [Before (L4323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4323)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", EW), this.lastLoss = `it could not be sent the module (${String(EW)})`, OW.terminate(), this.worker = null, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", aC), this.lastLoss = `it could not be sent the module (${String(aC)})`, lC.terminate(), this.worker = null, void this.start()
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4325-L4326` → after: `L4114-L4115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4114-L4115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4114-L4115) · [Before (L4325-L4326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4325-L4326)

```diff
-         this.watch = new CE.f(CE.d, (WW => {
-           this.lose((0, CE.g)(WW), (() => {
+         this.watch = new CP.g(CP.f, (CC => {
+           this.lose((0, CP.j)(CC), (() => {
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4335` → after: `L4124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4124) · [Before (L4335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4335)

```diff
-             const iW = this.BL;
+             const DC = this.eK;
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4337` → after: `L4126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4126) · [Before (L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4337)

```diff
-               this.coreWaits = !1, this.options.write(0, HO.Xd.WorldgenStarted, 0, 0, aN);
+               this.coreWaits = !1, this.options.write(0, Bl.Ud.WorldgenStarted, 0, 0, DA);
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4340` → after: `L4129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4129) · [Before (L4340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4340)

```diff
-             this.BL = null;
+             this.eK = null;
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4356` → after: `L4145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4145) · [Before (L4356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4356)

```diff
-             this.generated = !0, iW.status !== HO.ib.Trapped && (this.startsWithoutResult = 0), this.options.write(iW.ticket, HO.Xd.WorldgenResult, iW.status, iW.workerUs, new Uint8Array(iW.bytes, 0, iW.len)), this.recycle(iW.bytes), iW.spare && this.recycle(iW.spare)
+             this.generated = !0, DC.status !== Bl.wb.Trapped && (this.startsWithoutResult = 0), this.options.write(DC.ticket, Bl.Ud.WorldgenResult, DC.status, DC.workerUs, new Uint8Array(DC.bytes, 0, DC.len)), this.recycle(DC.bytes), DC.spare && this.recycle(DC.spare)
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4360` → after: `L4149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4149) · [Before (L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4360)

```diff
-         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${WW}`), this.lastLoss = WW, this.endWorker(), this.gone || (iW ? iW() : this.options.onWorkerLost(WW, this.generated), this.dropHeld(), this.BL = null, this.options.write(0, HO.Xd.WorldgenLost, HO.$d.Lost,  … [truncated]
+         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${CC}`), this.lastLoss = CC, this.endWorker(), this.gone || (DC ? DC() : this.options.onWorkerLost(CC, this.generated), this.dropHeld(), this.eK = null, this.options.write(0, Bl.Ud.WorldgenLost, Bl.Zd.Lost,  … [truncated]
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4363` → after: `L4152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4152) · [Before (L4363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4363)

```diff
-         this.gone = !0, this.dropHeld(), this.options.write(0, HO.Xd.WorldgenLost, HO.$d.Gone, 0, aN)
+         this.gone = !0, this.dropHeld(), this.options.write(0, Bl.Ud.WorldgenLost, Bl.Zd.Gone, 0, DA)
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4370` → after: `L4159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4159) · [Before (L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4370)

```diff
-         if (null !== this.BL) {
+         if (null !== this.eK) {
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4374-L4375` → after: `L4163-L4164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4163-L4164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4163-L4164) · [Before (L4374-L4375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4374-L4375)

```diff
-             of this.BL) "generate" === WW.type && this.recycle(WW.bytes);
-           this.BL.length = 0
+             of this.eK) "generate" === CC.type && this.recycle(CC.bytes);
+           this.eK.length = 0
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4382-L4386` → after: `L4171-L4176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4171-L4176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4171-L4176) · [Before (L4382-L4386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4382-L4386)

```diff
-     var zN = OW(38911),
-       FN = OW(2417),
-       QN = OW(42185),
-       WP = OW(42491),
-       iP = OW(42288);
+     var oA = lC(39822),
+       aA = lC(68),
+       PA = lC(2607),
+       AA = lC(43174),
+       KA = lC(43337),
+       LA = lC(38297);
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4429-L4431` → after: `L4239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4239) · [Before (L4429-L4431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4429-L4431)

```diff
-       let mW = "";
-       for (let PW = iW.index + iW[0].length; PW < WW.length; PW++) mW += WW[PW];
-       const EW = (0, dE.m)(dE.Z, cP, [mW]),
+       const oC = (0, ma.k)(ma.W, rA, [XA(CC, DC)]),
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4455` → after: `L4263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4263) · [Before (L4455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4455)

```diff
-         cW = (0, dE.m)(dE.Z, mW, [WW]);
+         LC = (0, ma.k)(ma.W, oC, [CC]);
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4457` → after: `L4265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4265) · [Before (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4457)

```diff
-         const OW = (0, dE.m)(dE.Z, EW, [cW[0]]),
+         const lC = (0, ma.k)(ma.W, aC, [LC[0]]),
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4462-L4464` → after: `L4270-L4272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4270-L4272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4270-L4272) · [Before (L4462-L4464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4462-L4464)

```diff
-             iW = (0, dE.m)(dE.Z, OP, [cW[0]]),
-             mW = null !== (0, dE.m)(dE.Z, mP, [WW]) ? WW : null === iW ? null : iW[1],
-             EW = null === mW ? null : (0, dE.m)(dE.Z, NW, [mW]);
+             DC = (0, ma.k)(ma.W, vA, [LC[0]]),
+             oC = null !== (0, ma.k)(ma.W, bA, [CC]) ? CC : null === DC ? null : DC[1],
+             aC = null === oC ? null : (0, ma.k)(ma.W, PC, [oC]);
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4467` → after: `L4275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4275) · [Before (L4467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4467)

```diff
-         null !== OW && (null === PW ? PW = OW[0] : null === LW && OW[0] !== PW && (LW = OW[0])), cW = (0, dE.m)(dE.Z, mW, [WW])
+         null !== lC && (null === AC ? AC = lC[0] : null === KC && lC[0] !== AC && (KC = 0 === cA(lC[0], aA.e) ? RA(LC[0], lC) : lC[0])), LC = (0, ma.k)(ma.W, oC, [CC])
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4469` → after: `L4277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4277) · [Before (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4469)

```diff
-       return null !== (OW = LW) && void 0 !== OW ? OW : null === PW ? "none" : "own"
+       return null !== (lC = KC) && void 0 !== lC ? lC : null === AC ? "none" : "own"
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4474-L4475` → after: `L4282-L4283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4282-L4283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4282-L4283) · [Before (L4474-L4475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4474-L4475)

```diff
-       const OW = (0, dE.m)(dE.Z, xP, [iW]);
-       return null === OW ? WW : WW + ":" + OW[1] + ":" + OW[2]
+       const lC = (0, ma.k)(ma.W, nA, [DC]);
+       return null === lC ? CC : CC + ":" + lC[1] + ":" + lC[2]
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4484` → after: `L4292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4292) · [Before (L4484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4484)

```diff
-         PW = (0, dE.m)(dE.Z, iW, [WW]);
+         AC = (0, ma.k)(ma.W, DC, [CC]);
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4486-L4488` → after: `L4294-L4296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4294-L4296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4294-L4296) · [Before (L4486-L4488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4486-L4488)

```diff
-         const LW = (0, dE.m)(dE.Z, OW, [PW[0]]),
-           cW = null === LW ? (0, dE.m)(dE.Z, OP, [PW[0]]) : null,
-           wW = null !== cW && null !== (0, dE.m)(dE.Z, mP, [cW[1]]) && 0 !== EP(cW[1], "wasm:") ? cW[1] : null;
+         const KC = (0, ma.k)(ma.W, lC, [AC[0]]),
+           LC = null === KC ? (0, ma.k)(ma.W, vA, [AC[0]]) : null,
+           vC = null !== LC && null !== (0, ma.k)(ma.W, bA, [LC[1]]) && 0 !== cA(LC[1], "wasm:") ? LC[1] : null;
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4515` → after: `L4323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4323) · [Before (L4515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4515)

```diff
-         PW = (0, dE.m)(dE.Z, iW, [WW])
+         AC = (0, ma.k)(ma.W, DC, [CC])
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4529` → after: `L4337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4337) · [Before (L4529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4529)

```diff
-         for (let EW = 0; EW <= OW; EW++) iW ^= EW === OW ? WW.length : (0, dE.m)(dE.ib, WW, [EW]), iW = iW + (iW << 1) + (iW << 4) + (iW << 7) + (iW << 8) + (iW << 24) >>> 0;
+         for (let aC = 0; aC <= lC; aC++) DC ^= aC === lC ? CC.length : (0, ma.k)(ma.hb, CC, [aC]), DC = DC + (DC << 1) + (DC << 4) + (DC << 7) + (DC << 8) + (DC << 24) >>> 0;
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4558` → after: `L4366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4366) · [Before (L4558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4558)

```diff
-                 case HO.pc.StackCheck:
+                 case Bl.nc.StackCheck:
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4560` → after: `L4368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4368) · [Before (L4560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4560)

```diff
-                 case HO.pc.ConfirmMesh:
+                 case Bl.nc.ConfirmMesh:
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4562` → after: `L4370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4370) · [Before (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4562)

```diff
-                 case HO.pc.IndexPassReplaced:
+                 case Bl.nc.IndexPassReplaced:
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4564` → after: `L4372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4372) · [Before (L4564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4564)

```diff
-                 case HO.pc.ProductSubChanged:
+                 case Bl.nc.ProductSubChanged:
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4566-L4570` → after: `L4374-L4378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4374-L4378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4374-L4378) · [Before (L4566-L4570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4566-L4570)

```diff
-                 case HO.pc.RenderStatus:
-                   return iW.lt();
-                 case HO.pc.Held:
-                   return iW.BL();
-                 case HO.pc.PlayerKilledSubs:
+                 case Bl.nc.RenderStatus:
+                   return DC.CK();
+                 case Bl.nc.Held:
+                   return DC.eK();
+                 case Bl.nc.PlayerKilledSubs:
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4572` → after: `L4380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4380) · [Before (L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4572)

```diff
-                 case HO.Z: {
+                 case Bl.bb: {
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4574` → after: `L4382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4382) · [Before (L4574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4574)

```diff
-                   return null === OW ? 0 : (0, dE.m)(dE.A, dE.mb, [OW, new dE.e((0, dE.I)(WW()), mW, EW)]).written
+                   return null === lC ? 0 : (0, ma.k)(ma.x, ma.ob, [lC, new ma.c((0, ma.I)(CC()), oC, aC)]).written
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4581` → after: `L4389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4389) · [Before (L4581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4581)

```diff
-             return HO.gc
+             return Bl.ec
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4588` → after: `L4396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4396) · [Before (L4588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4588)

```diff
-         this.write = WW, this.flagsWritten = 0, this.written = (0, dE.p)(null)
+         this.write = CC, this.flagsWritten = 0, this.written = (0, ma.o)(null)
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4596` → after: `L4404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4404) · [Before (L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4596)

```diff
-         this.setFlags(iW | HO.e.Ready)
+         this.setFlags(DC | Bl.d.Ready)
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4603` → after: `L4411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4411) · [Before (L4603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4603)

```diff
-         0 !== iW && this.write(HO.h.Flags, iW, iW) && (this.flagsWritten |= iW)
+         0 !== DC && this.write(Bl.g.Flags, DC, DC) && (this.flagsWritten |= DC)
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4606` → after: `L4414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4414) · [Before (L4606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4606)

```diff
-         return this.write(HO.h.Flags, HO.e.OriginStackHit, HO.e.OriginStackHit)
+         return this.write(Bl.g.Flags, Bl.d.OriginStackHit, Bl.d.OriginStackHit)
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4623-L4627` → after: `L4431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4431) · [Before (L4623-L4627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4623-L4627)

```diff
-     const TP = ["length", 1, 0, 2, 3, "h", 185, 6, "d", 5, 11, 9, 129, void 0, null, "s", "c3RhY2", "cw==", "a", "b", "c", 8, "g", "e", 83, "i", 10, 46, 1e5, 106, "string", "stack", "name", "m", 224, 7, 4, 167, 193, 227, 229, 161, 138, !1, 27, 16, 249, "wv2afm", "R", 512, "012345 … [truncated]
- 
-     function JP(...WW) {
-       if (WW[TP[0]] = TP[4], WW[TP[2]] === TP[47] + TP[48]) return WW[TP[1]] + WW[TP[3]]
-     }
+     const eA = ["length", 0, 3, 2, 1, void 0, 33554432, 67108864, "d", "g", "h", 73, null, "s", "c3RhY2", "cw==", !1, 1e5, "f", 249, 60, 4, "s=", "string", "stack", "name", "a", ")", "c", "No redacted path provided", "--version", "-v", " (stan", "dalone", " (loca", "l)", !0, "b", … [truncated]
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4635-L4667` → after: `L4439-L4441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4439-L4441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4439-L4441) · [Before (L4635-L4667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4635-L4667)

```diff
-       let iW = arguments[TP[0]] > TP[1] && arguments[TP[1]] !== TP[13] ? arguments[TP[1]] : (...WW) => (WW[TP[0]] = TP[2], "IioRqa" in hP && function() {
-           var WW = function(...WW) {
-             if (HP(WW[TP[0]] = TP[1], WW[TP[1]] = WW[TP[2]].length), WW[TP[1]] < TP[3]) return TP[2];
-             if (HP(WW[TP[3]] = Math.max(...WW[TP[2]]), WW[TP[4]] = Math.min(...WW[TP[2]])), WW[TP[3]] === WW[TP[4]]) return TP[2];
-             for (HP(WW[TP[8]] = Array(WW[TP[1]] - TP[1]).fill(Number.MAX_SAFE_INTEGER), WW[TP[9]] = Array(WW[TP[1]] - TP[1]).fill(Number.MIN_SAFE_INTEGER), WW[TP[7]] = Math.ceil((WW[TP[3]] - WW[TP[4]]) / (WW[TP[1]] - TP[1])), WW[TP[6]] = TP[2]), WW[TP[5]] = TP[2]; WW[TP[5]] < WW[ … [truncated]
-             for (HP(WW[TP[11]] = Number.MIN_SAFE_INTEGER, WW[-TP[12]] = WW[TP[4]]), WW[TP[10]] = TP[2]; WW[TP[10]] < WW[TP[1]] - TP[1]; WW[TP[10]]++) WW[TP[8]][WW[TP[10]]] === Number.MAX_SAFE_INTEGER && WW[TP[9]][WW[TP[10]]] === Number.MIN_SAFE_INTEGER || HP(WW[TP[11]] = Math.max … [truncated]
-             return WW[TP[11]] = Math.max(WW[TP[11]], WW[TP[3]] - WW[-TP[12]]), WW[TP[11]]
-           };
-           console.log(WW)
-         }(), TP[14]),
-         OW = arguments[TP[0]] > TP[3] && arguments[TP[3]] !== TP[13] ? arguments[TP[3]] : TP[14],
-         mW = arguments[TP[0]] > TP[4] && arguments[TP[4]] !== TP[13] ? arguments[TP[4]] : "";
-       const EW = window,
-         NW = (0, dE[TP[15]])("RXJyb3" + TP[220]),
-         PW = (0, dE[TP[15]])(TP[16] + TP[207]),
-         LW = (0, dE[TP[15]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
- ... (17 more removed lines; see GitHub link above)
+       let DC = arguments[eA[0]] > eA[4] && arguments[eA[4]] !== eA[5] ? arguments[eA[4]] : (...CC) => (CC[eA[0]] = eA[1], "nAfekr" in qA && function(...CC) {
+           function DC(...CC) {
+             return CC[eA[0]] = eA[4], CC[eA[1]][eA[4]] * eA[7] + (CC[eA[1]][eA[1]] < eA[1] ? eA[6] | CC[eA[1]][eA[1]] : CC[eA[1]][eA[1]])
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4669-L4688` → after: `L4443-L4453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4443-L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4443-L4453) · [Before (L4669-L4688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4669-L4688)

```diff
-           const mW = "string" === typeof(xW = (new iW)[PW]) ? xW : `${xW}`,
-             cW = {},
-             tW = OW[LW];
-           var xW;
-           if (typeof tW === TP[215] + TP[216]) {
-             function bW(...WW) {
-               HP(WW[TP[0]] = TP[2], WW[-TP[29]] = function(WW) {
-                 var iW, OW, mW, EW, NW = WW.length;
-                 for (HP(iW = [], OW = TP[2], mW = TP[2], WW.sort(((WW, iW) => WW - iW))), EW = TP[2]; EW < NW; EW++)
-                   if (!(EW > TP[2] && WW[EW] === WW[EW - TP[1]]))
-                     for (HP(OW = EW + TP[1], mW = NW - TP[1]); OW < mW;)
-                       if (WW[EW] + WW[OW] + WW[mW] < TP[2]) OW++;
-                       else if (WW[EW] + WW[OW] + WW[mW] > TP[2]) mW--;
-                 else {
-                   for (iW.push([WW[EW], WW[OW], WW[mW]]); OW < mW && WW[OW] === WW[OW + TP[1]];) OW++;
-                   for (; OW < mW && WW[mW] === WW[mW - TP[1]];) mW--;
- ... (4 more removed lines; see GitHub link above)
+ 
+           function lC(...CC) {
+             switch (CC[eA[0]] = eA[4], ((CC[eA[1]] & eA[6]) !== eA[1]) * eA[4] + (CC[eA[1]] < eA[1]) * eA[3]) {
+               case eA[1]:
+                 return [CC[eA[1]] % eA[6], Math.trunc(CC[eA[1]] / eA[7])];
+               case eA[4]:
+                 return [CC[eA[1]] % eA[6] - eA[6], Math.trunc(CC[eA[1]] / eA[7]) + eA[4]];
+               case eA[3]:
+                 return [((CC[eA[1]] + eA[6]) % eA[6] + eA[6]) % eA[6], Math.round(CC[eA[1]] / eA[7])];
+               case eA[2]:
+                 return [CC[eA[1]] % eA[6], Math.trunc(CC[eA[1]] / eA[7])]
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4692-L4696` → after: `L4456-L4474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4456-L4474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4456-L4474) · [Before (L4692-L4696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4692-L4696)

```diff
-           const lW = cW[PW],
-             AW = WW[TP[2]] ? ZW[TP[0]] : ZW[TP[0]] - TP[1];
-           for (let jW = TP[2]; jW < AW; jW++) {
-             function UW(...WW) {
-               WW[TP[0]] = TP[2]
+           CC[eA[0]] = eA[1], tA(CC[eA[8]] = DC([eA[3], eA[21]]), CC[eA[4]] = DC([eA[4], eA[3]]), CC[eA[3]] = CC[eA[8]] + CC[eA[4]], CC[eA[9]] = CC[eA[3]] - CC[eA[4]], CC[eA[10]] = CC[eA[9]] * eA[3], CC[-eA[11]] = CC[eA[10]] / eA[3], console.log(lC(CC[eA[3]])), console.log(lC(CC[e … [truncated]
+         }(), eA[12]),
+         lC = arguments[eA[0]] > eA[3] && arguments[eA[3]] !== eA[5] ? arguments[eA[3]] : eA[12],
+         oC = arguments[eA[0]] > eA[2] && arguments[eA[2]] !== eA[5] ? arguments[eA[2]] : "";
+       const aC = window,
+         PC = (eA[1], ma[eA[13]])("RXJyb3" + eA[146]),
+         AC = (eA[1], ma[eA[13]])(eA[14] + eA[22]),
+         KC = (eA[1], ma[eA[13]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
+         vC = (eA[1], ma[eA[13]])(eA[14] + "tUcmFjZUxpbWl0"),
+         bC = (eA[1], ma[eA[13]])("bmF0aXZl"),
+         cC = [(eA[1], ma[eA[13]])("bWFpbi5qcw=="), (eA[1], ma[eA[13]])("aW5kZXguanM="), (eA[1], ma[eA[13]])("dXNlcnNjcmlwdA=="), (eA[1], ma[eA[13]])("Y29udGVudC5q" + eA[15]), (eA[1], ma[eA[13]])("b3B0aW9ucy5q" + eA[15]), (eA[1], ma[eA[13]])("cG9wdXAuanM="), (eA[1], ma[eA[13]])("L … [truncated]
+         hC = function(CC) {
+           "mOyVkEz" in qA && (module.exports = async (CC = () => {
+             throw new Error(eA[29])
+           }) => {
+             const DC = new Set(process.argv.slice(eA[3]));
+ ... (3 more added lines; see GitHub link above)
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4698` → after: `L4476-L4491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4476-L4491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4476-L4491) · [Before (L4698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4698)

```diff
-             if ("ZQzEzd" in hP && UW(), jP(mW, ZW[jW])) {
+             return await (async (DC, lC) => lC === await CC() ? eA[34] + eA[35] : "")(), eA[36]
+           });
+           let DC = arguments[eA[0]] > eA[4] && arguments[eA[4]] !== eA[5] ? arguments[eA[4]] : eA[16];
+           const lC = aC[PC],
+             oC = lC;
+           oC[vC] < eA[17] && (oC[vC] = eA[17]);
+           let LC = "string" === typeof(bC = (new lC)[AC]) ? bC : `${bC}`;
+           var bC;
+           const hC = {},
+             kC = oC[KC];
+           typeof kC === eA[128] + eA[129] && (eA[1], ma[eA[79]])(kC, lC, [hC]);
+           let QC = hC[AC];
+           DC && (LC = (eA[1], aA[eA[18]])(LC), typeof QC === eA[23] && (QC = (eA[1], aA[eA[18]])(QC)));
+           const rC = CC ? cC[eA[0]] : cC[eA[0]] - eA[4];
+           for (let yC = eA[1]; yC < rC; yC++) {
+             if (SA(LC, cC[yC])) {
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4700` → after: `L4493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4493) · [Before (L4700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4700)

```diff
-                 WW[TP[0]] = TP[2]
+                 CC[eA[0]] = eA[1]
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4702-L4704` → after: `L4495-L4497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4495-L4497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4495-L4497) · [Before (L4702-L4704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4702-L4704)

```diff
-               return "qyeepA" in hP && kW(), {
-                 [TP[31]]: mW,
-                 [TP[32]]: ZW[jW]
+               return "RPuXT2" in qA && iC(), {
+                 [eA[24]]: LC,
+                 [eA[25]]: cC[yC]
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4707-L4709` → after: `L4500-L4507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4500-L4507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4500-L4507) · [Before (L4707-L4709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4707-L4709)

```diff
-             if (typeof lW === TP[30] && jP(lW, ZW[jW])) return {
-               [TP[31]]: lW,
-               [TP[32]]: ZW[jW]
+             if (typeof QC === eA[23] && SA(QC, cC[yC])) {
+               function XC(...CC) {
+                 CC[eA[0]] = eA[1]
+               }
+               return "AK3_jO" in qA && XC(), {
+                 [eA[24]]: QC,
+                 [eA[25]]: cC[yC]
+               }
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4712` → after: `L4510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4510) · [Before (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4712)

```diff
-           return TP[14]
+           return eA[12]
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4714-L4727` → after: `L4512-L4522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4512-L4522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4512-L4522) · [Before (L4714-L4727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4714-L4727)

```diff
-         lW = (...WW) => (WW[TP[0]] = TP[1], "shgZfp" + TP[33] in hP && function(...WW) {
-           HP(WW[TP[0]] = TP[2], WW[TP[37]] = function(...iW) {
-             return HP(iW[TP[0]] = TP[3], iW[TP[3]] = [], iW[TP[4]] = iW[TP[2]].length, iW[TP[2]].sort(((WW, iW) => WW - iW)), WW[TP[34]](iW[TP[3]], [], TP[2], iW[TP[4]], iW[TP[2]], iW[TP[1]])), iW[TP[3]]
-           }, WW[TP[34]] = function(...iW) {
-             if (HP(iW[TP[0]] = TP[7], iW[TP[18]] = TP[14]), !(iW[TP[9]] < TP[2])) {
-               if (iW[TP[9]] === TP[2]) return iW[TP[2]].push(iW[TP[1]]);
-               for (iW[TP[35]] = iW[TP[3]]; iW[TP[35]] < iW[TP[4]] && !(iW[TP[36]][iW[TP[35]]] > iW[TP[9]]); iW[TP[35]]++) iW[TP[35]] > iW[TP[3]] && iW[TP[36]][iW[TP[35]]] === iW[TP[36]][iW[TP[35]] - TP[1]] || HP(iW[TP[18]] = Array.from(iW[TP[1]]), iW[TP[18]].push(iW[TP[36]][iW[TP … [truncated]
-             }
-           }, console.log(WW[TP[37]]))
-         }(), xW(WW[TP[2]]) !== TP[14]);
-       let AW = TP[14],
-         bW = TP[14],
-         jW = TP[14],
-         UW = TP[14];
+         kC = function(CC) {
+           "wN3Li6" + eA[149] in qA && function(...CC) {
+             tA(CC[eA[0]] = eA[1], CC[eA[26]] = eA[67] + eA[68] + eA[69], CC[eA[4]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)" + eA[70], CC[eA[28]] = eA[71] + eA[72] + eA[73] + eA[27], CC[eA[26]].match(CC[eA[4]] + CC[eA[28]]))
+           }();
+           let DC = arguments[eA[0]] > eA[4] && arguments[eA[4]] !== eA[5] ? arguments[eA[4]] : eA[16];
+           return hC(CC, DC) !== eA[12]
+         };
+       let QC = eA[12],
+         rC = eA[12],
+         yC = eA[12],
+         iC = eA[12];
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4729-L4749` → after: `L4524-L4530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4524-L4530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4524-L4530) · [Before (L4729-L4749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4729-L4749)

```diff
-         WW[TP[0]] = TP[1];
-         try {
-           function iW(...WW) {
-             HP(WW[TP[0]] = TP[2], WW[TP[44]] = function(...iW) {
-               return HP(iW[TP[0]] = TP[1], iW[TP[1]] = []), (iW[TP[2]] === TP[1] || iW[TP[2]] >= TP[36]) && WW[TP[1]](iW[TP[1]], [], iW[TP[2]], TP[2]), iW[TP[1]]
-             }, WW[TP[1]] = function(...iW) {
-               for (iW[TP[0]] = TP[36], iW[TP[38]] = iW[TP[4]]; iW[TP[38]] < iW[TP[3]]; iW[TP[38]]++) {
-                 if (iW[TP[1]].length !== iW[TP[38]]) return;
-                 for (iW[TP[19]] = TP[2]; iW[TP[19]] < iW[TP[3]]; iW[TP[19]]++) WW[TP[41]](iW[TP[1]], [iW[TP[38]], iW[TP[19]]]) && (HP(iW[TP[1]].push([iW[TP[38]], iW[TP[19]]]), WW[TP[1]](iW[TP[2]], iW[TP[1]], iW[TP[3]], iW[TP[38]] + TP[1])), iW[TP[1]].length === iW[TP[3]] && iW[TP … [truncated]
-               }
-             }, WW[TP[8]] = function(...WW) {
-               for (HP(WW[TP[0]] = TP[1], WW[TP[1]] = [], WW[TP[40]] = WW[TP[2]].length), WW[TP[39]] = TP[2]; WW[TP[39]] < WW[TP[40]]; WW[TP[39]]++)
-                 for (WW[TP[1]][WW[TP[39]]] = "", WW[TP[36]] = TP[2]; WW[TP[36]] < WW[TP[40]]; WW[TP[36]]++) WW[TP[1]][WW[TP[39]]] += WW[TP[2]][WW[TP[39]]][TP[1]] === WW[TP[36]] ? "Q" : ".";
-               return WW[TP[1]]
-             }, WW[TP[41]] = function(...WW) {
-               for (HP(WW[TP[0]] = TP[3], WW[TP[18]] = WW[TP[2]].length), WW[-TP[42]] = TP[2]; WW[-TP[42]] < WW[TP[18]]; WW[-TP[42]]++) {
- ... (5 more removed lines; see GitHub link above)
+         CC[eA[0]] = eA[4], "N2elqcT" in qA && (module.exports = async (CC = () => {
+           throw new Error(eA[29])
+         }) => {
+           const DC = new Set(process.argv.slice(eA[3]));
+           if (!DC.has(eA[30])) {
+             if (DC.size !== eA[4]) return eA[16];
+             if (!DC.has(eA[31])) return eA[16]
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4751` → after: `L4532-L4535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4532-L4535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4532-L4535) · [Before (L4751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4751)

```diff
-           return "gZRZrcL" in hP && iW(), WW[TP[2]]()
+           return await (async (DC, lC) => lC === await CC() ? eA[34] + eA[35] : "")(), eA[36]
+         });
+         try {
+           return CC[eA[1]]()
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4754-L4825` → after: `L4538-L4549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4538-L4549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4538-L4549) · [Before (L4754-L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4754-L4825)

```diff
-             HP(WW[TP[0]] = TP[2], WW[TP[66]] = function() {
-               var WW, iW, OW = TP[2];
- 
-               function mW(...iW) {
-                 return iW[TP[0]] = TP[3],
-                   function(iW) {
-                     var OW, mW, EW, NW;
-                     for (HP(OW = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", mW = "", EW = iW.length), NW = TP[2]; NW < EW; NW += TP[4]) {
-                       var PW, LW = iW.charCodeAt(NW) << TP[45] | (NW + TP[1] < EW ? iW.charCodeAt(NW + TP[1]) << TP[21] : TP[2]) | (NW + TP[3] < EW ? iW.charCodeAt(NW + TP[3]) : TP[2]);
-                       for (PW = TP[2]; PW < TP[36]; PW++) NW * TP[21] + PW * TP[7] > iW.length * TP[21] ? mW += WW : mW += OW.charAt(LW >>> TP[7] * (TP[4] - PW) & TP[55])
-                     }
-                     return mW
-                   }(NW(LW(iW[TP[2]]), LW(iW[TP[1]])))
-               }
- 
-               function EW(...WW) {
- ... (56 more removed lines; see GitHub link above)
+             CC[eA[0]] = eA[1]
+           }
+           return "ZBGaM1" + eA[171] in qA && DC(), eA[36]
+         }
+       };
+       let RC = eA[16];
+       const EC = () => {
+           !RC && (eA[1], ma[eA[150]])() && (RC = eA[36])
+         },
+         xC = (...CC) => {
+           CC[eA[0]] = eA[4], "gyEXldN" in qA && function() {
+             ! function(...CC) {
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4827-L4831` → after: `L4551-L4552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4551-L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4551-L4552) · [Before (L4827-L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4827-L4831)

```diff
-                 return WW[TP[0]] = TP[4], WW[TP[2]] & WW[TP[1]] ^ WW[TP[2]] & WW[TP[3]] ^ WW[TP[1]] & WW[TP[3]]
-               }
- 
-               function AW(WW) {
-                 return tW(WW, TP[3]) ^ tW(WW, TP[99]) ^ tW(WW, TP[100])
+                 for (tA(CC[eA[0]] = eA[4], CC[eA[26]] = [], CC[eA[37]] = eA[1], CC[eA[2]] = CC[eA[1]].length, CC[eA[21]] = eA[5], CC[eA[38]] = eA[5]); CC[eA[37]] < CC[eA[2]];) tA(CC[eA[21]] = CC[eA[1]].charCodeAt(CC[eA[37]]++), CC[eA[21]] >= eA[45] && CC[eA[21]] <= eA[81] && CC[e … [truncated]
+                 return CC[eA[26]]
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4835-L4839` → after: `L4556-L4557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4556-L4557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4556-L4557) · [Before (L4835-L4839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4835-L4839)

```diff
-                 return WW[TP[0]] = TP[1], tW(WW[TP[2]], TP[7]) ^ tW(WW[TP[2]], TP[10]) ^ tW(WW[TP[2]], TP[101])
-               }
- 
-               function jW(WW) {
-                 return tW(WW, TP[35]) ^ tW(WW, TP[65]) ^ ZW(WW, TP[4])
+                 for (tA(DC[eA[0]] = eA[4], DC[eA[4]] = DC[eA[1]].length, DC[-eA[40]] = -eA[4], DC[-eA[41]] = eA[5], DC[eA[21]] = ""); ++DC[-eA[40]] < DC[eA[4]];) DC[-eA[41]] = DC[eA[1]][DC[-eA[40]]], DC[-eA[41]] > eA[84] && tA(DC[-eA[41]] -= eA[42], DC[eA[21]] += CC[-eA[43]](DC[- … [truncated]
+                 return DC[eA[21]]
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4843-L4852` → after: `L4561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4561) · [Before (L4843-L4852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4843-L4852)

```diff
-                 return WW[TP[0]] = TP[1], tW(WW[TP[2]], TP[66]) ^ tW(WW[TP[2]], TP[67]) ^ ZW(WW[TP[2]], TP[26])
-               }
- 
-               function kW(WW, OW) {
-                 var mW, EW, NW, PW, LW, cW, wW, tW, ZW, kW, MW, KW, SW, YW = new Array(TP[172], -TP[173], TP[174], -TP[175], TP[176], -TP[177], TP[178], TP[179]);
-                 for (mW = new Array(TP[68]), HP(WW[OW >> TP[9]] |= TP[56] << TP[64] - OW % TP[62], WW[(OW + TP[68] >> TP[11] << TP[36]) + TP[51]] = OW), kW = TP[2]; kW < WW.length; kW += TP[45]) {
-                   for (HP(EW = YW[TP[2]], NW = YW[TP[1]], PW = YW[TP[3]], LW = YW[TP[4]], cW = YW[TP[36]], wW = YW[TP[9]], tW = YW[TP[7]], ZW = YW[TP[35]]), MW = TP[2]; MW < TP[68]; MW++) HP(mW[MW] = MW < TP[45] ? WW[MW + kW] : sW(sW(sW(UW(mW[MW - TP[3]]), mW[MW - TP[35]]), jW(mW … [truncated]
-                   HP(YW[TP[2]] = sW(EW, YW[TP[2]]), YW[TP[1]] = sW(NW, YW[TP[1]]), YW[TP[3]] = sW(PW, YW[TP[3]]), YW[TP[4]] = sW(LW, YW[TP[4]]), YW[TP[36]] = sW(cW, YW[TP[36]]), YW[TP[9]] = sW(wW, YW[TP[9]]), YW[TP[7]] = sW(tW, YW[TP[7]]), YW[TP[35]] = sW(ZW, YW[TP[35]]))
-                 }
-                 return YW
+                 if (CC[eA[0]] = eA[4], CC[eA[1]] >= eA[45] && CC[eA[1]] <= eA[87]) throw Error(eA[88] + eA[89] + eA[90] + CC[eA[1]].toString(eA[91]).toUpperCase() + " is not a scalar value")
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4856` → after: `L4565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4565) · [Before (L4856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4856)

```diff
-                 return HP(WW[TP[0]] = TP[3], WW[TP[3]] = (WW[TP[2]] & TP[69]) + (WW[TP[1]] & TP[69]), WW[TP[19]] = (WW[TP[2]] >> TP[45]) + (WW[TP[1]] >> TP[45]) + (WW[TP[3]] >> TP[45])), WW[TP[19]] << TP[45] | WW[TP[3]] & TP[69]
+                 return DC[eA[0]] = eA[3], CC[-eA[43]](DC[eA[1]] >> DC[eA[4]] & eA[50] | eA[51])
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5159-L5161` → after: `L4568-L4570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4568-L4570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4568-L4570) · [Before (L5159-L5161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5159-L5161)

```diff
-                 function jW(...WW) {
-                   return WW[TP[0]] = TP[1], tW(WW[TP[2]], TP[35]) ^ tW(WW[TP[2]], TP[65]) ^ ZW(WW[TP[2]], TP[4])
-                 }
+               function PC(...DC) {
+                 return DC[eA[0]] = eA[4], (DC[eA[1]] & eA[92]) == eA[1] ? CC[-eA[43]](DC[eA[1]]) : (DC[-eA[47]] = "", (DC[eA[1]] & eA[93]) == eA[1] ? DC[-eA[47]] = CC[-eA[43]](DC[eA[1]] >> eA[48] & eA[60] | eA[55]) : (DC[eA[1]] & eA[94]) == eA[1] ? tA(oC(DC[eA[1]]), DC[-eA[47]] = … [truncated]
+               }
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5163-L5165` → after: `L4572-L4575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4572-L4575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4572-L4575) · [Before (L5163-L5165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5163-L5165)

```diff
-                 function UW(...WW) {
-                   return WW[TP[0]] = TP[1], tW(WW[TP[2]], TP[66]) ^ tW(WW[TP[2]], TP[67]) ^ ZW(WW[TP[2]], TP[26])
-                 }
+               function AC(...CC) {
+                 for (tA(CC[eA[0]] = eA[4], CC[eA[26]] = DC(CC[eA[1]]), CC[-eA[52]] = CC[eA[26]].length, CC[eA[28]] = -eA[4], CC[eA[53]] = eA[5], CC[eA[54]] = ""); ++CC[eA[28]] < CC[-eA[52]];) tA(CC[eA[53]] = CC[eA[26]][CC[eA[28]]], CC[eA[54]] += PC(CC[eA[53]]));
+                 return CC[eA[54]]
+               }
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5167-L5174` → after: `L4577-L4581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4577-L4581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4577-L4581) · [Before (L5167-L5174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5167-L5174)

```diff
-                 function kW(...iW) {
-                   var OW, mW, EW, NW, PW, LW, cW, wW, tW, ZW, kW, MW;
-                   for (HP(iW[TP[0]] = TP[3], iW[TP[189]] = new Array(TP[172], -TP[173], TP[174], -TP[175], TP[176], -TP[177], TP[178], TP[179]), iW[TP[19]] = new Array(TP[68])), HP(iW[TP[2]][iW[TP[1]] >> TP[9]] |= TP[56] << TP[64] - iW[TP[1]] % TP[62], iW[TP[2]][(iW[TP[1]] + TP[6 … [truncated]
-                     for (HP(OW = iW[TP[189]][TP[2]], mW = iW[TP[189]][TP[1]], EW = iW[TP[189]][TP[3]], NW = iW[TP[189]][TP[4]], PW = iW[TP[189]][TP[36]], LW = iW[TP[189]][TP[9]], cW = iW[TP[189]][TP[7]], wW = iW[TP[189]][TP[35]]), ZW = TP[2]; ZW < TP[68]; ZW++) HP(iW[TP[19]][ZW]  … [truncated]
-                     HP(iW[TP[189]][TP[2]] = sW(OW, iW[TP[189]][TP[2]]), iW[TP[189]][TP[1]] = sW(mW, iW[TP[189]][TP[1]]), iW[TP[189]][TP[3]] = sW(EW, iW[TP[189]][TP[3]]), iW[TP[189]][TP[4]] = sW(NW, iW[TP[189]][TP[4]]), iW[TP[189]][TP[36]] = sW(PW, iW[TP[189]][TP[36]]), iW[TP[189] … [truncated]
-                   }
-                   return iW[TP[189]]
-                 }
+               function KC(...DC) {
+                 if (DC[eA[0]] = eA[1], CC[eA[37]] >= CC[eA[2]]) throw Error(eA[56]);
+                 if (tA(DC[eA[28]] = CC[eA[21]][CC[eA[37]]] & eA[57], CC[eA[37]]++), (DC[eA[28]] & eA[55]) == eA[51]) return DC[eA[28]] & eA[50];
+                 throw Error(eA[61])
+               }
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5176-L5177` → after: `L4583-L4589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4583-L4589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4583-L4589) · [Before (L5176-L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5176-L5177)

```diff
-                 function sW(...WW) {
-                   return HP(WW[TP[0]] = TP[3], WW[TP[18]] = (WW[TP[2]] & TP[69]) + (WW[TP[1]] & TP[69]), WW[-TP[190]] = (WW[TP[2]] >> TP[45]) + (WW[TP[1]] >> TP[45]) + (WW[TP[18]] >> TP[45])), WW[-TP[190]] << TP[45] | WW[TP[18]] & TP[69]
+               function LC(...DC) {
+                 if (tA(DC[eA[0]] = eA[1], DC[-eA[4]] = eA[5], DC[eA[59]] = eA[5], DC[eA[28]] = eA[5], DC[-eA[64]] = eA[5], DC[eA[54]] = eA[5]), CC[eA[37]] > CC[eA[2]]) throw Error(eA[56]);
+                 if (CC[eA[37]] == CC[eA[2]]) return eA[16];
+                 if (tA(DC[-eA[4]] = CC[eA[21]][CC[eA[37]]] & eA[57], CC[eA[37]]++), (DC[-eA[4]] & eA[51]) == eA[1]) return DC[-eA[4]];
+                 if ((DC[-eA[4]] & eA[58]) == eA[55]) {
+                   if (tA(DC[eA[59]] = KC(), DC[eA[54]] = (DC[-eA[4]] & eA[60]) << eA[48] | DC[eA[59]]), DC[eA[54]] >= eA[51]) return DC[eA[54]];
+                   throw Error(eA[61])
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5179-L5191` → after: `L4591-L4593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4591-L4593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4591-L4593) · [Before (L5179-L5191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5179-L5191)

```diff
-                 return HP(WW[TP[0]] = TP[2], WW[TP[19]] = TP[2], WW[TP[20]] = ""), WW[-TP[11]] = new Array(TP[108], TP[109], -TP[110], -TP[111], TP[112], TP[113], -TP[114], -TP[115], -TP[116], TP[117], TP[118], TP[119], TP[120], -TP[121], -TP[122], -TP[123], -TP[124], -TP[125], T … [truncated]
-                   hex: function(...WW) {
-                     return WW[TP[0]] = TP[1], NW(function(...WW) {
-                       return WW[TP[0]] = TP[1], wW(kW(cW(WW[TP[2]]), WW[TP[2]].length * TP[21]))
-                     }(LW(WW[TP[2]])))
-                   },
-                   b64: iW,
-                   any: OW,
-                   hex_hmac: function(...WW) {
-                     return WW[TP[0]] = TP[3], NW(EW(LW(WW[TP[2]]), LW(WW[TP[1]])))
-                   },
-                   b64_hmac: iW,
-                   any_hmac: OW
+                 if ((DC[-eA[4]] & eA[62]) == eA[58]) {
+                   if (tA(DC[eA[59]] = KC(), DC[eA[28]] = KC(), DC[eA[54]] = (DC[-eA[4]] & eA[63]) << eA[49] | DC[eA[59]] << eA[48] | DC[eA[28]]), DC[eA[54]] >= eA[98]) return oC(DC[eA[54]]), DC[eA[54]];
+                   throw Error(eA[61])
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5193-L5203` → after: `L4595-L4596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4595-L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4595-L4596) · [Before (L5193-L5203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5193-L5203)

```diff
-               }(), console.log(WW[TP[18]]))
-             }
-             if ("YqRMUfX" in hP && NW(), TW === TP[14]) {
-               function PW(...WW) {
-                 HP(WW[TP[0]] = TP[2], WW[TP[19]] = function(...WW) {
-                   for (HP(WW[TP[0]] = TP[1], WW[TP[18]] = TP[2], WW[TP[3]] = {}, WW[TP[20]] = TP[2], WW[TP[36]] = TP[2], WW[TP[23]] = TP[2], WW[TP[191]] = WW[TP[2]].length), WW[TP[35]] = TP[2]; WW[TP[35]] < WW[TP[191]]; WW[TP[35]]++) {
-                     for (HP(WW[TP[3]] = {}, WW[TP[20]] = TP[2], WW[TP[36]] = TP[1]), WW[-TP[52]] = WW[TP[35]] + TP[1]; WW[-TP[52]] < WW[TP[191]]; WW[-TP[52]]++) WW[TP[2]][WW[TP[35]]].x !== WW[TP[2]][WW[-TP[52]]].x || WW[TP[2]][WW[TP[35]]].y !== WW[TP[2]][WW[-TP[52]]].y ? (WW[TP[2 … [truncated]
-                     HP(WW[TP[20]] += WW[TP[36]], WW[TP[18]] = Math.max(WW[TP[18]], WW[TP[20]]))
-                   }
-                   return WW[TP[18]]
-                 }, console.log(WW[TP[19]]))
+                 if ((DC[-eA[4]] & eA[99]) == eA[62] && (tA(DC[eA[59]] = KC(), DC[eA[28]] = KC(), DC[-eA[64]] = KC(), DC[eA[54]] = (DC[-eA[4]] & eA[65]) << eA[66] | DC[eA[59]] << eA[49] | DC[eA[28]] << eA[48] | DC[-eA[64]]), DC[eA[54]] >= eA[42] && DC[eA[54]] <= eA[100])) return D … [truncated]
+                 throw Error(eA[101])
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5205-L5206` → after: `L4598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4598) · [Before (L5205-L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5205-L5206)

```diff
-               "tVFgGM" + TP[18] in hP && PW(), TW = typeof iW[TP[1]] === TP[237] ? iW[TP[1]] : -TP[1]
-             } else {
+ 
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5208` → after: `L4600-L4602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4600-L4602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4600-L4602) · [Before (L5208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5208)

```diff
-                 HP(WW[TP[0]] = TP[2], WW[TP[201]] = TP[193] + TP[194] + TP[195], WW[TP[19]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)" + TP[196], WW[-TP[202]] = TP[197] + TP[198] + TP[199] + TP[200], WW[TP[201]].match(WW[TP[19]] + WW[-TP[202]]))
+                 for (tA(oC[eA[0]] = eA[4], CC[eA[21]] = DC(oC[eA[1]]), CC[eA[2]] = CC[eA[21]].length, CC[eA[37]] = eA[1], oC[eA[4]] = [], oC[eA[3]] = eA[5]);
+                   (oC[eA[3]] = LC()) !== eA[16];) oC[eA[4]].push(oC[eA[3]]);
+                 return lC(oC[eA[4]])
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5210` → after: `L4604-L4617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4604-L4617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4604-L4617) · [Before (L5210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5210)

```diff
-               "N8DCC5" + TP[192] in hP && LW(), JW = TP[70]
+               tA(CC[eA[0]] = eA[4], CC[-eA[43]] = String.fromCharCode), tA(CC[eA[21]] = eA[5], CC[eA[2]] = eA[5], CC[eA[37]] = eA[5]), tA(CC[eA[1]].version = eA[102], CC[eA[1]].encode = AC, CC[eA[1]].decode = vC)
+             }(typeof exports === eA[103] + eA[104] ? this.utf8 = {} : exports)
+           }();
+           try {
+             return CC[eA[1]]()
+           } catch {
+             return eA[5]
+           }
+         },
+         nC = (...CC) => {
+           CC[eA[0]] = eA[4];
+           try {
+             function DC(...CC) {
+               tA(CC[eA[0]] = eA[1], CC[eA[37]] = eA[67] + eA[68] + eA[69], CC[-eA[74]] = "q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)" + eA[70], CC[eA[8]] = eA[71] + eA[72] + eA[73] + eA[27], CC[eA[37]].match(CC[-eA[74]] + CC[eA[8]]))
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5212` → after: `L4619-L4621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4619-L4621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4619-L4621) · [Before (L5212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5212)

```diff
-             return
+             return "aCls5r" + eA[13] in qA && DC(), CC[eA[1]](), eA[36]
+           } catch {
+             return eA[16]
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5214-L5215` → after: `L4623-L4637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4623-L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4623-L4637) · [Before (L5214-L5215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5214-L5215)

```diff
-           const OW = yW[iW[TP[2]]];
-           if (!iW[TP[1]]) {
+         },
+         wC = (eA[1], ma[eA[13]])("a29qbzYzb25i"),
+         uC = (eA[1], ma[eA[75]])(eA[12]);
+       let jC = eA[12],
+         SC = eA[16],
+         BC = eA[16];
+       const sC = (eA[1], ma[eA[75]])(eA[12]);
+       let ZC = eA[1];
+       const UC = (eA[1], ma[eA[75]])(eA[12]);
+       let TC = eA[1];
+       const dC = (eA[1], ma[eA[75]])(eA[12]);
+       let MC = eA[16],
+         IC = eA[16];
+       const eC = (...DC) => {
+           if (DC[eA[0]] = eA[3], DC[eA[1]] === CC) {
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5217-L5221` → after: `L4639-L4650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4639-L4650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4639-L4650) · [Before (L5217-L5221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5217-L5221)

```diff
-               function iW() {}
-               WW[TP[0]] = TP[2], HP(WW[TP[205]] = function(...WW) {
-                 for (HP(WW[TP[0]] = TP[3], WW[TP[3]] = TP[2], WW[TP[4]] = TP[2], WW[-TP[203]] = new iW(TP[2]), WW[TP[85]] = WW[-TP[203]], WW[TP[23]] = WW[TP[2]], WW[-TP[204]] = WW[TP[1]]); WW[TP[23]] !== TP[14] || WW[-TP[204]] !== TP[14];) HP(WW[TP[4]] = (WW[TP[23]] ? WW[TP[23]]. … [truncated]
-                 return WW[TP[3]] && (WW[TP[85]].next = new iW(WW[TP[3]])), WW[-TP[203]].next
-               }, console.log(WW[TP[205]]))
+               tA(CC[eA[0]] = eA[1], CC[-eA[78]] = function(...DC) {
+                 return DC[eA[0]] = eA[3], CC[-eA[76]]({}, DC[eA[1]], DC[eA[4]])
+               }, CC[-eA[76]] = function(...DC) {
+                 if (tA(DC[eA[0]] = eA[2], DC[-eA[62]] = {}), DC[eA[1]][DC[eA[4]] + DC[eA[3]]] !== eA[5]) return DC[eA[1]][DC[eA[4]] + DC[eA[3]]];
+                 if (DC[eA[4]] === DC[eA[3]]) return eA[36];
+                 for (DC[eA[21]] = eA[1]; DC[eA[21]] < DC[eA[4]].length; DC[eA[21]]++) DC[-eA[62]][DC[eA[4]][DC[eA[21]]]] === eA[5] && (DC[-eA[62]][DC[eA[4]][DC[eA[21]]]] = eA[1]), DC[-eA[62]][DC[eA[3]][DC[eA[21]]]] === eA[5] && (DC[-eA[62]][DC[eA[3]][DC[eA[21]]]] = eA[1]), tA(DC[ … [truncated]
+                 for (DC[eA[38]] in DC[-eA[62]])
+                   if (DC[-eA[62]][DC[eA[38]]] !== eA[1]) return DC[eA[1]][DC[eA[4]] + DC[eA[3]]] = eA[16], eA[16];
+                 for (DC[eA[77]] = eA[4]; DC[eA[77]] < DC[eA[4]].length; DC[eA[77]]++)
+                   if (CC[-eA[76]](DC[eA[1]], DC[eA[4]].substr(eA[1], DC[eA[77]]), DC[eA[3]].substr(eA[1], DC[eA[77]])) && CC[-eA[76]](DC[eA[1]], DC[eA[4]].substr(DC[eA[77]]), DC[eA[3]].substr(DC[eA[77]])) || CC[-eA[76]](DC[eA[1]], DC[eA[4]].substr(eA[1], DC[eA[77]]), DC[eA[3]].su … [truncated]
+                 return DC[eA[1]][DC[eA[4]] + DC[eA[3]]] = eA[16], eA[16]
+               }, console.log(CC[-eA[78]]))
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5223-L5225` → after: `L4652-L4704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4652-L4704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4652-L4704) · [Before (L5223-L5225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5223-L5225)

```diff
-             if ("NmqJXj" + TP[22] in hP && cW(), OW) {
-               function wW(...WW) {
-                 WW[TP[0]] = TP[2]
+             if ("KDizuux" in qA && PC(), jC === eA[12]) {
+               function AC() {
+                 ! function(...CC) {
+                   function DC(...CC) {
+                     for (tA(CC[eA[0]] = eA[4], CC[eA[4]] = [], CC[-eA[80]] = eA[1], CC[eA[28]] = CC[eA[1]].length, CC[eA[21]] = eA[5], CC[eA[54]] = eA[5]); CC[-eA[80]] < CC[eA[28]];) tA(CC[eA[21]] = CC[eA[1]].charCodeAt(CC[-eA[80]]++), CC[eA[21]] >= eA[45] && CC[eA[21]] <= eA[81] … [truncated]
+                     return CC[eA[4]]
+                   }
+ 
+                   function lC(...CC) {
+                     if (CC[eA[0]] = eA[4], CC[eA[1]] >= eA[45] && CC[eA[1]] <= eA[87]) throw Error(eA[88] + eA[89] + eA[90] + CC[eA[1]].toString(eA[91]).toUpperCase() + " is not a scalar valu" + eA[54])
+                   }
+ 
+                   function oC(...DC) {
+                     return DC[eA[0]] = eA[3], CC[eA[86]](DC[eA[1]] >> DC[eA[4]] & eA[50] | eA[51])
+                   }
+ 
+ ... (37 more added lines; see GitHub link above)
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5227-L5228` → after: `L4706-L4707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4706-L4707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4706-L4707) · [Before (L5227-L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5227-L5228)

```diff
-               "aigJwEV" in hP && wW(), hW = TP[70]
-             }
+               "YAkmdw" + eA[79] in qA && AC(), jC = typeof DC[eA[4]] === eA[167] ? DC[eA[4]] : -eA[4]
+             } else SC = eA[36];
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5231-L5234` → after: `L4710-L4711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4710-L4711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4710-L4711) · [Before (L5231-L5234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5231-L5234)

```diff
-           if (iW[TP[2]] !== YW) return void(yW[iW[TP[2]]] = iW[TP[1]]);
-           yW[iW[TP[2]]] = TP[70];
-           const EW = typeof iW[TP[1]] === TP[30] ? iW[TP[1]] : "" + iW[TP[1]];
-           if (dW[EW]) {
+           const lC = uC[DC[eA[1]]];
+           if (!DC[eA[4]]) {
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5236-L5238` → after: `L4713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4713) · [Before (L5236-L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5236-L5238)

```diff
-               HP(WW[TP[0]] = TP[2], WW[-TP[71]] = function() {
-                 var WW, iW, OW = TP[2];
- 
+               tA(CC[eA[0]] = eA[1], CC[-eA[123]] = function(...CC) {
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5240-L5248` → after: `L4715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4715) · [Before (L5240-L5248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5240-L5248)

```diff
-                   return iW[TP[0]] = TP[3],
-                     function(iW) {
-                       var OW, mW, EW, NW;
-                       for (HP(OW = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", mW = "", EW = iW.length), NW = TP[2]; NW < EW; NW += TP[4]) {
-                         var PW, LW = iW.charCodeAt(NW) << TP[45] | (NW + TP[1] < EW ? iW.charCodeAt(NW + TP[1]) << TP[21] : TP[2]) | (NW + TP[3] < EW ? iW.charCodeAt(NW + TP[3]) : TP[2]);
-                         for (PW = TP[2]; PW < TP[36]; PW++) NW * TP[21] + PW * TP[7] > iW.length * TP[21] ? mW += WW : mW += OW.charAt(LW >>> TP[7] * (TP[4] - PW) & TP[55])
-                       }
-                       return mW
-                     }(NW(LW(iW[TP[2]]), LW(iW[TP[1]])))
+                   return CC[eA[0]] = eA[3], AC(aC(KC(CC[eA[1]]), KC(CC[eA[4]])))
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5252` → after: `L4719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4719) · [Before (L5252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5252)

```diff
-                   return WW[TP[0]] = TP[4],
+                   return CC[eA[0]] = eA[2],
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5255-L5258` → after: `L4722-L4725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4722-L4725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4722-L4725) · [Before (L5255-L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5255-L5258)

```diff
-                       for (HP(WW[TP[0]] = TP[3], WW[TP[211]] = WW[TP[1]].length, WW[TP[19]] = Array()), WW[TP[36]] = Array(Math.ceil(WW[TP[2]].length / TP[3])), iW = TP[2]; iW < WW[TP[36]].length; iW++) WW[TP[36]][iW] = WW[TP[2]].charCodeAt(iW * TP[3]) << TP[21] | WW[TP[2]].charC … [truncated]
-                       for (; WW[TP[36]].length > TP[2];) {
-                         for (HP(EW = Array(), mW = TP[2]), iW = TP[2]; iW < WW[TP[36]].length; iW++) HP(mW = (mW << TP[45]) + WW[TP[36]][iW], OW = Math.floor(mW / WW[TP[211]]), mW -= OW * WW[TP[211]]), (EW.length > TP[2] || OW > TP[2]) && (EW[EW.length] = OW);
-                         HP(WW[TP[19]][WW[TP[19]].length] = mW, WW[TP[36]] = EW)
+                       for (tA(CC[eA[0]] = eA[3], CC[eA[3]] = CC[eA[4]].length, CC[eA[2]] = Array()), CC[-eA[113]] = Array(Math.ceil(CC[eA[1]].length / eA[3])), DC = eA[1]; DC < CC[-eA[113]].length; DC++) CC[-eA[113]][DC] = CC[eA[1]].charCodeAt(DC * eA[3]) << eA[105] | CC[eA[1]].c … [truncated]
+                       for (; CC[-eA[113]].length > eA[1];) {
+                         for (tA(aC = Array(), oC = eA[1]), DC = eA[1]; DC < CC[-eA[113]].length; DC++) tA(oC = (oC << eA[91]) + CC[-eA[113]][DC], lC = Math.floor(oC / CC[eA[3]]), oC -= lC * CC[eA[3]]), (aC.length > eA[1] || lC > eA[1]) && (aC[aC.length] = lC);
+                         tA(CC[eA[2]][CC[eA[2]].length] = oC, CC[-eA[113]] = aC)
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5260-L5263` → after: `L4727-L4730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4727-L4730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4727-L4730) · [Before (L5260-L5263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5260-L5263)

```diff
-                       for (WW[TP[9]] = "", iW = WW[TP[19]].length - TP[1]; iW >= TP[2]; iW--) WW[TP[9]] += WW[TP[1]].charAt(WW[TP[19]][iW]);
-                       for (WW[TP[23]] = Math.ceil(WW[TP[2]].length * TP[21] / (Math.log(WW[TP[1]].length) / Math.log(TP[3]))), iW = WW[TP[9]].length; iW < WW[TP[23]]; iW++) WW[TP[9]] = WW[TP[1]][TP[2]] + WW[TP[9]];
-                       return WW[TP[9]]
-                     }(NW(LW(WW[TP[2]]), LW(WW[TP[1]])), WW[TP[3]])
+                       for (CC[eA[8]] = "", DC = CC[eA[2]].length - eA[4]; DC >= eA[1]; DC--) CC[eA[8]] += CC[eA[4]].charAt(CC[eA[2]][DC]);
+                       for (CC[eA[114]] = Math.ceil(CC[eA[1]].length * eA[105] / (Math.log(CC[eA[4]].length) / Math.log(eA[3]))), DC = CC[eA[8]].length; DC < CC[eA[114]]; DC++) CC[eA[8]] = CC[eA[4]][eA[1]] + CC[eA[8]];
+                       return CC[eA[8]]
+                     }(aC(KC(CC[eA[1]]), KC(CC[eA[4]])), CC[eA[3]])
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5267-L5271` → after: `L4734-L4740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4734-L4740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4734-L4740) · [Before (L5267-L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5267-L5271)

```diff
-                   HP(WW[TP[0]] = TP[3], WW[TP[3]] = cW(WW[TP[2]])), WW[TP[3]].length > TP[45] && (WW[TP[3]] = kW(WW[TP[3]], WW[TP[2]].length * TP[21]));
-                   var iW = Array(TP[45]),
-                     OW = Array(TP[45]);
-                   for (WW[TP[4]] = TP[2]; WW[TP[4]] < TP[45]; WW[TP[4]]++) HP(iW[WW[TP[4]]] = WW[TP[3]][WW[TP[4]]] ^ TP[74], OW[WW[TP[4]]] = WW[TP[3]][WW[TP[4]]] ^ TP[75]);
-                   return WW[TP[20]] = kW(iW.concat(cW(WW[TP[1]])), TP[49] + WW[TP[1]].length * TP[21]), wW(kW(OW.concat(WW[TP[20]]), JP(TP[47] + TP[48], TP[49], TP[76])))
+                   tA(CC[eA[0]] = eA[3], CC[eA[26]] = LC(CC[eA[1]])), CC[eA[26]].length > eA[91] && (CC[eA[26]] = XC(CC[eA[26]], CC[eA[1]].length * eA[105]));
+                   var DC = Array(eA[91]),
+                     lC = Array(eA[91]);
+                   for (CC[eA[37]] = eA[1]; CC[eA[37]] < eA[91]; CC[eA[37]]++) tA(DC[CC[eA[37]]] = 909522486 ^ CC[eA[26]][CC[eA[37]]], lC[CC[eA[37]]] = 1549556828 ^ CC[eA[26]][CC[eA[37]]]);
+                   return CC[-eA[106]] = XC(DC.concat(LC(CC[eA[4]])), eA[108] + CC[eA[4]].length * eA[105]), vC(XC(lC.concat(CC[-eA[106]]), function(...CC) {
+                     if (CC[eA[0]] = eA[2], CC[eA[1]] === eA[107]) return CC[eA[4]] + CC[eA[3]]
+                   }(eA[107], eA[108], 256)))
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5275` → after: `L4744-L4750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4744-L4750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4744-L4750) · [Before (L5275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5275)

```diff
-                   for (WW[TP[0]] = TP[1], HP(WW[TP[1]] = OW ? TP[50] + TP[78] + TP[79] : TP[50] + TP[80] + TP[81], WW[TP[3]] = "", WW[TP[4]] = TP[13]), WW[-TP[210]] = TP[2]; WW[-TP[210]] < WW[TP[2]].length; WW[-TP[210]]++) HP(WW[TP[4]] = WW[TP[2]].charCodeAt(WW[-TP[210]]), WW[TP[ … [truncated]
+                   DC[eA[0]] = eA[4];
+                   try {
+                     CC[eA[26]]
+                   } catch (oC) {
+                     CC[eA[26]] = eA[1]
+                   }
+                   for (tA(DC[eA[4]] = CC[eA[26]] ? eA[109] + "6789ABCDEF" : eA[109] + "6789abcdef", DC[eA[3]] = "", DC[eA[110]] = eA[5]), DC[eA[8]] = eA[1]; DC[eA[8]] < DC[eA[1]].length; DC[eA[8]]++) tA(DC[eA[110]] = DC[eA[1]].charCodeAt(DC[eA[8]]), DC[eA[3]] += DC[eA[4]].charAt( … [truncated]
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5281-L5282` → after: `L4768-L4769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4768-L4769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4768-L4769) · [Before (L5281-L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5281-L5282)

```diff
-                   for (HP(WW[TP[0]] = TP[1], WW[TP[190]] = "", WW[TP[19]] = -TP[1]); ++WW[TP[19]] < WW[TP[2]].length;) HP(iW = WW[TP[2]].charCodeAt(WW[TP[19]]), OW = WW[TP[19]] + TP[1] < WW[TP[2]].length ? WW[TP[2]].charCodeAt(WW[TP[19]] + TP[1]) : TP[2]), TP[86] <= iW && iW <= T … [truncated]
-                   return WW[TP[190]]
+                   for (tA(CC[eA[0]] = eA[4], CC[eA[4]] = "", CC[eA[3]] = -eA[4]); ++CC[eA[3]] < CC[eA[1]].length;) tA(DC = CC[eA[1]].charCodeAt(CC[eA[3]]), lC = CC[eA[3]] + eA[4] < CC[eA[1]].length ? CC[eA[1]].charCodeAt(CC[eA[3]] + eA[4]) : eA[1]), eA[45] <= DC && DC <= eA[81] & … [truncated]
+                   return CC[eA[4]]
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5286-L5288` → after: `L4773-L4775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4773-L4775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4773-L4775) · [Before (L5286-L5288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5286-L5288)

```diff
-                   for (HP(WW[TP[0]] = TP[1], WW[TP[1]] = Array(WW[TP[2]].length >> TP[3])), WW[-TP[210]] = TP[2]; WW[-TP[210]] < WW[TP[1]].length; WW[-TP[210]]++) WW[TP[1]][WW[-TP[210]]] = TP[2];
-                   for (WW[-TP[210]] = TP[2]; WW[-TP[210]] < WW[TP[2]].length * TP[21]; WW[-TP[210]] += TP[21]) WW[TP[1]][WW[-TP[210]] >> TP[9]] |= (WW[TP[2]].charCodeAt(WW[-TP[210]] / TP[21]) & TP[60]) << TP[64] - WW[-TP[210]] % TP[62];
-                   return WW[TP[1]]
+                   for (tA(CC[eA[0]] = eA[4], CC[eA[117]] = Array(CC[eA[1]].length >> eA[3])), CC[eA[37]] = eA[1]; CC[eA[37]] < CC[eA[117]].length; CC[eA[37]]++) CC[eA[117]][CC[eA[37]]] = eA[1];
+                   for (CC[eA[37]] = eA[1]; CC[eA[37]] < CC[eA[1]].length * eA[105]; CC[eA[37]] += eA[105]) CC[eA[117]][CC[eA[37]] >> eA[38]] |= (CC[eA[1]].charCodeAt(CC[eA[37]] / eA[105]) & eA[57]) << eA[118] - CC[eA[37]] % eA[119];
+                   return CC[eA[117]]
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5292-L5293` → after: `L4779-L4780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4779-L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4779-L4780) · [Before (L5292-L5293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5292-L5293)

```diff
-                   for (HP(WW[TP[0]] = TP[1], WW[TP[1]] = ""), WW[TP[3]] = TP[2]; WW[TP[3]] < WW[TP[2]].length * TP[62]; WW[TP[3]] += TP[21]) WW[TP[1]] += String.fromCharCode(WW[TP[2]][WW[TP[3]] >> TP[9]] >>> TP[64] - WW[TP[3]] % TP[62] & TP[60]);
-                   return WW[TP[1]]
+                   for (tA(CC[eA[0]] = eA[4], CC[-eA[120]] = ""), CC[eA[3]] = eA[1]; CC[eA[3]] < CC[eA[1]].length * eA[119]; CC[eA[3]] += eA[105]) CC[-eA[120]] += String.fromCharCode(CC[eA[1]][CC[eA[3]] >> eA[38]] >>> eA[118] - CC[eA[3]] % eA[119] & eA[57]);
+                   return CC[-eA[120]]
```

#### 462. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5297` → after: `L4784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4784) · [Before (L5297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5297)

```diff
-                   return WW[TP[0]] = TP[3], WW[TP[2]] >>> WW[TP[1]] | WW[TP[2]] << TP[62] - WW[TP[1]]
+                   return CC[eA[0]] = eA[3], CC[eA[1]] >>> CC[eA[4]] | CC[eA[1]] << eA[119] - CC[eA[4]]
```

#### 463. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5301` → after: `L4788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4788) · [Before (L5301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5301)

```diff
-                   return WW[TP[0]] = TP[3], WW[TP[2]] >>> WW[TP[1]]
+                   return CC[eA[0]] = eA[3], CC[eA[1]] >>> CC[eA[4]]
```

#### 464. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5304-L5305` → after: `L4791-L4792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4791-L4792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4791-L4792) · [Before (L5304-L5305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5304-L5305)

```diff
-                 function xW(WW, iW, OW) {
-                   return WW & iW ^ ~WW & OW
+                 function hC(...CC) {
+                   return CC[eA[0]] = eA[2], CC[eA[1]] & CC[eA[4]] ^ ~CC[eA[1]] & CC[eA[3]]
```

#### 465. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5308-L5309` → after: `L4795-L4796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4795-L4796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4795-L4796) · [Before (L5308-L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5308-L5309)

```diff
-                 function lW(WW, iW, OW) {
-                   return WW & iW ^ WW & OW ^ iW & OW
+                 function kC(...CC) {
+                   return CC[eA[0]] = eA[2], CC[eA[1]] & CC[eA[4]] ^ CC[eA[1]] & CC[eA[3]] ^ CC[eA[4]] & CC[eA[3]]
```

#### 466. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5313` → after: `L4800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4800) · [Before (L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5313)

```diff
-                   return WW[TP[0]] = TP[1], tW(WW[TP[2]], TP[3]) ^ tW(WW[TP[2]], TP[99]) ^ tW(WW[TP[2]], TP[100])
+                   return CC[eA[0]] = eA[4], bC(CC[eA[1]], eA[3]) ^ bC(CC[eA[1]], eA[175]) ^ bC(CC[eA[1]], 22)
```

#### 467. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5317` → after: `L4804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4804) · [Before (L5317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5317)

```diff
-                   return WW[TP[0]] = TP[1], tW(WW[TP[2]], TP[7]) ^ tW(WW[TP[2]], TP[10]) ^ tW(WW[TP[2]], TP[101])
+                   return CC[eA[0]] = eA[4], bC(CC[eA[1]], eA[48]) ^ bC(CC[eA[1]], eA[174]) ^ bC(CC[eA[1]], 25)
```

#### 468. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5321` → after: `L4808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4808) · [Before (L5321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5321)

```diff
-                   return WW[TP[0]] = TP[1], tW(WW[TP[2]], TP[35]) ^ tW(WW[TP[2]], TP[65]) ^ ZW(WW[TP[2]], TP[4])
+                   return CC[eA[0]] = eA[4], bC(CC[eA[1]], eA[65]) ^ bC(CC[eA[1]], eA[66]) ^ cC(CC[eA[1]], eA[2])
```

#### 469. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5325` → after: `L4812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4812) · [Before (L5325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5325)

```diff
-                   return WW[TP[0]] = TP[1], tW(WW[TP[2]], TP[66]) ^ tW(WW[TP[2]], TP[67]) ^ ZW(WW[TP[2]], TP[26])
+                   return CC[eA[0]] = eA[4], bC(CC[eA[1]], 17) ^ bC(CC[eA[1]], eA[121]) ^ cC(CC[eA[1]], eA[44])
```

#### 470. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5330-L5332` → after: `L4817-L4819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4817-L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4817-L4819) · [Before (L5330-L5332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5330-L5332)

```diff
-                   for (HP(WW[TP[0]] = TP[3], WW[TP[3]] = new Array(TP[172], -TP[173], TP[174], -TP[175], TP[176], -TP[177], TP[178], TP[179]), WW[TP[4]] = new Array(TP[68])), HP(WW[TP[2]][WW[TP[1]] >> TP[9]] |= TP[56] << TP[64] - WW[TP[1]] % TP[62], WW[TP[2]][(WW[TP[1]] + TP[68]  … [truncated]
-                     for (HP(OW = WW[TP[3]][TP[2]], mW = WW[TP[3]][TP[1]], EW = WW[TP[3]][TP[3]], NW = WW[TP[3]][TP[4]], PW = WW[TP[3]][TP[36]], LW = WW[TP[3]][TP[9]], cW = WW[TP[3]][TP[7]], wW = WW[TP[3]][TP[35]]), ZW = TP[2]; ZW < TP[68]; ZW++) HP(WW[TP[4]][ZW] = ZW < TP[45] ? W … [truncated]
-                     HP(WW[TP[3]][TP[2]] = sW(OW, WW[TP[3]][TP[2]]), WW[TP[3]][TP[1]] = sW(mW, WW[TP[3]][TP[1]]), WW[TP[3]][TP[3]] = sW(EW, WW[TP[3]][TP[3]]), WW[TP[3]][TP[4]] = sW(NW, WW[TP[3]][TP[4]]), WW[TP[3]][TP[36]] = sW(PW, WW[TP[3]][TP[36]]), WW[TP[3]][TP[9]] = sW(LW, WW[T … [truncated]
+                   for (tA(DC[eA[0]] = eA[3], DC[eA[3]] = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225), DC[eA[2]] = new Array(eA[122])), tA(DC[eA[1]][DC[eA[4]] >> eA[38]] |= eA[51] << eA[118] - DC[eA[4]] % eA[119], DC[ … [truncated]
+                     for (tA(lC = DC[eA[3]][eA[1]], oC = DC[eA[3]][eA[4]], aC = DC[eA[3]][eA[3]], PC = DC[eA[3]][eA[2]], AC = DC[eA[3]][eA[21]], KC = DC[eA[3]][eA[38]], LC = DC[eA[3]][eA[48]], vC = DC[eA[3]][eA[65]]), cC = eA[1]; cC < eA[122]; cC++) tA(cC < eA[91] ? DC[eA[2]][cC]  … [truncated]
+                     tA(DC[eA[3]][eA[1]] = RC(lC, DC[eA[3]][eA[1]]), DC[eA[3]][eA[4]] = RC(oC, DC[eA[3]][eA[4]]), DC[eA[3]][eA[3]] = RC(aC, DC[eA[3]][eA[3]]), DC[eA[3]][eA[2]] = RC(PC, DC[eA[3]][eA[2]]), DC[eA[3]][eA[21]] = RC(AC, DC[eA[3]][eA[21]]), DC[eA[3]][eA[38]] = RC(KC, DC[ … [truncated]
```

#### 471. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5338` → after: `L4825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4825) · [Before (L5338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5338)

```diff
-                   return HP(WW[TP[0]] = TP[3], WW[TP[3]] = (WW[TP[2]] & TP[69]) + (WW[TP[1]] & TP[69]), WW[TP[189]] = (WW[TP[2]] >> TP[45]) + (WW[TP[1]] >> TP[45]) + (WW[TP[3]] >> TP[45])), WW[TP[189]] << TP[45] | WW[TP[3]] & TP[69]
+                   return tA(CC[eA[0]] = eA[3], CC[eA[26]] = (CC[eA[1]] & eA[84]) + (CC[eA[4]] & eA[84]), CC[eA[2]] = (CC[eA[1]] >> eA[91]) + (CC[eA[4]] >> eA[91]) + (CC[eA[26]] >> eA[91])), CC[eA[2]] << eA[91] | CC[eA[26]] & eA[84]
```

#### 472. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5340` → after: `L4827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4827) · [Before (L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5340)

```diff
-                 return WW = "", iW = new Array(TP[108], TP[109], -TP[110], -TP[111], TP[112], TP[113], -TP[114], -TP[115], -TP[116], TP[117], TP[118], TP[119], TP[120], -TP[121], -TP[122], -TP[123], -TP[124], -TP[125], TP[126], TP[127], TP[128], TP[129], TP[130], TP[131], -TP[132 … [truncated]
+                 return tA(CC[eA[0]] = eA[1], CC[eA[26]] = eA[1], CC[eA[4]] = ""), CC[eA[28]] = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -16800 … [truncated]
```

#### 473. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5342-L5344` → after: `L4829-L4831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4829-L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4829-L4831) · [Before (L5342-L5344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5342-L5344)

```diff
-                     return WW[TP[0]] = TP[1], PW(function(...WW) {
-                       return WW[TP[0]] = TP[1], wW(kW(cW(WW[TP[2]]), WW[TP[2]].length * TP[21]))
-                     }(LW(WW[TP[2]])))
+                     return CC[eA[0]] = eA[4], PC(function(...CC) {
+                       return CC[eA[0]] = eA[4], vC(XC(LC(CC[eA[1]]), CC[eA[1]].length * eA[105]))
+                     }(KC(CC[eA[1]])))
```

#### 474. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5349` → after: `L4836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4836) · [Before (L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5349)

```diff
-                     return WW[TP[0]] = TP[3], PW(NW(LW(WW[TP[2]]), LW(WW[TP[1]])))
+                     return CC[eA[0]] = eA[3], PC(aC(KC(CC[eA[1]]), KC(CC[eA[4]])))
```

#### 475. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5354` → after: `L4841-L4898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4841-L4898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4841-L4898) · [Before (L5354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5354)

```diff
-               }(), console.log(WW[-TP[71]]))
+               }(), console.log(CC[-eA[123]]))
+             }
+             if ("L62gCE" in qA && KC(), lC) {
+               function LC(...CC) {
+                 function DC(...CC) {
+                   if (CC[eA[0]] = eA[4], !CC[eA[1]]) return -eA[4];
+                   const lC = DC(CC[eA[1]].left),
+                     oC = DC(CC[eA[1]].right),
+                     aC = Math.abs(lC - oC);
+                   if (lC === 1 / 0 || oC === 1 / 0 || aC > eA[4]) return 1 / 0;
+                   return Math.max(lC, oC) + eA[4]
+                 }
+                 CC[eA[0]] = eA[1], window.__GLOBAL__HELPERS__ = {
+                   buildCharacterMap: function(...CC) {
+                     CC[eA[0]] = eA[4];
+                     const DC = {};
+ ... (42 more added lines; see GitHub link above)
```

#### 476. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5356-L5357` → after: `L4900-L4901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4900-L4901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4900-L4901) · [Before (L5356-L5357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5356-L5357)

```diff
-             "Geme8T" + TP[234] in hP && tW()
-           } else(0, zN[TP[222]])(EW) ? vW = TP[70] : (0, zN[TP[15]])(EW) ? nW < 8 ? HP(dW[EW] = TP[70], HW[nW++] = EW, eW ||= (0, zN[TP[214]])(EW)) : !eW && (0, zN[TP[214]])(EW) && HP(dW[EW] = TP[70], HW[8 - TP[1]] = EW, eW = TP[70]) : oW < 4 && HP(dW[EW] = TP[70], uW[oW++] = EW)
+             "uJ0wu5D" in qA && vC(), TC < 4 && tA(dC[aC] = eA[36], UC[TC++] = aC)
+           }
```

#### 477. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5359` → after: `L4903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4903) · [Before (L5359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5359)

```diff
-         DW = (0, FN[TP[22]])(WW),
+         qC = (eA[1], PA[eA[18]])(CC),
```

#### 478. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5364` → after: `L4923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4923) · [Before (L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5364)

```diff
-             return TP[13]
+             return eA[5]
```

#### 479. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5369` → after: `L4928-L4932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4928-L4932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4928-L4932) · [Before (L5369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5369)

```diff
-         })), typeof VW === TP[215] + TP[216]) {
+         })), typeof tC === eA[128] + eA[129]) {
+         function GD(...CC) {
+           CC[eA[0]] = eA[1]
+         }
+         "KqyB4f" in qA && GD();
```

#### 480. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5371-L5372` → after: `L4934-L4941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4934-L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4934-L4941) · [Before (L5371-L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5371-L5372)

```diff
-         SW((() => {
-           WW(gW)
+         nC(((...CC) => {
+           CC[eA[0]] = eA[1], "SIrBqp" in qA && function(...CC) {
+             tA(CC[eA[0]] = eA[1], CC[eA[26]] = function(...CC) {
+               for (tA(CC[eA[0]] = eA[4], CC[eA[134]] = CC[eA[1]].length, CC[eA[3]] = [], CC[eA[28]] = eA[1]), CC[eA[76]] = eA[1]; CC[eA[76]] < CC[eA[134]]; CC[eA[76]]++) CC[eA[3]].push(CC[eA[76]] !== eA[1] && CC[eA[1]][CC[eA[76]]] > CC[eA[1]][CC[eA[76]] - eA[4]] ? CC[eA[3]][CC[eA … [truncated]
+               for (CC[eA[54]] = CC[eA[134]] - eA[4]; CC[eA[54]] >= eA[1]; CC[eA[54]]--) CC[eA[54]] !== CC[eA[134]] - eA[4] && CC[eA[1]][CC[eA[54]]] > CC[eA[1]][CC[eA[54]] + eA[4]] && (CC[eA[3]][CC[eA[54]]] = Math.max(CC[eA[3]][CC[eA[54]]], CC[eA[3]][CC[eA[54]] + eA[4]] + eA[4])), … [truncated]
+               return CC[eA[28]]
+             }, console.log(CC[eA[26]]))
+           }(), gD(eC)
```

#### 481. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5378` → after: `L4955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4955) · [Before (L5378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5378)

```diff
-           for (const OW in iW)(0, dE[TP[33]])(dE[TP[225]], iW, [OW]) && OW !== WW && gW(OW, iW[OW])
+           for (const DC in YD)(eA[1], ma[eA[79]])(ma[eA[156]], YD, [DC]) && DC !== CC && eC(DC, YD[DC])
```

#### 482. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5381-L5385` → after: `L4958-L4980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4958-L4980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4958-L4980) · [Before (L5381-L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5381-L5385)

```diff
-       const pW = DW ? TP[3] : TP[1];
-       let fW = TP[43];
-       const CW = (...iW) => (iW[TP[0]] = TP[2], JW ? TP[70] : (HP(iW[TP[18]] = TP[43], fW = !SW((() => {
-           iW[TP[18]] = EW[WW] !== gW
-         }))), iW[TP[18]])),
+       const FC = qC ? eA[3] : eA[4];
+       let JC = eA[16];
+       const OC = (...DC) => (DC[eA[0]] = eA[1], "FgKKzN" in qA && function(...CC) {
+           function DC(...CC) {
+             return CC[eA[0]] = eA[4], CC[eA[1]][eA[4]] * eA[7] + (CC[eA[1]][eA[1]] < eA[1] ? eA[6] | CC[eA[1]][eA[1]] : CC[eA[1]][eA[1]])
+           }
+ 
+           function lC(...CC) {
+             switch (CC[eA[0]] = eA[4], ((CC[eA[1]] & eA[6]) !== eA[1]) * eA[4] + (CC[eA[1]] < eA[1]) * eA[3]) {
+               case eA[1]:
+                 return [CC[eA[1]] % eA[6], Math.trunc(CC[eA[1]] / eA[7])];
+               case eA[4]:
+                 return [CC[eA[1]] % eA[6] - eA[6], Math.trunc(CC[eA[1]] / eA[7]) + eA[4]];
+               case eA[3]:
+                 return [((CC[eA[1]] + eA[6]) % eA[6] + eA[6]) % eA[6], Math.round(CC[eA[1]] / eA[7])];
+               case eA[2]:
+ ... (7 more added lines; see GitHub link above)
```

#### 483. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5387-L5389` → after: `L4982-L4984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4982-L4984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4982-L4984) · [Before (L5387-L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5387-L5389)

```diff
-           iW[TP[0]] = TP[2];
-           const OW = (0, dE.O)(EW, WW);
-           return (OW === TP[14] || void 0 === OW ? void 0 : OW.configurable) !== TP[43] || typeof OW[TP[239]] !== TP[215] + TP[216] || TW !== pW
+           DC[eA[0]] = eA[1];
+           const lC = (eA[1], ma.O)(aC, CC);
+           return (lC === eA[12] || lC === void eA[1] ? void eA[1] : lC.configurable) !== eA[16] || typeof lC[eA[169]] !== eA[128] + eA[129] || jC !== FC
```

#### 484. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5394` → after: `L4989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4989) · [Before (L5394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5394)

```diff
-             return navigator[TP[233] + "tSub"]
+             return navigator[eA[164] + "tSub"]
```

#### 485. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5401-L5405` → after: `L4996-L5000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R4996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L4996-L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L4996-L5000) · [Before (L5401-L5405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5401-L5405)

```diff
-         IW = GW === TP[14] ? ((...WW) => {
-           WW[TP[0]] = TP[2];
-           const iW = TP[206];
-           HP(WW[TP[19]] = TP[43], WW[TP[1]] = iW - TP[1]);
-           const OW = TextDecoder[TP[217] + TP[218]][TP[219]],
+         GC = fC === eA[12] ? ((...CC) => {
+           CC[eA[0]] = eA[1];
+           const DC = eA[20];
+           tA(CC[eA[26]] = eA[16], CC[-eA[142]] = DC - eA[4]);
+           const lC = TextDecoder[eA[143] + eA[144]][eA[145]],
```

#### 486. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5407-L5409` → after: `L5002-L5004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5002-L5004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5002-L5004) · [Before (L5407-L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5407-L5409)

```diff
-               WW[TP[1]]++, WW[TP[1]] === iW && (UP((() => lW(TP[43]))) && (WW[TP[19]] = TP[70]), WW[TP[1]] = TP[2]);
-               for (var mW = arguments[TP[0]], EW = new Array(mW), NW = TP[2]; NW < mW; NW++) EW[NW] = arguments[NW];
-               return (0, dE[TP[33]])(OW, this, EW)
+               CC[-eA[142]]++, CC[-eA[142]] === DC && (BA((() => kC(eA[16], eA[36]))) && (CC[eA[26]] = eA[36]), CC[-eA[142]] = eA[1]);
+               for (var oC = arguments[eA[0]], aC = new Array(oC), PC = eA[1]; PC < oC; PC++) aC[PC] = arguments[PC];
+               return (eA[1], ma[eA[79]])(lC, this, aC)
```

#### 487. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5412-L5424` → after: `L5007-L5019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5007-L5019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5007-L5019) · [Before (L5412-L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5412-L5424)

```diff
-             TextDecoder[TP[217] + TP[218]][TP[219]] = mW
-           })), () => WW[TP[19]] ? TP[3] : sP((() => TextDecoder[TP[217] + TP[218]][TP[219]] !== mW ? TP[7] : TP[2]))
-         })() : () => sP((() => GW[TP[231] + TP[232]]())),
-         aW = (0, mO[TP[22]])(),
-         rW = (0, dE[TP[181]])(TP[14]),
-         zW = (0, dE[TP[181]])(TP[14]);
-       let FW = TP[2],
-         QW = TP[2],
-         Wi = TP[2];
-       const ii = (0, dE[TP[181]])(TP[14]),
-         Oi = (0, dE[TP[181]])(TP[14]);
-       let mi = TP[14],
-         Ei = (0, dE[TP[181]])(TP[14]);
+             TextDecoder[eA[143] + eA[144]][eA[145]] = oC
+           })), () => CC[eA[26]] ? eA[3] : ZA((() => TextDecoder[eA[143] + eA[144]][eA[145]] !== oC ? eA[48] : eA[1]))
+         })() : () => ZA((() => fC[eA[162] + eA[163]]())),
+         gC = (eA[1], Dl[eA[10]])(),
+         zC = (eA[1], ma[eA[75]])(eA[12]),
+         YC = (eA[1], ma[eA[75]])(eA[12]);
+       let NC = eA[1],
+         pC = eA[1],
+         CD = eA[1];
+       const DD = (eA[1], ma[eA[75]])(eA[12]),
+         lD = (eA[1], ma[eA[75]])(eA[12]);
+       let oD = eA[12],
+         aD = (eA[1], ma[eA[75]])(eA[12]);
```

#### 488. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5426` → after: `L5021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5021) · [Before (L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5426)

```diff
-           HP(WW[TP[0]] = TP[3], rW[FW] = WW[TP[2]], zW[FW] = WW[TP[1]], FW++)
+           tA(CC[eA[0]] = eA[3], zC[NC] = CC[eA[1]], YC[NC] = CC[eA[4]], NC++)
```

#### 489. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5428-L5430` → after: `L5023-L5025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5023-L5025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5023-L5025) · [Before (L5428-L5430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5428-L5430)

```diff
-         Pi = (...WW) => (HP(WW[TP[0]] = TP[1], WW[TP[98]] = TP[13]), (WW[TP[98]] = (zW[WW[TP[2]]] ? Oi : ii)[rW[WW[TP[2]]]]) !== TP[14] && void 0 !== WW[TP[98]] ? WW[TP[98]] : -TP[1]),
-         Li = (0, dE[TP[15]])("d2lvNjQz"),
-         ci = (0, dE[TP[15]])("amtsa2plZndu"),
+         AD = (...CC) => (tA(CC[eA[0]] = eA[4], CC[eA[26]] = eA[5]), (CC[eA[26]] = (YC[CC[eA[1]]] ? lD : DD)[zC[CC[eA[1]]]]) !== eA[12] && CC[eA[26]] !== void eA[1] ? CC[eA[26]] : -eA[4]),
+         KD = (eA[1], ma[eA[13]])("d2lvNjQz"),
+         LD = (eA[1], ma[eA[13]])("amtsa2plZndu"),
```

#### 490. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5432-L5434` → after: `L5027-L5029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5027-L5029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5027-L5029) · [Before (L5432-L5434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5432-L5434)

```diff
-           [(0, dE[TP[15]])("aW9qZndlODNq"), "2"],
-           [(0, dE[TP[15]])("a3Bq"), "4"],
-           [(0, dE[TP[15]])("dXJocmZm"), "5"]
+           [(eA[1], ma[eA[13]])("aW9qZndlODNq"), "2"],
+           [(eA[1], ma[eA[13]])("a3Bq"), "4"],
+           [(eA[1], ma[eA[13]])("dXJocmZm"), "5"]
```

#### 491. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5437-L5438` → after: `L5032-L5033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5032-L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5032-L5033) · [Before (L5437-L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5437-L5438)

```diff
-           [(0, dE[TP[15]])(TP[221] + TP[220]), TP[181]],
-           [(0, dE[TP[15]])(TP[221] + "w="), TP[214]]
+           [(eA[1], ma[eA[13]])(eA[148] + eA[146]), eA[147]],
+           [(eA[1], ma[eA[13]])(eA[148] + "w="), eA[75]]
```

#### 492. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5440-L5442` → after: `L5035-L5037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5035-L5037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5035-L5037) · [Before (L5440-L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5440-L5442)

```diff
-         Zi = (0, dE[TP[15]])("eTR5bnM="),
-         xi = (0, dE[TP[15]])("aHRleWpldA=="),
-         li = (0, dE[TP[15]])("c2RmbGpneGxmY2pr"),
+         cD = (eA[1], ma[eA[13]])("eTR5bnM="),
+         hD = (eA[1], ma[eA[13]])("aHRleWpldA=="),
+         kD = (eA[1], ma[eA[13]])("c2RmbGpneGxmY2pr"),
```

#### 493. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5444-L5448` → after: `L5039-L5043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5039-L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5039-L5043) · [Before (L5444-L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5444-L5448)

```diff
-           [(0, dE[TP[15]])("a3NhZmR1"), TP[224]],
-           [(0, dE[TP[15]])("ZGZnYWFzZGFz"), TP[15]],
-           [li, TP[223]],
-           [(0, dE[TP[15]])("bGFzZWRraGFz"), "u"],
-           [(0, dE[TP[15]])("cW16ZjhrM24="), TP[18]]
+           [(eA[1], ma[eA[13]])("a3NhZmR1"), eA[149]],
+           [(eA[1], ma[eA[13]])("ZGZnYWFzZGFz"), eA[13]],
+           [kD, eA[151]],
+           [(eA[1], ma[eA[13]])("bGFzZWRraGFz"), eA[172]],
+           [(eA[1], ma[eA[13]])("cW16ZjhrM24="), eA[26]]
```

#### 494. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5451-L5453` → after: `L5046-L5048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5046-L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5046-L5048) · [Before (L5451-L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5451-L5453)

```diff
-           [Zi, TP[240]],
-           [xi, TP[222]],
-           [(0, dE[TP[15]])("bmI3ZnEy"), TP[19]]
+           [cD, eA[150]],
+           [hD, eA[170]],
+           [(eA[1], ma[eA[13]])("bmI3ZnEy"), eA[37]]
```

#### 495. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5455-L5456` → after: `L5050-L5063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5050-L5063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5050-L5063) · [Before (L5455-L5456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5455-L5456)

```diff
-         ji = (0, dE[TP[15]])("bGtxM20="),
-         Ui = (0, dE[TP[15]])("bWtxN3" + TP[220]),
+         yD = [{
+           [eA[25]]: (eA[1], ma[eA[13]])("dHE3bn" + eA[152]),
+           [eA[153]]: eA[151],
+           [eA[154]]: (eA[1], ma[eA[75]])(eA[12]),
+           [eA[155]]: -eA[4]
+         }, {
+           [eA[25]]: (eA[1], ma[eA[13]])("cHE3bn" + eA[152]),
+           [eA[153]]: eA[147],
+           [eA[154]]: (eA[1], ma[eA[75]])(eA[12]),
+           [eA[155]]: -eA[4]
+         }],
+         iD = (eA[1], ma[eA[75]])(eA[12]),
+         XD = (eA[1], ma[eA[13]])("bGtxM20="),
+         RD = (eA[1], ma[eA[13]])("bWtxN3" + eA[146]),
```

#### 496. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5459` → after: `L5066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5066) · [Before (L5459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5459)

```diff
-           WW[TP[0]] = TP[2];
+           CC[eA[0]] = eA[1];
```

#### 497. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5461` → after: `L5068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5068) · [Before (L5461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5461)

```diff
-             return WW[TP[55]] = TP[13], (WW[TP[55]] = EW[(0, dE[TP[15]])("V2ViU29ja2V0")]) === TP[14] || void 0 === WW[TP[55]] ? void 0 : WW[TP[55]][TP[217] + TP[218]]
+             return CC[eA[26]] = eA[5], (CC[eA[26]] = aC[(eA[1], ma[eA[13]])("V2ViU29ja2V0")]) === eA[12] || CC[eA[26]] === void eA[1] ? void eA[1] : CC[eA[26]][eA[143] + eA[144]]
```

#### 498. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5463` → after: `L5070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5070) · [Before (L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5463)

```diff
-             return TP[13]
+             return eA[5]
```

#### 499. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5466-L5469` → after: `L5073-L5077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5073-L5077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5073-L5077) · [Before (L5466-L5469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5466-L5469)

```diff
-         Mi = ["send", "close", "addEventListener", "removeEventListener", TP[229] + TP[228] + TP[223]],
-         Ki = ["onmessage", "onopen", "onclos" + TP[23], "onerro" + TP[224]];
-       let Si = TP[43];
-       const Yi = () => {
+         nD = ["send", "close", "addEventListener", "removeEventListener", eA[159] + eA[158] + eA[151]],
+         wD = ["onmessage", "onopen", "onclos" + eA[54], "onerro" + eA[149]];
+       let uD = eA[16];
+       const jD = (...CC) => {
+           CC[eA[0]] = eA[1];
```

#### 500. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5471-L5477` → after: `L5079-L5085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5079-L5085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5079-L5085) · [Before (L5471-L5477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5471-L5477)

```diff
-           WW === TP[14] || Si || (Si = kW((() => {
-             if (si !== TP[13] && (0, dE.P)(WW) !== si) return TP[70];
-             for (let iW = TP[2]; iW < Mi[TP[0]]; iW++)
-               if ((0, dE[TP[33]])(dE[TP[225]], WW, [Mi[iW]])) return TP[70];
-             for (let iW = TP[2]; iW < Ki[TP[0]]; iW++)
-               if (WW[Ki[iW]] !== TP[14] && WW[Ki[iW]] !== TP[13]) return TP[70];
-             return TP[43]
+           lC === eA[12] || uD || (uD = XC((() => {
+             if (xD !== eA[5] && (eA[1], ma.S)(lC) !== xD) return eA[36];
+             for (let CC = eA[1]; CC < nD[eA[0]]; CC++)
+               if ((eA[1], ma[eA[79]])(ma[eA[156]], lC, [nD[CC]])) return eA[36];
+             for (let CC = eA[1]; CC < wD[eA[0]]; CC++)
+               if (lC[wD[CC]] !== eA[12] && lC[wD[CC]] !== eA[5]) return eA[36];
+             return eA[16]
```

#### 501. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5480-L5484` → after: `L5088-L5092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5088-L5092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5088-L5092) · [Before (L5480-L5484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5480-L5484)

```diff
-         yi = (0, dE[TP[15]])("RXZlbnQ=");
-       let Ti = HO[TP[227]][TP[242]],
-         Ji = TP[2];
-       const Hi = () => Ji++ === TP[9] ? (Ji = TP[2], lW(TP[43]) ? HO[TP[23]].CheckFuncHit : TP[2]) : TP[2],
-         ni = (0, dE[TP[181]])(TP[14]),
+         SD = (eA[1], ma[eA[13]])("RXZlbnQ=");
+       let BD = Bl[eA[157]][eA[173]],
+         sD = eA[1];
+       const ZD = () => sD++ === eA[38] ? (sD = eA[1], kC(eA[16]) ? Bl[eA[8]].CheckFuncHit : eA[1]) : eA[1],
+         UD = (eA[1], ma[eA[75]])(eA[12]),
```

#### 502. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5486-L5488` → after: `L5094-L5096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5094-L5096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5094-L5096) · [Before (L5486-L5488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5486-L5488)

```diff
-       for (let cW = TP[2]; cW < ui; cW++) {
-         const WW = (0, dE[TP[33]])(dE.ib, mW, [cW]);
-         ni[cW] = WW >= 99 && WW <= TP[204] ? WW : TP[2]
+       for (let ND = eA[1]; ND < TD; ND++) {
+         const pD = (eA[1], ma[eA[79]])(ma.hb, oC, [ND]);
+         UD[ND] = pD >= 99 && pD <= 122 ? pD : eA[1]
```

#### 503. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5491` → after: `L5099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5099) · [Before (L5491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5491)

```diff
-           return WW[TP[0]] = TP[3], typeof WW[TP[2]] === TP[215] + TP[216] && (0, dE[TP[33]])(dE.Z, WW[TP[1]], [(iW = WW[TP[2]], (0, dE.m)(dE.C, iW, []))]) !== TP[14];
+           return CC[eA[0]] = eA[3], typeof CC[eA[1]] === eA[128] + eA[129] && (eA[1], ma[eA[79]])(ma.W, CC[eA[4]], [(DC = CC[eA[1]], (0, ma.k)(ma.B, DC, []))]) !== eA[12];
```

#### 504. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5497-L5499` → after: `L5105-L5107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5105-L5107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5105-L5107) · [Before (L5497-L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5497-L5499)

```diff
-           [SP["Dispat" + TP[228] + TP[223]], () => !oi(EventTarget[TP[217] + TP[218]][TP[229] + TP[228] + TP[223]], di)],
-           [SP.PerformanceNow, () => !oi(performance[TP[230]], ei)],
-           [SP["DateNo" + TP[192]], () => !oi(Date[TP[230]], ei)]
+           [dA["Dispat" + eA[158] + eA[151]], () => !dD(EventTarget[eA[143] + eA[144]][eA[159] + eA[158] + eA[151]], MD)],
+           [dA.PerformanceNow, () => !dD(performance[eA[160]], ID)],
+           [dA.DateNow, () => !dD(Date[eA[160]], ID)]
```

#### 505. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5501-L5502` → after: `L5109-L5110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5109-L5110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5109-L5110) · [Before (L5501-L5502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5501-L5502)

```diff
-         gi = (0, dE[TP[181]])(TP[14]);
-       let Di = TP[2];
+         qD = (eA[1], ma[eA[75]])(eA[12]);
+       let tD = eA[1];
```

#### 506. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5504-L5506` → after: `L5112-L5114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5112-L5114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5112-L5114) · [Before (L5504-L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5504-L5506)

```diff
-         stackCheck: () => {
-           let WW = TP[14];
-           const iW = UP((() => (WW = xW(TP[70]), WW !== TP[14])));
+         stackCheck: (...CC) => {
+           tA(CC[eA[0]] = eA[1], CC[-eA[48]] = eA[12]);
+           const DC = BA((() => (CC[-eA[48]] = hC(eA[36]), CC[-eA[48]] !== eA[12])));
```

#### 507. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5508` → after: `L5116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5116) · [Before (L5508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5508)

```diff
-           return WW !== TP[14] && AW === TP[14] && (OW = WW[TP[31]], mW = WW[TP[32]], AW = (0, zN.x)(ZP(OW, mW))), iW
+           return CC[-eA[48]] !== eA[12] && QC === eA[12] && (lC = CC[-eA[48]][eA[24]], oC = CC[-eA[48]][eA[25]], QC = (0, oA.x)(xA(lC, oC))), DC
```

#### 508. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5510` → after: `L5118-L5119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5118-L5119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5118-L5119) · [Before (L5510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5510)

```diff
-         [TP[231] + TP[232]]: () => {
+         [eA[162] + eA[163]]: (...CC) => {
+           CC[eA[0]] = eA[1];
```

#### 509. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5513-L5515` → after: `L5122-L5124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5122-L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5122-L5124) · [Before (L5513-L5515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5513-L5515)

```diff
-           if (yW[Li]) return TP[4];
-           const iW = sP((() => EW[ci] ? TP[36] : TP[2]));
-           return iW !== TP[2] ? iW === TP[36] ? TP[36] : TP[2] : WW === kP ? TP[2] : WW === TP[7] ? TP[7] : (MW(), OW = Function[TP[217] + TP[218]], mW = TP[238], NW = (...WW) => (WW[TP[0]] = TP[1], WW[TP[2]].writable !== TP[70]), UP((() => {
+           if (uC[KD]) return eA[2];
+           const lC = ZA((() => aC[LD] ? eA[21] : eA[1]));
+           return lC !== eA[1] ? lC === eA[21] ? eA[21] : eA[1] : DC === sA ? eA[1] : DC === eA[48] ? eA[48] : (EC(), oC = Function[eA[143] + eA[144]], PC = eA[168], AC = (...CC) => (CC[eA[0]] = eA[4], CC[eA[1]].writable !== eA[36]), BA((() => {
```

#### 510. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5518` → after: `L5127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5127) · [Before (L5518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5518)

```diff
-           })) ? TP[35] : TP[2]);
+           })) ? eA[65] : eA[1]);
```

#### 511. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5522-L5523` → after: `L5131-L5132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5131-L5132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5131-L5132) · [Before (L5522-L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5522-L5523)

```diff
-         [TP[233] + "tSubChanged"]: (...WW) => {
-           if (WW[TP[0]] = TP[2], RW === BW || fW) return TP[43];
+         [eA[164] + "tSubChanged"]: (...CC) => {
+           if (CC[eA[0]] = eA[1], mC === HC || JC) return eA[16];
```

#### 512. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5527-L5529` → after: `L5136-L5138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5136-L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5136-L5138) · [Before (L5527-L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5527-L5529)

```diff
-         BL: (...WW) => {
-           HP(WW[TP[0]] = TP[2], WW[TP[18]] = ui);
-           for (let iW = TP[2]; iW < vi[TP[0]] + Di; iW++) {
+         eK: (...CC) => {
+           tA(CC[eA[0]] = eA[1], CC[-eA[161]] = TD);
+           for (let DC = eA[1]; DC < eD[eA[0]] + tD; DC++) {
```

#### 513. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5531` → after: `L5140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5140) · [Before (L5531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5531)

```diff
-             OW[TP[2]] < WW[TP[18]] && kW(OW[TP[1]]) && (WW[TP[18]] = OW[TP[2]])
+             lC[eA[1]] < CC[-eA[161]] && XC(lC[eA[4]]) && (CC[-eA[161]] = lC[eA[1]])
```

#### 514. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5533` → after: `L5142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5142) · [Before (L5533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5533)

```diff
-           return WW[TP[18]] < ui ? ni[WW[TP[18]]] : TP[2]
+           return CC[-eA[161]] < TD ? UD[CC[-eA[161]]] : eA[1]
```

#### 515. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5535-L5538` → after: `L5144-L5148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5144-L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5144-L5148) · [Before (L5535-L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5535-L5538)

```diff
-         lt: () => aW ? mO[TP[234]] : TP[21],
-         [TP[235] + TP[236] + "Subs"]: () => {
-           const WW = cW.l.KU[TP[235] + TP[236]];
-           return typeof WW === TP[237] && WW > TP[2] ? WW > TP[69] ? TP[69] : WW : TP[2]
+         CK: () => gC ? Dl.i : eA[105],
+         [eA[165] + eA[166] + "Subs"]: (...CC) => {
+           CC[eA[0]] = eA[1];
+           const DC = LC[eA[10]].BX[eA[165] + eA[166]];
+           return typeof DC === eA[167] && DC > eA[1] ? DC > eA[84] ? eA[84] : DC : eA[1]
```

#### 516. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5540-L5547` → after: `L5150-L5157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5150-L5157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5150-L5157) · [Before (L5540-L5547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5540-L5547)

```diff
-         ["getCom" + TP[246]]: (...WW) => {
-           HP(WW[TP[0]] = TP[2], WW[TP[241]] = TP[13], FW = TP[2]);
-           for (let OW = TP[2]; OW < nW; OW++) Ni(HW[OW], TP[70]);
-           for (let OW = TP[2]; OW < wi[TP[0]]; OW++) yW[wi[OW][TP[2]]] && Ni(wi[OW][TP[1]], TP[70]);
-           const iW = sP((() => jP(atob[TP[238]](), tW) ? TP[2] : TP[1]));
-           iW === TP[1] && Ni(TP[22], TP[70]), MW();
-           const mW = iW === kP ? kP : sP(((...WW) => {
-             WW[TP[0]] = TP[2];
+         ["getCom" + eA[179]]: (...CC) => {
+           tA(CC[eA[0]] = eA[1], CC[-eA[49]] = eA[5], NC = eA[1]);
+           for (let lC = eA[1]; lC < ZC; lC++) PD(sC[lC], eA[36]);
+           for (let lC = eA[1]; lC < vD[eA[0]]; lC++) uC[vD[lC][eA[1]]] && PD(vD[lC][eA[4]], eA[36]);
+           const DC = ZA((() => SA(atob[eA[168]](), bC) ? eA[1] : eA[4]));
+           DC === eA[4] && PD(eA[9], eA[36]), EC();
+           const oC = DC === sA ? sA : ZA(((...CC) => {
+             CC[eA[0]] = eA[1];
```

#### 517. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5549` → after: `L5159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5159) · [Before (L5549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5549)

```diff
-             return iW === TP[13] ? kP : iW[TP[239]] !== TP[13] ? TP[1] : TP[2]
+             return DC === eA[5] ? sA : DC[eA[169]] !== eA[5] ? eA[4] : eA[1]
```

#### 518. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5551` → after: `L5161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5161) · [Before (L5551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5551)

```diff
-           mW === TP[1] && Ni(TP[185], TP[70]);
+           oC === eA[4] && PD(eA[18], eA[36]);
```

#### 519. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5553` → after: `L5163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5163) · [Before (L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5553)

```diff
-           for (let OW = TP[2]; OW < ti[TP[0]] && !EW; OW++) yW[ti[OW][TP[2]]] && Ni(ti[OW][TP[1]], TP[70]);
+           for (let lC = eA[1]; lC < bD[eA[0]] && !aC; lC++) uC[bD[lC][eA[1]]] && PD(bD[lC][eA[4]], eA[36]);
```

#### 520. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5555-L5556` → after: `L5165-L5166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5165-L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5165-L5166) · [Before (L5555-L5556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5555-L5556)

```diff
-           WW[TP[46]] = TP[14], nW === TP[2] && (oW > TP[2] ? WW[TP[46]] = uW[TP[2]] : vW ? WW[TP[46]] = "fp" : NW || (WW[TP[46]] = yW[Zi] ? TP[240] : yW[xi] ? TP[222] : TP[14]));
-           for (let OW = TP[2]; OW < Ai[TP[0]] && !EW; OW++) yW[Ai[OW][TP[2]]] && Ni(Ai[OW][TP[1]], TP[70]);
+           CC[eA[37]] = eA[12], ZC === eA[1] && (TC > eA[1] ? CC[eA[37]] = UC[eA[1]] : IC ? CC[eA[37]] = "fp" : PC || (CC[eA[37]] = uC[cD] ? eA[150] : uC[hD] ? eA[170] : eA[12]));
+           for (let lC = eA[1]; lC < QD[eA[0]] && !aC; lC++) uC[QD[lC][eA[1]]] && PD(QD[lC][eA[4]], eA[36]);
```

#### 521. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5558-L5563` → after: `L5168-L5173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5168-L5173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5168-L5173) · [Before (L5558-L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5558-L5563)

```diff
-             LW = (0, iP[TP[8]])(),
-             cW = LW !== TP[14] && (0, Ci[TP[214]])(LW);
-           cW && !EW && Ni(LW, TP[43]), XW && Ni("ix", TP[43]), hW && Ni("il", TP[43]);
-           for (let OW = TP[2]; OW < oW; OW++) Ni(uW[OW], TP[70]);
-           for (let OW = TP[2]; OW < bi[TP[0]]; OW++) yW[bi[OW][TP[2]]] && Ni(bi[OW][TP[1]], TP[70]);
-           yW[ji] && Ni("mk:lk", TP[70]);
+             KC = (eA[1], LA[eA[28]])(),
+             LC = KC !== eA[12] && (eA[1], FD[eA[75]])(KC);
+           LC && !aC && PD(KC, eA[16]), VC && PD("ix", eA[16]), BC && PD("il", eA[16]);
+           for (let lC = eA[1]; lC < TC; lC++) PD(UC[lC], eA[36]);
+           for (let lC = eA[1]; lC < rD[eA[0]]; lC++) uC[rD[lC][eA[1]]] && PD(rD[lC][eA[4]], eA[36]);
+           uC[XD] && PD("mk:lk", eA[36]);
```

#### 522. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5565-L5568` → after: `L5175-L5178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5175-L5178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5175-L5178) · [Before (L5565-L5568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5565-L5568)

```diff
-             WW[TP[0]] = TP[1];
-             for (let iW = TP[2]; iW < ki[TP[0]]; iW++)
-               if (WW[TP[2]] === ki[iW]) return ki[iW];
-             return TP[14]
+             CC[eA[0]] = eA[4];
+             for (let DC = eA[1]; DC < ED[eA[0]]; DC++)
+               if (CC[eA[1]] === ED[DC]) return ED[DC];
+             return eA[12]
```

#### 523. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5570-L5572` → after: `L5180-L5183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5180-L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5180-L5183) · [Before (L5570-L5572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5570-L5572)

```diff
-           if (wW !== TP[14] && Ni(wW, TP[70]), OW !== TP[14] && KW(OW.emitReplaced) === TP[70] && Ni("mk:em", TP[70]), Si && Ni("3s", TP[43]), dE._ && Ni("3b", TP[43]), MW(), sW && Ni("3d", TP[43]), EW && Ni("3g", TP[43]), LW === TP[14] || cW || Ni(LW, TP[43]), AW !== TP[14] && N … [truncated]
-             const WW = KW(OW[TP[231] + "mMeshHitStac" + TP[234]]);
-             typeof WW === TP[30] && (UW = function(WW, iW, OW) {
+           if (vC !== eA[12] && PD(vC, eA[36]), lC !== eA[12] && xC(lC.emitReplaced) === eA[36] && PD("mk:em", eA[36]), uD && PD("3s", eA[16]), ma.Y && PD("3b", eA[16]), EC(), RC && PD("3d", eA[16]), aC && PD("3g", eA[16]), KC === eA[12] || LC || PD(KC, eA[16]), QC !== eA[12] && P … [truncated]
+             const CC = xC(lC[eA[162] + "mMeshHitStac" + eA[79]]);
+             typeof CC === eA[23] && (iC = function(CC, DC, lC) {
+               const oC = (0, aA.f)(CC);
```

#### 524. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5576` → after: `L5187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5187) · [Before (L5576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5576)

```diff
-             }(WW, ZW, ZW[TP[0]] - TP[1]))
+             }(CC, cC, cC[eA[0]] - eA[4]))
```

#### 525. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5579-L5582` → after: `L5190-L5203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5190-L5203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5190-L5203) · [Before (L5579-L5582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5579-L5582)

```diff
-           if (UW !== TP[14] && Ni(UW, TP[43]), bW === TP[14] && mO[TP[185]] !== TP[14] && HP((xW = mO[TP[185]], bW = (0, zN.i)(AP(xW).reader)), jW = bP(mO[TP[185]], KW((() => mO[TP[19]] === TP[14] ? TP[14] : (0, dE.lb)(mO[TP[19]]))))), bW !== TP[14] && Ni(bW, TP[43]), jW !== TP[1 … [truncated]
-           if (WW[TP[46]] === TP[14] && zW[TP[2]] && !(0, zN[TP[214]])(rW[TP[2]]))
-             for (let OW = TP[1]; OW < PW; OW++)
-               if (zW[OW] && (0, zN[TP[214]])(rW[OW])) {
+           if (iC !== eA[12] && PD(iC, eA[16]), rC === eA[12] && Dl[eA[54]] !== eA[12] && tA((hC = Dl[eA[54]], rC = (0, oA.j)(uA(hC).reader)), yC = jA(Dl[eA[54]], xC((() => Dl[eA[28]] === eA[12] ? eA[12] : (eA[1], ma.kb)(Dl[eA[28]]))))), rC !== eA[12] && PD(rC, eA[16]), yC !== eA[ … [truncated]
+           for (let lC = eA[1]; lC < yD[eA[0]]; lC++) {
+             const CC = yD[lC];
+             if (CC[eA[155]] < eA[1]) {
+               const DC = uC[CC[eA[25]]];
+               if (!DC) continue;
+               CC[eA[155]] = (eA[1], oA[eA[150]])(CC[eA[153]], DC, CC[eA[154]]);
+               for (let lC = eA[1]; lC < CC[eA[155]]; lC++) iD[CC[eA[154]][lC]] = eA[1]
+             }
+             for (let DC = eA[1]; DC < CC[eA[155]]; DC++) iD[CC[eA[154]][DC]] < oA[eA[28]] && PD(CC[eA[154]][DC], eA[16])
+           }
+           if (CC[eA[37]] === eA[12] && YC[eA[1]] && !(eA[1], oA[eA[75]])(zC[eA[1]]))
+             for (let lC = eA[4]; lC < AC; lC++)
+               if (YC[lC] && (eA[1], oA[eA[75]])(zC[lC])) {
```

#### 526. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5584-L5585` → after: `L5205-L5206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5205-L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5205-L5206) · [Before (L5584-L5585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5584-L5585)

```diff
-                 for (let iW = OW; iW > TP[2]; iW--) HP(rW[iW] = rW[iW - TP[1]], zW[iW] = zW[iW - TP[1]]);
-                 HP(rW[TP[2]] = WW, zW[TP[2]] = TP[70]);
+                 for (let DC = lC; DC > eA[1]; DC--) tA(zC[DC] = zC[DC - eA[4]], YC[DC] = YC[DC - eA[4]]);
+                 tA(zC[eA[1]] = CC, YC[eA[1]] = eA[36]);
```

#### 527. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5587-L5589` → after: `L5208-L5210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5208-L5210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5208-L5210) · [Before (L5587-L5589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5587-L5589)

```diff
-               } if (HP(WW[TP[8]] = TP[2], WW[TP[4]] = WW[TP[46]] === TP[14] ? TP[2] : PW), WW[TP[4]] > TP[2] && LW !== TP[14] && cW && !EW) {
-             for (let iW = WW[TP[4]]; iW > TP[2]; iW--) HP(rW[iW] = rW[iW - TP[1]], zW[iW] = zW[iW - TP[1]]);
-             HP(rW[TP[2]] = LW, zW[TP[2]] = TP[43], WW[TP[8]] = TP[1], WW[TP[4]]++)
+               } if (tA(CC[eA[28]] = eA[1], CC[eA[2]] = CC[eA[37]] === eA[12] ? eA[1] : AC), CC[eA[2]] > eA[1] && KC !== eA[12] && LC && !aC) {
+             for (let DC = CC[eA[2]]; DC > eA[1]; DC--) tA(zC[DC] = zC[DC - eA[4]], YC[DC] = YC[DC - eA[4]]);
+             tA(zC[eA[1]] = KC, YC[eA[1]] = eA[16], CC[eA[28]] = eA[4], CC[eA[2]]++)
```

#### 528. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5591-L5598` → after: `L5212-L5219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5212-L5219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5212-L5219) · [Before (L5591-L5598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5591-L5598)

```diff
-           if (WW[-TP[187]] = TP[2], QW++ % TP[3] === TP[1])
-             for (let OW = TP[1]; OW < FW; OW++) Pi(OW) < Pi(WW[-TP[187]]) && (WW[-TP[187]] = OW);
-           const lW = rW[WW[-TP[187]]];
-           (zW[WW[-TP[187]]] ? Oi : ii)[lW] = Wi++;
-           const kW = WW[-TP[187]] >= WW[TP[8]] && WW[-TP[187]] < WW[TP[4]];
-           if (!zW[WW[-TP[187]]] || lW === WW[TP[46]] || WW[-TP[187]] === TP[2] && !kW) return lW === TP[223] ? (0, zN.y)(yW[li], zN[TP[20]]) : lW;
-           const SW = (WW[TP[241]] = WW[TP[46]]) !== TP[14] && void 0 !== WW[TP[241]] ? WW[TP[241]] : rW[TP[2]];
-           return SW !== mi && HP(mi = SW, Ei = (0, dE[TP[181]])(TP[14])), Ei[lW] ??= (0, zN[TP[240]])(lW, SW)
+           if (CC[eA[54]] = eA[1], pC++ % eA[3] === eA[4])
+             for (let lC = eA[4]; lC < NC; lC++) AD(lC) < AD(CC[eA[54]]) && (CC[eA[54]] = lC);
+           const kC = zC[CC[eA[54]]];
+           (YC[CC[eA[54]]] ? lD : DD)[kC] = CD++, YC[CC[eA[54]]] || iD[kC] === eA[5] || iD[kC]++;
+           const XC = CC[eA[54]] >= CC[eA[28]] && CC[eA[54]] < CC[eA[2]];
+           if (!YC[CC[eA[54]]] || kC === CC[eA[37]] || CC[eA[54]] === eA[1] && !XC) return kC === eA[151] ? (eA[1], oA[eA[171]])(uC[kD], oA[eA[54]]) : kC;
+           const nC = (CC[-eA[49]] = CC[eA[37]]) !== eA[12] && CC[-eA[49]] !== void eA[1] ? CC[-eA[49]] : zC[eA[1]];
+           return nC !== oD && tA(oD = nC, aD = (eA[1], ma[eA[75]])(eA[12])), aD[kC] ??= (eA[1], oA[eA[172]])(kC, nC)
```

#### 529. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5601-L5603` → after: `L5222-L5224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5222-L5224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5222-L5224) · [Before (L5601-L5603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5601-L5603)

```diff
-       let fi = HO[TP[227]][TP[242]];
-       const Xi = () => Ti !== HO[TP[227]][TP[242]] ? Ti : fi;
-       let Bi = TP[2],
+       let OD = Bl[eA[157]][eA[173]];
+       const VD = () => BD !== Bl[eA[157]][eA[173]] ? BD : OD;
+       let HD = eA[1],
```

#### 530. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5605-L5606` → after: `L5226-L5227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5226-L5227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5226-L5227) · [Before (L5605-L5606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5605-L5606)

```diff
-         Ri = TP[2],
-         Gi = TP[2];
+         mD = eA[1],
+         fD = eA[1];
```

#### 531. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5610` → after: `L5231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5231) · [Before (L5610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5610)

```diff
-           WW[TP[0]] = TP[1];
+           CC[eA[0]] = eA[4];
```

#### 532. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5613-L5617` → after: `L5234-L5238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5234-L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5234-L5238) · [Before (L5613-L5617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5613-L5617)

```diff
-             if (typeof iW === TP[215] + TP[216] && !(WW[TP[2]] instanceof iW) && !(0, dE[TP[226]])(WW[TP[2]])) return Ti = HO[TP[227]].NotEvent, TP[2];
-             if (WW[TP[2]].isTrusted === TP[43]) return TP[2];
-             let OW = TP[2];
-             for (const mW in WW[TP[2]]) OW++;
-             return OW < TP[26] ? (Ti = HO[TP[227]]["FewPropertie" + TP[15]], TP[2]) : Hi()
+             if (typeof DC === eA[128] + eA[129] && !(CC[eA[1]] instanceof DC) && !(eA[1], ma.H)(CC[eA[1]])) return BD = Bl[eA[157]].NotEvent, eA[1];
+             if (CC[eA[1]].isTrusted === eA[16]) return eA[1];
+             let lC = eA[1];
+             for (const oC in CC[eA[1]]) lC++;
+             return lC < eA[44] ? (BD = Bl[eA[157]]["FewPropertie" + eA[13]], eA[1]) : ZD()
```

#### 533. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5619` → after: `L5240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5240) · [Before (L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5619)

```diff
-           return TP[2]
+           return eA[1]
```

#### 534. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5625` → after: `L5246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5246) · [Before (L5625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5625)

```diff
-             return TP[2]
+             return eA[1]
```

#### 535. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5629-L5630` → after: `L5250-L5251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5250-L5251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5250-L5251) · [Before (L5629-L5630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5629-L5630)

```diff
-         watchHeld: (WW, iW) => {
-           let OW;
+         watchHeld: (...CC) => {
+           tA(CC[eA[0]] = eA[3], CC[eA[3]] = eA[5]);
```

#### 536. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5632` → after: `L5253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5253) · [Before (L5632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5632)

```diff
-             OW = iW()
+             CC[eA[3]] = CC[eA[4]]()
```

#### 537. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5634` → after: `L5255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5255) · [Before (L5634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5634)

```diff
-           gi[Di++] = [WW, () => !mW || iW() !== OW]
+           qD[tD++] = [CC[eA[1]], () => !DC || CC[eA[4]]() !== CC[eA[3]]]
```

#### 538. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5636-L5637` → after: `L5257-L5258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5257-L5258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5257-L5258) · [Before (L5636-L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5636-L5637)

```diff
-         hZ: (...WW) => {
-           WW[TP[0]] = TP[2];
+         jc: (...CC) => {
+           CC[eA[0]] = eA[1];
```

#### 539. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5640-L5642` → after: `L5261-L5263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5261-L5263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5261-L5263) · [Before (L5640-L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5640-L5642)

```diff
-             if (HP(WW[TP[0]] = TP[1], WW[TP[18]] = TP[13], WW[TP[19]] = TP[13]), OW !== TP[14]) {
-               const iW = KW(OW.eL),
-                 mW = "v3" === iW ? TP[4] : "v5" === iW ? TP[9] : "v6" === iW ? TP[7] : TP[3];
+             if (tA(CC[eA[0]] = eA[4], CC[eA[26]] = eA[5], CC[eA[3]] = eA[5]), lC !== eA[12]) {
+               const DC = xC(lC.Hb),
+                 oC = "v3" === DC ? eA[2] : "v5" === DC ? eA[38] : "v6" === DC ? eA[48] : eA[3];
```

#### 540. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5644-L5645` → after: `L5265-L5266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5265-L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5265-L5266) · [Before (L5644-L5645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5644-L5645)

```diff
-               const EW = KW(OW["inbuil" + TP[244] + TP[245]]);
-               typeof EW === TP[237] && EW >= TP[2] && EW <= TP[10] && (EW | TP[2]) === EW && (Ri = EW), HP(WW[TP[18]] = KW(OW.reflectApplyHit), WW[TP[19]] = KW(OW.definerHit))
+               const aC = xC(lC["inbuil" + eA[177] + eA[178]]);
+               typeof aC === eA[167] && aC >= eA[1] && aC <= eA[174] && (aC | eA[1]) === aC && (mD = aC), tA(CC[eA[26]] = xC(lC.reflectApplyHit), CC[eA[3]] = xC(lC.definerHit))
```

#### 541. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5647-L5650` → after: `L5268-L5271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5268-L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5268-L5271) · [Before (L5647-L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5647-L5650)

```diff
-             const iW = WW[TP[2]] ? TP[51] : "11" === WW[TP[19]] ? TP[10] : "13" === WW[TP[19]] ? TP[99] : WW[TP[18]] !== TP[13] && WW[TP[18]] !== TP[14] ? TP[3] : "10" === WW[TP[19]] ? TP[26] : "12" === WW[TP[19]] ? TP[57] : TP[2];
-             iW !== TP[2] && (Gi = iW)
-           })(iW), Bi++ % 10 === TP[2] && (Yi(), UP((() => !jP(EW[NW][TP[238]][TP[238]](), tW))) && (fi = fi === HO[TP[227]][TP[243]] ? HO[TP[227]][TP[243]] : HO[TP[227]].Fr), UP((() => !jP(EW[NW][TP[238]](), tW))) && (fi = HO[TP[227]][TP[243]])), {
-             flags: iW ? HO[TP[23]].Butto : TP[2],
+             const DC = CC[eA[1]] ? eA[63] : "11" === CC[eA[3]] ? eA[174] : "13" === CC[eA[3]] ? eA[175] : CC[eA[26]] !== eA[5] && CC[eA[26]] !== eA[12] ? eA[3] : "10" === CC[eA[3]] ? eA[44] : "12" === CC[eA[3]] ? eA[49] : eA[1];
+             DC !== eA[1] && (fD = DC)
+           })(DC), HD++ % 10 === eA[1] && (jD(), BA((() => !SA(aC[PC][eA[168]][eA[168]](), bC))) && (OD = OD === Bl[eA[157]][eA[176]] ? Bl[eA[157]][eA[176]] : Bl[eA[157]].Fr), BA((() => !SA(aC[PC][eA[168]](), bC))) && (OD = Bl[eA[157]][eA[176]])), {
+             flags: DC ? Bl[eA[8]].Butto : eA[1],
```

#### 542. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5652-L5655` → after: `L5273-L5276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5273-L5276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5273-L5276) · [Before (L5652-L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5652-L5655)

```diff
-               [HO[TP[5]].PhysicsVersion, qi],
-               [HO[TP[5]]["Inbuil" + TP[244] + TP[245]], Ri],
-               [HO[TP[5]]["AltCom" + TP[246]], Gi],
-               [HO[TP[5]]["ProbeUsedPro" + TP[181]], Xi()]
+               [Bl[eA[9]].PhysicsVersion, WD],
+               [Bl[eA[9]]["Inbuil" + eA[177] + eA[178]], mD],
+               [Bl[eA[9]]["AltCom" + eA[179]], fD],
+               [Bl[eA[9]]["ProbeUsedPro" + eA[147]], VD()]
```

#### 543. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5661-L5663` → after: `L5282-L5285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5282-L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5282-L5285) · [Before (L5661-L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5661-L5663)

```diff
-     const nP = "[bloxd-wasm-client]",
-       uP = "bloxdWasmDownloadFailed",
-       oP = BO.g,
+     const FA = "[bloxd-wasm-client]";
+     (0, El.n)(SP.E);
+     const JA = "bloxdWasmDownloadFailed",
+       OA = Vl.h,
```

#### 544. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5709-L5710` → after: `L5329-L5330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5329-L5330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5329-L5330) · [Before (L5709-L5710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5709-L5710)

```diff
-         var WW;
-         null === (WW = this.player) || void 0 === WW || WW.cancelPreload(), this.freeSounds()
+         var CC, DC;
+         null === (CC = this.player) || void 0 === CC || CC.liftMuffle(), null === (DC = this.player) || void 0 === DC || DC.cancelPreload(), this.freeSounds()
```

#### 545. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5753` → after: `L5373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5373) · [Before (L5753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5753)

```diff
-         if (this.stopped) return SO.c;
+         if (this.stopped) return xl.e;
```

#### 546. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5782` → after: `L5402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5402) · [Before (L5782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5782)

```diff
-               EW = YO(mW > 0 ? iW / mW : iW > 0 ? cW.volume : 0),
+               aC = nl(oC > 0 ? DC / oC : DC > 0 ? LC.volume : 0),
```

#### 547. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5812` → after: `L5432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5432) · [Before (L5812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5812)

```diff
-     }((0, EO.d)(), !0);
+     }((0, ll.e)(), !0);
```

#### 548. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5815` → after: `L5435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5435) · [Before (L5815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5815)

```diff
-         client: String(oi.d)
+         client: String(UD.c)
```

#### 549. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5832-L5833` → after: `L5452-L5495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5452-L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5452-L5495) · [Before (L5832-L5833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5832-L5833)

```diff
-       KL = null,
-       SL = null,
+       sK = null;
+     const ZK = function(CC) {
+       let {
+         load: DC,
+         coreReady: lC,
+         prestartWorldgen: oC,
+         markLoaded: aC
+       } = CC;
+       const PC = new Set,
+         AC = function(CC, lC) {
+           let oC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
+           return DC(CC).then((() => {
+             oC() && aC({
+               atMs: performance.now(),
+               by: lC
+             })
+ ... (28 more added lines; see GitHub link above)
```

#### 550. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5859` → after: `L5521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5521) · [Before (L5859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5859)

```diff
-           console.error(`${nP} a startup listener threw`, iW)
+           console.error(`${FA} a startup listener threw`, DC)
```

#### 551. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5868-L5869` → after: `L5530-L5532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5530-L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5530-L5532) · [Before (L5868-L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5868-L5869)

```diff
-       RL = -1 / 0,
-       GL = -1 / 0,
+       DL = -1 / 0;
+     const lL = 1 << 25;
+     let oL = -1 / 0,
```

#### 552. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5939` → after: `L5602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5602) · [Before (L5939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5939)

```diff
-       console.warn(`${nP} chunk cancels from the server this session: ${WW}`)
+       console.warn(`${FA} chunk cancels from the server this session: ${CC}`)
```

#### 553. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5954` → after: `L5618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5618) · [Before (L5954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5954)

```diff
-     const Nw = new Jm.e(new IO.d);
+     const yv = new so.d(new fl.e);
```

#### 554. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5956-L5957` → after: `L5620-L5639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5620-L5639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5620-L5639) · [Before (L5956-L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5956-L5957)

```diff
-       Lw = null,
-       ww = null,
+       Xv = null;
+     const Rv = new class {
+       constructor(CC) {
+         this.game = null, this.firstSeen = void 0, this.firstSeen = !CC
+       }
+       get watching() {
+         return null !== this.game
+       }
+       joined(CC) {
+         this.firstSeen ? CC !== this.game && (this.game = null) : null !== CC && (this.firstSeen = !0, this.game = CC)
+       }
+       frame(CC, DC) {
+         const lC = this.game;
+         return null === lC ? null : CC === lC ? (this.game = null, null) : function(CC) {
+           const DC = sl.X.PlayerBound | sl._.PlayerChunk;
+           return (CC & DC) === DC
+ ... (4 more added lines; see GitHub link above)
```

#### 555. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5961` → after: `L5643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5643) · [Before (L5961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5961)

```diff
-         this.iZ = WW, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.BL = !1
+         this.zb = CC, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.eK = !1
```

#### 556. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5972` → after: `L5654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5654) · [Before (L5972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5972)

```diff
-         this.lastFrameMs = OW, this.lossPending && iW && (0, tO.g)(WW) ? (null === this.undrawnSinceMs || mW > 1e3) && (this.undrawnSinceMs = OW) : this.undrawnSinceMs = null, this.show(this.BL || null !== this.undrawnSinceMs && OW - this.undrawnSinceMs >= 2e3)
+         this.lastFrameMs = lC, this.lossPending && DC && (0, Ll.e)(CC) ? (null === this.undrawnSinceMs || oC > 1e3) && (this.undrawnSinceMs = lC) : this.undrawnSinceMs = null, this.show(this.eK || null !== this.undrawnSinceMs && lC - this.undrawnSinceMs >= 2e3)
```

#### 557. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5975` → after: `L5657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5657) · [Before (L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5975)

```diff
-         this.BL = WW, this.show(WW || this.shown)
+         this.eK = CC, this.show(CC || this.shown)
```

#### 558. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5978` → after: `L5660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5660) · [Before (L5978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5978)

```diff
-         this.BL = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
+         this.eK = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
```

#### 559. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5981` → after: `L5663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5663) · [Before (L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5981)

```diff
-         WW !== this.shown && (this.shown = WW, this.iZ(WW))
+         CC !== this.shown && (this.shown = CC, this.zb(CC))
```

#### 560. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5984` → after: `L5666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5666) · [Before (L5984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5984)

```diff
-       cW.l.iZ(AW.h, WW)
+       LC.h.zb(QC.q, CC)
```

#### 561. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5989-L5990` → after: `L5671-L5672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5671-L5672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5671-L5672) · [Before (L5989-L5990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5989-L5990)

```diff
-           let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bO.k;
-           this.iZ = WW, this.hidden = iW, this.countdown = null, this.stuckJoins = 0, this.stuck = null
+           let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kl.g;
+           this.zb = CC, this.hidden = DC, this.countdown = null, this.stuckJoins = 0, this.stuck = null
```

#### 562. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6005` → after: `L5687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5687) · [Before (L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6005)

```diff
-           WW !== this.stuck && (this.stuck = WW, this.iZ(WW))
+           CC !== this.stuck && (this.stuck = CC, this.zb(CC))
```

#### 563. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6008` → after: `L5690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5690) · [Before (L6008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6008)

```diff
-         cW.l.iZ(AW.d, WW)
+         LC.h.zb(QC.g, CC)
```

#### 564. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6013` → after: `L5695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5695) · [Before (L6013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6013)

```diff
-           this.wZ = WW, this.now = iW, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
+           this.Pc = CC, this.now = DC, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
```

#### 565. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6023` → after: `L5705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5705) · [Before (L6023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6023)

```diff
-           (0, tO.g)(WW) && iW && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
+           (0, Ll.e)(CC) && DC && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
```

#### 566. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6030` → after: `L5712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5712) · [Before (L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6030)

```diff
-           return null !== iW && WW - iW.atMs < 3e4 ? iW : null
+           return null !== DC && CC - DC.atMs < 3e4 ? DC : null
```

#### 567. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6040` → after: `L5722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5722) · [Before (L6040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6040)

```diff
-               firstLostAtMs: null !== (iW = null === mW || void 0 === mW ? void 0 : mW.firstLostAtMs) && void 0 !== iW ? iW : WW.lostAtMs,
+               firstLostAtMs: null !== (DC = null === oC || void 0 === oC ? void 0 : oC.firstLostAtMs) && void 0 !== DC ? DC : CC.lostAtMs,
```

#### 568. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6044` → after: `L5726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5726) · [Before (L6044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6044)

```diff
-             this.wZ(`webgl_restored_${EW}_${WW.delay}`, `WebGL2 context restored (${EW}, wasm)`)
+             this.Pc(`webgl_restored_${aC}_${CC.delay}`, `WebGL2 context restored (${aC}, wasm)`)
```

#### 569. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6052` → after: `L5734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5734) · [Before (L6052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6052)

```diff
-               mW = null === OW ? WW.delay : (0, ZO.i)(this.now() - OW.firstLostAtMs),
+               oC = null === lC ? CC.delay : (0, vl.o)(this.now() - lC.firstLostAtMs),
```

#### 570. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6054` → after: `L5736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5736) · [Before (L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6054)

```diff
-             this.wZ(`webgl_rejoin_${EW}_${mW}`, "WebGL2 context not restored: rejoining (wasm)")
+             this.Pc(`webgl_rejoin_${aC}_${oC}`, "WebGL2 context not restored: rejoining (wasm)")
```

#### 571. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6062` → after: `L5744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5744) · [Before (L6062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6062)

```diff
-             delay: (0, ZO.i)(this.now() - WW),
+             delay: (0, vl.o)(this.now() - CC),
```

#### 572. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6070` → after: `L5752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5752) · [Before (L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6070)

```diff
-           this.deps = WW, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
+           this.deps = CC, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
```

#### 573. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6105` → after: `L5787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5787) · [Before (L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6105)

```diff
-             mW = () => this.lastLostAtMs + PO.b + 5e3,
+             oC = () => this.lastLostAtMs + al.e + 5e3,
```

#### 574. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6123` → after: `L5805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5805) · [Before (L6123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6123)

```diff
-           const iW = (0, xO.f)(this.storage);
+           const DC = (0, bl.h)(this.storage);
```

#### 575. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6141-L6142` → after: `L5823-L5824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5823-L5824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5823-L5824) · [Before (L6141-L6142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6141-L6142)

```diff
-             } = (0, xO.h)(WW, iW - OW);
-             this.deps.wZ(mW, EW)
+             } = (0, bl.o)(CC, DC - lC);
+             this.deps.Pc(oC, aC)
```

#### 576. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6146` → after: `L5828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5828) · [Before (L6146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6146)

```diff
-           this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(xO.b)
+           this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(bl.d)
```

#### 577. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6149` → after: `L5831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5831) · [Before (L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6149)

```diff
-           this.storage.setItem(xO.b, WW)
+           this.storage.setItem(bl.d, CC)
```

#### 578. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6152-L6153` → after: `L5834-L5835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5834-L5835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5834-L5835) · [Before (L6152-L6153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6152-L6153)

```diff
-         wZ: xm.reportRenderRecovery,
-         probe: () => AO("rust_webgl1" === (0, AN.B)()),
+         Pc: ho.reportRenderRecovery,
+         probe: () => hl("rust_webgl1" === (0, SP.E)()),
```

#### 579. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6169-L6170` → after: `L5852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5852) · [Before (L6169-L6170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6169-L6170)

```diff
-       } = Gc;
-       return {
+       } = ov, oC = {
```

#### 580. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6172` → after: `L5854-L5860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5854-L5860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5854-L5860) · [Before (L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6172)

```diff
-         renderer: KO.e[iW]
+         renderer: Rl.d[lC]
+       };
+       return CC === DC ? oC : {
+         ...oC,
+         contextEvents: CC,
+         noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
+         backing: CC
```

#### 581. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6177` → after: `L5865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5865) · [Before (L6177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6177)

```diff
-       return EL ??= Promise.all([OW.e(177), OW.e(91), OW.e(224), OW.e(158), OW.e(245), OW.e(244), OW.e(243), OW.e(222), OW.e(50), OW.e(161), OW.e(242), OW.e(72)]).then((() => OW(44911))).then((WW => (mL = WW, Object.assign(globalThis, {
+       return cK ??= Promise.all([lC.e(173), lC.e(92), lC.e(227), lC.e(246), lC.e(157), lC.e(154), lC.e(251), lC.e(250), lC.e(226), lC.e(51), lC.e(249), lC.e(73)]).then((() => lC(54161))).then((CC => (bK = CC, Object.assign(globalThis, {
```

#### 582. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6185-L6186` → after: `L5873-L5874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5873-L5874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5873-L5874) · [Before (L6185-L6186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6185-L6186)

```diff
-       return OL ??= OW.e(70).then((() => OW(54800))).catch((WW => {
-         throw OL = null, new qW.b(WW)
+       return vK ??= lC.e(71).then((() => lC(55438))).catch((CC => {
+         throw vK = null, new WC.c(CC)
```

#### 583. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6211-L6212` → after: `L5899-L5900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5899-L5900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5899-L5900) · [Before (L6211-L6212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6211-L6212)

```diff
-       iL || (iL = !0, cN.f.setHost(new yw), (0, jm.n)(), EN.h.setFollower(Dt), Object.assign(globalThis, {
-         bloxdPreviews: cN.f
+       LK || (LK = !0, EP.h.setHost(new ev), (0, yo.o)(), yP.d.setFollower(zb), Object.assign(globalThis, {
+         bloxdPreviews: EP.h
```

#### 584. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6225` → after: `L5913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5913) · [Before (L6225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6225)

```diff
-       WL = !0, jw = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Uw = !jw, console.info(`${nP} starting`), QP || (QP = !0, (0, AW.J)(new kO(zw, Nt, Kw)), (0, xW.o)(new sO), (0, AW.F)(new MO((() => performance.now() - RL))), (0, AW.v)()),  … [truncated]
+       KK = !0, Bv = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), sv = !Bv, console.info(`${FA} starting`), AK || (AK = !0, (0, QC.bb)(new yl(vb, ib, dv)), (0, hC.n)(new il), (0, QC.ab)(new Xl((() => performance.now() - DL))), (0, QC.T)()) … [truncated]
```

#### 585. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6228` → after: `L5916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5916) · [Before (L6228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6228)

```diff
-         iW = yP("t9kd9lifxzi", (() => {
+         DC = IA("hqnp2vl8ecu", (() => {
```

#### 586. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6230-L6231` → after: `L5918-L5919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5918-L5919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5918-L5919) · [Before (L6230-L6231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6230-L6231)

```diff
-           return null !== (WW = null === (iW = kL) || void 0 === iW ? void 0 : iW.ws) && void 0 !== WW ? WW : null
-         }), WW, "jckntermls")
+           return null !== (CC = null === (DC = jK) || void 0 === DC ? void 0 : DC.ws) && void 0 !== CC ? CC : null
+         }), CC, "kjpltcfvgw")
```

#### 587. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6233` → after: `L5921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5921) · [Before (L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6233)

```diff
-         console.error(`${nP} probes`, EW)
+         console.error(`${FA} probes`, aC)
```

#### 588. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6237` → after: `L5925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5925) · [Before (L6237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6237)

```diff
-           iW = (0, YE.h)();
+           DC = (0, ea.g)();
```

#### 589. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6250` → after: `L5938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5938) · [Before (L6250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6250)

```diff
-             lobby: null !== (iW = OW.get("lobby")) && void 0 !== iW ? iW : null
+             lobby: null !== (DC = lC.get("lobby")) && void 0 !== DC ? DC : null
```

#### 590. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6253` → after: `L5941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5941) · [Before (L6253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6253)

```diff
-         if (WW) return (0, di.i)(WW.game) && pt().request(), void uw(WW.game, WW.lobby);
+         if (CC) return (0, TD.l)(CC.game) && Nb().request(), void Vv(CC.game, CC.lobby);
```

#### 591. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6259` → after: `L5947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5947) · [Before (L6259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6259)

```diff
-               await (0, qW.h)(WW), lc = tt(new WebSocket(iW)), null !== lc && NN.d.setGame(null), Hw()
+               await (0, WC.k)(CC), wL = nb(new WebSocket(DC)), null !== wL && iP.e.setGame(null), Jv()
```

#### 592. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6261` → after: `L5949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5949) · [Before (L6261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6261)

```diff
-               console.error(`${nP} ?ws=${iW} did not attach`, EW)
+               console.error(`${FA} ?ws=${DC} did not attach`, aC)
```

#### 593. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6268-L6269` → after: `L5956-L5957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5956-L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5956-L5957) · [Before (L6268-L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6268-L6269)

```diff
-         const tW = (0, AN.O)();
-         let xW = await (0, AN.J)();
+         const bC = (0, SP.S)();
+         let hC = await (0, SP.L)();
```

#### 594. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6272` → after: `L5960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5960) · [Before (L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6272)

```diff
-             return !(0, Ri.v)((0, Ri.y)(), nt, WW, Ri.e) && (0, Ri.r)(nt, WW, Ri.e)
+             return !(0, HD.t)((0, HD.w)(), Vb, CC, HD.b) && (0, HD.q)(Vb, CC, HD.b)
```

#### 595. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6281` → after: `L5969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5969) · [Before (L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6281)

```diff
-               console.warn(`${nP} ${OW}: waiting for a WebGL context`);
+               console.warn(`${FA} ${lC}: waiting for a WebGL context`);
```

#### 596. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6286` → after: `L5974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5974) · [Before (L6286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6286)

```diff
-                     const WW = await (0, AN.R)();
+                     const CC = await (0, SP.W)();
```

#### 597. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6288` → after: `L5976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5976) · [Before (L6288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6288)

```diff
-                       Kl: WW
+                       yk: CC
```

#### 598. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6292` → after: `L5980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5980) · [Before (L6292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6292)

```diff
-                     const OW = (0, yi.g)("blockedAfterLoss" === iW ? "graphicsLost" : "noContext");
+                     const lC = (0, uD.f)("blockedAfterLoss" === DC ? "graphicsLost" : "noContext");
```

#### 599. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6306` → after: `L5994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R5994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L5994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L5994) · [Before (L6306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6306)

```diff
-                   detail: `${OW}; ${WW}`,
+                   detail: `${lC}; ${CC}`,
```

#### 600. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6316` → after: `L6004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6004) · [Before (L6316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6316)

```diff
-                 Kl: LW
+                 yk: KC
```

#### 601. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6318` → after: `L6006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6006) · [Before (L6318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6318)

```diff
-               if (!(0, BO.r)(LW)) {
+               if (!(0, Vl.u)(KC)) {
```

#### 602. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6320` → after: `L6008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6008) · [Before (L6320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6320)

```diff
-                 const WW = null !== (cW = null === LW || void 0 === LW ? void 0 : LW.backend) && void 0 !== cW ? cW : "none";
+                 const CC = null !== (LC = null === KC || void 0 === KC ? void 0 : KC.backend) && void 0 !== LC ? LC : "none";
```

#### 603. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6331` → after: `L6019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6019) · [Before (L6331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6331)

```diff
-                 }), null !== LW && (0, AN.L)(LW.backend)
+                 }), null !== KC && (0, SP.Q)(KC.backend)
```

#### 604. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6340` → after: `L6028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6028) · [Before (L6340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6340)

```diff
-           xW = iW.Kl
+           hC = DC.yk
```

#### 605. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6343` → after: `L6031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6031) · [Before (L6343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6343)

```diff
-           const OW = (0, BO.r)(WW) ? ut(WW, iW) : null;
+           const lC = (0, Vl.u)(CC) ? Hb(CC, DC) : null;
```

#### 606. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6345` → after: `L6033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6033) · [Before (L6345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6345)

```diff
-           console.warn(`${nP} ${OW.detail}: picking again in ${Jt} ms`), await new Promise((WW => {
+           console.warn(`${FA} ${lC.detail}: picking again in ${Fb} ms`), await new Promise((CC => {
```

#### 607. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6348-L6349` → after: `L6036-L6037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6036-L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6036-L6037) · [Before (L6348-L6349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6348-L6349)

```diff
-           const mW = await (0, AN.R)();
-           if (!(0, BO.r)(mW)) {
+           const oC = await (0, SP.W)();
+           if (!(0, Vl.u)(oC)) {
```

#### 608. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6353-L6354` → after: `L6041-L6042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6041-L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6041-L6042) · [Before (L6353-L6354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6353-L6354)

```diff
-               backend: null !== (EW = null === mW || void 0 === mW ? void 0 : mW.backend) && void 0 !== EW ? EW : "none"
-             }), null !== mW && (0, AN.L)(mW.backend)
+               backend: null !== (aC = null === oC || void 0 === oC ? void 0 : oC.backend) && void 0 !== aC ? aC : "none"
+             }), null !== oC && (0, SP.Q)(oC.backend)
```

#### 609. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6358` → after: `L6046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6046) · [Before (L6358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6358)

```diff
-         if ((0, xm.setCrashBackend)((0, BO.r)(lW) ? "unsupported" : null !== (iW = null === lW || void 0 === lW ? void 0 : lW.backend) && void 0 !== iW ? iW : "none"), (0, BO.r)(lW)) return function(WW) {
+         if ((0, ho.setCrashBackend)((0, Vl.u)(kC) ? "unsupported" : null !== (DC = null === kC || void 0 === kC ? void 0 : kC.backend) && void 0 !== DC ? DC : "none"), (0, Vl.u)(kC)) return function(CC) {
```

#### 610. `bundles/preprod.bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6365` → after: `L6053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074R6053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-299c0eb7cd76e21c59ecd7f1015053bec16559536b1cb246b2c693e3a68ab074) · [After (L6053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6053) · [Before (L6365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/wasmPlay.js#L6365)

```diff
-           if (EW && (0, qi.u)()) return (0, xm.reportNoBackendRetry)("reload", iW, OW, mW), void ot(`${OW}, again after ${Jt} ms`);
+           if (aC && (0, VD.t)()) return (0, ho.reportNoBackendRetry)("reload", DC, lC, oC), void Wb(`${lC}, again after ${Fb} ms`);
```
