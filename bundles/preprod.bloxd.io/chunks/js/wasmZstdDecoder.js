(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var II = __webpack_require__.u,
        RI = __webpack_require__.e,
        sI = {},
        WI = {};
      __webpack_require__.u = function(RI) {
        return II(RI) + (sI.hasOwnProperty(RI) ? "?" + sI[RI] : "")
      }, __webpack_require__.e = function(QI) {
        return RI(QI).catch((function(RI) {
          var TI = WI.hasOwnProperty(QI) ? WI[QI] : 4;
          if (TI < 1) {
            var eI = II(QI);
            if (RI.message = "Loading chunk " + QI + " failed after 4 retries.\n(" + eI + ")", RI.request = eI, sI[QI] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete WI[QI]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === RI.code) {
              var gI = __webpack_require__.miniCssF(QI);
              RI.message = RI.message.replace("Loading chunk", "Loading CSS chunk").replace(eI, gI), RI.request = gI, "function" === typeof reportError ? reportError(RI) : console.error(RI);
              var MI = [];
              return __webpack_require__.f.j(QI, MI), Promise.all(MI)
            }
            throw RI
          }
          return new Promise((function(II) {
            var RI = 4 - TI + 1;
            setTimeout((function() {
              var RI = "cache-bust=" + Date.now();
              sI[QI] = RI, WI[QI] = TI - 1, II(__webpack_require__.e(QI))
            }), function(II) {
              return 500 * Math.pow(2, II)
            }(RI))
          }))
        }))
      }
    }
  })();

  function II(II) {
    return II instanceof Error ? II.message : String(II)
  }
  const RI = ArrayBuffer,
    sI = Uint8Array,
    WI = Uint16Array,
    QI = Int16Array,
    TI = Int32Array,
    eI = (II, RI, WI) => {
      if (sI.prototype.slice) return sI.prototype.slice.call(II, RI, WI);
      (null == RI || RI < 0) && (RI = 0), (null == WI || WI > II.length) && (WI = II.length);
      const QI = new sI(WI - RI);
      return QI.set(II.subarray(RI, WI)), QI
    },
    gI = (II, RI, WI, QI) => {
      if (sI.prototype.fill) return sI.prototype.fill.call(II, RI, WI, QI);
      for ((null == WI || WI < 0) && (WI = 0), (null == QI || QI > II.length) && (QI = II.length); WI < QI; ++WI) II[WI] = RI;
      return II
    },
    MI = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    OI = (II, RI, sI) => {
      const WI = new Error(RI || MI[II]);
      if (WI.code = II, Error.captureStackTrace && Error.captureStackTrace(WI, OI), !sI) throw WI;
      return WI
    },
    lI = (II, RI, sI) => {
      let WI = 0,
        QI = 0;
      for (; WI < sI; ++WI) QI |= II[RI++] << (WI << 3);
      return QI
    },
    AI = (II, RI) => {
      const WI = II[0] | II[1] << 8 | II[2] << 16;
      if (3126568 == WI && 253 == II[3]) {
        const WI = II[4],
          QI = WI >> 5 & 1,
          eI = WI >> 2 & 1,
          gI = 3 & WI,
          MI = WI >> 6;
        8 & WI && OI(0);
        let AI = 6 - QI;
        const cI = 3 == gI ? 4 : gI,
          zI = lI(II, AI, cI);
        AI += cI;
        const JI = MI ? 1 << MI : QI,
          qI = lI(II, AI, JI) + (1 == MI && 256);
        let XI = qI;
        if (!QI) {
          const RI = 1 << 10 + (II[5] >> 3);
          XI = RI + (RI >> 3) * (7 & II[5])
        }
        XI > 2145386496 && OI(1);
        const wI = new sI((1 == RI ? qI || XI : RI ? 0 : XI) + 12);
        return wI[0] = 1, wI[4] = 4, wI[8] = 8, {
          b: AI + JI,
          y: 0,
          l: 0,
          d: zI,
          w: RI && 1 != RI ? RI : wI.subarray(12),
          e: XI,
          o: new TI(wI.buffer, 0, 3),
          u: qI,
          c: eI,
          m: Math.min(131072, XI)
        }
      }
      if (25481893 == (WI >> 4 | II[3] << 20)) return 8 + (((QI = II)[eI = 4] | QI[eI + 1] << 8 | QI[eI + 2] << 16 | QI[eI + 3] << 24) >>> 0);
      var QI, eI;
      OI(0)
    },
    cI = II => {
      let RI = 0;
      for (; 1 << RI <= II; ++RI);
      return RI - 1
    },
    zI = (II, TI, eI) => {
      let gI = 4 + (TI << 3);
      const MI = 5 + (15 & II[TI]);
      MI > eI && OI(3);
      const lI = 1 << MI;
      let AI = lI,
        zI = -1,
        JI = -1,
        qI = -1,
        XI = lI;
      const wI = new RI(512 + (lI << 2)),
        EI = new QI(wI, 0, 256),
        kI = new WI(wI, 0, 256),
        bI = new WI(wI, 512, lI),
        xI = 512 + (lI << 1),
        SI = new sI(wI, xI, lI),
        HI = new sI(wI, xI + lI);
      for (; zI < 255 && AI > 0;) {
        const RI = cI(AI + 1),
          sI = gI >> 3,
          WI = (1 << RI + 1) - 1;
        let QI = (II[sI] | II[sI + 1] << 8 | II[sI + 2] << 16) >> (7 & gI) & WI;
        const TI = (1 << RI) - 1,
          eI = WI - AI - 1,
          MI = QI & TI;
        if (MI < eI ? (gI += RI, QI = MI) : (gI += RI + 1, QI > TI && (QI -= eI)), EI[++zI] = --QI, -1 == QI ? (AI += QI, SI[--XI] = zI) : AI -= QI, !QI)
          do {
            const RI = gI >> 3;
            JI = (II[RI] | II[RI + 1] << 8) >> (7 & gI) & 3, gI += 2, zI += JI
          } while (3 == JI)
      }(zI > 255 || AI) && OI(0);
      let pI = 0;
      const vI = (lI >> 1) + (lI >> 3) + 3,
        KI = lI - 1;
      for (let RI = 0; RI <= zI; ++RI) {
        const II = EI[RI];
        if (II < 1) kI[RI] = -II;
        else
          for (qI = 0; qI < II; ++qI) {
            SI[pI] = RI;
            do {
              pI = pI + vI & KI
            } while (pI >= XI)
          }
      }
      for (pI && OI(0), qI = 0; qI < lI; ++qI) {
        const II = kI[SI[qI]]++,
          RI = HI[qI] = MI - cI(II);
        bI[qI] = (II << RI) - lI
      }
      return [gI + 7 >> 3, {
        b: MI,
        s: SI,
        n: HI,
        t: bI
      }]
    },
    JI = zI(new sI([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    qI = zI(new sI([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    XI = zI(new sI([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    wI = (II, RI) => {
      const sI = II.length,
        WI = new TI(sI);
      for (let QI = 0; QI < sI; ++QI) WI[QI] = RI, RI += 1 << II[QI];
      return WI
    },
    EI = new sI(new TI([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    kI = wI(EI, 0),
    bI = new sI(new TI([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    xI = wI(bI, 3),
    SI = (II, RI, sI) => {
      const WI = II.length,
        QI = RI.length,
        TI = II[WI - 1],
        eI = (1 << sI.b) - 1,
        gI = -sI.b;
      TI || OI(0);
      let MI = 0,
        lI = sI.b,
        AI = (WI << 3) - 8 + cI(TI) - lI,
        zI = -1;
      for (; AI > gI && zI < QI;) {
        const WI = AI >> 3;
        MI = (MI << lI | (II[WI] | II[WI + 1] << 8 | II[WI + 2] << 16) >> (7 & AI)) & eI, RI[++zI] = sI.s[MI], AI -= lI = sI.n[MI]
      }
      AI == gI && zI + 1 == QI || OI(0)
    },
    HI = (II, RI, sI) => {
      let WI = 6;
      const QI = RI.length + 3 >> 2,
        TI = QI << 1,
        eI = QI + TI;
      SI(II.subarray(WI, WI += II[0] | II[1] << 8), RI.subarray(0, QI), sI), SI(II.subarray(WI, WI += II[2] | II[3] << 8), RI.subarray(QI, TI), sI), SI(II.subarray(WI, WI += II[4] | II[5] << 8), RI.subarray(TI, eI), sI), SI(II.subarray(WI), RI.subarray(eI), sI)
    },
    pI = (II, RI, QI) => {
      let TI = RI.b;
      const MI = II[TI],
        lI = MI >> 1 & 3;
      RI.l = 1 & MI;
      const AI = MI >> 3 | II[TI + 1] << 5 | II[TI + 2] << 13,
        wI = (TI += 3) + AI;
      if (1 == lI) {
        if (TI >= II.length) return;
        return RI.b = TI + 1, QI ? (gI(QI, II[TI], RI.y, RI.y += AI), QI) : gI(new sI(AI), II[TI])
      }
      if (!(wI > II.length)) {
        if (0 == lI) return RI.b = wI, QI ? (QI.set(II.subarray(TI, wI), RI.y), RI.y += AI, QI) : eI(II, TI, wI);
        if (2 == lI) {
          const MI = II[TI],
            lI = 3 & MI,
            AI = MI >> 2 & 3;
          let pI = MI >> 4,
            vI = 0,
            KI = 0;
          lI < 2 ? 1 & AI ? pI |= II[++TI] << 4 | (2 & AI && II[++TI] << 12) : pI = MI >> 3 : (KI = AI, AI < 2 ? (pI |= (63 & II[++TI]) << 4, vI = II[TI] >> 6 | II[++TI] << 2) : 2 == AI ? (pI |= II[++TI] << 4 | (3 & II[++TI]) << 12, vI = II[TI] >> 2 | II[++TI] << 6) : (pI |= II[++TI] << 4 | (63 & II[++TI]) << 12, vI = II[TI] >> 6 | II[++TI] << 2 | II[++TI] << 10)), ++TI;
          let rI = QI ? QI.subarray(RI.y, RI.y + RI.m) : new sI(RI.m),
            dI = rI.length - pI;
          if (dI < 0 && OI(0), 0 == lI) rI.set(II.subarray(TI, TI += pI), dI);
          else if (1 == lI) gI(rI, II[TI++], dI);
          else {
            let QI = RI.h;
            if (2 == lI) {
              const eI = ((II, RI) => {
                let QI = 0,
                  TI = -1;
                const eI = new sI(292),
                  MI = II[RI],
                  lI = eI.subarray(0, 256),
                  AI = eI.subarray(256, 268),
                  JI = new WI(eI.buffer, 268);
                if (MI < 128) {
                  const [sI, WI] = zI(II, RI + 1, 6), QI = sI << 3, eI = II[RI += MI];
                  eI || OI(0);
                  let gI = 0,
                    AI = 0,
                    JI = WI.b,
                    qI = JI,
                    XI = (++RI << 3) - 8 + cI(eI);
                  for (; TI > 254 && OI(0), XI -= JI, !(XI < QI);) {
                    let RI = XI >> 3;
                    if (gI += (II[RI] | II[RI + 1] << 8) >> (7 & XI) & (1 << JI) - 1, lI[++TI] = WI.s[gI], XI -= qI, XI < QI) break;
                    RI = XI >> 3, AI += (II[RI] | II[RI + 1] << 8) >> (7 & XI) & (1 << qI) - 1, lI[++TI] = WI.s[AI], JI = WI.n[gI], gI = WI.t[gI], qI = WI.n[AI], AI = WI.t[AI]
                  }++TI > 255 && OI(0)
                } else {
                  for (TI = MI - 127; QI < TI; QI += 2) {
                    const sI = II[++RI];
                    lI[QI] = sI >> 4, lI[QI + 1] = 15 & sI
                  }++RI
                }
                let qI = 0;
                for (QI = 0; QI < TI; ++QI) {
                  const II = lI[QI];
                  II > 11 && OI(0), qI += II && 1 << II - 1
                }
                const XI = cI(qI) + 1,
                  wI = 1 << XI,
                  EI = wI - qI;
                for (EI & EI - 1 && OI(0), lI[TI++] = cI(EI) + 1, QI = 0; QI < TI; ++QI) {
                  const II = lI[QI];
                  ++AI[lI[QI] = II && XI + 1 - II]
                }
                const kI = new sI(wI << 1),
                  bI = kI.subarray(0, wI),
                  xI = kI.subarray(wI);
                for (JI[XI] = 0, QI = XI; QI > 0; --QI) {
                  const II = JI[QI];
                  gI(xI, QI, II, JI[QI - 1] = II + AI[QI] * (1 << XI - QI))
                }
                for (JI[0] != wI && OI(0), QI = 0; QI < TI; ++QI) {
                  const II = lI[QI];
                  if (II) {
                    const RI = JI[II];
                    gI(bI, QI, RI, JI[II] = RI + (1 << XI - II))
                  }
                }
                return [RI, {
                  n: xI,
                  b: XI,
                  s: bI
                }]
              })(II, TI);
              vI += TI - (TI = eI[0]), RI.h = QI = eI[1]
            } else QI || OI(0);
            (KI ? HI : SI)(II.subarray(TI, TI += vI), rI.subarray(dI), QI)
          }
          let jI = II[TI++];
          if (jI) {
            255 == jI ? jI = 32512 + (II[TI++] | II[TI++] << 8) : jI > 127 && (jI = jI - 128 << 8 | II[TI++]);
            const gI = II[TI++];
            3 & gI && OI(0);
            const MI = [qI, XI, JI];
            for (let QI = 2; QI > -1; --QI) {
              const eI = gI >> 2 + (QI << 1) & 3;
              if (1 == eI) {
                const RI = new sI([0, 0, II[TI++]]);
                MI[QI] = {
                  s: RI.subarray(2, 3),
                  n: RI.subarray(0, 1),
                  t: new WI(RI.buffer, 0, 1),
                  b: 0
                }
              } else 2 == eI ? [TI, MI[QI]] = zI(II, TI, 9 - (1 & QI)) : 3 == eI && (RI.t || OI(0), MI[QI] = RI.t[QI])
            }
            const [lI, AI, SI] = RI.t = MI, HI = II[wI - 1];
            HI || OI(0);
            let pI = (wI << 3) - 8 + cI(HI) - SI.b,
              vI = pI >> 3,
              KI = 0,
              nI = (II[vI] | II[vI + 1] << 8) >> (7 & pI) & (1 << SI.b) - 1;
            vI = (pI -= AI.b) >> 3;
            let ZI = (II[vI] | II[vI + 1] << 8) >> (7 & pI) & (1 << AI.b) - 1;
            vI = (pI -= lI.b) >> 3;
            let LI = (II[vI] | II[vI + 1] << 8) >> (7 & pI) & (1 << lI.b) - 1;
            for (++jI; --jI;) {
              const sI = SI.s[nI],
                WI = SI.n[nI],
                QI = lI.s[LI],
                TI = lI.n[LI],
                eI = AI.s[ZI],
                gI = AI.n[ZI];
              vI = (pI -= eI) >> 3;
              const MI = 1 << eI;
              let cI = MI + ((II[vI] | II[vI + 1] << 8 | II[vI + 2] << 16 | II[vI + 3] << 24) >>> (7 & pI) & MI - 1);
              vI = (pI -= bI[QI]) >> 3;
              let zI = xI[QI] + ((II[vI] | II[vI + 1] << 8 | II[vI + 2] << 16) >> (7 & pI) & (1 << bI[QI]) - 1);
              vI = (pI -= EI[sI]) >> 3;
              const JI = kI[sI] + ((II[vI] | II[vI + 1] << 8 | II[vI + 2] << 16) >> (7 & pI) & (1 << EI[sI]) - 1);
              if ((pI < 0 || dI + JI > rI.length || KI + JI + zI > rI.length) && OI(0), vI = (pI -= WI) >> 3, nI = SI.t[nI] + ((II[vI] | II[vI + 1] << 8) >> (7 & pI) & (1 << WI) - 1), vI = (pI -= TI) >> 3, LI = lI.t[LI] + ((II[vI] | II[vI + 1] << 8) >> (7 & pI) & (1 << TI) - 1), vI = (pI -= gI) >> 3, ZI = AI.t[ZI] + ((II[vI] | II[vI + 1] << 8) >> (7 & pI) & (1 << gI) - 1), cI > 3) RI.o[2] = RI.o[1], RI.o[1] = RI.o[0], RI.o[0] = cI -= 3;
              else {
                const II = cI - (0 != JI);
                II ? (cI = 3 == II ? RI.o[0] - 1 : RI.o[II], II > 1 && (RI.o[2] = RI.o[1]), RI.o[1] = RI.o[0], RI.o[0] = cI) : cI = RI.o[0]
              }
              for (let II = 0; II < JI; ++II) rI[KI + II] = rI[dI + II];
              KI += JI, dI += JI;
              let qI = KI - cI;
              if (qI < 0) {
                let II = -qI;
                const sI = RI.e + qI;
                sI < 0 && OI(4), II > zI && (II = zI);
                for (let WI = 0; WI < II; ++WI) rI[KI + WI] = RI.w[sI + WI];
                KI += II, zI -= II, qI = 0
              }
              for (let II = 0; II < zI; ++II) rI[KI + II] = rI[qI + II];
              KI += zI
            }
            if (KI != dI)
              for (; dI < rI.length;) rI[KI++] = rI[dI++];
            else KI = rI.length;
            QI ? RI.y += KI : rI = eI(rI, 0, KI)
          } else if (QI) {
            if (RI.y += pI, dI)
              for (let II = 0; II < pI; ++II) rI[II] = rI[dI + II]
          } else dI && (rI = eI(rI, dI));
          return RI.b = wI, rI
        }
        OI(2)
      }
    };
  class vI {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    GO = 0;
    needed = 18;
    size;
    constructor(II) {
      this.size = II
    }
    push(II) {
      if (this.done) return;
      if (this.parts.push(II), this.GO += II.length, this.GO < this.needed) return;
      const RI = ((II, RI) => {
        if (1 == II.length) return II[0];
        const WI = new sI(RI);
        for (let sI = 0, QI = 0; sI < II.length; ++sI) {
          const RI = II[sI];
          WI.set(RI, QI), QI += RI.length
        }
        return WI
      })(this.parts, this.GO);
      let WI = this.st;
      if (!WI) {
        const II = AI(RI, new sI(0));
        "number" != typeof II && II.u === this.size || OI(0, `not a zstd frame of ${this.size} bytes`), WI = this.st = AI(RI, 1), WI.e = 0, this.output = WI.w
      }
      for (;;) {
        const II = RI.length - WI.b;
        if (II < 3) {
          this.needed = 3;
          break
        }
        const sI = RI[WI.b],
          QI = sI >> 1 & 3;
        3 == QI && OI(2);
        const TI = sI >> 3 | RI[WI.b + 1] << 5 | RI[WI.b + 2] << 13;
        TI > WI.m && OI(0), 0 == QI && WI.y + TI > WI.u && OI(0);
        const eI = 1 == QI ? 4 : 3 + TI;
        if (II < eI) {
          this.needed = eI;
          break
        }
        if (pI(RI, WI, WI.w) || OI(5), WI.e = WI.y, (WI.y > WI.u || WI.l && WI.y != WI.u) && OI(0), WI.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = WI.y;
      const QI = RI.subarray(WI.b);
      this.parts = QI.length ? [QI] : [], this.GO = QI.length, WI.b = 0
    }
  }
  class KI {
    post;
    href = "";
    zA = null;
    given = 0;
    stopped = !1;
    constructor(II) {
      this.post = II
    }
    take(RI) {
      if (!this.stopped) try {
        this.answer(RI)
      } catch (sI) {
        this.stop(sI instanceof RangeError ? `out of memory decoding ${this.href}: ${II(sI)}` : `${this.href} did not decode: ${II(sI)}`)
      }
    }
    answer(II) {
      if (null === this.zA) {
        const [RI, sI] = II;
        return this.href = RI, void(this.zA = new vI(sI))
      }
      if (null === II) return void this.stop(`${this.href} ended before its module did`);
      const RI = this.zA;
      RI.push(II);
      const {
        output: sI,
        decoded: WI
      } = RI;
      if (null !== sI && WI > this.given) {
        const II = sI.slice(this.given, WI).buffer;
        this.given = WI, this.post(II, [II])
      }
      RI.done && this.stop(!0)
    }
    stop(II) {
      this.stopped = !0, this.post(II)
    }
  }
  const rI = globalThis.WorkerGlobalScope;
  if (void 0 !== rI && globalThis instanceof rI) {
    const II = globalThis,
      RI = new KI((function(RI) {
        let sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        II.postMessage(RI, sI)
      }));
    II.addEventListener("message", (II => {
      let {
        data: sI
      } = II;
      RI.take(sI)
    }))
  }
})();