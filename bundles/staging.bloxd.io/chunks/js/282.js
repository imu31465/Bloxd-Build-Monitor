export const id = 282;
export const ids = [281, 282];
export const modules = {
  39260: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU
    });
    var nU = eU(5479),
      FU = eU(1527),
      OU = eU(5520),
      pU = eU(1979),
      KU = eU(1435);

    function TU(UU) {
      let {
        text: jU,
        shareLabel: eU
      } = UU;
      const {
        t: TU
      } = (0, FU.P)(), [wU, qU] = (0, OU.h)(), uU = void 0 !== eU && (0, OU.c)();
      return (0, KU.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, KU.jsx)("div", {
          className: "CopyTextRowText",
          children: jU
        }), (0, KU.jsx)(pU.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            uU ? (0, OU.d)(jU, {
              useShareSheet: !0,
              onOutcome: UU => {
                "copied" === UU && qU()
              }
            }) : ((0, nU.i)(jU).catch((UU => {
              console.error("Failed to copy text:", UU)
            })), qU())
          },
          disabled: wU,
          children: wU ? TU("general:copied") : uU ? eU : TU("general:copy")
        })]
      })
    }
  },
  39649: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      DevPhoneTestOverlay: () => aU
    });
    var nU = eU(70),
      FU = eU(38996),
      OU = eU(891),
      pU = eU(417),
      KU = eU(39260),
      TU = eU(6209),
      wU = eU(1666),
      qU = eU(6231),
      uU = eU(6239),
      AU = eU(1435);
    const lU = "DevPhoneTest";

    function JU() {
      const [UU, jU] = (0, nU.useState)((() => {
        if ((0, uU.l)(window.location.hostname, (0, qU.p)())) return window.location.href;
        const UU = (0, qU.s)();
        return null !== UU ? (0, uU.u)(window.location.href, UU) : void 0
      }));
      return (0, nU.useEffect)((() => {
        if (void 0 !== UU) return;
        let eU = !0;
        return async function() {
          if ((0, OU.o)(pU.b.localDomain)) return pU.b.localDomain;
          try {
            const UU = await fetch(OU.e, {
                cache: "no-store"
              }),
              {
                addresses: jU
              } = await UU.json();
            return Array.isArray(jU) && "string" === typeof jU[0] ? jU[0] : null
          } catch (UU) {
            return console.warn("The dev server gave no LAN address for the phone link", UU), null
          }
        }().then((UU => {
          eU && jU((0, uU.n)(window.location.href, UU, (0, qU.p)()))
        })), () => {
          eU = !1
        }
      }), [UU]), UU
    }

    function WU(UU) {
      let {
        text: jU
      } = UU;
      const {
        data: eU,
        size: OU
      } = (0, nU.useMemo)((() => (0, FU.encode)(jU, {
        ecc: "M",
        border: 4
      })), [jU]), pU = eU.flatMap(((UU, jU) => UU.map(((UU, eU) => UU ? `M${eU} ${jU}h1v1h-1z` : "")))).join("");
      return (0, AU.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${OU} ${OU}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": jU,
        children: [(0, AU.jsx)("rect", {
          width: OU,
          height: OU,
          fill: "white"
        }), (0, AU.jsx)("path", {
          d: pU,
          fill: "black"
        })]
      })
    }

    function aU(UU) {
      let {
        onDismiss: jU
      } = UU;
      const eU = JU(),
        FU = (0, nU.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, TU.g)("skipped"), (0, nU.useEffect)((() => ((0, wU.B)(lU, {
        overridesPause: !0
      }), () => {
        (0, wU.z)(lU)
      })), []);
      return (0, AU.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, AU.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, AU.jsx)("span", {
            onClick: () => {
              const UU = performance.now();
              FU.current = {
                run: (0, uU.k)(FU.current.run, FU.current.at, UU),
                at: UU
              }, FU.current.run >= uU.d && ((0, qU.d)(), jU())
            },
            children: "p"
          }), "hone"]
        }), null === eU && (0, AU.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== eU && void 0 !== eU && (0, AU.jsxs)(AU.Fragment, {
          children: [(0, AU.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, AU.jsx)(WU, {
            text: eU
          }), (0, AU.jsx)(KU.b, {
            text: eU,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  38996: (UU, jU, eU) => {
    eU.d(jU, {
      encode: () => IU
    });
    var nU = (UU => (UU[UU.Border = -1] = "Border", UU[UU.Data = 0] = "Data", UU[UU.Function = 1] = "Function", UU[UU.Position = 2] = "Position", UU[UU.Timing = 3] = "Timing", UU[UU.Alignment = 4] = "Alignment", UU))(nU || {});
    const FU = [1, 0],
      OU = [2, 3],
      pU = [3, 2],
      KU = {
        L: [0, 1],
        M: FU,
        Q: OU,
        H: pU
      },
      TU = /^\d*$/,
      wU = /^[A-Z0-9 $%*+./:-]*$/,
      qU = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      uU = 1,
      AU = 40,
      lU = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      JU = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class WU {
      constructor(UU, jU, eU, nU) {
        if (this.version = UU, this.ecc = jU, UU < uU || UU > AU) throw new RangeError("Version value out of range");
        if (nU < -1 || nU > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * UU + 17;
        const FU = Array.from({
          length: this.size
        }).fill(!1);
        for (let pU = 0; pU < this.size; pU++) this.modules.push(FU.slice()), this.types.push(FU.map((() => 0)));
        this.drawFunctionPatterns();
        const OU = this.addEccAndInterleave(eU);
        if (this.drawCodewords(OU), -1 === nU) {
          let UU = 1e9;
          for (let jU = 0; jU < 8; jU++) {
            this.applyMask(jU), this.drawFormatBits(jU);
            const eU = this.getPenaltyScore();
            eU < UU && (nU = jU, UU = eU), this.applyMask(jU)
          }
        }
        this.mask = nU, this.applyMask(nU), this.drawFormatBits(nU)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(UU, jU) {
        return UU >= 0 && UU < this.size && jU >= 0 && jU < this.size && this.modules[jU][UU]
      }
      drawFunctionPatterns() {
        for (let eU = 0; eU < this.size; eU++) this.setFunctionModule(6, eU, eU % 2 === 0, nU.Timing), this.setFunctionModule(eU, 6, eU % 2 === 0, nU.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const UU = this.getAlignmentPatternPositions(),
          jU = UU.length;
        for (let eU = 0; eU < jU; eU++)
          for (let nU = 0; nU < jU; nU++) 0 === eU && 0 === nU || 0 === eU && nU === jU - 1 || eU === jU - 1 && 0 === nU || this.drawAlignmentPattern(UU[eU], UU[nU]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(UU) {
        const jU = this.ecc[1] << 3 | UU;
        let eU = jU;
        for (let FU = 0; FU < 10; FU++) eU = eU << 1 ^ 1335 * (eU >>> 9);
        const nU = 21522 ^ (jU << 10 | eU);
        for (let FU = 0; FU <= 5; FU++) this.setFunctionModule(8, FU, zU(nU, FU));
        this.setFunctionModule(8, 7, zU(nU, 6)), this.setFunctionModule(8, 8, zU(nU, 7)), this.setFunctionModule(7, 8, zU(nU, 8));
        for (let FU = 9; FU < 15; FU++) this.setFunctionModule(14 - FU, 8, zU(nU, FU));
        for (let FU = 0; FU < 8; FU++) this.setFunctionModule(this.size - 1 - FU, 8, zU(nU, FU));
        for (let FU = 8; FU < 15; FU++) this.setFunctionModule(8, this.size - 15 + FU, zU(nU, FU));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let UU = this.version;
        for (let eU = 0; eU < 12; eU++) UU = UU << 1 ^ 7973 * (UU >>> 11);
        const jU = this.version << 12 | UU;
        for (let eU = 0; eU < 18; eU++) {
          const UU = zU(jU, eU),
            nU = this.size - 11 + eU % 3,
            FU = Math.floor(eU / 3);
          this.setFunctionModule(nU, FU, UU), this.setFunctionModule(FU, nU, UU)
        }
      }
      drawFinderPattern(UU, jU) {
        for (let eU = -4; eU <= 4; eU++)
          for (let FU = -4; FU <= 4; FU++) {
            const OU = Math.max(Math.abs(FU), Math.abs(eU)),
              pU = UU + FU,
              KU = jU + eU;
            pU >= 0 && pU < this.size && KU >= 0 && KU < this.size && this.setFunctionModule(pU, KU, 2 !== OU && 4 !== OU, nU.Position)
          }
      }
      drawAlignmentPattern(UU, jU) {
        for (let eU = -2; eU <= 2; eU++)
          for (let FU = -2; FU <= 2; FU++) this.setFunctionModule(UU + FU, jU + eU, 1 !== Math.max(Math.abs(FU), Math.abs(eU)), nU.Alignment)
      }
      setFunctionModule(UU, jU, eU) {
        let FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : nU.Function;
        this.modules[jU][UU] = eU, this.types[jU][UU] = FU
      }
      addEccAndInterleave(UU) {
        const jU = this.version,
          eU = this.ecc;
        if (UU.length !== ZU(jU, eU)) throw new RangeError("Invalid argument");
        const nU = JU[eU[0]][jU],
          FU = lU[eU[0]][jU],
          OU = Math.floor(BU(jU) / 8),
          pU = nU - OU % nU,
          KU = Math.floor(OU / nU),
          TU = [],
          wU = function(UU) {
            if (UU < 1 || UU > 255) throw new RangeError("Degree out of range");
            const jU = [];
            for (let nU = 0; nU < UU - 1; nU++) jU.push(0);
            jU.push(1);
            let eU = 1;
            for (let nU = 0; nU < UU; nU++) {
              for (let UU = 0; UU < jU.length; UU++) jU[UU] = YU(jU[UU], eU), UU + 1 < jU.length && (jU[UU] ^= jU[UU + 1]);
              eU = YU(eU, 2)
            }
            return jU
          }(FU);
        for (let uU = 0, AU = 0; uU < nU; uU++) {
          const jU = UU.slice(AU, AU + KU - FU + (uU < pU ? 0 : 1));
          AU += jU.length;
          const eU = rU(jU, wU);
          uU < pU && jU.push(0), TU.push(jU.concat(eU))
        }
        const qU = [];
        for (let uU = 0; uU < TU[0].length; uU++) TU.forEach(((UU, jU) => {
          (uU !== KU - FU || jU >= pU) && qU.push(UU[uU])
        }));
        return qU
      }
      drawCodewords(UU) {
        if (UU.length !== Math.floor(BU(this.version) / 8)) throw new RangeError("Invalid argument");
        let jU = 0;
        for (let eU = this.size - 1; eU >= 1; eU -= 2) {
          6 === eU && (eU = 5);
          for (let nU = 0; nU < this.size; nU++)
            for (let FU = 0; FU < 2; FU++) {
              const OU = eU - FU,
                pU = 0 === (eU + 1 & 2) ? this.size - 1 - nU : nU;
              !this.types[pU][OU] && jU < 8 * UU.length && (this.modules[pU][OU] = zU(UU[jU >>> 3], 7 - (7 & jU)), jU++)
            }
        }
      }
      applyMask(UU) {
        if (UU < 0 || UU > 7) throw new RangeError("Mask value out of range");
        for (let jU = 0; jU < this.size; jU++)
          for (let eU = 0; eU < this.size; eU++) {
            let nU;
            switch (UU) {
              case 0:
                nU = (eU + jU) % 2 === 0;
                break;
              case 1:
                nU = jU % 2 === 0;
                break;
              case 2:
                nU = eU % 3 === 0;
                break;
              case 3:
                nU = (eU + jU) % 3 === 0;
                break;
              case 4:
                nU = (Math.floor(eU / 3) + Math.floor(jU / 2)) % 2 === 0;
                break;
              case 5:
                nU = eU * jU % 2 + eU * jU % 3 === 0;
                break;
              case 6:
                nU = (eU * jU % 2 + eU * jU % 3) % 2 === 0;
                break;
              case 7:
                nU = ((eU + jU) % 2 + eU * jU % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[jU][eU] && nU && (this.modules[jU][eU] = !this.modules[jU][eU])
          }
      }
      getPenaltyScore() {
        let UU = 0;
        for (let nU = 0; nU < this.size; nU++) {
          let jU = !1,
            eU = 0;
          const FU = [0, 0, 0, 0, 0, 0, 0];
          for (let OU = 0; OU < this.size; OU++) this.modules[nU][OU] === jU ? (eU++, 5 === eU ? UU += 3 : eU > 5 && UU++) : (this.finderPenaltyAddHistory(eU, FU), jU || (UU += 40 * this.finderPenaltyCountPatterns(FU)), jU = this.modules[nU][OU], eU = 1);
          UU += 40 * this.finderPenaltyTerminateAndCount(jU, eU, FU)
        }
        for (let nU = 0; nU < this.size; nU++) {
          let jU = !1,
            eU = 0;
          const FU = [0, 0, 0, 0, 0, 0, 0];
          for (let OU = 0; OU < this.size; OU++) this.modules[OU][nU] === jU ? (eU++, 5 === eU ? UU += 3 : eU > 5 && UU++) : (this.finderPenaltyAddHistory(eU, FU), jU || (UU += 40 * this.finderPenaltyCountPatterns(FU)), jU = this.modules[OU][nU], eU = 1);
          UU += 40 * this.finderPenaltyTerminateAndCount(jU, eU, FU)
        }
        for (let nU = 0; nU < this.size - 1; nU++)
          for (let jU = 0; jU < this.size - 1; jU++) {
            const eU = this.modules[nU][jU];
            eU === this.modules[nU][jU + 1] && eU === this.modules[nU + 1][jU] && eU === this.modules[nU + 1][jU + 1] && (UU += 3)
          }
        let jU = 0;
        for (const nU of this.modules) jU = nU.reduce(((UU, jU) => UU + (jU ? 1 : 0)), jU);
        const eU = this.size * this.size;
        return UU += 10 * (Math.ceil(Math.abs(20 * jU - 10 * eU) / eU) - 1), UU
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const UU = Math.floor(this.version / 7) + 2,
            jU = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * UU - 2)),
            eU = [6];
          for (let nU = this.size - 7; eU.length < UU; nU -= jU) eU.splice(1, 0, nU);
          return eU
        }
      }
      finderPenaltyCountPatterns(UU) {
        const jU = UU[1],
          eU = jU > 0 && UU[2] === jU && UU[3] === 3 * jU && UU[4] === jU && UU[5] === jU;
        return (eU && UU[0] >= 4 * jU && UU[6] >= jU ? 1 : 0) + (eU && UU[6] >= 4 * jU && UU[0] >= jU ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(UU, jU, eU) {
        return UU && (this.finderPenaltyAddHistory(jU, eU), jU = 0), jU += this.size, this.finderPenaltyAddHistory(jU, eU), this.finderPenaltyCountPatterns(eU)
      }
      finderPenaltyAddHistory(UU, jU) {
        0 === jU[0] && (UU += this.size), jU.pop(), jU.unshift(UU)
      }
    }

    function aU(UU, jU, eU) {
      if (jU < 0 || jU > 31 || UU >>> jU !== 0) throw new RangeError("Value out of range");
      for (let nU = jU - 1; nU >= 0; nU--) eU.push(UU >>> nU & 1)
    }

    function zU(UU, jU) {
      return 0 !== (UU >>> jU & 1)
    }
    class fU {
      constructor(UU, jU, eU) {
        if (this.mode = UU, this.numChars = jU, this.bitData = eU, jU < 0) throw new RangeError("Invalid argument");
        this.bitData = eU.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const tU = [1, 10, 12, 14],
      HU = [2, 9, 11, 13],
      DU = [4, 8, 16, 16];

    function RU(UU, jU) {
      return UU[Math.floor((jU + 7) / 17) + 1]
    }

    function LU(UU) {
      const jU = [];
      for (const eU of UU) aU(eU, 8, jU);
      return new fU(DU, UU.length, jU)
    }

    function SU(UU) {
      if (!NU(UU)) throw new RangeError("String contains non-numeric characters");
      const jU = [];
      for (let eU = 0; eU < UU.length;) {
        const nU = Math.min(UU.length - eU, 3);
        aU(Number.parseInt(UU.substring(eU, eU + nU), 10), 3 * nU + 1, jU), eU += nU
      }
      return new fU(tU, UU.length, jU)
    }

    function cU(UU) {
      if (!XU(UU)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const jU = [];
      let eU;
      for (eU = 0; eU + 2 <= UU.length; eU += 2) {
        let nU = 45 * qU.indexOf(UU.charAt(eU));
        nU += qU.indexOf(UU.charAt(eU + 1)), aU(nU, 11, jU)
      }
      return eU < UU.length && aU(qU.indexOf(UU.charAt(eU)), 6, jU), new fU(HU, UU.length, jU)
    }

    function NU(UU) {
      return TU.test(UU)
    }

    function XU(UU) {
      return wU.test(UU)
    }

    function oU(UU, jU) {
      let eU = 0;
      for (const nU of UU) {
        const UU = RU(nU.mode, jU);
        if (nU.numChars >= 1 << UU) return Number.POSITIVE_INFINITY;
        eU += 4 + UU + nU.bitData.length
      }
      return eU
    }

    function EU(UU) {
      UU = encodeURI(UU);
      const jU = [];
      for (let eU = 0; eU < UU.length; eU++) "%" !== UU.charAt(eU) ? jU.push(UU.charCodeAt(eU)) : (jU.push(Number.parseInt(UU.substring(eU + 1, eU + 3), 16)), eU += 2);
      return jU
    }

    function BU(UU) {
      if (UU < uU || UU > AU) throw new RangeError("Version number out of range");
      let jU = (16 * UU + 128) * UU + 64;
      if (UU >= 2) {
        const eU = Math.floor(UU / 7) + 2;
        jU -= (25 * eU - 10) * eU - 55, UU >= 7 && (jU -= 36)
      }
      return jU
    }

    function ZU(UU, jU) {
      return Math.floor(BU(UU) / 8) - lU[jU[0]][UU] * JU[jU[0]][UU]
    }

    function rU(UU, jU) {
      const eU = jU.map((UU => 0));
      for (const nU of UU) {
        const UU = nU ^ eU.shift();
        eU.push(0), jU.forEach(((jU, nU) => eU[nU] ^= YU(jU, UU)))
      }
      return eU
    }

    function YU(UU, jU) {
      if (UU >>> 8 !== 0 || jU >>> 8 !== 0) throw new RangeError("Byte out of range");
      let eU = 0;
      for (let nU = 7; nU >= 0; nU--) eU = eU << 1 ^ 285 * (eU >>> 7), eU ^= (jU >>> nU & 1) * UU;
      return eU
    }

    function IU(UU, jU) {
      const {
        ecc: eU = "L",
        boostEcc: TU = !1,
        minVersion: wU = 1,
        maxVersion: qU = 40,
        maskPattern: lU = -1,
        border: JU = 1
      } = jU || {}, zU = "string" === typeof UU ? "" === (fU = UU) ? [] : NU(fU) ? [SU(fU)] : XU(fU) ? [cU(fU)] : [LU(EU(fU))] : Array.isArray(UU) ? [LU(UU)] : void 0;
      var fU;
      if (!zU) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof UU);
      const tU = function(UU, jU) {
          let eU, nU, KU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            TU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            wU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            qU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(uU <= KU && KU <= TU && TU <= AU) || wU < -1 || wU > 7) throw new RangeError("Invalid value");
          for (eU = KU;; eU++) {
            const FU = 8 * ZU(eU, jU),
              OU = oU(UU, eU);
            if (OU <= FU) {
              nU = OU;
              break
            }
            if (eU >= TU) throw new RangeError("Data too long")
          }
          for (const uU of [FU, OU, pU]) qU && nU <= 8 * ZU(eU, uU) && (jU = uU);
          const lU = [];
          for (const FU of UU) {
            aU(FU.mode[0], 4, lU), aU(FU.numChars, RU(FU.mode, eU), lU);
            for (const UU of FU.getData()) lU.push(UU)
          }
          const JU = 8 * ZU(eU, jU);
          aU(0, Math.min(4, JU - lU.length), lU), aU(0, (8 - lU.length % 8) % 8, lU);
          for (let FU = 236; lU.length < JU; FU ^= 253) aU(FU, 8, lU);
          const zU = Array.from({
            length: Math.ceil(lU.length / 8)
          }, (() => 0));
          return lU.forEach(((UU, jU) => zU[jU >>> 3] |= UU << 7 - (7 & jU))), new WU(eU, jU, zU, wU)
        }(zU, KU[eU], wU, qU, lU, TU),
        HU = function(UU) {
          let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!jU) return UU;
          const {
            size: eU
          } = UU, FU = eU + 2 * jU;
          UU.size = FU, UU.data.forEach((UU => {
            for (let eU = 0; eU < jU; eU++) UU.unshift(!1), UU.push(!1)
          }));
          for (let nU = 0; nU < jU; nU++) UU.data.unshift(Array.from({
            length: FU
          }, (UU => !1))), UU.data.push(Array.from({
            length: FU
          }, (UU => !1)));
          const OU = nU.Border;
          UU.types.forEach((UU => {
            for (let eU = 0; eU < jU; eU++) UU.unshift(OU), UU.push(OU)
          }));
          for (let nU = 0; nU < jU; nU++) UU.types.unshift(Array.from({
            length: FU
          }, (UU => OU))), UU.types.push(Array.from({
            length: FU
          }, (UU => OU)));
          return UU
        }({
          version: tU.version,
          maskPattern: tU.mask,
          size: tU.size,
          data: tU.modules,
          types: tU.types
        }, JU);
      return jU?.invert && (HU.data = HU.data.map((UU => UU.map((UU => !UU))))), jU?.onEncoded?.(HU), HU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);