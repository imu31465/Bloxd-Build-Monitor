export const id = 282;
export const ids = [281, 282];
export const modules = {
  38828: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => kO
    });
    var TO = MO(5307),
      SO = MO(1489),
      HO = MO(5342),
      IO = MO(1940),
      uO = MO(1386);

    function kO(OO) {
      let {
        text: DO,
        shareLabel: MO
      } = OO;
      const {
        t: kO
      } = (0, SO.E)(), [aO, QO] = (0, HO.k)(), LO = void 0 !== MO && (0, HO.e)();
      return (0, uO.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, uO.jsx)("div", {
          className: "CopyTextRowText",
          children: DO
        }), (0, uO.jsx)(IO.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            LO ? (0, HO.i)(DO, {
              useShareSheet: !0,
              onOutcome: OO => {
                "copied" === OO && QO()
              }
            }) : ((0, TO.l)(DO).catch((OO => {
              console.error("Failed to copy text:", OO)
            })), QO())
          },
          disabled: aO,
          children: aO ? kO("general:copied") : LO ? MO : kO("general:copy")
        })]
      })
    }
  },
  39209: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      DevPhoneTestOverlay: () => xO
    });
    var TO = MO(63),
      SO = MO(38591),
      HO = MO(815),
      IO = MO(348),
      uO = MO(38828),
      kO = MO(6029),
      aO = MO(1609),
      QO = MO(6053),
      LO = MO(6055),
      gO = MO(1386);
    const zO = "DevPhoneTest";

    function EO() {
      const [OO, DO] = (0, TO.useState)((() => {
        if ((0, LO.l)(window.location.hostname, (0, QO.r)())) return window.location.href;
        const OO = (0, QO.v)();
        return null !== OO ? (0, LO.t)(window.location.href, OO) : void 0
      }));
      return (0, TO.useEffect)((() => {
        if (void 0 !== OO) return;
        let MO = !0;
        return async function() {
          if ((0, HO.n)(IO.e.localDomain)) return IO.e.localDomain;
          try {
            const OO = await fetch(HO.d, {
                cache: "no-store"
              }),
              {
                addresses: DO
              } = await OO.json();
            return Array.isArray(DO) && "string" === typeof DO[0] ? DO[0] : null
          } catch (OO) {
            return console.warn("The dev server gave no LAN address for the phone link", OO), null
          }
        }().then((OO => {
          MO && DO((0, LO.n)(window.location.href, OO, (0, QO.r)()))
        })), () => {
          MO = !1
        }
      }), [OO]), OO
    }

    function PO(OO) {
      let {
        text: DO
      } = OO;
      const {
        data: MO,
        size: HO
      } = (0, TO.useMemo)((() => (0, SO.encode)(DO, {
        ecc: "M",
        border: 4
      })), [DO]), IO = MO.flatMap(((OO, DO) => OO.map(((OO, MO) => OO ? `M${MO} ${DO}h1v1h-1z` : "")))).join("");
      return (0, gO.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${HO} ${HO}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": DO,
        children: [(0, gO.jsx)("rect", {
          width: HO,
          height: HO,
          fill: "white"
        }), (0, gO.jsx)("path", {
          d: IO,
          fill: "black"
        })]
      })
    }

    function xO(OO) {
      let {
        onDismiss: DO
      } = OO;
      const MO = EO(),
        SO = (0, TO.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, kO.c)("skipped"), (0, TO.useEffect)((() => ((0, aO.s)(zO, {
        overridesPause: !0
      }), () => {
        (0, aO.p)(zO)
      })), []);
      return (0, gO.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, gO.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, gO.jsx)("span", {
            onClick: () => {
              const OO = performance.now();
              SO.current = {
                run: (0, LO.h)(SO.current.run, SO.current.at, OO),
                at: OO
              }, SO.current.run >= LO.b && ((0, QO.d)(), DO())
            },
            children: "p"
          }), "hone"]
        }), null === MO && (0, gO.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== MO && void 0 !== MO && (0, gO.jsxs)(gO.Fragment, {
          children: [(0, gO.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, gO.jsx)(PO, {
            text: MO
          }), (0, gO.jsx)(uO.b, {
            text: MO,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  38591: (OO, DO, MO) => {
    MO.d(DO, {
      encode: () => NO
    });
    var TO = (OO => (OO[OO.Border = -1] = "Border", OO[OO.Data = 0] = "Data", OO[OO.Function = 1] = "Function", OO[OO.Position = 2] = "Position", OO[OO.Timing = 3] = "Timing", OO[OO.Alignment = 4] = "Alignment", OO))(TO || {});
    const SO = [1, 0],
      HO = [2, 3],
      IO = [3, 2],
      uO = {
        L: [0, 1],
        M: SO,
        Q: HO,
        H: IO
      },
      kO = /^\d*$/,
      aO = /^[A-Z0-9 $%*+./:-]*$/,
      QO = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      LO = 1,
      gO = 40,
      zO = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      EO = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class PO {
      constructor(OO, DO, MO, TO) {
        if (this.version = OO, this.ecc = DO, OO < LO || OO > gO) throw new RangeError("Version value out of range");
        if (TO < -1 || TO > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * OO + 17;
        const SO = Array.from({
          length: this.size
        }).fill(!1);
        for (let IO = 0; IO < this.size; IO++) this.modules.push(SO.slice()), this.types.push(SO.map((() => 0)));
        this.drawFunctionPatterns();
        const HO = this.addEccAndInterleave(MO);
        if (this.drawCodewords(HO), -1 === TO) {
          let OO = 1e9;
          for (let DO = 0; DO < 8; DO++) {
            this.applyMask(DO), this.drawFormatBits(DO);
            const MO = this.getPenaltyScore();
            MO < OO && (TO = DO, OO = MO), this.applyMask(DO)
          }
        }
        this.mask = TO, this.applyMask(TO), this.drawFormatBits(TO)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(OO, DO) {
        return OO >= 0 && OO < this.size && DO >= 0 && DO < this.size && this.modules[DO][OO]
      }
      drawFunctionPatterns() {
        for (let MO = 0; MO < this.size; MO++) this.setFunctionModule(6, MO, MO % 2 === 0, TO.Timing), this.setFunctionModule(MO, 6, MO % 2 === 0, TO.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const OO = this.getAlignmentPatternPositions(),
          DO = OO.length;
        for (let MO = 0; MO < DO; MO++)
          for (let TO = 0; TO < DO; TO++) 0 === MO && 0 === TO || 0 === MO && TO === DO - 1 || MO === DO - 1 && 0 === TO || this.drawAlignmentPattern(OO[MO], OO[TO]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(OO) {
        const DO = this.ecc[1] << 3 | OO;
        let MO = DO;
        for (let SO = 0; SO < 10; SO++) MO = MO << 1 ^ 1335 * (MO >>> 9);
        const TO = 21522 ^ (DO << 10 | MO);
        for (let SO = 0; SO <= 5; SO++) this.setFunctionModule(8, SO, XO(TO, SO));
        this.setFunctionModule(8, 7, XO(TO, 6)), this.setFunctionModule(8, 8, XO(TO, 7)), this.setFunctionModule(7, 8, XO(TO, 8));
        for (let SO = 9; SO < 15; SO++) this.setFunctionModule(14 - SO, 8, XO(TO, SO));
        for (let SO = 0; SO < 8; SO++) this.setFunctionModule(this.size - 1 - SO, 8, XO(TO, SO));
        for (let SO = 8; SO < 15; SO++) this.setFunctionModule(8, this.size - 15 + SO, XO(TO, SO));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let OO = this.version;
        for (let MO = 0; MO < 12; MO++) OO = OO << 1 ^ 7973 * (OO >>> 11);
        const DO = this.version << 12 | OO;
        for (let MO = 0; MO < 18; MO++) {
          const OO = XO(DO, MO),
            TO = this.size - 11 + MO % 3,
            SO = Math.floor(MO / 3);
          this.setFunctionModule(TO, SO, OO), this.setFunctionModule(SO, TO, OO)
        }
      }
      drawFinderPattern(OO, DO) {
        for (let MO = -4; MO <= 4; MO++)
          for (let SO = -4; SO <= 4; SO++) {
            const HO = Math.max(Math.abs(SO), Math.abs(MO)),
              IO = OO + SO,
              uO = DO + MO;
            IO >= 0 && IO < this.size && uO >= 0 && uO < this.size && this.setFunctionModule(IO, uO, 2 !== HO && 4 !== HO, TO.Position)
          }
      }
      drawAlignmentPattern(OO, DO) {
        for (let MO = -2; MO <= 2; MO++)
          for (let SO = -2; SO <= 2; SO++) this.setFunctionModule(OO + SO, DO + MO, 1 !== Math.max(Math.abs(SO), Math.abs(MO)), TO.Alignment)
      }
      setFunctionModule(OO, DO, MO) {
        let SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : TO.Function;
        this.modules[DO][OO] = MO, this.types[DO][OO] = SO
      }
      addEccAndInterleave(OO) {
        const DO = this.version,
          MO = this.ecc;
        if (OO.length !== YO(DO, MO)) throw new RangeError("Invalid argument");
        const TO = EO[MO[0]][DO],
          SO = zO[MO[0]][DO],
          HO = Math.floor(iO(DO) / 8),
          IO = TO - HO % TO,
          uO = Math.floor(HO / TO),
          kO = [],
          aO = function(OO) {
            if (OO < 1 || OO > 255) throw new RangeError("Degree out of range");
            const DO = [];
            for (let TO = 0; TO < OO - 1; TO++) DO.push(0);
            DO.push(1);
            let MO = 1;
            for (let TO = 0; TO < OO; TO++) {
              for (let OO = 0; OO < DO.length; OO++) DO[OO] = fO(DO[OO], MO), OO + 1 < DO.length && (DO[OO] ^= DO[OO + 1]);
              MO = fO(MO, 2)
            }
            return DO
          }(SO);
        for (let LO = 0, gO = 0; LO < TO; LO++) {
          const DO = OO.slice(gO, gO + uO - SO + (LO < IO ? 0 : 1));
          gO += DO.length;
          const MO = WO(DO, aO);
          LO < IO && DO.push(0), kO.push(DO.concat(MO))
        }
        const QO = [];
        for (let LO = 0; LO < kO[0].length; LO++) kO.forEach(((OO, DO) => {
          (LO !== uO - SO || DO >= IO) && QO.push(OO[LO])
        }));
        return QO
      }
      drawCodewords(OO) {
        if (OO.length !== Math.floor(iO(this.version) / 8)) throw new RangeError("Invalid argument");
        let DO = 0;
        for (let MO = this.size - 1; MO >= 1; MO -= 2) {
          6 === MO && (MO = 5);
          for (let TO = 0; TO < this.size; TO++)
            for (let SO = 0; SO < 2; SO++) {
              const HO = MO - SO,
                IO = 0 === (MO + 1 & 2) ? this.size - 1 - TO : TO;
              !this.types[IO][HO] && DO < 8 * OO.length && (this.modules[IO][HO] = XO(OO[DO >>> 3], 7 - (7 & DO)), DO++)
            }
        }
      }
      applyMask(OO) {
        if (OO < 0 || OO > 7) throw new RangeError("Mask value out of range");
        for (let DO = 0; DO < this.size; DO++)
          for (let MO = 0; MO < this.size; MO++) {
            let TO;
            switch (OO) {
              case 0:
                TO = (MO + DO) % 2 === 0;
                break;
              case 1:
                TO = DO % 2 === 0;
                break;
              case 2:
                TO = MO % 3 === 0;
                break;
              case 3:
                TO = (MO + DO) % 3 === 0;
                break;
              case 4:
                TO = (Math.floor(MO / 3) + Math.floor(DO / 2)) % 2 === 0;
                break;
              case 5:
                TO = MO * DO % 2 + MO * DO % 3 === 0;
                break;
              case 6:
                TO = (MO * DO % 2 + MO * DO % 3) % 2 === 0;
                break;
              case 7:
                TO = ((MO + DO) % 2 + MO * DO % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[DO][MO] && TO && (this.modules[DO][MO] = !this.modules[DO][MO])
          }
      }
      getPenaltyScore() {
        let OO = 0;
        for (let TO = 0; TO < this.size; TO++) {
          let DO = !1,
            MO = 0;
          const SO = [0, 0, 0, 0, 0, 0, 0];
          for (let HO = 0; HO < this.size; HO++) this.modules[TO][HO] === DO ? (MO++, 5 === MO ? OO += 3 : MO > 5 && OO++) : (this.finderPenaltyAddHistory(MO, SO), DO || (OO += 40 * this.finderPenaltyCountPatterns(SO)), DO = this.modules[TO][HO], MO = 1);
          OO += 40 * this.finderPenaltyTerminateAndCount(DO, MO, SO)
        }
        for (let TO = 0; TO < this.size; TO++) {
          let DO = !1,
            MO = 0;
          const SO = [0, 0, 0, 0, 0, 0, 0];
          for (let HO = 0; HO < this.size; HO++) this.modules[HO][TO] === DO ? (MO++, 5 === MO ? OO += 3 : MO > 5 && OO++) : (this.finderPenaltyAddHistory(MO, SO), DO || (OO += 40 * this.finderPenaltyCountPatterns(SO)), DO = this.modules[HO][TO], MO = 1);
          OO += 40 * this.finderPenaltyTerminateAndCount(DO, MO, SO)
        }
        for (let TO = 0; TO < this.size - 1; TO++)
          for (let DO = 0; DO < this.size - 1; DO++) {
            const MO = this.modules[TO][DO];
            MO === this.modules[TO][DO + 1] && MO === this.modules[TO + 1][DO] && MO === this.modules[TO + 1][DO + 1] && (OO += 3)
          }
        let DO = 0;
        for (const TO of this.modules) DO = TO.reduce(((OO, DO) => OO + (DO ? 1 : 0)), DO);
        const MO = this.size * this.size;
        return OO += 10 * (Math.ceil(Math.abs(20 * DO - 10 * MO) / MO) - 1), OO
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const OO = Math.floor(this.version / 7) + 2,
            DO = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * OO - 2)),
            MO = [6];
          for (let TO = this.size - 7; MO.length < OO; TO -= DO) MO.splice(1, 0, TO);
          return MO
        }
      }
      finderPenaltyCountPatterns(OO) {
        const DO = OO[1],
          MO = DO > 0 && OO[2] === DO && OO[3] === 3 * DO && OO[4] === DO && OO[5] === DO;
        return (MO && OO[0] >= 4 * DO && OO[6] >= DO ? 1 : 0) + (MO && OO[6] >= 4 * DO && OO[0] >= DO ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(OO, DO, MO) {
        return OO && (this.finderPenaltyAddHistory(DO, MO), DO = 0), DO += this.size, this.finderPenaltyAddHistory(DO, MO), this.finderPenaltyCountPatterns(MO)
      }
      finderPenaltyAddHistory(OO, DO) {
        0 === DO[0] && (OO += this.size), DO.pop(), DO.unshift(OO)
      }
    }

    function xO(OO, DO, MO) {
      if (DO < 0 || DO > 31 || OO >>> DO !== 0) throw new RangeError("Value out of range");
      for (let TO = DO - 1; TO >= 0; TO--) MO.push(OO >>> TO & 1)
    }

    function XO(OO, DO) {
      return 0 !== (OO >>> DO & 1)
    }
    class pO {
      constructor(OO, DO, MO) {
        if (this.mode = OO, this.numChars = DO, this.bitData = MO, DO < 0) throw new RangeError("Invalid argument");
        this.bitData = MO.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const wO = [1, 10, 12, 14],
      CO = [2, 9, 11, 13],
      ZO = [4, 8, 16, 16];

    function KO(OO, DO) {
      return OO[Math.floor((DO + 7) / 17) + 1]
    }

    function UO(OO) {
      const DO = [];
      for (const MO of OO) xO(MO, 8, DO);
      return new pO(ZO, OO.length, DO)
    }

    function sO(OO) {
      if (!RO(OO)) throw new RangeError("String contains non-numeric characters");
      const DO = [];
      for (let MO = 0; MO < OO.length;) {
        const TO = Math.min(OO.length - MO, 3);
        xO(Number.parseInt(OO.substring(MO, MO + TO), 10), 3 * TO + 1, DO), MO += TO
      }
      return new pO(wO, OO.length, DO)
    }

    function AO(OO) {
      if (!jO(OO)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const DO = [];
      let MO;
      for (MO = 0; MO + 2 <= OO.length; MO += 2) {
        let TO = 45 * QO.indexOf(OO.charAt(MO));
        TO += QO.indexOf(OO.charAt(MO + 1)), xO(TO, 11, DO)
      }
      return MO < OO.length && xO(QO.indexOf(OO.charAt(MO)), 6, DO), new pO(CO, OO.length, DO)
    }

    function RO(OO) {
      return kO.test(OO)
    }

    function jO(OO) {
      return aO.test(OO)
    }

    function eO(OO, DO) {
      let MO = 0;
      for (const TO of OO) {
        const OO = KO(TO.mode, DO);
        if (TO.numChars >= 1 << OO) return Number.POSITIVE_INFINITY;
        MO += 4 + OO + TO.bitData.length
      }
      return MO
    }

    function yO(OO) {
      OO = encodeURI(OO);
      const DO = [];
      for (let MO = 0; MO < OO.length; MO++) "%" !== OO.charAt(MO) ? DO.push(OO.charCodeAt(MO)) : (DO.push(Number.parseInt(OO.substring(MO + 1, MO + 3), 16)), MO += 2);
      return DO
    }

    function iO(OO) {
      if (OO < LO || OO > gO) throw new RangeError("Version number out of range");
      let DO = (16 * OO + 128) * OO + 64;
      if (OO >= 2) {
        const MO = Math.floor(OO / 7) + 2;
        DO -= (25 * MO - 10) * MO - 55, OO >= 7 && (DO -= 36)
      }
      return DO
    }

    function YO(OO, DO) {
      return Math.floor(iO(OO) / 8) - zO[DO[0]][OO] * EO[DO[0]][OO]
    }

    function WO(OO, DO) {
      const MO = DO.map((OO => 0));
      for (const TO of OO) {
        const OO = TO ^ MO.shift();
        MO.push(0), DO.forEach(((DO, TO) => MO[TO] ^= fO(DO, OO)))
      }
      return MO
    }

    function fO(OO, DO) {
      if (OO >>> 8 !== 0 || DO >>> 8 !== 0) throw new RangeError("Byte out of range");
      let MO = 0;
      for (let TO = 7; TO >= 0; TO--) MO = MO << 1 ^ 285 * (MO >>> 7), MO ^= (DO >>> TO & 1) * OO;
      return MO
    }

    function NO(OO, DO) {
      const {
        ecc: MO = "L",
        boostEcc: kO = !1,
        minVersion: aO = 1,
        maxVersion: QO = 40,
        maskPattern: zO = -1,
        border: EO = 1
      } = DO || {}, XO = "string" === typeof OO ? "" === (pO = OO) ? [] : RO(pO) ? [sO(pO)] : jO(pO) ? [AO(pO)] : [UO(yO(pO))] : Array.isArray(OO) ? [UO(OO)] : void 0;
      var pO;
      if (!XO) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof OO);
      const wO = function(OO, DO) {
          let MO, TO, uO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            aO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            QO = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(LO <= uO && uO <= kO && kO <= gO) || aO < -1 || aO > 7) throw new RangeError("Invalid value");
          for (MO = uO;; MO++) {
            const SO = 8 * YO(MO, DO),
              HO = eO(OO, MO);
            if (HO <= SO) {
              TO = HO;
              break
            }
            if (MO >= kO) throw new RangeError("Data too long")
          }
          for (const LO of [SO, HO, IO]) QO && TO <= 8 * YO(MO, LO) && (DO = LO);
          const zO = [];
          for (const SO of OO) {
            xO(SO.mode[0], 4, zO), xO(SO.numChars, KO(SO.mode, MO), zO);
            for (const OO of SO.getData()) zO.push(OO)
          }
          const EO = 8 * YO(MO, DO);
          xO(0, Math.min(4, EO - zO.length), zO), xO(0, (8 - zO.length % 8) % 8, zO);
          for (let SO = 236; zO.length < EO; SO ^= 253) xO(SO, 8, zO);
          const XO = Array.from({
            length: Math.ceil(zO.length / 8)
          }, (() => 0));
          return zO.forEach(((OO, DO) => XO[DO >>> 3] |= OO << 7 - (7 & DO))), new PO(MO, DO, XO, aO)
        }(XO, uO[MO], aO, QO, zO, kO),
        CO = function(OO) {
          let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!DO) return OO;
          const {
            size: MO
          } = OO, SO = MO + 2 * DO;
          OO.size = SO, OO.data.forEach((OO => {
            for (let MO = 0; MO < DO; MO++) OO.unshift(!1), OO.push(!1)
          }));
          for (let TO = 0; TO < DO; TO++) OO.data.unshift(Array.from({
            length: SO
          }, (OO => !1))), OO.data.push(Array.from({
            length: SO
          }, (OO => !1)));
          const HO = TO.Border;
          OO.types.forEach((OO => {
            for (let MO = 0; MO < DO; MO++) OO.unshift(HO), OO.push(HO)
          }));
          for (let TO = 0; TO < DO; TO++) OO.types.unshift(Array.from({
            length: SO
          }, (OO => HO))), OO.types.push(Array.from({
            length: SO
          }, (OO => HO)));
          return OO
        }({
          version: wO.version,
          maskPattern: wO.mask,
          size: wO.size,
          data: wO.modules,
          types: wO.types
        }, EO);
      return DO?.invert && (CO.data = CO.data.map((OO => OO.map((OO => !OO))))), DO?.onEncoded?.(CO), CO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);