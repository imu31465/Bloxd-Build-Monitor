(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var PP = __webpack_require__.u,
        JP = __webpack_require__.e,
        RP = {},
        AP = {};
      __webpack_require__.u = function(JP) {
        return PP(JP) + (RP.hasOwnProperty(JP) ? "?" + RP[JP] : "")
      }, __webpack_require__.e = function(fP) {
        return JP(fP).catch((function(JP) {
          var sP = AP.hasOwnProperty(fP) ? AP[fP] : 4;
          if (sP < 1) {
            var SP = PP(fP);
            if (JP.message = "Loading chunk " + fP + " failed after 4 retries.\n(" + SP + ")", JP.request = SP, RP[fP] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete AP[fP]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === JP.code) {
              var GP = __webpack_require__.miniCssF(fP);
              JP.message = JP.message.replace("Loading chunk", "Loading CSS chunk").replace(SP, GP), JP.request = GP, "function" === typeof reportError ? reportError(JP) : console.error(JP);
              var lP = [];
              return __webpack_require__.f.j(fP, lP), Promise.all(lP)
            }
            throw JP
          }
          return new Promise((function(PP) {
            var JP = 4 - sP + 1;
            setTimeout((function() {
              var JP = "cache-bust=" + Date.now();
              RP[fP] = JP, AP[fP] = sP - 1, PP(__webpack_require__.e(fP))
            }), function(PP) {
              return 500 * Math.pow(2, PP)
            }(JP))
          }))
        }))
      }
    }
  })();

  function PP(PP) {
    return PP instanceof Error ? PP.message : String(PP)
  }
  const JP = ArrayBuffer,
    RP = Uint8Array,
    AP = Uint16Array,
    fP = Int16Array,
    sP = Int32Array,
    SP = (PP, JP, AP) => {
      if (RP.prototype.slice) return RP.prototype.slice.call(PP, JP, AP);
      (null == JP || JP < 0) && (JP = 0), (null == AP || AP > PP.length) && (AP = PP.length);
      const fP = new RP(AP - JP);
      return fP.set(PP.subarray(JP, AP)), fP
    },
    GP = (PP, JP, AP, fP) => {
      if (RP.prototype.fill) return RP.prototype.fill.call(PP, JP, AP, fP);
      for ((null == AP || AP < 0) && (AP = 0), (null == fP || fP > PP.length) && (fP = PP.length); AP < fP; ++AP) PP[AP] = JP;
      return PP
    },
    lP = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    wP = (PP, JP, RP) => {
      const AP = new Error(JP || lP[PP]);
      if (AP.code = PP, Error.captureStackTrace && Error.captureStackTrace(AP, wP), !RP) throw AP;
      return AP
    },
    IP = (PP, JP, RP) => {
      let AP = 0,
        fP = 0;
      for (; AP < RP; ++AP) fP |= PP[JP++] << (AP << 3);
      return fP
    },
    gP = (PP, JP) => {
      const AP = PP[0] | PP[1] << 8 | PP[2] << 16;
      if (3126568 == AP && 253 == PP[3]) {
        const AP = PP[4],
          fP = AP >> 5 & 1,
          SP = AP >> 2 & 1,
          GP = 3 & AP,
          lP = AP >> 6;
        8 & AP && wP(0);
        let gP = 6 - fP;
        const jP = 3 == GP ? 4 : GP,
          vP = IP(PP, gP, jP);
        gP += jP;
        const yP = lP ? 1 << lP : fP,
          zP = IP(PP, gP, yP) + (1 == lP && 256);
        let pP = zP;
        if (!fP) {
          const JP = 1 << 10 + (PP[5] >> 3);
          pP = JP + (JP >> 3) * (7 & PP[5])
        }
        pP > 2145386496 && wP(1);
        const xP = new RP((1 == JP ? zP || pP : JP ? 0 : pP) + 12);
        return xP[0] = 1, xP[4] = 4, xP[8] = 8, {
          b: gP + yP,
          y: 0,
          l: 0,
          d: vP,
          w: JP && 1 != JP ? JP : xP.subarray(12),
          e: pP,
          o: new sP(xP.buffer, 0, 3),
          u: zP,
          c: SP,
          m: Math.min(131072, pP)
        }
      }
      if (25481893 == (AP >> 4 | PP[3] << 20)) return 8 + (((fP = PP)[SP = 4] | fP[SP + 1] << 8 | fP[SP + 2] << 16 | fP[SP + 3] << 24) >>> 0);
      var fP, SP;
      wP(0)
    },
    jP = PP => {
      let JP = 0;
      for (; 1 << JP <= PP; ++JP);
      return JP - 1
    },
    vP = (PP, sP, SP) => {
      let GP = 4 + (sP << 3);
      const lP = 5 + (15 & PP[sP]);
      lP > SP && wP(3);
      const IP = 1 << lP;
      let gP = IP,
        vP = -1,
        yP = -1,
        zP = -1,
        pP = IP;
      const xP = new JP(512 + (IP << 2)),
        LP = new fP(xP, 0, 256),
        HP = new AP(xP, 0, 256),
        ZP = new AP(xP, 512, IP),
        nP = 512 + (IP << 1),
        DP = new RP(xP, nP, IP),
        TP = new RP(xP, nP + IP);
      for (; vP < 255 && gP > 0;) {
        const JP = jP(gP + 1),
          RP = GP >> 3,
          AP = (1 << JP + 1) - 1;
        let fP = (PP[RP] | PP[RP + 1] << 8 | PP[RP + 2] << 16) >> (7 & GP) & AP;
        const sP = (1 << JP) - 1,
          SP = AP - gP - 1,
          lP = fP & sP;
        if (lP < SP ? (GP += JP, fP = lP) : (GP += JP + 1, fP > sP && (fP -= SP)), LP[++vP] = --fP, -1 == fP ? (gP += fP, DP[--pP] = vP) : gP -= fP, !fP)
          do {
            const JP = GP >> 3;
            yP = (PP[JP] | PP[JP + 1] << 8) >> (7 & GP) & 3, GP += 2, vP += yP
          } while (3 == yP)
      }(vP > 255 || gP) && wP(0);
      let hP = 0;
      const aP = (IP >> 1) + (IP >> 3) + 3,
        YP = IP - 1;
      for (let JP = 0; JP <= vP; ++JP) {
        const PP = LP[JP];
        if (PP < 1) HP[JP] = -PP;
        else
          for (zP = 0; zP < PP; ++zP) {
            DP[hP] = JP;
            do {
              hP = hP + aP & YP
            } while (hP >= pP)
          }
      }
      for (hP && wP(0), zP = 0; zP < IP; ++zP) {
        const PP = HP[DP[zP]]++,
          JP = TP[zP] = lP - jP(PP);
        ZP[zP] = (PP << JP) - IP
      }
      return [GP + 7 >> 3, {
        b: lP,
        s: DP,
        n: TP,
        t: ZP
      }]
    },
    yP = vP(new RP([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    zP = vP(new RP([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    pP = vP(new RP([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    xP = (PP, JP) => {
      const RP = PP.length,
        AP = new sP(RP);
      for (let fP = 0; fP < RP; ++fP) AP[fP] = JP, JP += 1 << PP[fP];
      return AP
    },
    LP = new RP(new sP([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    HP = xP(LP, 0),
    ZP = new RP(new sP([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    nP = xP(ZP, 3),
    DP = (PP, JP, RP) => {
      const AP = PP.length,
        fP = JP.length,
        sP = PP[AP - 1],
        SP = (1 << RP.b) - 1,
        GP = -RP.b;
      sP || wP(0);
      let lP = 0,
        IP = RP.b,
        gP = (AP << 3) - 8 + jP(sP) - IP,
        vP = -1;
      for (; gP > GP && vP < fP;) {
        const AP = gP >> 3;
        lP = (lP << IP | (PP[AP] | PP[AP + 1] << 8 | PP[AP + 2] << 16) >> (7 & gP)) & SP, JP[++vP] = RP.s[lP], gP -= IP = RP.n[lP]
      }
      gP == GP && vP + 1 == fP || wP(0)
    },
    TP = (PP, JP, RP) => {
      let AP = 6;
      const fP = JP.length + 3 >> 2,
        sP = fP << 1,
        SP = fP + sP;
      DP(PP.subarray(AP, AP += PP[0] | PP[1] << 8), JP.subarray(0, fP), RP), DP(PP.subarray(AP, AP += PP[2] | PP[3] << 8), JP.subarray(fP, sP), RP), DP(PP.subarray(AP, AP += PP[4] | PP[5] << 8), JP.subarray(sP, SP), RP), DP(PP.subarray(AP), JP.subarray(SP), RP)
    },
    hP = (PP, JP, fP) => {
      let sP = JP.b;
      const lP = PP[sP],
        IP = lP >> 1 & 3;
      JP.l = 1 & lP;
      const gP = lP >> 3 | PP[sP + 1] << 5 | PP[sP + 2] << 13,
        xP = (sP += 3) + gP;
      if (1 == IP) {
        if (sP >= PP.length) return;
        return JP.b = sP + 1, fP ? (GP(fP, PP[sP], JP.y, JP.y += gP), fP) : GP(new RP(gP), PP[sP])
      }
      if (!(xP > PP.length)) {
        if (0 == IP) return JP.b = xP, fP ? (fP.set(PP.subarray(sP, xP), JP.y), JP.y += gP, fP) : SP(PP, sP, xP);
        if (2 == IP) {
          const lP = PP[sP],
            IP = 3 & lP,
            gP = lP >> 2 & 3;
          let hP = lP >> 4,
            aP = 0,
            YP = 0;
          IP < 2 ? 1 & gP ? hP |= PP[++sP] << 4 | (2 & gP && PP[++sP] << 12) : hP = lP >> 3 : (YP = gP, gP < 2 ? (hP |= (63 & PP[++sP]) << 4, aP = PP[sP] >> 6 | PP[++sP] << 2) : 2 == gP ? (hP |= PP[++sP] << 4 | (3 & PP[++sP]) << 12, aP = PP[sP] >> 2 | PP[++sP] << 6) : (hP |= PP[++sP] << 4 | (63 & PP[++sP]) << 12, aP = PP[sP] >> 6 | PP[++sP] << 2 | PP[++sP] << 10)), ++sP;
          let iP = fP ? fP.subarray(JP.y, JP.y + JP.m) : new RP(JP.m),
            WP = iP.length - hP;
          if (WP < 0 && wP(0), 0 == IP) iP.set(PP.subarray(sP, sP += hP), WP);
          else if (1 == IP) GP(iP, PP[sP++], WP);
          else {
            let fP = JP.h;
            if (2 == IP) {
              const SP = ((PP, JP) => {
                let fP = 0,
                  sP = -1;
                const SP = new RP(292),
                  lP = PP[JP],
                  IP = SP.subarray(0, 256),
                  gP = SP.subarray(256, 268),
                  yP = new AP(SP.buffer, 268);
                if (lP < 128) {
                  const [RP, AP] = vP(PP, JP + 1, 6), fP = RP << 3, SP = PP[JP += lP];
                  SP || wP(0);
                  let GP = 0,
                    gP = 0,
                    yP = AP.b,
                    zP = yP,
                    pP = (++JP << 3) - 8 + jP(SP);
                  for (; sP > 254 && wP(0), pP -= yP, !(pP < fP);) {
                    let JP = pP >> 3;
                    if (GP += (PP[JP] | PP[JP + 1] << 8) >> (7 & pP) & (1 << yP) - 1, IP[++sP] = AP.s[GP], pP -= zP, pP < fP) break;
                    JP = pP >> 3, gP += (PP[JP] | PP[JP + 1] << 8) >> (7 & pP) & (1 << zP) - 1, IP[++sP] = AP.s[gP], yP = AP.n[GP], GP = AP.t[GP], zP = AP.n[gP], gP = AP.t[gP]
                  }++sP > 255 && wP(0)
                } else {
                  for (sP = lP - 127; fP < sP; fP += 2) {
                    const RP = PP[++JP];
                    IP[fP] = RP >> 4, IP[fP + 1] = 15 & RP
                  }++JP
                }
                let zP = 0;
                for (fP = 0; fP < sP; ++fP) {
                  const PP = IP[fP];
                  PP > 11 && wP(0), zP += PP && 1 << PP - 1
                }
                const pP = jP(zP) + 1,
                  xP = 1 << pP,
                  LP = xP - zP;
                for (LP & LP - 1 && wP(0), IP[sP++] = jP(LP) + 1, fP = 0; fP < sP; ++fP) {
                  const PP = IP[fP];
                  ++gP[IP[fP] = PP && pP + 1 - PP]
                }
                const HP = new RP(xP << 1),
                  ZP = HP.subarray(0, xP),
                  nP = HP.subarray(xP);
                for (yP[pP] = 0, fP = pP; fP > 0; --fP) {
                  const PP = yP[fP];
                  GP(nP, fP, PP, yP[fP - 1] = PP + gP[fP] * (1 << pP - fP))
                }
                for (yP[0] != xP && wP(0), fP = 0; fP < sP; ++fP) {
                  const PP = IP[fP];
                  if (PP) {
                    const JP = yP[PP];
                    GP(ZP, fP, JP, yP[PP] = JP + (1 << pP - PP))
                  }
                }
                return [JP, {
                  n: nP,
                  b: pP,
                  s: ZP
                }]
              })(PP, sP);
              aP += sP - (sP = SP[0]), JP.h = fP = SP[1]
            } else fP || wP(0);
            (YP ? TP : DP)(PP.subarray(sP, sP += aP), iP.subarray(WP), fP)
          }
          let mP = PP[sP++];
          if (mP) {
            255 == mP ? mP = 32512 + (PP[sP++] | PP[sP++] << 8) : mP > 127 && (mP = mP - 128 << 8 | PP[sP++]);
            const GP = PP[sP++];
            3 & GP && wP(0);
            const lP = [zP, pP, yP];
            for (let fP = 2; fP > -1; --fP) {
              const SP = GP >> 2 + (fP << 1) & 3;
              if (1 == SP) {
                const JP = new RP([0, 0, PP[sP++]]);
                lP[fP] = {
                  s: JP.subarray(2, 3),
                  n: JP.subarray(0, 1),
                  t: new AP(JP.buffer, 0, 1),
                  b: 0
                }
              } else 2 == SP ? [sP, lP[fP]] = vP(PP, sP, 9 - (1 & fP)) : 3 == SP && (JP.t || wP(0), lP[fP] = JP.t[fP])
            }
            const [IP, gP, DP] = JP.t = lP, TP = PP[xP - 1];
            TP || wP(0);
            let hP = (xP << 3) - 8 + jP(TP) - DP.b,
              aP = hP >> 3,
              YP = 0,
              OP = (PP[aP] | PP[aP + 1] << 8) >> (7 & hP) & (1 << DP.b) - 1;
            aP = (hP -= gP.b) >> 3;
            let rP = (PP[aP] | PP[aP + 1] << 8) >> (7 & hP) & (1 << gP.b) - 1;
            aP = (hP -= IP.b) >> 3;
            let XP = (PP[aP] | PP[aP + 1] << 8) >> (7 & hP) & (1 << IP.b) - 1;
            for (++mP; --mP;) {
              const RP = DP.s[OP],
                AP = DP.n[OP],
                fP = IP.s[XP],
                sP = IP.n[XP],
                SP = gP.s[rP],
                GP = gP.n[rP];
              aP = (hP -= SP) >> 3;
              const lP = 1 << SP;
              let jP = lP + ((PP[aP] | PP[aP + 1] << 8 | PP[aP + 2] << 16 | PP[aP + 3] << 24) >>> (7 & hP) & lP - 1);
              aP = (hP -= ZP[fP]) >> 3;
              let vP = nP[fP] + ((PP[aP] | PP[aP + 1] << 8 | PP[aP + 2] << 16) >> (7 & hP) & (1 << ZP[fP]) - 1);
              aP = (hP -= LP[RP]) >> 3;
              const yP = HP[RP] + ((PP[aP] | PP[aP + 1] << 8 | PP[aP + 2] << 16) >> (7 & hP) & (1 << LP[RP]) - 1);
              if ((hP < 0 || WP + yP > iP.length || YP + yP + vP > iP.length) && wP(0), aP = (hP -= AP) >> 3, OP = DP.t[OP] + ((PP[aP] | PP[aP + 1] << 8) >> (7 & hP) & (1 << AP) - 1), aP = (hP -= sP) >> 3, XP = IP.t[XP] + ((PP[aP] | PP[aP + 1] << 8) >> (7 & hP) & (1 << sP) - 1), aP = (hP -= GP) >> 3, rP = gP.t[rP] + ((PP[aP] | PP[aP + 1] << 8) >> (7 & hP) & (1 << GP) - 1), jP > 3) JP.o[2] = JP.o[1], JP.o[1] = JP.o[0], JP.o[0] = jP -= 3;
              else {
                const PP = jP - (0 != yP);
                PP ? (jP = 3 == PP ? JP.o[0] - 1 : JP.o[PP], PP > 1 && (JP.o[2] = JP.o[1]), JP.o[1] = JP.o[0], JP.o[0] = jP) : jP = JP.o[0]
              }
              for (let PP = 0; PP < yP; ++PP) iP[YP + PP] = iP[WP + PP];
              YP += yP, WP += yP;
              let zP = YP - jP;
              if (zP < 0) {
                let PP = -zP;
                const RP = JP.e + zP;
                RP < 0 && wP(4), PP > vP && (PP = vP);
                for (let AP = 0; AP < PP; ++AP) iP[YP + AP] = JP.w[RP + AP];
                YP += PP, vP -= PP, zP = 0
              }
              for (let PP = 0; PP < vP; ++PP) iP[YP + PP] = iP[zP + PP];
              YP += vP
            }
            if (YP != WP)
              for (; WP < iP.length;) iP[YP++] = iP[WP++];
            else YP = iP.length;
            fP ? JP.y += YP : iP = SP(iP, 0, YP)
          } else if (fP) {
            if (JP.y += hP, WP)
              for (let PP = 0; PP < hP; ++PP) iP[PP] = iP[WP + PP]
          } else WP && (iP = SP(iP, WP));
          return JP.b = xP, iP
        }
        wP(2)
      }
    };
  class aP {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(PP) {
      this.size = PP
    }
    push(PP) {
      if (this.done) return;
      if (this.parts.push(PP), this.held += PP.length, this.held < this.needed) return;
      const JP = ((PP, JP) => {
        if (1 == PP.length) return PP[0];
        const AP = new RP(JP);
        for (let RP = 0, fP = 0; RP < PP.length; ++RP) {
          const JP = PP[RP];
          AP.set(JP, fP), fP += JP.length
        }
        return AP
      })(this.parts, this.held);
      let AP = this.st;
      if (!AP) {
        const PP = gP(JP, new RP(0));
        "number" != typeof PP && PP.u === this.size || wP(0, `not a zstd frame of ${this.size} bytes`), AP = this.st = gP(JP, 1), AP.e = 0, this.output = AP.w
      }
      for (;;) {
        const PP = JP.length - AP.b;
        if (PP < 3) {
          this.needed = 3;
          break
        }
        const RP = JP[AP.b],
          fP = RP >> 1 & 3;
        3 == fP && wP(2);
        const sP = RP >> 3 | JP[AP.b + 1] << 5 | JP[AP.b + 2] << 13;
        sP > AP.m && wP(0), 0 == fP && AP.y + sP > AP.u && wP(0);
        const SP = 1 == fP ? 4 : 3 + sP;
        if (PP < SP) {
          this.needed = SP;
          break
        }
        if (hP(JP, AP, AP.w) || wP(5), AP.e = AP.y, (AP.y > AP.u || AP.l && AP.y != AP.u) && wP(0), AP.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = AP.y;
      const fP = JP.subarray(AP.b);
      this.parts = fP.length ? [fP] : [], this.held = fP.length, AP.b = 0
    }
  }
  class YP {
    post;
    href = "";
    Lg = null;
    given = 0;
    stopped = !1;
    constructor(PP) {
      this.post = PP
    }
    take(JP) {
      if (!this.stopped) try {
        this.answer(JP)
      } catch (RP) {
        this.stop(RP instanceof RangeError ? `out of memory decoding ${this.href}: ${PP(RP)}` : `${this.href} did not decode: ${PP(RP)}`)
      }
    }
    answer(PP) {
      if (null === this.Lg) {
        const [JP, RP] = PP;
        return this.href = JP, void(this.Lg = new aP(RP))
      }
      if (null === PP) return void this.stop(`${this.href} ended before its module did`);
      const JP = this.Lg;
      JP.push(PP);
      const {
        output: RP,
        decoded: AP
      } = JP;
      if (null !== RP && AP > this.given) {
        const PP = RP.slice(this.given, AP).buffer;
        this.given = AP, this.post(PP, [PP])
      }
      JP.done && this.stop(!0)
    }
    stop(PP) {
      this.stopped = !0, this.post(PP)
    }
  }
  const iP = globalThis.WorkerGlobalScope;
  if (void 0 !== iP && globalThis instanceof iP) {
    const PP = globalThis,
      JP = new YP((function(JP) {
        let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        PP.postMessage(JP, RP)
      }));
    PP.addEventListener("message", (PP => {
      let {
        data: RP
      } = PP;
      JP.take(RP)
    }))
  }
})();