(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var YY = __webpack_require__.u,
        QY = __webpack_require__.e,
        bY = {},
        lY = {};
      __webpack_require__.u = function(QY) {
        return YY(QY) + (bY.hasOwnProperty(QY) ? "?" + bY[QY] : "")
      }, __webpack_require__.e = function(HY) {
        return QY(HY).catch((function(QY) {
          var vY = lY.hasOwnProperty(HY) ? lY[HY] : 4;
          if (vY < 1) {
            var qY = YY(HY);
            if (QY.message = "Loading chunk " + HY + " failed after 4 retries.\n(" + qY + ")", QY.request = qY, bY[HY] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete lY[HY]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === QY.code) {
              var BY = __webpack_require__.miniCssF(HY);
              QY.message = QY.message.replace("Loading chunk", "Loading CSS chunk").replace(qY, BY), QY.request = BY, "function" === typeof reportError ? reportError(QY) : console.error(QY);
              var VY = [];
              return __webpack_require__.f.j(HY, VY), Promise.all(VY)
            }
            throw QY
          }
          return new Promise((function(YY) {
            var QY = 4 - vY + 1;
            setTimeout((function() {
              var QY = "cache-bust=" + Date.now();
              bY[HY] = QY, lY[HY] = vY - 1, YY(__webpack_require__.e(HY))
            }), function(YY) {
              return 500 * Math.pow(2, YY)
            }(QY))
          }))
        }))
      }
    }
  })();

  function YY(YY) {
    return YY instanceof Error ? YY.message : String(YY)
  }
  const QY = ArrayBuffer,
    bY = Uint8Array,
    lY = Uint16Array,
    HY = Int16Array,
    vY = Int32Array,
    qY = (YY, QY, lY) => {
      if (bY.prototype.slice) return bY.prototype.slice.call(YY, QY, lY);
      (null == QY || QY < 0) && (QY = 0), (null == lY || lY > YY.length) && (lY = YY.length);
      const HY = new bY(lY - QY);
      return HY.set(YY.subarray(QY, lY)), HY
    },
    BY = (YY, QY, lY, HY) => {
      if (bY.prototype.fill) return bY.prototype.fill.call(YY, QY, lY, HY);
      for ((null == lY || lY < 0) && (lY = 0), (null == HY || HY > YY.length) && (HY = YY.length); lY < HY; ++lY) YY[lY] = QY;
      return YY
    },
    VY = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    yY = (YY, QY, bY) => {
      const lY = new Error(QY || VY[YY]);
      if (lY.code = YY, Error.captureStackTrace && Error.captureStackTrace(lY, yY), !bY) throw lY;
      return lY
    },
    pY = (YY, QY, bY) => {
      let lY = 0,
        HY = 0;
      for (; lY < bY; ++lY) HY |= YY[QY++] << (lY << 3);
      return HY
    },
    ZY = (YY, QY) => {
      const lY = YY[0] | YY[1] << 8 | YY[2] << 16;
      if (3126568 == lY && 253 == YY[3]) {
        const lY = YY[4],
          HY = lY >> 5 & 1,
          qY = lY >> 2 & 1,
          BY = 3 & lY,
          VY = lY >> 6;
        8 & lY && yY(0);
        let ZY = 6 - HY;
        const fY = 3 == BY ? 4 : BY,
          CY = pY(YY, ZY, fY);
        ZY += fY;
        const oY = VY ? 1 << VY : HY,
          FY = pY(YY, ZY, oY) + (1 == VY && 256);
        let xY = FY;
        if (!HY) {
          const QY = 1 << 10 + (YY[5] >> 3);
          xY = QY + (QY >> 3) * (7 & YY[5])
        }
        xY > 2145386496 && yY(1);
        const KY = new bY((1 == QY ? FY || xY : QY ? 0 : xY) + 12);
        return KY[0] = 1, KY[4] = 4, KY[8] = 8, {
          b: ZY + oY,
          y: 0,
          l: 0,
          d: CY,
          w: QY && 1 != QY ? QY : KY.subarray(12),
          e: xY,
          o: new vY(KY.buffer, 0, 3),
          u: FY,
          c: qY,
          m: Math.min(131072, xY)
        }
      }
      if (25481893 == (lY >> 4 | YY[3] << 20)) return 8 + (((HY = YY)[qY = 4] | HY[qY + 1] << 8 | HY[qY + 2] << 16 | HY[qY + 3] << 24) >>> 0);
      var HY, qY;
      yY(0)
    },
    fY = YY => {
      let QY = 0;
      for (; 1 << QY <= YY; ++QY);
      return QY - 1
    },
    CY = (YY, vY, qY) => {
      let BY = 4 + (vY << 3);
      const VY = 5 + (15 & YY[vY]);
      VY > qY && yY(3);
      const pY = 1 << VY;
      let ZY = pY,
        CY = -1,
        oY = -1,
        FY = -1,
        xY = pY;
      const KY = new QY(512 + (pY << 2)),
        eY = new HY(KY, 0, 256),
        DY = new lY(KY, 0, 256),
        GY = new lY(KY, 512, pY),
        AY = 512 + (pY << 1),
        LY = new bY(KY, AY, pY),
        mY = new bY(KY, AY + pY);
      for (; CY < 255 && ZY > 0;) {
        const QY = fY(ZY + 1),
          bY = BY >> 3,
          lY = (1 << QY + 1) - 1;
        let HY = (YY[bY] | YY[bY + 1] << 8 | YY[bY + 2] << 16) >> (7 & BY) & lY;
        const vY = (1 << QY) - 1,
          qY = lY - ZY - 1,
          VY = HY & vY;
        if (VY < qY ? (BY += QY, HY = VY) : (BY += QY + 1, HY > vY && (HY -= qY)), eY[++CY] = --HY, -1 == HY ? (ZY += HY, LY[--xY] = CY) : ZY -= HY, !HY)
          do {
            const QY = BY >> 3;
            oY = (YY[QY] | YY[QY + 1] << 8) >> (7 & BY) & 3, BY += 2, CY += oY
          } while (3 == oY)
      }(CY > 255 || ZY) && yY(0);
      let PY = 0;
      const rY = (pY >> 1) + (pY >> 3) + 3,
        jY = pY - 1;
      for (let QY = 0; QY <= CY; ++QY) {
        const YY = eY[QY];
        if (YY < 1) DY[QY] = -YY;
        else
          for (FY = 0; FY < YY; ++FY) {
            LY[PY] = QY;
            do {
              PY = PY + rY & jY
            } while (PY >= xY)
          }
      }
      for (PY && yY(0), FY = 0; FY < pY; ++FY) {
        const YY = DY[LY[FY]]++,
          QY = mY[FY] = VY - fY(YY);
        GY[FY] = (YY << QY) - pY
      }
      return [BY + 7 >> 3, {
        b: VY,
        s: LY,
        n: mY,
        t: GY
      }]
    },
    oY = CY(new bY([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    FY = CY(new bY([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    xY = CY(new bY([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    KY = (YY, QY) => {
      const bY = YY.length,
        lY = new vY(bY);
      for (let HY = 0; HY < bY; ++HY) lY[HY] = QY, QY += 1 << YY[HY];
      return lY
    },
    eY = new bY(new vY([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    DY = KY(eY, 0),
    GY = new bY(new vY([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    AY = KY(GY, 3),
    LY = (YY, QY, bY) => {
      const lY = YY.length,
        HY = QY.length,
        vY = YY[lY - 1],
        qY = (1 << bY.b) - 1,
        BY = -bY.b;
      vY || yY(0);
      let VY = 0,
        pY = bY.b,
        ZY = (lY << 3) - 8 + fY(vY) - pY,
        CY = -1;
      for (; ZY > BY && CY < HY;) {
        const lY = ZY >> 3;
        VY = (VY << pY | (YY[lY] | YY[lY + 1] << 8 | YY[lY + 2] << 16) >> (7 & ZY)) & qY, QY[++CY] = bY.s[VY], ZY -= pY = bY.n[VY]
      }
      ZY == BY && CY + 1 == HY || yY(0)
    },
    mY = (YY, QY, bY) => {
      let lY = 6;
      const HY = QY.length + 3 >> 2,
        vY = HY << 1,
        qY = HY + vY;
      LY(YY.subarray(lY, lY += YY[0] | YY[1] << 8), QY.subarray(0, HY), bY), LY(YY.subarray(lY, lY += YY[2] | YY[3] << 8), QY.subarray(HY, vY), bY), LY(YY.subarray(lY, lY += YY[4] | YY[5] << 8), QY.subarray(vY, qY), bY), LY(YY.subarray(lY), QY.subarray(qY), bY)
    },
    PY = (YY, QY, HY) => {
      let vY = QY.b;
      const VY = YY[vY],
        pY = VY >> 1 & 3;
      QY.l = 1 & VY;
      const ZY = VY >> 3 | YY[vY + 1] << 5 | YY[vY + 2] << 13,
        KY = (vY += 3) + ZY;
      if (1 == pY) {
        if (vY >= YY.length) return;
        return QY.b = vY + 1, HY ? (BY(HY, YY[vY], QY.y, QY.y += ZY), HY) : BY(new bY(ZY), YY[vY])
      }
      if (!(KY > YY.length)) {
        if (0 == pY) return QY.b = KY, HY ? (HY.set(YY.subarray(vY, KY), QY.y), QY.y += ZY, HY) : qY(YY, vY, KY);
        if (2 == pY) {
          const VY = YY[vY],
            pY = 3 & VY,
            ZY = VY >> 2 & 3;
          let PY = VY >> 4,
            rY = 0,
            jY = 0;
          pY < 2 ? 1 & ZY ? PY |= YY[++vY] << 4 | (2 & ZY && YY[++vY] << 12) : PY = VY >> 3 : (jY = ZY, ZY < 2 ? (PY |= (63 & YY[++vY]) << 4, rY = YY[vY] >> 6 | YY[++vY] << 2) : 2 == ZY ? (PY |= YY[++vY] << 4 | (3 & YY[++vY]) << 12, rY = YY[vY] >> 2 | YY[++vY] << 6) : (PY |= YY[++vY] << 4 | (63 & YY[++vY]) << 12, rY = YY[vY] >> 6 | YY[++vY] << 2 | YY[++vY] << 10)), ++vY;
          let cY = HY ? HY.subarray(QY.y, QY.y + QY.m) : new bY(QY.m),
            hY = cY.length - PY;
          if (hY < 0 && yY(0), 0 == pY) cY.set(YY.subarray(vY, vY += PY), hY);
          else if (1 == pY) BY(cY, YY[vY++], hY);
          else {
            let HY = QY.h;
            if (2 == pY) {
              const qY = ((YY, QY) => {
                let HY = 0,
                  vY = -1;
                const qY = new bY(292),
                  VY = YY[QY],
                  pY = qY.subarray(0, 256),
                  ZY = qY.subarray(256, 268),
                  oY = new lY(qY.buffer, 268);
                if (VY < 128) {
                  const [bY, lY] = CY(YY, QY + 1, 6), HY = bY << 3, qY = YY[QY += VY];
                  qY || yY(0);
                  let BY = 0,
                    ZY = 0,
                    oY = lY.b,
                    FY = oY,
                    xY = (++QY << 3) - 8 + fY(qY);
                  for (; vY > 254 && yY(0), xY -= oY, !(xY < HY);) {
                    let QY = xY >> 3;
                    if (BY += (YY[QY] | YY[QY + 1] << 8) >> (7 & xY) & (1 << oY) - 1, pY[++vY] = lY.s[BY], xY -= FY, xY < HY) break;
                    QY = xY >> 3, ZY += (YY[QY] | YY[QY + 1] << 8) >> (7 & xY) & (1 << FY) - 1, pY[++vY] = lY.s[ZY], oY = lY.n[BY], BY = lY.t[BY], FY = lY.n[ZY], ZY = lY.t[ZY]
                  }++vY > 255 && yY(0)
                } else {
                  for (vY = VY - 127; HY < vY; HY += 2) {
                    const bY = YY[++QY];
                    pY[HY] = bY >> 4, pY[HY + 1] = 15 & bY
                  }++QY
                }
                let FY = 0;
                for (HY = 0; HY < vY; ++HY) {
                  const YY = pY[HY];
                  YY > 11 && yY(0), FY += YY && 1 << YY - 1
                }
                const xY = fY(FY) + 1,
                  KY = 1 << xY,
                  eY = KY - FY;
                for (eY & eY - 1 && yY(0), pY[vY++] = fY(eY) + 1, HY = 0; HY < vY; ++HY) {
                  const YY = pY[HY];
                  ++ZY[pY[HY] = YY && xY + 1 - YY]
                }
                const DY = new bY(KY << 1),
                  GY = DY.subarray(0, KY),
                  AY = DY.subarray(KY);
                for (oY[xY] = 0, HY = xY; HY > 0; --HY) {
                  const YY = oY[HY];
                  BY(AY, HY, YY, oY[HY - 1] = YY + ZY[HY] * (1 << xY - HY))
                }
                for (oY[0] != KY && yY(0), HY = 0; HY < vY; ++HY) {
                  const YY = pY[HY];
                  if (YY) {
                    const QY = oY[YY];
                    BY(GY, HY, QY, oY[YY] = QY + (1 << xY - YY))
                  }
                }
                return [QY, {
                  n: AY,
                  b: xY,
                  s: GY
                }]
              })(YY, vY);
              rY += vY - (vY = qY[0]), QY.h = HY = qY[1]
            } else HY || yY(0);
            (jY ? mY : LY)(YY.subarray(vY, vY += rY), cY.subarray(hY), HY)
          }
          let wY = YY[vY++];
          if (wY) {
            255 == wY ? wY = 32512 + (YY[vY++] | YY[vY++] << 8) : wY > 127 && (wY = wY - 128 << 8 | YY[vY++]);
            const BY = YY[vY++];
            3 & BY && yY(0);
            const VY = [FY, xY, oY];
            for (let HY = 2; HY > -1; --HY) {
              const qY = BY >> 2 + (HY << 1) & 3;
              if (1 == qY) {
                const QY = new bY([0, 0, YY[vY++]]);
                VY[HY] = {
                  s: QY.subarray(2, 3),
                  n: QY.subarray(0, 1),
                  t: new lY(QY.buffer, 0, 1),
                  b: 0
                }
              } else 2 == qY ? [vY, VY[HY]] = CY(YY, vY, 9 - (1 & HY)) : 3 == qY && (QY.t || yY(0), VY[HY] = QY.t[HY])
            }
            const [pY, ZY, LY] = QY.t = VY, mY = YY[KY - 1];
            mY || yY(0);
            let PY = (KY << 3) - 8 + fY(mY) - LY.b,
              rY = PY >> 3,
              jY = 0,
              dY = (YY[rY] | YY[rY + 1] << 8) >> (7 & PY) & (1 << LY.b) - 1;
            rY = (PY -= ZY.b) >> 3;
            let gY = (YY[rY] | YY[rY + 1] << 8) >> (7 & PY) & (1 << ZY.b) - 1;
            rY = (PY -= pY.b) >> 3;
            let zY = (YY[rY] | YY[rY + 1] << 8) >> (7 & PY) & (1 << pY.b) - 1;
            for (++wY; --wY;) {
              const bY = LY.s[dY],
                lY = LY.n[dY],
                HY = pY.s[zY],
                vY = pY.n[zY],
                qY = ZY.s[gY],
                BY = ZY.n[gY];
              rY = (PY -= qY) >> 3;
              const VY = 1 << qY;
              let fY = VY + ((YY[rY] | YY[rY + 1] << 8 | YY[rY + 2] << 16 | YY[rY + 3] << 24) >>> (7 & PY) & VY - 1);
              rY = (PY -= GY[HY]) >> 3;
              let CY = AY[HY] + ((YY[rY] | YY[rY + 1] << 8 | YY[rY + 2] << 16) >> (7 & PY) & (1 << GY[HY]) - 1);
              rY = (PY -= eY[bY]) >> 3;
              const oY = DY[bY] + ((YY[rY] | YY[rY + 1] << 8 | YY[rY + 2] << 16) >> (7 & PY) & (1 << eY[bY]) - 1);
              if ((PY < 0 || hY + oY > cY.length || jY + oY + CY > cY.length) && yY(0), rY = (PY -= lY) >> 3, dY = LY.t[dY] + ((YY[rY] | YY[rY + 1] << 8) >> (7 & PY) & (1 << lY) - 1), rY = (PY -= vY) >> 3, zY = pY.t[zY] + ((YY[rY] | YY[rY + 1] << 8) >> (7 & PY) & (1 << vY) - 1), rY = (PY -= BY) >> 3, gY = ZY.t[gY] + ((YY[rY] | YY[rY + 1] << 8) >> (7 & PY) & (1 << BY) - 1), fY > 3) QY.o[2] = QY.o[1], QY.o[1] = QY.o[0], QY.o[0] = fY -= 3;
              else {
                const YY = fY - (0 != oY);
                YY ? (fY = 3 == YY ? QY.o[0] - 1 : QY.o[YY], YY > 1 && (QY.o[2] = QY.o[1]), QY.o[1] = QY.o[0], QY.o[0] = fY) : fY = QY.o[0]
              }
              for (let YY = 0; YY < oY; ++YY) cY[jY + YY] = cY[hY + YY];
              jY += oY, hY += oY;
              let FY = jY - fY;
              if (FY < 0) {
                let YY = -FY;
                const bY = QY.e + FY;
                bY < 0 && yY(4), YY > CY && (YY = CY);
                for (let lY = 0; lY < YY; ++lY) cY[jY + lY] = QY.w[bY + lY];
                jY += YY, CY -= YY, FY = 0
              }
              for (let YY = 0; YY < CY; ++YY) cY[jY + YY] = cY[FY + YY];
              jY += CY
            }
            if (jY != hY)
              for (; hY < cY.length;) cY[jY++] = cY[hY++];
            else jY = cY.length;
            HY ? QY.y += jY : cY = qY(cY, 0, jY)
          } else if (HY) {
            if (QY.y += PY, hY)
              for (let YY = 0; YY < PY; ++YY) cY[YY] = cY[hY + YY]
          } else hY && (cY = qY(cY, hY));
          return QY.b = KY, cY
        }
        yY(2)
      }
    };
  class rY {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(YY) {
      this.size = YY
    }
    push(YY) {
      if (this.done) return;
      if (this.parts.push(YY), this.held += YY.length, this.held < this.needed) return;
      const QY = ((YY, QY) => {
        if (1 == YY.length) return YY[0];
        const lY = new bY(QY);
        for (let bY = 0, HY = 0; bY < YY.length; ++bY) {
          const QY = YY[bY];
          lY.set(QY, HY), HY += QY.length
        }
        return lY
      })(this.parts, this.held);
      let lY = this.st;
      if (!lY) {
        const YY = ZY(QY, new bY(0));
        "number" != typeof YY && YY.u === this.size || yY(0, `not a zstd frame of ${this.size} bytes`), lY = this.st = ZY(QY, 1), lY.e = 0, this.output = lY.w
      }
      for (;;) {
        const YY = QY.length - lY.b;
        if (YY < 3) {
          this.needed = 3;
          break
        }
        const bY = QY[lY.b],
          HY = bY >> 1 & 3;
        3 == HY && yY(2);
        const vY = bY >> 3 | QY[lY.b + 1] << 5 | QY[lY.b + 2] << 13;
        vY > lY.m && yY(0), 0 == HY && lY.y + vY > lY.u && yY(0);
        const qY = 1 == HY ? 4 : 3 + vY;
        if (YY < qY) {
          this.needed = qY;
          break
        }
        if (PY(QY, lY, lY.w) || yY(5), lY.e = lY.y, (lY.y > lY.u || lY.l && lY.y != lY.u) && yY(0), lY.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = lY.y;
      const HY = QY.subarray(lY.b);
      this.parts = HY.length ? [HY] : [], this.held = HY.length, lY.b = 0
    }
  }
  class jY {
    post;
    href = "";
    vZ = null;
    given = 0;
    stopped = !1;
    constructor(YY) {
      this.post = YY
    }
    take(QY) {
      if (!this.stopped) try {
        this.answer(QY)
      } catch (bY) {
        this.stop(bY instanceof RangeError ? `out of memory decoding ${this.href}: ${YY(bY)}` : `${this.href} did not decode: ${YY(bY)}`)
      }
    }
    answer(YY) {
      if (null === this.vZ) {
        const [QY, bY] = YY;
        return this.href = QY, void(this.vZ = new rY(bY))
      }
      if (null === YY) return void this.stop(`${this.href} ended before its module did`);
      const QY = this.vZ;
      QY.push(YY);
      const {
        output: bY,
        decoded: lY
      } = QY;
      if (null !== bY && lY > this.given) {
        const YY = bY.slice(this.given, lY).buffer;
        this.given = lY, this.post(YY, [YY])
      }
      QY.done && this.stop(!0)
    }
    stop(YY) {
      this.stopped = !0, this.post(YY)
    }
  }
  const cY = globalThis.WorkerGlobalScope;
  if (void 0 !== cY && globalThis instanceof cY) {
    const YY = globalThis,
      QY = new jY((function(QY) {
        let bY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        YY.postMessage(QY, bY)
      }));
    YY.addEventListener("message", (YY => {
      let {
        data: bY
      } = YY;
      QY.take(bY)
    }))
  }
})();