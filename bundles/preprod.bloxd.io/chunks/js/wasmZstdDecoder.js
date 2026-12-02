(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var VV = __webpack_require__.u,
        XV = __webpack_require__.e,
        PV = {},
        tV = {};
      __webpack_require__.u = function(XV) {
        return VV(XV) + (PV.hasOwnProperty(XV) ? "?" + PV[XV] : "")
      }, __webpack_require__.e = function(pV) {
        return XV(pV).catch((function(XV) {
          var fV = tV.hasOwnProperty(pV) ? tV[pV] : 4;
          if (fV < 1) {
            var IV = VV(pV);
            if (XV.message = "Loading chunk " + pV + " failed after 4 retries.\n(" + IV + ")", XV.request = IV, PV[pV] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete tV[pV]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === XV.code) {
              var SV = __webpack_require__.miniCssF(pV);
              XV.message = XV.message.replace("Loading chunk", "Loading CSS chunk").replace(IV, SV), XV.request = SV
            }
            throw XV
          }
          return new Promise((function(VV) {
            var XV = 4 - fV + 1;
            setTimeout((function() {
              var XV = "cache-bust=" + Date.now();
              PV[pV] = XV, tV[pV] = fV - 1, VV(__webpack_require__.e(pV))
            }), function(VV) {
              return 500 * Math.pow(2, VV)
            }(XV))
          }))
        }))
      }
    }
  })();

  function VV(VV) {
    return VV instanceof Error ? VV.message : String(VV)
  }
  const XV = ArrayBuffer,
    PV = Uint8Array,
    tV = Uint16Array,
    pV = Int16Array,
    fV = Int32Array,
    IV = (VV, XV, tV) => {
      if (PV.prototype.slice) return PV.prototype.slice.call(VV, XV, tV);
      (null == XV || XV < 0) && (XV = 0), (null == tV || tV > VV.length) && (tV = VV.length);
      const pV = new PV(tV - XV);
      return pV.set(VV.subarray(XV, tV)), pV
    },
    SV = (VV, XV, tV, pV) => {
      if (PV.prototype.fill) return PV.prototype.fill.call(VV, XV, tV, pV);
      for ((null == tV || tV < 0) && (tV = 0), (null == pV || pV > VV.length) && (pV = VV.length); tV < pV; ++tV) VV[tV] = XV;
      return VV
    },
    gV = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    jV = (VV, XV, PV) => {
      const tV = new Error(XV || gV[VV]);
      if (tV.code = VV, Error.captureStackTrace && Error.captureStackTrace(tV, jV), !PV) throw tV;
      return tV
    },
    ZV = (VV, XV, PV) => {
      let tV = 0,
        pV = 0;
      for (; tV < PV; ++tV) pV |= VV[XV++] << (tV << 3);
      return pV
    },
    cV = (VV, XV) => {
      const tV = VV[0] | VV[1] << 8 | VV[2] << 16;
      if (3126568 == tV && 253 == VV[3]) {
        const tV = VV[4],
          pV = tV >> 5 & 1,
          IV = tV >> 2 & 1,
          SV = 3 & tV,
          gV = tV >> 6;
        8 & tV && jV(0);
        let cV = 6 - pV;
        const bV = 3 == SV ? 4 : SV,
          kV = ZV(VV, cV, bV);
        cV += bV;
        const LV = gV ? 1 << gV : pV,
          TV = ZV(VV, cV, LV) + (1 == gV && 256);
        let wV = TV;
        if (!pV) {
          const XV = 1 << 10 + (VV[5] >> 3);
          wV = XV + (XV >> 3) * (7 & VV[5])
        }
        wV > 2145386496 && jV(1);
        const nV = new PV((1 == XV ? TV || wV : XV ? 0 : wV) + 12);
        return nV[0] = 1, nV[4] = 4, nV[8] = 8, {
          b: cV + LV,
          y: 0,
          l: 0,
          d: kV,
          w: XV && 1 != XV ? XV : nV.subarray(12),
          e: wV,
          o: new fV(nV.buffer, 0, 3),
          u: TV,
          c: IV,
          m: Math.min(131072, wV)
        }
      }
      if (25481893 == (tV >> 4 | VV[3] << 20)) return 8 + (((pV = VV)[IV = 4] | pV[IV + 1] << 8 | pV[IV + 2] << 16 | pV[IV + 3] << 24) >>> 0);
      var pV, IV;
      jV(0)
    },
    bV = VV => {
      let XV = 0;
      for (; 1 << XV <= VV; ++XV);
      return XV - 1
    },
    kV = (VV, fV, IV) => {
      let SV = 4 + (fV << 3);
      const gV = 5 + (15 & VV[fV]);
      gV > IV && jV(3);
      const ZV = 1 << gV;
      let cV = ZV,
        kV = -1,
        LV = -1,
        TV = -1,
        wV = ZV;
      const nV = new XV(512 + (ZV << 2)),
        eV = new pV(nV, 0, 256),
        sV = new tV(nV, 0, 256),
        YV = new tV(nV, 512, ZV),
        UV = 512 + (ZV << 1),
        CV = new PV(nV, UV, ZV),
        lV = new PV(nV, UV + ZV);
      for (; kV < 255 && cV > 0;) {
        const XV = bV(cV + 1),
          PV = SV >> 3,
          tV = (1 << XV + 1) - 1;
        let pV = (VV[PV] | VV[PV + 1] << 8 | VV[PV + 2] << 16) >> (7 & SV) & tV;
        const fV = (1 << XV) - 1,
          IV = tV - cV - 1,
          gV = pV & fV;
        if (gV < IV ? (SV += XV, pV = gV) : (SV += XV + 1, pV > fV && (pV -= IV)), eV[++kV] = --pV, -1 == pV ? (cV += pV, CV[--wV] = kV) : cV -= pV, !pV)
          do {
            const XV = SV >> 3;
            LV = (VV[XV] | VV[XV + 1] << 8) >> (7 & SV) & 3, SV += 2, kV += LV
          } while (3 == LV)
      }(kV > 255 || cV) && jV(0);
      let EV = 0;
      const OV = (ZV >> 1) + (ZV >> 3) + 3,
        FV = ZV - 1;
      for (let XV = 0; XV <= kV; ++XV) {
        const VV = eV[XV];
        if (VV < 1) sV[XV] = -VV;
        else
          for (TV = 0; TV < VV; ++TV) {
            CV[EV] = XV;
            do {
              EV = EV + OV & FV
            } while (EV >= wV)
          }
      }
      for (EV && jV(0), TV = 0; TV < ZV; ++TV) {
        const VV = sV[CV[TV]]++,
          XV = lV[TV] = gV - bV(VV);
        YV[TV] = (VV << XV) - ZV
      }
      return [SV + 7 >> 3, {
        b: gV,
        s: CV,
        n: lV,
        t: YV
      }]
    },
    LV = kV(new PV([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    TV = kV(new PV([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    wV = kV(new PV([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    nV = (VV, XV) => {
      const PV = VV.length,
        tV = new fV(PV);
      for (let pV = 0; pV < PV; ++pV) tV[pV] = XV, XV += 1 << VV[pV];
      return tV
    },
    eV = new PV(new fV([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    sV = nV(eV, 0),
    YV = new PV(new fV([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    UV = nV(YV, 3),
    CV = (VV, XV, PV) => {
      const tV = VV.length,
        pV = XV.length,
        fV = VV[tV - 1],
        IV = (1 << PV.b) - 1,
        SV = -PV.b;
      fV || jV(0);
      let gV = 0,
        ZV = PV.b,
        cV = (tV << 3) - 8 + bV(fV) - ZV,
        kV = -1;
      for (; cV > SV && kV < pV;) {
        const tV = cV >> 3;
        gV = (gV << ZV | (VV[tV] | VV[tV + 1] << 8 | VV[tV + 2] << 16) >> (7 & cV)) & IV, XV[++kV] = PV.s[gV], cV -= ZV = PV.n[gV]
      }
      cV == SV && kV + 1 == pV || jV(0)
    },
    lV = (VV, XV, PV) => {
      let tV = 6;
      const pV = XV.length + 3 >> 2,
        fV = pV << 1,
        IV = pV + fV;
      CV(VV.subarray(tV, tV += VV[0] | VV[1] << 8), XV.subarray(0, pV), PV), CV(VV.subarray(tV, tV += VV[2] | VV[3] << 8), XV.subarray(pV, fV), PV), CV(VV.subarray(tV, tV += VV[4] | VV[5] << 8), XV.subarray(fV, IV), PV), CV(VV.subarray(tV), XV.subarray(IV), PV)
    },
    EV = (VV, XV, pV) => {
      let fV = XV.b;
      const gV = VV[fV],
        ZV = gV >> 1 & 3;
      XV.l = 1 & gV;
      const cV = gV >> 3 | VV[fV + 1] << 5 | VV[fV + 2] << 13,
        nV = (fV += 3) + cV;
      if (1 == ZV) {
        if (fV >= VV.length) return;
        return XV.b = fV + 1, pV ? (SV(pV, VV[fV], XV.y, XV.y += cV), pV) : SV(new PV(cV), VV[fV])
      }
      if (!(nV > VV.length)) {
        if (0 == ZV) return XV.b = nV, pV ? (pV.set(VV.subarray(fV, nV), XV.y), XV.y += cV, pV) : IV(VV, fV, nV);
        if (2 == ZV) {
          const gV = VV[fV],
            ZV = 3 & gV,
            cV = gV >> 2 & 3;
          let EV = gV >> 4,
            OV = 0,
            FV = 0;
          ZV < 2 ? 1 & cV ? EV |= VV[++fV] << 4 | (2 & cV && VV[++fV] << 12) : EV = gV >> 3 : (FV = cV, cV < 2 ? (EV |= (63 & VV[++fV]) << 4, OV = VV[fV] >> 6 | VV[++fV] << 2) : 2 == cV ? (EV |= VV[++fV] << 4 | (3 & VV[++fV]) << 12, OV = VV[fV] >> 2 | VV[++fV] << 6) : (EV |= VV[++fV] << 4 | (63 & VV[++fV]) << 12, OV = VV[fV] >> 6 | VV[++fV] << 2 | VV[++fV] << 10)), ++fV;
          let KV = pV ? pV.subarray(XV.y, XV.y + XV.m) : new PV(XV.m),
            rV = KV.length - EV;
          if (rV < 0 && jV(0), 0 == ZV) KV.set(VV.subarray(fV, fV += EV), rV);
          else if (1 == ZV) SV(KV, VV[fV++], rV);
          else {
            let pV = XV.h;
            if (2 == ZV) {
              const IV = ((VV, XV) => {
                let pV = 0,
                  fV = -1;
                const IV = new PV(292),
                  gV = VV[XV],
                  ZV = IV.subarray(0, 256),
                  cV = IV.subarray(256, 268),
                  LV = new tV(IV.buffer, 268);
                if (gV < 128) {
                  const [PV, tV] = kV(VV, XV + 1, 6), pV = PV << 3, IV = VV[XV += gV];
                  IV || jV(0);
                  let SV = 0,
                    cV = 0,
                    LV = tV.b,
                    TV = LV,
                    wV = (++XV << 3) - 8 + bV(IV);
                  for (; fV > 254 && jV(0), wV -= LV, !(wV < pV);) {
                    let XV = wV >> 3;
                    if (SV += (VV[XV] | VV[XV + 1] << 8) >> (7 & wV) & (1 << LV) - 1, ZV[++fV] = tV.s[SV], wV -= TV, wV < pV) break;
                    XV = wV >> 3, cV += (VV[XV] | VV[XV + 1] << 8) >> (7 & wV) & (1 << TV) - 1, ZV[++fV] = tV.s[cV], LV = tV.n[SV], SV = tV.t[SV], TV = tV.n[cV], cV = tV.t[cV]
                  }++fV > 255 && jV(0)
                } else {
                  for (fV = gV - 127; pV < fV; pV += 2) {
                    const PV = VV[++XV];
                    ZV[pV] = PV >> 4, ZV[pV + 1] = 15 & PV
                  }++XV
                }
                let TV = 0;
                for (pV = 0; pV < fV; ++pV) {
                  const VV = ZV[pV];
                  VV > 11 && jV(0), TV += VV && 1 << VV - 1
                }
                const wV = bV(TV) + 1,
                  nV = 1 << wV,
                  eV = nV - TV;
                for (eV & eV - 1 && jV(0), ZV[fV++] = bV(eV) + 1, pV = 0; pV < fV; ++pV) {
                  const VV = ZV[pV];
                  ++cV[ZV[pV] = VV && wV + 1 - VV]
                }
                const sV = new PV(nV << 1),
                  YV = sV.subarray(0, nV),
                  UV = sV.subarray(nV);
                for (LV[wV] = 0, pV = wV; pV > 0; --pV) {
                  const VV = LV[pV];
                  SV(UV, pV, VV, LV[pV - 1] = VV + cV[pV] * (1 << wV - pV))
                }
                for (LV[0] != nV && jV(0), pV = 0; pV < fV; ++pV) {
                  const VV = ZV[pV];
                  if (VV) {
                    const XV = LV[VV];
                    SV(YV, pV, XV, LV[VV] = XV + (1 << wV - VV))
                  }
                }
                return [XV, {
                  n: UV,
                  b: wV,
                  s: YV
                }]
              })(VV, fV);
              OV += fV - (fV = IV[0]), XV.h = pV = IV[1]
            } else pV || jV(0);
            (FV ? lV : CV)(VV.subarray(fV, fV += OV), KV.subarray(rV), pV)
          }
          let WV = VV[fV++];
          if (WV) {
            255 == WV ? WV = 32512 + (VV[fV++] | VV[fV++] << 8) : WV > 127 && (WV = WV - 128 << 8 | VV[fV++]);
            const SV = VV[fV++];
            3 & SV && jV(0);
            const gV = [TV, wV, LV];
            for (let pV = 2; pV > -1; --pV) {
              const IV = SV >> 2 + (pV << 1) & 3;
              if (1 == IV) {
                const XV = new PV([0, 0, VV[fV++]]);
                gV[pV] = {
                  s: XV.subarray(2, 3),
                  n: XV.subarray(0, 1),
                  t: new tV(XV.buffer, 0, 1),
                  b: 0
                }
              } else 2 == IV ? [fV, gV[pV]] = kV(VV, fV, 9 - (1 & pV)) : 3 == IV && (XV.t || jV(0), gV[pV] = XV.t[pV])
            }
            const [ZV, cV, CV] = XV.t = gV, lV = VV[nV - 1];
            lV || jV(0);
            let EV = (nV << 3) - 8 + bV(lV) - CV.b,
              OV = EV >> 3,
              FV = 0,
              dV = (VV[OV] | VV[OV + 1] << 8) >> (7 & EV) & (1 << CV.b) - 1;
            OV = (EV -= cV.b) >> 3;
            let aV = (VV[OV] | VV[OV + 1] << 8) >> (7 & EV) & (1 << cV.b) - 1;
            OV = (EV -= ZV.b) >> 3;
            let iV = (VV[OV] | VV[OV + 1] << 8) >> (7 & EV) & (1 << ZV.b) - 1;
            for (++WV; --WV;) {
              const PV = CV.s[dV],
                tV = CV.n[dV],
                pV = ZV.s[iV],
                fV = ZV.n[iV],
                IV = cV.s[aV],
                SV = cV.n[aV];
              OV = (EV -= IV) >> 3;
              const gV = 1 << IV;
              let bV = gV + ((VV[OV] | VV[OV + 1] << 8 | VV[OV + 2] << 16 | VV[OV + 3] << 24) >>> (7 & EV) & gV - 1);
              OV = (EV -= YV[pV]) >> 3;
              let kV = UV[pV] + ((VV[OV] | VV[OV + 1] << 8 | VV[OV + 2] << 16) >> (7 & EV) & (1 << YV[pV]) - 1);
              OV = (EV -= eV[PV]) >> 3;
              const LV = sV[PV] + ((VV[OV] | VV[OV + 1] << 8 | VV[OV + 2] << 16) >> (7 & EV) & (1 << eV[PV]) - 1);
              if ((EV < 0 || rV + LV > KV.length || FV + LV + kV > KV.length) && jV(0), OV = (EV -= tV) >> 3, dV = CV.t[dV] + ((VV[OV] | VV[OV + 1] << 8) >> (7 & EV) & (1 << tV) - 1), OV = (EV -= fV) >> 3, iV = ZV.t[iV] + ((VV[OV] | VV[OV + 1] << 8) >> (7 & EV) & (1 << fV) - 1), OV = (EV -= SV) >> 3, aV = cV.t[aV] + ((VV[OV] | VV[OV + 1] << 8) >> (7 & EV) & (1 << SV) - 1), bV > 3) XV.o[2] = XV.o[1], XV.o[1] = XV.o[0], XV.o[0] = bV -= 3;
              else {
                const VV = bV - (0 != LV);
                VV ? (bV = 3 == VV ? XV.o[0] - 1 : XV.o[VV], VV > 1 && (XV.o[2] = XV.o[1]), XV.o[1] = XV.o[0], XV.o[0] = bV) : bV = XV.o[0]
              }
              for (let VV = 0; VV < LV; ++VV) KV[FV + VV] = KV[rV + VV];
              FV += LV, rV += LV;
              let TV = FV - bV;
              if (TV < 0) {
                let VV = -TV;
                const PV = XV.e + TV;
                PV < 0 && jV(4), VV > kV && (VV = kV);
                for (let tV = 0; tV < VV; ++tV) KV[FV + tV] = XV.w[PV + tV];
                FV += VV, kV -= VV, TV = 0
              }
              for (let VV = 0; VV < kV; ++VV) KV[FV + VV] = KV[TV + VV];
              FV += kV
            }
            if (FV != rV)
              for (; rV < KV.length;) KV[FV++] = KV[rV++];
            else FV = KV.length;
            pV ? XV.y += FV : KV = IV(KV, 0, FV)
          } else if (pV) {
            if (XV.y += EV, rV)
              for (let VV = 0; VV < EV; ++VV) KV[VV] = KV[rV + VV]
          } else rV && (KV = IV(KV, rV));
          return XV.b = nV, KV
        }
        jV(2)
      }
    };
  class OV {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    Zg = 0;
    needed = 18;
    size;
    constructor(VV) {
      this.size = VV
    }
    push(VV) {
      if (this.done) return;
      if (this.parts.push(VV), this.Zg += VV.length, this.Zg < this.needed) return;
      const XV = ((VV, XV) => {
        if (1 == VV.length) return VV[0];
        const tV = new PV(XV);
        for (let PV = 0, pV = 0; PV < VV.length; ++PV) {
          const XV = VV[PV];
          tV.set(XV, pV), pV += XV.length
        }
        return tV
      })(this.parts, this.Zg);
      let tV = this.st;
      if (!tV) {
        const VV = cV(XV, new PV(0));
        "number" != typeof VV && VV.u === this.size || jV(0, `not a zstd frame of ${this.size} bytes`), tV = this.st = cV(XV, 1), tV.e = 0, this.output = tV.w
      }
      for (;;) {
        const VV = XV.length - tV.b;
        if (VV < 3) {
          this.needed = 3;
          break
        }
        const PV = XV[tV.b],
          pV = PV >> 1 & 3;
        3 == pV && jV(2);
        const fV = PV >> 3 | XV[tV.b + 1] << 5 | XV[tV.b + 2] << 13;
        fV > tV.m && jV(0), 0 == pV && tV.y + fV > tV.u && jV(0);
        const IV = 1 == pV ? 4 : 3 + fV;
        if (VV < IV) {
          this.needed = IV;
          break
        }
        if (EV(XV, tV, tV.w) || jV(5), tV.e = tV.y, (tV.y > tV.u || tV.l && tV.y != tV.u) && jV(0), tV.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = tV.y;
      const pV = XV.subarray(tV.b);
      this.parts = pV.length ? [pV] : [], this.Zg = pV.length, tV.b = 0
    }
  }
  class FV {
    post;
    href = "";
    jc = null;
    given = 0;
    stopped = !1;
    constructor(VV) {
      this.post = VV
    }
    take(XV) {
      if (!this.stopped) try {
        this.answer(XV)
      } catch (PV) {
        this.stop(PV instanceof RangeError ? `out of memory decoding ${this.href}: ${VV(PV)}` : `${this.href} did not decode: ${VV(PV)}`)
      }
    }
    answer(VV) {
      if (null === this.jc) {
        const [XV, PV] = VV;
        return this.href = XV, void(this.jc = new OV(PV))
      }
      if (null === VV) return void this.stop(`${this.href} ended before its module did`);
      const XV = this.jc;
      XV.push(VV);
      const {
        output: PV,
        decoded: tV
      } = XV;
      if (null !== PV && tV > this.given) {
        const VV = PV.slice(this.given, tV).buffer;
        this.given = tV, this.post(VV, [VV])
      }
      XV.done && this.stop(!0)
    }
    stop(VV) {
      this.stopped = !0, this.post(VV)
    }
  }
  const KV = globalThis.WorkerGlobalScope;
  if (void 0 !== KV && globalThis instanceof KV) {
    const VV = globalThis,
      XV = new FV((function(XV) {
        let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        VV.postMessage(XV, PV)
      }));
    VV.addEventListener("message", (VV => {
      let {
        data: PV
      } = VV;
      XV.take(PV)
    }))
  }
})();