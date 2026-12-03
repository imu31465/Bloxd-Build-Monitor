(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var UU = __webpack_require__.u,
        uU = __webpack_require__.e,
        FU = {},
        tU = {};
      __webpack_require__.u = function(uU) {
        return UU(uU) + (FU.hasOwnProperty(uU) ? "?" + FU[uU] : "")
      }, __webpack_require__.e = function(aU) {
        return uU(aU).catch((function(uU) {
          var gU = tU.hasOwnProperty(aU) ? tU[aU] : 4;
          if (gU < 1) {
            var pU = UU(aU);
            if (uU.message = "Loading chunk " + aU + " failed after 4 retries.\n(" + pU + ")", uU.request = pU, FU[aU] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete tU[aU]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === uU.code) {
              var nU = __webpack_require__.miniCssF(aU);
              uU.message = uU.message.replace("Loading chunk", "Loading CSS chunk").replace(pU, nU), uU.request = nU, "function" === typeof reportError ? reportError(uU) : console.error(uU);
              var NU = [];
              return __webpack_require__.f.j(aU, NU), Promise.all(NU)
            }
            throw uU
          }
          return new Promise((function(UU) {
            var uU = 4 - gU + 1;
            setTimeout((function() {
              var uU = "cache-bust=" + Date.now();
              FU[aU] = uU, tU[aU] = gU - 1, UU(__webpack_require__.e(aU))
            }), function(UU) {
              return 500 * Math.pow(2, UU)
            }(uU))
          }))
        }))
      }
    }
  })();

  function UU(UU) {
    return UU instanceof Error ? UU.message : String(UU)
  }
  const uU = ArrayBuffer,
    FU = Uint8Array,
    tU = Uint16Array,
    aU = Int16Array,
    gU = Int32Array,
    pU = (UU, uU, tU) => {
      if (FU.prototype.slice) return FU.prototype.slice.call(UU, uU, tU);
      (null == uU || uU < 0) && (uU = 0), (null == tU || tU > UU.length) && (tU = UU.length);
      const aU = new FU(tU - uU);
      return aU.set(UU.subarray(uU, tU)), aU
    },
    nU = (UU, uU, tU, aU) => {
      if (FU.prototype.fill) return FU.prototype.fill.call(UU, uU, tU, aU);
      for ((null == tU || tU < 0) && (tU = 0), (null == aU || aU > UU.length) && (aU = UU.length); tU < aU; ++tU) UU[tU] = uU;
      return UU
    },
    NU = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    dU = (UU, uU, FU) => {
      const tU = new Error(uU || NU[UU]);
      if (tU.code = UU, Error.captureStackTrace && Error.captureStackTrace(tU, dU), !FU) throw tU;
      return tU
    },
    AU = (UU, uU, FU) => {
      let tU = 0,
        aU = 0;
      for (; tU < FU; ++tU) aU |= UU[uU++] << (tU << 3);
      return aU
    },
    oU = (UU, uU) => {
      const tU = UU[0] | UU[1] << 8 | UU[2] << 16;
      if (3126568 == tU && 253 == UU[3]) {
        const tU = UU[4],
          aU = tU >> 5 & 1,
          pU = tU >> 2 & 1,
          nU = 3 & tU,
          NU = tU >> 6;
        8 & tU && dU(0);
        let oU = 6 - aU;
        const WU = 3 == nU ? 4 : nU,
          KU = AU(UU, oU, WU);
        oU += WU;
        const xU = NU ? 1 << NU : aU,
          LU = AU(UU, oU, xU) + (1 == NU && 256);
        let eU = LU;
        if (!aU) {
          const uU = 1 << 10 + (UU[5] >> 3);
          eU = uU + (uU >> 3) * (7 & UU[5])
        }
        eU > 2145386496 && dU(1);
        const bU = new FU((1 == uU ? LU || eU : uU ? 0 : eU) + 12);
        return bU[0] = 1, bU[4] = 4, bU[8] = 8, {
          b: oU + xU,
          y: 0,
          l: 0,
          d: KU,
          w: uU && 1 != uU ? uU : bU.subarray(12),
          e: eU,
          o: new gU(bU.buffer, 0, 3),
          u: LU,
          c: pU,
          m: Math.min(131072, eU)
        }
      }
      if (25481893 == (tU >> 4 | UU[3] << 20)) return 8 + (((aU = UU)[pU = 4] | aU[pU + 1] << 8 | aU[pU + 2] << 16 | aU[pU + 3] << 24) >>> 0);
      var aU, pU;
      dU(0)
    },
    WU = UU => {
      let uU = 0;
      for (; 1 << uU <= UU; ++uU);
      return uU - 1
    },
    KU = (UU, gU, pU) => {
      let nU = 4 + (gU << 3);
      const NU = 5 + (15 & UU[gU]);
      NU > pU && dU(3);
      const AU = 1 << NU;
      let oU = AU,
        KU = -1,
        xU = -1,
        LU = -1,
        eU = AU;
      const bU = new uU(512 + (AU << 2)),
        qU = new aU(bU, 0, 256),
        CU = new tU(bU, 0, 256),
        vU = new tU(bU, 512, AU),
        iU = 512 + (AU << 1),
        sU = new FU(bU, iU, AU),
        GU = new FU(bU, iU + AU);
      for (; KU < 255 && oU > 0;) {
        const uU = WU(oU + 1),
          FU = nU >> 3,
          tU = (1 << uU + 1) - 1;
        let aU = (UU[FU] | UU[FU + 1] << 8 | UU[FU + 2] << 16) >> (7 & nU) & tU;
        const gU = (1 << uU) - 1,
          pU = tU - oU - 1,
          NU = aU & gU;
        if (NU < pU ? (nU += uU, aU = NU) : (nU += uU + 1, aU > gU && (aU -= pU)), qU[++KU] = --aU, -1 == aU ? (oU += aU, sU[--eU] = KU) : oU -= aU, !aU)
          do {
            const uU = nU >> 3;
            xU = (UU[uU] | UU[uU + 1] << 8) >> (7 & nU) & 3, nU += 2, KU += xU
          } while (3 == xU)
      }(KU > 255 || oU) && dU(0);
      let PU = 0;
      const hU = (AU >> 1) + (AU >> 3) + 3,
        EU = AU - 1;
      for (let uU = 0; uU <= KU; ++uU) {
        const UU = qU[uU];
        if (UU < 1) CU[uU] = -UU;
        else
          for (LU = 0; LU < UU; ++LU) {
            sU[PU] = uU;
            do {
              PU = PU + hU & EU
            } while (PU >= eU)
          }
      }
      for (PU && dU(0), LU = 0; LU < AU; ++LU) {
        const UU = CU[sU[LU]]++,
          uU = GU[LU] = NU - WU(UU);
        vU[LU] = (UU << uU) - AU
      }
      return [nU + 7 >> 3, {
        b: NU,
        s: sU,
        n: GU,
        t: vU
      }]
    },
    xU = KU(new FU([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    LU = KU(new FU([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    eU = KU(new FU([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    bU = (UU, uU) => {
      const FU = UU.length,
        tU = new gU(FU);
      for (let aU = 0; aU < FU; ++aU) tU[aU] = uU, uU += 1 << UU[aU];
      return tU
    },
    qU = new FU(new gU([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    CU = bU(qU, 0),
    vU = new FU(new gU([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    iU = bU(vU, 3),
    sU = (UU, uU, FU) => {
      const tU = UU.length,
        aU = uU.length,
        gU = UU[tU - 1],
        pU = (1 << FU.b) - 1,
        nU = -FU.b;
      gU || dU(0);
      let NU = 0,
        AU = FU.b,
        oU = (tU << 3) - 8 + WU(gU) - AU,
        KU = -1;
      for (; oU > nU && KU < aU;) {
        const tU = oU >> 3;
        NU = (NU << AU | (UU[tU] | UU[tU + 1] << 8 | UU[tU + 2] << 16) >> (7 & oU)) & pU, uU[++KU] = FU.s[NU], oU -= AU = FU.n[NU]
      }
      oU == nU && KU + 1 == aU || dU(0)
    },
    GU = (UU, uU, FU) => {
      let tU = 6;
      const aU = uU.length + 3 >> 2,
        gU = aU << 1,
        pU = aU + gU;
      sU(UU.subarray(tU, tU += UU[0] | UU[1] << 8), uU.subarray(0, aU), FU), sU(UU.subarray(tU, tU += UU[2] | UU[3] << 8), uU.subarray(aU, gU), FU), sU(UU.subarray(tU, tU += UU[4] | UU[5] << 8), uU.subarray(gU, pU), FU), sU(UU.subarray(tU), uU.subarray(pU), FU)
    },
    PU = (UU, uU, aU) => {
      let gU = uU.b;
      const NU = UU[gU],
        AU = NU >> 1 & 3;
      uU.l = 1 & NU;
      const oU = NU >> 3 | UU[gU + 1] << 5 | UU[gU + 2] << 13,
        bU = (gU += 3) + oU;
      if (1 == AU) {
        if (gU >= UU.length) return;
        return uU.b = gU + 1, aU ? (nU(aU, UU[gU], uU.y, uU.y += oU), aU) : nU(new FU(oU), UU[gU])
      }
      if (!(bU > UU.length)) {
        if (0 == AU) return uU.b = bU, aU ? (aU.set(UU.subarray(gU, bU), uU.y), uU.y += oU, aU) : pU(UU, gU, bU);
        if (2 == AU) {
          const NU = UU[gU],
            AU = 3 & NU,
            oU = NU >> 2 & 3;
          let PU = NU >> 4,
            hU = 0,
            EU = 0;
          AU < 2 ? 1 & oU ? PU |= UU[++gU] << 4 | (2 & oU && UU[++gU] << 12) : PU = NU >> 3 : (EU = oU, oU < 2 ? (PU |= (63 & UU[++gU]) << 4, hU = UU[gU] >> 6 | UU[++gU] << 2) : 2 == oU ? (PU |= UU[++gU] << 4 | (3 & UU[++gU]) << 12, hU = UU[gU] >> 2 | UU[++gU] << 6) : (PU |= UU[++gU] << 4 | (63 & UU[++gU]) << 12, hU = UU[gU] >> 6 | UU[++gU] << 2 | UU[++gU] << 10)), ++gU;
          let yU = aU ? aU.subarray(uU.y, uU.y + uU.m) : new FU(uU.m),
            cU = yU.length - PU;
          if (cU < 0 && dU(0), 0 == AU) yU.set(UU.subarray(gU, gU += PU), cU);
          else if (1 == AU) nU(yU, UU[gU++], cU);
          else {
            let aU = uU.h;
            if (2 == AU) {
              const pU = ((UU, uU) => {
                let aU = 0,
                  gU = -1;
                const pU = new FU(292),
                  NU = UU[uU],
                  AU = pU.subarray(0, 256),
                  oU = pU.subarray(256, 268),
                  xU = new tU(pU.buffer, 268);
                if (NU < 128) {
                  const [FU, tU] = KU(UU, uU + 1, 6), aU = FU << 3, pU = UU[uU += NU];
                  pU || dU(0);
                  let nU = 0,
                    oU = 0,
                    xU = tU.b,
                    LU = xU,
                    eU = (++uU << 3) - 8 + WU(pU);
                  for (; gU > 254 && dU(0), eU -= xU, !(eU < aU);) {
                    let uU = eU >> 3;
                    if (nU += (UU[uU] | UU[uU + 1] << 8) >> (7 & eU) & (1 << xU) - 1, AU[++gU] = tU.s[nU], eU -= LU, eU < aU) break;
                    uU = eU >> 3, oU += (UU[uU] | UU[uU + 1] << 8) >> (7 & eU) & (1 << LU) - 1, AU[++gU] = tU.s[oU], xU = tU.n[nU], nU = tU.t[nU], LU = tU.n[oU], oU = tU.t[oU]
                  }++gU > 255 && dU(0)
                } else {
                  for (gU = NU - 127; aU < gU; aU += 2) {
                    const FU = UU[++uU];
                    AU[aU] = FU >> 4, AU[aU + 1] = 15 & FU
                  }++uU
                }
                let LU = 0;
                for (aU = 0; aU < gU; ++aU) {
                  const UU = AU[aU];
                  UU > 11 && dU(0), LU += UU && 1 << UU - 1
                }
                const eU = WU(LU) + 1,
                  bU = 1 << eU,
                  qU = bU - LU;
                for (qU & qU - 1 && dU(0), AU[gU++] = WU(qU) + 1, aU = 0; aU < gU; ++aU) {
                  const UU = AU[aU];
                  ++oU[AU[aU] = UU && eU + 1 - UU]
                }
                const CU = new FU(bU << 1),
                  vU = CU.subarray(0, bU),
                  iU = CU.subarray(bU);
                for (xU[eU] = 0, aU = eU; aU > 0; --aU) {
                  const UU = xU[aU];
                  nU(iU, aU, UU, xU[aU - 1] = UU + oU[aU] * (1 << eU - aU))
                }
                for (xU[0] != bU && dU(0), aU = 0; aU < gU; ++aU) {
                  const UU = AU[aU];
                  if (UU) {
                    const uU = xU[UU];
                    nU(vU, aU, uU, xU[UU] = uU + (1 << eU - UU))
                  }
                }
                return [uU, {
                  n: iU,
                  b: eU,
                  s: vU
                }]
              })(UU, gU);
              hU += gU - (gU = pU[0]), uU.h = aU = pU[1]
            } else aU || dU(0);
            (EU ? GU : sU)(UU.subarray(gU, gU += hU), yU.subarray(cU), aU)
          }
          let zU = UU[gU++];
          if (zU) {
            255 == zU ? zU = 32512 + (UU[gU++] | UU[gU++] << 8) : zU > 127 && (zU = zU - 128 << 8 | UU[gU++]);
            const nU = UU[gU++];
            3 & nU && dU(0);
            const NU = [LU, eU, xU];
            for (let aU = 2; aU > -1; --aU) {
              const pU = nU >> 2 + (aU << 1) & 3;
              if (1 == pU) {
                const uU = new FU([0, 0, UU[gU++]]);
                NU[aU] = {
                  s: uU.subarray(2, 3),
                  n: uU.subarray(0, 1),
                  t: new tU(uU.buffer, 0, 1),
                  b: 0
                }
              } else 2 == pU ? [gU, NU[aU]] = KU(UU, gU, 9 - (1 & aU)) : 3 == pU && (uU.t || dU(0), NU[aU] = uU.t[aU])
            }
            const [AU, oU, sU] = uU.t = NU, GU = UU[bU - 1];
            GU || dU(0);
            let PU = (bU << 3) - 8 + WU(GU) - sU.b,
              hU = PU >> 3,
              EU = 0,
              JU = (UU[hU] | UU[hU + 1] << 8) >> (7 & PU) & (1 << sU.b) - 1;
            hU = (PU -= oU.b) >> 3;
            let SU = (UU[hU] | UU[hU + 1] << 8) >> (7 & PU) & (1 << oU.b) - 1;
            hU = (PU -= AU.b) >> 3;
            let ZU = (UU[hU] | UU[hU + 1] << 8) >> (7 & PU) & (1 << AU.b) - 1;
            for (++zU; --zU;) {
              const FU = sU.s[JU],
                tU = sU.n[JU],
                aU = AU.s[ZU],
                gU = AU.n[ZU],
                pU = oU.s[SU],
                nU = oU.n[SU];
              hU = (PU -= pU) >> 3;
              const NU = 1 << pU;
              let WU = NU + ((UU[hU] | UU[hU + 1] << 8 | UU[hU + 2] << 16 | UU[hU + 3] << 24) >>> (7 & PU) & NU - 1);
              hU = (PU -= vU[aU]) >> 3;
              let KU = iU[aU] + ((UU[hU] | UU[hU + 1] << 8 | UU[hU + 2] << 16) >> (7 & PU) & (1 << vU[aU]) - 1);
              hU = (PU -= qU[FU]) >> 3;
              const xU = CU[FU] + ((UU[hU] | UU[hU + 1] << 8 | UU[hU + 2] << 16) >> (7 & PU) & (1 << qU[FU]) - 1);
              if ((PU < 0 || cU + xU > yU.length || EU + xU + KU > yU.length) && dU(0), hU = (PU -= tU) >> 3, JU = sU.t[JU] + ((UU[hU] | UU[hU + 1] << 8) >> (7 & PU) & (1 << tU) - 1), hU = (PU -= gU) >> 3, ZU = AU.t[ZU] + ((UU[hU] | UU[hU + 1] << 8) >> (7 & PU) & (1 << gU) - 1), hU = (PU -= nU) >> 3, SU = oU.t[SU] + ((UU[hU] | UU[hU + 1] << 8) >> (7 & PU) & (1 << nU) - 1), WU > 3) uU.o[2] = uU.o[1], uU.o[1] = uU.o[0], uU.o[0] = WU -= 3;
              else {
                const UU = WU - (0 != xU);
                UU ? (WU = 3 == UU ? uU.o[0] - 1 : uU.o[UU], UU > 1 && (uU.o[2] = uU.o[1]), uU.o[1] = uU.o[0], uU.o[0] = WU) : WU = uU.o[0]
              }
              for (let UU = 0; UU < xU; ++UU) yU[EU + UU] = yU[cU + UU];
              EU += xU, cU += xU;
              let LU = EU - WU;
              if (LU < 0) {
                let UU = -LU;
                const FU = uU.e + LU;
                FU < 0 && dU(4), UU > KU && (UU = KU);
                for (let tU = 0; tU < UU; ++tU) yU[EU + tU] = uU.w[FU + tU];
                EU += UU, KU -= UU, LU = 0
              }
              for (let UU = 0; UU < KU; ++UU) yU[EU + UU] = yU[LU + UU];
              EU += KU
            }
            if (EU != cU)
              for (; cU < yU.length;) yU[EU++] = yU[cU++];
            else EU = yU.length;
            aU ? uU.y += EU : yU = pU(yU, 0, EU)
          } else if (aU) {
            if (uU.y += PU, cU)
              for (let UU = 0; UU < PU; ++UU) yU[UU] = yU[cU + UU]
          } else cU && (yU = pU(yU, cU));
          return uU.b = bU, yU
        }
        dU(2)
      }
    };
  class hU {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    ld = 0;
    needed = 18;
    size;
    constructor(UU) {
      this.size = UU
    }
    push(UU) {
      if (this.done) return;
      if (this.parts.push(UU), this.ld += UU.length, this.ld < this.needed) return;
      const uU = ((UU, uU) => {
        if (1 == UU.length) return UU[0];
        const tU = new FU(uU);
        for (let FU = 0, aU = 0; FU < UU.length; ++FU) {
          const uU = UU[FU];
          tU.set(uU, aU), aU += uU.length
        }
        return tU
      })(this.parts, this.ld);
      let tU = this.st;
      if (!tU) {
        const UU = oU(uU, new FU(0));
        "number" != typeof UU && UU.u === this.size || dU(0, `not a zstd frame of ${this.size} bytes`), tU = this.st = oU(uU, 1), tU.e = 0, this.output = tU.w
      }
      for (;;) {
        const UU = uU.length - tU.b;
        if (UU < 3) {
          this.needed = 3;
          break
        }
        const FU = uU[tU.b],
          aU = FU >> 1 & 3;
        3 == aU && dU(2);
        const gU = FU >> 3 | uU[tU.b + 1] << 5 | uU[tU.b + 2] << 13;
        gU > tU.m && dU(0), 0 == aU && tU.y + gU > tU.u && dU(0);
        const pU = 1 == aU ? 4 : 3 + gU;
        if (UU < pU) {
          this.needed = pU;
          break
        }
        if (PU(uU, tU, tU.w) || dU(5), tU.e = tU.y, (tU.y > tU.u || tU.l && tU.y != tU.u) && dU(0), tU.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = tU.y;
      const aU = uU.subarray(tU.b);
      this.parts = aU.length ? [aU] : [], this.ld = aU.length, tU.b = 0
    }
  }
  class EU {
    post;
    href = "";
    qo = null;
    given = 0;
    stopped = !1;
    constructor(UU) {
      this.post = UU
    }
    take(uU) {
      if (!this.stopped) try {
        this.answer(uU)
      } catch (FU) {
        this.stop(FU instanceof RangeError ? `out of memory decoding ${this.href}: ${UU(FU)}` : `${this.href} did not decode: ${UU(FU)}`)
      }
    }
    answer(UU) {
      if (null === this.qo) {
        const [uU, FU] = UU;
        return this.href = uU, void(this.qo = new hU(FU))
      }
      if (null === UU) return void this.stop(`${this.href} ended before its module did`);
      const uU = this.qo;
      uU.push(UU);
      const {
        output: FU,
        decoded: tU
      } = uU;
      if (null !== FU && tU > this.given) {
        const UU = FU.slice(this.given, tU).buffer;
        this.given = tU, this.post(UU, [UU])
      }
      uU.done && this.stop(!0)
    }
    stop(UU) {
      this.stopped = !0, this.post(UU)
    }
  }
  const yU = globalThis.WorkerGlobalScope;
  if (void 0 !== yU && globalThis instanceof yU) {
    const UU = globalThis,
      uU = new EU((function(uU) {
        let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        UU.postMessage(uU, FU)
      }));
    UU.addEventListener("message", (UU => {
      let {
        data: FU
      } = UU;
      uU.take(FU)
    }))
  }
})();