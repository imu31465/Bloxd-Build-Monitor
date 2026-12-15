(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var OO = __webpack_require__.u,
        yO = __webpack_require__.e,
        EO = {},
        kO = {};
      __webpack_require__.u = function(yO) {
        return OO(yO) + (EO.hasOwnProperty(yO) ? "?" + EO[yO] : "")
      }, __webpack_require__.e = function(LO) {
        return yO(LO).catch((function(yO) {
          var zO = kO.hasOwnProperty(LO) ? kO[LO] : 4;
          if (zO < 1) {
            var nO = OO(LO);
            if (yO.message = "Loading chunk " + LO + " failed after 4 retries.\n(" + nO + ")", yO.request = nO, EO[LO] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete kO[LO]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === yO.code) {
              var dO = __webpack_require__.miniCssF(LO);
              yO.message = yO.message.replace("Loading chunk", "Loading CSS chunk").replace(nO, dO), yO.request = dO, "function" === typeof reportError ? reportError(yO) : console.error(yO);
              var BO = [];
              return __webpack_require__.f.j(LO, BO), Promise.all(BO)
            }
            throw yO
          }
          return new Promise((function(OO) {
            var yO = 4 - zO + 1;
            setTimeout((function() {
              var yO = "cache-bust=" + Date.now();
              EO[LO] = yO, kO[LO] = zO - 1, OO(__webpack_require__.e(LO))
            }), function(OO) {
              return 500 * Math.pow(2, OO)
            }(yO))
          }))
        }))
      }
    }
  })();

  function OO(OO) {
    return OO instanceof Error ? OO.message : String(OO)
  }
  const yO = ArrayBuffer,
    EO = Uint8Array,
    kO = Uint16Array,
    LO = Int16Array,
    zO = Int32Array,
    nO = (OO, yO, kO) => {
      if (EO.prototype.slice) return EO.prototype.slice.call(OO, yO, kO);
      (null == yO || yO < 0) && (yO = 0), (null == kO || kO > OO.length) && (kO = OO.length);
      const LO = new EO(kO - yO);
      return LO.set(OO.subarray(yO, kO)), LO
    },
    dO = (OO, yO, kO, LO) => {
      if (EO.prototype.fill) return EO.prototype.fill.call(OO, yO, kO, LO);
      for ((null == kO || kO < 0) && (kO = 0), (null == LO || LO > OO.length) && (LO = OO.length); kO < LO; ++kO) OO[kO] = yO;
      return OO
    },
    BO = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    HO = (OO, yO, EO) => {
      const kO = new Error(yO || BO[OO]);
      if (kO.code = OO, Error.captureStackTrace && Error.captureStackTrace(kO, HO), !EO) throw kO;
      return kO
    },
    QO = (OO, yO, EO) => {
      let kO = 0,
        LO = 0;
      for (; kO < EO; ++kO) LO |= OO[yO++] << (kO << 3);
      return LO
    },
    hO = (OO, yO) => {
      const kO = OO[0] | OO[1] << 8 | OO[2] << 16;
      if (3126568 == kO && 253 == OO[3]) {
        const kO = OO[4],
          LO = kO >> 5 & 1,
          nO = kO >> 2 & 1,
          dO = 3 & kO,
          BO = kO >> 6;
        8 & kO && HO(0);
        let hO = 6 - LO;
        const VO = 3 == dO ? 4 : dO,
          tO = QO(OO, hO, VO);
        hO += VO;
        const gO = BO ? 1 << BO : LO,
          wO = QO(OO, hO, gO) + (1 == BO && 256);
        let bO = wO;
        if (!LO) {
          const yO = 1 << 10 + (OO[5] >> 3);
          bO = yO + (yO >> 3) * (7 & OO[5])
        }
        bO > 2145386496 && HO(1);
        const DO = new EO((1 == yO ? wO || bO : yO ? 0 : bO) + 12);
        return DO[0] = 1, DO[4] = 4, DO[8] = 8, {
          b: hO + gO,
          y: 0,
          l: 0,
          d: tO,
          w: yO && 1 != yO ? yO : DO.subarray(12),
          e: bO,
          o: new zO(DO.buffer, 0, 3),
          u: wO,
          c: nO,
          m: Math.min(131072, bO)
        }
      }
      if (25481893 == (kO >> 4 | OO[3] << 20)) return 8 + (((LO = OO)[nO = 4] | LO[nO + 1] << 8 | LO[nO + 2] << 16 | LO[nO + 3] << 24) >>> 0);
      var LO, nO;
      HO(0)
    },
    VO = OO => {
      let yO = 0;
      for (; 1 << yO <= OO; ++yO);
      return yO - 1
    },
    tO = (OO, zO, nO) => {
      let dO = 4 + (zO << 3);
      const BO = 5 + (15 & OO[zO]);
      BO > nO && HO(3);
      const QO = 1 << BO;
      let hO = QO,
        tO = -1,
        gO = -1,
        wO = -1,
        bO = QO;
      const DO = new yO(512 + (QO << 2)),
        UO = new LO(DO, 0, 256),
        RO = new kO(DO, 0, 256),
        KO = new kO(DO, 512, QO),
        cO = 512 + (QO << 1),
        FO = new EO(DO, cO, QO),
        fO = new EO(DO, cO + QO);
      for (; tO < 255 && hO > 0;) {
        const yO = VO(hO + 1),
          EO = dO >> 3,
          kO = (1 << yO + 1) - 1;
        let LO = (OO[EO] | OO[EO + 1] << 8 | OO[EO + 2] << 16) >> (7 & dO) & kO;
        const zO = (1 << yO) - 1,
          nO = kO - hO - 1,
          BO = LO & zO;
        if (BO < nO ? (dO += yO, LO = BO) : (dO += yO + 1, LO > zO && (LO -= nO)), UO[++tO] = --LO, -1 == LO ? (hO += LO, FO[--bO] = tO) : hO -= LO, !LO)
          do {
            const yO = dO >> 3;
            gO = (OO[yO] | OO[yO + 1] << 8) >> (7 & dO) & 3, dO += 2, tO += gO
          } while (3 == gO)
      }(tO > 255 || hO) && HO(0);
      let GO = 0;
      const ZO = (QO >> 1) + (QO >> 3) + 3,
        vO = QO - 1;
      for (let yO = 0; yO <= tO; ++yO) {
        const OO = UO[yO];
        if (OO < 1) RO[yO] = -OO;
        else
          for (wO = 0; wO < OO; ++wO) {
            FO[GO] = yO;
            do {
              GO = GO + ZO & vO
            } while (GO >= bO)
          }
      }
      for (GO && HO(0), wO = 0; wO < QO; ++wO) {
        const OO = RO[FO[wO]]++,
          yO = fO[wO] = BO - VO(OO);
        KO[wO] = (OO << yO) - QO
      }
      return [dO + 7 >> 3, {
        b: BO,
        s: FO,
        n: fO,
        t: KO
      }]
    },
    gO = tO(new EO([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    wO = tO(new EO([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    bO = tO(new EO([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    DO = (OO, yO) => {
      const EO = OO.length,
        kO = new zO(EO);
      for (let LO = 0; LO < EO; ++LO) kO[LO] = yO, yO += 1 << OO[LO];
      return kO
    },
    UO = new EO(new zO([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    RO = DO(UO, 0),
    KO = new EO(new zO([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    cO = DO(KO, 3),
    FO = (OO, yO, EO) => {
      const kO = OO.length,
        LO = yO.length,
        zO = OO[kO - 1],
        nO = (1 << EO.b) - 1,
        dO = -EO.b;
      zO || HO(0);
      let BO = 0,
        QO = EO.b,
        hO = (kO << 3) - 8 + VO(zO) - QO,
        tO = -1;
      for (; hO > dO && tO < LO;) {
        const kO = hO >> 3;
        BO = (BO << QO | (OO[kO] | OO[kO + 1] << 8 | OO[kO + 2] << 16) >> (7 & hO)) & nO, yO[++tO] = EO.s[BO], hO -= QO = EO.n[BO]
      }
      hO == dO && tO + 1 == LO || HO(0)
    },
    fO = (OO, yO, EO) => {
      let kO = 6;
      const LO = yO.length + 3 >> 2,
        zO = LO << 1,
        nO = LO + zO;
      FO(OO.subarray(kO, kO += OO[0] | OO[1] << 8), yO.subarray(0, LO), EO), FO(OO.subarray(kO, kO += OO[2] | OO[3] << 8), yO.subarray(LO, zO), EO), FO(OO.subarray(kO, kO += OO[4] | OO[5] << 8), yO.subarray(zO, nO), EO), FO(OO.subarray(kO), yO.subarray(nO), EO)
    },
    GO = (OO, yO, LO) => {
      let zO = yO.b;
      const BO = OO[zO],
        QO = BO >> 1 & 3;
      yO.l = 1 & BO;
      const hO = BO >> 3 | OO[zO + 1] << 5 | OO[zO + 2] << 13,
        DO = (zO += 3) + hO;
      if (1 == QO) {
        if (zO >= OO.length) return;
        return yO.b = zO + 1, LO ? (dO(LO, OO[zO], yO.y, yO.y += hO), LO) : dO(new EO(hO), OO[zO])
      }
      if (!(DO > OO.length)) {
        if (0 == QO) return yO.b = DO, LO ? (LO.set(OO.subarray(zO, DO), yO.y), yO.y += hO, LO) : nO(OO, zO, DO);
        if (2 == QO) {
          const BO = OO[zO],
            QO = 3 & BO,
            hO = BO >> 2 & 3;
          let GO = BO >> 4,
            ZO = 0,
            vO = 0;
          QO < 2 ? 1 & hO ? GO |= OO[++zO] << 4 | (2 & hO && OO[++zO] << 12) : GO = BO >> 3 : (vO = hO, hO < 2 ? (GO |= (63 & OO[++zO]) << 4, ZO = OO[zO] >> 6 | OO[++zO] << 2) : 2 == hO ? (GO |= OO[++zO] << 4 | (3 & OO[++zO]) << 12, ZO = OO[zO] >> 2 | OO[++zO] << 6) : (GO |= OO[++zO] << 4 | (63 & OO[++zO]) << 12, ZO = OO[zO] >> 6 | OO[++zO] << 2 | OO[++zO] << 10)), ++zO;
          let JO = LO ? LO.subarray(yO.y, yO.y + yO.m) : new EO(yO.m),
            pO = JO.length - GO;
          if (pO < 0 && HO(0), 0 == QO) JO.set(OO.subarray(zO, zO += GO), pO);
          else if (1 == QO) dO(JO, OO[zO++], pO);
          else {
            let LO = yO.h;
            if (2 == QO) {
              const nO = ((OO, yO) => {
                let LO = 0,
                  zO = -1;
                const nO = new EO(292),
                  BO = OO[yO],
                  QO = nO.subarray(0, 256),
                  hO = nO.subarray(256, 268),
                  gO = new kO(nO.buffer, 268);
                if (BO < 128) {
                  const [EO, kO] = tO(OO, yO + 1, 6), LO = EO << 3, nO = OO[yO += BO];
                  nO || HO(0);
                  let dO = 0,
                    hO = 0,
                    gO = kO.b,
                    wO = gO,
                    bO = (++yO << 3) - 8 + VO(nO);
                  for (; zO > 254 && HO(0), bO -= gO, !(bO < LO);) {
                    let yO = bO >> 3;
                    if (dO += (OO[yO] | OO[yO + 1] << 8) >> (7 & bO) & (1 << gO) - 1, QO[++zO] = kO.s[dO], bO -= wO, bO < LO) break;
                    yO = bO >> 3, hO += (OO[yO] | OO[yO + 1] << 8) >> (7 & bO) & (1 << wO) - 1, QO[++zO] = kO.s[hO], gO = kO.n[dO], dO = kO.t[dO], wO = kO.n[hO], hO = kO.t[hO]
                  }++zO > 255 && HO(0)
                } else {
                  for (zO = BO - 127; LO < zO; LO += 2) {
                    const EO = OO[++yO];
                    QO[LO] = EO >> 4, QO[LO + 1] = 15 & EO
                  }++yO
                }
                let wO = 0;
                for (LO = 0; LO < zO; ++LO) {
                  const OO = QO[LO];
                  OO > 11 && HO(0), wO += OO && 1 << OO - 1
                }
                const bO = VO(wO) + 1,
                  DO = 1 << bO,
                  UO = DO - wO;
                for (UO & UO - 1 && HO(0), QO[zO++] = VO(UO) + 1, LO = 0; LO < zO; ++LO) {
                  const OO = QO[LO];
                  ++hO[QO[LO] = OO && bO + 1 - OO]
                }
                const RO = new EO(DO << 1),
                  KO = RO.subarray(0, DO),
                  cO = RO.subarray(DO);
                for (gO[bO] = 0, LO = bO; LO > 0; --LO) {
                  const OO = gO[LO];
                  dO(cO, LO, OO, gO[LO - 1] = OO + hO[LO] * (1 << bO - LO))
                }
                for (gO[0] != DO && HO(0), LO = 0; LO < zO; ++LO) {
                  const OO = QO[LO];
                  if (OO) {
                    const yO = gO[OO];
                    dO(KO, LO, yO, gO[OO] = yO + (1 << bO - OO))
                  }
                }
                return [yO, {
                  n: cO,
                  b: bO,
                  s: KO
                }]
              })(OO, zO);
              ZO += zO - (zO = nO[0]), yO.h = LO = nO[1]
            } else LO || HO(0);
            (vO ? fO : FO)(OO.subarray(zO, zO += ZO), JO.subarray(pO), LO)
          }
          let mO = OO[zO++];
          if (mO) {
            255 == mO ? mO = 32512 + (OO[zO++] | OO[zO++] << 8) : mO > 127 && (mO = mO - 128 << 8 | OO[zO++]);
            const dO = OO[zO++];
            3 & dO && HO(0);
            const BO = [wO, bO, gO];
            for (let LO = 2; LO > -1; --LO) {
              const nO = dO >> 2 + (LO << 1) & 3;
              if (1 == nO) {
                const yO = new EO([0, 0, OO[zO++]]);
                BO[LO] = {
                  s: yO.subarray(2, 3),
                  n: yO.subarray(0, 1),
                  t: new kO(yO.buffer, 0, 1),
                  b: 0
                }
              } else 2 == nO ? [zO, BO[LO]] = tO(OO, zO, 9 - (1 & LO)) : 3 == nO && (yO.t || HO(0), BO[LO] = yO.t[LO])
            }
            const [QO, hO, FO] = yO.t = BO, fO = OO[DO - 1];
            fO || HO(0);
            let GO = (DO << 3) - 8 + VO(fO) - FO.b,
              ZO = GO >> 3,
              vO = 0,
              jO = (OO[ZO] | OO[ZO + 1] << 8) >> (7 & GO) & (1 << FO.b) - 1;
            ZO = (GO -= hO.b) >> 3;
            let sO = (OO[ZO] | OO[ZO + 1] << 8) >> (7 & GO) & (1 << hO.b) - 1;
            ZO = (GO -= QO.b) >> 3;
            let oO = (OO[ZO] | OO[ZO + 1] << 8) >> (7 & GO) & (1 << QO.b) - 1;
            for (++mO; --mO;) {
              const EO = FO.s[jO],
                kO = FO.n[jO],
                LO = QO.s[oO],
                zO = QO.n[oO],
                nO = hO.s[sO],
                dO = hO.n[sO];
              ZO = (GO -= nO) >> 3;
              const BO = 1 << nO;
              let VO = BO + ((OO[ZO] | OO[ZO + 1] << 8 | OO[ZO + 2] << 16 | OO[ZO + 3] << 24) >>> (7 & GO) & BO - 1);
              ZO = (GO -= KO[LO]) >> 3;
              let tO = cO[LO] + ((OO[ZO] | OO[ZO + 1] << 8 | OO[ZO + 2] << 16) >> (7 & GO) & (1 << KO[LO]) - 1);
              ZO = (GO -= UO[EO]) >> 3;
              const gO = RO[EO] + ((OO[ZO] | OO[ZO + 1] << 8 | OO[ZO + 2] << 16) >> (7 & GO) & (1 << UO[EO]) - 1);
              if ((GO < 0 || pO + gO > JO.length || vO + gO + tO > JO.length) && HO(0), ZO = (GO -= kO) >> 3, jO = FO.t[jO] + ((OO[ZO] | OO[ZO + 1] << 8) >> (7 & GO) & (1 << kO) - 1), ZO = (GO -= zO) >> 3, oO = QO.t[oO] + ((OO[ZO] | OO[ZO + 1] << 8) >> (7 & GO) & (1 << zO) - 1), ZO = (GO -= dO) >> 3, sO = hO.t[sO] + ((OO[ZO] | OO[ZO + 1] << 8) >> (7 & GO) & (1 << dO) - 1), VO > 3) yO.o[2] = yO.o[1], yO.o[1] = yO.o[0], yO.o[0] = VO -= 3;
              else {
                const OO = VO - (0 != gO);
                OO ? (VO = 3 == OO ? yO.o[0] - 1 : yO.o[OO], OO > 1 && (yO.o[2] = yO.o[1]), yO.o[1] = yO.o[0], yO.o[0] = VO) : VO = yO.o[0]
              }
              for (let OO = 0; OO < gO; ++OO) JO[vO + OO] = JO[pO + OO];
              vO += gO, pO += gO;
              let wO = vO - VO;
              if (wO < 0) {
                let OO = -wO;
                const EO = yO.e + wO;
                EO < 0 && HO(4), OO > tO && (OO = tO);
                for (let kO = 0; kO < OO; ++kO) JO[vO + kO] = yO.w[EO + kO];
                vO += OO, tO -= OO, wO = 0
              }
              for (let OO = 0; OO < tO; ++OO) JO[vO + OO] = JO[wO + OO];
              vO += tO
            }
            if (vO != pO)
              for (; pO < JO.length;) JO[vO++] = JO[pO++];
            else vO = JO.length;
            LO ? yO.y += vO : JO = nO(JO, 0, vO)
          } else if (LO) {
            if (yO.y += GO, pO)
              for (let OO = 0; OO < GO; ++OO) JO[OO] = JO[pO + OO]
          } else pO && (JO = nO(JO, pO));
          return yO.b = DO, JO
        }
        HO(2)
      }
    };
  class ZO {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(OO) {
      this.size = OO
    }
    push(OO) {
      if (this.done) return;
      if (this.parts.push(OO), this.held += OO.length, this.held < this.needed) return;
      const yO = ((OO, yO) => {
        if (1 == OO.length) return OO[0];
        const kO = new EO(yO);
        for (let EO = 0, LO = 0; EO < OO.length; ++EO) {
          const yO = OO[EO];
          kO.set(yO, LO), LO += yO.length
        }
        return kO
      })(this.parts, this.held);
      let kO = this.st;
      if (!kO) {
        const OO = hO(yO, new EO(0));
        "number" != typeof OO && OO.u === this.size || HO(0, `not a zstd frame of ${this.size} bytes`), kO = this.st = hO(yO, 1), kO.e = 0, this.output = kO.w
      }
      for (;;) {
        const OO = yO.length - kO.b;
        if (OO < 3) {
          this.needed = 3;
          break
        }
        const EO = yO[kO.b],
          LO = EO >> 1 & 3;
        3 == LO && HO(2);
        const zO = EO >> 3 | yO[kO.b + 1] << 5 | yO[kO.b + 2] << 13;
        zO > kO.m && HO(0), 0 == LO && kO.y + zO > kO.u && HO(0);
        const nO = 1 == LO ? 4 : 3 + zO;
        if (OO < nO) {
          this.needed = nO;
          break
        }
        if (GO(yO, kO, kO.w) || HO(5), kO.e = kO.y, (kO.y > kO.u || kO.l && kO.y != kO.u) && HO(0), kO.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = kO.y;
      const LO = yO.subarray(kO.b);
      this.parts = LO.length ? [LO] : [], this.held = LO.length, kO.b = 0
    }
  }
  class vO {
    post;
    href = "";
    Uh = null;
    given = 0;
    stopped = !1;
    constructor(OO) {
      this.post = OO
    }
    take(yO) {
      if (!this.stopped) try {
        this.answer(yO)
      } catch (EO) {
        this.stop(EO instanceof RangeError ? `out of memory decoding ${this.href}: ${OO(EO)}` : `${this.href} did not decode: ${OO(EO)}`)
      }
    }
    answer(OO) {
      if (null === this.Uh) {
        const [yO, EO] = OO;
        return this.href = yO, void(this.Uh = new ZO(EO))
      }
      if (null === OO) return void this.stop(`${this.href} ended before its module did`);
      const yO = this.Uh;
      yO.push(OO);
      const {
        output: EO,
        decoded: kO
      } = yO;
      if (null !== EO && kO > this.given) {
        const OO = EO.slice(this.given, kO).buffer;
        this.given = kO, this.post(OO, [OO])
      }
      yO.done && this.stop(!0)
    }
    stop(OO) {
      this.stopped = !0, this.post(OO)
    }
  }
  const JO = globalThis.WorkerGlobalScope;
  if (void 0 !== JO && globalThis instanceof JO) {
    const OO = globalThis,
      yO = new vO((function(yO) {
        let EO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        OO.postMessage(yO, EO)
      }));
    OO.addEventListener("message", (OO => {
      let {
        data: EO
      } = OO;
      yO.take(EO)
    }))
  }
})();