(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var UU = __webpack_require__.u,
        jU = __webpack_require__.e,
        eU = {},
        nU = {};
      __webpack_require__.u = function(jU) {
        return UU(jU) + (eU.hasOwnProperty(jU) ? "?" + eU[jU] : "")
      }, __webpack_require__.e = function(FU) {
        return jU(FU).catch((function(jU) {
          var OU = nU.hasOwnProperty(FU) ? nU[FU] : 4;
          if (OU < 1) {
            var pU = UU(FU);
            if (jU.message = "Loading chunk " + FU + " failed after 4 retries.\n(" + pU + ")", jU.request = pU, eU[FU] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete nU[FU]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === jU.code) {
              var KU = __webpack_require__.miniCssF(FU);
              jU.message = jU.message.replace("Loading chunk", "Loading CSS chunk").replace(pU, KU), jU.request = KU, "function" === typeof reportError ? reportError(jU) : console.error(jU);
              var TU = [];
              return __webpack_require__.f.j(FU, TU), Promise.all(TU)
            }
            throw jU
          }
          return new Promise((function(UU) {
            var jU = 4 - OU + 1;
            setTimeout((function() {
              var jU = "cache-bust=" + Date.now();
              eU[FU] = jU, nU[FU] = OU - 1, UU(__webpack_require__.e(FU))
            }), function(UU) {
              return 500 * Math.pow(2, UU)
            }(jU))
          }))
        }))
      }
    }
  })();

  function UU(UU) {
    return UU instanceof Error ? UU.message : String(UU)
  }
  const jU = ArrayBuffer,
    eU = Uint8Array,
    nU = Uint16Array,
    FU = Int16Array,
    OU = Int32Array,
    pU = (UU, jU, nU) => {
      if (eU.prototype.slice) return eU.prototype.slice.call(UU, jU, nU);
      (null == jU || jU < 0) && (jU = 0), (null == nU || nU > UU.length) && (nU = UU.length);
      const FU = new eU(nU - jU);
      return FU.set(UU.subarray(jU, nU)), FU
    },
    KU = (UU, jU, nU, FU) => {
      if (eU.prototype.fill) return eU.prototype.fill.call(UU, jU, nU, FU);
      for ((null == nU || nU < 0) && (nU = 0), (null == FU || FU > UU.length) && (FU = UU.length); nU < FU; ++nU) UU[nU] = jU;
      return UU
    },
    TU = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    wU = (UU, jU, eU) => {
      const nU = new Error(jU || TU[UU]);
      if (nU.code = UU, Error.captureStackTrace && Error.captureStackTrace(nU, wU), !eU) throw nU;
      return nU
    },
    qU = (UU, jU, eU) => {
      let nU = 0,
        FU = 0;
      for (; nU < eU; ++nU) FU |= UU[jU++] << (nU << 3);
      return FU
    },
    uU = (UU, jU) => {
      const nU = UU[0] | UU[1] << 8 | UU[2] << 16;
      if (3126568 == nU && 253 == UU[3]) {
        const nU = UU[4],
          FU = nU >> 5 & 1,
          pU = nU >> 2 & 1,
          KU = 3 & nU,
          TU = nU >> 6;
        8 & nU && wU(0);
        let uU = 6 - FU;
        const AU = 3 == KU ? 4 : KU,
          lU = qU(UU, uU, AU);
        uU += AU;
        const JU = TU ? 1 << TU : FU,
          WU = qU(UU, uU, JU) + (1 == TU && 256);
        let aU = WU;
        if (!FU) {
          const jU = 1 << 10 + (UU[5] >> 3);
          aU = jU + (jU >> 3) * (7 & UU[5])
        }
        aU > 2145386496 && wU(1);
        const zU = new eU((1 == jU ? WU || aU : jU ? 0 : aU) + 12);
        return zU[0] = 1, zU[4] = 4, zU[8] = 8, {
          b: uU + JU,
          y: 0,
          l: 0,
          d: lU,
          w: jU && 1 != jU ? jU : zU.subarray(12),
          e: aU,
          o: new OU(zU.buffer, 0, 3),
          u: WU,
          c: pU,
          m: Math.min(131072, aU)
        }
      }
      if (25481893 == (nU >> 4 | UU[3] << 20)) return 8 + (((FU = UU)[pU = 4] | FU[pU + 1] << 8 | FU[pU + 2] << 16 | FU[pU + 3] << 24) >>> 0);
      var FU, pU;
      wU(0)
    },
    AU = UU => {
      let jU = 0;
      for (; 1 << jU <= UU; ++jU);
      return jU - 1
    },
    lU = (UU, OU, pU) => {
      let KU = 4 + (OU << 3);
      const TU = 5 + (15 & UU[OU]);
      TU > pU && wU(3);
      const qU = 1 << TU;
      let uU = qU,
        lU = -1,
        JU = -1,
        WU = -1,
        aU = qU;
      const zU = new jU(512 + (qU << 2)),
        fU = new FU(zU, 0, 256),
        tU = new nU(zU, 0, 256),
        HU = new nU(zU, 512, qU),
        DU = 512 + (qU << 1),
        RU = new eU(zU, DU, qU),
        LU = new eU(zU, DU + qU);
      for (; lU < 255 && uU > 0;) {
        const jU = AU(uU + 1),
          eU = KU >> 3,
          nU = (1 << jU + 1) - 1;
        let FU = (UU[eU] | UU[eU + 1] << 8 | UU[eU + 2] << 16) >> (7 & KU) & nU;
        const OU = (1 << jU) - 1,
          pU = nU - uU - 1,
          TU = FU & OU;
        if (TU < pU ? (KU += jU, FU = TU) : (KU += jU + 1, FU > OU && (FU -= pU)), fU[++lU] = --FU, -1 == FU ? (uU += FU, RU[--aU] = lU) : uU -= FU, !FU)
          do {
            const jU = KU >> 3;
            JU = (UU[jU] | UU[jU + 1] << 8) >> (7 & KU) & 3, KU += 2, lU += JU
          } while (3 == JU)
      }(lU > 255 || uU) && wU(0);
      let SU = 0;
      const cU = (qU >> 1) + (qU >> 3) + 3,
        NU = qU - 1;
      for (let jU = 0; jU <= lU; ++jU) {
        const UU = fU[jU];
        if (UU < 1) tU[jU] = -UU;
        else
          for (WU = 0; WU < UU; ++WU) {
            RU[SU] = jU;
            do {
              SU = SU + cU & NU
            } while (SU >= aU)
          }
      }
      for (SU && wU(0), WU = 0; WU < qU; ++WU) {
        const UU = tU[RU[WU]]++,
          jU = LU[WU] = TU - AU(UU);
        HU[WU] = (UU << jU) - qU
      }
      return [KU + 7 >> 3, {
        b: TU,
        s: RU,
        n: LU,
        t: HU
      }]
    },
    JU = lU(new eU([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    WU = lU(new eU([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    aU = lU(new eU([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    zU = (UU, jU) => {
      const eU = UU.length,
        nU = new OU(eU);
      for (let FU = 0; FU < eU; ++FU) nU[FU] = jU, jU += 1 << UU[FU];
      return nU
    },
    fU = new eU(new OU([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    tU = zU(fU, 0),
    HU = new eU(new OU([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    DU = zU(HU, 3),
    RU = (UU, jU, eU) => {
      const nU = UU.length,
        FU = jU.length,
        OU = UU[nU - 1],
        pU = (1 << eU.b) - 1,
        KU = -eU.b;
      OU || wU(0);
      let TU = 0,
        qU = eU.b,
        uU = (nU << 3) - 8 + AU(OU) - qU,
        lU = -1;
      for (; uU > KU && lU < FU;) {
        const nU = uU >> 3;
        TU = (TU << qU | (UU[nU] | UU[nU + 1] << 8 | UU[nU + 2] << 16) >> (7 & uU)) & pU, jU[++lU] = eU.s[TU], uU -= qU = eU.n[TU]
      }
      uU == KU && lU + 1 == FU || wU(0)
    },
    LU = (UU, jU, eU) => {
      let nU = 6;
      const FU = jU.length + 3 >> 2,
        OU = FU << 1,
        pU = FU + OU;
      RU(UU.subarray(nU, nU += UU[0] | UU[1] << 8), jU.subarray(0, FU), eU), RU(UU.subarray(nU, nU += UU[2] | UU[3] << 8), jU.subarray(FU, OU), eU), RU(UU.subarray(nU, nU += UU[4] | UU[5] << 8), jU.subarray(OU, pU), eU), RU(UU.subarray(nU), jU.subarray(pU), eU)
    },
    SU = (UU, jU, FU) => {
      let OU = jU.b;
      const TU = UU[OU],
        qU = TU >> 1 & 3;
      jU.l = 1 & TU;
      const uU = TU >> 3 | UU[OU + 1] << 5 | UU[OU + 2] << 13,
        zU = (OU += 3) + uU;
      if (1 == qU) {
        if (OU >= UU.length) return;
        return jU.b = OU + 1, FU ? (KU(FU, UU[OU], jU.y, jU.y += uU), FU) : KU(new eU(uU), UU[OU])
      }
      if (!(zU > UU.length)) {
        if (0 == qU) return jU.b = zU, FU ? (FU.set(UU.subarray(OU, zU), jU.y), jU.y += uU, FU) : pU(UU, OU, zU);
        if (2 == qU) {
          const TU = UU[OU],
            qU = 3 & TU,
            uU = TU >> 2 & 3;
          let SU = TU >> 4,
            cU = 0,
            NU = 0;
          qU < 2 ? 1 & uU ? SU |= UU[++OU] << 4 | (2 & uU && UU[++OU] << 12) : SU = TU >> 3 : (NU = uU, uU < 2 ? (SU |= (63 & UU[++OU]) << 4, cU = UU[OU] >> 6 | UU[++OU] << 2) : 2 == uU ? (SU |= UU[++OU] << 4 | (3 & UU[++OU]) << 12, cU = UU[OU] >> 2 | UU[++OU] << 6) : (SU |= UU[++OU] << 4 | (63 & UU[++OU]) << 12, cU = UU[OU] >> 6 | UU[++OU] << 2 | UU[++OU] << 10)), ++OU;
          let XU = FU ? FU.subarray(jU.y, jU.y + jU.m) : new eU(jU.m),
            oU = XU.length - SU;
          if (oU < 0 && wU(0), 0 == qU) XU.set(UU.subarray(OU, OU += SU), oU);
          else if (1 == qU) KU(XU, UU[OU++], oU);
          else {
            let FU = jU.h;
            if (2 == qU) {
              const pU = ((UU, jU) => {
                let FU = 0,
                  OU = -1;
                const pU = new eU(292),
                  TU = UU[jU],
                  qU = pU.subarray(0, 256),
                  uU = pU.subarray(256, 268),
                  JU = new nU(pU.buffer, 268);
                if (TU < 128) {
                  const [eU, nU] = lU(UU, jU + 1, 6), FU = eU << 3, pU = UU[jU += TU];
                  pU || wU(0);
                  let KU = 0,
                    uU = 0,
                    JU = nU.b,
                    WU = JU,
                    aU = (++jU << 3) - 8 + AU(pU);
                  for (; OU > 254 && wU(0), aU -= JU, !(aU < FU);) {
                    let jU = aU >> 3;
                    if (KU += (UU[jU] | UU[jU + 1] << 8) >> (7 & aU) & (1 << JU) - 1, qU[++OU] = nU.s[KU], aU -= WU, aU < FU) break;
                    jU = aU >> 3, uU += (UU[jU] | UU[jU + 1] << 8) >> (7 & aU) & (1 << WU) - 1, qU[++OU] = nU.s[uU], JU = nU.n[KU], KU = nU.t[KU], WU = nU.n[uU], uU = nU.t[uU]
                  }++OU > 255 && wU(0)
                } else {
                  for (OU = TU - 127; FU < OU; FU += 2) {
                    const eU = UU[++jU];
                    qU[FU] = eU >> 4, qU[FU + 1] = 15 & eU
                  }++jU
                }
                let WU = 0;
                for (FU = 0; FU < OU; ++FU) {
                  const UU = qU[FU];
                  UU > 11 && wU(0), WU += UU && 1 << UU - 1
                }
                const aU = AU(WU) + 1,
                  zU = 1 << aU,
                  fU = zU - WU;
                for (fU & fU - 1 && wU(0), qU[OU++] = AU(fU) + 1, FU = 0; FU < OU; ++FU) {
                  const UU = qU[FU];
                  ++uU[qU[FU] = UU && aU + 1 - UU]
                }
                const tU = new eU(zU << 1),
                  HU = tU.subarray(0, zU),
                  DU = tU.subarray(zU);
                for (JU[aU] = 0, FU = aU; FU > 0; --FU) {
                  const UU = JU[FU];
                  KU(DU, FU, UU, JU[FU - 1] = UU + uU[FU] * (1 << aU - FU))
                }
                for (JU[0] != zU && wU(0), FU = 0; FU < OU; ++FU) {
                  const UU = qU[FU];
                  if (UU) {
                    const jU = JU[UU];
                    KU(HU, FU, jU, JU[UU] = jU + (1 << aU - UU))
                  }
                }
                return [jU, {
                  n: DU,
                  b: aU,
                  s: HU
                }]
              })(UU, OU);
              cU += OU - (OU = pU[0]), jU.h = FU = pU[1]
            } else FU || wU(0);
            (NU ? LU : RU)(UU.subarray(OU, OU += cU), XU.subarray(oU), FU)
          }
          let EU = UU[OU++];
          if (EU) {
            255 == EU ? EU = 32512 + (UU[OU++] | UU[OU++] << 8) : EU > 127 && (EU = EU - 128 << 8 | UU[OU++]);
            const KU = UU[OU++];
            3 & KU && wU(0);
            const TU = [WU, aU, JU];
            for (let FU = 2; FU > -1; --FU) {
              const pU = KU >> 2 + (FU << 1) & 3;
              if (1 == pU) {
                const jU = new eU([0, 0, UU[OU++]]);
                TU[FU] = {
                  s: jU.subarray(2, 3),
                  n: jU.subarray(0, 1),
                  t: new nU(jU.buffer, 0, 1),
                  b: 0
                }
              } else 2 == pU ? [OU, TU[FU]] = lU(UU, OU, 9 - (1 & FU)) : 3 == pU && (jU.t || wU(0), TU[FU] = jU.t[FU])
            }
            const [qU, uU, RU] = jU.t = TU, LU = UU[zU - 1];
            LU || wU(0);
            let SU = (zU << 3) - 8 + AU(LU) - RU.b,
              cU = SU >> 3,
              NU = 0,
              BU = (UU[cU] | UU[cU + 1] << 8) >> (7 & SU) & (1 << RU.b) - 1;
            cU = (SU -= uU.b) >> 3;
            let ZU = (UU[cU] | UU[cU + 1] << 8) >> (7 & SU) & (1 << uU.b) - 1;
            cU = (SU -= qU.b) >> 3;
            let rU = (UU[cU] | UU[cU + 1] << 8) >> (7 & SU) & (1 << qU.b) - 1;
            for (++EU; --EU;) {
              const eU = RU.s[BU],
                nU = RU.n[BU],
                FU = qU.s[rU],
                OU = qU.n[rU],
                pU = uU.s[ZU],
                KU = uU.n[ZU];
              cU = (SU -= pU) >> 3;
              const TU = 1 << pU;
              let AU = TU + ((UU[cU] | UU[cU + 1] << 8 | UU[cU + 2] << 16 | UU[cU + 3] << 24) >>> (7 & SU) & TU - 1);
              cU = (SU -= HU[FU]) >> 3;
              let lU = DU[FU] + ((UU[cU] | UU[cU + 1] << 8 | UU[cU + 2] << 16) >> (7 & SU) & (1 << HU[FU]) - 1);
              cU = (SU -= fU[eU]) >> 3;
              const JU = tU[eU] + ((UU[cU] | UU[cU + 1] << 8 | UU[cU + 2] << 16) >> (7 & SU) & (1 << fU[eU]) - 1);
              if ((SU < 0 || oU + JU > XU.length || NU + JU + lU > XU.length) && wU(0), cU = (SU -= nU) >> 3, BU = RU.t[BU] + ((UU[cU] | UU[cU + 1] << 8) >> (7 & SU) & (1 << nU) - 1), cU = (SU -= OU) >> 3, rU = qU.t[rU] + ((UU[cU] | UU[cU + 1] << 8) >> (7 & SU) & (1 << OU) - 1), cU = (SU -= KU) >> 3, ZU = uU.t[ZU] + ((UU[cU] | UU[cU + 1] << 8) >> (7 & SU) & (1 << KU) - 1), AU > 3) jU.o[2] = jU.o[1], jU.o[1] = jU.o[0], jU.o[0] = AU -= 3;
              else {
                const UU = AU - (0 != JU);
                UU ? (AU = 3 == UU ? jU.o[0] - 1 : jU.o[UU], UU > 1 && (jU.o[2] = jU.o[1]), jU.o[1] = jU.o[0], jU.o[0] = AU) : AU = jU.o[0]
              }
              for (let UU = 0; UU < JU; ++UU) XU[NU + UU] = XU[oU + UU];
              NU += JU, oU += JU;
              let WU = NU - AU;
              if (WU < 0) {
                let UU = -WU;
                const eU = jU.e + WU;
                eU < 0 && wU(4), UU > lU && (UU = lU);
                for (let nU = 0; nU < UU; ++nU) XU[NU + nU] = jU.w[eU + nU];
                NU += UU, lU -= UU, WU = 0
              }
              for (let UU = 0; UU < lU; ++UU) XU[NU + UU] = XU[WU + UU];
              NU += lU
            }
            if (NU != oU)
              for (; oU < XU.length;) XU[NU++] = XU[oU++];
            else NU = XU.length;
            FU ? jU.y += NU : XU = pU(XU, 0, NU)
          } else if (FU) {
            if (jU.y += SU, oU)
              for (let UU = 0; UU < SU; ++UU) XU[UU] = XU[oU + UU]
          } else oU && (XU = pU(XU, oU));
          return jU.b = zU, XU
        }
        wU(2)
      }
    };
  class cU {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(UU) {
      this.size = UU
    }
    push(UU) {
      if (this.done) return;
      if (this.parts.push(UU), this.held += UU.length, this.held < this.needed) return;
      const jU = ((UU, jU) => {
        if (1 == UU.length) return UU[0];
        const nU = new eU(jU);
        for (let eU = 0, FU = 0; eU < UU.length; ++eU) {
          const jU = UU[eU];
          nU.set(jU, FU), FU += jU.length
        }
        return nU
      })(this.parts, this.held);
      let nU = this.st;
      if (!nU) {
        const UU = uU(jU, new eU(0));
        "number" != typeof UU && UU.u === this.size || wU(0, `not a zstd frame of ${this.size} bytes`), nU = this.st = uU(jU, 1), nU.e = 0, this.output = nU.w
      }
      for (;;) {
        const UU = jU.length - nU.b;
        if (UU < 3) {
          this.needed = 3;
          break
        }
        const eU = jU[nU.b],
          FU = eU >> 1 & 3;
        3 == FU && wU(2);
        const OU = eU >> 3 | jU[nU.b + 1] << 5 | jU[nU.b + 2] << 13;
        OU > nU.m && wU(0), 0 == FU && nU.y + OU > nU.u && wU(0);
        const pU = 1 == FU ? 4 : 3 + OU;
        if (UU < pU) {
          this.needed = pU;
          break
        }
        if (SU(jU, nU, nU.w) || wU(5), nU.e = nU.y, (nU.y > nU.u || nU.l && nU.y != nU.u) && wU(0), nU.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = nU.y;
      const FU = jU.subarray(nU.b);
      this.parts = FU.length ? [FU] : [], this.held = FU.length, nU.b = 0
    }
  }
  class NU {
    post;
    href = "";
    Du = null;
    given = 0;
    stopped = !1;
    constructor(UU) {
      this.post = UU
    }
    take(jU) {
      if (!this.stopped) try {
        this.answer(jU)
      } catch (eU) {
        this.stop(eU instanceof RangeError ? `out of memory decoding ${this.href}: ${UU(eU)}` : `${this.href} did not decode: ${UU(eU)}`)
      }
    }
    answer(UU) {
      if (null === this.Du) {
        const [jU, eU] = UU;
        return this.href = jU, void(this.Du = new cU(eU))
      }
      if (null === UU) return void this.stop(`${this.href} ended before its module did`);
      const jU = this.Du;
      jU.push(UU);
      const {
        output: eU,
        decoded: nU
      } = jU;
      if (null !== eU && nU > this.given) {
        const UU = eU.slice(this.given, nU).buffer;
        this.given = nU, this.post(UU, [UU])
      }
      jU.done && this.stop(!0)
    }
    stop(UU) {
      this.stopped = !0, this.post(UU)
    }
  }
  const XU = globalThis.WorkerGlobalScope;
  if (void 0 !== XU && globalThis instanceof XU) {
    const UU = globalThis,
      jU = new NU((function(jU) {
        let eU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        UU.postMessage(jU, eU)
      }));
    UU.addEventListener("message", (UU => {
      let {
        data: eU
      } = UU;
      jU.take(eU)
    }))
  }
})();