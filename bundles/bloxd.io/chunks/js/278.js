export const id = 278;
export const ids = [277, 278];
export const modules = {
  38441: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => ow
    });
    var Fw = Uw(5363),
      Dw = Uw(1527),
      uw = Uw(5399),
      jw = Uw(1943),
      pw = Uw(1428);

    function ow(ww) {
      let {
        text: Pw,
        shareLabel: Uw
      } = ww;
      const {
        t: ow
      } = (0, Dw.F)(), [Lw, Kw] = (0, uw.h)(), tw = void 0 !== Uw && (0, uw.b)();
      return (0, pw.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, pw.jsx)("div", {
          className: "CopyTextRowText",
          children: Pw
        }), (0, pw.jsx)(jw.g, {
          className: "CopyTextRowButton",
          onClick: () => {
            tw ? (0, uw.e)(Pw, {
              useShareSheet: !0,
              onOutcome: ww => {
                "copied" === ww && Kw()
              }
            }) : ((0, Fw.g)(Pw).catch((ww => {
              console.error("Failed to copy text:", ww)
            })), Kw())
          },
          disabled: Lw,
          children: Lw ? ow("general:copied") : tw ? Uw : ow("general:copy")
        })]
      })
    }
  },
  39090: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      DevPhoneTestOverlay: () => Zw
    });
    var Fw = Uw(76),
      Dw = Uw(38142),
      uw = Uw(900),
      jw = Uw(417),
      pw = Uw(38441),
      ow = Uw(6024),
      Lw = Uw(1632),
      Kw = Uw(6040),
      tw = Uw(6047),
      ew = Uw(1428);
    const Qw = "DevPhoneTest";

    function hw() {
      const [ww, Pw] = (0, Fw.useState)((() => {
        if ((0, tw.k)(window.location.hostname, (0, Kw.n)())) return window.location.href;
        const ww = (0, Kw.t)();
        return null !== ww ? (0, tw.q)(window.location.href, ww) : void 0
      }));
      return (0, Fw.useEffect)((() => {
        if (void 0 !== ww) return;
        let Uw = !0;
        return async function() {
          if ((0, uw.s)(jw.c.localDomain)) return jw.c.localDomain;
          try {
            const ww = await fetch(uw.e, {
                cache: "no-store"
              }),
              {
                addresses: Pw
              } = await ww.json();
            return Array.isArray(Pw) && "string" === typeof Pw[0] ? Pw[0] : null
          } catch (ww) {
            return console.warn("The dev server gave no LAN address for the phone link", ww), null
          }
        }().then((ww => {
          Uw && Pw((0, tw.m)(window.location.href, ww, (0, Kw.n)()))
        })), () => {
          Uw = !1
        }
      }), [ww]), ww
    }

    function Ew(ww) {
      let {
        text: Pw
      } = ww;
      const {
        data: Uw,
        size: uw
      } = (0, Fw.useMemo)((() => (0, Dw.encode)(Pw, {
        ecc: "M",
        border: 4
      })), [Pw]), jw = Uw.flatMap(((ww, Pw) => ww.map(((ww, Uw) => ww ? `M${Uw} ${Pw}h1v1h-1z` : "")))).join("");
      return (0, ew.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${uw} ${uw}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": Pw,
        children: [(0, ew.jsx)("rect", {
          width: uw,
          height: uw,
          fill: "white"
        }), (0, ew.jsx)("path", {
          d: jw,
          fill: "black"
        })]
      })
    }

    function Zw(ww) {
      let {
        onDismiss: Pw
      } = ww;
      const Uw = hw(),
        Dw = (0, Fw.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, ow.c)("skipped"), (0, Fw.useEffect)((() => ((0, Lw.y)(Qw, {
        overridesPause: !0
      }), () => {
        (0, Lw.w)(Qw)
      })), []);
      return (0, ew.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, ew.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, ew.jsx)("span", {
            onClick: () => {
              const ww = performance.now();
              Dw.current = {
                run: (0, tw.j)(Dw.current.run, Dw.current.at, ww),
                at: ww
              }, Dw.current.run >= tw.c && ((0, Kw.c)(), Pw())
            },
            children: "p"
          }), "hone"]
        }), null === Uw && (0, ew.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== Uw && void 0 !== Uw && (0, ew.jsxs)(ew.Fragment, {
          children: [(0, ew.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, ew.jsx)(Ew, {
            text: Uw
          }), (0, ew.jsx)(pw.b, {
            text: Uw,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  38142: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      encode: () => iw
    });
    var Fw = (ww => (ww[ww.Border = -1] = "Border", ww[ww.Data = 0] = "Data", ww[ww.Function = 1] = "Function", ww[ww.Position = 2] = "Position", ww[ww.Timing = 3] = "Timing", ww[ww.Alignment = 4] = "Alignment", ww))(Fw || {});
    const Dw = [1, 0],
      uw = [2, 3],
      jw = [3, 2],
      pw = {
        L: [0, 1],
        M: Dw,
        Q: uw,
        H: jw
      },
      ow = /^\d*$/,
      Lw = /^[A-Z0-9 $%*+./:-]*$/,
      Kw = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      tw = 1,
      ew = 40,
      Qw = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      hw = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class Ew {
      constructor(ww, Pw, Uw, Fw) {
        if (this.version = ww, this.ecc = Pw, ww < tw || ww > ew) throw new RangeError("Version value out of range");
        if (Fw < -1 || Fw > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * ww + 17;
        const Dw = Array.from({
          length: this.size
        }).fill(!1);
        for (let jw = 0; jw < this.size; jw++) this.modules.push(Dw.slice()), this.types.push(Dw.map((() => 0)));
        this.drawFunctionPatterns();
        const uw = this.addEccAndInterleave(Uw);
        if (this.drawCodewords(uw), -1 === Fw) {
          let ww = 1e9;
          for (let Pw = 0; Pw < 8; Pw++) {
            this.applyMask(Pw), this.drawFormatBits(Pw);
            const Uw = this.getPenaltyScore();
            Uw < ww && (Fw = Pw, ww = Uw), this.applyMask(Pw)
          }
        }
        this.mask = Fw, this.applyMask(Fw), this.drawFormatBits(Fw)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(ww, Pw) {
        return ww >= 0 && ww < this.size && Pw >= 0 && Pw < this.size && this.modules[Pw][ww]
      }
      drawFunctionPatterns() {
        for (let Uw = 0; Uw < this.size; Uw++) this.setFunctionModule(6, Uw, Uw % 2 === 0, Fw.Timing), this.setFunctionModule(Uw, 6, Uw % 2 === 0, Fw.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const ww = this.getAlignmentPatternPositions(),
          Pw = ww.length;
        for (let Uw = 0; Uw < Pw; Uw++)
          for (let Fw = 0; Fw < Pw; Fw++) 0 === Uw && 0 === Fw || 0 === Uw && Fw === Pw - 1 || Uw === Pw - 1 && 0 === Fw || this.drawAlignmentPattern(ww[Uw], ww[Fw]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(ww) {
        const Pw = this.ecc[1] << 3 | ww;
        let Uw = Pw;
        for (let Dw = 0; Dw < 10; Dw++) Uw = Uw << 1 ^ 1335 * (Uw >>> 9);
        const Fw = 21522 ^ (Pw << 10 | Uw);
        for (let Dw = 0; Dw <= 5; Dw++) this.setFunctionModule(8, Dw, gw(Fw, Dw));
        this.setFunctionModule(8, 7, gw(Fw, 6)), this.setFunctionModule(8, 8, gw(Fw, 7)), this.setFunctionModule(7, 8, gw(Fw, 8));
        for (let Dw = 9; Dw < 15; Dw++) this.setFunctionModule(14 - Dw, 8, gw(Fw, Dw));
        for (let Dw = 0; Dw < 8; Dw++) this.setFunctionModule(this.size - 1 - Dw, 8, gw(Fw, Dw));
        for (let Dw = 8; Dw < 15; Dw++) this.setFunctionModule(8, this.size - 15 + Dw, gw(Fw, Dw));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let ww = this.version;
        for (let Uw = 0; Uw < 12; Uw++) ww = ww << 1 ^ 7973 * (ww >>> 11);
        const Pw = this.version << 12 | ww;
        for (let Uw = 0; Uw < 18; Uw++) {
          const ww = gw(Pw, Uw),
            Fw = this.size - 11 + Uw % 3,
            Dw = Math.floor(Uw / 3);
          this.setFunctionModule(Fw, Dw, ww), this.setFunctionModule(Dw, Fw, ww)
        }
      }
      drawFinderPattern(ww, Pw) {
        for (let Uw = -4; Uw <= 4; Uw++)
          for (let Dw = -4; Dw <= 4; Dw++) {
            const uw = Math.max(Math.abs(Dw), Math.abs(Uw)),
              jw = ww + Dw,
              pw = Pw + Uw;
            jw >= 0 && jw < this.size && pw >= 0 && pw < this.size && this.setFunctionModule(jw, pw, 2 !== uw && 4 !== uw, Fw.Position)
          }
      }
      drawAlignmentPattern(ww, Pw) {
        for (let Uw = -2; Uw <= 2; Uw++)
          for (let Dw = -2; Dw <= 2; Dw++) this.setFunctionModule(ww + Dw, Pw + Uw, 1 !== Math.max(Math.abs(Dw), Math.abs(Uw)), Fw.Alignment)
      }
      setFunctionModule(ww, Pw, Uw) {
        let Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Fw.Function;
        this.modules[Pw][ww] = Uw, this.types[Pw][ww] = Dw
      }
      addEccAndInterleave(ww) {
        const Pw = this.version,
          Uw = this.ecc;
        if (ww.length !== zw(Pw, Uw)) throw new RangeError("Invalid argument");
        const Fw = hw[Uw[0]][Pw],
          Dw = Qw[Uw[0]][Pw],
          uw = Math.floor(Bw(Pw) / 8),
          jw = Fw - uw % Fw,
          pw = Math.floor(uw / Fw),
          ow = [],
          Lw = function(ww) {
            if (ww < 1 || ww > 255) throw new RangeError("Degree out of range");
            const Pw = [];
            for (let Fw = 0; Fw < ww - 1; Fw++) Pw.push(0);
            Pw.push(1);
            let Uw = 1;
            for (let Fw = 0; Fw < ww; Fw++) {
              for (let ww = 0; ww < Pw.length; ww++) Pw[ww] = Sw(Pw[ww], Uw), ww + 1 < Pw.length && (Pw[ww] ^= Pw[ww + 1]);
              Uw = Sw(Uw, 2)
            }
            return Pw
          }(Dw);
        for (let tw = 0, ew = 0; tw < Fw; tw++) {
          const Pw = ww.slice(ew, ew + pw - Dw + (tw < jw ? 0 : 1));
          ew += Pw.length;
          const Uw = Yw(Pw, Lw);
          tw < jw && Pw.push(0), ow.push(Pw.concat(Uw))
        }
        const Kw = [];
        for (let tw = 0; tw < ow[0].length; tw++) ow.forEach(((ww, Pw) => {
          (tw !== pw - Dw || Pw >= jw) && Kw.push(ww[tw])
        }));
        return Kw
      }
      drawCodewords(ww) {
        if (ww.length !== Math.floor(Bw(this.version) / 8)) throw new RangeError("Invalid argument");
        let Pw = 0;
        for (let Uw = this.size - 1; Uw >= 1; Uw -= 2) {
          6 === Uw && (Uw = 5);
          for (let Fw = 0; Fw < this.size; Fw++)
            for (let Dw = 0; Dw < 2; Dw++) {
              const uw = Uw - Dw,
                jw = 0 === (Uw + 1 & 2) ? this.size - 1 - Fw : Fw;
              !this.types[jw][uw] && Pw < 8 * ww.length && (this.modules[jw][uw] = gw(ww[Pw >>> 3], 7 - (7 & Pw)), Pw++)
            }
        }
      }
      applyMask(ww) {
        if (ww < 0 || ww > 7) throw new RangeError("Mask value out of range");
        for (let Pw = 0; Pw < this.size; Pw++)
          for (let Uw = 0; Uw < this.size; Uw++) {
            let Fw;
            switch (ww) {
              case 0:
                Fw = (Uw + Pw) % 2 === 0;
                break;
              case 1:
                Fw = Pw % 2 === 0;
                break;
              case 2:
                Fw = Uw % 3 === 0;
                break;
              case 3:
                Fw = (Uw + Pw) % 3 === 0;
                break;
              case 4:
                Fw = (Math.floor(Uw / 3) + Math.floor(Pw / 2)) % 2 === 0;
                break;
              case 5:
                Fw = Uw * Pw % 2 + Uw * Pw % 3 === 0;
                break;
              case 6:
                Fw = (Uw * Pw % 2 + Uw * Pw % 3) % 2 === 0;
                break;
              case 7:
                Fw = ((Uw + Pw) % 2 + Uw * Pw % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[Pw][Uw] && Fw && (this.modules[Pw][Uw] = !this.modules[Pw][Uw])
          }
      }
      getPenaltyScore() {
        let ww = 0;
        for (let Fw = 0; Fw < this.size; Fw++) {
          let Pw = !1,
            Uw = 0;
          const Dw = [0, 0, 0, 0, 0, 0, 0];
          for (let uw = 0; uw < this.size; uw++) this.modules[Fw][uw] === Pw ? (Uw++, 5 === Uw ? ww += 3 : Uw > 5 && ww++) : (this.finderPenaltyAddHistory(Uw, Dw), Pw || (ww += 40 * this.finderPenaltyCountPatterns(Dw)), Pw = this.modules[Fw][uw], Uw = 1);
          ww += 40 * this.finderPenaltyTerminateAndCount(Pw, Uw, Dw)
        }
        for (let Fw = 0; Fw < this.size; Fw++) {
          let Pw = !1,
            Uw = 0;
          const Dw = [0, 0, 0, 0, 0, 0, 0];
          for (let uw = 0; uw < this.size; uw++) this.modules[uw][Fw] === Pw ? (Uw++, 5 === Uw ? ww += 3 : Uw > 5 && ww++) : (this.finderPenaltyAddHistory(Uw, Dw), Pw || (ww += 40 * this.finderPenaltyCountPatterns(Dw)), Pw = this.modules[uw][Fw], Uw = 1);
          ww += 40 * this.finderPenaltyTerminateAndCount(Pw, Uw, Dw)
        }
        for (let Fw = 0; Fw < this.size - 1; Fw++)
          for (let Pw = 0; Pw < this.size - 1; Pw++) {
            const Uw = this.modules[Fw][Pw];
            Uw === this.modules[Fw][Pw + 1] && Uw === this.modules[Fw + 1][Pw] && Uw === this.modules[Fw + 1][Pw + 1] && (ww += 3)
          }
        let Pw = 0;
        for (const Fw of this.modules) Pw = Fw.reduce(((ww, Pw) => ww + (Pw ? 1 : 0)), Pw);
        const Uw = this.size * this.size;
        return ww += 10 * (Math.ceil(Math.abs(20 * Pw - 10 * Uw) / Uw) - 1), ww
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const ww = Math.floor(this.version / 7) + 2,
            Pw = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * ww - 2)),
            Uw = [6];
          for (let Fw = this.size - 7; Uw.length < ww; Fw -= Pw) Uw.splice(1, 0, Fw);
          return Uw
        }
      }
      finderPenaltyCountPatterns(ww) {
        const Pw = ww[1],
          Uw = Pw > 0 && ww[2] === Pw && ww[3] === 3 * Pw && ww[4] === Pw && ww[5] === Pw;
        return (Uw && ww[0] >= 4 * Pw && ww[6] >= Pw ? 1 : 0) + (Uw && ww[6] >= 4 * Pw && ww[0] >= Pw ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(ww, Pw, Uw) {
        return ww && (this.finderPenaltyAddHistory(Pw, Uw), Pw = 0), Pw += this.size, this.finderPenaltyAddHistory(Pw, Uw), this.finderPenaltyCountPatterns(Uw)
      }
      finderPenaltyAddHistory(ww, Pw) {
        0 === Pw[0] && (ww += this.size), Pw.pop(), Pw.unshift(ww)
      }
    }

    function Zw(ww, Pw, Uw) {
      if (Pw < 0 || Pw > 31 || ww >>> Pw !== 0) throw new RangeError("Value out of range");
      for (let Fw = Pw - 1; Fw >= 0; Fw--) Uw.push(ww >>> Fw & 1)
    }

    function gw(ww, Pw) {
      return 0 !== (ww >>> Pw & 1)
    }
    class Ww {
      constructor(ww, Pw, Uw) {
        if (this.mode = ww, this.numChars = Pw, this.bitData = Uw, Pw < 0) throw new RangeError("Invalid argument");
        this.bitData = Uw.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const nw = [1, 10, 12, 14],
      sw = [2, 9, 11, 13],
      aw = [4, 8, 16, 16];

    function Aw(ww, Pw) {
      return ww[Math.floor((Pw + 7) / 17) + 1]
    }

    function lw(ww) {
      const Pw = [];
      for (const Uw of ww) Zw(Uw, 8, Pw);
      return new Ww(aw, ww.length, Pw)
    }

    function dw(ww) {
      if (!qw(ww)) throw new RangeError("String contains non-numeric characters");
      const Pw = [];
      for (let Uw = 0; Uw < ww.length;) {
        const Fw = Math.min(ww.length - Uw, 3);
        Zw(Number.parseInt(ww.substring(Uw, Uw + Fw), 10), 3 * Fw + 1, Pw), Uw += Fw
      }
      return new Ww(nw, ww.length, Pw)
    }

    function Hw(ww) {
      if (!Mw(ww)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const Pw = [];
      let Uw;
      for (Uw = 0; Uw + 2 <= ww.length; Uw += 2) {
        let Fw = 45 * Kw.indexOf(ww.charAt(Uw));
        Fw += Kw.indexOf(ww.charAt(Uw + 1)), Zw(Fw, 11, Pw)
      }
      return Uw < ww.length && Zw(Kw.indexOf(ww.charAt(Uw)), 6, Pw), new Ww(sw, ww.length, Pw)
    }

    function qw(ww) {
      return ow.test(ww)
    }

    function Mw(ww) {
      return Lw.test(ww)
    }

    function mw(ww, Pw) {
      let Uw = 0;
      for (const Fw of ww) {
        const ww = Aw(Fw.mode, Pw);
        if (Fw.numChars >= 1 << ww) return Number.POSITIVE_INFINITY;
        Uw += 4 + ww + Fw.bitData.length
      }
      return Uw
    }

    function fw(ww) {
      ww = encodeURI(ww);
      const Pw = [];
      for (let Uw = 0; Uw < ww.length; Uw++) "%" !== ww.charAt(Uw) ? Pw.push(ww.charCodeAt(Uw)) : (Pw.push(Number.parseInt(ww.substring(Uw + 1, Uw + 3), 16)), Uw += 2);
      return Pw
    }

    function Bw(ww) {
      if (ww < tw || ww > ew) throw new RangeError("Version number out of range");
      let Pw = (16 * ww + 128) * ww + 64;
      if (ww >= 2) {
        const Uw = Math.floor(ww / 7) + 2;
        Pw -= (25 * Uw - 10) * Uw - 55, ww >= 7 && (Pw -= 36)
      }
      return Pw
    }

    function zw(ww, Pw) {
      return Math.floor(Bw(ww) / 8) - Qw[Pw[0]][ww] * hw[Pw[0]][ww]
    }

    function Yw(ww, Pw) {
      const Uw = Pw.map((ww => 0));
      for (const Fw of ww) {
        const ww = Fw ^ Uw.shift();
        Uw.push(0), Pw.forEach(((Pw, Fw) => Uw[Fw] ^= Sw(Pw, ww)))
      }
      return Uw
    }

    function Sw(ww, Pw) {
      if (ww >>> 8 !== 0 || Pw >>> 8 !== 0) throw new RangeError("Byte out of range");
      let Uw = 0;
      for (let Fw = 7; Fw >= 0; Fw--) Uw = Uw << 1 ^ 285 * (Uw >>> 7), Uw ^= (Pw >>> Fw & 1) * ww;
      return Uw
    }

    function iw(ww, Pw) {
      const {
        ecc: Uw = "L",
        boostEcc: ow = !1,
        minVersion: Lw = 1,
        maxVersion: Kw = 40,
        maskPattern: Qw = -1,
        border: hw = 1
      } = Pw || {}, gw = "string" === typeof ww ? "" === (Ww = ww) ? [] : qw(Ww) ? [dw(Ww)] : Mw(Ww) ? [Hw(Ww)] : [lw(fw(Ww))] : Array.isArray(ww) ? [lw(ww)] : void 0;
      var Ww;
      if (!gw) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof ww);
      const nw = function(ww, Pw) {
          let Uw, Fw, pw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            ow = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            Lw = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            Kw = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(tw <= pw && pw <= ow && ow <= ew) || Lw < -1 || Lw > 7) throw new RangeError("Invalid value");
          for (Uw = pw;; Uw++) {
            const Dw = 8 * zw(Uw, Pw),
              uw = mw(ww, Uw);
            if (uw <= Dw) {
              Fw = uw;
              break
            }
            if (Uw >= ow) throw new RangeError("Data too long")
          }
          for (const tw of [Dw, uw, jw]) Kw && Fw <= 8 * zw(Uw, tw) && (Pw = tw);
          const Qw = [];
          for (const Dw of ww) {
            Zw(Dw.mode[0], 4, Qw), Zw(Dw.numChars, Aw(Dw.mode, Uw), Qw);
            for (const ww of Dw.getData()) Qw.push(ww)
          }
          const hw = 8 * zw(Uw, Pw);
          Zw(0, Math.min(4, hw - Qw.length), Qw), Zw(0, (8 - Qw.length % 8) % 8, Qw);
          for (let Dw = 236; Qw.length < hw; Dw ^= 253) Zw(Dw, 8, Qw);
          const gw = Array.from({
            length: Math.ceil(Qw.length / 8)
          }, (() => 0));
          return Qw.forEach(((ww, Pw) => gw[Pw >>> 3] |= ww << 7 - (7 & Pw))), new Ew(Uw, Pw, gw, Lw)
        }(gw, pw[Uw], Lw, Kw, Qw, ow),
        sw = function(ww) {
          let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!Pw) return ww;
          const {
            size: Uw
          } = ww, Dw = Uw + 2 * Pw;
          ww.size = Dw, ww.data.forEach((ww => {
            for (let Uw = 0; Uw < Pw; Uw++) ww.unshift(!1), ww.push(!1)
          }));
          for (let Fw = 0; Fw < Pw; Fw++) ww.data.unshift(Array.from({
            length: Dw
          }, (ww => !1))), ww.data.push(Array.from({
            length: Dw
          }, (ww => !1)));
          const uw = Fw.Border;
          ww.types.forEach((ww => {
            for (let Uw = 0; Uw < Pw; Uw++) ww.unshift(uw), ww.push(uw)
          }));
          for (let Fw = 0; Fw < Pw; Fw++) ww.types.unshift(Array.from({
            length: Dw
          }, (ww => uw))), ww.types.push(Array.from({
            length: Dw
          }, (ww => uw)));
          return ww
        }({
          version: nw.version,
          maskPattern: nw.mask,
          size: nw.size,
          data: nw.modules,
          types: nw.types
        }, hw);
      return Pw?.invert && (sw.data = sw.data.map((ww => ww.map((ww => !ww))))), Pw?.onEncoded?.(sw), sw
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);