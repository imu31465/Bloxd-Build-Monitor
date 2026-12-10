export const id = 239;
export const ids = [238, 239];
export const modules = {
  37296: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => HN
    });
    var tN = eN(4955),
      ON = eN(1441),
      VN = eN(4990),
      uN = eN(1797),
      KN = eN(1521);

    function HN(NN) {
      let {
        text: nN,
        shareLabel: eN
      } = NN;
      const {
        t: HN
      } = (0, ON.D)(), [FN, fN] = (0, VN.k)(), rN = void 0 !== eN && (0, VN.e)();
      return (0, KN.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, KN.jsx)("div", {
          className: "CopyTextRowText",
          children: nN
        }), (0, KN.jsx)(uN.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            rN ? (0, VN.i)(nN, {
              useShareSheet: !0,
              onOutcome: NN => {
                "copied" === NN && fN()
              }
            }) : ((0, tN.d)(nN).catch((NN => {
              console.error("Failed to copy text:", NN)
            })), fN())
          },
          disabled: FN,
          children: FN ? HN("general:copied") : rN ? eN : HN("general:copy")
        })]
      })
    }
  },
  37610: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      DevPhoneTestOverlay: () => TN
    });
    var tN = eN(77),
      ON = eN(37172),
      VN = eN(851),
      uN = eN(397),
      KN = eN(37296),
      HN = eN(5592),
      FN = eN(1531),
      fN = eN(5617),
      rN = eN(5625),
      dN = eN(1521);
    const LN = "DevPhoneTest";

    function BN() {
      const [NN, nN] = (0, tN.useState)((() => (0, rN.k)(window.location.hostname, (0, fN.l)()) ? window.location.href : void 0));
      return (0, tN.useEffect)((() => {
        if (void 0 !== NN) return;
        let eN = !0;
        return async function() {
          if ((0, VN.j)(uN.c.localDomain)) return uN.c.localDomain;
          try {
            const NN = await fetch(VN.d, {
                cache: "no-store"
              }),
              {
                addresses: nN
              } = await NN.json();
            return Array.isArray(nN) && "string" === typeof nN[0] ? nN[0] : null
          } catch (NN) {
            return console.warn("The dev server gave no LAN address for the phone link", NN), null
          }
        }().then((NN => {
          eN && nN((0, rN.n)(window.location.href, NN, (0, fN.l)()))
        })), () => {
          eN = !1
        }
      }), [NN]), NN
    }

    function jN(NN) {
      let {
        text: nN
      } = NN;
      const {
        data: eN,
        size: VN
      } = (0, tN.useMemo)((() => (0, ON.encode)(nN, {
        ecc: "M",
        border: 4
      })), [nN]), uN = eN.flatMap(((NN, nN) => NN.map(((NN, eN) => NN ? `M${eN} ${nN}h1v1h-1z` : "")))).join("");
      return (0, dN.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${VN} ${VN}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": nN,
        children: [(0, dN.jsx)("rect", {
          width: VN,
          height: VN,
          fill: "white"
        }), (0, dN.jsx)("path", {
          d: uN,
          fill: "black"
        })]
      })
    }

    function TN(NN) {
      let {
        onDismiss: nN
      } = NN;
      const eN = BN(),
        ON = (0, tN.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, HN.e)("skipped"), (0, tN.useEffect)((() => ((0, FN.z)(LN, {
        overridesPause: !0
      }), () => {
        (0, FN.y)(LN)
      })), []);
      return (0, dN.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, dN.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, dN.jsx)("span", {
            onClick: () => {
              const NN = performance.now();
              ON.current = {
                run: (0, rN.j)(ON.current.run, ON.current.at, NN),
                at: NN
              }, ON.current.run >= rN.d && ((0, fN.e)(), nN())
            },
            children: "p"
          }), "hone"]
        }), null === eN && (0, dN.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100)."
        }), null !== eN && void 0 !== eN && (0, dN.jsxs)(dN.Fragment, {
          children: [(0, dN.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, dN.jsx)(jN, {
            text: eN
          }), (0, dN.jsx)(KN.d, {
            text: eN,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  37172: (NN, nN, eN) => {
    eN.d(nN, {
      encode: () => DN
    });
    var tN = (NN => (NN[NN.Border = -1] = "Border", NN[NN.Data = 0] = "Data", NN[NN.Function = 1] = "Function", NN[NN.Position = 2] = "Position", NN[NN.Timing = 3] = "Timing", NN[NN.Alignment = 4] = "Alignment", NN))(tN || {});
    const ON = [1, 0],
      VN = [2, 3],
      uN = [3, 2],
      KN = {
        L: [0, 1],
        M: ON,
        Q: VN,
        H: uN
      },
      HN = /^\d*$/,
      FN = /^[A-Z0-9 $%*+./:-]*$/,
      fN = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      rN = 1,
      dN = 40,
      LN = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      BN = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class jN {
      constructor(NN, nN, eN, tN) {
        if (this.version = NN, this.ecc = nN, NN < rN || NN > dN) throw new RangeError("Version value out of range");
        if (tN < -1 || tN > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * NN + 17;
        const ON = Array.from({
          length: this.size
        }).fill(!1);
        for (let uN = 0; uN < this.size; uN++) this.modules.push(ON.slice()), this.types.push(ON.map((() => 0)));
        this.drawFunctionPatterns();
        const VN = this.addEccAndInterleave(eN);
        if (this.drawCodewords(VN), -1 === tN) {
          let NN = 1e9;
          for (let nN = 0; nN < 8; nN++) {
            this.applyMask(nN), this.drawFormatBits(nN);
            const eN = this.getPenaltyScore();
            eN < NN && (tN = nN, NN = eN), this.applyMask(nN)
          }
        }
        this.mask = tN, this.applyMask(tN), this.drawFormatBits(tN)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(NN, nN) {
        return NN >= 0 && NN < this.size && nN >= 0 && nN < this.size && this.modules[nN][NN]
      }
      drawFunctionPatterns() {
        for (let eN = 0; eN < this.size; eN++) this.setFunctionModule(6, eN, eN % 2 === 0, tN.Timing), this.setFunctionModule(eN, 6, eN % 2 === 0, tN.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const NN = this.getAlignmentPatternPositions(),
          nN = NN.length;
        for (let eN = 0; eN < nN; eN++)
          for (let tN = 0; tN < nN; tN++) 0 === eN && 0 === tN || 0 === eN && tN === nN - 1 || eN === nN - 1 && 0 === tN || this.drawAlignmentPattern(NN[eN], NN[tN]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(NN) {
        const nN = this.ecc[1] << 3 | NN;
        let eN = nN;
        for (let ON = 0; ON < 10; ON++) eN = eN << 1 ^ 1335 * (eN >>> 9);
        const tN = 21522 ^ (nN << 10 | eN);
        for (let ON = 0; ON <= 5; ON++) this.setFunctionModule(8, ON, hN(tN, ON));
        this.setFunctionModule(8, 7, hN(tN, 6)), this.setFunctionModule(8, 8, hN(tN, 7)), this.setFunctionModule(7, 8, hN(tN, 8));
        for (let ON = 9; ON < 15; ON++) this.setFunctionModule(14 - ON, 8, hN(tN, ON));
        for (let ON = 0; ON < 8; ON++) this.setFunctionModule(this.size - 1 - ON, 8, hN(tN, ON));
        for (let ON = 8; ON < 15; ON++) this.setFunctionModule(8, this.size - 15 + ON, hN(tN, ON));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let NN = this.version;
        for (let eN = 0; eN < 12; eN++) NN = NN << 1 ^ 7973 * (NN >>> 11);
        const nN = this.version << 12 | NN;
        for (let eN = 0; eN < 18; eN++) {
          const NN = hN(nN, eN),
            tN = this.size - 11 + eN % 3,
            ON = Math.floor(eN / 3);
          this.setFunctionModule(tN, ON, NN), this.setFunctionModule(ON, tN, NN)
        }
      }
      drawFinderPattern(NN, nN) {
        for (let eN = -4; eN <= 4; eN++)
          for (let ON = -4; ON <= 4; ON++) {
            const VN = Math.max(Math.abs(ON), Math.abs(eN)),
              uN = NN + ON,
              KN = nN + eN;
            uN >= 0 && uN < this.size && KN >= 0 && KN < this.size && this.setFunctionModule(uN, KN, 2 !== VN && 4 !== VN, tN.Position)
          }
      }
      drawAlignmentPattern(NN, nN) {
        for (let eN = -2; eN <= 2; eN++)
          for (let ON = -2; ON <= 2; ON++) this.setFunctionModule(NN + ON, nN + eN, 1 !== Math.max(Math.abs(ON), Math.abs(eN)), tN.Alignment)
      }
      setFunctionModule(NN, nN, eN) {
        let ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tN.Function;
        this.modules[nN][NN] = eN, this.types[nN][NN] = ON
      }
      addEccAndInterleave(NN) {
        const nN = this.version,
          eN = this.ecc;
        if (NN.length !== yN(nN, eN)) throw new RangeError("Invalid argument");
        const tN = BN[eN[0]][nN],
          ON = LN[eN[0]][nN],
          VN = Math.floor(oN(nN) / 8),
          uN = tN - VN % tN,
          KN = Math.floor(VN / tN),
          HN = [],
          FN = function(NN) {
            if (NN < 1 || NN > 255) throw new RangeError("Degree out of range");
            const nN = [];
            for (let tN = 0; tN < NN - 1; tN++) nN.push(0);
            nN.push(1);
            let eN = 1;
            for (let tN = 0; tN < NN; tN++) {
              for (let NN = 0; NN < nN.length; NN++) nN[NN] = MN(nN[NN], eN), NN + 1 < nN.length && (nN[NN] ^= nN[NN + 1]);
              eN = MN(eN, 2)
            }
            return nN
          }(ON);
        for (let rN = 0, dN = 0; rN < tN; rN++) {
          const nN = NN.slice(dN, dN + KN - ON + (rN < uN ? 0 : 1));
          dN += nN.length;
          const eN = CN(nN, FN);
          rN < uN && nN.push(0), HN.push(nN.concat(eN))
        }
        const fN = [];
        for (let rN = 0; rN < HN[0].length; rN++) HN.forEach(((NN, nN) => {
          (rN !== KN - ON || nN >= uN) && fN.push(NN[rN])
        }));
        return fN
      }
      drawCodewords(NN) {
        if (NN.length !== Math.floor(oN(this.version) / 8)) throw new RangeError("Invalid argument");
        let nN = 0;
        for (let eN = this.size - 1; eN >= 1; eN -= 2) {
          6 === eN && (eN = 5);
          for (let tN = 0; tN < this.size; tN++)
            for (let ON = 0; ON < 2; ON++) {
              const VN = eN - ON,
                uN = 0 === (eN + 1 & 2) ? this.size - 1 - tN : tN;
              !this.types[uN][VN] && nN < 8 * NN.length && (this.modules[uN][VN] = hN(NN[nN >>> 3], 7 - (7 & nN)), nN++)
            }
        }
      }
      applyMask(NN) {
        if (NN < 0 || NN > 7) throw new RangeError("Mask value out of range");
        for (let nN = 0; nN < this.size; nN++)
          for (let eN = 0; eN < this.size; eN++) {
            let tN;
            switch (NN) {
              case 0:
                tN = (eN + nN) % 2 === 0;
                break;
              case 1:
                tN = nN % 2 === 0;
                break;
              case 2:
                tN = eN % 3 === 0;
                break;
              case 3:
                tN = (eN + nN) % 3 === 0;
                break;
              case 4:
                tN = (Math.floor(eN / 3) + Math.floor(nN / 2)) % 2 === 0;
                break;
              case 5:
                tN = eN * nN % 2 + eN * nN % 3 === 0;
                break;
              case 6:
                tN = (eN * nN % 2 + eN * nN % 3) % 2 === 0;
                break;
              case 7:
                tN = ((eN + nN) % 2 + eN * nN % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[nN][eN] && tN && (this.modules[nN][eN] = !this.modules[nN][eN])
          }
      }
      getPenaltyScore() {
        let NN = 0;
        for (let tN = 0; tN < this.size; tN++) {
          let nN = !1,
            eN = 0;
          const ON = [0, 0, 0, 0, 0, 0, 0];
          for (let VN = 0; VN < this.size; VN++) this.modules[tN][VN] === nN ? (eN++, 5 === eN ? NN += 3 : eN > 5 && NN++) : (this.finderPenaltyAddHistory(eN, ON), nN || (NN += 40 * this.finderPenaltyCountPatterns(ON)), nN = this.modules[tN][VN], eN = 1);
          NN += 40 * this.finderPenaltyTerminateAndCount(nN, eN, ON)
        }
        for (let tN = 0; tN < this.size; tN++) {
          let nN = !1,
            eN = 0;
          const ON = [0, 0, 0, 0, 0, 0, 0];
          for (let VN = 0; VN < this.size; VN++) this.modules[VN][tN] === nN ? (eN++, 5 === eN ? NN += 3 : eN > 5 && NN++) : (this.finderPenaltyAddHistory(eN, ON), nN || (NN += 40 * this.finderPenaltyCountPatterns(ON)), nN = this.modules[VN][tN], eN = 1);
          NN += 40 * this.finderPenaltyTerminateAndCount(nN, eN, ON)
        }
        for (let tN = 0; tN < this.size - 1; tN++)
          for (let nN = 0; nN < this.size - 1; nN++) {
            const eN = this.modules[tN][nN];
            eN === this.modules[tN][nN + 1] && eN === this.modules[tN + 1][nN] && eN === this.modules[tN + 1][nN + 1] && (NN += 3)
          }
        let nN = 0;
        for (const tN of this.modules) nN = tN.reduce(((NN, nN) => NN + (nN ? 1 : 0)), nN);
        const eN = this.size * this.size;
        return NN += 10 * (Math.ceil(Math.abs(20 * nN - 10 * eN) / eN) - 1), NN
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const NN = Math.floor(this.version / 7) + 2,
            nN = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * NN - 2)),
            eN = [6];
          for (let tN = this.size - 7; eN.length < NN; tN -= nN) eN.splice(1, 0, tN);
          return eN
        }
      }
      finderPenaltyCountPatterns(NN) {
        const nN = NN[1],
          eN = nN > 0 && NN[2] === nN && NN[3] === 3 * nN && NN[4] === nN && NN[5] === nN;
        return (eN && NN[0] >= 4 * nN && NN[6] >= nN ? 1 : 0) + (eN && NN[6] >= 4 * nN && NN[0] >= nN ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(NN, nN, eN) {
        return NN && (this.finderPenaltyAddHistory(nN, eN), nN = 0), nN += this.size, this.finderPenaltyAddHistory(nN, eN), this.finderPenaltyCountPatterns(eN)
      }
      finderPenaltyAddHistory(NN, nN) {
        0 === nN[0] && (NN += this.size), nN.pop(), nN.unshift(NN)
      }
    }

    function TN(NN, nN, eN) {
      if (nN < 0 || nN > 31 || NN >>> nN !== 0) throw new RangeError("Value out of range");
      for (let tN = nN - 1; tN >= 0; tN--) eN.push(NN >>> tN & 1)
    }

    function hN(NN, nN) {
      return 0 !== (NN >>> nN & 1)
    }
    class RN {
      constructor(NN, nN, eN) {
        if (this.mode = NN, this.numChars = nN, this.bitData = eN, nN < 0) throw new RangeError("Invalid argument");
        this.bitData = eN.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const XN = [1, 10, 12, 14],
      YN = [2, 9, 11, 13],
      gN = [4, 8, 16, 16];

    function JN(NN, nN) {
      return NN[Math.floor((nN + 7) / 17) + 1]
    }

    function iN(NN) {
      const nN = [];
      for (const eN of NN) TN(eN, 8, nN);
      return new RN(gN, NN.length, nN)
    }

    function wN(NN) {
      if (!bN(NN)) throw new RangeError("String contains non-numeric characters");
      const nN = [];
      for (let eN = 0; eN < NN.length;) {
        const tN = Math.min(NN.length - eN, 3);
        TN(Number.parseInt(NN.substring(eN, eN + tN), 10), 3 * tN + 1, nN), eN += tN
      }
      return new RN(XN, NN.length, nN)
    }

    function ZN(NN) {
      if (!GN(NN)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const nN = [];
      let eN;
      for (eN = 0; eN + 2 <= NN.length; eN += 2) {
        let tN = 45 * fN.indexOf(NN.charAt(eN));
        tN += fN.indexOf(NN.charAt(eN + 1)), TN(tN, 11, nN)
      }
      return eN < NN.length && TN(fN.indexOf(NN.charAt(eN)), 6, nN), new RN(YN, NN.length, nN)
    }

    function bN(NN) {
      return HN.test(NN)
    }

    function GN(NN) {
      return FN.test(NN)
    }

    function sN(NN, nN) {
      let eN = 0;
      for (const tN of NN) {
        const NN = JN(tN.mode, nN);
        if (tN.numChars >= 1 << NN) return Number.POSITIVE_INFINITY;
        eN += 4 + NN + tN.bitData.length
      }
      return eN
    }

    function cN(NN) {
      NN = encodeURI(NN);
      const nN = [];
      for (let eN = 0; eN < NN.length; eN++) "%" !== NN.charAt(eN) ? nN.push(NN.charCodeAt(eN)) : (nN.push(Number.parseInt(NN.substring(eN + 1, eN + 3), 16)), eN += 2);
      return nN
    }

    function oN(NN) {
      if (NN < rN || NN > dN) throw new RangeError("Version number out of range");
      let nN = (16 * NN + 128) * NN + 64;
      if (NN >= 2) {
        const eN = Math.floor(NN / 7) + 2;
        nN -= (25 * eN - 10) * eN - 55, NN >= 7 && (nN -= 36)
      }
      return nN
    }

    function yN(NN, nN) {
      return Math.floor(oN(NN) / 8) - LN[nN[0]][NN] * BN[nN[0]][NN]
    }

    function CN(NN, nN) {
      const eN = nN.map((NN => 0));
      for (const tN of NN) {
        const NN = tN ^ eN.shift();
        eN.push(0), nN.forEach(((nN, tN) => eN[tN] ^= MN(nN, NN)))
      }
      return eN
    }

    function MN(NN, nN) {
      if (NN >>> 8 !== 0 || nN >>> 8 !== 0) throw new RangeError("Byte out of range");
      let eN = 0;
      for (let tN = 7; tN >= 0; tN--) eN = eN << 1 ^ 285 * (eN >>> 7), eN ^= (nN >>> tN & 1) * NN;
      return eN
    }

    function DN(NN, nN) {
      const {
        ecc: eN = "L",
        boostEcc: HN = !1,
        minVersion: FN = 1,
        maxVersion: fN = 40,
        maskPattern: LN = -1,
        border: BN = 1
      } = nN || {}, hN = "string" === typeof NN ? "" === (RN = NN) ? [] : bN(RN) ? [wN(RN)] : GN(RN) ? [ZN(RN)] : [iN(cN(RN))] : Array.isArray(NN) ? [iN(NN)] : void 0;
      var RN;
      if (!hN) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof NN);
      const XN = function(NN, nN) {
          let eN, tN, KN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            HN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            FN = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            fN = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(rN <= KN && KN <= HN && HN <= dN) || FN < -1 || FN > 7) throw new RangeError("Invalid value");
          for (eN = KN;; eN++) {
            const ON = 8 * yN(eN, nN),
              VN = sN(NN, eN);
            if (VN <= ON) {
              tN = VN;
              break
            }
            if (eN >= HN) throw new RangeError("Data too long")
          }
          for (const rN of [ON, VN, uN]) fN && tN <= 8 * yN(eN, rN) && (nN = rN);
          const LN = [];
          for (const ON of NN) {
            TN(ON.mode[0], 4, LN), TN(ON.numChars, JN(ON.mode, eN), LN);
            for (const NN of ON.getData()) LN.push(NN)
          }
          const BN = 8 * yN(eN, nN);
          TN(0, Math.min(4, BN - LN.length), LN), TN(0, (8 - LN.length % 8) % 8, LN);
          for (let ON = 236; LN.length < BN; ON ^= 253) TN(ON, 8, LN);
          const hN = Array.from({
            length: Math.ceil(LN.length / 8)
          }, (() => 0));
          return LN.forEach(((NN, nN) => hN[nN >>> 3] |= NN << 7 - (7 & nN))), new jN(eN, nN, hN, FN)
        }(hN, KN[eN], FN, fN, LN, HN),
        YN = function(NN) {
          let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!nN) return NN;
          const {
            size: eN
          } = NN, ON = eN + 2 * nN;
          NN.size = ON, NN.data.forEach((NN => {
            for (let eN = 0; eN < nN; eN++) NN.unshift(!1), NN.push(!1)
          }));
          for (let tN = 0; tN < nN; tN++) NN.data.unshift(Array.from({
            length: ON
          }, (NN => !1))), NN.data.push(Array.from({
            length: ON
          }, (NN => !1)));
          const VN = tN.Border;
          NN.types.forEach((NN => {
            for (let eN = 0; eN < nN; eN++) NN.unshift(VN), NN.push(VN)
          }));
          for (let tN = 0; tN < nN; tN++) NN.types.unshift(Array.from({
            length: ON
          }, (NN => VN))), NN.types.push(Array.from({
            length: ON
          }, (NN => VN)));
          return NN
        }({
          version: XN.version,
          maskPattern: XN.mask,
          size: XN.size,
          data: XN.modules,
          types: XN.types
        }, BN);
      return nN?.invert && (YN.data = YN.data.map((NN => NN.map((NN => !NN))))), nN?.onEncoded?.(YN), YN
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);