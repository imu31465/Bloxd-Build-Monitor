(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var II = __webpack_require__.u,
        JI = __webpack_require__.e,
        iI = {},
        pI = {};
      __webpack_require__.u = function(JI) {
        return II(JI) + (iI.hasOwnProperty(JI) ? "?" + iI[JI] : "")
      }, __webpack_require__.e = function(rI) {
        return JI(rI).catch((function(JI) {
          var mI = pI.hasOwnProperty(rI) ? pI[rI] : 4;
          if (mI < 1) {
            var EI = II(rI);
            if (JI.message = "Loading chunk " + rI + " failed after 4 retries.\n(" + EI + ")", JI.request = EI, iI[rI] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete pI[rI]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === JI.code) {
              var gI = __webpack_require__.miniCssF(rI);
              JI.message = JI.message.replace("Loading chunk", "Loading CSS chunk").replace(EI, gI), JI.request = gI, "function" === typeof reportError ? reportError(JI) : console.error(JI);
              var wI = [];
              return __webpack_require__.f.j(rI, wI), Promise.all(wI)
            }
            throw JI
          }
          return new Promise((function(II) {
            var JI = 4 - mI + 1;
            setTimeout((function() {
              var JI = "cache-bust=" + Date.now();
              iI[rI] = JI, pI[rI] = mI - 1, II(__webpack_require__.e(rI))
            }), function(II) {
              return 500 * Math.pow(2, II)
            }(JI))
          }))
        }))
      }
    }
  })();

  function II(II) {
    return II instanceof Error ? II.message : String(II)
  }
  const JI = ArrayBuffer,
    iI = Uint8Array,
    pI = Uint16Array,
    rI = Int16Array,
    mI = Int32Array,
    EI = (II, JI, pI) => {
      if (iI.prototype.slice) return iI.prototype.slice.call(II, JI, pI);
      (null == JI || JI < 0) && (JI = 0), (null == pI || pI > II.length) && (pI = II.length);
      const rI = new iI(pI - JI);
      return rI.set(II.subarray(JI, pI)), rI
    },
    gI = (II, JI, pI, rI) => {
      if (iI.prototype.fill) return iI.prototype.fill.call(II, JI, pI, rI);
      for ((null == pI || pI < 0) && (pI = 0), (null == rI || rI > II.length) && (rI = II.length); pI < rI; ++pI) II[pI] = JI;
      return II
    },
    wI = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    MI = (II, JI, iI) => {
      const pI = new Error(JI || wI[II]);
      if (pI.code = II, Error.captureStackTrace && Error.captureStackTrace(pI, MI), !iI) throw pI;
      return pI
    },
    uI = (II, JI, iI) => {
      let pI = 0,
        rI = 0;
      for (; pI < iI; ++pI) rI |= II[JI++] << (pI << 3);
      return rI
    },
    xI = (II, JI) => {
      const pI = II[0] | II[1] << 8 | II[2] << 16;
      if (3126568 == pI && 253 == II[3]) {
        const pI = II[4],
          rI = pI >> 5 & 1,
          EI = pI >> 2 & 1,
          gI = 3 & pI,
          wI = pI >> 6;
        8 & pI && MI(0);
        let xI = 6 - rI;
        const kI = 3 == gI ? 4 : gI,
          eI = uI(II, xI, kI);
        xI += kI;
        const PI = wI ? 1 << wI : rI,
          DI = uI(II, xI, PI) + (1 == wI && 256);
        let LI = DI;
        if (!rI) {
          const JI = 1 << 10 + (II[5] >> 3);
          LI = JI + (JI >> 3) * (7 & II[5])
        }
        LI > 2145386496 && MI(1);
        const XI = new iI((1 == JI ? DI || LI : JI ? 0 : LI) + 12);
        return XI[0] = 1, XI[4] = 4, XI[8] = 8, {
          b: xI + PI,
          y: 0,
          l: 0,
          d: eI,
          w: JI && 1 != JI ? JI : XI.subarray(12),
          e: LI,
          o: new mI(XI.buffer, 0, 3),
          u: DI,
          c: EI,
          m: Math.min(131072, LI)
        }
      }
      if (25481893 == (pI >> 4 | II[3] << 20)) return 8 + (((rI = II)[EI = 4] | rI[EI + 1] << 8 | rI[EI + 2] << 16 | rI[EI + 3] << 24) >>> 0);
      var rI, EI;
      MI(0)
    },
    kI = II => {
      let JI = 0;
      for (; 1 << JI <= II; ++JI);
      return JI - 1
    },
    eI = (II, mI, EI) => {
      let gI = 4 + (mI << 3);
      const wI = 5 + (15 & II[mI]);
      wI > EI && MI(3);
      const uI = 1 << wI;
      let xI = uI,
        eI = -1,
        PI = -1,
        DI = -1,
        LI = uI;
      const XI = new JI(512 + (uI << 2)),
        HI = new rI(XI, 0, 256),
        qI = new pI(XI, 0, 256),
        hI = new pI(XI, 512, uI),
        ZI = 512 + (uI << 1),
        KI = new iI(XI, ZI, uI),
        yI = new iI(XI, ZI + uI);
      for (; eI < 255 && xI > 0;) {
        const JI = kI(xI + 1),
          iI = gI >> 3,
          pI = (1 << JI + 1) - 1;
        let rI = (II[iI] | II[iI + 1] << 8 | II[iI + 2] << 16) >> (7 & gI) & pI;
        const mI = (1 << JI) - 1,
          EI = pI - xI - 1,
          wI = rI & mI;
        if (wI < EI ? (gI += JI, rI = wI) : (gI += JI + 1, rI > mI && (rI -= EI)), HI[++eI] = --rI, -1 == rI ? (xI += rI, KI[--LI] = eI) : xI -= rI, !rI)
          do {
            const JI = gI >> 3;
            PI = (II[JI] | II[JI + 1] << 8) >> (7 & gI) & 3, gI += 2, eI += PI
          } while (3 == PI)
      }(eI > 255 || xI) && MI(0);
      let cI = 0;
      const nI = (uI >> 1) + (uI >> 3) + 3,
        CI = uI - 1;
      for (let JI = 0; JI <= eI; ++JI) {
        const II = HI[JI];
        if (II < 1) qI[JI] = -II;
        else
          for (DI = 0; DI < II; ++DI) {
            KI[cI] = JI;
            do {
              cI = cI + nI & CI
            } while (cI >= LI)
          }
      }
      for (cI && MI(0), DI = 0; DI < uI; ++DI) {
        const II = qI[KI[DI]]++,
          JI = yI[DI] = wI - kI(II);
        hI[DI] = (II << JI) - uI
      }
      return [gI + 7 >> 3, {
        b: wI,
        s: KI,
        n: yI,
        t: hI
      }]
    },
    PI = eI(new iI([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    DI = eI(new iI([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    LI = eI(new iI([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    XI = (II, JI) => {
      const iI = II.length,
        pI = new mI(iI);
      for (let rI = 0; rI < iI; ++rI) pI[rI] = JI, JI += 1 << II[rI];
      return pI
    },
    HI = new iI(new mI([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    qI = XI(HI, 0),
    hI = new iI(new mI([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    ZI = XI(hI, 3),
    KI = (II, JI, iI) => {
      const pI = II.length,
        rI = JI.length,
        mI = II[pI - 1],
        EI = (1 << iI.b) - 1,
        gI = -iI.b;
      mI || MI(0);
      let wI = 0,
        uI = iI.b,
        xI = (pI << 3) - 8 + kI(mI) - uI,
        eI = -1;
      for (; xI > gI && eI < rI;) {
        const pI = xI >> 3;
        wI = (wI << uI | (II[pI] | II[pI + 1] << 8 | II[pI + 2] << 16) >> (7 & xI)) & EI, JI[++eI] = iI.s[wI], xI -= uI = iI.n[wI]
      }
      xI == gI && eI + 1 == rI || MI(0)
    },
    yI = (II, JI, iI) => {
      let pI = 6;
      const rI = JI.length + 3 >> 2,
        mI = rI << 1,
        EI = rI + mI;
      KI(II.subarray(pI, pI += II[0] | II[1] << 8), JI.subarray(0, rI), iI), KI(II.subarray(pI, pI += II[2] | II[3] << 8), JI.subarray(rI, mI), iI), KI(II.subarray(pI, pI += II[4] | II[5] << 8), JI.subarray(mI, EI), iI), KI(II.subarray(pI), JI.subarray(EI), iI)
    },
    cI = (II, JI, rI) => {
      let mI = JI.b;
      const wI = II[mI],
        uI = wI >> 1 & 3;
      JI.l = 1 & wI;
      const xI = wI >> 3 | II[mI + 1] << 5 | II[mI + 2] << 13,
        XI = (mI += 3) + xI;
      if (1 == uI) {
        if (mI >= II.length) return;
        return JI.b = mI + 1, rI ? (gI(rI, II[mI], JI.y, JI.y += xI), rI) : gI(new iI(xI), II[mI])
      }
      if (!(XI > II.length)) {
        if (0 == uI) return JI.b = XI, rI ? (rI.set(II.subarray(mI, XI), JI.y), JI.y += xI, rI) : EI(II, mI, XI);
        if (2 == uI) {
          const wI = II[mI],
            uI = 3 & wI,
            xI = wI >> 2 & 3;
          let cI = wI >> 4,
            nI = 0,
            CI = 0;
          uI < 2 ? 1 & xI ? cI |= II[++mI] << 4 | (2 & xI && II[++mI] << 12) : cI = wI >> 3 : (CI = xI, xI < 2 ? (cI |= (63 & II[++mI]) << 4, nI = II[mI] >> 6 | II[++mI] << 2) : 2 == xI ? (cI |= II[++mI] << 4 | (3 & II[++mI]) << 12, nI = II[mI] >> 2 | II[++mI] << 6) : (cI |= II[++mI] << 4 | (63 & II[++mI]) << 12, nI = II[mI] >> 6 | II[++mI] << 2 | II[++mI] << 10)), ++mI;
          let FI = rI ? rI.subarray(JI.y, JI.y + JI.m) : new iI(JI.m),
            NI = FI.length - cI;
          if (NI < 0 && MI(0), 0 == uI) FI.set(II.subarray(mI, mI += cI), NI);
          else if (1 == uI) gI(FI, II[mI++], NI);
          else {
            let rI = JI.h;
            if (2 == uI) {
              const EI = ((II, JI) => {
                let rI = 0,
                  mI = -1;
                const EI = new iI(292),
                  wI = II[JI],
                  uI = EI.subarray(0, 256),
                  xI = EI.subarray(256, 268),
                  PI = new pI(EI.buffer, 268);
                if (wI < 128) {
                  const [iI, pI] = eI(II, JI + 1, 6), rI = iI << 3, EI = II[JI += wI];
                  EI || MI(0);
                  let gI = 0,
                    xI = 0,
                    PI = pI.b,
                    DI = PI,
                    LI = (++JI << 3) - 8 + kI(EI);
                  for (; mI > 254 && MI(0), LI -= PI, !(LI < rI);) {
                    let JI = LI >> 3;
                    if (gI += (II[JI] | II[JI + 1] << 8) >> (7 & LI) & (1 << PI) - 1, uI[++mI] = pI.s[gI], LI -= DI, LI < rI) break;
                    JI = LI >> 3, xI += (II[JI] | II[JI + 1] << 8) >> (7 & LI) & (1 << DI) - 1, uI[++mI] = pI.s[xI], PI = pI.n[gI], gI = pI.t[gI], DI = pI.n[xI], xI = pI.t[xI]
                  }++mI > 255 && MI(0)
                } else {
                  for (mI = wI - 127; rI < mI; rI += 2) {
                    const iI = II[++JI];
                    uI[rI] = iI >> 4, uI[rI + 1] = 15 & iI
                  }++JI
                }
                let DI = 0;
                for (rI = 0; rI < mI; ++rI) {
                  const II = uI[rI];
                  II > 11 && MI(0), DI += II && 1 << II - 1
                }
                const LI = kI(DI) + 1,
                  XI = 1 << LI,
                  HI = XI - DI;
                for (HI & HI - 1 && MI(0), uI[mI++] = kI(HI) + 1, rI = 0; rI < mI; ++rI) {
                  const II = uI[rI];
                  ++xI[uI[rI] = II && LI + 1 - II]
                }
                const qI = new iI(XI << 1),
                  hI = qI.subarray(0, XI),
                  ZI = qI.subarray(XI);
                for (PI[LI] = 0, rI = LI; rI > 0; --rI) {
                  const II = PI[rI];
                  gI(ZI, rI, II, PI[rI - 1] = II + xI[rI] * (1 << LI - rI))
                }
                for (PI[0] != XI && MI(0), rI = 0; rI < mI; ++rI) {
                  const II = uI[rI];
                  if (II) {
                    const JI = PI[II];
                    gI(hI, rI, JI, PI[II] = JI + (1 << LI - II))
                  }
                }
                return [JI, {
                  n: ZI,
                  b: LI,
                  s: hI
                }]
              })(II, mI);
              nI += mI - (mI = EI[0]), JI.h = rI = EI[1]
            } else rI || MI(0);
            (CI ? yI : KI)(II.subarray(mI, mI += nI), FI.subarray(NI), rI)
          }
          let AI = II[mI++];
          if (AI) {
            255 == AI ? AI = 32512 + (II[mI++] | II[mI++] << 8) : AI > 127 && (AI = AI - 128 << 8 | II[mI++]);
            const gI = II[mI++];
            3 & gI && MI(0);
            const wI = [DI, LI, PI];
            for (let rI = 2; rI > -1; --rI) {
              const EI = gI >> 2 + (rI << 1) & 3;
              if (1 == EI) {
                const JI = new iI([0, 0, II[mI++]]);
                wI[rI] = {
                  s: JI.subarray(2, 3),
                  n: JI.subarray(0, 1),
                  t: new pI(JI.buffer, 0, 1),
                  b: 0
                }
              } else 2 == EI ? [mI, wI[rI]] = eI(II, mI, 9 - (1 & rI)) : 3 == EI && (JI.t || MI(0), wI[rI] = JI.t[rI])
            }
            const [uI, xI, KI] = JI.t = wI, yI = II[XI - 1];
            yI || MI(0);
            let cI = (XI << 3) - 8 + kI(yI) - KI.b,
              nI = cI >> 3,
              CI = 0,
              VI = (II[nI] | II[nI + 1] << 8) >> (7 & cI) & (1 << KI.b) - 1;
            nI = (cI -= xI.b) >> 3;
            let bI = (II[nI] | II[nI + 1] << 8) >> (7 & cI) & (1 << xI.b) - 1;
            nI = (cI -= uI.b) >> 3;
            let WI = (II[nI] | II[nI + 1] << 8) >> (7 & cI) & (1 << uI.b) - 1;
            for (++AI; --AI;) {
              const iI = KI.s[VI],
                pI = KI.n[VI],
                rI = uI.s[WI],
                mI = uI.n[WI],
                EI = xI.s[bI],
                gI = xI.n[bI];
              nI = (cI -= EI) >> 3;
              const wI = 1 << EI;
              let kI = wI + ((II[nI] | II[nI + 1] << 8 | II[nI + 2] << 16 | II[nI + 3] << 24) >>> (7 & cI) & wI - 1);
              nI = (cI -= hI[rI]) >> 3;
              let eI = ZI[rI] + ((II[nI] | II[nI + 1] << 8 | II[nI + 2] << 16) >> (7 & cI) & (1 << hI[rI]) - 1);
              nI = (cI -= HI[iI]) >> 3;
              const PI = qI[iI] + ((II[nI] | II[nI + 1] << 8 | II[nI + 2] << 16) >> (7 & cI) & (1 << HI[iI]) - 1);
              if ((cI < 0 || NI + PI > FI.length || CI + PI + eI > FI.length) && MI(0), nI = (cI -= pI) >> 3, VI = KI.t[VI] + ((II[nI] | II[nI + 1] << 8) >> (7 & cI) & (1 << pI) - 1), nI = (cI -= mI) >> 3, WI = uI.t[WI] + ((II[nI] | II[nI + 1] << 8) >> (7 & cI) & (1 << mI) - 1), nI = (cI -= gI) >> 3, bI = xI.t[bI] + ((II[nI] | II[nI + 1] << 8) >> (7 & cI) & (1 << gI) - 1), kI > 3) JI.o[2] = JI.o[1], JI.o[1] = JI.o[0], JI.o[0] = kI -= 3;
              else {
                const II = kI - (0 != PI);
                II ? (kI = 3 == II ? JI.o[0] - 1 : JI.o[II], II > 1 && (JI.o[2] = JI.o[1]), JI.o[1] = JI.o[0], JI.o[0] = kI) : kI = JI.o[0]
              }
              for (let II = 0; II < PI; ++II) FI[CI + II] = FI[NI + II];
              CI += PI, NI += PI;
              let DI = CI - kI;
              if (DI < 0) {
                let II = -DI;
                const iI = JI.e + DI;
                iI < 0 && MI(4), II > eI && (II = eI);
                for (let pI = 0; pI < II; ++pI) FI[CI + pI] = JI.w[iI + pI];
                CI += II, eI -= II, DI = 0
              }
              for (let II = 0; II < eI; ++II) FI[CI + II] = FI[DI + II];
              CI += eI
            }
            if (CI != NI)
              for (; NI < FI.length;) FI[CI++] = FI[NI++];
            else CI = FI.length;
            rI ? JI.y += CI : FI = EI(FI, 0, CI)
          } else if (rI) {
            if (JI.y += cI, NI)
              for (let II = 0; II < cI; ++II) FI[II] = FI[NI + II]
          } else NI && (FI = EI(FI, NI));
          return JI.b = XI, FI
        }
        MI(2)
      }
    };
  class nI {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(II) {
      this.size = II
    }
    push(II) {
      if (this.done) return;
      if (this.parts.push(II), this.held += II.length, this.held < this.needed) return;
      const JI = ((II, JI) => {
        if (1 == II.length) return II[0];
        const pI = new iI(JI);
        for (let iI = 0, rI = 0; iI < II.length; ++iI) {
          const JI = II[iI];
          pI.set(JI, rI), rI += JI.length
        }
        return pI
      })(this.parts, this.held);
      let pI = this.st;
      if (!pI) {
        const II = xI(JI, new iI(0));
        "number" != typeof II && II.u === this.size || MI(0, `not a zstd frame of ${this.size} bytes`), pI = this.st = xI(JI, 1), pI.e = 0, this.output = pI.w
      }
      for (;;) {
        const II = JI.length - pI.b;
        if (II < 3) {
          this.needed = 3;
          break
        }
        const iI = JI[pI.b],
          rI = iI >> 1 & 3;
        3 == rI && MI(2);
        const mI = iI >> 3 | JI[pI.b + 1] << 5 | JI[pI.b + 2] << 13;
        mI > pI.m && MI(0), 0 == rI && pI.y + mI > pI.u && MI(0);
        const EI = 1 == rI ? 4 : 3 + mI;
        if (II < EI) {
          this.needed = EI;
          break
        }
        if (cI(JI, pI, pI.w) || MI(5), pI.e = pI.y, (pI.y > pI.u || pI.l && pI.y != pI.u) && MI(0), pI.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = pI.y;
      const rI = JI.subarray(pI.b);
      this.parts = rI.length ? [rI] : [], this.held = rI.length, pI.b = 0
    }
  }
  class CI {
    post;
    href = "";
    hx = null;
    given = 0;
    stopped = !1;
    constructor(II) {
      this.post = II
    }
    take(JI) {
      if (!this.stopped) try {
        this.answer(JI)
      } catch (iI) {
        this.stop(iI instanceof RangeError ? `out of memory decoding ${this.href}: ${II(iI)}` : `${this.href} did not decode: ${II(iI)}`)
      }
    }
    answer(II) {
      if (null === this.hx) {
        const [JI, iI] = II;
        return this.href = JI, void(this.hx = new nI(iI))
      }
      if (null === II) return void this.stop(`${this.href} ended before its module did`);
      const JI = this.hx;
      JI.push(II);
      const {
        output: iI,
        decoded: pI
      } = JI;
      if (null !== iI && pI > this.given) {
        const II = iI.slice(this.given, pI).buffer;
        this.given = pI, this.post(II, [II])
      }
      JI.done && this.stop(!0)
    }
    stop(II) {
      this.stopped = !0, this.post(II)
    }
  }
  const FI = globalThis.WorkerGlobalScope;
  if (void 0 !== FI && globalThis instanceof FI) {
    const II = globalThis,
      JI = new CI((function(JI) {
        let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        II.postMessage(JI, iI)
      }));
    II.addEventListener("message", (II => {
      let {
        data: iI
      } = II;
      JI.take(iI)
    }))
  }
})();