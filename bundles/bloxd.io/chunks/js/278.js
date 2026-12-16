export const id = 278;
export const ids = [277, 278];
export const modules = {
  38817: (II, JI, iI) => {
    iI.d(JI, {
      d: () => wI
    });
    var pI = iI(5483),
      rI = iI(1566),
      mI = iI(5520),
      EI = iI(2008),
      gI = iI(1453);

    function wI(II) {
      let {
        text: JI,
        shareLabel: iI
      } = II;
      const {
        t: wI
      } = (0, rI.D)(), [MI, uI] = (0, mI.g)(), xI = void 0 !== iI && (0, mI.b)();
      return (0, gI.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, gI.jsx)("div", {
          className: "CopyTextRowText",
          children: JI
        }), (0, gI.jsx)(EI.g, {
          className: "CopyTextRowButton",
          onClick: () => {
            xI ? (0, mI.f)(JI, {
              useShareSheet: !0,
              onOutcome: II => {
                "copied" === II && uI()
              }
            }) : ((0, pI.f)(JI).catch((II => {
              console.error("Failed to copy text:", II)
            })), uI())
          },
          disabled: MI,
          children: MI ? wI("general:copied") : xI ? iI : wI("general:copy")
        })]
      })
    }
  },
  39487: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      DevPhoneTestOverlay: () => LI
    });
    var pI = iI(66),
      rI = iI(38473),
      mI = iI(908),
      EI = iI(411),
      gI = iI(38817),
      wI = iI(6143),
      MI = iI(1680),
      uI = iI(6160),
      xI = iI(6166),
      kI = iI(1453);
    const eI = "DevPhoneTest";

    function PI() {
      const [II, JI] = (0, pI.useState)((() => {
        if ((0, xI.l)(window.location.hostname, (0, uI.j)())) return window.location.href;
        const II = (0, uI.q)();
        return null !== II ? (0, xI.s)(window.location.href, II) : void 0
      }));
      return (0, pI.useEffect)((() => {
        if (void 0 !== II) return;
        let iI = !0;
        return async function() {
          if ((0, mI.r)(EI.c.localDomain)) return EI.c.localDomain;
          try {
            const II = await fetch(mI.e, {
                cache: "no-store"
              }),
              {
                addresses: JI
              } = await II.json();
            return Array.isArray(JI) && "string" === typeof JI[0] ? JI[0] : null
          } catch (II) {
            return console.warn("The dev server gave no LAN address for the phone link", II), null
          }
        }().then((II => {
          iI && JI((0, xI.n)(window.location.href, II, (0, uI.j)()))
        })), () => {
          iI = !1
        }
      }), [II]), II
    }

    function DI(II) {
      let {
        text: JI
      } = II;
      const {
        data: iI,
        size: mI
      } = (0, pI.useMemo)((() => (0, rI.encode)(JI, {
        ecc: "M",
        border: 4
      })), [JI]), EI = iI.flatMap(((II, JI) => II.map(((II, iI) => II ? `M${iI} ${JI}h1v1h-1z` : "")))).join("");
      return (0, kI.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${mI} ${mI}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": JI,
        children: [(0, kI.jsx)("rect", {
          width: mI,
          height: mI,
          fill: "white"
        }), (0, kI.jsx)("path", {
          d: EI,
          fill: "black"
        })]
      })
    }

    function LI(II) {
      let {
        onDismiss: JI
      } = II;
      const iI = PI(),
        rI = (0, pI.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, wI.d)("skipped"), (0, pI.useEffect)((() => ((0, MI.u)(eI, {
        overridesPause: !0
      }), () => {
        (0, MI.r)(eI)
      })), []);
      return (0, kI.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, kI.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, kI.jsx)("span", {
            onClick: () => {
              const II = performance.now();
              rI.current = {
                run: (0, xI.i)(rI.current.run, rI.current.at, II),
                at: II
              }, rI.current.run >= xI.b && ((0, uI.c)(), JI())
            },
            children: "p"
          }), "hone"]
        }), null === iI && (0, kI.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== iI && void 0 !== iI && (0, kI.jsxs)(kI.Fragment, {
          children: [(0, kI.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, kI.jsx)(DI, {
            text: iI
          }), (0, kI.jsx)(gI.d, {
            text: iI,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  38473: (II, JI, iI) => {
    iI.d(JI, {
      encode: () => jI
    });
    var pI = (II => (II[II.Border = -1] = "Border", II[II.Data = 0] = "Data", II[II.Function = 1] = "Function", II[II.Position = 2] = "Position", II[II.Timing = 3] = "Timing", II[II.Alignment = 4] = "Alignment", II))(pI || {});
    const rI = [1, 0],
      mI = [2, 3],
      EI = [3, 2],
      gI = {
        L: [0, 1],
        M: rI,
        Q: mI,
        H: EI
      },
      wI = /^\d*$/,
      MI = /^[A-Z0-9 $%*+./:-]*$/,
      uI = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      xI = 1,
      kI = 40,
      eI = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      PI = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class DI {
      constructor(II, JI, iI, pI) {
        if (this.version = II, this.ecc = JI, II < xI || II > kI) throw new RangeError("Version value out of range");
        if (pI < -1 || pI > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * II + 17;
        const rI = Array.from({
          length: this.size
        }).fill(!1);
        for (let EI = 0; EI < this.size; EI++) this.modules.push(rI.slice()), this.types.push(rI.map((() => 0)));
        this.drawFunctionPatterns();
        const mI = this.addEccAndInterleave(iI);
        if (this.drawCodewords(mI), -1 === pI) {
          let II = 1e9;
          for (let JI = 0; JI < 8; JI++) {
            this.applyMask(JI), this.drawFormatBits(JI);
            const iI = this.getPenaltyScore();
            iI < II && (pI = JI, II = iI), this.applyMask(JI)
          }
        }
        this.mask = pI, this.applyMask(pI), this.drawFormatBits(pI)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(II, JI) {
        return II >= 0 && II < this.size && JI >= 0 && JI < this.size && this.modules[JI][II]
      }
      drawFunctionPatterns() {
        for (let iI = 0; iI < this.size; iI++) this.setFunctionModule(6, iI, iI % 2 === 0, pI.Timing), this.setFunctionModule(iI, 6, iI % 2 === 0, pI.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const II = this.getAlignmentPatternPositions(),
          JI = II.length;
        for (let iI = 0; iI < JI; iI++)
          for (let pI = 0; pI < JI; pI++) 0 === iI && 0 === pI || 0 === iI && pI === JI - 1 || iI === JI - 1 && 0 === pI || this.drawAlignmentPattern(II[iI], II[pI]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(II) {
        const JI = this.ecc[1] << 3 | II;
        let iI = JI;
        for (let rI = 0; rI < 10; rI++) iI = iI << 1 ^ 1335 * (iI >>> 9);
        const pI = 21522 ^ (JI << 10 | iI);
        for (let rI = 0; rI <= 5; rI++) this.setFunctionModule(8, rI, XI(pI, rI));
        this.setFunctionModule(8, 7, XI(pI, 6)), this.setFunctionModule(8, 8, XI(pI, 7)), this.setFunctionModule(7, 8, XI(pI, 8));
        for (let rI = 9; rI < 15; rI++) this.setFunctionModule(14 - rI, 8, XI(pI, rI));
        for (let rI = 0; rI < 8; rI++) this.setFunctionModule(this.size - 1 - rI, 8, XI(pI, rI));
        for (let rI = 8; rI < 15; rI++) this.setFunctionModule(8, this.size - 15 + rI, XI(pI, rI));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let II = this.version;
        for (let iI = 0; iI < 12; iI++) II = II << 1 ^ 7973 * (II >>> 11);
        const JI = this.version << 12 | II;
        for (let iI = 0; iI < 18; iI++) {
          const II = XI(JI, iI),
            pI = this.size - 11 + iI % 3,
            rI = Math.floor(iI / 3);
          this.setFunctionModule(pI, rI, II), this.setFunctionModule(rI, pI, II)
        }
      }
      drawFinderPattern(II, JI) {
        for (let iI = -4; iI <= 4; iI++)
          for (let rI = -4; rI <= 4; rI++) {
            const mI = Math.max(Math.abs(rI), Math.abs(iI)),
              EI = II + rI,
              gI = JI + iI;
            EI >= 0 && EI < this.size && gI >= 0 && gI < this.size && this.setFunctionModule(EI, gI, 2 !== mI && 4 !== mI, pI.Position)
          }
      }
      drawAlignmentPattern(II, JI) {
        for (let iI = -2; iI <= 2; iI++)
          for (let rI = -2; rI <= 2; rI++) this.setFunctionModule(II + rI, JI + iI, 1 !== Math.max(Math.abs(rI), Math.abs(iI)), pI.Alignment)
      }
      setFunctionModule(II, JI, iI) {
        let rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pI.Function;
        this.modules[JI][II] = iI, this.types[JI][II] = rI
      }
      addEccAndInterleave(II) {
        const JI = this.version,
          iI = this.ecc;
        if (II.length !== bI(JI, iI)) throw new RangeError("Invalid argument");
        const pI = PI[iI[0]][JI],
          rI = eI[iI[0]][JI],
          mI = Math.floor(VI(JI) / 8),
          EI = pI - mI % pI,
          gI = Math.floor(mI / pI),
          wI = [],
          MI = function(II) {
            if (II < 1 || II > 255) throw new RangeError("Degree out of range");
            const JI = [];
            for (let pI = 0; pI < II - 1; pI++) JI.push(0);
            JI.push(1);
            let iI = 1;
            for (let pI = 0; pI < II; pI++) {
              for (let II = 0; II < JI.length; II++) JI[II] = GI(JI[II], iI), II + 1 < JI.length && (JI[II] ^= JI[II + 1]);
              iI = GI(iI, 2)
            }
            return JI
          }(rI);
        for (let xI = 0, kI = 0; xI < pI; xI++) {
          const JI = II.slice(kI, kI + gI - rI + (xI < EI ? 0 : 1));
          kI += JI.length;
          const iI = WI(JI, MI);
          xI < EI && JI.push(0), wI.push(JI.concat(iI))
        }
        const uI = [];
        for (let xI = 0; xI < wI[0].length; xI++) wI.forEach(((II, JI) => {
          (xI !== gI - rI || JI >= EI) && uI.push(II[xI])
        }));
        return uI
      }
      drawCodewords(II) {
        if (II.length !== Math.floor(VI(this.version) / 8)) throw new RangeError("Invalid argument");
        let JI = 0;
        for (let iI = this.size - 1; iI >= 1; iI -= 2) {
          6 === iI && (iI = 5);
          for (let pI = 0; pI < this.size; pI++)
            for (let rI = 0; rI < 2; rI++) {
              const mI = iI - rI,
                EI = 0 === (iI + 1 & 2) ? this.size - 1 - pI : pI;
              !this.types[EI][mI] && JI < 8 * II.length && (this.modules[EI][mI] = XI(II[JI >>> 3], 7 - (7 & JI)), JI++)
            }
        }
      }
      applyMask(II) {
        if (II < 0 || II > 7) throw new RangeError("Mask value out of range");
        for (let JI = 0; JI < this.size; JI++)
          for (let iI = 0; iI < this.size; iI++) {
            let pI;
            switch (II) {
              case 0:
                pI = (iI + JI) % 2 === 0;
                break;
              case 1:
                pI = JI % 2 === 0;
                break;
              case 2:
                pI = iI % 3 === 0;
                break;
              case 3:
                pI = (iI + JI) % 3 === 0;
                break;
              case 4:
                pI = (Math.floor(iI / 3) + Math.floor(JI / 2)) % 2 === 0;
                break;
              case 5:
                pI = iI * JI % 2 + iI * JI % 3 === 0;
                break;
              case 6:
                pI = (iI * JI % 2 + iI * JI % 3) % 2 === 0;
                break;
              case 7:
                pI = ((iI + JI) % 2 + iI * JI % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[JI][iI] && pI && (this.modules[JI][iI] = !this.modules[JI][iI])
          }
      }
      getPenaltyScore() {
        let II = 0;
        for (let pI = 0; pI < this.size; pI++) {
          let JI = !1,
            iI = 0;
          const rI = [0, 0, 0, 0, 0, 0, 0];
          for (let mI = 0; mI < this.size; mI++) this.modules[pI][mI] === JI ? (iI++, 5 === iI ? II += 3 : iI > 5 && II++) : (this.finderPenaltyAddHistory(iI, rI), JI || (II += 40 * this.finderPenaltyCountPatterns(rI)), JI = this.modules[pI][mI], iI = 1);
          II += 40 * this.finderPenaltyTerminateAndCount(JI, iI, rI)
        }
        for (let pI = 0; pI < this.size; pI++) {
          let JI = !1,
            iI = 0;
          const rI = [0, 0, 0, 0, 0, 0, 0];
          for (let mI = 0; mI < this.size; mI++) this.modules[mI][pI] === JI ? (iI++, 5 === iI ? II += 3 : iI > 5 && II++) : (this.finderPenaltyAddHistory(iI, rI), JI || (II += 40 * this.finderPenaltyCountPatterns(rI)), JI = this.modules[mI][pI], iI = 1);
          II += 40 * this.finderPenaltyTerminateAndCount(JI, iI, rI)
        }
        for (let pI = 0; pI < this.size - 1; pI++)
          for (let JI = 0; JI < this.size - 1; JI++) {
            const iI = this.modules[pI][JI];
            iI === this.modules[pI][JI + 1] && iI === this.modules[pI + 1][JI] && iI === this.modules[pI + 1][JI + 1] && (II += 3)
          }
        let JI = 0;
        for (const pI of this.modules) JI = pI.reduce(((II, JI) => II + (JI ? 1 : 0)), JI);
        const iI = this.size * this.size;
        return II += 10 * (Math.ceil(Math.abs(20 * JI - 10 * iI) / iI) - 1), II
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const II = Math.floor(this.version / 7) + 2,
            JI = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * II - 2)),
            iI = [6];
          for (let pI = this.size - 7; iI.length < II; pI -= JI) iI.splice(1, 0, pI);
          return iI
        }
      }
      finderPenaltyCountPatterns(II) {
        const JI = II[1],
          iI = JI > 0 && II[2] === JI && II[3] === 3 * JI && II[4] === JI && II[5] === JI;
        return (iI && II[0] >= 4 * JI && II[6] >= JI ? 1 : 0) + (iI && II[6] >= 4 * JI && II[0] >= JI ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(II, JI, iI) {
        return II && (this.finderPenaltyAddHistory(JI, iI), JI = 0), JI += this.size, this.finderPenaltyAddHistory(JI, iI), this.finderPenaltyCountPatterns(iI)
      }
      finderPenaltyAddHistory(II, JI) {
        0 === JI[0] && (II += this.size), JI.pop(), JI.unshift(II)
      }
    }

    function LI(II, JI, iI) {
      if (JI < 0 || JI > 31 || II >>> JI !== 0) throw new RangeError("Value out of range");
      for (let pI = JI - 1; pI >= 0; pI--) iI.push(II >>> pI & 1)
    }

    function XI(II, JI) {
      return 0 !== (II >>> JI & 1)
    }
    class HI {
      constructor(II, JI, iI) {
        if (this.mode = II, this.numChars = JI, this.bitData = iI, JI < 0) throw new RangeError("Invalid argument");
        this.bitData = iI.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const qI = [1, 10, 12, 14],
      hI = [2, 9, 11, 13],
      ZI = [4, 8, 16, 16];

    function KI(II, JI) {
      return II[Math.floor((JI + 7) / 17) + 1]
    }

    function yI(II) {
      const JI = [];
      for (const iI of II) LI(iI, 8, JI);
      return new HI(ZI, II.length, JI)
    }

    function cI(II) {
      if (!CI(II)) throw new RangeError("String contains non-numeric characters");
      const JI = [];
      for (let iI = 0; iI < II.length;) {
        const pI = Math.min(II.length - iI, 3);
        LI(Number.parseInt(II.substring(iI, iI + pI), 10), 3 * pI + 1, JI), iI += pI
      }
      return new HI(qI, II.length, JI)
    }

    function nI(II) {
      if (!FI(II)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const JI = [];
      let iI;
      for (iI = 0; iI + 2 <= II.length; iI += 2) {
        let pI = 45 * uI.indexOf(II.charAt(iI));
        pI += uI.indexOf(II.charAt(iI + 1)), LI(pI, 11, JI)
      }
      return iI < II.length && LI(uI.indexOf(II.charAt(iI)), 6, JI), new HI(hI, II.length, JI)
    }

    function CI(II) {
      return wI.test(II)
    }

    function FI(II) {
      return MI.test(II)
    }

    function NI(II, JI) {
      let iI = 0;
      for (const pI of II) {
        const II = KI(pI.mode, JI);
        if (pI.numChars >= 1 << II) return Number.POSITIVE_INFINITY;
        iI += 4 + II + pI.bitData.length
      }
      return iI
    }

    function AI(II) {
      II = encodeURI(II);
      const JI = [];
      for (let iI = 0; iI < II.length; iI++) "%" !== II.charAt(iI) ? JI.push(II.charCodeAt(iI)) : (JI.push(Number.parseInt(II.substring(iI + 1, iI + 3), 16)), iI += 2);
      return JI
    }

    function VI(II) {
      if (II < xI || II > kI) throw new RangeError("Version number out of range");
      let JI = (16 * II + 128) * II + 64;
      if (II >= 2) {
        const iI = Math.floor(II / 7) + 2;
        JI -= (25 * iI - 10) * iI - 55, II >= 7 && (JI -= 36)
      }
      return JI
    }

    function bI(II, JI) {
      return Math.floor(VI(II) / 8) - eI[JI[0]][II] * PI[JI[0]][II]
    }

    function WI(II, JI) {
      const iI = JI.map((II => 0));
      for (const pI of II) {
        const II = pI ^ iI.shift();
        iI.push(0), JI.forEach(((JI, pI) => iI[pI] ^= GI(JI, II)))
      }
      return iI
    }

    function GI(II, JI) {
      if (II >>> 8 !== 0 || JI >>> 8 !== 0) throw new RangeError("Byte out of range");
      let iI = 0;
      for (let pI = 7; pI >= 0; pI--) iI = iI << 1 ^ 285 * (iI >>> 7), iI ^= (JI >>> pI & 1) * II;
      return iI
    }

    function jI(II, JI) {
      const {
        ecc: iI = "L",
        boostEcc: wI = !1,
        minVersion: MI = 1,
        maxVersion: uI = 40,
        maskPattern: eI = -1,
        border: PI = 1
      } = JI || {}, XI = "string" === typeof II ? "" === (HI = II) ? [] : CI(HI) ? [cI(HI)] : FI(HI) ? [nI(HI)] : [yI(AI(HI))] : Array.isArray(II) ? [yI(II)] : void 0;
      var HI;
      if (!XI) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof II);
      const qI = function(II, JI) {
          let iI, pI, gI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            wI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            MI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            uI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(xI <= gI && gI <= wI && wI <= kI) || MI < -1 || MI > 7) throw new RangeError("Invalid value");
          for (iI = gI;; iI++) {
            const rI = 8 * bI(iI, JI),
              mI = NI(II, iI);
            if (mI <= rI) {
              pI = mI;
              break
            }
            if (iI >= wI) throw new RangeError("Data too long")
          }
          for (const xI of [rI, mI, EI]) uI && pI <= 8 * bI(iI, xI) && (JI = xI);
          const eI = [];
          for (const rI of II) {
            LI(rI.mode[0], 4, eI), LI(rI.numChars, KI(rI.mode, iI), eI);
            for (const II of rI.getData()) eI.push(II)
          }
          const PI = 8 * bI(iI, JI);
          LI(0, Math.min(4, PI - eI.length), eI), LI(0, (8 - eI.length % 8) % 8, eI);
          for (let rI = 236; eI.length < PI; rI ^= 253) LI(rI, 8, eI);
          const XI = Array.from({
            length: Math.ceil(eI.length / 8)
          }, (() => 0));
          return eI.forEach(((II, JI) => XI[JI >>> 3] |= II << 7 - (7 & JI))), new DI(iI, JI, XI, MI)
        }(XI, gI[iI], MI, uI, eI, wI),
        hI = function(II) {
          let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!JI) return II;
          const {
            size: iI
          } = II, rI = iI + 2 * JI;
          II.size = rI, II.data.forEach((II => {
            for (let iI = 0; iI < JI; iI++) II.unshift(!1), II.push(!1)
          }));
          for (let pI = 0; pI < JI; pI++) II.data.unshift(Array.from({
            length: rI
          }, (II => !1))), II.data.push(Array.from({
            length: rI
          }, (II => !1)));
          const mI = pI.Border;
          II.types.forEach((II => {
            for (let iI = 0; iI < JI; iI++) II.unshift(mI), II.push(mI)
          }));
          for (let pI = 0; pI < JI; pI++) II.types.unshift(Array.from({
            length: rI
          }, (II => mI))), II.types.push(Array.from({
            length: rI
          }, (II => mI)));
          return II
        }({
          version: qI.version,
          maskPattern: qI.mask,
          size: qI.size,
          data: qI.modules,
          types: qI.types
        }, PI);
      return JI?.invert && (hI.data = hI.data.map((II => II.map((II => !II))))), JI?.onEncoded?.(hI), hI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);