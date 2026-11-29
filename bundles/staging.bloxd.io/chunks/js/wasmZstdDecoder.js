(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var XX = __webpack_require__.u,
        RX = __webpack_require__.e,
        CX = {},
        fX = {};
      __webpack_require__.u = function(RX) {
        return XX(RX) + (CX.hasOwnProperty(RX) ? "?" + CX[RX] : "")
      }, __webpack_require__.e = function(aX) {
        return RX(aX).catch((function(RX) {
          var nX = fX.hasOwnProperty(aX) ? fX[aX] : 4;
          if (nX < 1) {
            var AX = XX(aX);
            if (RX.message = "Loading chunk " + aX + " failed after 4 retries.\n(" + AX + ")", RX.request = AX, CX[aX] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete fX[aX]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === RX.code) {
              var oX = __webpack_require__.miniCssF(aX);
              RX.message = RX.message.replace("Loading chunk", "Loading CSS chunk").replace(AX, oX), RX.request = oX
            }
            throw RX
          }
          return new Promise((function(XX) {
            var RX = 4 - nX + 1;
            setTimeout((function() {
              var RX = "cache-bust=" + Date.now();
              CX[aX] = RX, fX[aX] = nX - 1, XX(__webpack_require__.e(aX))
            }), function(XX) {
              return 500 * Math.pow(2, XX)
            }(RX))
          }))
        }))
      }
    }
  })();

  function XX(XX) {
    return XX instanceof Error ? XX.message : String(XX)
  }
  const RX = ArrayBuffer,
    CX = Uint8Array,
    fX = Uint16Array,
    aX = Int16Array,
    nX = Int32Array,
    AX = (XX, RX, fX) => {
      if (CX.prototype.slice) return CX.prototype.slice.call(XX, RX, fX);
      (null == RX || RX < 0) && (RX = 0), (null == fX || fX > XX.length) && (fX = XX.length);
      const aX = new CX(fX - RX);
      return aX.set(XX.subarray(RX, fX)), aX
    },
    oX = (XX, RX, fX, aX) => {
      if (CX.prototype.fill) return CX.prototype.fill.call(XX, RX, fX, aX);
      for ((null == fX || fX < 0) && (fX = 0), (null == aX || aX > XX.length) && (aX = XX.length); fX < aX; ++fX) XX[fX] = RX;
      return XX
    },
    iX = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    LX = (XX, RX, CX) => {
      const fX = new Error(RX || iX[XX]);
      if (fX.code = XX, Error.captureStackTrace && Error.captureStackTrace(fX, LX), !CX) throw fX;
      return fX
    },
    cX = (XX, RX, CX) => {
      let fX = 0,
        aX = 0;
      for (; fX < CX; ++fX) aX |= XX[RX++] << (fX << 3);
      return aX
    },
    dX = (XX, RX) => {
      const fX = XX[0] | XX[1] << 8 | XX[2] << 16;
      if (3126568 == fX && 253 == XX[3]) {
        const fX = XX[4],
          aX = fX >> 5 & 1,
          AX = fX >> 2 & 1,
          oX = 3 & fX,
          iX = fX >> 6;
        8 & fX && LX(0);
        let dX = 6 - aX;
        const hX = 3 == oX ? 4 : oX,
          PX = cX(XX, dX, hX);
        dX += hX;
        const GX = iX ? 1 << iX : aX,
          NX = cX(XX, dX, GX) + (1 == iX && 256);
        let eX = NX;
        if (!aX) {
          const RX = 1 << 10 + (XX[5] >> 3);
          eX = RX + (RX >> 3) * (7 & XX[5])
        }
        eX > 2145386496 && LX(1);
        const bX = new CX((1 == RX ? NX || eX : RX ? 0 : eX) + 12);
        return bX[0] = 1, bX[4] = 4, bX[8] = 8, {
          b: dX + GX,
          y: 0,
          l: 0,
          d: PX,
          w: RX && 1 != RX ? RX : bX.subarray(12),
          e: eX,
          o: new nX(bX.buffer, 0, 3),
          u: NX,
          c: AX,
          m: Math.min(131072, eX)
        }
      }
      if (25481893 == (fX >> 4 | XX[3] << 20)) return 8 + (((aX = XX)[AX = 4] | aX[AX + 1] << 8 | aX[AX + 2] << 16 | aX[AX + 3] << 24) >>> 0);
      var aX, AX;
      LX(0)
    },
    hX = XX => {
      let RX = 0;
      for (; 1 << RX <= XX; ++RX);
      return RX - 1
    },
    PX = (XX, nX, AX) => {
      let oX = 4 + (nX << 3);
      const iX = 5 + (15 & XX[nX]);
      iX > AX && LX(3);
      const cX = 1 << iX;
      let dX = cX,
        PX = -1,
        GX = -1,
        NX = -1,
        eX = cX;
      const bX = new RX(512 + (cX << 2)),
        QX = new aX(bX, 0, 256),
        TX = new fX(bX, 0, 256),
        uX = new fX(bX, 512, cX),
        jX = 512 + (cX << 1),
        SX = new CX(bX, jX, cX),
        zX = new CX(bX, jX + cX);
      for (; PX < 255 && dX > 0;) {
        const RX = hX(dX + 1),
          CX = oX >> 3,
          fX = (1 << RX + 1) - 1;
        let aX = (XX[CX] | XX[CX + 1] << 8 | XX[CX + 2] << 16) >> (7 & oX) & fX;
        const nX = (1 << RX) - 1,
          AX = fX - dX - 1,
          iX = aX & nX;
        if (iX < AX ? (oX += RX, aX = iX) : (oX += RX + 1, aX > nX && (aX -= AX)), QX[++PX] = --aX, -1 == aX ? (dX += aX, SX[--eX] = PX) : dX -= aX, !aX)
          do {
            const RX = oX >> 3;
            GX = (XX[RX] | XX[RX + 1] << 8) >> (7 & oX) & 3, oX += 2, PX += GX
          } while (3 == GX)
      }(PX > 255 || dX) && LX(0);
      let WX = 0;
      const ZX = (cX >> 1) + (cX >> 3) + 3,
        JX = cX - 1;
      for (let RX = 0; RX <= PX; ++RX) {
        const XX = QX[RX];
        if (XX < 1) TX[RX] = -XX;
        else
          for (NX = 0; NX < XX; ++NX) {
            SX[WX] = RX;
            do {
              WX = WX + ZX & JX
            } while (WX >= eX)
          }
      }
      for (WX && LX(0), NX = 0; NX < cX; ++NX) {
        const XX = TX[SX[NX]]++,
          RX = zX[NX] = iX - hX(XX);
        uX[NX] = (XX << RX) - cX
      }
      return [oX + 7 >> 3, {
        b: iX,
        s: SX,
        n: zX,
        t: uX
      }]
    },
    GX = PX(new CX([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    NX = PX(new CX([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    eX = PX(new CX([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    bX = (XX, RX) => {
      const CX = XX.length,
        fX = new nX(CX);
      for (let aX = 0; aX < CX; ++aX) fX[aX] = RX, RX += 1 << XX[aX];
      return fX
    },
    QX = new CX(new nX([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    TX = bX(QX, 0),
    uX = new CX(new nX([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    jX = bX(uX, 3),
    SX = (XX, RX, CX) => {
      const fX = XX.length,
        aX = RX.length,
        nX = XX[fX - 1],
        AX = (1 << CX.b) - 1,
        oX = -CX.b;
      nX || LX(0);
      let iX = 0,
        cX = CX.b,
        dX = (fX << 3) - 8 + hX(nX) - cX,
        PX = -1;
      for (; dX > oX && PX < aX;) {
        const fX = dX >> 3;
        iX = (iX << cX | (XX[fX] | XX[fX + 1] << 8 | XX[fX + 2] << 16) >> (7 & dX)) & AX, RX[++PX] = CX.s[iX], dX -= cX = CX.n[iX]
      }
      dX == oX && PX + 1 == aX || LX(0)
    },
    zX = (XX, RX, CX) => {
      let fX = 6;
      const aX = RX.length + 3 >> 2,
        nX = aX << 1,
        AX = aX + nX;
      SX(XX.subarray(fX, fX += XX[0] | XX[1] << 8), RX.subarray(0, aX), CX), SX(XX.subarray(fX, fX += XX[2] | XX[3] << 8), RX.subarray(aX, nX), CX), SX(XX.subarray(fX, fX += XX[4] | XX[5] << 8), RX.subarray(nX, AX), CX), SX(XX.subarray(fX), RX.subarray(AX), CX)
    },
    WX = (XX, RX, aX) => {
      let nX = RX.b;
      const iX = XX[nX],
        cX = iX >> 1 & 3;
      RX.l = 1 & iX;
      const dX = iX >> 3 | XX[nX + 1] << 5 | XX[nX + 2] << 13,
        bX = (nX += 3) + dX;
      if (1 == cX) {
        if (nX >= XX.length) return;
        return RX.b = nX + 1, aX ? (oX(aX, XX[nX], RX.y, RX.y += dX), aX) : oX(new CX(dX), XX[nX])
      }
      if (!(bX > XX.length)) {
        if (0 == cX) return RX.b = bX, aX ? (aX.set(XX.subarray(nX, bX), RX.y), RX.y += dX, aX) : AX(XX, nX, bX);
        if (2 == cX) {
          const iX = XX[nX],
            cX = 3 & iX,
            dX = iX >> 2 & 3;
          let WX = iX >> 4,
            ZX = 0,
            JX = 0;
          cX < 2 ? 1 & dX ? WX |= XX[++nX] << 4 | (2 & dX && XX[++nX] << 12) : WX = iX >> 3 : (JX = dX, dX < 2 ? (WX |= (63 & XX[++nX]) << 4, ZX = XX[nX] >> 6 | XX[++nX] << 2) : 2 == dX ? (WX |= XX[++nX] << 4 | (3 & XX[++nX]) << 12, ZX = XX[nX] >> 2 | XX[++nX] << 6) : (WX |= XX[++nX] << 4 | (63 & XX[++nX]) << 12, ZX = XX[nX] >> 6 | XX[++nX] << 2 | XX[++nX] << 10)), ++nX;
          let pX = aX ? aX.subarray(RX.y, RX.y + RX.m) : new CX(RX.m),
            BX = pX.length - WX;
          if (BX < 0 && LX(0), 0 == cX) pX.set(XX.subarray(nX, nX += WX), BX);
          else if (1 == cX) oX(pX, XX[nX++], BX);
          else {
            let aX = RX.h;
            if (2 == cX) {
              const AX = ((XX, RX) => {
                let aX = 0,
                  nX = -1;
                const AX = new CX(292),
                  iX = XX[RX],
                  cX = AX.subarray(0, 256),
                  dX = AX.subarray(256, 268),
                  GX = new fX(AX.buffer, 268);
                if (iX < 128) {
                  const [CX, fX] = PX(XX, RX + 1, 6), aX = CX << 3, AX = XX[RX += iX];
                  AX || LX(0);
                  let oX = 0,
                    dX = 0,
                    GX = fX.b,
                    NX = GX,
                    eX = (++RX << 3) - 8 + hX(AX);
                  for (; nX > 254 && LX(0), eX -= GX, !(eX < aX);) {
                    let RX = eX >> 3;
                    if (oX += (XX[RX] | XX[RX + 1] << 8) >> (7 & eX) & (1 << GX) - 1, cX[++nX] = fX.s[oX], eX -= NX, eX < aX) break;
                    RX = eX >> 3, dX += (XX[RX] | XX[RX + 1] << 8) >> (7 & eX) & (1 << NX) - 1, cX[++nX] = fX.s[dX], GX = fX.n[oX], oX = fX.t[oX], NX = fX.n[dX], dX = fX.t[dX]
                  }++nX > 255 && LX(0)
                } else {
                  for (nX = iX - 127; aX < nX; aX += 2) {
                    const CX = XX[++RX];
                    cX[aX] = CX >> 4, cX[aX + 1] = 15 & CX
                  }++RX
                }
                let NX = 0;
                for (aX = 0; aX < nX; ++aX) {
                  const XX = cX[aX];
                  XX > 11 && LX(0), NX += XX && 1 << XX - 1
                }
                const eX = hX(NX) + 1,
                  bX = 1 << eX,
                  QX = bX - NX;
                for (QX & QX - 1 && LX(0), cX[nX++] = hX(QX) + 1, aX = 0; aX < nX; ++aX) {
                  const XX = cX[aX];
                  ++dX[cX[aX] = XX && eX + 1 - XX]
                }
                const TX = new CX(bX << 1),
                  uX = TX.subarray(0, bX),
                  jX = TX.subarray(bX);
                for (GX[eX] = 0, aX = eX; aX > 0; --aX) {
                  const XX = GX[aX];
                  oX(jX, aX, XX, GX[aX - 1] = XX + dX[aX] * (1 << eX - aX))
                }
                for (GX[0] != bX && LX(0), aX = 0; aX < nX; ++aX) {
                  const XX = cX[aX];
                  if (XX) {
                    const RX = GX[XX];
                    oX(uX, aX, RX, GX[XX] = RX + (1 << eX - XX))
                  }
                }
                return [RX, {
                  n: jX,
                  b: eX,
                  s: uX
                }]
              })(XX, nX);
              ZX += nX - (nX = AX[0]), RX.h = aX = AX[1]
            } else aX || LX(0);
            (JX ? zX : SX)(XX.subarray(nX, nX += ZX), pX.subarray(BX), aX)
          }
          let VX = XX[nX++];
          if (VX) {
            255 == VX ? VX = 32512 + (XX[nX++] | XX[nX++] << 8) : VX > 127 && (VX = VX - 128 << 8 | XX[nX++]);
            const oX = XX[nX++];
            3 & oX && LX(0);
            const iX = [NX, eX, GX];
            for (let aX = 2; aX > -1; --aX) {
              const AX = oX >> 2 + (aX << 1) & 3;
              if (1 == AX) {
                const RX = new CX([0, 0, XX[nX++]]);
                iX[aX] = {
                  s: RX.subarray(2, 3),
                  n: RX.subarray(0, 1),
                  t: new fX(RX.buffer, 0, 1),
                  b: 0
                }
              } else 2 == AX ? [nX, iX[aX]] = PX(XX, nX, 9 - (1 & aX)) : 3 == AX && (RX.t || LX(0), iX[aX] = RX.t[aX])
            }
            const [cX, dX, SX] = RX.t = iX, zX = XX[bX - 1];
            zX || LX(0);
            let WX = (bX << 3) - 8 + hX(zX) - SX.b,
              ZX = WX >> 3,
              JX = 0,
              MX = (XX[ZX] | XX[ZX + 1] << 8) >> (7 & WX) & (1 << SX.b) - 1;
            ZX = (WX -= dX.b) >> 3;
            let UX = (XX[ZX] | XX[ZX + 1] << 8) >> (7 & WX) & (1 << dX.b) - 1;
            ZX = (WX -= cX.b) >> 3;
            let FX = (XX[ZX] | XX[ZX + 1] << 8) >> (7 & WX) & (1 << cX.b) - 1;
            for (++VX; --VX;) {
              const CX = SX.s[MX],
                fX = SX.n[MX],
                aX = cX.s[FX],
                nX = cX.n[FX],
                AX = dX.s[UX],
                oX = dX.n[UX];
              ZX = (WX -= AX) >> 3;
              const iX = 1 << AX;
              let hX = iX + ((XX[ZX] | XX[ZX + 1] << 8 | XX[ZX + 2] << 16 | XX[ZX + 3] << 24) >>> (7 & WX) & iX - 1);
              ZX = (WX -= uX[aX]) >> 3;
              let PX = jX[aX] + ((XX[ZX] | XX[ZX + 1] << 8 | XX[ZX + 2] << 16) >> (7 & WX) & (1 << uX[aX]) - 1);
              ZX = (WX -= QX[CX]) >> 3;
              const GX = TX[CX] + ((XX[ZX] | XX[ZX + 1] << 8 | XX[ZX + 2] << 16) >> (7 & WX) & (1 << QX[CX]) - 1);
              if ((WX < 0 || BX + GX > pX.length || JX + GX + PX > pX.length) && LX(0), ZX = (WX -= fX) >> 3, MX = SX.t[MX] + ((XX[ZX] | XX[ZX + 1] << 8) >> (7 & WX) & (1 << fX) - 1), ZX = (WX -= nX) >> 3, FX = cX.t[FX] + ((XX[ZX] | XX[ZX + 1] << 8) >> (7 & WX) & (1 << nX) - 1), ZX = (WX -= oX) >> 3, UX = dX.t[UX] + ((XX[ZX] | XX[ZX + 1] << 8) >> (7 & WX) & (1 << oX) - 1), hX > 3) RX.o[2] = RX.o[1], RX.o[1] = RX.o[0], RX.o[0] = hX -= 3;
              else {
                const XX = hX - (0 != GX);
                XX ? (hX = 3 == XX ? RX.o[0] - 1 : RX.o[XX], XX > 1 && (RX.o[2] = RX.o[1]), RX.o[1] = RX.o[0], RX.o[0] = hX) : hX = RX.o[0]
              }
              for (let XX = 0; XX < GX; ++XX) pX[JX + XX] = pX[BX + XX];
              JX += GX, BX += GX;
              let NX = JX - hX;
              if (NX < 0) {
                let XX = -NX;
                const CX = RX.e + NX;
                CX < 0 && LX(4), XX > PX && (XX = PX);
                for (let fX = 0; fX < XX; ++fX) pX[JX + fX] = RX.w[CX + fX];
                JX += XX, PX -= XX, NX = 0
              }
              for (let XX = 0; XX < PX; ++XX) pX[JX + XX] = pX[NX + XX];
              JX += PX
            }
            if (JX != BX)
              for (; BX < pX.length;) pX[JX++] = pX[BX++];
            else JX = pX.length;
            aX ? RX.y += JX : pX = AX(pX, 0, JX)
          } else if (aX) {
            if (RX.y += WX, BX)
              for (let XX = 0; XX < WX; ++XX) pX[XX] = pX[BX + XX]
          } else BX && (pX = AX(pX, BX));
          return RX.b = bX, pX
        }
        LX(2)
      }
    };
  class ZX {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    ii = 0;
    needed = 18;
    size;
    constructor(XX) {
      this.size = XX
    }
    push(XX) {
      if (this.done) return;
      if (this.parts.push(XX), this.ii += XX.length, this.ii < this.needed) return;
      const RX = ((XX, RX) => {
        if (1 == XX.length) return XX[0];
        const fX = new CX(RX);
        for (let CX = 0, aX = 0; CX < XX.length; ++CX) {
          const RX = XX[CX];
          fX.set(RX, aX), aX += RX.length
        }
        return fX
      })(this.parts, this.ii);
      let fX = this.st;
      if (!fX) {
        const XX = dX(RX, new CX(0));
        "number" != typeof XX && XX.u === this.size || LX(0, `not a zstd frame of ${this.size} bytes`), fX = this.st = dX(RX, 1), fX.e = 0, this.output = fX.w
      }
      for (;;) {
        const XX = RX.length - fX.b;
        if (XX < 3) {
          this.needed = 3;
          break
        }
        const CX = RX[fX.b],
          aX = CX >> 1 & 3;
        3 == aX && LX(2);
        const nX = CX >> 3 | RX[fX.b + 1] << 5 | RX[fX.b + 2] << 13;
        nX > fX.m && LX(0), 0 == aX && fX.y + nX > fX.u && LX(0);
        const AX = 1 == aX ? 4 : 3 + nX;
        if (XX < AX) {
          this.needed = AX;
          break
        }
        if (WX(RX, fX, fX.w) || LX(5), fX.e = fX.y, (fX.y > fX.u || fX.l && fX.y != fX.u) && LX(0), fX.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = fX.y;
      const aX = RX.subarray(fX.b);
      this.parts = aX.length ? [aX] : [], this.ii = aX.length, fX.b = 0
    }
  }
  class JX {
    post;
    href = "";
    Zd = null;
    given = 0;
    stopped = !1;
    constructor(XX) {
      this.post = XX
    }
    take(RX) {
      if (!this.stopped) try {
        this.answer(RX)
      } catch (CX) {
        this.stop(CX instanceof RangeError ? `out of memory decoding ${this.href}: ${XX(CX)}` : `${this.href} did not decode: ${XX(CX)}`)
      }
    }
    answer(XX) {
      if (null === this.Zd) {
        const [RX, CX] = XX;
        return this.href = RX, void(this.Zd = new ZX(CX))
      }
      if (null === XX) return void this.stop(`${this.href} ended before its module did`);
      const RX = this.Zd;
      RX.push(XX);
      const {
        output: CX,
        decoded: fX
      } = RX;
      if (null !== CX && fX > this.given) {
        const XX = CX.slice(this.given, fX).buffer;
        this.given = fX, this.post(XX, [XX])
      }
      RX.done && this.stop(!0)
    }
    stop(XX) {
      this.stopped = !0, this.post(XX)
    }
  }
  const pX = globalThis.WorkerGlobalScope;
  if (void 0 !== pX && globalThis instanceof pX) {
    const XX = globalThis,
      RX = new JX((function(RX) {
        let CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        XX.postMessage(RX, CX)
      }));
    XX.addEventListener("message", (XX => {
      let {
        data: CX
      } = XX;
      RX.take(CX)
    }))
  }
})();