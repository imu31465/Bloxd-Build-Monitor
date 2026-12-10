(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var NN = __webpack_require__.u,
        nN = __webpack_require__.e,
        eN = {},
        tN = {};
      __webpack_require__.u = function(nN) {
        return NN(nN) + (eN.hasOwnProperty(nN) ? "?" + eN[nN] : "")
      }, __webpack_require__.e = function(ON) {
        return nN(ON).catch((function(nN) {
          var VN = tN.hasOwnProperty(ON) ? tN[ON] : 4;
          if (VN < 1) {
            var uN = NN(ON);
            if (nN.message = "Loading chunk " + ON + " failed after 4 retries.\n(" + uN + ")", nN.request = uN, eN[ON] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete tN[ON]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === nN.code) {
              var KN = __webpack_require__.miniCssF(ON);
              nN.message = nN.message.replace("Loading chunk", "Loading CSS chunk").replace(uN, KN), nN.request = KN, "function" === typeof reportError ? reportError(nN) : console.error(nN);
              var HN = [];
              return __webpack_require__.f.j(ON, HN), Promise.all(HN)
            }
            throw nN
          }
          return new Promise((function(NN) {
            var nN = 4 - VN + 1;
            setTimeout((function() {
              var nN = "cache-bust=" + Date.now();
              eN[ON] = nN, tN[ON] = VN - 1, NN(__webpack_require__.e(ON))
            }), function(NN) {
              return 500 * Math.pow(2, NN)
            }(nN))
          }))
        }))
      }
    }
  })();

  function NN(NN) {
    return NN instanceof Error ? NN.message : String(NN)
  }
  const nN = ArrayBuffer,
    eN = Uint8Array,
    tN = Uint16Array,
    ON = Int16Array,
    VN = Int32Array,
    uN = (NN, nN, tN) => {
      if (eN.prototype.slice) return eN.prototype.slice.call(NN, nN, tN);
      (null == nN || nN < 0) && (nN = 0), (null == tN || tN > NN.length) && (tN = NN.length);
      const ON = new eN(tN - nN);
      return ON.set(NN.subarray(nN, tN)), ON
    },
    KN = (NN, nN, tN, ON) => {
      if (eN.prototype.fill) return eN.prototype.fill.call(NN, nN, tN, ON);
      for ((null == tN || tN < 0) && (tN = 0), (null == ON || ON > NN.length) && (ON = NN.length); tN < ON; ++tN) NN[tN] = nN;
      return NN
    },
    HN = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    FN = (NN, nN, eN) => {
      const tN = new Error(nN || HN[NN]);
      if (tN.code = NN, Error.captureStackTrace && Error.captureStackTrace(tN, FN), !eN) throw tN;
      return tN
    },
    fN = (NN, nN, eN) => {
      let tN = 0,
        ON = 0;
      for (; tN < eN; ++tN) ON |= NN[nN++] << (tN << 3);
      return ON
    },
    rN = (NN, nN) => {
      const tN = NN[0] | NN[1] << 8 | NN[2] << 16;
      if (3126568 == tN && 253 == NN[3]) {
        const tN = NN[4],
          ON = tN >> 5 & 1,
          uN = tN >> 2 & 1,
          KN = 3 & tN,
          HN = tN >> 6;
        8 & tN && FN(0);
        let rN = 6 - ON;
        const dN = 3 == KN ? 4 : KN,
          LN = fN(NN, rN, dN);
        rN += dN;
        const BN = HN ? 1 << HN : ON,
          jN = fN(NN, rN, BN) + (1 == HN && 256);
        let TN = jN;
        if (!ON) {
          const nN = 1 << 10 + (NN[5] >> 3);
          TN = nN + (nN >> 3) * (7 & NN[5])
        }
        TN > 2145386496 && FN(1);
        const hN = new eN((1 == nN ? jN || TN : nN ? 0 : TN) + 12);
        return hN[0] = 1, hN[4] = 4, hN[8] = 8, {
          b: rN + BN,
          y: 0,
          l: 0,
          d: LN,
          w: nN && 1 != nN ? nN : hN.subarray(12),
          e: TN,
          o: new VN(hN.buffer, 0, 3),
          u: jN,
          c: uN,
          m: Math.min(131072, TN)
        }
      }
      if (25481893 == (tN >> 4 | NN[3] << 20)) return 8 + (((ON = NN)[uN = 4] | ON[uN + 1] << 8 | ON[uN + 2] << 16 | ON[uN + 3] << 24) >>> 0);
      var ON, uN;
      FN(0)
    },
    dN = NN => {
      let nN = 0;
      for (; 1 << nN <= NN; ++nN);
      return nN - 1
    },
    LN = (NN, VN, uN) => {
      let KN = 4 + (VN << 3);
      const HN = 5 + (15 & NN[VN]);
      HN > uN && FN(3);
      const fN = 1 << HN;
      let rN = fN,
        LN = -1,
        BN = -1,
        jN = -1,
        TN = fN;
      const hN = new nN(512 + (fN << 2)),
        RN = new ON(hN, 0, 256),
        XN = new tN(hN, 0, 256),
        YN = new tN(hN, 512, fN),
        gN = 512 + (fN << 1),
        JN = new eN(hN, gN, fN),
        iN = new eN(hN, gN + fN);
      for (; LN < 255 && rN > 0;) {
        const nN = dN(rN + 1),
          eN = KN >> 3,
          tN = (1 << nN + 1) - 1;
        let ON = (NN[eN] | NN[eN + 1] << 8 | NN[eN + 2] << 16) >> (7 & KN) & tN;
        const VN = (1 << nN) - 1,
          uN = tN - rN - 1,
          HN = ON & VN;
        if (HN < uN ? (KN += nN, ON = HN) : (KN += nN + 1, ON > VN && (ON -= uN)), RN[++LN] = --ON, -1 == ON ? (rN += ON, JN[--TN] = LN) : rN -= ON, !ON)
          do {
            const nN = KN >> 3;
            BN = (NN[nN] | NN[nN + 1] << 8) >> (7 & KN) & 3, KN += 2, LN += BN
          } while (3 == BN)
      }(LN > 255 || rN) && FN(0);
      let wN = 0;
      const ZN = (fN >> 1) + (fN >> 3) + 3,
        bN = fN - 1;
      for (let nN = 0; nN <= LN; ++nN) {
        const NN = RN[nN];
        if (NN < 1) XN[nN] = -NN;
        else
          for (jN = 0; jN < NN; ++jN) {
            JN[wN] = nN;
            do {
              wN = wN + ZN & bN
            } while (wN >= TN)
          }
      }
      for (wN && FN(0), jN = 0; jN < fN; ++jN) {
        const NN = XN[JN[jN]]++,
          nN = iN[jN] = HN - dN(NN);
        YN[jN] = (NN << nN) - fN
      }
      return [KN + 7 >> 3, {
        b: HN,
        s: JN,
        n: iN,
        t: YN
      }]
    },
    BN = LN(new eN([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    jN = LN(new eN([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    TN = LN(new eN([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    hN = (NN, nN) => {
      const eN = NN.length,
        tN = new VN(eN);
      for (let ON = 0; ON < eN; ++ON) tN[ON] = nN, nN += 1 << NN[ON];
      return tN
    },
    RN = new eN(new VN([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    XN = hN(RN, 0),
    YN = new eN(new VN([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    gN = hN(YN, 3),
    JN = (NN, nN, eN) => {
      const tN = NN.length,
        ON = nN.length,
        VN = NN[tN - 1],
        uN = (1 << eN.b) - 1,
        KN = -eN.b;
      VN || FN(0);
      let HN = 0,
        fN = eN.b,
        rN = (tN << 3) - 8 + dN(VN) - fN,
        LN = -1;
      for (; rN > KN && LN < ON;) {
        const tN = rN >> 3;
        HN = (HN << fN | (NN[tN] | NN[tN + 1] << 8 | NN[tN + 2] << 16) >> (7 & rN)) & uN, nN[++LN] = eN.s[HN], rN -= fN = eN.n[HN]
      }
      rN == KN && LN + 1 == ON || FN(0)
    },
    iN = (NN, nN, eN) => {
      let tN = 6;
      const ON = nN.length + 3 >> 2,
        VN = ON << 1,
        uN = ON + VN;
      JN(NN.subarray(tN, tN += NN[0] | NN[1] << 8), nN.subarray(0, ON), eN), JN(NN.subarray(tN, tN += NN[2] | NN[3] << 8), nN.subarray(ON, VN), eN), JN(NN.subarray(tN, tN += NN[4] | NN[5] << 8), nN.subarray(VN, uN), eN), JN(NN.subarray(tN), nN.subarray(uN), eN)
    },
    wN = (NN, nN, ON) => {
      let VN = nN.b;
      const HN = NN[VN],
        fN = HN >> 1 & 3;
      nN.l = 1 & HN;
      const rN = HN >> 3 | NN[VN + 1] << 5 | NN[VN + 2] << 13,
        hN = (VN += 3) + rN;
      if (1 == fN) {
        if (VN >= NN.length) return;
        return nN.b = VN + 1, ON ? (KN(ON, NN[VN], nN.y, nN.y += rN), ON) : KN(new eN(rN), NN[VN])
      }
      if (!(hN > NN.length)) {
        if (0 == fN) return nN.b = hN, ON ? (ON.set(NN.subarray(VN, hN), nN.y), nN.y += rN, ON) : uN(NN, VN, hN);
        if (2 == fN) {
          const HN = NN[VN],
            fN = 3 & HN,
            rN = HN >> 2 & 3;
          let wN = HN >> 4,
            ZN = 0,
            bN = 0;
          fN < 2 ? 1 & rN ? wN |= NN[++VN] << 4 | (2 & rN && NN[++VN] << 12) : wN = HN >> 3 : (bN = rN, rN < 2 ? (wN |= (63 & NN[++VN]) << 4, ZN = NN[VN] >> 6 | NN[++VN] << 2) : 2 == rN ? (wN |= NN[++VN] << 4 | (3 & NN[++VN]) << 12, ZN = NN[VN] >> 2 | NN[++VN] << 6) : (wN |= NN[++VN] << 4 | (63 & NN[++VN]) << 12, ZN = NN[VN] >> 6 | NN[++VN] << 2 | NN[++VN] << 10)), ++VN;
          let GN = ON ? ON.subarray(nN.y, nN.y + nN.m) : new eN(nN.m),
            sN = GN.length - wN;
          if (sN < 0 && FN(0), 0 == fN) GN.set(NN.subarray(VN, VN += wN), sN);
          else if (1 == fN) KN(GN, NN[VN++], sN);
          else {
            let ON = nN.h;
            if (2 == fN) {
              const uN = ((NN, nN) => {
                let ON = 0,
                  VN = -1;
                const uN = new eN(292),
                  HN = NN[nN],
                  fN = uN.subarray(0, 256),
                  rN = uN.subarray(256, 268),
                  BN = new tN(uN.buffer, 268);
                if (HN < 128) {
                  const [eN, tN] = LN(NN, nN + 1, 6), ON = eN << 3, uN = NN[nN += HN];
                  uN || FN(0);
                  let KN = 0,
                    rN = 0,
                    BN = tN.b,
                    jN = BN,
                    TN = (++nN << 3) - 8 + dN(uN);
                  for (; VN > 254 && FN(0), TN -= BN, !(TN < ON);) {
                    let nN = TN >> 3;
                    if (KN += (NN[nN] | NN[nN + 1] << 8) >> (7 & TN) & (1 << BN) - 1, fN[++VN] = tN.s[KN], TN -= jN, TN < ON) break;
                    nN = TN >> 3, rN += (NN[nN] | NN[nN + 1] << 8) >> (7 & TN) & (1 << jN) - 1, fN[++VN] = tN.s[rN], BN = tN.n[KN], KN = tN.t[KN], jN = tN.n[rN], rN = tN.t[rN]
                  }++VN > 255 && FN(0)
                } else {
                  for (VN = HN - 127; ON < VN; ON += 2) {
                    const eN = NN[++nN];
                    fN[ON] = eN >> 4, fN[ON + 1] = 15 & eN
                  }++nN
                }
                let jN = 0;
                for (ON = 0; ON < VN; ++ON) {
                  const NN = fN[ON];
                  NN > 11 && FN(0), jN += NN && 1 << NN - 1
                }
                const TN = dN(jN) + 1,
                  hN = 1 << TN,
                  RN = hN - jN;
                for (RN & RN - 1 && FN(0), fN[VN++] = dN(RN) + 1, ON = 0; ON < VN; ++ON) {
                  const NN = fN[ON];
                  ++rN[fN[ON] = NN && TN + 1 - NN]
                }
                const XN = new eN(hN << 1),
                  YN = XN.subarray(0, hN),
                  gN = XN.subarray(hN);
                for (BN[TN] = 0, ON = TN; ON > 0; --ON) {
                  const NN = BN[ON];
                  KN(gN, ON, NN, BN[ON - 1] = NN + rN[ON] * (1 << TN - ON))
                }
                for (BN[0] != hN && FN(0), ON = 0; ON < VN; ++ON) {
                  const NN = fN[ON];
                  if (NN) {
                    const nN = BN[NN];
                    KN(YN, ON, nN, BN[NN] = nN + (1 << TN - NN))
                  }
                }
                return [nN, {
                  n: gN,
                  b: TN,
                  s: YN
                }]
              })(NN, VN);
              ZN += VN - (VN = uN[0]), nN.h = ON = uN[1]
            } else ON || FN(0);
            (bN ? iN : JN)(NN.subarray(VN, VN += ZN), GN.subarray(sN), ON)
          }
          let cN = NN[VN++];
          if (cN) {
            255 == cN ? cN = 32512 + (NN[VN++] | NN[VN++] << 8) : cN > 127 && (cN = cN - 128 << 8 | NN[VN++]);
            const KN = NN[VN++];
            3 & KN && FN(0);
            const HN = [jN, TN, BN];
            for (let ON = 2; ON > -1; --ON) {
              const uN = KN >> 2 + (ON << 1) & 3;
              if (1 == uN) {
                const nN = new eN([0, 0, NN[VN++]]);
                HN[ON] = {
                  s: nN.subarray(2, 3),
                  n: nN.subarray(0, 1),
                  t: new tN(nN.buffer, 0, 1),
                  b: 0
                }
              } else 2 == uN ? [VN, HN[ON]] = LN(NN, VN, 9 - (1 & ON)) : 3 == uN && (nN.t || FN(0), HN[ON] = nN.t[ON])
            }
            const [fN, rN, JN] = nN.t = HN, iN = NN[hN - 1];
            iN || FN(0);
            let wN = (hN << 3) - 8 + dN(iN) - JN.b,
              ZN = wN >> 3,
              bN = 0,
              oN = (NN[ZN] | NN[ZN + 1] << 8) >> (7 & wN) & (1 << JN.b) - 1;
            ZN = (wN -= rN.b) >> 3;
            let yN = (NN[ZN] | NN[ZN + 1] << 8) >> (7 & wN) & (1 << rN.b) - 1;
            ZN = (wN -= fN.b) >> 3;
            let CN = (NN[ZN] | NN[ZN + 1] << 8) >> (7 & wN) & (1 << fN.b) - 1;
            for (++cN; --cN;) {
              const eN = JN.s[oN],
                tN = JN.n[oN],
                ON = fN.s[CN],
                VN = fN.n[CN],
                uN = rN.s[yN],
                KN = rN.n[yN];
              ZN = (wN -= uN) >> 3;
              const HN = 1 << uN;
              let dN = HN + ((NN[ZN] | NN[ZN + 1] << 8 | NN[ZN + 2] << 16 | NN[ZN + 3] << 24) >>> (7 & wN) & HN - 1);
              ZN = (wN -= YN[ON]) >> 3;
              let LN = gN[ON] + ((NN[ZN] | NN[ZN + 1] << 8 | NN[ZN + 2] << 16) >> (7 & wN) & (1 << YN[ON]) - 1);
              ZN = (wN -= RN[eN]) >> 3;
              const BN = XN[eN] + ((NN[ZN] | NN[ZN + 1] << 8 | NN[ZN + 2] << 16) >> (7 & wN) & (1 << RN[eN]) - 1);
              if ((wN < 0 || sN + BN > GN.length || bN + BN + LN > GN.length) && FN(0), ZN = (wN -= tN) >> 3, oN = JN.t[oN] + ((NN[ZN] | NN[ZN + 1] << 8) >> (7 & wN) & (1 << tN) - 1), ZN = (wN -= VN) >> 3, CN = fN.t[CN] + ((NN[ZN] | NN[ZN + 1] << 8) >> (7 & wN) & (1 << VN) - 1), ZN = (wN -= KN) >> 3, yN = rN.t[yN] + ((NN[ZN] | NN[ZN + 1] << 8) >> (7 & wN) & (1 << KN) - 1), dN > 3) nN.o[2] = nN.o[1], nN.o[1] = nN.o[0], nN.o[0] = dN -= 3;
              else {
                const NN = dN - (0 != BN);
                NN ? (dN = 3 == NN ? nN.o[0] - 1 : nN.o[NN], NN > 1 && (nN.o[2] = nN.o[1]), nN.o[1] = nN.o[0], nN.o[0] = dN) : dN = nN.o[0]
              }
              for (let NN = 0; NN < BN; ++NN) GN[bN + NN] = GN[sN + NN];
              bN += BN, sN += BN;
              let jN = bN - dN;
              if (jN < 0) {
                let NN = -jN;
                const eN = nN.e + jN;
                eN < 0 && FN(4), NN > LN && (NN = LN);
                for (let tN = 0; tN < NN; ++tN) GN[bN + tN] = nN.w[eN + tN];
                bN += NN, LN -= NN, jN = 0
              }
              for (let NN = 0; NN < LN; ++NN) GN[bN + NN] = GN[jN + NN];
              bN += LN
            }
            if (bN != sN)
              for (; sN < GN.length;) GN[bN++] = GN[sN++];
            else bN = GN.length;
            ON ? nN.y += bN : GN = uN(GN, 0, bN)
          } else if (ON) {
            if (nN.y += wN, sN)
              for (let NN = 0; NN < wN; ++NN) GN[NN] = GN[sN + NN]
          } else sN && (GN = uN(GN, sN));
          return nN.b = hN, GN
        }
        FN(2)
      }
    };
  class ZN {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(NN) {
      this.size = NN
    }
    push(NN) {
      if (this.done) return;
      if (this.parts.push(NN), this.held += NN.length, this.held < this.needed) return;
      const nN = ((NN, nN) => {
        if (1 == NN.length) return NN[0];
        const tN = new eN(nN);
        for (let eN = 0, ON = 0; eN < NN.length; ++eN) {
          const nN = NN[eN];
          tN.set(nN, ON), ON += nN.length
        }
        return tN
      })(this.parts, this.held);
      let tN = this.st;
      if (!tN) {
        const NN = rN(nN, new eN(0));
        "number" != typeof NN && NN.u === this.size || FN(0, `not a zstd frame of ${this.size} bytes`), tN = this.st = rN(nN, 1), tN.e = 0, this.output = tN.w
      }
      for (;;) {
        const NN = nN.length - tN.b;
        if (NN < 3) {
          this.needed = 3;
          break
        }
        const eN = nN[tN.b],
          ON = eN >> 1 & 3;
        3 == ON && FN(2);
        const VN = eN >> 3 | nN[tN.b + 1] << 5 | nN[tN.b + 2] << 13;
        VN > tN.m && FN(0), 0 == ON && tN.y + VN > tN.u && FN(0);
        const uN = 1 == ON ? 4 : 3 + VN;
        if (NN < uN) {
          this.needed = uN;
          break
        }
        if (wN(nN, tN, tN.w) || FN(5), tN.e = tN.y, (tN.y > tN.u || tN.l && tN.y != tN.u) && FN(0), tN.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = tN.y;
      const ON = nN.subarray(tN.b);
      this.parts = ON.length ? [ON] : [], this.held = ON.length, tN.b = 0
    }
  }
  class bN {
    post;
    href = "";
    gr = null;
    given = 0;
    stopped = !1;
    constructor(NN) {
      this.post = NN
    }
    take(nN) {
      if (!this.stopped) try {
        this.answer(nN)
      } catch (eN) {
        this.stop(eN instanceof RangeError ? `out of memory decoding ${this.href}: ${NN(eN)}` : `${this.href} did not decode: ${NN(eN)}`)
      }
    }
    answer(NN) {
      if (null === this.gr) {
        const [nN, eN] = NN;
        return this.href = nN, void(this.gr = new ZN(eN))
      }
      if (null === NN) return void this.stop(`${this.href} ended before its module did`);
      const nN = this.gr;
      nN.push(NN);
      const {
        output: eN,
        decoded: tN
      } = nN;
      if (null !== eN && tN > this.given) {
        const NN = eN.slice(this.given, tN).buffer;
        this.given = tN, this.post(NN, [NN])
      }
      nN.done && this.stop(!0)
    }
    stop(NN) {
      this.stopped = !0, this.post(NN)
    }
  }
  const GN = globalThis.WorkerGlobalScope;
  if (void 0 !== GN && globalThis instanceof GN) {
    const NN = globalThis,
      nN = new bN((function(nN) {
        let eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        NN.postMessage(nN, eN)
      }));
    NN.addEventListener("message", (NN => {
      let {
        data: eN
      } = NN;
      nN.take(eN)
    }))
  }
})();