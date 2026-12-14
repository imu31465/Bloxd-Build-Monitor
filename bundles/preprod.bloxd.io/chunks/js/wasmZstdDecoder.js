(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var TT = __webpack_require__.u,
        wT = __webpack_require__.e,
        NT = {},
        dT = {};
      __webpack_require__.u = function(wT) {
        return TT(wT) + (NT.hasOwnProperty(wT) ? "?" + NT[wT] : "")
      }, __webpack_require__.e = function(yT) {
        return wT(yT).catch((function(wT) {
          var rT = dT.hasOwnProperty(yT) ? dT[yT] : 4;
          if (rT < 1) {
            var xT = TT(yT);
            if (wT.message = "Loading chunk " + yT + " failed after 4 retries.\n(" + xT + ")", wT.request = xT, NT[yT] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete dT[yT]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === wT.code) {
              var YT = __webpack_require__.miniCssF(yT);
              wT.message = wT.message.replace("Loading chunk", "Loading CSS chunk").replace(xT, YT), wT.request = YT, "function" === typeof reportError ? reportError(wT) : console.error(wT);
              var GT = [];
              return __webpack_require__.f.j(yT, GT), Promise.all(GT)
            }
            throw wT
          }
          return new Promise((function(TT) {
            var wT = 4 - rT + 1;
            setTimeout((function() {
              var wT = "cache-bust=" + Date.now();
              NT[yT] = wT, dT[yT] = rT - 1, TT(__webpack_require__.e(yT))
            }), function(TT) {
              return 500 * Math.pow(2, TT)
            }(wT))
          }))
        }))
      }
    }
  })();

  function TT(TT) {
    return TT instanceof Error ? TT.message : String(TT)
  }
  const wT = ArrayBuffer,
    NT = Uint8Array,
    dT = Uint16Array,
    yT = Int16Array,
    rT = Int32Array,
    xT = (TT, wT, dT) => {
      if (NT.prototype.slice) return NT.prototype.slice.call(TT, wT, dT);
      (null == wT || wT < 0) && (wT = 0), (null == dT || dT > TT.length) && (dT = TT.length);
      const yT = new NT(dT - wT);
      return yT.set(TT.subarray(wT, dT)), yT
    },
    YT = (TT, wT, dT, yT) => {
      if (NT.prototype.fill) return NT.prototype.fill.call(TT, wT, dT, yT);
      for ((null == dT || dT < 0) && (dT = 0), (null == yT || yT > TT.length) && (yT = TT.length); dT < yT; ++dT) TT[dT] = wT;
      return TT
    },
    GT = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    oT = (TT, wT, NT) => {
      const dT = new Error(wT || GT[TT]);
      if (dT.code = TT, Error.captureStackTrace && Error.captureStackTrace(dT, oT), !NT) throw dT;
      return dT
    },
    VT = (TT, wT, NT) => {
      let dT = 0,
        yT = 0;
      for (; dT < NT; ++dT) yT |= TT[wT++] << (dT << 3);
      return yT
    },
    hT = (TT, wT) => {
      const dT = TT[0] | TT[1] << 8 | TT[2] << 16;
      if (3126568 == dT && 253 == TT[3]) {
        const dT = TT[4],
          yT = dT >> 5 & 1,
          xT = dT >> 2 & 1,
          YT = 3 & dT,
          GT = dT >> 6;
        8 & dT && oT(0);
        let hT = 6 - yT;
        const mT = 3 == YT ? 4 : YT,
          WT = VT(TT, hT, mT);
        hT += mT;
        const BT = GT ? 1 << GT : yT,
          FT = VT(TT, hT, BT) + (1 == GT && 256);
        let RT = FT;
        if (!yT) {
          const wT = 1 << 10 + (TT[5] >> 3);
          RT = wT + (wT >> 3) * (7 & TT[5])
        }
        RT > 2145386496 && oT(1);
        const ST = new NT((1 == wT ? FT || RT : wT ? 0 : RT) + 12);
        return ST[0] = 1, ST[4] = 4, ST[8] = 8, {
          b: hT + BT,
          y: 0,
          l: 0,
          d: WT,
          w: wT && 1 != wT ? wT : ST.subarray(12),
          e: RT,
          o: new rT(ST.buffer, 0, 3),
          u: FT,
          c: xT,
          m: Math.min(131072, RT)
        }
      }
      if (25481893 == (dT >> 4 | TT[3] << 20)) return 8 + (((yT = TT)[xT = 4] | yT[xT + 1] << 8 | yT[xT + 2] << 16 | yT[xT + 3] << 24) >>> 0);
      var yT, xT;
      oT(0)
    },
    mT = TT => {
      let wT = 0;
      for (; 1 << wT <= TT; ++wT);
      return wT - 1
    },
    WT = (TT, rT, xT) => {
      let YT = 4 + (rT << 3);
      const GT = 5 + (15 & TT[rT]);
      GT > xT && oT(3);
      const VT = 1 << GT;
      let hT = VT,
        WT = -1,
        BT = -1,
        FT = -1,
        RT = VT;
      const ST = new wT(512 + (VT << 2)),
        AT = new yT(ST, 0, 256),
        DT = new dT(ST, 0, 256),
        MT = new dT(ST, 512, VT),
        uT = 512 + (VT << 1),
        fT = new NT(ST, uT, VT),
        kT = new NT(ST, uT + VT);
      for (; WT < 255 && hT > 0;) {
        const wT = mT(hT + 1),
          NT = YT >> 3,
          dT = (1 << wT + 1) - 1;
        let yT = (TT[NT] | TT[NT + 1] << 8 | TT[NT + 2] << 16) >> (7 & YT) & dT;
        const rT = (1 << wT) - 1,
          xT = dT - hT - 1,
          GT = yT & rT;
        if (GT < xT ? (YT += wT, yT = GT) : (YT += wT + 1, yT > rT && (yT -= xT)), AT[++WT] = --yT, -1 == yT ? (hT += yT, fT[--RT] = WT) : hT -= yT, !yT)
          do {
            const wT = YT >> 3;
            BT = (TT[wT] | TT[wT + 1] << 8) >> (7 & YT) & 3, YT += 2, WT += BT
          } while (3 == BT)
      }(WT > 255 || hT) && oT(0);
      let XT = 0;
      const UT = (VT >> 1) + (VT >> 3) + 3,
        lT = VT - 1;
      for (let wT = 0; wT <= WT; ++wT) {
        const TT = AT[wT];
        if (TT < 1) DT[wT] = -TT;
        else
          for (FT = 0; FT < TT; ++FT) {
            fT[XT] = wT;
            do {
              XT = XT + UT & lT
            } while (XT >= RT)
          }
      }
      for (XT && oT(0), FT = 0; FT < VT; ++FT) {
        const TT = DT[fT[FT]]++,
          wT = kT[FT] = GT - mT(TT);
        MT[FT] = (TT << wT) - VT
      }
      return [YT + 7 >> 3, {
        b: GT,
        s: fT,
        n: kT,
        t: MT
      }]
    },
    BT = WT(new NT([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    FT = WT(new NT([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    RT = WT(new NT([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    ST = (TT, wT) => {
      const NT = TT.length,
        dT = new rT(NT);
      for (let yT = 0; yT < NT; ++yT) dT[yT] = wT, wT += 1 << TT[yT];
      return dT
    },
    AT = new NT(new rT([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    DT = ST(AT, 0),
    MT = new NT(new rT([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    uT = ST(MT, 3),
    fT = (TT, wT, NT) => {
      const dT = TT.length,
        yT = wT.length,
        rT = TT[dT - 1],
        xT = (1 << NT.b) - 1,
        YT = -NT.b;
      rT || oT(0);
      let GT = 0,
        VT = NT.b,
        hT = (dT << 3) - 8 + mT(rT) - VT,
        WT = -1;
      for (; hT > YT && WT < yT;) {
        const dT = hT >> 3;
        GT = (GT << VT | (TT[dT] | TT[dT + 1] << 8 | TT[dT + 2] << 16) >> (7 & hT)) & xT, wT[++WT] = NT.s[GT], hT -= VT = NT.n[GT]
      }
      hT == YT && WT + 1 == yT || oT(0)
    },
    kT = (TT, wT, NT) => {
      let dT = 6;
      const yT = wT.length + 3 >> 2,
        rT = yT << 1,
        xT = yT + rT;
      fT(TT.subarray(dT, dT += TT[0] | TT[1] << 8), wT.subarray(0, yT), NT), fT(TT.subarray(dT, dT += TT[2] | TT[3] << 8), wT.subarray(yT, rT), NT), fT(TT.subarray(dT, dT += TT[4] | TT[5] << 8), wT.subarray(rT, xT), NT), fT(TT.subarray(dT), wT.subarray(xT), NT)
    },
    XT = (TT, wT, yT) => {
      let rT = wT.b;
      const GT = TT[rT],
        VT = GT >> 1 & 3;
      wT.l = 1 & GT;
      const hT = GT >> 3 | TT[rT + 1] << 5 | TT[rT + 2] << 13,
        ST = (rT += 3) + hT;
      if (1 == VT) {
        if (rT >= TT.length) return;
        return wT.b = rT + 1, yT ? (YT(yT, TT[rT], wT.y, wT.y += hT), yT) : YT(new NT(hT), TT[rT])
      }
      if (!(ST > TT.length)) {
        if (0 == VT) return wT.b = ST, yT ? (yT.set(TT.subarray(rT, ST), wT.y), wT.y += hT, yT) : xT(TT, rT, ST);
        if (2 == VT) {
          const GT = TT[rT],
            VT = 3 & GT,
            hT = GT >> 2 & 3;
          let XT = GT >> 4,
            UT = 0,
            lT = 0;
          VT < 2 ? 1 & hT ? XT |= TT[++rT] << 4 | (2 & hT && TT[++rT] << 12) : XT = GT >> 3 : (lT = hT, hT < 2 ? (XT |= (63 & TT[++rT]) << 4, UT = TT[rT] >> 6 | TT[++rT] << 2) : 2 == hT ? (XT |= TT[++rT] << 4 | (3 & TT[++rT]) << 12, UT = TT[rT] >> 2 | TT[++rT] << 6) : (XT |= TT[++rT] << 4 | (63 & TT[++rT]) << 12, UT = TT[rT] >> 6 | TT[++rT] << 2 | TT[++rT] << 10)), ++rT;
          let bT = yT ? yT.subarray(wT.y, wT.y + wT.m) : new NT(wT.m),
            gT = bT.length - XT;
          if (gT < 0 && oT(0), 0 == VT) bT.set(TT.subarray(rT, rT += XT), gT);
          else if (1 == VT) YT(bT, TT[rT++], gT);
          else {
            let yT = wT.h;
            if (2 == VT) {
              const xT = ((TT, wT) => {
                let yT = 0,
                  rT = -1;
                const xT = new NT(292),
                  GT = TT[wT],
                  VT = xT.subarray(0, 256),
                  hT = xT.subarray(256, 268),
                  BT = new dT(xT.buffer, 268);
                if (GT < 128) {
                  const [NT, dT] = WT(TT, wT + 1, 6), yT = NT << 3, xT = TT[wT += GT];
                  xT || oT(0);
                  let YT = 0,
                    hT = 0,
                    BT = dT.b,
                    FT = BT,
                    RT = (++wT << 3) - 8 + mT(xT);
                  for (; rT > 254 && oT(0), RT -= BT, !(RT < yT);) {
                    let wT = RT >> 3;
                    if (YT += (TT[wT] | TT[wT + 1] << 8) >> (7 & RT) & (1 << BT) - 1, VT[++rT] = dT.s[YT], RT -= FT, RT < yT) break;
                    wT = RT >> 3, hT += (TT[wT] | TT[wT + 1] << 8) >> (7 & RT) & (1 << FT) - 1, VT[++rT] = dT.s[hT], BT = dT.n[YT], YT = dT.t[YT], FT = dT.n[hT], hT = dT.t[hT]
                  }++rT > 255 && oT(0)
                } else {
                  for (rT = GT - 127; yT < rT; yT += 2) {
                    const NT = TT[++wT];
                    VT[yT] = NT >> 4, VT[yT + 1] = 15 & NT
                  }++wT
                }
                let FT = 0;
                for (yT = 0; yT < rT; ++yT) {
                  const TT = VT[yT];
                  TT > 11 && oT(0), FT += TT && 1 << TT - 1
                }
                const RT = mT(FT) + 1,
                  ST = 1 << RT,
                  AT = ST - FT;
                for (AT & AT - 1 && oT(0), VT[rT++] = mT(AT) + 1, yT = 0; yT < rT; ++yT) {
                  const TT = VT[yT];
                  ++hT[VT[yT] = TT && RT + 1 - TT]
                }
                const DT = new NT(ST << 1),
                  MT = DT.subarray(0, ST),
                  uT = DT.subarray(ST);
                for (BT[RT] = 0, yT = RT; yT > 0; --yT) {
                  const TT = BT[yT];
                  YT(uT, yT, TT, BT[yT - 1] = TT + hT[yT] * (1 << RT - yT))
                }
                for (BT[0] != ST && oT(0), yT = 0; yT < rT; ++yT) {
                  const TT = VT[yT];
                  if (TT) {
                    const wT = BT[TT];
                    YT(MT, yT, wT, BT[TT] = wT + (1 << RT - TT))
                  }
                }
                return [wT, {
                  n: uT,
                  b: RT,
                  s: MT
                }]
              })(TT, rT);
              UT += rT - (rT = xT[0]), wT.h = yT = xT[1]
            } else yT || oT(0);
            (lT ? kT : fT)(TT.subarray(rT, rT += UT), bT.subarray(gT), yT)
          }
          let eT = TT[rT++];
          if (eT) {
            255 == eT ? eT = 32512 + (TT[rT++] | TT[rT++] << 8) : eT > 127 && (eT = eT - 128 << 8 | TT[rT++]);
            const YT = TT[rT++];
            3 & YT && oT(0);
            const GT = [FT, RT, BT];
            for (let yT = 2; yT > -1; --yT) {
              const xT = YT >> 2 + (yT << 1) & 3;
              if (1 == xT) {
                const wT = new NT([0, 0, TT[rT++]]);
                GT[yT] = {
                  s: wT.subarray(2, 3),
                  n: wT.subarray(0, 1),
                  t: new dT(wT.buffer, 0, 1),
                  b: 0
                }
              } else 2 == xT ? [rT, GT[yT]] = WT(TT, rT, 9 - (1 & yT)) : 3 == xT && (wT.t || oT(0), GT[yT] = wT.t[yT])
            }
            const [VT, hT, fT] = wT.t = GT, kT = TT[ST - 1];
            kT || oT(0);
            let XT = (ST << 3) - 8 + mT(kT) - fT.b,
              UT = XT >> 3,
              lT = 0,
              LT = (TT[UT] | TT[UT + 1] << 8) >> (7 & XT) & (1 << fT.b) - 1;
            UT = (XT -= hT.b) >> 3;
            let ET = (TT[UT] | TT[UT + 1] << 8) >> (7 & XT) & (1 << hT.b) - 1;
            UT = (XT -= VT.b) >> 3;
            let iT = (TT[UT] | TT[UT + 1] << 8) >> (7 & XT) & (1 << VT.b) - 1;
            for (++eT; --eT;) {
              const NT = fT.s[LT],
                dT = fT.n[LT],
                yT = VT.s[iT],
                rT = VT.n[iT],
                xT = hT.s[ET],
                YT = hT.n[ET];
              UT = (XT -= xT) >> 3;
              const GT = 1 << xT;
              let mT = GT + ((TT[UT] | TT[UT + 1] << 8 | TT[UT + 2] << 16 | TT[UT + 3] << 24) >>> (7 & XT) & GT - 1);
              UT = (XT -= MT[yT]) >> 3;
              let WT = uT[yT] + ((TT[UT] | TT[UT + 1] << 8 | TT[UT + 2] << 16) >> (7 & XT) & (1 << MT[yT]) - 1);
              UT = (XT -= AT[NT]) >> 3;
              const BT = DT[NT] + ((TT[UT] | TT[UT + 1] << 8 | TT[UT + 2] << 16) >> (7 & XT) & (1 << AT[NT]) - 1);
              if ((XT < 0 || gT + BT > bT.length || lT + BT + WT > bT.length) && oT(0), UT = (XT -= dT) >> 3, LT = fT.t[LT] + ((TT[UT] | TT[UT + 1] << 8) >> (7 & XT) & (1 << dT) - 1), UT = (XT -= rT) >> 3, iT = VT.t[iT] + ((TT[UT] | TT[UT + 1] << 8) >> (7 & XT) & (1 << rT) - 1), UT = (XT -= YT) >> 3, ET = hT.t[ET] + ((TT[UT] | TT[UT + 1] << 8) >> (7 & XT) & (1 << YT) - 1), mT > 3) wT.o[2] = wT.o[1], wT.o[1] = wT.o[0], wT.o[0] = mT -= 3;
              else {
                const TT = mT - (0 != BT);
                TT ? (mT = 3 == TT ? wT.o[0] - 1 : wT.o[TT], TT > 1 && (wT.o[2] = wT.o[1]), wT.o[1] = wT.o[0], wT.o[0] = mT) : mT = wT.o[0]
              }
              for (let TT = 0; TT < BT; ++TT) bT[lT + TT] = bT[gT + TT];
              lT += BT, gT += BT;
              let FT = lT - mT;
              if (FT < 0) {
                let TT = -FT;
                const NT = wT.e + FT;
                NT < 0 && oT(4), TT > WT && (TT = WT);
                for (let dT = 0; dT < TT; ++dT) bT[lT + dT] = wT.w[NT + dT];
                lT += TT, WT -= TT, FT = 0
              }
              for (let TT = 0; TT < WT; ++TT) bT[lT + TT] = bT[FT + TT];
              lT += WT
            }
            if (lT != gT)
              for (; gT < bT.length;) bT[lT++] = bT[gT++];
            else lT = bT.length;
            yT ? wT.y += lT : bT = xT(bT, 0, lT)
          } else if (yT) {
            if (wT.y += XT, gT)
              for (let TT = 0; TT < XT; ++TT) bT[TT] = bT[gT + TT]
          } else gT && (bT = xT(bT, gT));
          return wT.b = ST, bT
        }
        oT(2)
      }
    };
  class UT {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(TT) {
      this.size = TT
    }
    push(TT) {
      if (this.done) return;
      if (this.parts.push(TT), this.held += TT.length, this.held < this.needed) return;
      const wT = ((TT, wT) => {
        if (1 == TT.length) return TT[0];
        const dT = new NT(wT);
        for (let NT = 0, yT = 0; NT < TT.length; ++NT) {
          const wT = TT[NT];
          dT.set(wT, yT), yT += wT.length
        }
        return dT
      })(this.parts, this.held);
      let dT = this.st;
      if (!dT) {
        const TT = hT(wT, new NT(0));
        "number" != typeof TT && TT.u === this.size || oT(0, `not a zstd frame of ${this.size} bytes`), dT = this.st = hT(wT, 1), dT.e = 0, this.output = dT.w
      }
      for (;;) {
        const TT = wT.length - dT.b;
        if (TT < 3) {
          this.needed = 3;
          break
        }
        const NT = wT[dT.b],
          yT = NT >> 1 & 3;
        3 == yT && oT(2);
        const rT = NT >> 3 | wT[dT.b + 1] << 5 | wT[dT.b + 2] << 13;
        rT > dT.m && oT(0), 0 == yT && dT.y + rT > dT.u && oT(0);
        const xT = 1 == yT ? 4 : 3 + rT;
        if (TT < xT) {
          this.needed = xT;
          break
        }
        if (XT(wT, dT, dT.w) || oT(5), dT.e = dT.y, (dT.y > dT.u || dT.l && dT.y != dT.u) && oT(0), dT.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = dT.y;
      const yT = wT.subarray(dT.b);
      this.parts = yT.length ? [yT] : [], this.held = yT.length, dT.b = 0
    }
  }
  class lT {
    post;
    href = "";
    jh = null;
    given = 0;
    stopped = !1;
    constructor(TT) {
      this.post = TT
    }
    take(wT) {
      if (!this.stopped) try {
        this.answer(wT)
      } catch (NT) {
        this.stop(NT instanceof RangeError ? `out of memory decoding ${this.href}: ${TT(NT)}` : `${this.href} did not decode: ${TT(NT)}`)
      }
    }
    answer(TT) {
      if (null === this.jh) {
        const [wT, NT] = TT;
        return this.href = wT, void(this.jh = new UT(NT))
      }
      if (null === TT) return void this.stop(`${this.href} ended before its module did`);
      const wT = this.jh;
      wT.push(TT);
      const {
        output: NT,
        decoded: dT
      } = wT;
      if (null !== NT && dT > this.given) {
        const TT = NT.slice(this.given, dT).buffer;
        this.given = dT, this.post(TT, [TT])
      }
      wT.done && this.stop(!0)
    }
    stop(TT) {
      this.stopped = !0, this.post(TT)
    }
  }
  const bT = globalThis.WorkerGlobalScope;
  if (void 0 !== bT && globalThis instanceof bT) {
    const TT = globalThis,
      wT = new lT((function(wT) {
        let NT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        TT.postMessage(wT, NT)
      }));
    TT.addEventListener("message", (TT => {
      let {
        data: NT
      } = TT;
      wT.take(NT)
    }))
  }
})();