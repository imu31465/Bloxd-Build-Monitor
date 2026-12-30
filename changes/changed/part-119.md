# Changed — Bundle Modifications Report (Part 119 / 137)

- **Updated at**: `2026-12-31T03:58 JST`
- **Part**: `119 / 137` (**401** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 118](part-118.md) · [Part 120 →](part-120.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (f61kqq.249dffbe → 1snwdh.321deb68 · continued)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (132 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db)

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499)

```diff
-           return mm && null !== (xm = null === (Qm = this.getMeta(mm)) || void 0 === Qm ? void 0 : Qm.id) && void 0 !== xm ? xm : -1
+           return DD && null !== (ED = null === (aD = this.getMeta(DD)) || void 0 === aD ? void 0 : aD.id) && void 0 !== ED ? ED : -1
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566)

```diff
-         return am ? Xm ? nm && Ax.has(Jx(Qm)) ? am : "*".repeat(am.length) : Om ? Om(Qm, am, xm) : am : am
+         return cD ? mD ? TD && wE.has(WE(aD)) ? cD : "*".repeat(cD.length) : kD ? kD(aD, cD, ED) : cD : cD
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L588-L590` → after: `L588-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590) · [Before (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590)

```diff
-           if (Tx.test(gm) || rx.test(gm)) return `url(${Ym}${gm}${Ym})`;
-           if (dx.test(gm)) return `url(${Ym}${gm}${Ym})`;
-           if ("/" === gm[0]) return `url(${Ym}${function(mm){let xm="";return xm=mm.indexOf("//")>-1?mm.split("/").slice(0,3).join("/"):mm.split("/")[0],xm=xm.split("?")[0],xm}(xm)+gm}${Ym})`;
+           if (GE.test(vD) || tE.test(vD)) return `url(${nD}${vD}${nD})`;
+           if (KE.test(vD)) return `url(${nD}${vD}${nD})`;
+           if ("/" === vD[0]) return `url(${nD}${function(DD){let ED="";return ED=DD.indexOf("//")>-1?DD.split("/").slice(0,3).join("/"):DD.split("/")[0],ED=ED.split("?")[0],ED}(ED)+vD}${nD})`;
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595)

```diff
-           return `url(${Ym}${cm.join("/")}${Ym})`
+           return `url(${nD}${sD.join("/")}${nD})`
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L652-L653` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653) · [Before (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653)

```diff
-                   const nm = Xm.toDataURL(Qm || "image/webp", null != am ? am : .4),
-                     gm = xm.length > nm.length ? nm : xm;
+                   const TD = mD.toDataURL(aD || "image/webp", null != cD ? cD : .4),
+                     vD = ED.length > TD.length ? TD : ED;
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712)

```diff
-         }(mm, am) : "style" === Qm ? sx(am, Mx(mm)) : "object" === xm && "data" === Qm ? lx(mm, am) : am : lx(mm, am)
+         }(DD, cD) : "style" === aD ? HE(cD, zE(DD)) : "object" === ED && "data" === aD ? iE(DD, cD) : cD : iE(DD, cD)
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742)

```diff
-               if (Xm.closest(`.${xm}`)) return !0
+               if (mD.closest(`.${ED}`)) return !0
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L805` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805) · [Before (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805)

```diff
-         if (Gm >= fm) return QQ = !0, xQ || (xQ = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${fm}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
+         if (QD >= rD) return Ea = !0, Da || (Da = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${rD}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967) · [Before (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967)

```diff
-                         console.warn(`Cannot inline img src=${am}! Error: ${mm}`)
+                         console.warn(`Cannot inline img src=${cD}! Error: ${DD}`)
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L987-L990` → after: `L987-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L987-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990) · [Before (L987-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990)

```diff
-                     rr_width: `${xm}px`,
-                     rr_height: `${am}px`,
-                     rr_left: `${Math.floor(Xm+((null===(dm=Qm.defaultView)||void 0===dm?void 0:dm.scrollX)||0))}px`,
-                     rr_top: `${Math.floor(Om+((null===(sm=Qm.defaultView)||void 0===sm?void 0:sm.scrollY)||0))}px`
+                     rr_width: `${ED}px`,
+                     rr_height: `${cD}px`,
+                     rr_left: `${Math.floor(mD+((null===(KD=aD.defaultView)||void 0===KD?void 0:KD.scrollX)||0))}px`,
+                     rr_top: `${Math.floor(kD+((null===(HD=aD.defaultView)||void 0===HD?void 0:HD.scrollY)||0))}px`
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1054` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054) · [Before (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054)

```diff
-                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${xm}`, mm)
+                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${ED}`, DD)
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114) · [Before (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114)

```diff
-                 return null !== (xm = null == am ? void 0 : am[1]) && void 0 !== xm ? xm : null
+                 return null !== (ED = null == cD ? void 0 : cD[1]) && void 0 !== ED ? ED : null
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1500` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500) · [Before (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500)

```diff
-         return mm ? mm.nodeType === mm.ELEMENT_NODE ? mm : rm.parentElement(mm) : null
+         return DD ? DD.nodeType === DD.ELEMENT_NODE ? DD : tD.parentElement(DD) : null
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1554` → after: `L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554) · [Before (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554)

```diff
-           return null !== (xm = this.styleIDMap.get(mm)) && void 0 !== xm ? xm : -1
+           return null !== (ED = this.styleIDMap.get(DD)) && void 0 !== ED ? ED : -1
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1586` → after: `L1586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586) · [Before (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586)

```diff
-         return "boolean" == typeof Qm ? Qm : function(mm) {
+         return "boolean" == typeof aD ? aD : function(DD) {
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1631` → after: `L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631) · [Before (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631)

```diff
-         fQ = (mm, xm) => `${mm}@${xm}`,
+         ra = (DD, ED) => `${DD}@${ED}`,
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1643` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643) · [Before (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643)

```diff
-                 Qm = dm() - mm, am = xm, Nm > 0 || Um(Qm, null != am ? am : sm) || Qm > Wm.slowestBatchMs && (Wm.slowestBatchMs = Qm)
+                 aD = KD() - DD, cD = ED, JD > 0 || BD(aD, null != cD ? cD : HD) || aD > lD.slowestBatchMs && (lD.slowestBatchMs = aD)
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1815` → after: `L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815) · [Before (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815)

```diff
-                     nm = null !== (xm = mm.attributeNamespace) && void 0 !== xm ? xm : null;
+                     TD = null !== (ED = DD.attributeNamespace) && void 0 !== ED ? ED : null;
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1820-L1822` → after: `L1820-L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1820-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822) · [Before (L1820-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822)

```diff
-                       if ("http://www.w3.org/1999/xlink" === Qm) return `xlink:${xm}`;
-                       if ("http://www.w3.org/XML/1998/namespace" === Qm) return `xml:${xm}`;
-                       if ("http://www.w3.org/2000/xmlns/" === Qm) return "xmlns" === xm ? xm : `xmlns:${xm}`;
+                       if ("http://www.w3.org/1999/xlink" === aD) return `xlink:${ED}`;
+                       if ("http://www.w3.org/XML/1998/namespace" === aD) return `xml:${ED}`;
+                       if ("http://www.w3.org/2000/xmlns/" === aD) return "xmlns" === ED ? ED : `xmlns:${ED}`;
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1824` → after: `L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824) · [Before (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824)

```diff
-                       return Xm ? `${Xm}:${xm}` : xm
+                       return mD ? `${mD}:${ED}` : ED
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1864` → after: `L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864) · [Before (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864)

```diff
-                         am !== xm.style.getPropertyValue(mm) || Xm !== xm.style.getPropertyPriority(mm) ? cm.styleDiff[mm] = "" === Xm ? am : [am, Xm] : cm._unchangedStyles[mm] = [am, Xm]
+                         cD !== ED.style.getPropertyValue(DD) || mD !== ED.style.getPropertyPriority(DD) ? sD.styleDiff[DD] = "" === mD ? cD : [cD, mD] : sD._unchangedStyles[DD] = [cD, mD]
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2066` → after: `L2066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066) · [Before (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066)

```diff
-             const ym = `${cm},${Km}`;
+             const uD = `${sD},${ID}`;
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2117` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117) · [Before (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117)

```diff
-         nm = Qm.getId("#document" === xm.nodeName ? xm : rm.host(xm));
+         TD = aD.getId("#document" === ED.nodeName ? ED : tD.host(ED));
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2383` → after: `L2383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383) · [Before (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383)

```diff
-                 "radio" === Dm && um && Vm && Qm.querySelectorAll(`input[type="radio"][name="${um}"]`).forEach((mm => {
+                 "radio" === jD && VD && FD && aD.querySelectorAll(`input[type="radio"][name="${VD}"]`).forEach((DD => {
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2552` → after: `L2552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552) · [Before (L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552)

```diff
-                 return Om.CSSStyleSheet.prototype.insertRule.apply(this, [`${mm} { ${xm} }`, Qm])
+                 return kD.CSSStyleSheet.prototype.insertRule.apply(this, [`${DD} { ${ED} }`, aD])
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2765` → after: `L2765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765) · [Before (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765)

```diff
-                   fontSource: "string" == typeof xm ? xm : JSON.stringify(Array.from(new Uint8Array(xm)))
+                   fontSource: "string" == typeof ED ? ED : JSON.stringify(Array.from(new Uint8Array(ED)))
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2813` → after: `L2813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813) · [Before (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813)

```diff
-                 iy: gm
+                 zy: vD
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2832` → after: `L2832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832) · [Before (L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832)

```diff
-                   console.warn(`Custom element callback failed for ${xm}`)
+                   console.warn(`Custom element callback failed for ${ED}`)
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2838` → after: `L2838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838) · [Before (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838)

```diff
-           for (const xm of mm.plugins) ym(`plugin:${xm.name}`, (() => xm.observer(xm.callback, Qm, xm.options)))
+           for (const ED of DD.plugins) uD(`plugin:${ED.name}`, (() => ED.observer(ED.callback, aD, ED.options)))
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2873` → after: `L2873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873) · [Before (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873)

```diff
-             return "number" != typeof xm || 0 > xm ? xm : null !== (am = (Qm || this.getLocalIdToRemoteIdMap(mm)).get(xm)) && void 0 !== am ? am : -1
+             return "number" != typeof ED || 0 > ED ? ED : null !== (cD = (aD || this.getLocalIdToRemoteIdMap(DD)).get(ED)) && void 0 !== cD ? cD : -1
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2906` → after: `L2906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906) · [Before (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906)

```diff
-             return null !== (xm = null !== (Qm = null === (am = this.attachedIframes.get(mm)) || void 0 === am ? void 0 : am.element) && void 0 !== Qm ? Qm : this.iframeElementsById.get(mm)) && void 0 !== xm ? xm : null
+             return null !== (ED = null !== (aD = null === (cD = this.attachedIframes.get(DD)) || void 0 === cD ? void 0 : cD.element) && void 0 !== aD ? aD : this.iframeElementsById.get(DD)) && void 0 !== ED ? ED : null
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3058` → after: `L3058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058) · [Before (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058)

```diff
-                     return xm.data.iy.forEach((xm => {
+                     return ED.data.zy.forEach((ED => {
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3159` → after: `L3159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159) · [Before (L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159)

```diff
-             const Om = null !== (Qm = null === (Xm = rm.host(mm)) || void 0 === Xm ? void 0 : Xm.ownerDocument) && void 0 !== Qm ? Qm : xm,
+             const kD = null !== (aD = null === (mD = tD.host(DD)) || void 0 === mD ? void 0 : mD.ownerDocument) && void 0 !== aD ? aD : ED,
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3334` → after: `L3334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334) · [Before (L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334)

```diff
-                     return xm && "object" == typeof xm ? xm : null
+                     return ED && "object" == typeof ED ? ED : null
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3343` → after: `L3343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343) · [Before (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343)

```diff
-                     usage: "number" == typeof Om.usage ? Om.usage | gm : gm
+                     usage: "number" == typeof kD.usage ? kD.usage | vD : vD
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3440` → after: `L3440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440) · [Before (L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440)

```diff
-         console.warn(`[replay] canvas capture: ${mm}`, ...Qm)
+         console.warn(`[replay] canvas capture: ${DD}`, ...aD)
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3501` → after: `L3501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501) · [Before (L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501)

```diff
-               return Za(`disabled because the encode worker did not start. ${Aa}`, mm), void Ym()
+               return Mc(`disabled because the encode worker did not start. ${wc}`, DD), void nD()
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3506` → after: `L3506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506) · [Before (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506)

```diff
-               em = !0, Za(`stopped because the encode worker failed. ${Aa}`, mm), cancelAnimationFrame(Dm), null === (xm = Km.terminate) || void 0 === xm || xm.call(Km), this.resetFrameDedup = null
+               yD = !0, Mc(`stopped because the encode worker failed. ${wc}`, DD), cancelAnimationFrame(jD), null === (ED = ID.terminate) || void 0 === ED || ED.call(ID), this.resetFrameDedup = null
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3812` → after: `L3812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812) · [Before (L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812)

```diff
-                           if (xm.media && "string" == typeof xm.media.mediaText) return `@media ${xm.media.mediaText} {`;
+                           if (ED.media && "string" == typeof ED.media.mediaText) return `@media ${ED.media.mediaText} {`;
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3816` → after: `L3816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816) · [Before (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816)

```diff
-                             return `${mm.selectorText} {${Qm?" "+Qm:""}`
+                             return `${DD.selectorText} {${aD?" "+aD:""}`
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3818` → after: `L3818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818) · [Before (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818)

```diff
-                           if ("containerName" in xm) return "string" != typeof xm.containerQuery || xm.containerName && !Dx.test(xm.containerName) ? null : `@container ${xm.containerName?`${xm.containerName} `:""}${xm.containerQuery} {`;
+                           if ("containerName" in ED) return "string" != typeof ED.containerQuery || ED.containerName && !jE.test(ED.containerName) ? null : `@container ${ED.containerName?`${ED.containerName} `:""}${ED.containerQuery} {`;
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3827` → after: `L3827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827) · [Before (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827)

```diff
-                             return "" === am || "Object" === am || "CSSSupportsRule" === am ? `@supports ${xm.conditionText} {` : null
+                             return "" === cD || "Object" === cD || "CSSSupportsRule" === cD ? `@supports ${ED.conditionText} {` : null
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3829` → after: `L3829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829) · [Before (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829)

```diff
-                           return "string" == typeof xm.name ? "keyText" in xm.cssRules[0] ? Dx.test(xm.name) ? `@keyframes ${xm.name} {` : null : "" === xm.name ? "@layer {" : ux.test(xm.name) ? `@layer ${xm.name} {` : null : null
+                           return "string" == typeof ED.name ? "keyText" in ED.cssRules[0] ? jE.test(ED.name) ? `@keyframes ${ED.name} {` : null : "" === ED.name ? "@layer {" : VE.test(ED.name) ? `@layer ${ED.name} {` : null : null
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3913` → after: `L3913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3913) · [Before (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3913)

```diff
-                     let nm = mm > 0 ? mm : 1;
+                     let TD = DD > 0 ? DD : 1;
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3942` → after: `L3942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942) · [Before (L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942)

```diff
-                   text: () => Qm ? am : null,
+                   text: () => aD ? cD : null,
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3981` → after: `L3981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981) · [Before (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981)

```diff
-                   Km && this.pendingDeferredSheets.delete(nm), Um(ym = dm() - Ym, null != (em = cm) ? em : sm) || (jm.totalMs += ym, ym > jm.slowestSliceMs && (jm.slowestSliceMs = ym))
+                   ID && this.pendingDeferredSheets.delete(TD), BD(uD = KD() - nD, null != (yD = sD) ? yD : HD) || (hD.totalMs += uD, uD > hD.slowestSliceMs && (hD.slowestSliceMs = uD))
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4187` → after: `L4187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4187) · [Before (L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4187)

```diff
-           } : void 0 !== tm ? tm : {
+           } : void 0 !== bD ? bD : {
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4712` → after: `L4712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4712) · [Before (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4712)

```diff
-                 Om = null !== (mm = null !== (xm = null !== (Qm = null !== (am = Xm.fullscreenElement) && void 0 !== am ? am : Xm.webkitFullscreenElement) && void 0 !== Qm ? Qm : Xm.mozFullScreenElement) && void 0 !== xm ? xm : Xm.msFullscreenElement) && void 0 !== mm ? mm : null … [truncated]
+                 kD = null !== (DD = null !== (ED = null !== (aD = null !== (cD = mD.fullscreenElement) && void 0 !== cD ? cD : mD.webkitFullscreenElement) && void 0 !== aD ? aD : mD.mozFullScreenElement) && void 0 !== ED ? ED : mD.msFullscreenElement) && void 0 !== DD ? DD : null … [truncated]
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4765` → after: `L4765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4765) · [Before (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4765)

```diff
-       new RegExp(`^${wa.source}`, "i"), new RegExp(wa.source, "gi"), "0".repeat(32), "0".repeat(16);
+       new RegExp(`^${Rc.source}`, "i"), new RegExp(Rc.source, "gi"), "0".repeat(32), "0".repeat(16);
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4788` → after: `L4788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4788) · [Before (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4788)

```diff
-           return "symbol" == Ea(xm) ? xm : xm + ""
+           return "symbol" == oc(ED) ? ED : ED + ""
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4804` → after: `L4804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4804) · [Before (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4804)

```diff
-             return this.functionName ? `${this.functionName} (${this.fileName}:${mm}:${xm})` : `${this.fileName}:${mm}:${xm}`
+             return this.functionName ? `${this.functionName} (${this.fileName}:${DD}:${ED})` : `${this.fileName}:${DD}:${ED}`
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4817` → after: `L4817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4817) · [Before (L4817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4817)

```diff
-             if (!xm) throw new Error(`Cannot parse given url: ${mm}`);
+             if (!ED) throw new Error(`Cannot parse given url: ${DD}`);
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4919` → after: `L4919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4919) · [Before (L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4919)

```diff
-           Xm.length > 1 && (Qm += `:eq(${Xm.indexOf(mm)})`), xm = Qm + (xm ? ">" + xm : ""), mm = am
+           mD.length > 1 && (aD += `:eq(${mD.indexOf(DD)})`), ED = aD + (ED ? ">" + ED : ""), DD = cD
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4957` → after: `L4957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4957) · [Before (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4957)

```diff
-             return Qm.stringLengthLimit && xm.length > Qm.stringLengthLimit && (xm = `${xm.slice(0,Qm.stringLengthLimit)}...`), xm
+             return aD.stringLengthLimit && ED.length > aD.stringLengthLimit && (ED = `${ED.slice(0,aD.stringLengthLimit)}...`), ED
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5002` → after: `L5002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5002) · [Before (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5002)

```diff
-             xm.reason instanceof Error ? (Qm = xm.reason, Xm = [Ca(`Uncaught (in promise) ${Qm.name}: ${Qm.message}`, am.stringifyOptions)]) : (Qm = new Error, Xm = [Ca("Uncaught (in promise)", am.stringifyOptions), Ca(xm.reason, am.stringifyOptions)]), mm({
+             ED.reason instanceof Error ? (aD = ED.reason, mD = [gc(`Uncaught (in promise) ${aD.name}: ${aD.message}`, cD.stringifyOptions)]) : (aD = new Error, mD = [gc("Uncaught (in promise)", cD.stringifyOptions), gc(ED.reason, cD.stringifyOptions)]), DD({
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5064` → after: `L5064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5064) · [Before (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5064)

```diff
-                   return "function" == typeof mm ? null !== (xm = mm.__rrweb_layer__) && void 0 !== xm ? xm : mm.__posthog_layer__ : void 0
+                   return "function" == typeof DD ? null !== (ED = DD.__rrweb_layer__) && void 0 !== ED ? ED : DD.__posthog_layer__ : void 0
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5086` → after: `L5086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5086) · [Before (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5086)

```diff
-       const OX = null != mX ? mX : {},
+       const mm = null != dc ? dc : {},
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5104` → after: `L5104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5104) · [Before (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5104)

```diff
-         return xm > Qm && (am.warn("min cannot be greater than max."), xm = Qm), VX(mm) ? mm > Qm ? (am.warn(" cannot be  greater than max: " + Qm + ". Using max value instead."), Qm) : xm > mm ? (am.warn(" cannot be less than min: " + xm + ". Using min value instead."), xm) : mm … [truncated]
+         return ED > aD && (cD.warn("min cannot be greater than max."), ED = aD), jm(DD) ? DD > aD ? (cD.warn(" cannot be  greater than max: " + aD + ". Using max value instead."), aD) : ED > DD ? (cD.warn(" cannot be less than min: " + ED + ". Using min value instead."), ED) : DD … [truncated]
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5146` → after: `L5146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5146) · [Before (L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5146)

```diff
-           }(AX, `Native gzip produced invalid output: ${mm}`)
+           }(Mm, `Native gzip produced invalid output: ${DD}`)
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5245` → after: `L5245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5245) · [Before (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5245)

```diff
-               Qm.error(`You must initialize PostHog before calling ${mm}`)
+               aD.error(`You must initialize PostHog before calling ${DD}`)
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5247` → after: `L5247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5247) · [Before (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5247)

```diff
-             createLogger: (xm, Qm) => sX(`${mm} ${xm}`, Qm)
+             createLogger: (ED, aD) => Qm(`${DD} ${ED}`, aD)
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5266` → after: `L5266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5266) · [Before (L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5266)

```diff
-         } = null != am ? am : {};
+         } = null != cD ? cD : {};
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5280` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5280) · [Before (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5280)

```diff
-           if (cX(mm)) return null !== (xm = mm.__posthog_layer__) && void 0 !== xm ? xm : mm.__rrweb_layer__
+           if (Im(DD)) return null !== (ED = DD.__posthog_layer__) && void 0 !== ED ? ED : DD.__rrweb_layer__
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5347` → after: `L5347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5347) · [Before (L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5347)

```diff
-             return eX(mm) && mm ? mm : xm
+             return Sm(DD) && DD ? DD : ED
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5374` → after: `L5374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5374) · [Before (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5374)

```diff
-         return Math.min(RX, null !== (xm = mm.payloadSizeLimitBytes) && void 0 !== xm ? xm : RX)
+         return Math.min(Om, null !== (ED = DD.payloadSizeLimitBytes) && void 0 !== ED ? ED : Om)
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5406` → after: `L5406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5406) · [Before (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5406)

```diff
-         return eX(Xm) && (Xm = parseInt(Xm)), Xm > Qm ? `[SessionRecording] ${am} body too large to record (${Xm} bytes)` : mm
+         return Sm(mD) && (mD = parseInt(mD)), mD > aD ? `[SessionRecording] ${cD} body too large to record (${mD} bytes)` : DD
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5506` → after: `L5506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5506) · [Before (L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5506)

```diff
-         return DX(nm) ? nm : Om(nm)
+         return Vm(TD) ? TD : kD(TD)
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5608` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5608) · [Before (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5608)

```diff
-         return `${SO}: ${mm}`
+         return `${Gk}: ${DD}`
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5612` → after: `L5612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5612) · [Before (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5612)

```diff
-         return `[SessionReplay] Body too large to record (> ${mm} bytes)`
+         return `[SessionReplay] Body too large to record (> ${DD} bytes)`
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5739` → after: `L5739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5739) · [Before (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5739)

```diff
-             if (Om && nm) return `Content-Type ${Om} is not supported`;
+             if (kD && TD) return `Content-Type ${kD} is not supported`;
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6110` → after: `L6110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6110) · [Before (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6110)

```diff
-         return 0 === xm ? yn : (null == mm ? void 0 : mm.get_property(Qm ? am + Qm : Xm)) === Om ? cn : Kn
+         return 0 === ED ? ST : (null == DD ? void 0 : DD.get_property(aD ? cD + aD : mD)) === kD ? uT : yT
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6116` → after: `L6116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6116) · [Before (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6116)

```diff
-           return "regex" === xm.matching && (null !== (am = null == Qm ? void 0 : Qm.get(xm.url)) && void 0 !== am ? am : new RegExp(xm.url)).test(mm)
+           return "regex" === ED.matching && (null !== (cD = null == aD ? void 0 : aD.get(ED.url)) && void 0 !== cD ? cD : new RegExp(ED.url)).test(DD)
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6121` → after: `L6121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6121) · [Before (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6121)

```diff
-         return mm.includes("trigger_activated") ? cn : mm.includes("trigger_pending") ? Kn : yn
+         return DD.includes("trigger_activated") ? uT : DD.includes("trigger_pending") ? yT : ST
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6268` → after: `L6268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6268) · [Before (L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6268)

```diff
-                   Om = DX(xm) ? !0 === xm : Qm ? xm === Qm : !!xm
+                   kD = Vm(ED) ? !0 === ED : aD ? ED === aD : !!ED
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6381` → after: `L6381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6381) · [Before (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6381)

```diff
-         return xm ? On : "trigger_activated" === Qm ? nn : "trigger_pending" === Qm ? gn : !1 === mm.isSampled ? Xn : nn
+         return ED ? TT : "trigger_activated" === aD ? vT : "trigger_pending" === aD ? nT : !1 === DD.isSampled ? kT : vT
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6392` → after: `L6392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6392) · [Before (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6392)

```diff
-         return Qm && "trigger_pending" === xm ? gn : Qm && "trigger_disabled" === xm || am && !mm.isSampled ? Xn : !0 === mm.isSampled ? On : nn
+         return aD && "trigger_pending" === ED ? nT : aD && "trigger_disabled" === ED || cD && !DD.isSampled ? kT : !0 === DD.isSampled ? TT : vT
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6520` → after: `L6520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6520) · [Before (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6520)

```diff
-           var am = new(mm instanceof hn ? hn : mm instanceof Un ? Un : fn)(Qm - xm);
+           var cD = new(DD instanceof BT ? BT : DD instanceof JT ? JT : qT)(aD - ED);
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6698` → after: `L6698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6698) · [Before (L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6698)

```diff
-             return (null !== (xm = null === (Qm = mm.removes) || void 0 === Qm ? void 0 : Qm.length) && void 0 !== xm ? xm : 0) + (null !== (am = null === (Xm = mm.attributes) || void 0 === Xm ? void 0 : Xm.length) && void 0 !== am ? am : 0) + (null !== (Om = null === (nm = mm.te … [truncated]
+             return (null !== (ED = null === (aD = DD.removes) || void 0 === aD ? void 0 : aD.length) && void 0 !== ED ? ED : 0) + (null !== (cD = null === (mD = DD.attributes) || void 0 === mD ? void 0 : mD.length) && void 0 !== cD ? cD : 0) + (null !== (kD = null === (TD = DD.te … [truncated]
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6728-L6729` → after: `L6728-L6729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6728-L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6728-L6729) · [Before (L6728-L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6728-L6729)

```diff
-             bucketSize: null !== (Qm = this.it.bucketSize) && void 0 !== Qm ? Qm : 100,
-             refillRate: null !== (am = this.it.refillRate) && void 0 !== am ? am : 10,
+             bucketSize: null !== (aD = this.it.bucketSize) && void 0 !== aD ? aD : 100,
+             refillRate: null !== (cD = this.it.refillRate) && void 0 !== cD ? cD : 10,
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6733` → after: `L6733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6733) · [Before (L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6733)

```diff
-           }), this.dt = null !== (Xm = this.it.bytesBucketSize) && void 0 !== Xm ? Xm : 0, this.ht = null !== (Om = this.it.bytesRefillRate) && void 0 !== Om ? Om : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
+           }), this.dt = null !== (mD = this.it.bytesBucketSize) && void 0 !== mD ? mD : 0, this.ht = null !== (kD = this.it.bytesRefillRate) && void 0 !== kD ? kD : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6735` → after: `L6735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6735) · [Before (L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6735)

```diff
-           this.xt = VX(nm) && Number.isFinite(nm) && nm > 0 ? nm : 3e5
+           this.xt = jm(TD) && Number.isFinite(TD) && TD > 0 ? TD : 3e5
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6858` → after: `L6858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6858) · [Before (L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6858)

```diff
-           const am = "person" === mm.type ? Qm : xm,
+           const cD = "person" === DD.type ? aD : ED,
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6869` → after: `L6869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6869) · [Before (L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6869)

```diff
-         return xm ? mm : "!" + mm
+         return ED ? DD : "!" + DD
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6904` → after: `L6904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6904) · [Before (L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6904)

```diff
-             return VX(Qm) ? Qm : null
+             return jm(aD) ? aD : null
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6930` → after: `L6930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6930) · [Before (L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6930)

```diff
-             Km && (ym ? this.qt("sampled") : og.warn(`Sample rate (${Qm}) has determined that this sessionId (${mm}) will not be sent to the server.`)), null === (xm = this._instance.persistence) || void 0 === xm || xm.register({
+             ID && (uD ? this.qt("sampled") : Av.warn(`Sample rate (${aD}) has determined that this sessionId (${DD}) will not be sent to the server.`)), null === (ED = this._instance.persistence) || void 0 === ED || ED.register({
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7008` → after: `L7008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7008) · [Before (L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7008)

```diff
-               return Xm ? On : am ? gn : Xn
+               return mD ? TT : cD ? nT : kT
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7069` → after: `L7069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7069) · [Before (L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7069)

```diff
-                 cm = "string" == typeof xm && xm !== mm, Km = VX(Qm) && Qm !== Om, Ym = xm === mm && VX(Qm) && Qm === Om && DX(am) ? am : null
+                 sD = "string" == typeof ED && ED !== DD, ID = jm(aD) && aD !== kD, nD = ED === DD && jm(aD) && aD === kD && Vm(cD) ? cD : null
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7125` → after: `L7125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7125) · [Before (L7125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7125)

```diff
-             return this.Gt.flatMap((xm => "trigger_pending" !== xm.triggerStatusNoSideEffects(mm) ? [] : xm.getPendingTriggerConditions(mm).map((mm => `trigger group "${xm.group.name}": ${mm}`))))
+             return this.Gt.flatMap((ED => "trigger_pending" !== ED.triggerStatusNoSideEffects(DD) ? [] : ED.getPendingTriggerConditions(DD).map((DD => `trigger group "${ED.group.name}": ${DD}`))))
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7280` → after: `L7280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7280) · [Before (L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7280)

```diff
-           Xm = 0 > am ? Qm : Qm.slice(am + 1);
+           mD = 0 > cD ? aD : aD.slice(cD + 1);
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7282` → after: `L7282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7282) · [Before (L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7282)

```diff
-           return xm(Xm) ? Xm : void 0
+           return ED(mD) ? mD : void 0
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7306` → after: `L7306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7306) · [Before (L7306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7306)

```diff
-           return Xm.length ? Xm : void 0
+           return mD.length ? mD : void 0
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7318` → after: `L7318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7318) · [Before (L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7318)

```diff
-               Qm = "string" == typeof mm ? [mm] : vX(mm) ? mm : [],
+               aD = "string" == typeof DD ? [DD] : sm(DD) ? DD : [],
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7330` → after: `L7330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7330) · [Before (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7330)

```diff
-           const am = "@type" === cm ? Om.length ? "string" == typeof Xm ? Om[0] : Om : void 0 : "@id" === cm ? jg(lg(mm, cm), xm) : Wg(lg(mm, cm), Qm.maskUrl);
+           const cD = "@type" === sD ? kD.length ? "string" == typeof mD ? kD[0] : kD : void 0 : "@id" === sD ? lv(xv(DD, sD), ED) : fv(xv(DD, sD), aD.maskUrl);
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7348` → after: `L7348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7348) · [Before (L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7348)

```diff
-         return yX(Ym) || zg(gm, "@graph", Ym), Object.keys(gm).length ? gm : null
+         return ym(nD) || Yv(vD, "@graph", nD), Object.keys(vD).length ? vD : null
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7534` → after: `L7534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7534) · [Before (L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7534)

```diff
-         return vX(mm) && 0 === mm.length ? (eY = null !== (xm = eY) && void 0 !== xm ? xm : cY([]), eY) : cY(mm)
+         return sm(DD) && 0 === DD.length ? (un = null !== (ED = un) && void 0 !== ED ? ED : nn([]), un) : nn(DD)
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7544` → after: `L7544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7544) · [Before (L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7544)

```diff
-           return vX(mm) && 0 === mm.length ? eY || (FY = null !== (xm = FY) && void 0 !== xm ? xm : KY([]).then((mm => (eY = mm, mm))).catch((mm => {
+           return sm(DD) && 0 === DD.length ? un || (yn = null !== (ED = yn) && void 0 !== ED ? ED : sn([]).then((DD => (un = DD, DD))).catch((DD => {
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7665` → after: `L7665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7665) · [Before (L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7665)

```diff
-           return VX(xm) ? xm : null
+           return jm(ED) ? ED : null
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7669` → after: `L7669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7669) · [Before (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7669)

```diff
-           return null !== (mm = null === (xm = this.re) || void 0 === xm ? void 0 : xm.getMinimumDuration(this.sessionId)) && void 0 !== mm ? mm : null
+           return null !== (DD = null === (ED = this.re) || void 0 === ED ? void 0 : ED.getMinimumDuration(this.sessionId)) && void 0 !== DD ? DD : null
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7712` → after: `L7712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7712) · [Before (L7712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7712)

```diff
-             return VX(Qm) && VX(am) ? am - Qm : null
+             return jm(aD) && jm(cD) ? cD - aD : null
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7757-L7760` → after: `L7757-L7760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7757-L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7757-L7760) · [Before (L7757-L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7757-L7760)

```diff
-             ym = null !== (Om = null == Km ? void 0 : Km.maskAllInputs) && void 0 !== Om ? Om : null == cm ? void 0 : cm.maskAllInputs,
-             em = null !== (nm = null == Km ? void 0 : Km.maskTextSelector) && void 0 !== nm ? nm : null == cm ? void 0 : cm.maskTextSelector,
-             Fm = null !== (gm = null == Km ? void 0 : Km.blockSelector) && void 0 !== gm ? gm : null == cm ? void 0 : cm.blockSelector,
-             bm = null !== (Ym = null == Km ? void 0 : Km.maskAllElementAttributes) && void 0 !== Ym ? Ym : null == cm ? void 0 : cm.maskAllElementAttributes;
+             uD = null !== (kD = null == ID ? void 0 : ID.maskAllInputs) && void 0 !== kD ? kD : null == sD ? void 0 : sD.maskAllInputs,
+             yD = null !== (TD = null == ID ? void 0 : ID.maskTextSelector) && void 0 !== TD ? TD : null == sD ? void 0 : sD.maskTextSelector,
+             SD = null !== (vD = null == ID ? void 0 : ID.blockSelector) && void 0 !== vD ? vD : null == sD ? void 0 : sD.blockSelector,
+             CD = null !== (nD = null == ID ? void 0 : ID.maskAllElementAttributes) && void 0 !== nD ? nD : null == sD ? void 0 : sD.maskAllElementAttributes;
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7797-L7799` → after: `L7797-L7799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7797-L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7797-L7799) · [Before (L7797-L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7797-L7799)

```diff
-             cm = null !== (xm = null !== (Qm = null == gm ? void 0 : gm.recordCanvas) && void 0 !== Qm ? Qm : null == Ym ? void 0 : Ym.enabled) && void 0 !== xm && xm,
-             Km = null !== (am = null !== (Xm = null == gm ? void 0 : gm.canvasFps) && void 0 !== Xm ? Xm : null == Ym ? void 0 : Ym.fps) && void 0 !== am ? am : 4;
-           let ym = null !== (Om = null !== (nm = null == gm ? void 0 : gm.canvasQuality) && void 0 !== nm ? nm : null == Ym ? void 0 : Ym.quality) && void 0 !== Om ? Om : .4;
+             sD = null !== (ED = null !== (aD = null == vD ? void 0 : vD.recordCanvas) && void 0 !== aD ? aD : null == nD ? void 0 : nD.enabled) && void 0 !== ED && ED,
+             ID = null !== (cD = null !== (mD = null == vD ? void 0 : vD.canvasFps) && void 0 !== mD ? mD : null == nD ? void 0 : nD.fps) && void 0 !== cD ? cD : 4;
+           let uD = null !== (kD = null !== (TD = null == vD ? void 0 : vD.canvasQuality) && void 0 !== TD ? TD : null == nD ? void 0 : nD.quality) && void 0 !== kD ? kD : .4;
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7814` → after: `L7814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7814) · [Before (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7814)

```diff
-           return null != Qm ? Qm : xm
+           return null != aD ? aD : ED
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7827` → after: `L7827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7827) · [Before (L7827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7827)

```diff
-             cm = !!(DX(gm) ? gm : Ym);
+             sD = !!(Vm(vD) ? vD : nD);
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7873` → after: `L7873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7873) · [Before (L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7873)

```diff
-                   return !Qm && xm.isInitial ? Qm : am(am({}, xm), {}, {
+                   return !aD && ED.isInitial ? aD : cD(cD({}, ED), {}, {
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7891` → after: `L7891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7891) · [Before (L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7891)

```diff
-                   return bX(nm) && Om ? (YO.add(Om), Om) : null != nm ? nm : void 0
+                   return Fm(TD) && kD ? (nk.add(kD), kD) : null != TD ? TD : void 0
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7937` → after: `L7937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7937) · [Before (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7937)

```diff
-             return null !== (Qm = null == am ? void 0 : am.name) && void 0 !== Qm ? Qm : null == am ? void 0 : am.url
+             return null !== (aD = null == cD ? void 0 : cD.name) && void 0 !== aD ? aD : null == cD ? void 0 : cD.url
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8007` → after: `L8007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8007) · [Before (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8007)

```diff
-             return VX(mm) && Number.isFinite(mm) && mm >= 1e3 && 36e5 >= mm ? mm : 6e4
+             return jm(DD) && Number.isFinite(DD) && DD >= 1e3 && 36e5 >= DD ? DD : 6e4
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8009` → after: `L8009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8009) · [Before (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8009)

```diff
-           return null !== (xm = null === (Qm = this._instance.config.session_recording) || void 0 === Qm ? void 0 : Qm.full_snapshot_interval_millis) && void 0 !== xm ? xm : 3e5
+           return null !== (ED = null === (aD = this._instance.config.session_recording) || void 0 === aD ? void 0 : aD.full_snapshot_interval_millis) && void 0 !== ED ? ED : 3e5
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8039` → after: `L8039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8039) · [Before (L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8039)

```diff
-               const Qm = "url" === mm ? lO : MO;
+               const aD = "url" === DD ? fk : lk;
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8058` → after: `L8058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8058) · [Before (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8058)

```diff
-             xm = KX(mm) ? mm : JSON.parse(mm)
+             ED = um(DD) ? DD : JSON.parse(DD)
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8064` → after: `L8064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8064) · [Before (L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8064)

```diff
-             const am = null !== (Qm = xm.cache_timestamp) && void 0 !== Qm ? Qm : Date.now();
+             const cD = null !== (aD = ED.cache_timestamp) && void 0 !== aD ? aD : Date.now();
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8186-L8187` → after: `L8186-L8187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8186-L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8186-L8187) · [Before (L8186-L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8186-L8187)

```diff
-           const Qm = `${this.sessionId}:${mm}`;
-           Qm !== this.Vn && (this.Vn = Qm, XY.info(`holding buffer: ${mm}. nothing is uploaded until the user interacts with the page`))
+           const aD = `${this.sessionId}:${DD}`;
+           aD !== this.Vn && (this.Vn = aD, an.info(`holding buffer: ${DD}. nothing is uploaded until the user interacts with the page`))
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8342-L8343` → after: `L8342-L8343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8342-L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8342-L8343) · [Before (L8342-L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8342-L8343)

```diff
-           const tm = null !== (am = null !== (Xm = null !== (Om = null == Dm ? void 0 : Dm.currentSessionId) && void 0 !== Om ? Om : null == um ? void 0 : um.nextSessionId) && void 0 !== Xm ? Xm : null == Pm ? void 0 : Pm.sessionId) && void 0 !== am ? am : this.Xt,
-             Jm = null !== (nm = null !== (gm = null !== (Ym = null == Dm ? void 0 : Dm.currentWindowId) && void 0 !== Ym ? Ym : null == um ? void 0 : um.nextWindowId) && void 0 !== gm ? gm : null == Pm ? void 0 : Pm.windowId) && void 0 !== nm ? nm : this.je;
+           const bD = null !== (cD = null !== (mD = null !== (kD = null == jD ? void 0 : jD.currentSessionId) && void 0 !== kD ? kD : null == VD ? void 0 : VD.nextSessionId) && void 0 !== mD ? mD : null == eD ? void 0 : eD.sessionId) && void 0 !== cD ? cD : this.Xt,
+             WD = null !== (TD = null !== (vD = null !== (nD = null == jD ? void 0 : jD.currentWindowId) && void 0 !== nD ? nD : null == VD ? void 0 : VD.nextWindowId) && void 0 !== vD ? vD : null == eD ? void 0 : eD.windowId) && void 0 !== TD ? TD : this.je;
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8436` → after: `L8436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8436) · [Before (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8436)

```diff
-           return null !== (mm = null === (xm = this.re) || void 0 === xm ? void 0 : xm.getPendingTriggerConditions(this.sessionId)) && void 0 !== mm ? mm : []
+           return null !== (DD = null === (ED = this.re) || void 0 === ED ? void 0 : ED.getPendingTriggerConditions(this.sessionId)) && void 0 !== DD ? DD : []
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8447` → after: `L8447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8447) · [Before (L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8447)

```diff
-             am = `${this.sessionId}:${Qm}`;
+             cD = `${this.sessionId}:${aD}`;
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8450` → after: `L8450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8450) · [Before (L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8450)

```diff
-           }), XY.info(`buffering: ${Qm}`))
+           }), an.info(`buffering: ${aD}`))
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8649` → after: `L8649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8649) · [Before (L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8649)

```diff
-             const mm = null != ym ? ym : {},
+             const DD = null != uD ? uD : {},
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8671` → after: `L8671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8671) · [Before (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8671)

```diff
-                 return null !== (am = Qm(mm)) && void 0 !== am ? am : null
+                 return null !== (cD = aD(DD)) && void 0 !== cD ? cD : null
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8676` → after: `L8676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8676) · [Before (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8676)

```diff
-           }), this.ln && (xm.maskAllInputs = null === (Xm = this.ln.maskAllInputs) || void 0 === Xm || Xm, xm.maskTextSelector = null !== (Om = this.ln.maskTextSelector) && void 0 !== Om ? Om : void 0, xm.blockSelector = null !== (nm = this.ln.blockSelector) && void 0 !== nm ? nm … [truncated]
+           }), this.ln && (ED.maskAllInputs = null === (mD = this.ln.maskAllInputs) || void 0 === mD || mD, ED.maskTextSelector = null !== (kD = this.ln.maskTextSelector) && void 0 !== kD ? kD : void 0, ED.blockSelector = null !== (TD = this.ln.blockSelector) && void 0 !== TD ? TD … [truncated]
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8679` → after: `L8679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8679) · [Before (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8679)

```diff
-           this.Bn = null !== (mm = this.Bn) && void 0 !== mm ? mm : new Fg(Ym, {
+           this.Bn = null !== (DD = this.Bn) && void 0 !== DD ? DD : new yv(nD, {
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8683` → after: `L8683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8683) · [Before (L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8683)

```diff
-               const Qm = `Too many mutations on node '${mm}'. Rate limiting. This could be due to SVG animations or something similar`;
+               const aD = `Too many mutations on node '${DD}'. Rate limiting. This could be due to SVG animations or something similar`;
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8713` → after: `L8713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8713) · [Before (L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8713)

```diff
-                 return xm.maskAllElementAttributes || xm.maskAttributeFn || (null == Qm ? void 0 : Qm.length) && !Qm.includes("id") ? Ug : Qm => {
+                 return ED.maskAllElementAttributes || ED.maskAttributeFn || (null == aD ? void 0 : aD.length) && !aD.includes("id") ? qv : aD => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (f61kqq.249dffbe → 1snwdh.321deb68)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (162 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L4)

```diff
-   43182: (mm, xm, Qm) => {
+   43508: (DD, ED, aD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L20-L21) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L20-L21)

```diff
-     var gm = Qm(43188).d,
-       Ym = Qm(43196).c,
+     var vD = aD(43513).b,
+       nD = aD(43517).d,
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L23)

```diff
-     xm.c = function(mm) {
+     ED.b = function(DD) {
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L39)

```diff
-   43196: (mm, xm) => {
+   43517: (DD, ED) => {
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L125)

```diff
-     }, xm.c = Km
+     }, ED.d = ID
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L127` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L127) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L127)

```diff
-   43188: (mm, xm) => {
+   43513: (DD, ED) => {
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L175) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L175)

```diff
-     }, xm.d = Om
+     }, ED.b = kD
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L177)

```diff
-   43169: (mm, xm, Qm) => {
+   43500: (DD, ED, aD) => {
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L218-L221` → after: `L218-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L218-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L218-L221) · [Before (L218-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L218-L221)

```diff
-     var nm = Qm(6388),
-       gm = Qm(1753),
-       Ym = Qm(23),
-       cm = Qm(39719);
+     var TD = aD(6374),
+       vD = aD(1819),
+       nD = aD(28),
+       sD = aD(40044);
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L223) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L223)

```diff
-       ym = nm.g,
+       uD = TD.f,
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L241)

```diff
-       return mm.type === nm.d.IncrementalSnapshot ? null === (xm = mm.data) || void 0 === xm ? void 0 : xm.source : void 0
+       return DD.type === TD.c.IncrementalSnapshot ? null === (ED = DD.data) || void 0 === ED ? void 0 : ED.source : void 0
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L255` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L255) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L255)

```diff
-           return Fm.includes(Dm(mm)) || mm.type === nm.d.Custom && (null === (xm = mm.data) || void 0 === xm ? void 0 : xm.tag) === nm.r.active
+           return SD.includes(jD(DD)) || DD.type === TD.c.Custom && (null === (ED = DD.data) || void 0 === ED ? void 0 : ED.tag) === TD.t.active
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L260` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L260) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L260)

```diff
-           if (mm.type === nm.d.Custom && "$json_ld" === (null === Qm || void 0 === Qm ? void 0 : Qm.tag)) return;
+           if (DD.type === TD.c.Custom && "$json_ld" === (null === aD || void 0 === aD ? void 0 : aD.tag)) return;
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L267` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L267) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L267)

```diff
-         if (mm.type === nm.d.Plugin && "rrweb/console@1" === (null === am || void 0 === am ? void 0 : am.plugin)) {
+         if (DD.type === TD.c.Plugin && "rrweb/console@1" === (null === cD || void 0 === cD ? void 0 : cD.plugin)) {
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L291-L292` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L291-L292) · [Before (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L291-L292)

```diff
-         const xm = mm.slice(0, cm.i);
-         this.firstUrl ??= xm, this.urls.size < cm.h && !this.urls.has(xm) && this.urlsLength + xm.length <= cm.f && (this.urls.add(xm), this.urlsLength += xm.length)
+         const ED = DD.slice(0, sD.n);
+         this.firstUrl ??= ED, this.urls.size < sD.j && !this.urls.has(ED) && this.urlsLength + ED.length <= sD.i && (this.urls.add(ED), this.urlsLength += ED.length)
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L305) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L305)

```diff
-           if (Xm = xm ? mm : Xm, gm) null !== (Om = am) && void 0 !== Om && Om.isActive && (Qm += Math.max(1, am.end - am.start)), am = {
+           if (mD = ED ? DD : mD, vD) null !== (kD = cD) && void 0 !== kD && kD.isActive && (aD += Math.max(1, cD.end - cD.start)), cD = {
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L315)

```diff
-     const Pm = cm.d / 3;
+     const eD = sD.e / 3;
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L337` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L337) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L337)

```diff
-           !this.isEmpty && this.chars + Xm.length > this.chunkChars && (am.push(this.finish()), Om = !1), Om || (this.counter.addMessage(), Om = !0), this.counter.addEvent(mm), this.lines.push(Xm), this.chars += Xm.length, this.startMs = Math.min(this.startMs, mm.timestamp), this … [truncated]
+           !this.isEmpty && this.chars + mD.length > this.chunkChars && (cD.push(this.finish()), kD = !1), kD || (this.counter.addMessage(), kD = !0), this.counter.addEvent(DD), this.lines.push(mD), this.chars += mD.length, this.startMs = Math.min(this.startMs, DD.timestamp), this … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L413` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L413) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L413)

```diff
-       return nm.byteLength > cm.b || gm > cm.d ? (console.warn(`Session replay: dropped a ${gm}-byte page recording chunk, over the size limits`), null) : {
+       return TD.byteLength > sD.b || vD > sD.e ? (console.warn(`Session replay: dropped a ${vD}-byte page recording chunk, over the size limits`), null) : {
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L421` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L421) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L421)

```diff
-     var km = Qm(43175);
+     var AD = aD(43506);
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L465` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L465) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L465)

```diff
-               return xm.length <= cm.d || (console.warn(`Session replay: dropped a page recording chunk of ${xm.length} characters, over the size limits`), !1)
+               return ED.length <= sD.e || (console.warn(`Session replay: dropped a page recording chunk of ${ED.length} characters, over the size limits`), !1)
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L499)

```diff
-           mm.packed ??= (0, km.c)(mm.text.text)
+           DD.packed ??= (0, AD.e)(DD.text.text)
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L550-L558` → after: `L550-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L550-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L550-L558) · [Before (L550-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L550-L558)

```diff
-     var Sm = Qm(43203),
-       Tm = Qm(43219),
-       rm = Qm(6875),
-       dm = Qm(43207),
-       sm = Qm(10295),
-       Gm = Qm(43212),
-       fm = Qm(43233),
-       hm = Qm(43237),
-       Um = Qm(43243);
+     var ND = aD(43525),
+       GD = aD(43543),
+       tD = aD(6888),
+       KD = aD(43530),
+       HD = aD(10390),
+       QD = aD(43536),
+       rD = aD(43553),
+       qD = aD(43562),
+       BD = aD(43570);
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L576` → after: `L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L576) · [Before (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L576)

```diff
-         const Xm = Math.round((0, dm.b)());
+         const mD = Math.round((0, KD.c)());
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L603) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L603)

```diff
-         mm > (null !== (Qm = null === (am = this.manifest.still) || void 0 === am ? void 0 : am.atMs) && void 0 !== Qm ? Qm : -1 / 0) && (this.manifest.still = {
+         DD > (null !== (aD = null === (cD = this.manifest.still) || void 0 === cD ? void 0 : cD.atMs) && void 0 !== aD ? aD : -1 / 0) && (this.manifest.still = {
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L624) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L624)

```diff
-           joinedAtMs: Math.round((0, dm.b)()),
+           joinedAtMs: Math.round((0, KD.c)()),
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L643-L644` → after: `L643-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L643-L644) · [Before (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L643-L644)

```diff
-           nm = Math.max(null !== (xm = Xm.unboundKeyPresses) && void 0 !== xm ? xm : 0, null !== (Qm = mm.unboundKeyPresses) && void 0 !== Qm ? Qm : 0);
-         return (Om !== Xm.furthestStep || nm !== (null !== (am = Xm.unboundKeyPresses) && void 0 !== am ? am : 0)) && (void 0 !== Om && (Xm.furthestStep = Om), nm > 0 && (Xm.unboundKeyPresses = nm), !0)
+           TD = Math.max(null !== (ED = mD.unboundKeyPresses) && void 0 !== ED ? ED : 0, null !== (aD = DD.unboundKeyPresses) && void 0 !== aD ? aD : 0);
+         return (kD !== mD.furthestStep || TD !== (null !== (cD = mD.unboundKeyPresses) && void 0 !== cD ? cD : 0)) && (void 0 !== kD && (mD.furthestStep = kD), TD > 0 && (mD.unboundKeyPresses = TD), !0)
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L648` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L648) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L648)

```diff
-         mm && null === mm.leftAtMs && (mm.leftAtMs = Math.round((0, dm.b)()))
+         DD && null === DD.leftAtMs && (DD.leftAtMs = Math.round((0, KD.c)()))
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L660` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L660) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L660)

```diff
-         if (this.sending) return void(this.queuedSend = Em(null !== (xm = this.queuedSend) && void 0 !== xm ? xm : [], mm));
+         if (this.sending) return void(this.queuedSend = oD(null !== (ED = this.queuedSend) && void 0 !== ED ? ED : [], DD));
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L673` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L673) · [Before (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L673)

```diff
-           of null !== (xm = this.prepareSend(mm)) && void 0 !== xm ? xm : []) {
+           of null !== (ED = this.prepareSend(DD)) && void 0 !== ED ? ED : []) {
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L675` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L675) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L675)

```diff
-           fm.g.sendBeacon(Nm(), JSON.stringify(Qm)) || (0, hm.b)(Nm(), Qm)
+           rD.f.sendBeacon(JD(), JSON.stringify(aD)) || (0, qD.e)(JD(), aD)
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L684) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L684)

```diff
-           const mm = await (0, hm.b)(Nm(), xm);
+           const DD = await (0, qD.e)(JD(), ED);
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L705) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L705)

```diff
-         this.manifest.endedAtMs = Math.round((0, dm.b)());
+         this.manifest.endedAtMs = Math.round((0, KD.c)());
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L710) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L710)

```diff
-         }), (0, Um.e)(this.requestBase(this.manifest.endedAtMs), xm)
+         }), (0, BD.c)(this.requestBase(this.manifest.endedAtMs), ED)
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L812` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L812) · [Before (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L812)

```diff
-         return this.leaving() && mm <= Tm.e
+         return this.leaving() && DD <= GD.b
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L821` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L821) · [Before (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L821)

```diff
-         const Om = this.manifest.requestBase(Math.max(Math.round((0, dm.b)()), Xm.endMs)),
+         const kD = this.manifest.requestBase(Math.max(Math.round((0, KD.c)()), mD.endMs)),
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L831` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L831) · [Before (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L831)

```diff
-             domChunks: [(0, rm.e)(new Uint8Array(mm.bytes))]
+             domChunks: [(0, tD.g)(new Uint8Array(DD.bytes))]
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L833` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L833) · [Before (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L833)

```diff
-         (0, hm.b)(Nm(), nm).then((xm => {
+         (0, qD.e)(JD(), TD).then((ED => {
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L842-L846` → after: `L842-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L842-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L842-L846) · [Before (L842-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L842-L846)

```diff
-     var pm = Qm(6529),
-       lm = Qm(89),
-       Mm = Qm(102),
-       im = Qm(32),
-       Wm = Qm(7925);
+     var xD = aD(6510),
+       iD = aD(104),
+       zD = aD(117),
+       fD = aD(44),
+       lD = aD(7948);
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L852-L853` → after: `L852-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L852-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L852-L853) · [Before (L852-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L852-L853)

```diff
-       const xm = im.f.getItem(mm);
-       return "number" === typeof xm && Number.isFinite(xm) ? xm : null
+       const ED = fD.h.getItem(DD);
+       return "number" === typeof ED && Number.isFinite(ED) ? ED : null
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L857` → after: `L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L857) · [Before (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L857)

```diff
-       const Xm = im.f.getItem(mm);
+       const mD = fD.h.getItem(DD);
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L862-L863` → after: `L862-L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L862-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L862-L863) · [Before (L862-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L862-L863)

```diff
-       const xm = im.f.getItem("replayGrab");
-       return "stream" === xm ? [(0, pm.e)()] : "videoFrame" === xm || "bitmap" === xm ? [] : mm
+       const ED = fD.h.getItem("replayGrab");
+       return "stream" === ED ? [(0, xD.d)()] : "videoFrame" === ED || "bitmap" === ED ? [] : DD
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L865-L868` → after: `L865-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L865-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L865-L868) · [Before (L865-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L865-L868)

```diff
-     var Cm = Qm(39713),
-       Rm = Qm(1493),
-       Hm = Qm(43246),
-       mx = Qm(43249);
+     var gD = aD(40036),
+       ZD = aD(1546),
+       OD = aD(43577),
+       dD = aD(43580);
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L871` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L871) · [Before (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L871)

```diff
-       return `replayJoiner/${mm}`
+       return `replayJoiner/${DD}`
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L875` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L875) · [Before (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L875)

```diff
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fm.g;
+         let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rD.f;
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L879-L881` → after: `L879-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L879-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L879-L881) · [Before (L879-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L879-L881)

```diff
-         const Qm = (0, Hm.e)(mm, xm),
-           am = Cm.s + (0, Cm.w)(Qm.size);
-         return this.post(Cm.m, Qm, Qm.size, am, mm.sequence)
+         const aD = (0, OD.g)(DD, ED),
+           cD = gD.q + (0, gD.u)(aD.size);
+         return this.post(gD.j, aD, aD.size, cD, DD.sequence)
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L885` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L885) · [Before (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L885)

```diff
-         return this.post(Cm.e, xm, (0, fm.i)(xm), 2 * Cm.s, mm.sequence)
+         return this.post(gD.e, ED, (0, rD.g)(ED), 2 * gD.q, DD.sequence)
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L888` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L888) · [Before (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L888)

```diff
-         return !this.keepalive.isInFlight(xx(mm.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${Cm.q}`, JSON.stringify(mm))
+         return !this.keepalive.isInFlight(DE(DD.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${gD.m}`, JSON.stringify(DD))
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L891` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L891) · [Before (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L891)

```diff
-         const Om = `${this.baseUrl}${mm}`,
+         const kD = `${this.baseUrl}${DD}`,
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L898` → after: `L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L898) · [Before (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L898)

```diff
-             signal: (0, Rm.y)(am)
+             signal: (0, ZD.F)(cD)
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L900-L901` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L900-L901) · [Before (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L900-L901)

```diff
-           gm = Qm <= fm.e ? await this.keepalive.fetch(Om, nm, Qm, xx(Xm)) : await fetch(Om, nm);
-         if (!gm.ok) throw new mx.b(`Part joiner ${mm} failed with ${gm.status}`, gm.status);
+           vD = aD <= rD.d ? await this.keepalive.fetch(kD, TD, aD, DE(mD)) : await fetch(kD, TD);
+         if (!vD.ok) throw new dD.d(`Part joiner ${DD} failed with ${vD.status}`, vD.status);
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L908` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L908) · [Before (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L908)

```diff
-         releaseUrl: `${mm.url}${Cm.q}`,
+         releaseUrl: `${DD.url}${gD.m}`,
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L911-L912` → after: `L911-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L911-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L911-L912) · [Before (L911-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L911-L912)

```diff
-           url: `${mm.url}${Cm.o}`,
-           maxBytes: Cm.i
+           url: `${DD.url}${gD.l}`,
+           maxBytes: gD.h
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L916` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L916) · [Before (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L916)

```diff
-     var Xx = Qm(7934);
+     var cE = aD(7954);
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L938` → after: `L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L938) · [Before (L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L938)

```diff
-           lateUploadUntilMs: xm.expiresAtMs + Tm.h,
+           lateUploadUntilMs: ED.expiresAtMs + GD.e,
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L996` → after: `L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L996) · [Before (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L996)

```diff
-         this.record.nextDomSequence = Math.max(null !== (Xm = this.record.nextDomSequence) && void 0 !== Xm ? Xm : 0, mm + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
+         this.record.nextDomSequence = Math.max(null !== (mD = this.record.nextDomSequence) && void 0 !== mD ? mD : 0, DD + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1034` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1034) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1034)

```diff
-         im.f.setItem(Xx.l, !0)
+         fD.h.setItem(cE.n, !0)
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1098` → after: `L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1098) · [Before (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1098)

```diff
-     var Yx = Qm(41921),
+     var vE = aD(42301),
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1102` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1102) · [Before (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1102)

```diff
-       return vx()('/*! For license information please see sessionReplayVideo.worker.8c370365.worker.js.LICENSE.txt */\n(()=>{var mm={8:()=>{}},xm={};function Qm(am){var Xm=xm[am];if(void 0!==Xm)return Xm.exports;var Om=xm[am]={exports:{}};return mm[am](Om,Om.exports,Qm),Om.export … [truncated]
+       return nE()('/*! For license information please see sessionReplayVideo.worker.04efeff1.worker.js.LICENSE.txt */\n(()=>{var DD={10:()=>{}},ED={};function aD(cD){var mD=ED[cD];if(void 0!==mD)return mD.exports;var kD=ED[cD]={exports:{}};return DD[cD](kD,kD.exports,aD),kD.expor … [truncated]
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1155` → after: `L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1155) · [Before (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1155)

```diff
-         this.requester = "requestFrame" in am ? am : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(Qm), this.video.requestVideoFrameCallback(this.onVideoFrame)
+         this.requester = "requestFrame" in cD ? cD : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(aD), this.video.requestVideoFrameCallback(this.onVideoFrame)
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1182` → after: `L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1182) · [Before (L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1182)

```diff
-             this.stream === xm && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${mm instanceof Error?mm.message:String(mm)}`))
+             this.stream === ED && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${DD instanceof Error?DD.message:String(DD)}`))
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1207` → after: `L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1207) · [Before (L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1207)

```diff
-           NO: {
+           ty: {
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1239` → after: `L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1239) · [Before (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1239)

```diff
-             const am = xm.width * xm.height < mm.width * mm.height ? xm : mm;
+             const cD = ED.width * ED.height < DD.width * DD.height ? ED : DD;
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1257` → after: `L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1257) · [Before (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1257)

```diff
-           }(0 === Qm.width ? xm.NO : Qm, xm.NO, this.grab.maxMacroblocks);
+           }(0 === aD.width ? ED.ty : aD, ED.ty, this.grab.maxMacroblocks);
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1292` → after: `L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1292) · [Before (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1292)

```diff
-           NO: xm.NO,
+           ty: ED.ty,
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1307` → after: `L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1307) · [Before (L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1307)

```diff
-         !(mm instanceof DOMException && "InvalidStateError" === mm.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${mm instanceof Error?mm.message:String(mm)}`))
+         !(DD instanceof DOMException && "InvalidStateError" === DD.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${DD instanceof Error?DD.message:String(DD)}`))
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1320` → after: `L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1320) · [Before (L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1320)

```diff
-     var Dx = Qm(1588);
+     var jE = aD(1656);
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1333` → after: `L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1333) · [Before (L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1333)

```diff
-         const xm = (0, Dx.vb)().gameRender();
+         const ED = (0, jE.zb)().gameRender();
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1336` → after: `L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1336) · [Before (L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1336)

```diff
-         return this.canvas = xm.canvas, this.observe(xm.canvas, null !== (mm = xm.contextEvents) && void 0 !== mm ? mm : xm.canvas), Qm ? this.events.onCanvasSwapped(xm) : this.events.onFirstCanvas(xm), xm
+         return this.canvas = ED.canvas, this.observe(ED.canvas, null !== (DD = ED.contextEvents) && void 0 !== DD ? DD : ED.canvas), aD ? this.events.onCanvasSwapped(ED) : this.events.onFirstCanvas(ED), ED
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1449` → after: `L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1449) · [Before (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1449)

```diff
-             console.warn(`Session replay part joiner failed on video segment ${xm.sequence}; uploading ${am?"every held segment":"it"} straight to storage.`, mm), "unreachable" === Qm && (this.downUntilMs = this.options.nowMs() + tx);
+             console.warn(`Session replay part joiner failed on video segment ${ED.sequence}; uploading ${cD?"every held segment":"it"} straight to storage.`, DD), "unreachable" === aD && (this.downUntilMs = this.options.nowMs() + bE);
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1475` → after: `L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1475) · [Before (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1475)

```diff
-             if (void 0 === Qm) throw new Jx("missing", `the joiner asked for part ${xm} of ${mm.parts.length}`);
+             if (void 0 === aD) throw new WE("missing", `the joiner asked for part ${ED} of ${DD.parts.length}`);
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1498` → after: `L1498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1498) · [Before (L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1498)

```diff
-         if ("refused" === mm.outcome) return this.refused = !0, new Jx("refused", `refused: ${mm.reason}`);
+         if ("refused" === DD.outcome) return this.refused = !0, new WE("refused", `refused: ${DD.reason}`);
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1500` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1500) · [Before (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1500)

```diff
-         return new Jx(xm, `answered ${mm.outcome}`)
+         return new WE(ED, `answered ${DD.outcome}`)
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1516` → after: `L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1516) · [Before (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1516)

```diff
-     const Zx = fm.e;
+     const ME = rD.d;
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1657` → after: `L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1657) · [Before (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1657)

```diff
-             return null !== Xm && Xm >= this.nextTelemetrySequence() && (null !== (Om = null === (nm = this.telemetry) || void 0 === nm ? void 0 : nm.sequence) && void 0 !== Om ? Om : -1) <= Xm && void 0 !== Qm.telemetryTarget && (this.telemetry = {
+             return null !== mD && mD >= this.nextTelemetrySequence() && (null !== (kD = null === (TD = this.telemetry) || void 0 === TD ? void 0 : TD.sequence) && void 0 !== kD ? kD : -1) <= mD && void 0 !== aD.telemetryTarget && (this.telemetry = {
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1683` → after: `L1683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1683) · [Before (L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1683)

```diff
-       return `${mm}:${xm}`
+       return `${DD}:${ED}`
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1714` → after: `L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1714) · [Before (L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1714)

```diff
-           return null !== (mm = this.nextSequence.get("telemetry")) && void 0 !== mm ? mm : 0
+           return null !== (DD = this.nextSequence.get("telemetry")) && void 0 !== DD ? DD : 0
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1758` → after: `L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1758) · [Before (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1758)

```diff
-         const Xm = null !== (xm = null !== (Qm = null === (am = mm.part) || void 0 === am ? void 0 : am.sequence) && void 0 !== Qm ? Qm : mm.sequence) && void 0 !== xm ? xm : null;
+         const mD = null !== (ED = null !== (aD = null === (cD = DD.part) || void 0 === cD ? void 0 : cD.sequence) && void 0 !== aD ? aD : DD.sequence) && void 0 !== ED ? ED : null;
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1764` → after: `L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1764) · [Before (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1764)

```diff
-             sequence: null !== Xm && void 0 !== Xm ? Xm : this.takeSequence(mm.kind)
+             sequence: null !== mD && void 0 !== mD ? mD : this.takeSequence(DD.kind)
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1775` → after: `L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1775) · [Before (L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1775)

```diff
-         const Qm = null !== (xm = this.nextSequence.get(mm)) && void 0 !== xm ? xm : 0;
+         const aD = null !== (ED = this.nextSequence.get(DD)) && void 0 !== ED ? ED : 0;
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1813` → after: `L1813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1813) · [Before (L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1813)

```diff
-             this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= mm.bytes.byteLength, "uploaded" !== xm.type ? (this.callbacks.onDropped(mm, xm.reason, mm.sequence), this.segmentBroken(mm), "refused" !== xm.type || this.stopped || "telemetry" !== mm.kind || (console. … [truncated]
+             this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= DD.bytes.byteLength, "uploaded" !== ED.type ? (this.callbacks.onDropped(DD, ED.reason, DD.sequence), this.segmentBroken(DD), "refused" !== ED.type || this.stopped || "telemetry" !== DD.kind || (console. … [truncated]
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1830` → after: `L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1830) · [Before (L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1830)

```diff
-                 throw new Error(`rejected for now: ${Qm.reason}`)
+                 throw new Error(`rejected for now: ${aD.reason}`)
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1837` → after: `L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1837) · [Before (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1837)

```diff
-               if (am instanceof mx.b && null !== am.status && am.status < 500 && !hx.has(am.status) && (null === am.storageCode || !Ux.has(am.storageCode))) return console.warn(`Session replay ${mm.kind} segment ${mm.sequence} refused by storage:`, am), {
+               if (cD instanceof dD.d && null !== cD.status && cD.status < 500 && !qE.has(cD.status) && (null === cD.storageCode || !BE.has(cD.storageCode))) return console.warn(`Session replay ${DD.kind} segment ${DD.sequence} refused by storage:`, cD), {
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1848-L1849` → after: `L1848-L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1848-L1849) · [Before (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1848-L1849)

```diff
-               Om = void 0 === mm.part ? "" : ` part ${mm.part.index}`;
-             if (console.warn(`Session replay ${mm.kind} segment ${mm.sequence}${Om} upload failed:`, am), am instanceof mx.b && (403 === am.status && (xm = null, void 0 !== mm.part && this.targets.expire(mm.kind, mm.sequence, mm.part.index)), ++Qm >= this.options.maxAttempts)) re … [truncated]
+               kD = void 0 === DD.part ? "" : ` part ${DD.part.index}`;
+             if (console.warn(`Session replay ${DD.kind} segment ${DD.sequence}${kD} upload failed:`, cD), cD instanceof dD.d && (403 === cD.status && (ED = null, void 0 !== DD.part && this.targets.expire(DD.kind, DD.sequence, DD.part.index)), ++aD >= this.options.maxAttempts)) re … [truncated]
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1867` → after: `L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1867) · [Before (L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1867)

```diff
-           return "rejected" in Qm ? Qm : {
+           return "rejected" in aD ? aD : {
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1890` → after: `L1890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1890) · [Before (L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1890)

```diff
-         return "rejected" in Xm ? Xm : {
+         return "rejected" in mD ? mD : {
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2008` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2008) · [Before (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2008)

```diff
-           }, null !== (am = mm.completeUntilIndex) && void 0 !== am ? am : 0)
+           }, null !== (cD = DD.completeUntilIndex) && void 0 !== cD ? cD : 0)
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2036-L2038` → after: `L2036-L2038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2036-L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2036-L2038) · [Before (L2036-L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2036-L2038)

```diff
-     var Ex = Qm(7954),
-       Bx = Qm(7943),
-       px = Qm(7920);
+     var oE = aD(7967),
+       LE = aD(7956),
+       xE = aD(7945);
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2042` → after: `L2042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2042) · [Before (L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2042)

```diff
-       maxBytes: (Mx = 64, ix = Tm.m, 9 + Mx * wx(ix))
+       maxBytes: (zE = 64, fE = GD.k, 9 + zE * RE(fE))
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2057` → after: `L2057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2057) · [Before (L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2057)

```diff
-             void 0 === mm.noVideo ? this.attachToCanvas(mm) : (0, Bx.p)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = mm.noVideo, this.setVideoStatus("unsupported", null))
+             void 0 === DD.noVideo ? this.attachToCanvas(DD) : (0, LE.j)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = DD.noVideo, this.setVideoStatus("unsupported", null))
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2089` → after: `L2089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2089) · [Before (L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2089)

```diff
-           console.warn(`Session replay couldn't start its ${am}; recording DOM and events without it.`, Xm), this.videoUnavailable(`${am} couldn't start: ${Xm instanceof Error?Xm.message:String(Xm)}`)
+           console.warn(`Session replay couldn't start its ${cD}; recording DOM and events without it.`, mD), this.videoUnavailable(`${cD} couldn't start: ${mD instanceof Error?mD.message:String(mD)}`)
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2095` → after: `L2095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2095) · [Before (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2095)

```diff
-           nm = (0, Tm.o)(xm),
+           TD = (0, GD.q)(ED),
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2103` → after: `L2103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2103) · [Before (L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2103)

```diff
-         this.beginCapture(Om, cm), this.joiner = Ym, this.deps.debug.joiner = null !== (Qm = null === Ym || void 0 === Ym ? void 0 : Ym.stats) && void 0 !== Qm ? Qm : null;
+         this.beginCapture(kD, sD), this.joiner = nD, this.deps.debug.joiner = null !== (aD = null === nD || void 0 === nD ? void 0 : nD.stats) && void 0 !== aD ? aD : null;
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2105` → after: `L2105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2105) · [Before (L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2105)

```diff
-           ym = (0, pm.e)();
+           uD = (0, xD.d)();
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2119` → after: `L2119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2119) · [Before (L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2119)

```diff
-           journalRecordingId: null !== (am = null === (Xm = this.deps.journal) || void 0 === Xm ? void 0 : Xm.recordingId) && void 0 !== am ? am : null
+           journalRecordingId: null !== (cD = null === (mD = this.deps.journal) || void 0 === mD ? void 0 : mD.recordingId) && void 0 !== cD ? cD : null
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2167` → after: `L2167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2167) · [Before (L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2167)

```diff
-           console.error("Session replay video worker error.", xm.message), this.worker === mm && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${xm.message||"it didn't load"}`))
+           console.error("Session replay video worker error.", ED.message), this.worker === DD && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${ED.message||"it didn't load"}`))
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2201` → after: `L2201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2201) · [Before (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2201)

```diff
-               atMs: (0, dm.b)(),
+               atMs: (0, KD.c)(),
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2205` → after: `L2205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2205) · [Before (L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2205)

```diff
-             }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${mm.level} (${mm.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
+             }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${DD.level} (${DD.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2216` → after: `L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2216) · [Before (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2216)

```diff
-         (0, Bx.p)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = xm, "stopped_error" === mm && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(mm, xm))
+         (0, LE.j)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = ED, "stopped_error" === DD && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(DD, ED))
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2219` → after: `L2219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2219) · [Before (L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2219)

```diff
-         this.videoStatus = mm, (0, Bx.p)(mm) || (0, Ex.i)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, px.m)(mm, xm)
+         this.videoStatus = DD, (0, LE.j)(DD) || (0, oE.m)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, xE.n)(DD, ED)
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2224` → after: `L2224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2224) · [Before (L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2224)

```diff
-         console.warn(`Session replay stats: ${xm} fps encoded, ${mm.encodeWidth}x${mm.encodeHeight} ${mm.hardwareAcceleration}`)
+         console.warn(`Session replay stats: ${ED} fps encoded, ${DD.encodeWidth}x${DD.encodeHeight} ${DD.hardwareAcceleration}`)
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2227` → after: `L2227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2227) · [Before (L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2227)

```diff
-         (0, Bx.p)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
+         (0, LE.j)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2244` → after: `L2244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2244) · [Before (L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2244)

```diff
-     const zx = 3 * fm.e / 4,
+     const UE = 3 * rD.d / 4,
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2250` → after: `L2250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2250) · [Before (L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2250)

```diff
-     var Cx = Qm(43252);
+     var gE = aD(43584);
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2253` → after: `L2253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2253) · [Before (L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2253)

```diff
-         maxBytes: Tm.m
+         maxBytes: GD.k
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2258` → after: `L2258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2258) · [Before (L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2258)

```diff
-         let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fm.g;
+         let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rD.f;
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2272` → after: `L2272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2272) · [Before (L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2272)

```diff
-         const Om = Qm.byteLength <= Rx.maxBytes ? Qm : am;
+         const kD = aD.byteLength <= ZE.maxBytes ? aD : cD;
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2282` → after: `L2282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2282) · [Before (L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2282)

```diff
-         if (this.stopped || null === Qm || Qm.atMs <= (null !== (mm = null === (xm = this.queued) || void 0 === xm ? void 0 : xm.atMs) && void 0 !== mm ? mm : -1 / 0)) return;
+         if (this.stopped || null === aD || aD.atMs <= (null !== (DD = null === (ED = this.queued) || void 0 === ED ? void 0 : ED.atMs) && void 0 !== DD ? DD : -1 / 0)) return;
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2312` → after: `L2312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2312) · [Before (L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2312)

```diff
-         if (this.stopped || null === Xm || Xm.atMs <= (null !== (mm = null === (xm = this.manifest.contents.still) || void 0 === xm ? void 0 : xm.atMs) && void 0 !== mm ? mm : -1 / 0)) return;
+         if (this.stopped || null === mD || mD.atMs <= (null !== (DD = null === (ED = this.manifest.contents.still) || void 0 === ED ? void 0 : ED.atMs) && void 0 !== DD ? DD : -1 / 0)) return;
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2315` → after: `L2315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2315) · [Before (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2315)

```diff
-         const nm = null !== (am = null === Om || void 0 === Om ? void 0 : Om.sequence) && void 0 !== am ? am : this.nextSequence,
+         const TD = null !== (cD = null === kD || void 0 === kD ? void 0 : kD.sequence) && void 0 !== cD ? cD : this.nextSequence,
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2327` → after: `L2327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2327) · [Before (L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2327)

```diff
-         }, xm, Hx, this.keepalive)) && void 0 !== Qm ? Qm : null;
+         }, ED, OE, this.keepalive)) && void 0 !== aD ? aD : null;
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2346-L2351` → after: `L2346-L2351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2346-L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2346-L2351) · [Before (L2346-L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2346-L2351)

```diff
-     var xQ = Qm(7930),
-       QQ = Qm(43254),
-       aQ = Qm(43262),
-       XQ = Qm(43276),
-       OQ = Qm(10302),
-       nQ = Qm(10308);
+     var Da = aD(7951),
+       Ea = aD(43591),
+       aa = aD(43598),
+       ca = aD(43618),
+       ma = aD(10396),
+       ka = aD(10402);
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2358` → after: `L2358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2358) · [Before (L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2358)

```diff
-         this.writer = new OQ.d((0, dm.b)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
+         this.writer = new ma.e((0, KD.c)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2361-L2363` → after: `L2361-L2363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2361-L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2361-L2363) · [Before (L2361-L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2361-L2363)

```diff
-         null !== mm && (this.setActionBits(mm.getActionBits(), (0, dm.b)()), this.setPointerLocked(mm.isPointerLocked(), (0, dm.b)()), this.unsubscribers.push(mm.onKey(((mm, xm, am, Xm, Om, nm) => {
-           const gm = (0, nQ.e)(mm);
-           Om || !Qm ? this.writer.writeKey(gQ(nm), gm, xm, am, Xm) : 0 !== gm && null === (0, nQ.f)(mm) && this.writer.writeKey(gQ(nm), 0, xm, am, Xm)
+         null !== DD && (this.setActionBits(DD.getActionBits(), (0, KD.c)()), this.setPointerLocked(DD.isPointerLocked(), (0, KD.c)()), this.unsubscribers.push(DD.onKey(((DD, ED, cD, mD, kD, TD) => {
+           const vD = (0, ka.d)(DD);
+           kD || !aD ? this.writer.writeKey(Ta(TD), vD, ED, cD, mD) : 0 !== vD && null === (0, ka.e)(DD) && this.writer.writeKey(Ta(TD), 0, ED, cD, mD)
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2368-L2370` → after: `L2368-L2370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2368-L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2368-L2370) · [Before (L2368-L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2368-L2370)

```diff
-         })))), this.unsubscribers.push((0, Dx.lb)((() => {
-           const mm = (0, Dx.g)();
-           this.writer.writeFrame((0, dm.b)() - mm, mm), this.framesSinceFpsSample++, xm()
+         })))), this.unsubscribers.push((0, jE.pb)((() => {
+           const DD = (0, jE.h)();
+           this.writer.writeFrame((0, KD.c)() - DD, DD), this.framesSinceFpsSample++, ED()
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2374` → after: `L2374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2374) · [Before (L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2374)

```diff
-         this.writer.writeState((0, dm.b)(), {
+         this.writer.writeState((0, KD.c)(), {
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2387` → after: `L2387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2387) · [Before (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2387)

```diff
-         this.writer.writeEvent((0, dm.b)(), mm)
+         this.writer.writeEvent((0, KD.c)(), DD)
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2403` → after: `L2403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2403) · [Before (L2403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2403)

```diff
-           xm = (0, dm.b)(),
+           ED = (0, KD.c)(),
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2422` → after: `L2422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2422) · [Before (L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2422)

```diff
-     var vQ = Qm(43283);
+     var na = aD(43623);
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2427-L2429` → after: `L2427-L2429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2427-L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2427-L2429) · [Before (L2427-L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2427-L2429)

```diff
-         const am = xm.dryRun ? null : null !== (Qm = mm.partJoiner) && void 0 !== Qm ? Qm : null,
-           Xm = null === am ? null : (0, Hm.h)(ax(am)),
-           nm = xm.dryRun ? new Cx.e : new Cx.f((0, Gm.b)().segmentUploadUrl, {
+         const cD = ED.dryRun ? null : null !== (aD = DD.partJoiner) && void 0 !== aD ? aD : null,
+           mD = null === cD ? null : (0, OD.k)(aE(cD)),
+           TD = ED.dryRun ? new gE.c : new gE.f((0, QD.b)().segmentUploadUrl, {
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2438-L2441` → after: `L2438-L2441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2438-L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2438-L2441) · [Before (L2438-L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2438-L2441)

```diff
-               maxFps: null !== (xm = qm("replayMaxFps")) && void 0 !== xm ? xm : nm.maxFps,
-               maxMacroblocks: null !== (Qm = qm("replayMaxMacroblocks")) && void 0 !== Qm ? Qm : nm.maxMacroblocks,
-               captureBudgetMsPerSecond: null !== (am = qm("replayCaptureBudgetMs")) && void 0 !== am ? am : nm.captureBudgetMsPerSecond,
-               captureFrameCostFloorMs: null !== (Xm = qm("replayCaptureCostFloorMs")) && void 0 !== Xm ? Xm : nm.captureFrameCostFloorMs,
+               maxFps: null !== (ED = YD("replayMaxFps")) && void 0 !== ED ? ED : TD.maxFps,
+               maxMacroblocks: null !== (aD = YD("replayMaxMacroblocks")) && void 0 !== aD ? aD : TD.maxMacroblocks,
+               captureBudgetMsPerSecond: null !== (cD = YD("replayCaptureBudgetMs")) && void 0 !== cD ? cD : TD.captureBudgetMsPerSecond,
+               captureFrameCostFloorMs: null !== (mD = YD("replayCaptureCostFloorMs")) && void 0 !== mD ? mD : TD.captureFrameCostFloorMs,
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2455-L2456` → after: `L2455-L2456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2455-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2455-L2456) · [Before (L2455-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2455-L2456)

```diff
-         const ym = (0, Bx.e)(gm);
-         this.videoConfig = gm && (0, Bx.l)(gm), (0, Ex.i)((0, Bx.p)(ym) ? "video" : "dom_only", mm), this.manifest = new Im(mm.recordingId, mm.uploadToken, !xm.dryRun, {
+         const uD = (0, LE.c)(vD);
+         this.videoConfig = vD && (0, LE.h)(vD), (0, oE.m)((0, LE.j)(uD) ? "video" : "dom_only", DD), this.manifest = new XD(DD.recordingId, DD.uploadToken, !ED.dryRun, {
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2469` → after: `L2469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2469) · [Before (L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2469)

```diff
-             if ("videoSegments" === xm) null === (am = this.video.uploads) || void 0 === am || am.listed(Qm.sequence, null !== (Xm = Qm.parts) && void 0 !== Xm ? Xm : null);
+             if ("videoSegments" === ED) null === (cD = this.video.uploads) || void 0 === cD || cD.listed(aD.sequence, null !== (mD = aD.parts) && void 0 !== mD ? mD : null);
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2478` → after: `L2478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2478) · [Before (L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2478)

```diff
-         }), !xm.dryRun && XQ.d.supported && (this.journal = new nx(new XQ.d, mm, this.manifest.contents, (0, Gm.b)())), this.debug = function() {
+         }), !ED.dryRun && ca.c.supported && (this.journal = new kE(new ca.c, DD, this.manifest.contents, (0, QD.b)())), this.debug = function() {
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2498` → after: `L2498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2498) · [Before (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2498)

```diff
-             this.debug.uploadedBytesByKind[mm.kind] = (null !== (Qm = this.debug.uploadedBytesByKind[mm.kind]) && void 0 !== Qm ? Qm : 0) + mm.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(mm.meta, xm, mm.bytes), this.pageExi … [truncated]
+             this.debug.uploadedBytesByKind[DD.kind] = (null !== (aD = this.debug.uploadedBytesByKind[DD.kind]) && void 0 !== aD ? aD : 0) + DD.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(DD.meta, ED, DD.bytes), this.pageExi … [truncated]
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2502` → after: `L2502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2502) · [Before (L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2502)

```diff
-             if (console.warn(`Session replay dropped a ${mm.kind} segment: ${xm}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === mm.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (am = this.video.uplo … [truncated]
+             if (console.warn(`Session replay dropped a ${DD.kind} segment: ${ED}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === DD.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (cD = this.video.uplo … [truncated]
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2513` → after: `L2513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2513) · [Before (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2513)

```diff
-             this.stop(`uploads refused: ${mm}`)
+             this.stop(`uploads refused: ${DD}`)
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2549` → after: `L2549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2549) · [Before (L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2549)

```diff
-             logStats: !0 === im.f.getItem("replayLogStats")
+             logStats: !0 === fD.h.getItem("replayLogStats")
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2557` → after: `L2557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2557) · [Before (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2557)

```diff
-           const xm = null !== (mm = (0, Wm.e)() ? Mm.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== mm ? mm : im.f.getItem("replayPostHogHost");
+           const ED = null !== (DD = (0, lD.d)() ? zD.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== DD ? DD : fD.h.getItem("replayPostHogHost");
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2563` → after: `L2563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2563) · [Before (L2563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2563)

```diff
-         if (this.ownFpsMonitor = null === em ? new vQ.b({
+         if (this.ownFpsMonitor = null === yD ? new na.c({
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2570` → after: `L2570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2570) · [Before (L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2570)

```diff
-           }) : null, Ym.k.subscribe("sessionReplayLowFps", (mm => {
+           }) : null, nD.l.subscribe("sessionReplayLowFps", (DD => {
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2575` → after: `L2575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2575) · [Before (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2575)

```diff
-           })), Ym.k.subscribe("sessionReplayStayProgress", (mm => {
+           })), nD.l.subscribe("sessionReplayStayProgress", (DD => {
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2577` → after: `L2577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2577) · [Before (L2577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2577)

```diff
-           })), Ym.k.subscribe("sessionReplayGameQuit", (mm => {
+           })), nD.l.subscribe("sessionReplayGameQuit", (DD => {
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2583` → after: `L2583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2583) · [Before (L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2583)

```diff
-           })), null !== xm.currentGame && (this.listStay(xm.currentGame), Ym.k.LK("sessionReplayStayOpened", xm.currentGame.gameNameWithVariation)), this.start(mm.expiresAtMs), this.dom = null, null !== em) {
+           })), null !== ED.currentGame && (this.listStay(ED.currentGame), nD.l.Ou("sessionReplayStayOpened", ED.currentGame.gameNameWithVariation)), this.start(DD.expiresAtMs), this.dom = null, null !== yD) {
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2602` → after: `L2602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2602) · [Before (L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2602)

```diff
-         return null !== (mm = null === (xm = this.videoConfig) || void 0 === xm ? void 0 : xm.manifestIntervalMs) && void 0 !== mm ? mm : 3e4
+         return null !== (DD = null === (ED = this.videoConfig) || void 0 === ED ? void 0 : ED.manifestIntervalMs) && void 0 !== DD ? DD : 3e4
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2612` → after: `L2612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2612) · [Before (L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2612)

```diff
-         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === xm ? Qm : {
+         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === ED ? aD : {
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2620` → after: `L2620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2620) · [Before (L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2620)

```diff
-         }), this.flushTelemetry(), this.listStay(mm), Ym.k.LK("sessionReplayStayOpened", mm.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
+         }), this.flushTelemetry(), this.listStay(DD), nD.l.Ou("sessionReplayStayOpened", DD.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2642` → after: `L2642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2642) · [Before (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2642)

```diff
-         }), Math.max(0, mm - Date.now() - 6e4))), this.pageExit.listen(xm), this.telemetry.attach((0, aQ.b)(), (() => {
+         }), Math.max(0, DD - Date.now() - 6e4))), this.pageExit.listen(ED), this.telemetry.attach((0, aa.d)(), (() => {
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2645` → after: `L2645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2645) · [Before (L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2645)

```diff
-         }), (0, nm.w)(this.recording));
+         }), (0, TD.B)(this.recording));
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2647` → after: `L2647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2647) · [Before (L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2647)

```diff
-           (0, QQ.b)(mm) && this.manifest.flagCurrentGame("hadError")
+           (0, Ea.d)(DD) && this.manifest.flagCurrentGame("hadError")
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2651` → after: `L2651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2651) · [Before (L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2651)

```diff
-         (0, Bx.i)((() => {
+         (0, LE.f)((() => {
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2653` → after: `L2653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2653) · [Before (L2653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2653)

```diff
-         }), xm), null !== this.journal && (0, xQ.e)(xm)
+         }), ED), null !== this.journal && (0, Da.d)(ED)
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2658` → after: `L2658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2658) · [Before (L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2658)

```diff
-           console.warn(`Session replay stopped recording: ${mm}`), this.debug.stoppedReason = mm, this.lifetime.abort();
+           console.warn(`Session replay stopped recording: ${DD}`), this.debug.stoppedReason = DD, this.lifetime.abort();
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2660` → after: `L2660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2660) · [Before (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2660)

```diff
-           this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, px.q)(), this.telemetry.stop(), this.flushTelemetry(), null === (xm = this.dom) || void 0 === xm || xm.cut(), null === (Qm = this.dom) || void 0 === Qm || Qm.close(), this.video.endVideo(), this … [truncated]
+           this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, xE.p)(), this.telemetry.stop(), this.flushTelemetry(), null === (ED = this.dom) || void 0 === ED || ED.cut(), null === (aD = this.dom) || void 0 === aD || aD.close(), this.video.endVideo(), this … [truncated]
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2671` → after: `L2671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2671) · [Before (L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2671)

```diff
-           canvas: null !== (mm = Qm.backing) && void 0 !== mm ? mm : Qm.canvas,
+           canvas: null !== (DD = aD.backing) && void 0 !== DD ? DD : aD.canvas,
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2734` → after: `L2734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2734) · [Before (L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2734)

```diff
-   39719: (mm, xm, Qm) => {
+   40044: (DD, ED, aD) => {
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2737-L2740` → after: `L2737-L2740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2737-L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2737-L2740) · [Before (L2737-L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2737-L2740)

```diff
-       d: () => Xm,
-       f: () => gm,
-       h: () => Om,
-       i: () => nm
+       e: () => mD,
+       i: () => vD,
+       j: () => kD,
+       n: () => TD
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2748` → after: `L2748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2748) · [Before (L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2748)

```diff
-   39713: (mm, xm, Qm) => {
+   40036: (DD, ED, aD) => {
```

#### 149. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2751` → after: `L2751-L2753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2751-L2753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2751-L2753) · [Before (L2751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2751)

```diff
-       i: () => Ym,
+       h: () => nD,
+       j: () => mD,
+       l: () => vD,
```

#### 150. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2756-L2757` → after: `L2757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2757) · [Before (L2756-L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2756-L2757)

```diff
-       v: () => cm,
-       w: () => ym
+       u: () => uD
```

#### 151. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2759` → after: `L2759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2759) · [Before (L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2759)

```diff
-     var am = Qm(39719);
+     var cD = aD(40044);
```

#### 152. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2772` → after: `L2772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2772) · [Before (L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2772)

```diff
-   10302: (mm, xm, Qm) => {
+   10396: (DD, ED, aD) => {
```

#### 153. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2774-L2775` → after: `L2774-L2775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2774-L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2774-L2775) · [Before (L2774-L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2774-L2775)

```diff
-       d: () => Tm,
-       g: () => rm
+       e: () => GD,
+       i: () => tD
```

#### 154. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2777` → after: `L2777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2777) · [Before (L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2777)

```diff
-     var am = Qm(10308);
+     var cD = aD(10402);
```

#### 155. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2823` → after: `L2823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2823) · [Before (L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2823)

```diff
-         Qm.setUint8(am, cm), Qm.setUint32(am + 1, this.timeUnits(mm), !0), Qm.setUint16(am + 5, Sm(xm.backingWidth), !0), Qm.setUint16(am + 7, Sm(xm.backingHeight), !0), Qm.setUint16(am + 9, Sm(xm.cssWidth), !0), Qm.setUint16(am + 11, Sm(xm.cssHeight), !0), Qm.setUint16(am + 13,  … [truncated]
+         aD.setUint8(cD, sD), aD.setUint32(cD + 1, this.timeUnits(DD), !0), aD.setUint16(cD + 5, ND(ED.backingWidth), !0), aD.setUint16(cD + 7, ND(ED.backingHeight), !0), aD.setUint16(cD + 9, ND(ED.cssWidth), !0), aD.setUint16(cD + 11, ND(ED.cssHeight), !0), aD.setUint16(cD + 13,  … [truncated]
```

#### 156. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2838` → after: `L2838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2838) · [Before (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2838)

```diff
-         this.view.setUint8(Om, em), this.view.setUint32(Om + 1, this.timeUnits(mm), !0), this.view.setUint8(Om + 5, xm), this.view.setUint8(Om + 6, (Qm ? Pm : 0) | (am ? tm : 0) | (Xm ? Jm : 0)), this.length += um
+         this.view.setUint8(kD, yD), this.view.setUint32(kD + 1, this.timeUnits(DD), !0), this.view.setUint8(kD + 5, ED), this.view.setUint8(kD + 6, (aD ? eD : 0) | (cD ? bD : 0) | (mD ? WD : 0)), this.length += VD
```

#### 157. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2860` → after: `L2860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2860) · [Before (L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2860)

```diff
-       if (Qm < nm || Qm > Om || xm.getUint32(0, !0) !== Xm) throw new Error(`Not a version ${nm}-${Om} replay telemetry chunk`);
+       if (aD < TD || aD > kD || ED.getUint32(0, !0) !== mD) throw new Error(`Not a version ${TD}-${kD} replay telemetry chunk`);
```

#### 158. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2890` → after: `L2890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2890) · [Before (L2890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2890)

```diff
-             renderer: null !== (sm = km[xm.getUint8(dm + 15)]) && void 0 !== sm ? sm : "unknown",
+             renderer: null !== (HD = AD[ED.getUint8(KD + 15)]) && void 0 !== HD ? HD : "unknown",
```

#### 159. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2899` → after: `L2899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2899) · [Before (L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2899)

```diff
-             event: null !== (Gm = om[xm.getUint8(dm + 5)]) && void 0 !== Gm ? Gm : "none"
+             event: null !== (QD = PD[ED.getUint8(KD + 5)]) && void 0 !== QD ? QD : "none"
```

#### 160. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2906` → after: `L2906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2906) · [Before (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2906)

```diff
-           if (mm !== em || !Tm.inputRecorded) throw new Error(`Unknown replay telemetry record type ${mm} at byte ${dm}`);
+           if (DD !== yD || !GD.inputRecorded) throw new Error(`Unknown replay telemetry record type ${DD} at byte ${KD}`);
```

#### 161. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2912` → after: `L2912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2912) · [Before (L2912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2912)

```diff
-               code: null !== (fm = am.d[xm.getUint8(dm + 5)]) && void 0 !== fm ? fm : am.d[0],
+               code: null !== (rD = cD.b[ED.getUint8(KD + 5)]) && void 0 !== rD ? rD : cD.b[0],
```

#### 162. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2923` → after: `L2923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2923) · [Before (L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2923)

```diff
-   41921: mm => {
+   42301: DD => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (f61kqq.249dffbe → 1snwdh.321deb68)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L4)

```diff
-   43316: (mm, xm, Qm) => {
+   43649: (DD, ED, aD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L8-L13` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L8-L13) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L8-L13)

```diff
-     var am = Qm(43219),
-       Xm = Qm(32),
-       Om = Qm(43203),
-       nm = Qm(43175),
-       gm = Qm(43212),
-       Ym = Qm(1493);
+     var cD = aD(43543),
+       mD = aD(44),
+       kD = aD(43525),
+       TD = aD(43506),
+       vD = aD(43536),
+       nD = aD(1546);
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L20-L21) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L20-L21)

```diff
-         Xm = (0, Ym.y)(cm),
-         Om = void 0 === Qm ? Xm : (0, Ym.o)([Qm, Xm]);
+         mD = (0, nD.F)(sD),
+         kD = void 0 === aD ? mD : (0, nD.r)([aD, mD]);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L38)

```diff
-         if (!xm.ok) throw new Error(`HTTP ${xm.status}`);
+         if (!ED.ok) throw new Error(`HTTP ${ED.status}`);
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L43)

```diff
-         return console.warn(`Session replay couldn't ask the part joiner about video segment ${xm}; uploading it from the journal.`, gm), null
+         return console.warn(`Session replay couldn't ask the part joiner about video segment ${ED}; uploading it from the journal.`, vD), null
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L46-L50` → after: `L46-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L46-L50) · [Before (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L46-L50)

```diff
-     var ym = Qm(43237),
-       em = Qm(43276),
-       Fm = Qm(7934),
-       bm = Qm(43313);
-     var Vm = Qm(43243);
+     var uD = aD(43562),
+       yD = aD(43618),
+       SD = aD(7954),
+       CD = aD(43646);
+     var FD = aD(43570);
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L62)

```diff
-         return console.warn(`Session replay couldn't mux late ${am} segment ${Xm}; skipping it.`, gm), "refused"
+         return console.warn(`Session replay couldn't mux late ${cD} segment ${mD}; skipping it.`, vD), "refused"
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L74)

```diff
-         return "rejected" in gm ? (console.warn(`Session replay late ${am} segment ${Xm} refused: ${gm.reason}`), gm.retryable ? "retryLater" : "refused") : (await Qm.put(gm.uploadUrl, nm, Om, gm.ifNoneMatch), "uploaded")
+         return "rejected" in vD ? (console.warn(`Session replay late ${cD} segment ${mD} refused: ${vD.reason}`), vD.retryable ? "retryLater" : "refused") : (await aD.put(vD.uploadUrl, TD, kD, vD.ifNoneMatch), "uploaded")
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L76)

```diff
-         return console.warn(`Session replay late ${am} segment ${Xm} upload failed; trying again later.`, gm), "retryLater"
+         return console.warn(`Session replay late ${cD} segment ${mD} upload failed; trying again later.`, vD), "retryLater"
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L82)

```diff
-         Om = (null !== (am = Qm.domSegments) && void 0 !== am ? am : []).filter((mm => mm.endMs <= Xm));
+         kD = (null !== (cD = aD.domSegments) && void 0 !== cD ? cD : []).filter((DD => DD.endMs <= mD));
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L84)

```diff
-       for (const nm of (0, Vm.h)({
+       for (const TD of (0, FD.f)({
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L95-L99` → after: `L95-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L95-L99) · [Before (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L95-L99)

```diff
-     var Pm = Qm(43321),
-       tm = Qm(43338),
-       Jm = Qm(43394),
-       Am = Qm(43417),
-       Zm = Qm(43401);
+     var eD = aD(43652),
+       bD = aD(43661),
+       WD = aD(43709),
+       wD = aD(43736),
+       MD = aD(43718);
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L106-L107` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L106-L107) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L106-L107)

```diff
-         this.output = new Pm.d({
-           format: new tm.h({
+         this.output = new eD.c({
+           format: new bD.g({
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L117-L118` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L117-L118) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L117-L118)

```diff
-           target: new Jm.i
-         }), this.source = new Am.k(mm), this.output.addVideoTrack(this.source), this.pending = this.output.start()
+           target: new WD.c
+         }), this.source = new wD.i(DD), this.output.addVideoTrack(this.source), this.pending = this.output.start()
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L128)

```diff
-         const Xm = new Zm.e(mm, xm, (Qm - this.firstTimestampUs) / 1e6, this.frameDurationS),
+         const mD = new MD.c(DD, ED, (aD - this.firstTimestampUs) / 1e6, this.frameDurationS),
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L142)

```diff
-           endUs: null !== (mm = this.addingTimestampUs) && void 0 !== mm ? mm : this.lastTimestampUs + 1e6 * this.frameDurationS
+           endUs: null !== (DD = this.addingTimestampUs) && void 0 !== DD ? DD : this.lastTimestampUs + 1e6 * this.frameDurationS
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L153)

```diff
-     Qm(43207);
+     aD(43530);
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L194) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L194)

```diff
-       return void 0 !== Xm && (null === Qm || Xm.partsLanded > Qm.partsLanded) ? Xm : Qm
+       return void 0 !== mD && (null === aD || mD.partsLanded > aD.partsLanded) ? mD : aD
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L235)

```diff
-                 console.warn(`Session replay's part joiner didn't answer about video segment ${cm} in time; uploading it from the journal.`, gm), xm = null
+                 console.warn(`Session replay's part joiner didn't answer about video segment ${sD} in time; uploading it from the journal.`, vD), ED = null
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L244) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L244)

```diff
-         return console.warn(`Session replay couldn't read what an earlier page load left of ${xm.recordingId}; trying again later.`, Am), {
+         return console.warn(`Session replay couldn't read what an earlier page load left of ${ED.recordingId}; trying again later.`, wD), {
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L264)

```diff
-             return null === Qm ? mm : Math.max(mm, Qm + 1)
+             return null === aD ? DD : Math.max(DD, aD + 1)
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L287` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L287) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L287)

```diff
-                 bm = null !== (Om = null !== (nm = null === em || void 0 === em ? void 0 : em.completeUntilUs) && void 0 !== nm ? nm : null === ym || void 0 === ym ? void 0 : ym.completeUntilUs) && void 0 !== Om ? Om : null,
+                 CD = null !== (kD = null !== (TD = null === yD || void 0 === yD ? void 0 : yD.completeUntilUs) && void 0 !== TD ? TD : null === uD || void 0 === uD ? void 0 : uD.completeUntilUs) && void 0 !== kD ? kD : null,
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L296)

```diff
-                 }(null === bm ? Km : Km.filter((mm => mm.timestampUs >= bm))),
+                 }(null === CD ? ID : ID.filter((DD => DD.timestampUs >= CD))),
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L321) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L321)

```diff
-           }), null !== (Qm = xm.nextDomSequence) && void 0 !== Qm ? Qm : 0);
+           }), null !== (aD = ED.nextDomSequence) && void 0 !== aD ? aD : 0);
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L358) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L358)

```diff
-           console.warn(`Session replay couldn't drop the timeline events it sent of ${xm.recordingId} from its journal.`, Am)
+           console.warn(`Session replay couldn't drop the timeline events it sent of ${ED.recordingId} from its journal.`, wD)
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L374) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L374)

```diff
-                 am = null !== (ym = null === Qm || void 0 === Qm ? void 0 : Qm.sequence) && void 0 !== ym ? ym : cm.nextSequence;
+                 cD = null !== (uD = null === aD || void 0 === aD ? void 0 : aD.sequence) && void 0 !== uD ? uD : sD.nextSequence;
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L381` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L381) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L381)

```diff
-               console.warn(`Session replay couldn't drop what it sent of ${xm.recordingId} from its journal.`, Am)
+               console.warn(`Session replay couldn't drop what it sent of ${ED.recordingId} from its journal.`, wD)
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L550-L551` → after: `L550-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L550-L551) · [Before (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L550-L551)

```diff
-     var Um = Qm(43246),
-       Nm = Qm(43252);
+     var BD = aD(43577),
+       JD = aD(43584);
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L554-L556` → after: `L554-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L554-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L554-L556) · [Before (L554-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L554-L556)

```diff
-       if (!em.d.supported || void 0 === mm) return;
-       const xm = new em.d,
-         Qm = new Um.c,
+       if (!yD.c.supported || void 0 === DD) return;
+       const ED = new yD.c,
+         aD = new BD.e,
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L581` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L581) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L581)

```diff
-                     console.warn(`Session replay couldn't recover what an earlier page load left of ${am.recordingId}; forgetting it.`, Qm), Xm = {
+                     console.warn(`Session replay couldn't recover what an earlier page load left of ${cD.recordingId}; forgetting it.`, aD), mD = {
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L593) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L593)

```diff
-               console.warn(`Session replay couldn't forget ${am.recordingId}'s journal.`, Qm)
+               console.warn(`Session replay couldn't forget ${cD.recordingId}'s journal.`, aD)
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L602` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L602) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L602)

```diff
-             return new Nm.f((null !== (xm = mm.endpoints) && void 0 !== xm ? xm : (0, gm.b)()).segmentUploadUrl, {
+             return new JD.f((null !== (ED = DD.endpoints) && void 0 !== ED ? ED : (0, vD.b)()).segmentUploadUrl, {
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L608) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L608)

```diff
-             return (0, ym.b)((null !== (Qm = mm.endpoints) && void 0 !== Qm ? Qm : (0, gm.b)()).manifestUrl, xm)
+             return (0, uD.e)((null !== (aD = DD.endpoints) && void 0 !== aD ? aD : (0, vD.b)()).manifestUrl, ED)
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L617` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L617) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L617)

```diff
-           postTimeline: bm.d,
+           postTimeline: CD.e,
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L619` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L619) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L619)

```diff
-           packDom: mm => Ym.pack(mm).catch((() => (0, nm.c)(mm))),
+           packDom: DD => nD.pack(DD).catch((() => (0, TD.e)(DD))),
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L624) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L624)

```diff
-             return null !== (xm = mm.lateUploadUntilMs) && void 0 !== xm ? xm : mm.expiresAtMs + am.h
+             return null !== (ED = DD.lateUploadUntilMs) && void 0 !== ED ? ED : DD.expiresAtMs + cD.e
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L630-L631` → after: `L630-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L630-L631) · [Before (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L630-L631)

```diff
-       for (const am of cm) "live" !== am.outcome && console.info(`Session replay: ${am.outcome} what an earlier page load left of ${am.recordingId} (${am.videoSegments} video, ${am.telemetrySegments} telemetry, ${am.domSegments} page recording, ${am.timelineEvents} timeline event … [truncated]
-       0 === (await xm.listRecordings()).length && Xm.f.removeItem(Fm.l)
+       for (const cD of sD) "live" !== cD.outcome && console.info(`Session replay: ${cD.outcome} what an earlier page load left of ${cD.recordingId} (${cD.videoSegments} video, ${cD.telemetrySegments} telemetry, ${cD.domSegments} page recording, ${cD.timelineEvents} timeline event … [truncated]
+       0 === (await ED.listRecordings()).length && mD.h.removeItem(SD.n)
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L634) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L634)

```diff
-   43313: (mm, xm, Qm) => {
+   43646: (DD, ED, aD) => {
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L636` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L636) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L636)

```diff
-       d: () => Ym,
+       e: () => nD,
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L640-L641` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L640-L641) · [Before (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L640-L641)

```diff
-     var am = Qm(43233),
-       Xm = Qm(1493);
+     var cD = aD(43553),
+       mD = aD(1546);
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L645` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L645) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L645)

```diff
-       const Om = (0, am.i)(JSON.stringify({
+       const kD = (0, cD.g)(JSON.stringify({
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L654` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L654) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L654)

```diff
-         const xm = (0, am.i)(JSON.stringify(cm)) + 1;
+         const ED = (0, cD.g)(JSON.stringify(sD)) + 1;
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L680` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L680) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L680)

```diff
-       const am = (0, Xm.y)(Om);
+       const cD = (0, mD.F)(kD);
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L688` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L688) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L688)

```diff
-             signal: void 0 === Qm ? am : (0, Xm.o)([am, Qm])
+             signal: void 0 === aD ? cD : (0, mD.r)([cD, aD])
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L694) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L694)

```diff
-         return "refused" === nm || "dropped" === nm ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Ym&&void 0!==Ym?Ym:Om.status}`), nm) : "sent" === nm ? "uploaded" : "retryLater"
+         return "refused" === TD || "dropped" === TD ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==nD&&void 0!==nD?nD:kD.status}`), TD) : "sent" === TD ? "uploaded" : "retryLater"
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L700` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L700) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L700)

```diff
-   43399: () => {}
+   43716: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/spawnDebug.js` (f61kqq.249dffbe → 1snwdh.321deb68)

- **File**: `bundles/bloxd.io/chunks/js/spawnDebug.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a)

#### 1. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/spawnDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/spawnDebug.js#L4)

```diff
-   55910: (mm, xm, Qm) => {
+   56322: (DD, ED, aD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/spawnDebug.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/spawnDebug.js#L8)

```diff
-     var am = Qm(2338);
+     var cD = aD(2381);
```

#### 3. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/spawnDebug.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/spawnDebug.js#L12)

```diff
-       return `${mm[0].toFixed(1)}, ${mm[1].toFixed(1)}, ${mm[2].toFixed(1)}`
+       return `${DD[0].toFixed(1)}, ${DD[1].toFixed(1)}, ${DD[2].toFixed(1)}`
```

#### 4. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/spawnDebug.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/spawnDebug.js#L30)

```diff
-         null !== this.timer && this.spawnMs >= 0 && (0, am.j)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
+         null !== this.timer && this.spawnMs >= 0 && (0, cD.k)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
```

#### 5. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L46-L47` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/spawnDebug.js#L46-L47) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/spawnDebug.js#L46-L47)

```diff
-             (0, am.j)("spawn", `spawn at ${Om(xm)}, ${Math.round(mm-this.joinedMs)} ms after join: chunk ${nm(Qm)}, chunk under ${nm(Xm)}`), Qm && Xm && this.stop()
-           } else mm - this.joinedMs >= Xm && ((0, am.j)("spawn", "no spawn position 60 s after join"), this.stop());
+             (0, cD.k)("spawn", `spawn at ${kD(ED)}, ${Math.round(DD-this.joinedMs)} ms after join: chunk ${TD(aD)}, chunk under ${TD(mD)}`), aD && mD && this.stop()
+           } else DD - this.joinedMs >= mD && ((0, cD.k)("spawn", "no spawn position 60 s after join"), this.stop());
```

#### 6. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/spawnDebug.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/spawnDebug.js#L51)

```diff
-         if (gm && Ym)(0, am.j)("spawn", `chunk and chunk under stored ${Math.round(mm-this.spawnMs)} ms after spawn, at ${Om(xm)}`), this.stop();
+         if (vD && nD)(0, cD.k)("spawn", `chunk and chunk under stored ${Math.round(DD-this.spawnMs)} ms after spawn, at ${kD(ED)}`), this.stop();
```

#### 7. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L53-L54` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/spawnDebug.js#L53-L54) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/spawnDebug.js#L53-L54)

```diff
-           const mm = Qm ? `at ${Om(xm)}: chunk ${nm(gm)}, chunk under ${nm(Ym)}` : "position unknown";
-           (0, am.j)("spawn", `chunks still not both stored 60 s after spawn, ${mm}`), this.stop()
+           const DD = aD ? `at ${kD(ED)}: chunk ${TD(vD)}, chunk under ${TD(nD)}` : "position unknown";
+           (0, cD.k)("spawn", `chunks still not both stored 60 s after spawn, ${DD}`), this.stop()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/stallDebug.js` (f61kqq.249dffbe → 1snwdh.321deb68)

- **File**: `bundles/bloxd.io/chunks/js/stallDebug.js` (67 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a)

#### 1. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L4)

```diff
-   8256: (mm, xm, Qm) => {
+   8272: (DD, ED, aD) => {
```

#### 2. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L6)

```diff
-       B: () => Dm,
+       C: () => WD,
```

#### 3. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L9` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L10) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L9)

```diff
-       J: () => Jm,
+       L: () => kD,
```

#### 4. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L11-L15` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L12) · [Before (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L11-L15)

```diff
-       Q: () => om,
-       S: () => Pm,
-       T: () => Om,
-       U: () => um,
-       W: () => tm,
+       P: () => bD,
```

#### 5. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L18` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L15-L17) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L18)

```diff
-       e: () => Km,
+       d: () => ID,
+       g: () => cD,
+       h: () => FD,
```

#### 6. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L20` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L19-L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L20)

```diff
-       m: () => Vm,
+       l: () => uD,
+       n: () => yD,
```

#### 7. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L23-L25` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L23-L25) · [Before (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L23-L25)

```diff
-       q: () => em,
-       u: () => Xm,
-       y: () => Fm
+       s: () => jD,
+       v: () => TD,
+       z: () => CD
```

#### 8. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L110)

```diff
-       return mm.replace(`\nvec3 ${Xm} = vec3(0);\n`, `\nout vec3 ${Xm};\n`)
+       return DD.replace(`\nvec3 ${mD} = vec3(0);\n`, `\nout vec3 ${mD};\n`)
```

#### 9. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L125)

```diff
-       return null === mm.name ? `#${mm.id}` : `#${mm.id} ${mm.name}`
+       return null === DD.name ? `#${DD.id}` : `#${DD.id} ${DD.name}`
```

#### 10. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L146)

```diff
-   8262: (mm, xm, Qm) => {
+   8277: (DD, ED, aD) => {
```

#### 11. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L148-L150` → after: `L148-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L148-L150) · [Before (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L148-L150)

```diff
-       e: () => Xm,
-       h: () => Om,
-       i: () => nm,
+       b: () => mD,
+       f: () => kD,
+       g: () => TD,
```

#### 12. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L153)

```diff
-     var am = Qm(8265);
+     var cD = aD(8279);
```

#### 13. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L163) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L163)

```diff
-         mm[xm] = Om, (0, am.m)(Om, Xm)
+         DD[ED] = kD, (0, cD.l)(kD, mD)
```

#### 14. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L167)

```diff
-   55905: (mm, xm, Qm) => {
+   56317: (DD, ED, aD) => {
```

#### 15. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L171-L175` → after: `L171-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L171-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L171-L175) · [Before (L171-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L171-L175)

```diff
-     var am = Qm(8532),
-       Xm = Qm(2338),
-       Om = Qm(7614),
-       nm = Qm(8256),
-       gm = Qm(8262);
+     var cD = aD(8578),
+       mD = aD(2381),
+       kD = aD(7659),
+       TD = aD(8272),
+       vD = aD(8277);
```

#### 16. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L232-L234` → after: `L232-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L232-L234) · [Before (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L232-L234)

```diff
-         case Fm:
-         case bm:
-         case Vm:
+         case SD:
+         case CD:
+         case FD:
```

#### 17. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L236-L239` → after: `L236-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L236-L239) · [Before (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L236-L239)

```diff
-         case Dm:
-         case um:
-         case Pm:
-         case tm:
+         case jD:
+         case VD:
+         case eD:
+         case bD:
```

#### 18. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L241)

```diff
-         case Jm:
+         case WD:
```

#### 19. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L246-L248` → after: `L246-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L246-L248) · [Before (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L246-L248)

```diff
-           case Am:
-           case Zm:
-           case km:
+           case wD:
+           case MD:
+           case AD:
```

#### 20. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L250-L251` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L250-L251) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L250-L251)

```diff
-           case om:
-           case Sm:
+           case PD:
+           case ND:
```

#### 21. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L253-L254` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L253-L254) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L253-L254)

```diff
-           case Tm:
-           case rm:
+           case GD:
+           case tD:
```

#### 22. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L264)

```diff
-       return null !== (xm = dm.get(mm)) && void 0 !== xm ? xm : 4
+       return null !== (ED = KD.get(DD)) && void 0 !== ED ? ED : 4
```

#### 23. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L281)

```diff
-         Om = Qm > 0 ? Qm : Xm - xm;
+         kD = aD > 0 ? aD : mD - ED;
```

#### 24. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L286) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L286)

```diff
-       return "number" === typeof mm ? mm : 0
+       return "number" === typeof DD ? DD : 0
```

#### 25. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L294) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L294)

```diff
-           const cm = null !== (xm = null === (Qm = mm.constructor) || void 0 === Qm ? void 0 : Qm.name) && void 0 !== xm ? xm : "image",
+           const sD = null !== (ED = null === (aD = DD.constructor) || void 0 === aD ? void 0 : aD.name) && void 0 !== ED ? ED : "image",
```

#### 26. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L296-L297` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L296-L297) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L296-L297)

```diff
-             ym = null !== (am = null !== (Xm = null !== (Om = Km.naturalWidth) && void 0 !== Om ? Om : Km.videoWidth) && void 0 !== Xm ? Xm : Km.displayWidth) && void 0 !== am ? am : Km.width,
-             em = null !== (nm = null !== (gm = null !== (Ym = Km.naturalHeight) && void 0 !== Ym ? Ym : Km.videoHeight) && void 0 !== gm ? gm : Km.displayHeight) && void 0 !== nm ? nm : Km.height;
+             uD = null !== (cD = null !== (mD = null !== (kD = ID.naturalWidth) && void 0 !== kD ? kD : ID.videoWidth) && void 0 !== mD ? mD : ID.displayWidth) && void 0 !== cD ? cD : ID.width,
+             yD = null !== (TD = null !== (vD = null !== (nD = ID.naturalHeight) && void 0 !== nD ? nD : ID.videoHeight) && void 0 !== vD ? vD : ID.displayHeight) && void 0 !== TD ? TD : ID.height;
```

#### 27. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L304-L305` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L304-L305) · [Before (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L304-L305)

```diff
-         cm = "number" === typeof am ? am : null !== (Om = null === Ym || void 0 === Ym ? void 0 : Ym.width) && void 0 !== Om ? Om : 0,
-         Km = "number" === typeof Xm ? Xm : null !== (nm = null === Ym || void 0 === Ym ? void 0 : Ym.height) && void 0 !== nm ? nm : 0;
+         sD = "number" === typeof cD ? cD : null !== (kD = null === nD || void 0 === nD ? void 0 : nD.width) && void 0 !== kD ? kD : 0,
+         ID = "number" === typeof mD ? mD : null !== (TD = null === nD || void 0 === nD ? void 0 : nD.height) && void 0 !== TD ? TD : 0;
```

#### 28. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L311)

```diff
-         kind: null !== (gm = null === Ym || void 0 === Ym ? void 0 : Ym.kind) && void 0 !== gm ? gm : "image"
+         kind: null !== (vD = null === nD || void 0 === nD ? void 0 : nD.kind) && void 0 !== vD ? vD : "image"
```

#### 29. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L342` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L342) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L342)

```diff
-         bytes: "number" === typeof mm ? mm : hm(mm),
+         bytes: "number" === typeof DD ? DD : qD(DD),
```

#### 30. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L447) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L447)

```diff
-           Hm(mm, xm, ((mm, xm, am) => (this.counted(mm) && Qm(mm, xm), (0, gm.i)(am, mm, xm))))
+           OD(DD, ED, ((DD, ED, cD) => (this.counted(DD) && aD(DD, ED), (0, vD.g)(cD, DD, ED))))
```

#### 31. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L449) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L449)

```diff
-         Hm(mm, "fenceSync", ((mm, xm, Qm) => (this.main = mm, (0, gm.i)(Qm, mm, xm))));
+         OD(DD, "fenceSync", ((DD, ED, aD) => (this.main = DD, (0, vD.g)(aD, DD, ED))));
```

#### 32. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L452) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L452)

```diff
-           const Xm = (0, gm.i)(Qm, mm, xm),
+           const mD = (0, vD.g)(aD, DD, ED),
```

#### 33. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L458) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L458)

```diff
-           this.unit = Qm - nm.i.TEXTURE0
+           this.unit = aD - TD.g.TEXTURE0
```

#### 34. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L466` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L466) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L466)

```diff
-           xm[0] === nm.i.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = am : this.elements.set(this.vao, am) : this.buffers.set(xm[0], am)
+           ED[0] === TD.g.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = cD : this.elements.set(this.vao, cD) : this.buffers.set(ED[0], cD)
```

#### 35. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L470` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L470) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L470)

```diff
-           this.frame.binds++, this.vao = null !== Qm && void 0 !== Qm ? Qm : null
+           this.frame.binds++, this.vao = null !== aD && void 0 !== aD ? aD : null
```

#### 36. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L475` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L475) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L475)

```diff
-           this.frame.binds++, this.program = null !== Qm && void 0 !== Qm ? Qm : null
+           this.frame.binds++, this.program = null !== aD && void 0 !== aD ? aD : null
```

#### 37. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L478-L479` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L478-L479) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L478-L479)

```diff
-           if (this.frame.binds++, Qm !== nm.i.FRAMEBUFFER && Qm !== nm.i.DRAW_FRAMEBUFFER) return;
-           const Xm = null !== am && void 0 !== am ? am : null;
+           if (this.frame.binds++, aD !== TD.g.FRAMEBUFFER && aD !== TD.g.DRAW_FRAMEBUFFER) return;
+           const mD = null !== cD && void 0 !== cD ? cD : null;
```

#### 38. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L497) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L497)

```diff
-           const am = (0, gm.i)(Qm, mm, xm);
+           const cD = (0, vD.g)(aD, DD, ED);
```

#### 39. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L509) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L509)

```diff
-         null !== Xm && void 0 !== Xm && Xm.link && null === Xm.link[Cm] && (Xm.link[Cm] = am), this.pipes.push([am, null !== (mm = null === Xm || void 0 === Xm ? void 0 : Xm.name) && void 0 !== mm ? mm : "?", null !== (xm = null === Xm || void 0 === Xm ? void 0 : Xm.id) && void 0 … [truncated]
+         null !== mD && void 0 !== mD && mD.link && null === mD.link[gD] && (mD.link[gD] = cD), this.pipes.push([cD, null !== (DD = null === mD || void 0 === mD ? void 0 : mD.name) && void 0 !== DD ? DD : "?", null !== (ED = null === mD || void 0 === mD ? void 0 : mD.id) && void 0 … [truncated]
```

#### 40. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L521` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L521) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L521)

```diff
-               return (0, gm.i)(Om, xm, Xm)
+               return (0, vD.g)(kD, ED, mD)
```

#### 41. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L544` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L544) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L544)

```diff
-             if (!this.counted(mm)) return (0, gm.i)(Xm, mm, am);
+             if (!this.counted(DD)) return (0, vD.g)(mD, DD, cD);
```

#### 42. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L546` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L546) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L546)

```diff
-               nm = (0, gm.i)(Xm, mm, am);
+               TD = (0, vD.g)(mD, DD, cD);
```

#### 43. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L556` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L556) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L556)

```diff
-             this.ups.push([lm(am), Om, Qm.kind ? `${mm}:${Qm.kind}` : mm, Qm.w, Qm.h, Qm.bytes, lm(Xm)])
+             this.ups.push([iD(cD), kD, aD.kind ? `${DD}:${aD.kind}` : DD, aD.w, aD.h, aD.bytes, iD(mD)])
```

#### 44. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L564) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L564)

```diff
-         if (mm.startsWith("buffer")) Qm = xm !== nm.i.ELEMENT_ARRAY_BUFFER ? this.buffers.get(xm) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
+         if (DD.startsWith("buffer")) aD = ED !== TD.g.ELEMENT_ARRAY_BUFFER ? this.buffers.get(ED) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
```

#### 45. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L566)

```diff
-           const mm = xm > nm.i.TEXTURE_CUBE_MAP && xm <= nm.i.TEXTURE_CUBE_MAP + 7 ? nm.i.TEXTURE_CUBE_MAP : xm;
+           const DD = ED > TD.g.TEXTURE_CUBE_MAP && ED <= TD.g.TEXTURE_CUBE_MAP + 7 ? TD.g.TEXTURE_CUBE_MAP : ED;
```

#### 46. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L578) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L578)

```diff
-           const Om = null !== (Qm = this.attached.get(am)) && void 0 !== Qm ? Qm : [];
+           const kD = null !== (aD = this.attached.get(cD)) && void 0 !== aD ? aD : [];
```

#### 47. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L583` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L583) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L583)

```diff
-           const Xm = null !== (Qm = this.programs.get(am)) && void 0 !== Qm ? Qm : {
+           const mD = null !== (aD = this.programs.get(cD)) && void 0 !== aD ? aD : {
```

#### 48. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L591-L592` → after: `L591-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L591-L592) · [Before (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L591-L592)

```diff
-           const Xm = xm[1] === nm.i.LINK_STATUS && this.counted(mm) ? this.programs.get(xm[0]) : void 0;
-           if (null !== (null === Xm || void 0 === Xm || null === (am = Xm.link) || void 0 === am ? void 0 : am[qm])) return (0, gm.i)(Qm, mm, xm);
+           const mD = ED[1] === TD.g.LINK_STATUS && this.counted(DD) ? this.programs.get(ED[0]) : void 0;
+           if (null !== (null === mD || void 0 === mD || null === (cD = mD.link) || void 0 === cD ? void 0 : cD[YD])) return (0, vD.g)(aD, DD, ED);
```

#### 49. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L594) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L594)

```diff
-             Ym = (0, gm.i)(Qm, mm, xm),
+             nD = (0, vD.g)(aD, DD, ED),
```

#### 50. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L601) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L601)

```diff
-         for (const Xm of null !== (xm = this.attached.get(mm)) && void 0 !== xm ? xm : []) {
+         for (const mD of null !== (ED = this.attached.get(DD)) && void 0 !== ED ? ED : []) {
```

#### 51. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L603) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L603)

```diff
-           const mm = null === (Qm = nm.B.exec(null !== (am = this.sources.get(Xm)) && void 0 !== am ? am : "")) || void 0 === Qm ? void 0 : Qm[1];
+           const DD = null === (aD = TD.s.exec(null !== (cD = this.sources.get(mD)) && void 0 !== cD ? cD : "")) || void 0 === aD ? void 0 : aD[1];
```

#### 52. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L661` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L661) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L661)

```diff
-         this.clock = mm, this.qP = xm, this.rows = new Bm(ax, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.Py = () => {
+         this.clock = DD, this.wW = ED, this.rows = new LD(aE, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.My = () => {
```

#### 53. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L665` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L665) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L665)

```diff
-           this.lastRan = mm, this.qP(mm, xm), mm >= this.stopAtMs ? this.timer = null : this.schedule()
+           this.lastRan = DD, this.wW(DD, ED), DD >= this.stopAtMs ? this.timer = null : this.schedule()
```

#### 54. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L678) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L678)

```diff
-         this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.Py, 4)
+         this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.My, 4)
```

#### 55. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L684) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L684)

```diff
-         this.run = this.rows.push(am) && Qm ? am : null
+         this.run = this.rows.push(cD) && aD ? cD : null
```

#### 56. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L687) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L687)

```diff
-     var Ox = Qm(1680);
+     var mE = aD(1734);
```

#### 57. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L705) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L705)

```diff
-       const xm = String(null !== mm && void 0 !== mm ? mm : ""),
+       const ED = String(null !== DD && void 0 !== DD ? DD : ""),
```

#### 58. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L707) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L707)

```diff
-       return (Qm < 0 ? xm : xm.slice(0, Qm)).slice(0, 300)
+       return (aD < 0 ? ED : ED.slice(0, aD)).slice(0, 300)
```

#### 59. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L711` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L711) · [Before (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L711)

```diff
-       const xm = String(null !== mm && void 0 !== mm ? mm : "");
+       const ED = String(null !== DD && void 0 !== DD ? DD : "");
```

#### 60. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L721` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L721) · [Before (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L721)

```diff
-       return mm.supported = null !== (0, Ox.d)("long-animation-frame", (xm => {
+       return DD.supported = null !== (0, mE.e)("long-animation-frame", (ED => {
```

#### 61. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L726` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L726) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L726)

```diff
-             return [String(null !== (xm = mm.name) && void 0 !== xm ? xm : "").slice(0, 80), Kx(mm.invoker), String(null !== (Qm = mm.invokerType) && void 0 !== Qm ? Qm : ""), cx(mm.sourceURL), String(null !== (am = mm.sourceFunctionName) && void 0 !== am ? am : "").slice(0, 120) … [truncated]
+             return [String(null !== (ED = DD.name) && void 0 !== ED ? ED : "").slice(0, 80), IE(DD.invoker), String(null !== (aD = DD.invokerType) && void 0 !== aD ? aD : ""), sE(DD.sourceURL), String(null !== (cD = DD.sourceFunctionName) && void 0 !== cD ? cD : "").slice(0, 120) … [truncated]
```

#### 62. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L740` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L740) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L740)

```diff
-         this.gl = mm, this.clock = Qm, this.options = Xm, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.Py =  … [truncated]
+         this.gl = DD, this.clock = aD, this.options = mD, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.My =  … [truncated]
```

#### 63. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L751` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L751) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L751)

```diff
-         }, this.fences = new xx(xm), this.heartbeat = new Xx(Qm, this.Py), mm.onTargetSwitch = this.targetSwitch, mm.onBigUpload = this.bigUpload;
+         }, this.fences = new DE(ED), this.heartbeat = new cE(aD, this.My), DD.onTargetSwitch = this.targetSwitch, DD.onBigUpload = this.bigUpload;
```

#### 64. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L796` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e348da9982bd3613c982e47e0a83b98615757aa8...build/bloxd.io/1snwdh.321deb68#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1snwdh.321deb68/bundles/bloxd.io/chunks/js/stallDebug.js#L796) · [Before (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e348da9982bd3613c982e47e0a83b98615757aa8/bundles/bloxd.io/chunks/js/stallDebug.js#L796)

```diff
-         const nm = mm.headerWord(am.gb.FrameIndex);
+         const TD = DD.headerWord(cD.lb.FrameIndex);
```
