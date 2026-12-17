(() => {
  (() => {
    if ("undefined" !== typeof __webpack_require__) {
      var OO = __webpack_require__.u,
        DO = __webpack_require__.e,
        MO = {},
        TO = {};
      __webpack_require__.u = function(DO) {
        return OO(DO) + (MO.hasOwnProperty(DO) ? "?" + MO[DO] : "")
      }, __webpack_require__.e = function(SO) {
        return DO(SO).catch((function(DO) {
          var HO = TO.hasOwnProperty(SO) ? TO[SO] : 4;
          if (HO < 1) {
            var IO = OO(SO);
            if (DO.message = "Loading chunk " + SO + " failed after 4 retries.\n(" + IO + ")", DO.request = IO, MO[SO] = "cache-bust=" + Date.now(), setTimeout((function() {
                delete TO[SO]
              }), 0), "CSS_CHUNK_LOAD_FAILED" === DO.code) {
              var uO = __webpack_require__.miniCssF(SO);
              DO.message = DO.message.replace("Loading chunk", "Loading CSS chunk").replace(IO, uO), DO.request = uO, "function" === typeof reportError ? reportError(DO) : console.error(DO);
              var kO = [];
              return __webpack_require__.f.j(SO, kO), Promise.all(kO)
            }
            throw DO
          }
          return new Promise((function(OO) {
            var DO = 4 - HO + 1;
            setTimeout((function() {
              var DO = "cache-bust=" + Date.now();
              MO[SO] = DO, TO[SO] = HO - 1, OO(__webpack_require__.e(SO))
            }), function(OO) {
              return 500 * Math.pow(2, OO)
            }(DO))
          }))
        }))
      }
    }
  })();

  function OO(OO) {
    return OO instanceof Error ? OO.message : String(OO)
  }
  const DO = ArrayBuffer,
    MO = Uint8Array,
    TO = Uint16Array,
    SO = Int16Array,
    HO = Int32Array,
    IO = (OO, DO, TO) => {
      if (MO.prototype.slice) return MO.prototype.slice.call(OO, DO, TO);
      (null == DO || DO < 0) && (DO = 0), (null == TO || TO > OO.length) && (TO = OO.length);
      const SO = new MO(TO - DO);
      return SO.set(OO.subarray(DO, TO)), SO
    },
    uO = (OO, DO, TO, SO) => {
      if (MO.prototype.fill) return MO.prototype.fill.call(OO, DO, TO, SO);
      for ((null == TO || TO < 0) && (TO = 0), (null == SO || SO > OO.length) && (SO = OO.length); TO < SO; ++TO) OO[TO] = DO;
      return OO
    },
    kO = ["invalid zstd data", "window size too large (>2046MB)", "invalid block type", "FSE accuracy too high", "match distance too far back", "unexpected EOF"],
    aO = (OO, DO, MO) => {
      const TO = new Error(DO || kO[OO]);
      if (TO.code = OO, Error.captureStackTrace && Error.captureStackTrace(TO, aO), !MO) throw TO;
      return TO
    },
    QO = (OO, DO, MO) => {
      let TO = 0,
        SO = 0;
      for (; TO < MO; ++TO) SO |= OO[DO++] << (TO << 3);
      return SO
    },
    LO = (OO, DO) => {
      const TO = OO[0] | OO[1] << 8 | OO[2] << 16;
      if (3126568 == TO && 253 == OO[3]) {
        const TO = OO[4],
          SO = TO >> 5 & 1,
          IO = TO >> 2 & 1,
          uO = 3 & TO,
          kO = TO >> 6;
        8 & TO && aO(0);
        let LO = 6 - SO;
        const gO = 3 == uO ? 4 : uO,
          zO = QO(OO, LO, gO);
        LO += gO;
        const EO = kO ? 1 << kO : SO,
          PO = QO(OO, LO, EO) + (1 == kO && 256);
        let xO = PO;
        if (!SO) {
          const DO = 1 << 10 + (OO[5] >> 3);
          xO = DO + (DO >> 3) * (7 & OO[5])
        }
        xO > 2145386496 && aO(1);
        const XO = new MO((1 == DO ? PO || xO : DO ? 0 : xO) + 12);
        return XO[0] = 1, XO[4] = 4, XO[8] = 8, {
          b: LO + EO,
          y: 0,
          l: 0,
          d: zO,
          w: DO && 1 != DO ? DO : XO.subarray(12),
          e: xO,
          o: new HO(XO.buffer, 0, 3),
          u: PO,
          c: IO,
          m: Math.min(131072, xO)
        }
      }
      if (25481893 == (TO >> 4 | OO[3] << 20)) return 8 + (((SO = OO)[IO = 4] | SO[IO + 1] << 8 | SO[IO + 2] << 16 | SO[IO + 3] << 24) >>> 0);
      var SO, IO;
      aO(0)
    },
    gO = OO => {
      let DO = 0;
      for (; 1 << DO <= OO; ++DO);
      return DO - 1
    },
    zO = (OO, HO, IO) => {
      let uO = 4 + (HO << 3);
      const kO = 5 + (15 & OO[HO]);
      kO > IO && aO(3);
      const QO = 1 << kO;
      let LO = QO,
        zO = -1,
        EO = -1,
        PO = -1,
        xO = QO;
      const XO = new DO(512 + (QO << 2)),
        pO = new SO(XO, 0, 256),
        wO = new TO(XO, 0, 256),
        CO = new TO(XO, 512, QO),
        ZO = 512 + (QO << 1),
        KO = new MO(XO, ZO, QO),
        UO = new MO(XO, ZO + QO);
      for (; zO < 255 && LO > 0;) {
        const DO = gO(LO + 1),
          MO = uO >> 3,
          TO = (1 << DO + 1) - 1;
        let SO = (OO[MO] | OO[MO + 1] << 8 | OO[MO + 2] << 16) >> (7 & uO) & TO;
        const HO = (1 << DO) - 1,
          IO = TO - LO - 1,
          kO = SO & HO;
        if (kO < IO ? (uO += DO, SO = kO) : (uO += DO + 1, SO > HO && (SO -= IO)), pO[++zO] = --SO, -1 == SO ? (LO += SO, KO[--xO] = zO) : LO -= SO, !SO)
          do {
            const DO = uO >> 3;
            EO = (OO[DO] | OO[DO + 1] << 8) >> (7 & uO) & 3, uO += 2, zO += EO
          } while (3 == EO)
      }(zO > 255 || LO) && aO(0);
      let sO = 0;
      const AO = (QO >> 1) + (QO >> 3) + 3,
        RO = QO - 1;
      for (let DO = 0; DO <= zO; ++DO) {
        const OO = pO[DO];
        if (OO < 1) wO[DO] = -OO;
        else
          for (PO = 0; PO < OO; ++PO) {
            KO[sO] = DO;
            do {
              sO = sO + AO & RO
            } while (sO >= xO)
          }
      }
      for (sO && aO(0), PO = 0; PO < QO; ++PO) {
        const OO = wO[KO[PO]]++,
          DO = UO[PO] = kO - gO(OO);
        CO[PO] = (OO << DO) - QO
      }
      return [uO + 7 >> 3, {
        b: kO,
        s: KO,
        n: UO,
        t: CO
      }]
    },
    EO = zO(new MO([81, 16, 99, 140, 49, 198, 24, 99, 12, 33, 196, 24, 99, 102, 102, 134, 70, 146, 4]), 0, 6)[1],
    PO = zO(new MO([33, 20, 196, 24, 99, 140, 33, 132, 16, 66, 8, 33, 132, 16, 66, 8, 33, 68, 68, 68, 68, 68, 68, 68, 68, 36, 9]), 0, 6)[1],
    xO = zO(new MO([32, 132, 16, 66, 102, 70, 68, 68, 68, 68, 36, 73, 2]), 0, 5)[1],
    XO = (OO, DO) => {
      const MO = OO.length,
        TO = new HO(MO);
      for (let SO = 0; SO < MO; ++SO) TO[SO] = DO, DO += 1 << OO[SO];
      return TO
    },
    pO = new MO(new HO([0, 0, 0, 0, 16843009, 50528770, 134678020, 202050057, 269422093]).buffer, 0, 36),
    wO = XO(pO, 0),
    CO = new MO(new HO([0, 0, 0, 0, 0, 0, 0, 0, 16843009, 50528770, 117769220, 185207048, 252579084, 16]).buffer, 0, 53),
    ZO = XO(CO, 3),
    KO = (OO, DO, MO) => {
      const TO = OO.length,
        SO = DO.length,
        HO = OO[TO - 1],
        IO = (1 << MO.b) - 1,
        uO = -MO.b;
      HO || aO(0);
      let kO = 0,
        QO = MO.b,
        LO = (TO << 3) - 8 + gO(HO) - QO,
        zO = -1;
      for (; LO > uO && zO < SO;) {
        const TO = LO >> 3;
        kO = (kO << QO | (OO[TO] | OO[TO + 1] << 8 | OO[TO + 2] << 16) >> (7 & LO)) & IO, DO[++zO] = MO.s[kO], LO -= QO = MO.n[kO]
      }
      LO == uO && zO + 1 == SO || aO(0)
    },
    UO = (OO, DO, MO) => {
      let TO = 6;
      const SO = DO.length + 3 >> 2,
        HO = SO << 1,
        IO = SO + HO;
      KO(OO.subarray(TO, TO += OO[0] | OO[1] << 8), DO.subarray(0, SO), MO), KO(OO.subarray(TO, TO += OO[2] | OO[3] << 8), DO.subarray(SO, HO), MO), KO(OO.subarray(TO, TO += OO[4] | OO[5] << 8), DO.subarray(HO, IO), MO), KO(OO.subarray(TO), DO.subarray(IO), MO)
    },
    sO = (OO, DO, SO) => {
      let HO = DO.b;
      const kO = OO[HO],
        QO = kO >> 1 & 3;
      DO.l = 1 & kO;
      const LO = kO >> 3 | OO[HO + 1] << 5 | OO[HO + 2] << 13,
        XO = (HO += 3) + LO;
      if (1 == QO) {
        if (HO >= OO.length) return;
        return DO.b = HO + 1, SO ? (uO(SO, OO[HO], DO.y, DO.y += LO), SO) : uO(new MO(LO), OO[HO])
      }
      if (!(XO > OO.length)) {
        if (0 == QO) return DO.b = XO, SO ? (SO.set(OO.subarray(HO, XO), DO.y), DO.y += LO, SO) : IO(OO, HO, XO);
        if (2 == QO) {
          const kO = OO[HO],
            QO = 3 & kO,
            LO = kO >> 2 & 3;
          let sO = kO >> 4,
            AO = 0,
            RO = 0;
          QO < 2 ? 1 & LO ? sO |= OO[++HO] << 4 | (2 & LO && OO[++HO] << 12) : sO = kO >> 3 : (RO = LO, LO < 2 ? (sO |= (63 & OO[++HO]) << 4, AO = OO[HO] >> 6 | OO[++HO] << 2) : 2 == LO ? (sO |= OO[++HO] << 4 | (3 & OO[++HO]) << 12, AO = OO[HO] >> 2 | OO[++HO] << 6) : (sO |= OO[++HO] << 4 | (63 & OO[++HO]) << 12, AO = OO[HO] >> 6 | OO[++HO] << 2 | OO[++HO] << 10)), ++HO;
          let jO = SO ? SO.subarray(DO.y, DO.y + DO.m) : new MO(DO.m),
            eO = jO.length - sO;
          if (eO < 0 && aO(0), 0 == QO) jO.set(OO.subarray(HO, HO += sO), eO);
          else if (1 == QO) uO(jO, OO[HO++], eO);
          else {
            let SO = DO.h;
            if (2 == QO) {
              const IO = ((OO, DO) => {
                let SO = 0,
                  HO = -1;
                const IO = new MO(292),
                  kO = OO[DO],
                  QO = IO.subarray(0, 256),
                  LO = IO.subarray(256, 268),
                  EO = new TO(IO.buffer, 268);
                if (kO < 128) {
                  const [MO, TO] = zO(OO, DO + 1, 6), SO = MO << 3, IO = OO[DO += kO];
                  IO || aO(0);
                  let uO = 0,
                    LO = 0,
                    EO = TO.b,
                    PO = EO,
                    xO = (++DO << 3) - 8 + gO(IO);
                  for (; HO > 254 && aO(0), xO -= EO, !(xO < SO);) {
                    let DO = xO >> 3;
                    if (uO += (OO[DO] | OO[DO + 1] << 8) >> (7 & xO) & (1 << EO) - 1, QO[++HO] = TO.s[uO], xO -= PO, xO < SO) break;
                    DO = xO >> 3, LO += (OO[DO] | OO[DO + 1] << 8) >> (7 & xO) & (1 << PO) - 1, QO[++HO] = TO.s[LO], EO = TO.n[uO], uO = TO.t[uO], PO = TO.n[LO], LO = TO.t[LO]
                  }++HO > 255 && aO(0)
                } else {
                  for (HO = kO - 127; SO < HO; SO += 2) {
                    const MO = OO[++DO];
                    QO[SO] = MO >> 4, QO[SO + 1] = 15 & MO
                  }++DO
                }
                let PO = 0;
                for (SO = 0; SO < HO; ++SO) {
                  const OO = QO[SO];
                  OO > 11 && aO(0), PO += OO && 1 << OO - 1
                }
                const xO = gO(PO) + 1,
                  XO = 1 << xO,
                  pO = XO - PO;
                for (pO & pO - 1 && aO(0), QO[HO++] = gO(pO) + 1, SO = 0; SO < HO; ++SO) {
                  const OO = QO[SO];
                  ++LO[QO[SO] = OO && xO + 1 - OO]
                }
                const wO = new MO(XO << 1),
                  CO = wO.subarray(0, XO),
                  ZO = wO.subarray(XO);
                for (EO[xO] = 0, SO = xO; SO > 0; --SO) {
                  const OO = EO[SO];
                  uO(ZO, SO, OO, EO[SO - 1] = OO + LO[SO] * (1 << xO - SO))
                }
                for (EO[0] != XO && aO(0), SO = 0; SO < HO; ++SO) {
                  const OO = QO[SO];
                  if (OO) {
                    const DO = EO[OO];
                    uO(CO, SO, DO, EO[OO] = DO + (1 << xO - OO))
                  }
                }
                return [DO, {
                  n: ZO,
                  b: xO,
                  s: CO
                }]
              })(OO, HO);
              AO += HO - (HO = IO[0]), DO.h = SO = IO[1]
            } else SO || aO(0);
            (RO ? UO : KO)(OO.subarray(HO, HO += AO), jO.subarray(eO), SO)
          }
          let yO = OO[HO++];
          if (yO) {
            255 == yO ? yO = 32512 + (OO[HO++] | OO[HO++] << 8) : yO > 127 && (yO = yO - 128 << 8 | OO[HO++]);
            const uO = OO[HO++];
            3 & uO && aO(0);
            const kO = [PO, xO, EO];
            for (let SO = 2; SO > -1; --SO) {
              const IO = uO >> 2 + (SO << 1) & 3;
              if (1 == IO) {
                const DO = new MO([0, 0, OO[HO++]]);
                kO[SO] = {
                  s: DO.subarray(2, 3),
                  n: DO.subarray(0, 1),
                  t: new TO(DO.buffer, 0, 1),
                  b: 0
                }
              } else 2 == IO ? [HO, kO[SO]] = zO(OO, HO, 9 - (1 & SO)) : 3 == IO && (DO.t || aO(0), kO[SO] = DO.t[SO])
            }
            const [QO, LO, KO] = DO.t = kO, UO = OO[XO - 1];
            UO || aO(0);
            let sO = (XO << 3) - 8 + gO(UO) - KO.b,
              AO = sO >> 3,
              RO = 0,
              iO = (OO[AO] | OO[AO + 1] << 8) >> (7 & sO) & (1 << KO.b) - 1;
            AO = (sO -= LO.b) >> 3;
            let YO = (OO[AO] | OO[AO + 1] << 8) >> (7 & sO) & (1 << LO.b) - 1;
            AO = (sO -= QO.b) >> 3;
            let WO = (OO[AO] | OO[AO + 1] << 8) >> (7 & sO) & (1 << QO.b) - 1;
            for (++yO; --yO;) {
              const MO = KO.s[iO],
                TO = KO.n[iO],
                SO = QO.s[WO],
                HO = QO.n[WO],
                IO = LO.s[YO],
                uO = LO.n[YO];
              AO = (sO -= IO) >> 3;
              const kO = 1 << IO;
              let gO = kO + ((OO[AO] | OO[AO + 1] << 8 | OO[AO + 2] << 16 | OO[AO + 3] << 24) >>> (7 & sO) & kO - 1);
              AO = (sO -= CO[SO]) >> 3;
              let zO = ZO[SO] + ((OO[AO] | OO[AO + 1] << 8 | OO[AO + 2] << 16) >> (7 & sO) & (1 << CO[SO]) - 1);
              AO = (sO -= pO[MO]) >> 3;
              const EO = wO[MO] + ((OO[AO] | OO[AO + 1] << 8 | OO[AO + 2] << 16) >> (7 & sO) & (1 << pO[MO]) - 1);
              if ((sO < 0 || eO + EO > jO.length || RO + EO + zO > jO.length) && aO(0), AO = (sO -= TO) >> 3, iO = KO.t[iO] + ((OO[AO] | OO[AO + 1] << 8) >> (7 & sO) & (1 << TO) - 1), AO = (sO -= HO) >> 3, WO = QO.t[WO] + ((OO[AO] | OO[AO + 1] << 8) >> (7 & sO) & (1 << HO) - 1), AO = (sO -= uO) >> 3, YO = LO.t[YO] + ((OO[AO] | OO[AO + 1] << 8) >> (7 & sO) & (1 << uO) - 1), gO > 3) DO.o[2] = DO.o[1], DO.o[1] = DO.o[0], DO.o[0] = gO -= 3;
              else {
                const OO = gO - (0 != EO);
                OO ? (gO = 3 == OO ? DO.o[0] - 1 : DO.o[OO], OO > 1 && (DO.o[2] = DO.o[1]), DO.o[1] = DO.o[0], DO.o[0] = gO) : gO = DO.o[0]
              }
              for (let OO = 0; OO < EO; ++OO) jO[RO + OO] = jO[eO + OO];
              RO += EO, eO += EO;
              let PO = RO - gO;
              if (PO < 0) {
                let OO = -PO;
                const MO = DO.e + PO;
                MO < 0 && aO(4), OO > zO && (OO = zO);
                for (let TO = 0; TO < OO; ++TO) jO[RO + TO] = DO.w[MO + TO];
                RO += OO, zO -= OO, PO = 0
              }
              for (let OO = 0; OO < zO; ++OO) jO[RO + OO] = jO[PO + OO];
              RO += zO
            }
            if (RO != eO)
              for (; eO < jO.length;) jO[RO++] = jO[eO++];
            else RO = jO.length;
            SO ? DO.y += RO : jO = IO(jO, 0, RO)
          } else if (SO) {
            if (DO.y += sO, eO)
              for (let OO = 0; OO < sO; ++OO) jO[OO] = jO[eO + OO]
          } else eO && (jO = IO(jO, eO));
          return DO.b = XO, jO
        }
        aO(2)
      }
    };
  class AO {
    output = null;
    decoded = 0;
    done = !1;
    st = null;
    parts = [];
    held = 0;
    needed = 18;
    size;
    constructor(OO) {
      this.size = OO
    }
    push(OO) {
      if (this.done) return;
      if (this.parts.push(OO), this.held += OO.length, this.held < this.needed) return;
      const DO = ((OO, DO) => {
        if (1 == OO.length) return OO[0];
        const TO = new MO(DO);
        for (let MO = 0, SO = 0; MO < OO.length; ++MO) {
          const DO = OO[MO];
          TO.set(DO, SO), SO += DO.length
        }
        return TO
      })(this.parts, this.held);
      let TO = this.st;
      if (!TO) {
        const OO = LO(DO, new MO(0));
        "number" != typeof OO && OO.u === this.size || aO(0, `not a zstd frame of ${this.size} bytes`), TO = this.st = LO(DO, 1), TO.e = 0, this.output = TO.w
      }
      for (;;) {
        const OO = DO.length - TO.b;
        if (OO < 3) {
          this.needed = 3;
          break
        }
        const MO = DO[TO.b],
          SO = MO >> 1 & 3;
        3 == SO && aO(2);
        const HO = MO >> 3 | DO[TO.b + 1] << 5 | DO[TO.b + 2] << 13;
        HO > TO.m && aO(0), 0 == SO && TO.y + HO > TO.u && aO(0);
        const IO = 1 == SO ? 4 : 3 + HO;
        if (OO < IO) {
          this.needed = IO;
          break
        }
        if (sO(DO, TO, TO.w) || aO(5), TO.e = TO.y, (TO.y > TO.u || TO.l && TO.y != TO.u) && aO(0), TO.l) {
          this.done = !0;
          break
        }
      }
      this.decoded = TO.y;
      const SO = DO.subarray(TO.b);
      this.parts = SO.length ? [SO] : [], this.held = SO.length, TO.b = 0
    }
  }
  class RO {
    post;
    href = "";
    XL = null;
    given = 0;
    stopped = !1;
    constructor(OO) {
      this.post = OO
    }
    take(DO) {
      if (!this.stopped) try {
        this.answer(DO)
      } catch (MO) {
        this.stop(MO instanceof RangeError ? `out of memory decoding ${this.href}: ${OO(MO)}` : `${this.href} did not decode: ${OO(MO)}`)
      }
    }
    answer(OO) {
      if (null === this.XL) {
        const [DO, MO] = OO;
        return this.href = DO, void(this.XL = new AO(MO))
      }
      if (null === OO) return void this.stop(`${this.href} ended before its module did`);
      const DO = this.XL;
      DO.push(OO);
      const {
        output: MO,
        decoded: TO
      } = DO;
      if (null !== MO && TO > this.given) {
        const OO = MO.slice(this.given, TO).buffer;
        this.given = TO, this.post(OO, [OO])
      }
      DO.done && this.stop(!0)
    }
    stop(OO) {
      this.stopped = !0, this.post(OO)
    }
  }
  const jO = globalThis.WorkerGlobalScope;
  if (void 0 !== jO && globalThis instanceof jO) {
    const OO = globalThis,
      DO = new RO((function(DO) {
        let MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        OO.postMessage(DO, MO)
      }));
    OO.addEventListener("message", (OO => {
      let {
        data: MO
      } = OO;
      DO.take(MO)
    }))
  }
})();