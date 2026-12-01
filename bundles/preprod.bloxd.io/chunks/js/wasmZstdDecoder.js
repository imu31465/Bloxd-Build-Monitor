(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var FF = __webpack_require__.u,
        jF = __webpack_require__.e,
        pF = {},
        HF = {};
      __webpack_require__.u = function(jF) {
        return FF(jF) + (pF.hasOwnProperty(jF) ? "?" + pF[jF] : "")
      }, __webpack_require__.e = function(oF) {
        return jF(oF).catch((function(jF) {
          var vF = HF.hasOwnProperty(oF) ? HF[oF] : 4;
          if (vF < 1) {
            var WF = FF(oF);
            if (jF.message = "Loading chunk " + oF + " failed after 4 retries.\n(" + WF + ")", jF.request = WF, pF[oF] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete HF[oF]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === jF.code) {
              var tF = __webpack_require__.miniCssF(oF);
              jF.message = jF.message.replace("Loading chunk", "Loading CSS chunk").replace(WF, tF), jF.request = tF
            }
            throw jF
          }
          return new Promise((function(FF) {
            var jF = 4 - vF + 1;
            setTimeout((function() {
              var jF = "cache-bust=" + Date.now();
              pF[oF] = jF, HF[oF] = vF - 1, FF(__webpack_require__.e(oF))
            }), function(FF) {
              return 500 * Math.pow(2, FF)
            }(jF))
          }))
        }))
      }
    }
  })();

  function FF(FF) {
    return FF instanceof Error ? FF.message : String(FF)
  }
  const jF = ArrayBuffer,
    pF = Uint8Array,
    HF = Uint16Array,
    oF = Int16Array,
    vF = Int32Array,
    WF = (FF, jF, HF) => {
      if (pF.prototype.slice) return pF.prototype.slice.call(FF, jF, HF);
      (null == jF || jF < 0) && (jF = 0), (null == HF || HF > FF.length) && (HF = FF.length);
      const oF = new pF(HF - jF);
      return oF.set(FF.subarray(jF, HF)), oF
    },
    tF = (FF, jF, HF, oF) => {
      if (pF.prototype.fill) return pF.prototype.fill.call(FF, jF, HF, oF);
      for ((null == HF || HF < 0) && (HF = 0), (null == oF || oF > FF.length) && (oF = FF.length); HF < oF; ++HF) FF[HF] = jF;
      return FF
    },
    KF = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    zF = (FF, jF, pF) => {
      const HF = new Error(jF || KF[FF]);
      if (HF.code = FF, Error.captureStackTrace && Error.captureStackTrace(HF, zF), !pF) throw HF;
      return HF
    },
    CF = (FF, jF, pF) => {
      let HF = 0,
        oF = 0;
      for (; HF < pF; ++HF) oF |= FF[jF++] << (HF << 3);
      return oF
    },
    qF = (FF, jF) => {
      const HF = FF[0] | FF[1] << 8 | FF[2] << 16;
      if (3126568 == HF && 253 == FF[3]) {
        const HF = FF[4],
          oF = HF >> 5 & 1,
          WF = HF >> 2 & 1,
          tF = 3 & HF,
          KF = HF >> 6;
        8 & HF && zF(0);
        let qF = 6 - oF;
        const gF = 3 == tF ? 4 : tF,
          iF = CF(FF, qF, gF);
        qF += gF;
        const lF = KF ? 1 << KF : oF,
          sF = CF(FF, qF, lF) + (1 == KF && 256);
        let ZF = sF;
        if (!oF) {
          const jF = 1 << 10 + (FF[5] >> 3);
          ZF = jF + (jF >> 3) * (7 & FF[5])
        }
        ZF > 2145386496 && zF(1);
        const yF = new pF((1 == jF ? sF || ZF : jF ? 0 : ZF) + 12);
        return yF[0] = 1, yF[4] = 4, yF[8] = 8, {
          b: qF + lF,
          y: 0,
          l: 0,
          d: iF,
          w: jF && 1 != jF ? jF : yF.subarray(12),
          e: ZF,
          o: new vF(yF.buffer, 0, 3),
          u: sF,
          c: WF,
          m: Math.min(131072, ZF)
        }
      }
      if (25481893 == (HF >> 4 | FF[3] << 20)) return 8 + (((oF = FF)[WF = 4] | oF[WF + 1] << 8 | oF[WF + 2] << 16 | oF[WF + 3] << 24) >>> 0);
      var oF, WF;
      zF(0)
    },
    gF = FF => {
      let jF = 0;
      for (; 1 << jF <= FF; ++jF);
      return jF - 1
    },
    iF = (FF, vF, WF) => {
      let tF = 4 + (vF << 3);
      const KF = 5 + (15 & FF[vF]);
      KF > WF && zF(3);
      const CF = 1 << KF;
      let qF = CF,
        iF = -1,
        lF = -1,
        sF = -1,
        ZF = CF;
      const yF = new jF(512 + (CF << 2)),
        JF = new oF(yF, 0, 256),
        RF = new HF(yF, 0, 256),
        DF = new HF(yF, 512, CF),
        hF = 512 + (CF << 1),
        bF = new pF(yF, hF, CF),
        OF = new pF(yF, hF + CF);
      for (; iF < 255 && qF > 0;) {
        const jF = gF(qF + 1),
          pF = tF >> 3,
          HF = (1 << jF + 1) - 1;
        let oF = (FF[pF] | FF[pF + 1] << 8 | FF[pF + 2] << 16) >> (7 & tF) & HF;
        const vF = (1 << jF) - 1,
          WF = HF - qF - 1,
          KF = oF & vF;
        if (KF < WF ? (tF += jF, oF = KF) : (tF += jF + 1, oF > vF && (oF -= WF)), JF[++iF] = --oF, -1 == oF ? (qF += oF, bF[--ZF] = iF) : qF -= oF, !oF)
          do {
            const jF = tF >> 3;
            lF = (FF[jF] | FF[jF + 1] << 8) >> (7 & tF) & 3, tF += 2, iF += lF
          } while (3 == lF)
      }(iF > 255 || qF) && zF(0);
      let YF = 0;
      const XF = (CF >> 1) + (CF >> 3) + 3,
        QF = CF - 1;
      for (let jF = 0; jF <= iF; ++jF) {
        const FF = JF[jF];
        if (FF < 1) RF[jF] = -FF;
        else
          for (sF = 0; sF < FF; ++sF) {
            bF[YF] = jF;
            do {
              YF = YF + XF & QF
            } while (YF >= ZF)
          }
      }
      for (YF && zF(0), sF = 0; sF < CF; ++sF) {
        const FF = RF[bF[sF]]++,
          jF = OF[sF] = KF - gF(FF);
        DF[sF] = (FF << jF) - CF
      }
      return [tF + 7 >> 3, {
        b: KF,
        s: bF,
        n: OF,
        t: DF
      }]
    },
    lF = iF(new pF([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    sF = iF(new pF([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    ZF = iF(new pF([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    yF = (FF, jF) => {
      const pF = FF.length,
        HF = new vF(pF);
      for (let oF = 0; oF < pF; ++oF) HF[oF] = jF, jF += 1 << FF[oF];
      return HF
    },
    JF = new pF(new vF([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    RF = yF(JF, 0),
    DF = new pF(new vF([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    hF = yF(DF, 3),
    bF = (FF, jF, pF) => {
      const HF = FF.length,
        oF = jF.length,
        vF = FF[HF - 1],
        WF = (1 << pF.b) - 1,
        tF = -pF.b;
      vF || zF(0);
      let KF = 0,
        CF = pF.b,
        qF = (HF << 3) - 8 + gF(vF) - CF,
        iF = -1;
      for (; qF > tF && iF < oF;) {
        const HF = qF >> 3;
        KF = (KF << CF | (FF[HF] | FF[HF + 1] << 8 | FF[HF + 2] << 16) >> (7 & qF)) & WF, jF[++iF] = pF.s[KF], qF -= CF = pF.n[KF]
      }
      qF == tF && iF + 1 == oF || zF(0)
    },
    OF = (FF, jF, pF) => {
      let HF = 6;
      const oF = jF.length + 3 >> 2,
        vF = oF << 1,
        WF = oF + vF;
      bF(FF.subarray(HF, HF += FF[0] | FF[1] << 8), jF.subarray(0, oF), pF), bF(FF.subarray(HF, HF += FF[2] | FF[3] << 8), jF.subarray(oF, vF), pF), bF(FF.subarray(HF, HF += FF[4] | FF[5] << 8), jF.subarray(vF, WF), pF), bF(FF.subarray(HF), jF.subarray(WF), pF)
    },
    YF = (FF, jF, oF) => {
      let vF = jF.b;
      const KF = FF[vF],
        CF = KF >> 1 & 3;
      jF.l = 1 & KF;
      const qF = KF >> 3 | FF[vF + 1] << 5 | FF[vF + 2] << 13,
        yF = (vF += 3) + qF;
      if (1 == CF) {
        if (vF >= FF.length) return;
        return jF.b = vF + 1, oF ? (tF(oF, FF[vF], jF.y, jF.y += qF), oF) : tF(new pF(qF), FF[vF])
      }
      if (!(yF > FF.length)) {
        if (0 == CF) return jF.b = yF, oF ? (oF.set(FF.subarray(vF, yF), jF.y), jF.y += qF, oF) : WF(FF, vF, yF);
        if (2 == CF) {
          const KF = FF[vF],
            CF = 3 & KF,
            qF = KF >> 2 & 3;
          let YF = KF >> 4,
            XF = 0,
            QF = 0;
          CF < 2 ? 1 & qF ? YF |= FF[++vF] << 4 | (2 & qF && FF[++vF] << 12) : YF = KF >> 3 : (QF = qF, qF < 2 ? (YF |= (63 & FF[++vF]) << 4, XF = FF[vF] >> 6 | FF[++vF] << 2) : 2 == qF ? (YF |= FF[++vF] << 4 | (3 & FF[++vF]) << 12, XF = FF[vF] >> 2 | FF[++vF] << 6) : (YF |= FF[++vF] << 4 | (63 & FF[++vF]) << 12, XF = FF[vF] >> 6 | FF[++vF] << 2 | FF[++vF] << 10)), ++vF;
          let mF = oF ? oF.subarray(jF.y, jF.y + jF.m) : new pF(jF.m),
            IF = mF.length - YF;
          if (IF < 0 && zF(0), 0 == CF) mF.set(FF.subarray(vF, vF += YF), IF);
          else if (1 == CF) tF(mF, FF[vF++], IF);
          else {
            let oF = jF.h;
            if (2 == CF) {
              const WF = ((FF, jF) => {
                let oF = 0,
                  vF = -1;
                const WF = new pF(292),
                  KF = FF[jF],
                  CF = WF.subarray(0, 256),
                  qF = WF.subarray(256, 268),
                  lF = new HF(WF.buffer, 268);
                if (KF < 128) {
                  const [pF, HF] = iF(FF, jF + 1, 6), oF = pF << 3, WF = FF[jF += KF];
                  WF || zF(0);
                  let tF = 0,
                    qF = 0,
                    lF = HF.b,
                    sF = lF,
                    ZF = (++jF << 3) - 8 + gF(WF);
                  for (; vF > 254 && zF(0), ZF -= lF, !(ZF < oF);) {
                    let jF = ZF >> 3;
                    if (tF += (FF[jF] | FF[jF + 1] << 8) >> (7 & ZF) & (1 << lF) - 1, CF[++vF] = HF.s[tF], ZF -= sF, ZF < oF) break;
                    jF = ZF >> 3, qF += (FF[jF] | FF[jF + 1] << 8) >> (7 & ZF) & (1 << sF) - 1, CF[++vF] = HF.s[qF], lF = HF.n[tF], tF = HF.t[tF], sF = HF.n[qF], qF = HF.t[qF]
                  }++vF > 255 && zF(0)
                } else {
                  for (vF = KF - 127; oF < vF; oF += 2) {
                    const pF = FF[++jF];
                    CF[oF] = pF >> 4, CF[oF + 1] = 15 & pF
                  }++jF
                }
                let sF = 0;
                for (oF = 0; oF < vF; ++oF) {
                  const FF = CF[oF];
                  FF > 11 && zF(0), sF += FF && 1 << FF - 1
                }
                const ZF = gF(sF) + 1,
                  yF = 1 << ZF,
                  JF = yF - sF;
                for (JF & JF - 1 && zF(0), CF[vF++] = gF(JF) + 1, oF = 0; oF < vF; ++oF) {
                  const FF = CF[oF];
                  ++qF[CF[oF] = FF && ZF + 1 - FF]
                }
                const RF = new pF(yF << 1),
                  DF = RF.subarray(0, yF),
                  hF = RF.subarray(yF);
                for (lF[ZF] = 0, oF = ZF; oF > 0; --oF) {
                  const FF = lF[oF];
                  tF(hF, oF, FF, lF[oF - 1] = FF + qF[oF] * (1 << ZF - oF))
                }
                for (lF[0] != yF && zF(0), oF = 0; oF < vF; ++oF) {
                  const FF = CF[oF];
                  if (FF) {
                    const jF = lF[FF];
                    tF(DF, oF, jF, lF[FF] = jF + (1 << ZF - FF))
                  }
                }
                return [jF, {
                  n: hF,
                  b: ZF,
                  s: DF
                }]
              })(FF, vF);
              XF += vF - (vF = WF[0]), jF.h = oF = WF[1]
            } else oF || zF(0);
            (QF ? OF : bF)(FF.subarray(vF, vF += XF), mF.subarray(IF), oF)
          }
          let MF = FF[vF++];
          if (MF) {
            255 == MF ? MF = 32512 + (FF[vF++] | FF[vF++] << 8) : MF > 127 && (MF = MF - 128 << 8 | FF[vF++]);
            const tF = FF[vF++];
            3 & tF && zF(0);
            const KF = [sF, ZF, lF];
            for (let oF = 2; oF > -1; --oF) {
              const WF = tF >> 2 + (oF << 1) & 3;
              if (1 == WF) {
                const jF = new pF([0, 0, FF[vF++]]);
                KF[oF] = {
                  s: jF.subarray(2, 3),
                  n: jF.subarray(0, 1),
                  t: new HF(jF.buffer, 0, 1),
                  b: 0
                }
              } else 2 == WF ? [vF, KF[oF]] = iF(FF, vF, 9 - (1 & oF)) : 3 == WF && (jF.t || zF(0), KF[oF] = jF.t[oF])
            }
            const [CF, qF, bF] = jF.t = KF, OF = FF[yF - 1];
            OF || zF(0);
            let YF = (yF << 3) - 8 + gF(OF) - bF.b,
              XF = YF >> 3,
              QF = 0,
              TF = (FF[XF] | FF[XF + 1] << 8) >> (7 & YF) & (1 << bF.b) - 1;
            XF = (YF -= qF.b) >> 3;
            let LF = (FF[XF] | FF[XF + 1] << 8) >> (7 & YF) & (1 << qF.b) - 1;
            XF = (YF -= CF.b) >> 3;
            let xF = (FF[XF] | FF[XF + 1] << 8) >> (7 & YF) & (1 << CF.b) - 1;
            for (++MF; --MF;) {
              const pF = bF.s[TF],
                HF = bF.n[TF],
                oF = CF.s[xF],
                vF = CF.n[xF],
                WF = qF.s[LF],
                tF = qF.n[LF];
              XF = (YF -= WF) >> 3;
              const KF = 1 << WF;
              let gF = KF + ((FF[XF] | FF[XF + 1] << 8 | FF[XF + 2] << 16 | FF[XF + 3] << 24) >>> (7 & YF) & KF - 1);
              XF = (YF -= DF[oF]) >> 3;
              let iF = hF[oF] + ((FF[XF] | FF[XF + 1] << 8 | FF[XF + 2] << 16) >> (7 & YF) & (1 << DF[oF]) - 1);
              XF = (YF -= JF[pF]) >> 3;
              const lF = RF[pF] + ((FF[XF] | FF[XF + 1] << 8 | FF[XF + 2] << 16) >> (7 & YF) & (1 << JF[pF]) - 1);
              if ((YF < 0 || IF + lF > mF.length || QF + lF + iF > mF.length) && zF(0), XF = (YF -= HF) >> 3, TF = bF.t[TF] + ((FF[XF] | FF[XF + 1] << 8) >> (7 & YF) & (1 << HF) - 1), XF = (YF -= vF) >> 3, xF = CF.t[xF] + ((FF[XF] | FF[XF + 1] << 8) >> (7 & YF) & (1 << vF) - 1), XF = (YF -= tF) >> 3, LF = qF.t[LF] + ((FF[XF] | FF[XF + 1] << 8) >> (7 & YF) & (1 << tF) - 1), gF > 3) jF.o[2] = jF.o[1], jF.o[1] = jF.o[0], jF.o[0] = gF -= 3;
              else {
                const FF = gF - (0 != lF);
                FF ? (gF = 3 == FF ? jF.o[0] - 1 : jF.o[FF], FF > 1 && (jF.o[2] = jF.o[1]), jF.o[1] = jF.o[0], jF.o[0] = gF) : gF = jF.o[0]
              }
              for (let FF = 0; FF < lF; ++FF) mF[QF + FF] = mF[IF + FF];
              QF += lF, IF += lF;
              let sF = QF - gF;
              if (sF < 0) {
                let FF = -sF;
                const pF = jF.e + sF;
                pF < 0 && zF(4), FF > iF && (FF = iF);
                for (let HF = 0; HF < FF; ++HF) mF[QF + HF] = jF.w[pF + HF];
                QF += FF, iF -= FF, sF = 0
              }
              for (let FF = 0; FF < iF; ++FF) mF[QF + FF] = mF[sF + FF];
              QF += iF
            }
            if (QF != IF)
              for (; IF < mF.length;) mF[QF++] = mF[IF++];
            else QF = mF.length;
            oF ? jF.y += QF : mF = WF(mF, 0, QF)
          } else if (oF) {
            if (jF.y += YF, IF)
              for (let FF = 0; FF < YF; ++FF) mF[FF] = mF[IF + FF]
          } else IF && (mF = WF(mF, IF));
          return jF.b = yF, mF
        }
        zF(2)
      }
    };
  class XF {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    dz = 0;
    needed = 18;
    size;
    constructor(FF) {
      this.size = FF
    }
    push(FF) {
      if (this.done) return;
      if (this.parts.push(FF), this.dz += FF.length, this.dz < this.needed) return;
      const jF = ((FF, jF) => {
        if (1 == FF.length) return FF[0];
        const HF = new pF(jF);
        for (let pF = 0, oF = 0; pF < FF.length; ++pF) {
          const jF = FF[pF];
          HF.set(jF, oF), oF += jF.length
        }
        return HF
      })(this.parts, this.dz);
      let HF = this.st;
      if (!HF) {
        const FF = qF(jF, new pF(0));
        "number" != typeof FF && FF.u === this.size || zF(0, `not a zstd frame of ${this.size} bytes`), HF = this.st = qF(jF, 1), HF.e = 0, this.output = HF.w
      }
      for (;;) {
        const FF = jF.length - HF.b;
        if (FF < 3) {
          this.needed = 3;
          break
        }
        const pF = jF[HF.b],
          oF = pF >> 1 & 3;
        3 == oF && zF(2);
        const vF = pF >> 3 | jF[HF.b + 1] << 5 | jF[HF.b + 2] << 13;
        vF > HF.m && zF(0), 0 == oF && HF.y + vF > HF.u && zF(0);
        const WF = 1 == oF ? 4 : 3 + vF;
        if (FF < WF) {
          this.needed = WF;
          break
        }
        if (YF(jF, HF, HF.w) || zF(5), HF.e = HF.y, (HF.y > HF.u || HF.l && HF.y != HF.u) && zF(0), HF.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = HF.y;
      const oF = jF.subarray(HF.b);
      this.parts = oF.length ? [oF] : [], this.dz = oF.length, HF.b = 0
    }
  }
  class QF {
    post;
    href = "";
    gq = null;
    given = 0;
    stopped = !1;
    constructor(FF) {
      this.post = FF
    }
    take(jF) {
      if (!this.stopped) try {
        this.answer(jF)
      } catch (pF) {
        this.stop(pF instanceof RangeError ? `out of memory decoding ${this.href}: ${FF(pF)}` : `${this.href} did not decode: ${FF(pF)}`)
      }
    }
    answer(FF) {
      if (null === this.gq) {
        const [jF, pF] = FF;
        return this.href = jF, void(this.gq = new XF(pF))
      }
      if (null === FF) return void this.stop(`${this.href} ended before its module did`);
      const jF = this.gq;
      jF.push(FF);
      const {
        output: pF,
        decoded: HF
      } = jF;
      if (null !== pF && HF > this.given) {
        const FF = pF.slice(this.given, HF).buffer;
        this.given = HF, this.post(FF, [FF])
      }
      jF.done && this.stop(!0)
    }
    stop(FF) {
      this.stopped = !0, this.post(FF)
    }
  }
  const mF = globalThis.WorkerGlobalScope;
  if (void 0 !== mF && globalThis instanceof mF) {
    const FF = globalThis,
      jF = new QF((function(jF) {
        let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        FF.postMessage(jF, pF)
      }));
    FF.addEventListener("message", (FF => {
      let {
        data: pF
      } = FF;
      jF.take(pF)
    }))
  }
})();