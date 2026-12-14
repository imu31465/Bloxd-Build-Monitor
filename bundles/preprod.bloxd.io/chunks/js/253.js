export const id = 253;
export const ids = [252, 253];
export const modules = {
  37223: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => GT
    });
    var dT = NT(5037),
      yT = NT(1414),
      rT = NT(5072),
      xT = NT(1828),
      YT = NT(1513);

    function GT(TT) {
      let {
        text: wT,
        shareLabel: NT
      } = TT;
      const {
        t: GT
      } = (0, yT.G)(), [oT, VT] = (0, rT.i)(), hT = void 0 !== NT && (0, rT.e)();
      return (0, YT.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, YT.jsx)("div", {
          className: "CopyTextRowText",
          children: wT
        }), (0, YT.jsx)(xT.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            hT ? (0, rT.h)(wT, {
              useShareSheet: !0,
              onOutcome: TT => {
                "copied" === TT && VT()
              }
            }) : ((0, dT.g)(wT).catch((TT => {
              console.error("Failed to copy text:", TT)
            })), VT())
          },
          disabled: oT,
          children: oT ? GT("general:copied") : hT ? NT : GT("general:copy")
        })]
      })
    }
  },
  37597: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      DevPhoneTestOverlay: () => RT
    });
    var dT = NT(78),
      yT = NT(37090),
      rT = NT(834),
      xT = NT(387),
      YT = NT(37223),
      GT = NT(5661),
      oT = NT(1538),
      VT = NT(5685),
      hT = NT(5691),
      mT = NT(1513);
    const WT = "DevPhoneTest";

    function BT() {
      const [TT, wT] = (0, dT.useState)((() => {
        if ((0, hT.i)(window.location.hostname, (0, VT.s)())) return window.location.href;
        const TT = (0, VT.x)();
        return null !== TT ? (0, hT.o)(window.location.href, TT) : void 0
      }));
      return (0, dT.useEffect)((() => {
        if (void 0 !== TT) return;
        let NT = !0;
        return async function() {
          if ((0, rT.g)(xT.e.localDomain)) return xT.e.localDomain;
          try {
            const TT = await fetch(rT.b, {
                cache: "no-store"
              }),
              {
                addresses: wT
              } = await TT.json();
            return Array.isArray(wT) && "string" === typeof wT[0] ? wT[0] : null
          } catch (TT) {
            return console.warn("The dev server gave no LAN address for the phone link", TT), null
          }
        }().then((TT => {
          NT && wT((0, hT.k)(window.location.href, TT, (0, VT.s)()))
        })), () => {
          NT = !1
        }
      }), [TT]), TT
    }

    function FT(TT) {
      let {
        text: wT
      } = TT;
      const {
        data: NT,
        size: rT
      } = (0, dT.useMemo)((() => (0, yT.encode)(wT, {
        ecc: "M",
        border: 4
      })), [wT]), xT = NT.flatMap(((TT, wT) => TT.map(((TT, NT) => TT ? `M${NT} ${wT}h1v1h-1z` : "")))).join("");
      return (0, mT.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${rT} ${rT}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": wT,
        children: [(0, mT.jsx)("rect", {
          width: rT,
          height: rT,
          fill: "white"
        }), (0, mT.jsx)("path", {
          d: xT,
          fill: "black"
        })]
      })
    }

    function RT(TT) {
      let {
        onDismiss: wT
      } = TT;
      const NT = BT(),
        yT = (0, dT.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, GT.g)("skipped"), (0, dT.useEffect)((() => ((0, oT.n)(WT, {
        overridesPause: !0
      }), () => {
        (0, oT.l)(WT)
      })), []);
      return (0, mT.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, mT.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, mT.jsx)("span", {
            onClick: () => {
              const TT = performance.now();
              yT.current = {
                run: (0, hT.h)(yT.current.run, yT.current.at, TT),
                at: TT
              }, yT.current.run >= hT.d && ((0, VT.e)(), wT())
            },
            children: "p"
          }), "hone"]
        }), null === NT && (0, mT.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== NT && void 0 !== NT && (0, mT.jsxs)(mT.Fragment, {
          children: [(0, mT.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, mT.jsx)(FT, {
            text: NT
          }), (0, mT.jsx)(YT.d, {
            text: NT,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  37090: (TT, wT, NT) => {
    NT.d(wT, {
      encode: () => KT
    });
    var dT = (TT => (TT[TT.Border = -1] = "Border", TT[TT.Data = 0] = "Data", TT[TT.Function = 1] = "Function", TT[TT.Position = 2] = "Position", TT[TT.Timing = 3] = "Timing", TT[TT.Alignment = 4] = "Alignment", TT))(dT || {});
    const yT = [1, 0],
      rT = [2, 3],
      xT = [3, 2],
      YT = {
        L: [0, 1],
        M: yT,
        Q: rT,
        H: xT
      },
      GT = /^\d*$/,
      oT = /^[A-Z0-9 $%*+./:-]*$/,
      VT = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      hT = 1,
      mT = 40,
      WT = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      BT = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class FT {
      constructor(TT, wT, NT, dT) {
        if (this.version = TT, this.ecc = wT, TT < hT || TT > mT) throw new RangeError("Version value out of range");
        if (dT < -1 || dT > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * TT + 17;
        const yT = Array.from({
          length: this.size
        }).fill(!1);
        for (let xT = 0; xT < this.size; xT++) this.modules.push(yT.slice()), this.types.push(yT.map((() => 0)));
        this.drawFunctionPatterns();
        const rT = this.addEccAndInterleave(NT);
        if (this.drawCodewords(rT), -1 === dT) {
          let TT = 1e9;
          for (let wT = 0; wT < 8; wT++) {
            this.applyMask(wT), this.drawFormatBits(wT);
            const NT = this.getPenaltyScore();
            NT < TT && (dT = wT, TT = NT), this.applyMask(wT)
          }
        }
        this.mask = dT, this.applyMask(dT), this.drawFormatBits(dT)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(TT, wT) {
        return TT >= 0 && TT < this.size && wT >= 0 && wT < this.size && this.modules[wT][TT]
      }
      drawFunctionPatterns() {
        for (let NT = 0; NT < this.size; NT++) this.setFunctionModule(6, NT, NT % 2 === 0, dT.Timing), this.setFunctionModule(NT, 6, NT % 2 === 0, dT.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const TT = this.getAlignmentPatternPositions(),
          wT = TT.length;
        for (let NT = 0; NT < wT; NT++)
          for (let dT = 0; dT < wT; dT++) 0 === NT && 0 === dT || 0 === NT && dT === wT - 1 || NT === wT - 1 && 0 === dT || this.drawAlignmentPattern(TT[NT], TT[dT]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(TT) {
        const wT = this.ecc[1] << 3 | TT;
        let NT = wT;
        for (let yT = 0; yT < 10; yT++) NT = NT << 1 ^ 1335 * (NT >>> 9);
        const dT = 21522 ^ (wT << 10 | NT);
        for (let yT = 0; yT <= 5; yT++) this.setFunctionModule(8, yT, ST(dT, yT));
        this.setFunctionModule(8, 7, ST(dT, 6)), this.setFunctionModule(8, 8, ST(dT, 7)), this.setFunctionModule(7, 8, ST(dT, 8));
        for (let yT = 9; yT < 15; yT++) this.setFunctionModule(14 - yT, 8, ST(dT, yT));
        for (let yT = 0; yT < 8; yT++) this.setFunctionModule(this.size - 1 - yT, 8, ST(dT, yT));
        for (let yT = 8; yT < 15; yT++) this.setFunctionModule(8, this.size - 15 + yT, ST(dT, yT));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let TT = this.version;
        for (let NT = 0; NT < 12; NT++) TT = TT << 1 ^ 7973 * (TT >>> 11);
        const wT = this.version << 12 | TT;
        for (let NT = 0; NT < 18; NT++) {
          const TT = ST(wT, NT),
            dT = this.size - 11 + NT % 3,
            yT = Math.floor(NT / 3);
          this.setFunctionModule(dT, yT, TT), this.setFunctionModule(yT, dT, TT)
        }
      }
      drawFinderPattern(TT, wT) {
        for (let NT = -4; NT <= 4; NT++)
          for (let yT = -4; yT <= 4; yT++) {
            const rT = Math.max(Math.abs(yT), Math.abs(NT)),
              xT = TT + yT,
              YT = wT + NT;
            xT >= 0 && xT < this.size && YT >= 0 && YT < this.size && this.setFunctionModule(xT, YT, 2 !== rT && 4 !== rT, dT.Position)
          }
      }
      drawAlignmentPattern(TT, wT) {
        for (let NT = -2; NT <= 2; NT++)
          for (let yT = -2; yT <= 2; yT++) this.setFunctionModule(TT + yT, wT + NT, 1 !== Math.max(Math.abs(yT), Math.abs(NT)), dT.Alignment)
      }
      setFunctionModule(TT, wT, NT) {
        let yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : dT.Function;
        this.modules[wT][TT] = NT, this.types[wT][TT] = yT
      }
      addEccAndInterleave(TT) {
        const wT = this.version,
          NT = this.ecc;
        if (TT.length !== ET(wT, NT)) throw new RangeError("Invalid argument");
        const dT = BT[NT[0]][wT],
          yT = WT[NT[0]][wT],
          rT = Math.floor(LT(wT) / 8),
          xT = dT - rT % dT,
          YT = Math.floor(rT / dT),
          GT = [],
          oT = function(TT) {
            if (TT < 1 || TT > 255) throw new RangeError("Degree out of range");
            const wT = [];
            for (let dT = 0; dT < TT - 1; dT++) wT.push(0);
            wT.push(1);
            let NT = 1;
            for (let dT = 0; dT < TT; dT++) {
              for (let TT = 0; TT < wT.length; TT++) wT[TT] = cT(wT[TT], NT), TT + 1 < wT.length && (wT[TT] ^= wT[TT + 1]);
              NT = cT(NT, 2)
            }
            return wT
          }(yT);
        for (let hT = 0, mT = 0; hT < dT; hT++) {
          const wT = TT.slice(mT, mT + YT - yT + (hT < xT ? 0 : 1));
          mT += wT.length;
          const NT = iT(wT, oT);
          hT < xT && wT.push(0), GT.push(wT.concat(NT))
        }
        const VT = [];
        for (let hT = 0; hT < GT[0].length; hT++) GT.forEach(((TT, wT) => {
          (hT !== YT - yT || wT >= xT) && VT.push(TT[hT])
        }));
        return VT
      }
      drawCodewords(TT) {
        if (TT.length !== Math.floor(LT(this.version) / 8)) throw new RangeError("Invalid argument");
        let wT = 0;
        for (let NT = this.size - 1; NT >= 1; NT -= 2) {
          6 === NT && (NT = 5);
          for (let dT = 0; dT < this.size; dT++)
            for (let yT = 0; yT < 2; yT++) {
              const rT = NT - yT,
                xT = 0 === (NT + 1 & 2) ? this.size - 1 - dT : dT;
              !this.types[xT][rT] && wT < 8 * TT.length && (this.modules[xT][rT] = ST(TT[wT >>> 3], 7 - (7 & wT)), wT++)
            }
        }
      }
      applyMask(TT) {
        if (TT < 0 || TT > 7) throw new RangeError("Mask value out of range");
        for (let wT = 0; wT < this.size; wT++)
          for (let NT = 0; NT < this.size; NT++) {
            let dT;
            switch (TT) {
              case 0:
                dT = (NT + wT) % 2 === 0;
                break;
              case 1:
                dT = wT % 2 === 0;
                break;
              case 2:
                dT = NT % 3 === 0;
                break;
              case 3:
                dT = (NT + wT) % 3 === 0;
                break;
              case 4:
                dT = (Math.floor(NT / 3) + Math.floor(wT / 2)) % 2 === 0;
                break;
              case 5:
                dT = NT * wT % 2 + NT * wT % 3 === 0;
                break;
              case 6:
                dT = (NT * wT % 2 + NT * wT % 3) % 2 === 0;
                break;
              case 7:
                dT = ((NT + wT) % 2 + NT * wT % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[wT][NT] && dT && (this.modules[wT][NT] = !this.modules[wT][NT])
          }
      }
      getPenaltyScore() {
        let TT = 0;
        for (let dT = 0; dT < this.size; dT++) {
          let wT = !1,
            NT = 0;
          const yT = [0, 0, 0, 0, 0, 0, 0];
          for (let rT = 0; rT < this.size; rT++) this.modules[dT][rT] === wT ? (NT++, 5 === NT ? TT += 3 : NT > 5 && TT++) : (this.finderPenaltyAddHistory(NT, yT), wT || (TT += 40 * this.finderPenaltyCountPatterns(yT)), wT = this.modules[dT][rT], NT = 1);
          TT += 40 * this.finderPenaltyTerminateAndCount(wT, NT, yT)
        }
        for (let dT = 0; dT < this.size; dT++) {
          let wT = !1,
            NT = 0;
          const yT = [0, 0, 0, 0, 0, 0, 0];
          for (let rT = 0; rT < this.size; rT++) this.modules[rT][dT] === wT ? (NT++, 5 === NT ? TT += 3 : NT > 5 && TT++) : (this.finderPenaltyAddHistory(NT, yT), wT || (TT += 40 * this.finderPenaltyCountPatterns(yT)), wT = this.modules[rT][dT], NT = 1);
          TT += 40 * this.finderPenaltyTerminateAndCount(wT, NT, yT)
        }
        for (let dT = 0; dT < this.size - 1; dT++)
          for (let wT = 0; wT < this.size - 1; wT++) {
            const NT = this.modules[dT][wT];
            NT === this.modules[dT][wT + 1] && NT === this.modules[dT + 1][wT] && NT === this.modules[dT + 1][wT + 1] && (TT += 3)
          }
        let wT = 0;
        for (const dT of this.modules) wT = dT.reduce(((TT, wT) => TT + (wT ? 1 : 0)), wT);
        const NT = this.size * this.size;
        return TT += 10 * (Math.ceil(Math.abs(20 * wT - 10 * NT) / NT) - 1), TT
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const TT = Math.floor(this.version / 7) + 2,
            wT = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * TT - 2)),
            NT = [6];
          for (let dT = this.size - 7; NT.length < TT; dT -= wT) NT.splice(1, 0, dT);
          return NT
        }
      }
      finderPenaltyCountPatterns(TT) {
        const wT = TT[1],
          NT = wT > 0 && TT[2] === wT && TT[3] === 3 * wT && TT[4] === wT && TT[5] === wT;
        return (NT && TT[0] >= 4 * wT && TT[6] >= wT ? 1 : 0) + (NT && TT[6] >= 4 * wT && TT[0] >= wT ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(TT, wT, NT) {
        return TT && (this.finderPenaltyAddHistory(wT, NT), wT = 0), wT += this.size, this.finderPenaltyAddHistory(wT, NT), this.finderPenaltyCountPatterns(NT)
      }
      finderPenaltyAddHistory(TT, wT) {
        0 === wT[0] && (TT += this.size), wT.pop(), wT.unshift(TT)
      }
    }

    function RT(TT, wT, NT) {
      if (wT < 0 || wT > 31 || TT >>> wT !== 0) throw new RangeError("Value out of range");
      for (let dT = wT - 1; dT >= 0; dT--) NT.push(TT >>> dT & 1)
    }

    function ST(TT, wT) {
      return 0 !== (TT >>> wT & 1)
    }
    class AT {
      constructor(TT, wT, NT) {
        if (this.mode = TT, this.numChars = wT, this.bitData = NT, wT < 0) throw new RangeError("Invalid argument");
        this.bitData = NT.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const DT = [1, 10, 12, 14],
      MT = [2, 9, 11, 13],
      uT = [4, 8, 16, 16];

    function fT(TT, wT) {
      return TT[Math.floor((wT + 7) / 17) + 1]
    }

    function kT(TT) {
      const wT = [];
      for (const NT of TT) RT(NT, 8, wT);
      return new AT(uT, TT.length, wT)
    }

    function XT(TT) {
      if (!lT(TT)) throw new RangeError("String contains non-numeric characters");
      const wT = [];
      for (let NT = 0; NT < TT.length;) {
        const dT = Math.min(TT.length - NT, 3);
        RT(Number.parseInt(TT.substring(NT, NT + dT), 10), 3 * dT + 1, wT), NT += dT
      }
      return new AT(DT, TT.length, wT)
    }

    function UT(TT) {
      if (!bT(TT)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const wT = [];
      let NT;
      for (NT = 0; NT + 2 <= TT.length; NT += 2) {
        let dT = 45 * VT.indexOf(TT.charAt(NT));
        dT += VT.indexOf(TT.charAt(NT + 1)), RT(dT, 11, wT)
      }
      return NT < TT.length && RT(VT.indexOf(TT.charAt(NT)), 6, wT), new AT(MT, TT.length, wT)
    }

    function lT(TT) {
      return GT.test(TT)
    }

    function bT(TT) {
      return oT.test(TT)
    }

    function gT(TT, wT) {
      let NT = 0;
      for (const dT of TT) {
        const TT = fT(dT.mode, wT);
        if (dT.numChars >= 1 << TT) return Number.POSITIVE_INFINITY;
        NT += 4 + TT + dT.bitData.length
      }
      return NT
    }

    function eT(TT) {
      TT = encodeURI(TT);
      const wT = [];
      for (let NT = 0; NT < TT.length; NT++) "%" !== TT.charAt(NT) ? wT.push(TT.charCodeAt(NT)) : (wT.push(Number.parseInt(TT.substring(NT + 1, NT + 3), 16)), NT += 2);
      return wT
    }

    function LT(TT) {
      if (TT < hT || TT > mT) throw new RangeError("Version number out of range");
      let wT = (16 * TT + 128) * TT + 64;
      if (TT >= 2) {
        const NT = Math.floor(TT / 7) + 2;
        wT -= (25 * NT - 10) * NT - 55, TT >= 7 && (wT -= 36)
      }
      return wT
    }

    function ET(TT, wT) {
      return Math.floor(LT(TT) / 8) - WT[wT[0]][TT] * BT[wT[0]][TT]
    }

    function iT(TT, wT) {
      const NT = wT.map((TT => 0));
      for (const dT of TT) {
        const TT = dT ^ NT.shift();
        NT.push(0), wT.forEach(((wT, dT) => NT[dT] ^= cT(wT, TT)))
      }
      return NT
    }

    function cT(TT, wT) {
      if (TT >>> 8 !== 0 || wT >>> 8 !== 0) throw new RangeError("Byte out of range");
      let NT = 0;
      for (let dT = 7; dT >= 0; dT--) NT = NT << 1 ^ 285 * (NT >>> 7), NT ^= (wT >>> dT & 1) * TT;
      return NT
    }

    function KT(TT, wT) {
      const {
        ecc: NT = "L",
        boostEcc: GT = !1,
        minVersion: oT = 1,
        maxVersion: VT = 40,
        maskPattern: WT = -1,
        border: BT = 1
      } = wT || {}, ST = "string" === typeof TT ? "" === (AT = TT) ? [] : lT(AT) ? [XT(AT)] : bT(AT) ? [UT(AT)] : [kT(eT(AT))] : Array.isArray(TT) ? [kT(TT)] : void 0;
      var AT;
      if (!ST) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof TT);
      const DT = function(TT, wT) {
          let NT, dT, YT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            GT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            oT = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            VT = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(hT <= YT && YT <= GT && GT <= mT) || oT < -1 || oT > 7) throw new RangeError("Invalid value");
          for (NT = YT;; NT++) {
            const yT = 8 * ET(NT, wT),
              rT = gT(TT, NT);
            if (rT <= yT) {
              dT = rT;
              break
            }
            if (NT >= GT) throw new RangeError("Data too long")
          }
          for (const hT of [yT, rT, xT]) VT && dT <= 8 * ET(NT, hT) && (wT = hT);
          const WT = [];
          for (const yT of TT) {
            RT(yT.mode[0], 4, WT), RT(yT.numChars, fT(yT.mode, NT), WT);
            for (const TT of yT.getData()) WT.push(TT)
          }
          const BT = 8 * ET(NT, wT);
          RT(0, Math.min(4, BT - WT.length), WT), RT(0, (8 - WT.length % 8) % 8, WT);
          for (let yT = 236; WT.length < BT; yT ^= 253) RT(yT, 8, WT);
          const ST = Array.from({
            length: Math.ceil(WT.length / 8)
          }, (() => 0));
          return WT.forEach(((TT, wT) => ST[wT >>> 3] |= TT << 7 - (7 & wT))), new FT(NT, wT, ST, oT)
        }(ST, YT[NT], oT, VT, WT, GT),
        MT = function(TT) {
          let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!wT) return TT;
          const {
            size: NT
          } = TT, yT = NT + 2 * wT;
          TT.size = yT, TT.data.forEach((TT => {
            for (let NT = 0; NT < wT; NT++) TT.unshift(!1), TT.push(!1)
          }));
          for (let dT = 0; dT < wT; dT++) TT.data.unshift(Array.from({
            length: yT
          }, (TT => !1))), TT.data.push(Array.from({
            length: yT
          }, (TT => !1)));
          const rT = dT.Border;
          TT.types.forEach((TT => {
            for (let NT = 0; NT < wT; NT++) TT.unshift(rT), TT.push(rT)
          }));
          for (let dT = 0; dT < wT; dT++) TT.types.unshift(Array.from({
            length: yT
          }, (TT => rT))), TT.types.push(Array.from({
            length: yT
          }, (TT => rT)));
          return TT
        }({
          version: DT.version,
          maskPattern: DT.mask,
          size: DT.size,
          data: DT.modules,
          types: DT.types
        }, BT);
      return wT?.invert && (MT.data = MT.data.map((TT => TT.map((TT => !TT))))), wT?.onEncoded?.(MT), MT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);