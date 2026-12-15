(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var DD = __webpack_require__.u,
        JD = __webpack_require__.e,
        FD = {},
        kD = {};
      __webpack_require__.u = function(JD) {
        return DD(JD) + (FD.hasOwnProperty(JD) ? "?" + FD[JD] : "")
      }, __webpack_require__.e = function(sD) {
        return JD(sD).catch((function(JD) {
          var UD = kD.hasOwnProperty(sD) ? kD[sD] : 4;
          if (UD < 1) {
            var xD = DD(sD);
            if (JD.message = "Loading chunk " + sD + " failed after 4 retries.\n(" + xD + ")", JD.request = xD, FD[sD] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete kD[sD]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === JD.code) {
              var dD = __webpack_require__.miniCssF(sD);
              JD.message = JD.message.replace("Loading chunk", "Loading CSS chunk").replace(xD, dD), JD.request = dD, "function" === typeof reportError ? reportError(JD) : console.error(JD);
              var uD = [];
              return __webpack_require__.f.j(sD, uD), Promise.all(uD)
            }
            throw JD
          }
          return new Promise((function(DD) {
            var JD = 4 - UD + 1;
            setTimeout((function() {
              var JD = "cache-bust=" + Date.now();
              FD[sD] = JD, kD[sD] = UD - 1, DD(__webpack_require__.e(sD))
            }), function(DD) {
              return 500 * Math.pow(2, DD)
            }(JD))
          }))
        }))
      }
    }
  })();

  function DD(DD) {
    return DD instanceof Error ? DD.message : String(DD)
  }
  const JD = ArrayBuffer,
    FD = Uint8Array,
    kD = Uint16Array,
    sD = Int16Array,
    UD = Int32Array,
    xD = (DD, JD, kD) => {
      if (FD.prototype.slice) return FD.prototype.slice.call(DD, JD, kD);
      (null == JD || JD < 0) && (JD = 0), (null == kD || kD > DD.length) && (kD = DD.length);
      const sD = new FD(kD - JD);
      return sD.set(DD.subarray(JD, kD)), sD
    },
    dD = (DD, JD, kD, sD) => {
      if (FD.prototype.fill) return FD.prototype.fill.call(DD, JD, kD, sD);
      for ((null == kD || kD < 0) && (kD = 0), (null == sD || sD > DD.length) && (sD = DD.length); kD < sD; ++kD) DD[kD] = JD;
      return DD
    },
    uD = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    pD = (DD, JD, FD) => {
      const kD = new Error(JD || uD[DD]);
      if (kD.code = DD, Error.captureStackTrace && Error.captureStackTrace(kD, pD), !FD) throw kD;
      return kD
    },
    zD = (DD, JD, FD) => {
      let kD = 0,
        sD = 0;
      for (; kD < FD; ++kD) sD |= DD[JD++] << (kD << 3);
      return sD
    },
    jD = (DD, JD) => {
      const kD = DD[0] | DD[1] << 8 | DD[2] << 16;
      if (3126568 == kD && 253 == DD[3]) {
        const kD = DD[4],
          sD = kD >> 5 & 1,
          xD = kD >> 2 & 1,
          dD = 3 & kD,
          uD = kD >> 6;
        8 & kD && pD(0);
        let jD = 6 - sD;
        const tD = 3 == dD ? 4 : dD,
          eD = zD(DD, jD, tD);
        jD += tD;
        const yD = uD ? 1 << uD : sD,
          hD = zD(DD, jD, yD) + (1 == uD && 256);
        let rD = hD;
        if (!sD) {
          const JD = 1 << 10 + (DD[5] >> 3);
          rD = JD + (JD >> 3) * (7 & DD[5])
        }
        rD > 2145386496 && pD(1);
        const GD = new FD((1 == JD ? hD || rD : JD ? 0 : rD) + 12);
        return GD[0] = 1, GD[4] = 4, GD[8] = 8, {
          b: jD + yD,
          y: 0,
          l: 0,
          d: eD,
          w: JD && 1 != JD ? JD : GD.subarray(12),
          e: rD,
          o: new UD(GD.buffer, 0, 3),
          u: hD,
          c: xD,
          m: Math.min(131072, rD)
        }
      }
      if (25481893 == (kD >> 4 | DD[3] << 20)) return 8 + (((sD = DD)[xD = 4] | sD[xD + 1] << 8 | sD[xD + 2] << 16 | sD[xD + 3] << 24) >>> 0);
      var sD, xD;
      pD(0)
    },
    tD = DD => {
      let JD = 0;
      for (; 1 << JD <= DD; ++JD);
      return JD - 1
    },
    eD = (DD, UD, xD) => {
      let dD = 4 + (UD << 3);
      const uD = 5 + (15 & DD[UD]);
      uD > xD && pD(3);
      const zD = 1 << uD;
      let jD = zD,
        eD = -1,
        yD = -1,
        hD = -1,
        rD = zD;
      const GD = new JD(512 + (zD << 2)),
        BD = new sD(GD, 0, 256),
        LD = new kD(GD, 0, 256),
        SD = new kD(GD, 512, zD),
        fD = 512 + (zD << 1),
        nD = new FD(GD, fD, zD),
        qD = new FD(GD, fD + zD);
      for (; eD < 255 && jD > 0;) {
        const JD = tD(jD + 1),
          FD = dD >> 3,
          kD = (1 << JD + 1) - 1;
        let sD = (DD[FD] | DD[FD + 1] << 8 | DD[FD + 2] << 16) >> (7 & dD) & kD;
        const UD = (1 << JD) - 1,
          xD = kD - jD - 1,
          uD = sD & UD;
        if (uD < xD ? (dD += JD, sD = uD) : (dD += JD + 1, sD > UD && (sD -= xD)), BD[++eD] = --sD, -1 == sD ? (jD += sD, nD[--rD] = eD) : jD -= sD, !sD)
          do {
            const JD = dD >> 3;
            yD = (DD[JD] | DD[JD + 1] << 8) >> (7 & dD) & 3, dD += 2, eD += yD
          } while (3 == yD)
      }(eD > 255 || jD) && pD(0);
      let ID = 0;
      const cD = (zD >> 1) + (zD >> 3) + 3,
        CD = zD - 1;
      for (let JD = 0; JD <= eD; ++JD) {
        const DD = BD[JD];
        if (DD < 1) LD[JD] = -DD;
        else
          for (hD = 0; hD < DD; ++hD) {
            nD[ID] = JD;
            do {
              ID = ID + cD & CD
            } while (ID >= rD)
          }
      }
      for (ID && pD(0), hD = 0; hD < zD; ++hD) {
        const DD = LD[nD[hD]]++,
          JD = qD[hD] = uD - tD(DD);
        SD[hD] = (DD << JD) - zD
      }
      return [dD + 7 >> 3, {
        b: uD,
        s: nD,
        n: qD,
        t: SD
      }]
    },
    yD = eD(new FD([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    hD = eD(new FD([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    rD = eD(new FD([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    GD = (DD, JD) => {
      const FD = DD.length,
        kD = new UD(FD);
      for (let sD = 0; sD < FD; ++sD) kD[sD] = JD, JD += 1 << DD[sD];
      return kD
    },
    BD = new FD(new UD([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    LD = GD(BD, 0),
    SD = new FD(new UD([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    fD = GD(SD, 3),
    nD = (DD, JD, FD) => {
      const kD = DD.length,
        sD = JD.length,
        UD = DD[kD - 1],
        xD = (1 << FD.b) - 1,
        dD = -FD.b;
      UD || pD(0);
      let uD = 0,
        zD = FD.b,
        jD = (kD << 3) - 8 + tD(UD) - zD,
        eD = -1;
      for (; jD > dD && eD < sD;) {
        const kD = jD >> 3;
        uD = (uD << zD | (DD[kD] | DD[kD + 1] << 8 | DD[kD + 2] << 16) >> (7 & jD)) & xD, JD[++eD] = FD.s[uD], jD -= zD = FD.n[uD]
      }
      jD == dD && eD + 1 == sD || pD(0)
    },
    qD = (DD, JD, FD) => {
      let kD = 6;
      const sD = JD.length + 3 >> 2,
        UD = sD << 1,
        xD = sD + UD;
      nD(DD.subarray(kD, kD += DD[0] | DD[1] << 8), JD.subarray(0, sD), FD), nD(DD.subarray(kD, kD += DD[2] | DD[3] << 8), JD.subarray(sD, UD), FD), nD(DD.subarray(kD, kD += DD[4] | DD[5] << 8), JD.subarray(UD, xD), FD), nD(DD.subarray(kD), JD.subarray(xD), FD)
    },
    ID = (DD, JD, sD) => {
      let UD = JD.b;
      const uD = DD[UD],
        zD = uD >> 1 & 3;
      JD.l = 1 & uD;
      const jD = uD >> 3 | DD[UD + 1] << 5 | DD[UD + 2] << 13,
        GD = (UD += 3) + jD;
      if (1 == zD) {
        if (UD >= DD.length) return;
        return JD.b = UD + 1, sD ? (dD(sD, DD[UD], JD.y, JD.y += jD), sD) : dD(new FD(jD), DD[UD])
      }
      if (!(GD > DD.length)) {
        if (0 == zD) return JD.b = GD, sD ? (sD.set(DD.subarray(UD, GD), JD.y), JD.y += jD, sD) : xD(DD, UD, GD);
        if (2 == zD) {
          const uD = DD[UD],
            zD = 3 & uD,
            jD = uD >> 2 & 3;
          let ID = uD >> 4,
            cD = 0,
            CD = 0;
          zD < 2 ? 1 & jD ? ID |= DD[++UD] << 4 | (2 & jD && DD[++UD] << 12) : ID = uD >> 3 : (CD = jD, jD < 2 ? (ID |= (63 & DD[++UD]) << 4, cD = DD[UD] >> 6 | DD[++UD] << 2) : 2 == jD ? (ID |= DD[++UD] << 4 | (3 & DD[++UD]) << 12, cD = DD[UD] >> 2 | DD[++UD] << 6) : (ID |= DD[++UD] << 4 | (63 & DD[++UD]) << 12, cD = DD[UD] >> 6 | DD[++UD] << 2 | DD[++UD] << 10)), ++UD;
          let ZD = sD ? sD.subarray(JD.y, JD.y + JD.m) : new FD(JD.m),
            VD = ZD.length - ID;
          if (VD < 0 && pD(0), 0 == zD) ZD.set(DD.subarray(UD, UD += ID), VD);
          else if (1 == zD) dD(ZD, DD[UD++], VD);
          else {
            let sD = JD.h;
            if (2 == zD) {
              const xD = ((DD, JD) => {
                let sD = 0,
                  UD = -1;
                const xD = new FD(292),
                  uD = DD[JD],
                  zD = xD.subarray(0, 256),
                  jD = xD.subarray(256, 268),
                  yD = new kD(xD.buffer, 268);
                if (uD < 128) {
                  const [FD, kD] = eD(DD, JD + 1, 6), sD = FD << 3, xD = DD[JD += uD];
                  xD || pD(0);
                  let dD = 0,
                    jD = 0,
                    yD = kD.b,
                    hD = yD,
                    rD = (++JD << 3) - 8 + tD(xD);
                  for (; UD > 254 && pD(0), rD -= yD, !(rD < sD);) {
                    let JD = rD >> 3;
                    if (dD += (DD[JD] | DD[JD + 1] << 8) >> (7 & rD) & (1 << yD) - 1, zD[++UD] = kD.s[dD], rD -= hD, rD < sD) break;
                    JD = rD >> 3, jD += (DD[JD] | DD[JD + 1] << 8) >> (7 & rD) & (1 << hD) - 1, zD[++UD] = kD.s[jD], yD = kD.n[dD], dD = kD.t[dD], hD = kD.n[jD], jD = kD.t[jD]
                  }++UD > 255 && pD(0)
                } else {
                  for (UD = uD - 127; sD < UD; sD += 2) {
                    const FD = DD[++JD];
                    zD[sD] = FD >> 4, zD[sD + 1] = 15 & FD
                  }++JD
                }
                let hD = 0;
                for (sD = 0; sD < UD; ++sD) {
                  const DD = zD[sD];
                  DD > 11 && pD(0), hD += DD && 1 << DD - 1
                }
                const rD = tD(hD) + 1,
                  GD = 1 << rD,
                  BD = GD - hD;
                for (BD & BD - 1 && pD(0), zD[UD++] = tD(BD) + 1, sD = 0; sD < UD; ++sD) {
                  const DD = zD[sD];
                  ++jD[zD[sD] = DD && rD + 1 - DD]
                }
                const LD = new FD(GD << 1),
                  SD = LD.subarray(0, GD),
                  fD = LD.subarray(GD);
                for (yD[rD] = 0, sD = rD; sD > 0; --sD) {
                  const DD = yD[sD];
                  dD(fD, sD, DD, yD[sD - 1] = DD + jD[sD] * (1 << rD - sD))
                }
                for (yD[0] != GD && pD(0), sD = 0; sD < UD; ++sD) {
                  const DD = zD[sD];
                  if (DD) {
                    const JD = yD[DD];
                    dD(SD, sD, JD, yD[DD] = JD + (1 << rD - DD))
                  }
                }
                return [JD, {
                  n: fD,
                  b: rD,
                  s: SD
                }]
              })(DD, UD);
              cD += UD - (UD = xD[0]), JD.h = sD = xD[1]
            } else sD || pD(0);
            (CD ? qD : nD)(DD.subarray(UD, UD += cD), ZD.subarray(VD), sD)
          }
          let bD = DD[UD++];
          if (bD) {
            255 == bD ? bD = 32512 + (DD[UD++] | DD[UD++] << 8) : bD > 127 && (bD = bD - 128 << 8 | DD[UD++]);
            const dD = DD[UD++];
            3 & dD && pD(0);
            const uD = [hD, rD, yD];
            for (let sD = 2; sD > -1; --sD) {
              const xD = dD >> 2 + (sD << 1) & 3;
              if (1 == xD) {
                const JD = new FD([0, 0, DD[UD++]]);
                uD[sD] = {
                  s: JD.subarray(2, 3),
                  n: JD.subarray(0, 1),
                  t: new kD(JD.buffer, 0, 1),
                  b: 0
                }
              } else 2 == xD ? [UD, uD[sD]] = eD(DD, UD, 9 - (1 & sD)) : 3 == xD && (JD.t || pD(0), uD[sD] = JD.t[sD])
            }
            const [zD, jD, nD] = JD.t = uD, qD = DD[GD - 1];
            qD || pD(0);
            let ID = (GD << 3) - 8 + tD(qD) - nD.b,
              cD = ID >> 3,
              CD = 0,
              TD = (DD[cD] | DD[cD + 1] << 8) >> (7 & ID) & (1 << nD.b) - 1;
            cD = (ID -= jD.b) >> 3;
            let iD = (DD[cD] | DD[cD + 1] << 8) >> (7 & ID) & (1 << jD.b) - 1;
            cD = (ID -= zD.b) >> 3;
            let mD = (DD[cD] | DD[cD + 1] << 8) >> (7 & ID) & (1 << zD.b) - 1;
            for (++bD; --bD;) {
              const FD = nD.s[TD],
                kD = nD.n[TD],
                sD = zD.s[mD],
                UD = zD.n[mD],
                xD = jD.s[iD],
                dD = jD.n[iD];
              cD = (ID -= xD) >> 3;
              const uD = 1 << xD;
              let tD = uD + ((DD[cD] | DD[cD + 1] << 8 | DD[cD + 2] << 16 | DD[cD + 3] << 24) >>> (7 & ID) & uD - 1);
              cD = (ID -= SD[sD]) >> 3;
              let eD = fD[sD] + ((DD[cD] | DD[cD + 1] << 8 | DD[cD + 2] << 16) >> (7 & ID) & (1 << SD[sD]) - 1);
              cD = (ID -= BD[FD]) >> 3;
              const yD = LD[FD] + ((DD[cD] | DD[cD + 1] << 8 | DD[cD + 2] << 16) >> (7 & ID) & (1 << BD[FD]) - 1);
              if ((ID < 0 || VD + yD > ZD.length || CD + yD + eD > ZD.length) && pD(0), cD = (ID -= kD) >> 3, TD = nD.t[TD] + ((DD[cD] | DD[cD + 1] << 8) >> (7 & ID) & (1 << kD) - 1), cD = (ID -= UD) >> 3, mD = zD.t[mD] + ((DD[cD] | DD[cD + 1] << 8) >> (7 & ID) & (1 << UD) - 1), cD = (ID -= dD) >> 3, iD = jD.t[iD] + ((DD[cD] | DD[cD + 1] << 8) >> (7 & ID) & (1 << dD) - 1), tD > 3) JD.o[2] = JD.o[1], JD.o[1] = JD.o[0], JD.o[0] = tD -= 3;
              else {
                const DD = tD - (0 != yD);
                DD ? (tD = 3 == DD ? JD.o[0] - 1 : JD.o[DD], DD > 1 && (JD.o[2] = JD.o[1]), JD.o[1] = JD.o[0], JD.o[0] = tD) : tD = JD.o[0]
              }
              for (let DD = 0; DD < yD; ++DD) ZD[CD + DD] = ZD[VD + DD];
              CD += yD, VD += yD;
              let hD = CD - tD;
              if (hD < 0) {
                let DD = -hD;
                const FD = JD.e + hD;
                FD < 0 && pD(4), DD > eD && (DD = eD);
                for (let kD = 0; kD < DD; ++kD) ZD[CD + kD] = JD.w[FD + kD];
                CD += DD, eD -= DD, hD = 0
              }
              for (let DD = 0; DD < eD; ++DD) ZD[CD + DD] = ZD[hD + DD];
              CD += eD
            }
            if (CD != VD)
              for (; VD < ZD.length;) ZD[CD++] = ZD[VD++];
            else CD = ZD.length;
            sD ? JD.y += CD : ZD = xD(ZD, 0, CD)
          } else if (sD) {
            if (JD.y += ID, VD)
              for (let DD = 0; DD < ID; ++DD) ZD[DD] = ZD[VD + DD]
          } else VD && (ZD = xD(ZD, VD));
          return JD.b = GD, ZD
        }
        pD(2)
      }
    };
  class cD {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(DD) {
      this.size = DD
    }
    push(DD) {
      if (this.done) return;
      if (this.parts.push(DD), this.held += DD.length, this.held < this.needed) return;
      const JD = ((DD, JD) => {
        if (1 == DD.length) return DD[0];
        const kD = new FD(JD);
        for (let FD = 0, sD = 0; FD < DD.length; ++FD) {
          const JD = DD[FD];
          kD.set(JD, sD), sD += JD.length
        }
        return kD
      })(this.parts, this.held);
      let kD = this.st;
      if (!kD) {
        const DD = jD(JD, new FD(0));
        "number" != typeof DD && DD.u === this.size || pD(0, `not a zstd frame of ${this.size} bytes`), kD = this.st = jD(JD, 1), kD.e = 0, this.output = kD.w
      }
      for (;;) {
        const DD = JD.length - kD.b;
        if (DD < 3) {
          this.needed = 3;
          break
        }
        const FD = JD[kD.b],
          sD = FD >> 1 & 3;
        3 == sD && pD(2);
        const UD = FD >> 3 | JD[kD.b + 1] << 5 | JD[kD.b + 2] << 13;
        UD > kD.m && pD(0), 0 == sD && kD.y + UD > kD.u && pD(0);
        const xD = 1 == sD ? 4 : 3 + UD;
        if (DD < xD) {
          this.needed = xD;
          break
        }
        if (ID(JD, kD, kD.w) || pD(5), kD.e = kD.y, (kD.y > kD.u || kD.l && kD.y != kD.u) && pD(0), kD.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = kD.y;
      const sD = JD.subarray(kD.b);
      this.parts = sD.length ? [sD] : [], this.held = sD.length, kD.b = 0
    }
  }
  class CD {
    post;
    href = "";
    Lj = null;
    given = 0;
    stopped = !1;
    constructor(DD) {
      this.post = DD
    }
    take(JD) {
      if (!this.stopped) try {
        this.answer(JD)
      } catch (FD) {
        this.stop(FD instanceof RangeError ? `out of memory decoding ${this.href}: ${DD(FD)}` : `${this.href} did not decode: ${DD(FD)}`)
      }
    }
    answer(DD) {
      if (null === this.Lj) {
        const [JD, FD] = DD;
        return this.href = JD, void(this.Lj = new cD(FD))
      }
      if (null === DD) return void this.stop(`${this.href} ended before its module did`);
      const JD = this.Lj;
      JD.push(DD);
      const {
        output: FD,
        decoded: kD
      } = JD;
      if (null !== FD && kD > this.given) {
        const DD = FD.slice(this.given, kD).buffer;
        this.given = kD, this.post(DD, [DD])
      }
      JD.done && this.stop(!0)
    }
    stop(DD) {
      this.stopped = !0, this.post(DD)
    }
  }
  const ZD = globalThis.WorkerGlobalScope;
  if (void 0 !== ZD && globalThis instanceof ZD) {
    const DD = globalThis,
      JD = new CD((function(JD) {
        let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        DD.postMessage(JD, FD)
      }));
    DD.addEventListener("message", (DD => {
      let {
        data: FD
      } = DD;
      JD.take(FD)
    }))
  }
})();