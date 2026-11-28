(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var JJ = __webpack_require__.u,
        ZJ = __webpack_require__.e,
        cJ = {},
        eJ = {};
      __webpack_require__.u = function(ZJ) {
        return JJ(ZJ) + (cJ.hasOwnProperty(ZJ) ? "?" + cJ[ZJ] : "")
      }, __webpack_require__.e = function(sJ) {
        return ZJ(sJ).catch((function(ZJ) {
          var nJ = eJ.hasOwnProperty(sJ) ? eJ[sJ] : 4;
          if (nJ < 1) {
            var WJ = JJ(sJ);
            if (ZJ.message = "Loading chunk " + sJ + " failed after 4 retries.\n(" + WJ + ")", ZJ.request = WJ, cJ[sJ] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete eJ[sJ]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === ZJ.code) {
              var PJ = __webpack_require__.miniCssF(sJ);
              ZJ.message = ZJ.message.replace("Loading chunk", "Loading CSS chunk").replace(WJ, PJ), ZJ.request = PJ
            }
            throw ZJ
          }
          return new Promise((function(JJ) {
            var ZJ = 4 - nJ + 1;
            setTimeout((function() {
              var ZJ = "cache-bust=" + Date.now();
              cJ[sJ] = ZJ, eJ[sJ] = nJ - 1, JJ(__webpack_require__.e(sJ))
            }), function(JJ) {
              return 500 * Math.pow(2, JJ)
            }(ZJ))
          }))
        }))
      }
    }
  })();

  function JJ(JJ) {
    return JJ instanceof Error ? JJ.message : String(JJ)
  }
  const ZJ = ArrayBuffer,
    cJ = Uint8Array,
    eJ = Uint16Array,
    sJ = Int16Array,
    nJ = Int32Array,
    WJ = (JJ, ZJ, eJ) => {
      if (cJ.prototype.slice) return cJ.prototype.slice.call(JJ, ZJ, eJ);
      (null == ZJ || ZJ < 0) && (ZJ = 0), (null == eJ || eJ > JJ.length) && (eJ = JJ.length);
      const sJ = new cJ(eJ - ZJ);
      return sJ.set(JJ.subarray(ZJ, eJ)), sJ
    },
    PJ = (JJ, ZJ, eJ, sJ) => {
      if (cJ.prototype.fill) return cJ.prototype.fill.call(JJ, ZJ, eJ, sJ);
      for ((null == eJ || eJ < 0) && (eJ = 0), (null == sJ || sJ > JJ.length) && (sJ = JJ.length); eJ < sJ; ++eJ) JJ[eJ] = ZJ;
      return JJ
    },
    xJ = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    FJ = (JJ, ZJ, cJ) => {
      const eJ = new Error(ZJ || xJ[JJ]);
      if (eJ.code = JJ, Error.captureStackTrace && Error.captureStackTrace(eJ, FJ), !cJ) throw eJ;
      return eJ
    },
    iJ = (JJ, ZJ, cJ) => {
      let eJ = 0,
        sJ = 0;
      for (; eJ < cJ; ++eJ) sJ |= JJ[ZJ++] << (eJ << 3);
      return sJ
    },
    hJ = (JJ, ZJ) => {
      const eJ = JJ[0] | JJ[1] << 8 | JJ[2] << 16;
      if (3126568 == eJ && 253 == JJ[3]) {
        const eJ = JJ[4],
          sJ = eJ >> 5 & 1,
          WJ = eJ >> 2 & 1,
          PJ = 3 & eJ,
          xJ = eJ >> 6;
        8 & eJ && FJ(0);
        let hJ = 6 - sJ;
        const SJ = 3 == PJ ? 4 : PJ,
          RJ = iJ(JJ, hJ, SJ);
        hJ += SJ;
        const CJ = xJ ? 1 << xJ : sJ,
          tJ = iJ(JJ, hJ, CJ) + (1 == xJ && 256);
        let gJ = tJ;
        if (!sJ) {
          const ZJ = 1 << 10 + (JJ[5] >> 3);
          gJ = ZJ + (ZJ >> 3) * (7 & JJ[5])
        }
        gJ > 2145386496 && FJ(1);
        const pJ = new cJ((1 == ZJ ? tJ || gJ : ZJ ? 0 : gJ) + 12);
        return pJ[0] = 1, pJ[4] = 4, pJ[8] = 8, {
          b: hJ + CJ,
          y: 0,
          l: 0,
          d: RJ,
          w: ZJ && 1 != ZJ ? ZJ : pJ.subarray(12),
          e: gJ,
          o: new nJ(pJ.buffer, 0, 3),
          u: tJ,
          c: WJ,
          m: Math.min(131072, gJ)
        }
      }
      if (25481893 == (eJ >> 4 | JJ[3] << 20)) return 8 + (((sJ = JJ)[WJ = 4] | sJ[WJ + 1] << 8 | sJ[WJ + 2] << 16 | sJ[WJ + 3] << 24) >>> 0);
      var sJ, WJ;
      FJ(0)
    },
    SJ = JJ => {
      let ZJ = 0;
      for (; 1 << ZJ <= JJ; ++ZJ);
      return ZJ - 1
    },
    RJ = (JJ, nJ, WJ) => {
      let PJ = 4 + (nJ << 3);
      const xJ = 5 + (15 & JJ[nJ]);
      xJ > WJ && FJ(3);
      const iJ = 1 << xJ;
      let hJ = iJ,
        RJ = -1,
        CJ = -1,
        tJ = -1,
        gJ = iJ;
      const pJ = new ZJ(512 + (iJ << 2)),
        qJ = new sJ(pJ, 0, 256),
        jJ = new eJ(pJ, 0, 256),
        IJ = new eJ(pJ, 512, iJ),
        wJ = 512 + (iJ << 1),
        LJ = new cJ(pJ, wJ, iJ),
        AJ = new cJ(pJ, wJ + iJ);
      for (; RJ < 255 && hJ > 0;) {
        const ZJ = SJ(hJ + 1),
          cJ = PJ >> 3,
          eJ = (1 << ZJ + 1) - 1;
        let sJ = (JJ[cJ] | JJ[cJ + 1] << 8 | JJ[cJ + 2] << 16) >> (7 & PJ) & eJ;
        const nJ = (1 << ZJ) - 1,
          WJ = eJ - hJ - 1,
          xJ = sJ & nJ;
        if (xJ < WJ ? (PJ += ZJ, sJ = xJ) : (PJ += ZJ + 1, sJ > nJ && (sJ -= WJ)), qJ[++RJ] = --sJ, -1 == sJ ? (hJ += sJ, LJ[--gJ] = RJ) : hJ -= sJ, !sJ)
          do {
            const ZJ = PJ >> 3;
            CJ = (JJ[ZJ] | JJ[ZJ + 1] << 8) >> (7 & PJ) & 3, PJ += 2, RJ += CJ
          } while (3 == CJ)
      }(RJ > 255 || hJ) && FJ(0);
      let bJ = 0;
      const EJ = (iJ >> 1) + (iJ >> 3) + 3,
        HJ = iJ - 1;
      for (let ZJ = 0; ZJ <= RJ; ++ZJ) {
        const JJ = qJ[ZJ];
        if (JJ < 1) jJ[ZJ] = -JJ;
        else
          for (tJ = 0; tJ < JJ; ++tJ) {
            LJ[bJ] = ZJ;
            do {
              bJ = bJ + EJ & HJ
            } while (bJ >= gJ)
          }
      }
      for (bJ && FJ(0), tJ = 0; tJ < iJ; ++tJ) {
        const JJ = jJ[LJ[tJ]]++,
          ZJ = AJ[tJ] = xJ - SJ(JJ);
        IJ[tJ] = (JJ << ZJ) - iJ
      }
      return [PJ + 7 >> 3, {
        b: xJ,
        s: LJ,
        n: AJ,
        t: IJ
      }]
    },
    CJ = RJ(new cJ([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    tJ = RJ(new cJ([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    gJ = RJ(new cJ([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    pJ = (JJ, ZJ) => {
      const cJ = JJ.length,
        eJ = new nJ(cJ);
      for (let sJ = 0; sJ < cJ; ++sJ) eJ[sJ] = ZJ, ZJ += 1 << JJ[sJ];
      return eJ
    },
    qJ = new cJ(new nJ([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    jJ = pJ(qJ, 0),
    IJ = new cJ(new nJ([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    wJ = pJ(IJ, 3),
    LJ = (JJ, ZJ, cJ) => {
      const eJ = JJ.length,
        sJ = ZJ.length,
        nJ = JJ[eJ - 1],
        WJ = (1 << cJ.b) - 1,
        PJ = -cJ.b;
      nJ || FJ(0);
      let xJ = 0,
        iJ = cJ.b,
        hJ = (eJ << 3) - 8 + SJ(nJ) - iJ,
        RJ = -1;
      for (; hJ > PJ && RJ < sJ;) {
        const eJ = hJ >> 3;
        xJ = (xJ << iJ | (JJ[eJ] | JJ[eJ + 1] << 8 | JJ[eJ + 2] << 16) >> (7 & hJ)) & WJ, ZJ[++RJ] = cJ.s[xJ], hJ -= iJ = cJ.n[xJ]
      }
      hJ == PJ && RJ + 1 == sJ || FJ(0)
    },
    AJ = (JJ, ZJ, cJ) => {
      let eJ = 6;
      const sJ = ZJ.length + 3 >> 2,
        nJ = sJ << 1,
        WJ = sJ + nJ;
      LJ(JJ.subarray(eJ, eJ += JJ[0] | JJ[1] << 8), ZJ.subarray(0, sJ), cJ), LJ(JJ.subarray(eJ, eJ += JJ[2] | JJ[3] << 8), ZJ.subarray(sJ, nJ), cJ), LJ(JJ.subarray(eJ, eJ += JJ[4] | JJ[5] << 8), ZJ.subarray(nJ, WJ), cJ), LJ(JJ.subarray(eJ), ZJ.subarray(WJ), cJ)
    },
    bJ = (JJ, ZJ, sJ) => {
      let nJ = ZJ.b;
      const xJ = JJ[nJ],
        iJ = xJ >> 1 & 3;
      ZJ.l = 1 & xJ;
      const hJ = xJ >> 3 | JJ[nJ + 1] << 5 | JJ[nJ + 2] << 13,
        pJ = (nJ += 3) + hJ;
      if (1 == iJ) {
        if (nJ >= JJ.length) return;
        return ZJ.b = nJ + 1, sJ ? (PJ(sJ, JJ[nJ], ZJ.y, ZJ.y += hJ), sJ) : PJ(new cJ(hJ), JJ[nJ])
      }
      if (!(pJ > JJ.length)) {
        if (0 == iJ) return ZJ.b = pJ, sJ ? (sJ.set(JJ.subarray(nJ, pJ), ZJ.y), ZJ.y += hJ, sJ) : WJ(JJ, nJ, pJ);
        if (2 == iJ) {
          const xJ = JJ[nJ],
            iJ = 3 & xJ,
            hJ = xJ >> 2 & 3;
          let bJ = xJ >> 4,
            EJ = 0,
            HJ = 0;
          iJ < 2 ? 1 & hJ ? bJ |= JJ[++nJ] << 4 | (2 & hJ && JJ[++nJ] << 12) : bJ = xJ >> 3 : (HJ = hJ, hJ < 2 ? (bJ |= (63 & JJ[++nJ]) << 4, EJ = JJ[nJ] >> 6 | JJ[++nJ] << 2) : 2 == hJ ? (bJ |= JJ[++nJ] << 4 | (3 & JJ[++nJ]) << 12, EJ = JJ[nJ] >> 2 | JJ[++nJ] << 6) : (bJ |= JJ[++nJ] << 4 | (63 & JJ[++nJ]) << 12, EJ = JJ[nJ] >> 6 | JJ[++nJ] << 2 | JJ[++nJ] << 10)), ++nJ;
          let aJ = sJ ? sJ.subarray(ZJ.y, ZJ.y + ZJ.m) : new cJ(ZJ.m),
            vJ = aJ.length - bJ;
          if (vJ < 0 && FJ(0), 0 == iJ) aJ.set(JJ.subarray(nJ, nJ += bJ), vJ);
          else if (1 == iJ) PJ(aJ, JJ[nJ++], vJ);
          else {
            let sJ = ZJ.h;
            if (2 == iJ) {
              const WJ = ((JJ, ZJ) => {
                let sJ = 0,
                  nJ = -1;
                const WJ = new cJ(292),
                  xJ = JJ[ZJ],
                  iJ = WJ.subarray(0, 256),
                  hJ = WJ.subarray(256, 268),
                  CJ = new eJ(WJ.buffer, 268);
                if (xJ < 128) {
                  const [cJ, eJ] = RJ(JJ, ZJ + 1, 6), sJ = cJ << 3, WJ = JJ[ZJ += xJ];
                  WJ || FJ(0);
                  let PJ = 0,
                    hJ = 0,
                    CJ = eJ.b,
                    tJ = CJ,
                    gJ = (++ZJ << 3) - 8 + SJ(WJ);
                  for (; nJ > 254 && FJ(0), gJ -= CJ, !(gJ < sJ);) {
                    let ZJ = gJ >> 3;
                    if (PJ += (JJ[ZJ] | JJ[ZJ + 1] << 8) >> (7 & gJ) & (1 << CJ) - 1, iJ[++nJ] = eJ.s[PJ], gJ -= tJ, gJ < sJ) break;
                    ZJ = gJ >> 3, hJ += (JJ[ZJ] | JJ[ZJ + 1] << 8) >> (7 & gJ) & (1 << tJ) - 1, iJ[++nJ] = eJ.s[hJ], CJ = eJ.n[PJ], PJ = eJ.t[PJ], tJ = eJ.n[hJ], hJ = eJ.t[hJ]
                  }++nJ > 255 && FJ(0)
                } else {
                  for (nJ = xJ - 127; sJ < nJ; sJ += 2) {
                    const cJ = JJ[++ZJ];
                    iJ[sJ] = cJ >> 4, iJ[sJ + 1] = 15 & cJ
                  }++ZJ
                }
                let tJ = 0;
                for (sJ = 0; sJ < nJ; ++sJ) {
                  const JJ = iJ[sJ];
                  JJ > 11 && FJ(0), tJ += JJ && 1 << JJ - 1
                }
                const gJ = SJ(tJ) + 1,
                  pJ = 1 << gJ,
                  qJ = pJ - tJ;
                for (qJ & qJ - 1 && FJ(0), iJ[nJ++] = SJ(qJ) + 1, sJ = 0; sJ < nJ; ++sJ) {
                  const JJ = iJ[sJ];
                  ++hJ[iJ[sJ] = JJ && gJ + 1 - JJ]
                }
                const jJ = new cJ(pJ << 1),
                  IJ = jJ.subarray(0, pJ),
                  wJ = jJ.subarray(pJ);
                for (CJ[gJ] = 0, sJ = gJ; sJ > 0; --sJ) {
                  const JJ = CJ[sJ];
                  PJ(wJ, sJ, JJ, CJ[sJ - 1] = JJ + hJ[sJ] * (1 << gJ - sJ))
                }
                for (CJ[0] != pJ && FJ(0), sJ = 0; sJ < nJ; ++sJ) {
                  const JJ = iJ[sJ];
                  if (JJ) {
                    const ZJ = CJ[JJ];
                    PJ(IJ, sJ, ZJ, CJ[JJ] = ZJ + (1 << gJ - JJ))
                  }
                }
                return [ZJ, {
                  n: wJ,
                  b: gJ,
                  s: IJ
                }]
              })(JJ, nJ);
              EJ += nJ - (nJ = WJ[0]), ZJ.h = sJ = WJ[1]
            } else sJ || FJ(0);
            (HJ ? AJ : LJ)(JJ.subarray(nJ, nJ += EJ), aJ.subarray(vJ), sJ)
          }
          let zJ = JJ[nJ++];
          if (zJ) {
            255 == zJ ? zJ = 32512 + (JJ[nJ++] | JJ[nJ++] << 8) : zJ > 127 && (zJ = zJ - 128 << 8 | JJ[nJ++]);
            const PJ = JJ[nJ++];
            3 & PJ && FJ(0);
            const xJ = [tJ, gJ, CJ];
            for (let sJ = 2; sJ > -1; --sJ) {
              const WJ = PJ >> 2 + (sJ << 1) & 3;
              if (1 == WJ) {
                const ZJ = new cJ([0, 0, JJ[nJ++]]);
                xJ[sJ] = {
                  s: ZJ.subarray(2, 3),
                  n: ZJ.subarray(0, 1),
                  t: new eJ(ZJ.buffer, 0, 1),
                  b: 0
                }
              } else 2 == WJ ? [nJ, xJ[sJ]] = RJ(JJ, nJ, 9 - (1 & sJ)) : 3 == WJ && (ZJ.t || FJ(0), xJ[sJ] = ZJ.t[sJ])
            }
            const [iJ, hJ, LJ] = ZJ.t = xJ, AJ = JJ[pJ - 1];
            AJ || FJ(0);
            let bJ = (pJ << 3) - 8 + SJ(AJ) - LJ.b,
              EJ = bJ >> 3,
              HJ = 0,
              QJ = (JJ[EJ] | JJ[EJ + 1] << 8) >> (7 & bJ) & (1 << LJ.b) - 1;
            EJ = (bJ -= hJ.b) >> 3;
            let VJ = (JJ[EJ] | JJ[EJ + 1] << 8) >> (7 & bJ) & (1 << hJ.b) - 1;
            EJ = (bJ -= iJ.b) >> 3;
            let GJ = (JJ[EJ] | JJ[EJ + 1] << 8) >> (7 & bJ) & (1 << iJ.b) - 1;
            for (++zJ; --zJ;) {
              const cJ = LJ.s[QJ],
                eJ = LJ.n[QJ],
                sJ = iJ.s[GJ],
                nJ = iJ.n[GJ],
                WJ = hJ.s[VJ],
                PJ = hJ.n[VJ];
              EJ = (bJ -= WJ) >> 3;
              const xJ = 1 << WJ;
              let SJ = xJ + ((JJ[EJ] | JJ[EJ + 1] << 8 | JJ[EJ + 2] << 16 | JJ[EJ + 3] << 24) >>> (7 & bJ) & xJ - 1);
              EJ = (bJ -= IJ[sJ]) >> 3;
              let RJ = wJ[sJ] + ((JJ[EJ] | JJ[EJ + 1] << 8 | JJ[EJ + 2] << 16) >> (7 & bJ) & (1 << IJ[sJ]) - 1);
              EJ = (bJ -= qJ[cJ]) >> 3;
              const CJ = jJ[cJ] + ((JJ[EJ] | JJ[EJ + 1] << 8 | JJ[EJ + 2] << 16) >> (7 & bJ) & (1 << qJ[cJ]) - 1);
              if ((bJ < 0 || vJ + CJ > aJ.length || HJ + CJ + RJ > aJ.length) && FJ(0), EJ = (bJ -= eJ) >> 3, QJ = LJ.t[QJ] + ((JJ[EJ] | JJ[EJ + 1] << 8) >> (7 & bJ) & (1 << eJ) - 1), EJ = (bJ -= nJ) >> 3, GJ = iJ.t[GJ] + ((JJ[EJ] | JJ[EJ + 1] << 8) >> (7 & bJ) & (1 << nJ) - 1), EJ = (bJ -= PJ) >> 3, VJ = hJ.t[VJ] + ((JJ[EJ] | JJ[EJ + 1] << 8) >> (7 & bJ) & (1 << PJ) - 1), SJ > 3) ZJ.o[2] = ZJ.o[1], ZJ.o[1] = ZJ.o[0], ZJ.o[0] = SJ -= 3;
              else {
                const JJ = SJ - (0 != CJ);
                JJ ? (SJ = 3 == JJ ? ZJ.o[0] - 1 : ZJ.o[JJ], JJ > 1 && (ZJ.o[2] = ZJ.o[1]), ZJ.o[1] = ZJ.o[0], ZJ.o[0] = SJ) : SJ = ZJ.o[0]
              }
              for (let JJ = 0; JJ < CJ; ++JJ) aJ[HJ + JJ] = aJ[vJ + JJ];
              HJ += CJ, vJ += CJ;
              let tJ = HJ - SJ;
              if (tJ < 0) {
                let JJ = -tJ;
                const cJ = ZJ.e + tJ;
                cJ < 0 && FJ(4), JJ > RJ && (JJ = RJ);
                for (let eJ = 0; eJ < JJ; ++eJ) aJ[HJ + eJ] = ZJ.w[cJ + eJ];
                HJ += JJ, RJ -= JJ, tJ = 0
              }
              for (let JJ = 0; JJ < RJ; ++JJ) aJ[HJ + JJ] = aJ[tJ + JJ];
              HJ += RJ
            }
            if (HJ != vJ)
              for (; vJ < aJ.length;) aJ[HJ++] = aJ[vJ++];
            else HJ = aJ.length;
            sJ ? ZJ.y += HJ : aJ = WJ(aJ, 0, HJ)
          } else if (sJ) {
            if (ZJ.y += bJ, vJ)
              for (let JJ = 0; JJ < bJ; ++JJ) aJ[JJ] = aJ[vJ + JJ]
          } else vJ && (aJ = WJ(aJ, vJ));
          return ZJ.b = pJ, aJ
        }
        FJ(2)
      }
    };
  class EJ {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    xx = 0;
    needed = 18;
    size;
    constructor(JJ) {
      this.size = JJ
    }
    push(JJ) {
      if (this.done) return;
      if (this.parts.push(JJ), this.xx += JJ.length, this.xx < this.needed) return;
      const ZJ = ((JJ, ZJ) => {
        if (1 == JJ.length) return JJ[0];
        const eJ = new cJ(ZJ);
        for (let cJ = 0, sJ = 0; cJ < JJ.length; ++cJ) {
          const ZJ = JJ[cJ];
          eJ.set(ZJ, sJ), sJ += ZJ.length
        }
        return eJ
      })(this.parts, this.xx);
      let eJ = this.st;
      if (!eJ) {
        const JJ = hJ(ZJ, new cJ(0));
        "number" != typeof JJ && JJ.u === this.size || FJ(0, `not a zstd frame of ${this.size} bytes`), eJ = this.st = hJ(ZJ, 1), eJ.e = 0, this.output = eJ.w
      }
      for (;;) {
        const JJ = ZJ.length - eJ.b;
        if (JJ < 3) {
          this.needed = 3;
          break
        }
        const cJ = ZJ[eJ.b],
          sJ = cJ >> 1 & 3;
        3 == sJ && FJ(2);
        const nJ = cJ >> 3 | ZJ[eJ.b + 1] << 5 | ZJ[eJ.b + 2] << 13;
        nJ > eJ.m && FJ(0), 0 == sJ && eJ.y + nJ > eJ.u && FJ(0);
        const WJ = 1 == sJ ? 4 : 3 + nJ;
        if (JJ < WJ) {
          this.needed = WJ;
          break
        }
        if (bJ(ZJ, eJ, eJ.w) || FJ(5), eJ.e = eJ.y, (eJ.y > eJ.u || eJ.l && eJ.y != eJ.u) && FJ(0), eJ.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = eJ.y;
      const sJ = ZJ.subarray(eJ.b);
      this.parts = sJ.length ? [sJ] : [], this.xx = sJ.length, eJ.b = 0
    }
  }
  class HJ {
    post;
    href = "";
    Hh = null;
    given = 0;
    stopped = !1;
    constructor(JJ) {
      this.post = JJ
    }
    take(ZJ) {
      if (!this.stopped) try {
        this.answer(ZJ)
      } catch (cJ) {
        this.stop(cJ instanceof RangeError ? `out of memory decoding ${this.href}: ${JJ(cJ)}` : `${this.href} did not decode: ${JJ(cJ)}`)
      }
    }
    answer(JJ) {
      if (null === this.Hh) {
        const [ZJ, cJ] = JJ;
        return this.href = ZJ, void(this.Hh = new EJ(cJ))
      }
      if (null === JJ) return void this.stop(`${this.href} ended before its module did`);
      const ZJ = this.Hh;
      ZJ.push(JJ);
      const {
        output: cJ,
        decoded: eJ
      } = ZJ;
      if (null !== cJ && eJ > this.given) {
        const JJ = cJ.slice(this.given, eJ).buffer;
        this.given = eJ, this.post(JJ, [JJ])
      }
      ZJ.done && this.stop(!0)
    }
    stop(JJ) {
      this.stopped = !0, this.post(JJ)
    }
  }
  const aJ = globalThis.WorkerGlobalScope;
  if (void 0 !== aJ && globalThis instanceof aJ) {
    const JJ = globalThis,
      ZJ = new HJ((function(ZJ) {
        let cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        JJ.postMessage(ZJ, cJ)
      }));
    JJ.addEventListener("message", (JJ => {
      let {
        data: cJ
      } = JJ;
      ZJ.take(cJ)
    }))
  }
})();