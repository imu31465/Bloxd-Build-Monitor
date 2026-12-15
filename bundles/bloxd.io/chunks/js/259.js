export const id = 259;
export const ids = [258, 259];
export const modules = {
  37834: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => BO
    });
    var kO = EO(5019),
      LO = EO(1358),
      zO = EO(5056),
      nO = EO(1768),
      dO = EO(1265);

    function BO(OO) {
      let {
        text: yO,
        shareLabel: EO
      } = OO;
      const {
        t: BO
      } = (0, LO.B)(), [HO, QO] = (0, zO.h)(), hO = void 0 !== EO && (0, zO.e)();
      return (0, dO.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, dO.jsx)("div", {
          className: "CopyTextRowText",
          children: yO
        }), (0, dO.jsx)(nO.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            hO ? (0, zO.g)(yO, {
              useShareSheet: !0,
              onOutcome: OO => {
                "copied" === OO && QO()
              }
            }) : ((0, kO.g)(yO).catch((OO => {
              console.error("Failed to copy text:", OO)
            })), QO())
          },
          disabled: HO,
          children: HO ? BO("general:copied") : hO ? EO : BO("general:copy")
        })]
      })
    }
  },
  38421: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      DevPhoneTestOverlay: () => bO
    });
    var kO = EO(58),
      LO = EO(37578),
      zO = EO(776),
      nO = EO(371),
      dO = EO(37834),
      BO = EO(5658),
      HO = EO(1468),
      QO = EO(5676),
      hO = EO(5681),
      VO = EO(1265);
    const tO = "DevPhoneTest";

    function gO() {
      const [OO, yO] = (0, kO.useState)((() => {
        if ((0, hO.l)(window.location.hostname, (0, QO.l)())) return window.location.href;
        const OO = (0, QO.s)();
        return null !== OO ? (0, hO.s)(window.location.href, OO) : void 0
      }));
      return (0, kO.useEffect)((() => {
        if (void 0 !== OO) return;
        let EO = !0;
        return async function() {
          if ((0, zO.p)(nO.e.localDomain)) return nO.e.localDomain;
          try {
            const OO = await fetch(zO.e, {
                cache: "no-store"
              }),
              {
                addresses: yO
              } = await OO.json();
            return Array.isArray(yO) && "string" === typeof yO[0] ? yO[0] : null
          } catch (OO) {
            return console.warn("The dev server gave no LAN address for the phone link", OO), null
          }
        }().then((OO => {
          EO && yO((0, hO.m)(window.location.href, OO, (0, QO.l)()))
        })), () => {
          EO = !1
        }
      }), [OO]), OO
    }

    function wO(OO) {
      let {
        text: yO
      } = OO;
      const {
        data: EO,
        size: zO
      } = (0, kO.useMemo)((() => (0, LO.encode)(yO, {
        ecc: "M",
        border: 4
      })), [yO]), nO = EO.flatMap(((OO, yO) => OO.map(((OO, EO) => OO ? `M${EO} ${yO}h1v1h-1z` : "")))).join("");
      return (0, VO.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${zO} ${zO}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": yO,
        children: [(0, VO.jsx)("rect", {
          width: zO,
          height: zO,
          fill: "white"
        }), (0, VO.jsx)("path", {
          d: nO,
          fill: "black"
        })]
      })
    }

    function bO(OO) {
      let {
        onDismiss: yO
      } = OO;
      const EO = gO(),
        LO = (0, kO.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, BO.g)("skipped"), (0, kO.useEffect)((() => ((0, HO.C)(tO, {
        overridesPause: !0
      }), () => {
        (0, HO.y)(tO)
      })), []);
      return (0, VO.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, VO.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, VO.jsx)("span", {
            onClick: () => {
              const OO = performance.now();
              LO.current = {
                run: (0, hO.i)(LO.current.run, LO.current.at, OO),
                at: OO
              }, LO.current.run >= hO.c && ((0, QO.e)(), yO())
            },
            children: "p"
          }), "hone"]
        }), null === EO && (0, VO.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== EO && void 0 !== EO && (0, VO.jsxs)(VO.Fragment, {
          children: [(0, VO.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, VO.jsx)(wO, {
            text: EO
          }), (0, VO.jsx)(dO.d, {
            text: EO,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  37578: (OO, yO, EO) => {
    EO.d(yO, {
      encode: () => lO
    });
    var kO = (OO => (OO[OO.Border = -1] = "Border", OO[OO.Data = 0] = "Data", OO[OO.Function = 1] = "Function", OO[OO.Position = 2] = "Position", OO[OO.Timing = 3] = "Timing", OO[OO.Alignment = 4] = "Alignment", OO))(kO || {});
    const LO = [1, 0],
      zO = [2, 3],
      nO = [3, 2],
      dO = {
        L: [0, 1],
        M: LO,
        Q: zO,
        H: nO
      },
      BO = /^\d*$/,
      HO = /^[A-Z0-9 $%*+./:-]*$/,
      QO = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      hO = 1,
      VO = 40,
      tO = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      gO = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class wO {
      constructor(OO, yO, EO, kO) {
        if (this.version = OO, this.ecc = yO, OO < hO || OO > VO) throw new RangeError("Version value out of range");
        if (kO < -1 || kO > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * OO + 17;
        const LO = Array.from({
          length: this.size
        }).fill(!1);
        for (let nO = 0; nO < this.size; nO++) this.modules.push(LO.slice()), this.types.push(LO.map((() => 0)));
        this.drawFunctionPatterns();
        const zO = this.addEccAndInterleave(EO);
        if (this.drawCodewords(zO), -1 === kO) {
          let OO = 1e9;
          for (let yO = 0; yO < 8; yO++) {
            this.applyMask(yO), this.drawFormatBits(yO);
            const EO = this.getPenaltyScore();
            EO < OO && (kO = yO, OO = EO), this.applyMask(yO)
          }
        }
        this.mask = kO, this.applyMask(kO), this.drawFormatBits(kO)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(OO, yO) {
        return OO >= 0 && OO < this.size && yO >= 0 && yO < this.size && this.modules[yO][OO]
      }
      drawFunctionPatterns() {
        for (let EO = 0; EO < this.size; EO++) this.setFunctionModule(6, EO, EO % 2 === 0, kO.Timing), this.setFunctionModule(EO, 6, EO % 2 === 0, kO.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const OO = this.getAlignmentPatternPositions(),
          yO = OO.length;
        for (let EO = 0; EO < yO; EO++)
          for (let kO = 0; kO < yO; kO++) 0 === EO && 0 === kO || 0 === EO && kO === yO - 1 || EO === yO - 1 && 0 === kO || this.drawAlignmentPattern(OO[EO], OO[kO]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(OO) {
        const yO = this.ecc[1] << 3 | OO;
        let EO = yO;
        for (let LO = 0; LO < 10; LO++) EO = EO << 1 ^ 1335 * (EO >>> 9);
        const kO = 21522 ^ (yO << 10 | EO);
        for (let LO = 0; LO <= 5; LO++) this.setFunctionModule(8, LO, DO(kO, LO));
        this.setFunctionModule(8, 7, DO(kO, 6)), this.setFunctionModule(8, 8, DO(kO, 7)), this.setFunctionModule(7, 8, DO(kO, 8));
        for (let LO = 9; LO < 15; LO++) this.setFunctionModule(14 - LO, 8, DO(kO, LO));
        for (let LO = 0; LO < 8; LO++) this.setFunctionModule(this.size - 1 - LO, 8, DO(kO, LO));
        for (let LO = 8; LO < 15; LO++) this.setFunctionModule(8, this.size - 15 + LO, DO(kO, LO));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let OO = this.version;
        for (let EO = 0; EO < 12; EO++) OO = OO << 1 ^ 7973 * (OO >>> 11);
        const yO = this.version << 12 | OO;
        for (let EO = 0; EO < 18; EO++) {
          const OO = DO(yO, EO),
            kO = this.size - 11 + EO % 3,
            LO = Math.floor(EO / 3);
          this.setFunctionModule(kO, LO, OO), this.setFunctionModule(LO, kO, OO)
        }
      }
      drawFinderPattern(OO, yO) {
        for (let EO = -4; EO <= 4; EO++)
          for (let LO = -4; LO <= 4; LO++) {
            const zO = Math.max(Math.abs(LO), Math.abs(EO)),
              nO = OO + LO,
              dO = yO + EO;
            nO >= 0 && nO < this.size && dO >= 0 && dO < this.size && this.setFunctionModule(nO, dO, 2 !== zO && 4 !== zO, kO.Position)
          }
      }
      drawAlignmentPattern(OO, yO) {
        for (let EO = -2; EO <= 2; EO++)
          for (let LO = -2; LO <= 2; LO++) this.setFunctionModule(OO + LO, yO + EO, 1 !== Math.max(Math.abs(LO), Math.abs(EO)), kO.Alignment)
      }
      setFunctionModule(OO, yO, EO) {
        let LO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kO.Function;
        this.modules[yO][OO] = EO, this.types[yO][OO] = LO
      }
      addEccAndInterleave(OO) {
        const yO = this.version,
          EO = this.ecc;
        if (OO.length !== sO(yO, EO)) throw new RangeError("Invalid argument");
        const kO = gO[EO[0]][yO],
          LO = tO[EO[0]][yO],
          zO = Math.floor(jO(yO) / 8),
          nO = kO - zO % kO,
          dO = Math.floor(zO / kO),
          BO = [],
          HO = function(OO) {
            if (OO < 1 || OO > 255) throw new RangeError("Degree out of range");
            const yO = [];
            for (let kO = 0; kO < OO - 1; kO++) yO.push(0);
            yO.push(1);
            let EO = 1;
            for (let kO = 0; kO < OO; kO++) {
              for (let OO = 0; OO < yO.length; OO++) yO[OO] = iO(yO[OO], EO), OO + 1 < yO.length && (yO[OO] ^= yO[OO + 1]);
              EO = iO(EO, 2)
            }
            return yO
          }(LO);
        for (let hO = 0, VO = 0; hO < kO; hO++) {
          const yO = OO.slice(VO, VO + dO - LO + (hO < nO ? 0 : 1));
          VO += yO.length;
          const EO = oO(yO, HO);
          hO < nO && yO.push(0), BO.push(yO.concat(EO))
        }
        const QO = [];
        for (let hO = 0; hO < BO[0].length; hO++) BO.forEach(((OO, yO) => {
          (hO !== dO - LO || yO >= nO) && QO.push(OO[hO])
        }));
        return QO
      }
      drawCodewords(OO) {
        if (OO.length !== Math.floor(jO(this.version) / 8)) throw new RangeError("Invalid argument");
        let yO = 0;
        for (let EO = this.size - 1; EO >= 1; EO -= 2) {
          6 === EO && (EO = 5);
          for (let kO = 0; kO < this.size; kO++)
            for (let LO = 0; LO < 2; LO++) {
              const zO = EO - LO,
                nO = 0 === (EO + 1 & 2) ? this.size - 1 - kO : kO;
              !this.types[nO][zO] && yO < 8 * OO.length && (this.modules[nO][zO] = DO(OO[yO >>> 3], 7 - (7 & yO)), yO++)
            }
        }
      }
      applyMask(OO) {
        if (OO < 0 || OO > 7) throw new RangeError("Mask value out of range");
        for (let yO = 0; yO < this.size; yO++)
          for (let EO = 0; EO < this.size; EO++) {
            let kO;
            switch (OO) {
              case 0:
                kO = (EO + yO) % 2 === 0;
                break;
              case 1:
                kO = yO % 2 === 0;
                break;
              case 2:
                kO = EO % 3 === 0;
                break;
              case 3:
                kO = (EO + yO) % 3 === 0;
                break;
              case 4:
                kO = (Math.floor(EO / 3) + Math.floor(yO / 2)) % 2 === 0;
                break;
              case 5:
                kO = EO * yO % 2 + EO * yO % 3 === 0;
                break;
              case 6:
                kO = (EO * yO % 2 + EO * yO % 3) % 2 === 0;
                break;
              case 7:
                kO = ((EO + yO) % 2 + EO * yO % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[yO][EO] && kO && (this.modules[yO][EO] = !this.modules[yO][EO])
          }
      }
      getPenaltyScore() {
        let OO = 0;
        for (let kO = 0; kO < this.size; kO++) {
          let yO = !1,
            EO = 0;
          const LO = [0, 0, 0, 0, 0, 0, 0];
          for (let zO = 0; zO < this.size; zO++) this.modules[kO][zO] === yO ? (EO++, 5 === EO ? OO += 3 : EO > 5 && OO++) : (this.finderPenaltyAddHistory(EO, LO), yO || (OO += 40 * this.finderPenaltyCountPatterns(LO)), yO = this.modules[kO][zO], EO = 1);
          OO += 40 * this.finderPenaltyTerminateAndCount(yO, EO, LO)
        }
        for (let kO = 0; kO < this.size; kO++) {
          let yO = !1,
            EO = 0;
          const LO = [0, 0, 0, 0, 0, 0, 0];
          for (let zO = 0; zO < this.size; zO++) this.modules[zO][kO] === yO ? (EO++, 5 === EO ? OO += 3 : EO > 5 && OO++) : (this.finderPenaltyAddHistory(EO, LO), yO || (OO += 40 * this.finderPenaltyCountPatterns(LO)), yO = this.modules[zO][kO], EO = 1);
          OO += 40 * this.finderPenaltyTerminateAndCount(yO, EO, LO)
        }
        for (let kO = 0; kO < this.size - 1; kO++)
          for (let yO = 0; yO < this.size - 1; yO++) {
            const EO = this.modules[kO][yO];
            EO === this.modules[kO][yO + 1] && EO === this.modules[kO + 1][yO] && EO === this.modules[kO + 1][yO + 1] && (OO += 3)
          }
        let yO = 0;
        for (const kO of this.modules) yO = kO.reduce(((OO, yO) => OO + (yO ? 1 : 0)), yO);
        const EO = this.size * this.size;
        return OO += 10 * (Math.ceil(Math.abs(20 * yO - 10 * EO) / EO) - 1), OO
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const OO = Math.floor(this.version / 7) + 2,
            yO = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * OO - 2)),
            EO = [6];
          for (let kO = this.size - 7; EO.length < OO; kO -= yO) EO.splice(1, 0, kO);
          return EO
        }
      }
      finderPenaltyCountPatterns(OO) {
        const yO = OO[1],
          EO = yO > 0 && OO[2] === yO && OO[3] === 3 * yO && OO[4] === yO && OO[5] === yO;
        return (EO && OO[0] >= 4 * yO && OO[6] >= yO ? 1 : 0) + (EO && OO[6] >= 4 * yO && OO[0] >= yO ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(OO, yO, EO) {
        return OO && (this.finderPenaltyAddHistory(yO, EO), yO = 0), yO += this.size, this.finderPenaltyAddHistory(yO, EO), this.finderPenaltyCountPatterns(EO)
      }
      finderPenaltyAddHistory(OO, yO) {
        0 === yO[0] && (OO += this.size), yO.pop(), yO.unshift(OO)
      }
    }

    function bO(OO, yO, EO) {
      if (yO < 0 || yO > 31 || OO >>> yO !== 0) throw new RangeError("Value out of range");
      for (let kO = yO - 1; kO >= 0; kO--) EO.push(OO >>> kO & 1)
    }

    function DO(OO, yO) {
      return 0 !== (OO >>> yO & 1)
    }
    class UO {
      constructor(OO, yO, EO) {
        if (this.mode = OO, this.numChars = yO, this.bitData = EO, yO < 0) throw new RangeError("Invalid argument");
        this.bitData = EO.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const RO = [1, 10, 12, 14],
      KO = [2, 9, 11, 13],
      cO = [4, 8, 16, 16];

    function FO(OO, yO) {
      return OO[Math.floor((yO + 7) / 17) + 1]
    }

    function fO(OO) {
      const yO = [];
      for (const EO of OO) bO(EO, 8, yO);
      return new UO(cO, OO.length, yO)
    }

    function GO(OO) {
      if (!vO(OO)) throw new RangeError("String contains non-numeric characters");
      const yO = [];
      for (let EO = 0; EO < OO.length;) {
        const kO = Math.min(OO.length - EO, 3);
        bO(Number.parseInt(OO.substring(EO, EO + kO), 10), 3 * kO + 1, yO), EO += kO
      }
      return new UO(RO, OO.length, yO)
    }

    function ZO(OO) {
      if (!JO(OO)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const yO = [];
      let EO;
      for (EO = 0; EO + 2 <= OO.length; EO += 2) {
        let kO = 45 * QO.indexOf(OO.charAt(EO));
        kO += QO.indexOf(OO.charAt(EO + 1)), bO(kO, 11, yO)
      }
      return EO < OO.length && bO(QO.indexOf(OO.charAt(EO)), 6, yO), new UO(KO, OO.length, yO)
    }

    function vO(OO) {
      return BO.test(OO)
    }

    function JO(OO) {
      return HO.test(OO)
    }

    function pO(OO, yO) {
      let EO = 0;
      for (const kO of OO) {
        const OO = FO(kO.mode, yO);
        if (kO.numChars >= 1 << OO) return Number.POSITIVE_INFINITY;
        EO += 4 + OO + kO.bitData.length
      }
      return EO
    }

    function mO(OO) {
      OO = encodeURI(OO);
      const yO = [];
      for (let EO = 0; EO < OO.length; EO++) "%" !== OO.charAt(EO) ? yO.push(OO.charCodeAt(EO)) : (yO.push(Number.parseInt(OO.substring(EO + 1, EO + 3), 16)), EO += 2);
      return yO
    }

    function jO(OO) {
      if (OO < hO || OO > VO) throw new RangeError("Version number out of range");
      let yO = (16 * OO + 128) * OO + 64;
      if (OO >= 2) {
        const EO = Math.floor(OO / 7) + 2;
        yO -= (25 * EO - 10) * EO - 55, OO >= 7 && (yO -= 36)
      }
      return yO
    }

    function sO(OO, yO) {
      return Math.floor(jO(OO) / 8) - tO[yO[0]][OO] * gO[yO[0]][OO]
    }

    function oO(OO, yO) {
      const EO = yO.map((OO => 0));
      for (const kO of OO) {
        const OO = kO ^ EO.shift();
        EO.push(0), yO.forEach(((yO, kO) => EO[kO] ^= iO(yO, OO)))
      }
      return EO
    }

    function iO(OO, yO) {
      if (OO >>> 8 !== 0 || yO >>> 8 !== 0) throw new RangeError("Byte out of range");
      let EO = 0;
      for (let kO = 7; kO >= 0; kO--) EO = EO << 1 ^ 285 * (EO >>> 7), EO ^= (yO >>> kO & 1) * OO;
      return EO
    }

    function lO(OO, yO) {
      const {
        ecc: EO = "L",
        boostEcc: BO = !1,
        minVersion: HO = 1,
        maxVersion: QO = 40,
        maskPattern: tO = -1,
        border: gO = 1
      } = yO || {}, DO = "string" === typeof OO ? "" === (UO = OO) ? [] : vO(UO) ? [GO(UO)] : JO(UO) ? [ZO(UO)] : [fO(mO(UO))] : Array.isArray(OO) ? [fO(OO)] : void 0;
      var UO;
      if (!DO) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof OO);
      const RO = function(OO, yO) {
          let EO, kO, dO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            BO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            HO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            QO = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(hO <= dO && dO <= BO && BO <= VO) || HO < -1 || HO > 7) throw new RangeError("Invalid value");
          for (EO = dO;; EO++) {
            const LO = 8 * sO(EO, yO),
              zO = pO(OO, EO);
            if (zO <= LO) {
              kO = zO;
              break
            }
            if (EO >= BO) throw new RangeError("Data too long")
          }
          for (const hO of [LO, zO, nO]) QO && kO <= 8 * sO(EO, hO) && (yO = hO);
          const tO = [];
          for (const LO of OO) {
            bO(LO.mode[0], 4, tO), bO(LO.numChars, FO(LO.mode, EO), tO);
            for (const OO of LO.getData()) tO.push(OO)
          }
          const gO = 8 * sO(EO, yO);
          bO(0, Math.min(4, gO - tO.length), tO), bO(0, (8 - tO.length % 8) % 8, tO);
          for (let LO = 236; tO.length < gO; LO ^= 253) bO(LO, 8, tO);
          const DO = Array.from({
            length: Math.ceil(tO.length / 8)
          }, (() => 0));
          return tO.forEach(((OO, yO) => DO[yO >>> 3] |= OO << 7 - (7 & yO))), new wO(EO, yO, DO, HO)
        }(DO, dO[EO], HO, QO, tO, BO),
        KO = function(OO) {
          let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!yO) return OO;
          const {
            size: EO
          } = OO, LO = EO + 2 * yO;
          OO.size = LO, OO.data.forEach((OO => {
            for (let EO = 0; EO < yO; EO++) OO.unshift(!1), OO.push(!1)
          }));
          for (let kO = 0; kO < yO; kO++) OO.data.unshift(Array.from({
            length: LO
          }, (OO => !1))), OO.data.push(Array.from({
            length: LO
          }, (OO => !1)));
          const zO = kO.Border;
          OO.types.forEach((OO => {
            for (let EO = 0; EO < yO; EO++) OO.unshift(zO), OO.push(zO)
          }));
          for (let kO = 0; kO < yO; kO++) OO.types.unshift(Array.from({
            length: LO
          }, (OO => zO))), OO.types.push(Array.from({
            length: LO
          }, (OO => zO)));
          return OO
        }({
          version: RO.version,
          maskPattern: RO.mask,
          size: RO.size,
          data: RO.modules,
          types: RO.types
        }, gO);
      return yO?.invert && (KO.data = KO.data.map((OO => OO.map((OO => !OO))))), yO?.onEncoded?.(KO), KO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);