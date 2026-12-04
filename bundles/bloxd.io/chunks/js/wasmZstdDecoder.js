(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var FF = __webpack_require__.u,
        cF = __webpack_require__.e,
        IF = {},
        KF = {};
      __webpack_require__.u = function(cF) {
        return FF(cF) + (IF.hasOwnProperty(cF) ? "?" + IF[cF] : "")
      }, __webpack_require__.e = function(sF) {
        return cF(sF).catch((function(cF) {
          var AF = KF.hasOwnProperty(sF) ? KF[sF] : 4;
          if (AF < 1) {
            var uF = FF(sF);
            if (cF.message = "Loading chunk " + sF + " failed after 4 retries.\n(" + uF + ")", cF.request = uF, IF[sF] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete KF[sF]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === cF.code) {
              var iF = __webpack_require__.miniCssF(sF);
              cF.message = cF.message.replace("Loading chunk", "Loading CSS chunk").replace(uF, iF), cF.request = iF, "function" === typeof reportError ? reportError(cF) : console.error(cF);
              var bF = [];
              return __webpack_require__.f.j(sF, bF), Promise.all(bF)
            }
            throw cF
          }
          return new Promise((function(FF) {
            var cF = 4 - AF + 1;
            setTimeout((function() {
              var cF = "cache-bust=" + Date.now();
              IF[sF] = cF, KF[sF] = AF - 1, FF(__webpack_require__.e(sF))
            }), function(FF) {
              return 500 * Math.pow(2, FF)
            }(cF))
          }))
        }))
      }
    }
  })();

  function FF(FF) {
    return FF instanceof Error ? FF.message : String(FF)
  }
  const cF = ArrayBuffer,
    IF = Uint8Array,
    KF = Uint16Array,
    sF = Int16Array,
    AF = Int32Array,
    uF = (FF, cF, KF) => {
      if (IF.prototype.slice) return IF.prototype.slice.call(FF, cF, KF);
      (null == cF || cF < 0) && (cF = 0), (null == KF || KF > FF.length) && (KF = FF.length);
      const sF = new IF(KF - cF);
      return sF.set(FF.subarray(cF, KF)), sF
    },
    iF = (FF, cF, KF, sF) => {
      if (IF.prototype.fill) return IF.prototype.fill.call(FF, cF, KF, sF);
      for ((null == KF || KF < 0) && (KF = 0), (null == sF || sF > FF.length) && (sF = FF.length); KF < sF; ++KF) FF[KF] = cF;
      return FF
    },
    bF = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    oF = (FF, cF, IF) => {
      const KF = new Error(cF || bF[FF]);
      if (KF.code = FF, Error.captureStackTrace && Error.captureStackTrace(KF, oF), !IF) throw KF;
      return KF
    },
    rF = (FF, cF, IF) => {
      let KF = 0,
        sF = 0;
      for (; KF < IF; ++KF) sF |= FF[cF++] << (KF << 3);
      return sF
    },
    GF = (FF, cF) => {
      const KF = FF[0] | FF[1] << 8 | FF[2] << 16;
      if (3126568 == KF && 253 == FF[3]) {
        const KF = FF[4],
          sF = KF >> 5 & 1,
          uF = KF >> 2 & 1,
          iF = 3 & KF,
          bF = KF >> 6;
        8 & KF && oF(0);
        let GF = 6 - sF;
        const kF = 3 == iF ? 4 : iF,
          QF = rF(FF, GF, kF);
        GF += kF;
        const YF = bF ? 1 << bF : sF,
          zF = rF(FF, GF, YF) + (1 == bF && 256);
        let BF = zF;
        if (!sF) {
          const cF = 1 << 10 + (FF[5] >> 3);
          BF = cF + (cF >> 3) * (7 & FF[5])
        }
        BF > 2145386496 && oF(1);
        const JF = new IF((1 == cF ? zF || BF : cF ? 0 : BF) + 12);
        return JF[0] = 1, JF[4] = 4, JF[8] = 8, {
          b: GF + YF,
          y: 0,
          l: 0,
          d: QF,
          w: cF && 1 != cF ? cF : JF.subarray(12),
          e: BF,
          o: new AF(JF.buffer, 0, 3),
          u: zF,
          c: uF,
          m: Math.min(131072, BF)
        }
      }
      if (25481893 == (KF >> 4 | FF[3] << 20)) return 8 + (((sF = FF)[uF = 4] | sF[uF + 1] << 8 | sF[uF + 2] << 16 | sF[uF + 3] << 24) >>> 0);
      var sF, uF;
      oF(0)
    },
    kF = FF => {
      let cF = 0;
      for (; 1 << cF <= FF; ++cF);
      return cF - 1
    },
    QF = (FF, AF, uF) => {
      let iF = 4 + (AF << 3);
      const bF = 5 + (15 & FF[AF]);
      bF > uF && oF(3);
      const rF = 1 << bF;
      let GF = rF,
        QF = -1,
        YF = -1,
        zF = -1,
        BF = rF;
      const JF = new cF(512 + (rF << 2)),
        SF = new sF(JF, 0, 256),
        VF = new KF(JF, 0, 256),
        tF = new KF(JF, 512, rF),
        RF = 512 + (rF << 1),
        pF = new IF(JF, RF, rF),
        fF = new IF(JF, RF + rF);
      for (; QF < 255 && GF > 0;) {
        const cF = kF(GF + 1),
          IF = iF >> 3,
          KF = (1 << cF + 1) - 1;
        let sF = (FF[IF] | FF[IF + 1] << 8 | FF[IF + 2] << 16) >> (7 & iF) & KF;
        const AF = (1 << cF) - 1,
          uF = KF - GF - 1,
          bF = sF & AF;
        if (bF < uF ? (iF += cF, sF = bF) : (iF += cF + 1, sF > AF && (sF -= uF)), SF[++QF] = --sF, -1 == sF ? (GF += sF, pF[--BF] = QF) : GF -= sF, !sF)
          do {
            const cF = iF >> 3;
            YF = (FF[cF] | FF[cF + 1] << 8) >> (7 & iF) & 3, iF += 2, QF += YF
          } while (3 == YF)
      }(QF > 255 || GF) && oF(0);
      let MF = 0;
      const eF = (rF >> 1) + (rF >> 3) + 3,
        DF = rF - 1;
      for (let cF = 0; cF <= QF; ++cF) {
        const FF = SF[cF];
        if (FF < 1) VF[cF] = -FF;
        else
          for (zF = 0; zF < FF; ++zF) {
            pF[MF] = cF;
            do {
              MF = MF + eF & DF
            } while (MF >= BF)
          }
      }
      for (MF && oF(0), zF = 0; zF < rF; ++zF) {
        const FF = VF[pF[zF]]++,
          cF = fF[zF] = bF - kF(FF);
        tF[zF] = (FF << cF) - rF
      }
      return [iF + 7 >> 3, {
        b: bF,
        s: pF,
        n: fF,
        t: tF
      }]
    },
    YF = QF(new IF([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    zF = QF(new IF([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    BF = QF(new IF([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    JF = (FF, cF) => {
      const IF = FF.length,
        KF = new AF(IF);
      for (let sF = 0; sF < IF; ++sF) KF[sF] = cF, cF += 1 << FF[sF];
      return KF
    },
    SF = new IF(new AF([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    VF = JF(SF, 0),
    tF = new IF(new AF([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    RF = JF(tF, 3),
    pF = (FF, cF, IF) => {
      const KF = FF.length,
        sF = cF.length,
        AF = FF[KF - 1],
        uF = (1 << IF.b) - 1,
        iF = -IF.b;
      AF || oF(0);
      let bF = 0,
        rF = IF.b,
        GF = (KF << 3) - 8 + kF(AF) - rF,
        QF = -1;
      for (; GF > iF && QF < sF;) {
        const KF = GF >> 3;
        bF = (bF << rF | (FF[KF] | FF[KF + 1] << 8 | FF[KF + 2] << 16) >> (7 & GF)) & uF, cF[++QF] = IF.s[bF], GF -= rF = IF.n[bF]
      }
      GF == iF && QF + 1 == sF || oF(0)
    },
    fF = (FF, cF, IF) => {
      let KF = 6;
      const sF = cF.length + 3 >> 2,
        AF = sF << 1,
        uF = sF + AF;
      pF(FF.subarray(KF, KF += FF[0] | FF[1] << 8), cF.subarray(0, sF), IF), pF(FF.subarray(KF, KF += FF[2] | FF[3] << 8), cF.subarray(sF, AF), IF), pF(FF.subarray(KF, KF += FF[4] | FF[5] << 8), cF.subarray(AF, uF), IF), pF(FF.subarray(KF), cF.subarray(uF), IF)
    },
    MF = (FF, cF, sF) => {
      let AF = cF.b;
      const bF = FF[AF],
        rF = bF >> 1 & 3;
      cF.l = 1 & bF;
      const GF = bF >> 3 | FF[AF + 1] << 5 | FF[AF + 2] << 13,
        JF = (AF += 3) + GF;
      if (1 == rF) {
        if (AF >= FF.length) return;
        return cF.b = AF + 1, sF ? (iF(sF, FF[AF], cF.y, cF.y += GF), sF) : iF(new IF(GF), FF[AF])
      }
      if (!(JF > FF.length)) {
        if (0 == rF) return cF.b = JF, sF ? (sF.set(FF.subarray(AF, JF), cF.y), cF.y += GF, sF) : uF(FF, AF, JF);
        if (2 == rF) {
          const bF = FF[AF],
            rF = 3 & bF,
            GF = bF >> 2 & 3;
          let MF = bF >> 4,
            eF = 0,
            DF = 0;
          rF < 2 ? 1 & GF ? MF |= FF[++AF] << 4 | (2 & GF && FF[++AF] << 12) : MF = bF >> 3 : (DF = GF, GF < 2 ? (MF |= (63 & FF[++AF]) << 4, eF = FF[AF] >> 6 | FF[++AF] << 2) : 2 == GF ? (MF |= FF[++AF] << 4 | (3 & FF[++AF]) << 12, eF = FF[AF] >> 2 | FF[++AF] << 6) : (MF |= FF[++AF] << 4 | (63 & FF[++AF]) << 12, eF = FF[AF] >> 6 | FF[++AF] << 2 | FF[++AF] << 10)), ++AF;
          let LF = sF ? sF.subarray(cF.y, cF.y + cF.m) : new IF(cF.m),
            CF = LF.length - MF;
          if (CF < 0 && oF(0), 0 == rF) LF.set(FF.subarray(AF, AF += MF), CF);
          else if (1 == rF) iF(LF, FF[AF++], CF);
          else {
            let sF = cF.h;
            if (2 == rF) {
              const uF = ((FF, cF) => {
                let sF = 0,
                  AF = -1;
                const uF = new IF(292),
                  bF = FF[cF],
                  rF = uF.subarray(0, 256),
                  GF = uF.subarray(256, 268),
                  YF = new KF(uF.buffer, 268);
                if (bF < 128) {
                  const [IF, KF] = QF(FF, cF + 1, 6), sF = IF << 3, uF = FF[cF += bF];
                  uF || oF(0);
                  let iF = 0,
                    GF = 0,
                    YF = KF.b,
                    zF = YF,
                    BF = (++cF << 3) - 8 + kF(uF);
                  for (; AF > 254 && oF(0), BF -= YF, !(BF < sF);) {
                    let cF = BF >> 3;
                    if (iF += (FF[cF] | FF[cF + 1] << 8) >> (7 & BF) & (1 << YF) - 1, rF[++AF] = KF.s[iF], BF -= zF, BF < sF) break;
                    cF = BF >> 3, GF += (FF[cF] | FF[cF + 1] << 8) >> (7 & BF) & (1 << zF) - 1, rF[++AF] = KF.s[GF], YF = KF.n[iF], iF = KF.t[iF], zF = KF.n[GF], GF = KF.t[GF]
                  }++AF > 255 && oF(0)
                } else {
                  for (AF = bF - 127; sF < AF; sF += 2) {
                    const IF = FF[++cF];
                    rF[sF] = IF >> 4, rF[sF + 1] = 15 & IF
                  }++cF
                }
                let zF = 0;
                for (sF = 0; sF < AF; ++sF) {
                  const FF = rF[sF];
                  FF > 11 && oF(0), zF += FF && 1 << FF - 1
                }
                const BF = kF(zF) + 1,
                  JF = 1 << BF,
                  SF = JF - zF;
                for (SF & SF - 1 && oF(0), rF[AF++] = kF(SF) + 1, sF = 0; sF < AF; ++sF) {
                  const FF = rF[sF];
                  ++GF[rF[sF] = FF && BF + 1 - FF]
                }
                const VF = new IF(JF << 1),
                  tF = VF.subarray(0, JF),
                  RF = VF.subarray(JF);
                for (YF[BF] = 0, sF = BF; sF > 0; --sF) {
                  const FF = YF[sF];
                  iF(RF, sF, FF, YF[sF - 1] = FF + GF[sF] * (1 << BF - sF))
                }
                for (YF[0] != JF && oF(0), sF = 0; sF < AF; ++sF) {
                  const FF = rF[sF];
                  if (FF) {
                    const cF = YF[FF];
                    iF(tF, sF, cF, YF[FF] = cF + (1 << BF - FF))
                  }
                }
                return [cF, {
                  n: RF,
                  b: BF,
                  s: tF
                }]
              })(FF, AF);
              eF += AF - (AF = uF[0]), cF.h = sF = uF[1]
            } else sF || oF(0);
            (DF ? fF : pF)(FF.subarray(AF, AF += eF), LF.subarray(CF), sF)
          }
          let xF = FF[AF++];
          if (xF) {
            255 == xF ? xF = 32512 + (FF[AF++] | FF[AF++] << 8) : xF > 127 && (xF = xF - 128 << 8 | FF[AF++]);
            const iF = FF[AF++];
            3 & iF && oF(0);
            const bF = [zF, BF, YF];
            for (let sF = 2; sF > -1; --sF) {
              const uF = iF >> 2 + (sF << 1) & 3;
              if (1 == uF) {
                const cF = new IF([0, 0, FF[AF++]]);
                bF[sF] = {
                  s: cF.subarray(2, 3),
                  n: cF.subarray(0, 1),
                  t: new KF(cF.buffer, 0, 1),
                  b: 0
                }
              } else 2 == uF ? [AF, bF[sF]] = QF(FF, AF, 9 - (1 & sF)) : 3 == uF && (cF.t || oF(0), bF[sF] = cF.t[sF])
            }
            const [rF, GF, pF] = cF.t = bF, fF = FF[JF - 1];
            fF || oF(0);
            let MF = (JF << 3) - 8 + kF(fF) - pF.b,
              eF = MF >> 3,
              DF = 0,
              aF = (FF[eF] | FF[eF + 1] << 8) >> (7 & MF) & (1 << pF.b) - 1;
            eF = (MF -= GF.b) >> 3;
            let qF = (FF[eF] | FF[eF + 1] << 8) >> (7 & MF) & (1 << GF.b) - 1;
            eF = (MF -= rF.b) >> 3;
            let PF = (FF[eF] | FF[eF + 1] << 8) >> (7 & MF) & (1 << rF.b) - 1;
            for (++xF; --xF;) {
              const IF = pF.s[aF],
                KF = pF.n[aF],
                sF = rF.s[PF],
                AF = rF.n[PF],
                uF = GF.s[qF],
                iF = GF.n[qF];
              eF = (MF -= uF) >> 3;
              const bF = 1 << uF;
              let kF = bF + ((FF[eF] | FF[eF + 1] << 8 | FF[eF + 2] << 16 | FF[eF + 3] << 24) >>> (7 & MF) & bF - 1);
              eF = (MF -= tF[sF]) >> 3;
              let QF = RF[sF] + ((FF[eF] | FF[eF + 1] << 8 | FF[eF + 2] << 16) >> (7 & MF) & (1 << tF[sF]) - 1);
              eF = (MF -= SF[IF]) >> 3;
              const YF = VF[IF] + ((FF[eF] | FF[eF + 1] << 8 | FF[eF + 2] << 16) >> (7 & MF) & (1 << SF[IF]) - 1);
              if ((MF < 0 || CF + YF > LF.length || DF + YF + QF > LF.length) && oF(0), eF = (MF -= KF) >> 3, aF = pF.t[aF] + ((FF[eF] | FF[eF + 1] << 8) >> (7 & MF) & (1 << KF) - 1), eF = (MF -= AF) >> 3, PF = rF.t[PF] + ((FF[eF] | FF[eF + 1] << 8) >> (7 & MF) & (1 << AF) - 1), eF = (MF -= iF) >> 3, qF = GF.t[qF] + ((FF[eF] | FF[eF + 1] << 8) >> (7 & MF) & (1 << iF) - 1), kF > 3) cF.o[2] = cF.o[1], cF.o[1] = cF.o[0], cF.o[0] = kF -= 3;
              else {
                const FF = kF - (0 != YF);
                FF ? (kF = 3 == FF ? cF.o[0] - 1 : cF.o[FF], FF > 1 && (cF.o[2] = cF.o[1]), cF.o[1] = cF.o[0], cF.o[0] = kF) : kF = cF.o[0]
              }
              for (let FF = 0; FF < YF; ++FF) LF[DF + FF] = LF[CF + FF];
              DF += YF, CF += YF;
              let zF = DF - kF;
              if (zF < 0) {
                let FF = -zF;
                const IF = cF.e + zF;
                IF < 0 && oF(4), FF > QF && (FF = QF);
                for (let KF = 0; KF < FF; ++KF) LF[DF + KF] = cF.w[IF + KF];
                DF += FF, QF -= FF, zF = 0
              }
              for (let FF = 0; FF < QF; ++FF) LF[DF + FF] = LF[zF + FF];
              DF += QF
            }
            if (DF != CF)
              for (; CF < LF.length;) LF[DF++] = LF[CF++];
            else DF = LF.length;
            sF ? cF.y += DF : LF = uF(LF, 0, DF)
          } else if (sF) {
            if (cF.y += MF, CF)
              for (let FF = 0; FF < MF; ++FF) LF[FF] = LF[CF + FF]
          } else CF && (LF = uF(LF, CF));
          return cF.b = JF, LF
        }
        oF(2)
      }
    };
  class eF {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    nu = 0;
    needed = 18;
    size;
    constructor(FF) {
      this.size = FF
    }
    push(FF) {
      if (this.done) return;
      if (this.parts.push(FF), this.nu += FF.length, this.nu < this.needed) return;
      const cF = ((FF, cF) => {
        if (1 == FF.length) return FF[0];
        const KF = new IF(cF);
        for (let IF = 0, sF = 0; IF < FF.length; ++IF) {
          const cF = FF[IF];
          KF.set(cF, sF), sF += cF.length
        }
        return KF
      })(this.parts, this.nu);
      let KF = this.st;
      if (!KF) {
        const FF = GF(cF, new IF(0));
        "number" != typeof FF && FF.u === this.size || oF(0, `not a zstd frame of ${this.size} bytes`), KF = this.st = GF(cF, 1), KF.e = 0, this.output = KF.w
      }
      for (;;) {
        const FF = cF.length - KF.b;
        if (FF < 3) {
          this.needed = 3;
          break
        }
        const IF = cF[KF.b],
          sF = IF >> 1 & 3;
        3 == sF && oF(2);
        const AF = IF >> 3 | cF[KF.b + 1] << 5 | cF[KF.b + 2] << 13;
        AF > KF.m && oF(0), 0 == sF && KF.y + AF > KF.u && oF(0);
        const uF = 1 == sF ? 4 : 3 + AF;
        if (FF < uF) {
          this.needed = uF;
          break
        }
        if (MF(cF, KF, KF.w) || oF(5), KF.e = KF.y, (KF.y > KF.u || KF.l && KF.y != KF.u) && oF(0), KF.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = KF.y;
      const sF = cF.subarray(KF.b);
      this.parts = sF.length ? [sF] : [], this.nu = sF.length, KF.b = 0
    }
  }
  class DF {
    post;
    href = "";
    eG = null;
    given = 0;
    stopped = !1;
    constructor(FF) {
      this.post = FF
    }
    take(cF) {
      if (!this.stopped) try {
        this.answer(cF)
      } catch (IF) {
        this.stop(IF instanceof RangeError ? `out of memory decoding ${this.href}: ${FF(IF)}` : `${this.href} did not decode: ${FF(IF)}`)
      }
    }
    answer(FF) {
      if (null === this.eG) {
        const [cF, IF] = FF;
        return this.href = cF, void(this.eG = new eF(IF))
      }
      if (null === FF) return void this.stop(`${this.href} ended before its module did`);
      const cF = this.eG;
      cF.push(FF);
      const {
        output: IF,
        decoded: KF
      } = cF;
      if (null !== IF && KF > this.given) {
        const FF = IF.slice(this.given, KF).buffer;
        this.given = KF, this.post(FF, [FF])
      }
      cF.done && this.stop(!0)
    }
    stop(FF) {
      this.stopped = !0, this.post(FF)
    }
  }
  const LF = globalThis.WorkerGlobalScope;
  if (void 0 !== LF && globalThis instanceof LF) {
    const FF = globalThis,
      cF = new DF((function(cF) {
        let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        FF.postMessage(cF, IF)
      }));
    FF.addEventListener("message", (FF => {
      let {
        data: IF
      } = FF;
      cF.take(IF)
    }))
  }
})();