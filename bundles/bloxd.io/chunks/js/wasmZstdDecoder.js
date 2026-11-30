(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var CC = __webpack_require__.u,
        DC = __webpack_require__.e,
        lC = {},
        oC = {};
      __webpack_require__.u = function(DC) {
        return CC(DC) + (lC.hasOwnProperty(DC) ? "?" + lC[DC] : "")
      }, __webpack_require__.e = function(aC) {
        return DC(aC).catch((function(DC) {
          var PC = oC.hasOwnProperty(aC) ? oC[aC] : 4;
          if (PC < 1) {
            var AC = CC(aC);
            if (DC.message = "Loading chunk " + aC + " failed after 4 retries.\n(" + AC + ")", DC.request = AC, lC[aC] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete oC[aC]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === DC.code) {
              var KC = __webpack_require__.miniCssF(aC);
              DC.message = DC.message.replace("Loading chunk", "Loading CSS chunk").replace(AC, KC), DC.request = KC
            }
            throw DC
          }
          return new Promise((function(CC) {
            var DC = 4 - PC + 1;
            setTimeout((function() {
              var DC = "cache-bust=" + Date.now();
              lC[aC] = DC, oC[aC] = PC - 1, CC(__webpack_require__.e(aC))
            }), function(CC) {
              return 500 * Math.pow(2, CC)
            }(DC))
          }))
        }))
      }
    }
  })();

  function CC(CC) {
    return CC instanceof Error ? CC.message : String(CC)
  }
  const DC = ArrayBuffer,
    lC = Uint8Array,
    oC = Uint16Array,
    aC = Int16Array,
    PC = Int32Array,
    AC = (CC, DC, oC) => {
      if (lC.prototype.slice) return lC.prototype.slice.call(CC, DC, oC);
      (null == DC || DC < 0) && (DC = 0), (null == oC || oC > CC.length) && (oC = CC.length);
      const aC = new lC(oC - DC);
      return aC.set(CC.subarray(DC, oC)), aC
    },
    KC = (CC, DC, oC, aC) => {
      if (lC.prototype.fill) return lC.prototype.fill.call(CC, DC, oC, aC);
      for ((null == oC || oC < 0) && (oC = 0), (null == aC || aC > CC.length) && (aC = CC.length); oC < aC; ++oC) CC[oC] = DC;
      return CC
    },
    LC = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    vC = (CC, DC, lC) => {
      const oC = new Error(DC || LC[CC]);
      if (oC.code = CC, Error.captureStackTrace && Error.captureStackTrace(oC, vC), !lC) throw oC;
      return oC
    },
    bC = (CC, DC, lC) => {
      let oC = 0,
        aC = 0;
      for (; oC < lC; ++oC) aC |= CC[DC++] << (oC << 3);
      return aC
    },
    cC = (CC, DC) => {
      const oC = CC[0] | CC[1] << 8 | CC[2] << 16;
      if (3126568 == oC && 253 == CC[3]) {
        const oC = CC[4],
          aC = oC >> 5 & 1,
          AC = oC >> 2 & 1,
          KC = 3 & oC,
          LC = oC >> 6;
        8 & oC && vC(0);
        let cC = 6 - aC;
        const hC = 3 == KC ? 4 : KC,
          kC = bC(CC, cC, hC);
        cC += hC;
        const QC = LC ? 1 << LC : aC,
          rC = bC(CC, cC, QC) + (1 == LC && 256);
        let yC = rC;
        if (!aC) {
          const DC = 1 << 10 + (CC[5] >> 3);
          yC = DC + (DC >> 3) * (7 & CC[5])
        }
        yC > 2145386496 && vC(1);
        const iC = new lC((1 == DC ? rC || yC : DC ? 0 : yC) + 12);
        return iC[0] = 1, iC[4] = 4, iC[8] = 8, {
          b: cC + QC,
          y: 0,
          l: 0,
          d: kC,
          w: DC && 1 != DC ? DC : iC.subarray(12),
          e: yC,
          o: new PC(iC.buffer, 0, 3),
          u: rC,
          c: AC,
          m: Math.min(131072, yC)
        }
      }
      if (25481893 == (oC >> 4 | CC[3] << 20)) return 8 + (((aC = CC)[AC = 4] | aC[AC + 1] << 8 | aC[AC + 2] << 16 | aC[AC + 3] << 24) >>> 0);
      var aC, AC;
      vC(0)
    },
    hC = CC => {
      let DC = 0;
      for (; 1 << DC <= CC; ++DC);
      return DC - 1
    },
    kC = (CC, PC, AC) => {
      let KC = 4 + (PC << 3);
      const LC = 5 + (15 & CC[PC]);
      LC > AC && vC(3);
      const bC = 1 << LC;
      let cC = bC,
        kC = -1,
        QC = -1,
        rC = -1,
        yC = bC;
      const iC = new DC(512 + (bC << 2)),
        XC = new aC(iC, 0, 256),
        RC = new oC(iC, 0, 256),
        EC = new oC(iC, 512, bC),
        xC = 512 + (bC << 1),
        nC = new lC(iC, xC, bC),
        wC = new lC(iC, xC + bC);
      for (; kC < 255 && cC > 0;) {
        const DC = hC(cC + 1),
          lC = KC >> 3,
          oC = (1 << DC + 1) - 1;
        let aC = (CC[lC] | CC[lC + 1] << 8 | CC[lC + 2] << 16) >> (7 & KC) & oC;
        const PC = (1 << DC) - 1,
          AC = oC - cC - 1,
          LC = aC & PC;
        if (LC < AC ? (KC += DC, aC = LC) : (KC += DC + 1, aC > PC && (aC -= AC)), XC[++kC] = --aC, -1 == aC ? (cC += aC, nC[--yC] = kC) : cC -= aC, !aC)
          do {
            const DC = KC >> 3;
            QC = (CC[DC] | CC[DC + 1] << 8) >> (7 & KC) & 3, KC += 2, kC += QC
          } while (3 == QC)
      }(kC > 255 || cC) && vC(0);
      let uC = 0;
      const jC = (bC >> 1) + (bC >> 3) + 3,
        SC = bC - 1;
      for (let DC = 0; DC <= kC; ++DC) {
        const CC = XC[DC];
        if (CC < 1) RC[DC] = -CC;
        else
          for (rC = 0; rC < CC; ++rC) {
            nC[uC] = DC;
            do {
              uC = uC + jC & SC
            } while (uC >= yC)
          }
      }
      for (uC && vC(0), rC = 0; rC < bC; ++rC) {
        const CC = RC[nC[rC]]++,
          DC = wC[rC] = LC - hC(CC);
        EC[rC] = (CC << DC) - bC
      }
      return [KC + 7 >> 3, {
        b: LC,
        s: nC,
        n: wC,
        t: EC
      }]
    },
    QC = kC(new lC([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    rC = kC(new lC([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    yC = kC(new lC([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    iC = (CC, DC) => {
      const lC = CC.length,
        oC = new PC(lC);
      for (let aC = 0; aC < lC; ++aC) oC[aC] = DC, DC += 1 << CC[aC];
      return oC
    },
    XC = new lC(new PC([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    RC = iC(XC, 0),
    EC = new lC(new PC([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    xC = iC(EC, 3),
    nC = (CC, DC, lC) => {
      const oC = CC.length,
        aC = DC.length,
        PC = CC[oC - 1],
        AC = (1 << lC.b) - 1,
        KC = -lC.b;
      PC || vC(0);
      let LC = 0,
        bC = lC.b,
        cC = (oC << 3) - 8 + hC(PC) - bC,
        kC = -1;
      for (; cC > KC && kC < aC;) {
        const oC = cC >> 3;
        LC = (LC << bC | (CC[oC] | CC[oC + 1] << 8 | CC[oC + 2] << 16) >> (7 & cC)) & AC, DC[++kC] = lC.s[LC], cC -= bC = lC.n[LC]
      }
      cC == KC && kC + 1 == aC || vC(0)
    },
    wC = (CC, DC, lC) => {
      let oC = 6;
      const aC = DC.length + 3 >> 2,
        PC = aC << 1,
        AC = aC + PC;
      nC(CC.subarray(oC, oC += CC[0] | CC[1] << 8), DC.subarray(0, aC), lC), nC(CC.subarray(oC, oC += CC[2] | CC[3] << 8), DC.subarray(aC, PC), lC), nC(CC.subarray(oC, oC += CC[4] | CC[5] << 8), DC.subarray(PC, AC), lC), nC(CC.subarray(oC), DC.subarray(AC), lC)
    },
    uC = (CC, DC, aC) => {
      let PC = DC.b;
      const LC = CC[PC],
        bC = LC >> 1 & 3;
      DC.l = 1 & LC;
      const cC = LC >> 3 | CC[PC + 1] << 5 | CC[PC + 2] << 13,
        iC = (PC += 3) + cC;
      if (1 == bC) {
        if (PC >= CC.length) return;
        return DC.b = PC + 1, aC ? (KC(aC, CC[PC], DC.y, DC.y += cC), aC) : KC(new lC(cC), CC[PC])
      }
      if (!(iC > CC.length)) {
        if (0 == bC) return DC.b = iC, aC ? (aC.set(CC.subarray(PC, iC), DC.y), DC.y += cC, aC) : AC(CC, PC, iC);
        if (2 == bC) {
          const LC = CC[PC],
            bC = 3 & LC,
            cC = LC >> 2 & 3;
          let uC = LC >> 4,
            jC = 0,
            SC = 0;
          bC < 2 ? 1 & cC ? uC |= CC[++PC] << 4 | (2 & cC && CC[++PC] << 12) : uC = LC >> 3 : (SC = cC, cC < 2 ? (uC |= (63 & CC[++PC]) << 4, jC = CC[PC] >> 6 | CC[++PC] << 2) : 2 == cC ? (uC |= CC[++PC] << 4 | (3 & CC[++PC]) << 12, jC = CC[PC] >> 2 | CC[++PC] << 6) : (uC |= CC[++PC] << 4 | (63 & CC[++PC]) << 12, jC = CC[PC] >> 6 | CC[++PC] << 2 | CC[++PC] << 10)), ++PC;
          let BC = aC ? aC.subarray(DC.y, DC.y + DC.m) : new lC(DC.m),
            sC = BC.length - uC;
          if (sC < 0 && vC(0), 0 == bC) BC.set(CC.subarray(PC, PC += uC), sC);
          else if (1 == bC) KC(BC, CC[PC++], sC);
          else {
            let aC = DC.h;
            if (2 == bC) {
              const AC = ((CC, DC) => {
                let aC = 0,
                  PC = -1;
                const AC = new lC(292),
                  LC = CC[DC],
                  bC = AC.subarray(0, 256),
                  cC = AC.subarray(256, 268),
                  QC = new oC(AC.buffer, 268);
                if (LC < 128) {
                  const [lC, oC] = kC(CC, DC + 1, 6), aC = lC << 3, AC = CC[DC += LC];
                  AC || vC(0);
                  let KC = 0,
                    cC = 0,
                    QC = oC.b,
                    rC = QC,
                    yC = (++DC << 3) - 8 + hC(AC);
                  for (; PC > 254 && vC(0), yC -= QC, !(yC < aC);) {
                    let DC = yC >> 3;
                    if (KC += (CC[DC] | CC[DC + 1] << 8) >> (7 & yC) & (1 << QC) - 1, bC[++PC] = oC.s[KC], yC -= rC, yC < aC) break;
                    DC = yC >> 3, cC += (CC[DC] | CC[DC + 1] << 8) >> (7 & yC) & (1 << rC) - 1, bC[++PC] = oC.s[cC], QC = oC.n[KC], KC = oC.t[KC], rC = oC.n[cC], cC = oC.t[cC]
                  }++PC > 255 && vC(0)
                } else {
                  for (PC = LC - 127; aC < PC; aC += 2) {
                    const lC = CC[++DC];
                    bC[aC] = lC >> 4, bC[aC + 1] = 15 & lC
                  }++DC
                }
                let rC = 0;
                for (aC = 0; aC < PC; ++aC) {
                  const CC = bC[aC];
                  CC > 11 && vC(0), rC += CC && 1 << CC - 1
                }
                const yC = hC(rC) + 1,
                  iC = 1 << yC,
                  XC = iC - rC;
                for (XC & XC - 1 && vC(0), bC[PC++] = hC(XC) + 1, aC = 0; aC < PC; ++aC) {
                  const CC = bC[aC];
                  ++cC[bC[aC] = CC && yC + 1 - CC]
                }
                const RC = new lC(iC << 1),
                  EC = RC.subarray(0, iC),
                  xC = RC.subarray(iC);
                for (QC[yC] = 0, aC = yC; aC > 0; --aC) {
                  const CC = QC[aC];
                  KC(xC, aC, CC, QC[aC - 1] = CC + cC[aC] * (1 << yC - aC))
                }
                for (QC[0] != iC && vC(0), aC = 0; aC < PC; ++aC) {
                  const CC = bC[aC];
                  if (CC) {
                    const DC = QC[CC];
                    KC(EC, aC, DC, QC[CC] = DC + (1 << yC - CC))
                  }
                }
                return [DC, {
                  n: xC,
                  b: yC,
                  s: EC
                }]
              })(CC, PC);
              jC += PC - (PC = AC[0]), DC.h = aC = AC[1]
            } else aC || vC(0);
            (SC ? wC : nC)(CC.subarray(PC, PC += jC), BC.subarray(sC), aC)
          }
          let ZC = CC[PC++];
          if (ZC) {
            255 == ZC ? ZC = 32512 + (CC[PC++] | CC[PC++] << 8) : ZC > 127 && (ZC = ZC - 128 << 8 | CC[PC++]);
            const KC = CC[PC++];
            3 & KC && vC(0);
            const LC = [rC, yC, QC];
            for (let aC = 2; aC > -1; --aC) {
              const AC = KC >> 2 + (aC << 1) & 3;
              if (1 == AC) {
                const DC = new lC([0, 0, CC[PC++]]);
                LC[aC] = {
                  s: DC.subarray(2, 3),
                  n: DC.subarray(0, 1),
                  t: new oC(DC.buffer, 0, 1),
                  b: 0
                }
              } else 2 == AC ? [PC, LC[aC]] = kC(CC, PC, 9 - (1 & aC)) : 3 == AC && (DC.t || vC(0), LC[aC] = DC.t[aC])
            }
            const [bC, cC, nC] = DC.t = LC, wC = CC[iC - 1];
            wC || vC(0);
            let uC = (iC << 3) - 8 + hC(wC) - nC.b,
              jC = uC >> 3,
              SC = 0,
              UC = (CC[jC] | CC[jC + 1] << 8) >> (7 & uC) & (1 << nC.b) - 1;
            jC = (uC -= cC.b) >> 3;
            let TC = (CC[jC] | CC[jC + 1] << 8) >> (7 & uC) & (1 << cC.b) - 1;
            jC = (uC -= bC.b) >> 3;
            let dC = (CC[jC] | CC[jC + 1] << 8) >> (7 & uC) & (1 << bC.b) - 1;
            for (++ZC; --ZC;) {
              const lC = nC.s[UC],
                oC = nC.n[UC],
                aC = bC.s[dC],
                PC = bC.n[dC],
                AC = cC.s[TC],
                KC = cC.n[TC];
              jC = (uC -= AC) >> 3;
              const LC = 1 << AC;
              let hC = LC + ((CC[jC] | CC[jC + 1] << 8 | CC[jC + 2] << 16 | CC[jC + 3] << 24) >>> (7 & uC) & LC - 1);
              jC = (uC -= EC[aC]) >> 3;
              let kC = xC[aC] + ((CC[jC] | CC[jC + 1] << 8 | CC[jC + 2] << 16) >> (7 & uC) & (1 << EC[aC]) - 1);
              jC = (uC -= XC[lC]) >> 3;
              const QC = RC[lC] + ((CC[jC] | CC[jC + 1] << 8 | CC[jC + 2] << 16) >> (7 & uC) & (1 << XC[lC]) - 1);
              if ((uC < 0 || sC + QC > BC.length || SC + QC + kC > BC.length) && vC(0), jC = (uC -= oC) >> 3, UC = nC.t[UC] + ((CC[jC] | CC[jC + 1] << 8) >> (7 & uC) & (1 << oC) - 1), jC = (uC -= PC) >> 3, dC = bC.t[dC] + ((CC[jC] | CC[jC + 1] << 8) >> (7 & uC) & (1 << PC) - 1), jC = (uC -= KC) >> 3, TC = cC.t[TC] + ((CC[jC] | CC[jC + 1] << 8) >> (7 & uC) & (1 << KC) - 1), hC > 3) DC.o[2] = DC.o[1], DC.o[1] = DC.o[0], DC.o[0] = hC -= 3;
              else {
                const CC = hC - (0 != QC);
                CC ? (hC = 3 == CC ? DC.o[0] - 1 : DC.o[CC], CC > 1 && (DC.o[2] = DC.o[1]), DC.o[1] = DC.o[0], DC.o[0] = hC) : hC = DC.o[0]
              }
              for (let CC = 0; CC < QC; ++CC) BC[SC + CC] = BC[sC + CC];
              SC += QC, sC += QC;
              let rC = SC - hC;
              if (rC < 0) {
                let CC = -rC;
                const lC = DC.e + rC;
                lC < 0 && vC(4), CC > kC && (CC = kC);
                for (let oC = 0; oC < CC; ++oC) BC[SC + oC] = DC.w[lC + oC];
                SC += CC, kC -= CC, rC = 0
              }
              for (let CC = 0; CC < kC; ++CC) BC[SC + CC] = BC[rC + CC];
              SC += kC
            }
            if (SC != sC)
              for (; sC < BC.length;) BC[SC++] = BC[sC++];
            else SC = BC.length;
            aC ? DC.y += SC : BC = AC(BC, 0, SC)
          } else if (aC) {
            if (DC.y += uC, sC)
              for (let CC = 0; CC < uC; ++CC) BC[CC] = BC[sC + CC]
          } else sC && (BC = AC(BC, sC));
          return DC.b = iC, BC
        }
        vC(2)
      }
    };
  class jC {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    eK = 0;
    needed = 18;
    size;
    constructor(CC) {
      this.size = CC
    }
    push(CC) {
      if (this.done) return;
      if (this.parts.push(CC), this.eK += CC.length, this.eK < this.needed) return;
      const DC = ((CC, DC) => {
        if (1 == CC.length) return CC[0];
        const oC = new lC(DC);
        for (let lC = 0, aC = 0; lC < CC.length; ++lC) {
          const DC = CC[lC];
          oC.set(DC, aC), aC += DC.length
        }
        return oC
      })(this.parts, this.eK);
      let oC = this.st;
      if (!oC) {
        const CC = cC(DC, new lC(0));
        "number" != typeof CC && CC.u === this.size || vC(0, `not a zstd frame of ${this.size} bytes`), oC = this.st = cC(DC, 1), oC.e = 0, this.output = oC.w
      }
      for (;;) {
        const CC = DC.length - oC.b;
        if (CC < 3) {
          this.needed = 3;
          break
        }
        const lC = DC[oC.b],
          aC = lC >> 1 & 3;
        3 == aC && vC(2);
        const PC = lC >> 3 | DC[oC.b + 1] << 5 | DC[oC.b + 2] << 13;
        PC > oC.m && vC(0), 0 == aC && oC.y + PC > oC.u && vC(0);
        const AC = 1 == aC ? 4 : 3 + PC;
        if (CC < AC) {
          this.needed = AC;
          break
        }
        if (uC(DC, oC, oC.w) || vC(5), oC.e = oC.y, (oC.y > oC.u || oC.l && oC.y != oC.u) && vC(0), oC.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = oC.y;
      const aC = DC.subarray(oC.b);
      this.parts = aC.length ? [aC] : [], this.eK = aC.length, oC.b = 0
    }
  }
  class SC {
    post;
    href = "";
    Ac = null;
    given = 0;
    stopped = !1;
    constructor(CC) {
      this.post = CC
    }
    take(DC) {
      if (!this.stopped) try {
        this.answer(DC)
      } catch (lC) {
        this.stop(lC instanceof RangeError ? `out of memory decoding ${this.href}: ${CC(lC)}` : `${this.href} did not decode: ${CC(lC)}`)
      }
    }
    answer(CC) {
      if (null === this.Ac) {
        const [DC, lC] = CC;
        return this.href = DC, void(this.Ac = new jC(lC))
      }
      if (null === CC) return void this.stop(`${this.href} ended before its module did`);
      const DC = this.Ac;
      DC.push(CC);
      const {
        output: lC,
        decoded: oC
      } = DC;
      if (null !== lC && oC > this.given) {
        const CC = lC.slice(this.given, oC).buffer;
        this.given = oC, this.post(CC, [CC])
      }
      DC.done && this.stop(!0)
    }
    stop(CC) {
      this.stopped = !0, this.post(CC)
    }
  }
  const BC = globalThis.WorkerGlobalScope;
  if (void 0 !== BC && globalThis instanceof BC) {
    const CC = globalThis,
      DC = new SC((function(DC) {
        let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        CC.postMessage(DC, lC)
      }));
    CC.addEventListener("message", (CC => {
      let {
        data: lC
      } = CC;
      DC.take(lC)
    }))
  }
})();