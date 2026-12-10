export const id = 241;
export const ids = [240, 241];
export const modules = {
  37246: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Rr
    });
    var mr = or(4904),
      xr = or(1329),
      Vr = or(4936),
      Zr = or(1733),
      dr = or(1425);

    function Rr(rr) {
      let {
        text: Wr,
        shareLabel: or
      } = rr;
      const {
        t: Rr
      } = (0, xr.v)(), [gr, Xr] = (0, Vr.j)(), nr = void 0 !== or && (0, Vr.c)();
      return (0, dr.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, dr.jsx)("div", {
          className: "CopyTextRowText",
          children: Wr
        }), (0, dr.jsx)(Zr.e, {
          className: "CopyTextRowButton",
          onClick: () => {
            nr ? (0, Vr.f)(Wr, {
              useShareSheet: !0,
              onOutcome: rr => {
                "copied" === rr && Xr()
              }
            }) : ((0, mr.f)(Wr).catch((rr => {
              console.error("Failed to copy text:", rr)
            })), Xr())
          },
          disabled: gr,
          children: gr ? Rr("general:copied") : nr ? or : Rr("general:copy")
        })]
      })
    }
  },
  37600: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      DevPhoneTestOverlay: () => Ur
    });
    var mr = or(68),
      xr = or(37111),
      Vr = or(815),
      Zr = or(380),
      dr = or(37246),
      Rr = or(5468),
      gr = or(1432),
      Xr = or(5494),
      nr = or(5499),
      Sr = or(1425);
    const Er = "DevPhoneTest";

    function Br() {
      const [rr, Wr] = (0, mr.useState)((() => {
        if ((0, nr.g)(window.location.hostname, (0, Xr.j)())) return window.location.href;
        const rr = (0, Xr.q)();
        return null !== rr ? (0, nr.n)(window.location.href, rr) : void 0
      }));
      return (0, mr.useEffect)((() => {
        if (void 0 !== rr) return;
        let or = !0;
        return async function() {
          if ((0, Vr.o)(Zr.d.localDomain)) return Zr.d.localDomain;
          try {
            const rr = await fetch(Vr.e, {
                cache: "no-store"
              }),
              {
                addresses: Wr
              } = await rr.json();
            return Array.isArray(Wr) && "string" === typeof Wr[0] ? Wr[0] : null
          } catch (rr) {
            return console.warn("The dev server gave no LAN address for the phone link", rr), null
          }
        }().then((rr => {
          or && Wr((0, nr.i)(window.location.href, rr, (0, Xr.j)()))
        })), () => {
          or = !1
        }
      }), [rr]), rr
    }

    function Nr(rr) {
      let {
        text: Wr
      } = rr;
      const {
        data: or,
        size: Vr
      } = (0, mr.useMemo)((() => (0, xr.encode)(Wr, {
        ecc: "M",
        border: 4
      })), [Wr]), Zr = or.flatMap(((rr, Wr) => rr.map(((rr, or) => rr ? `M${or} ${Wr}h1v1h-1z` : "")))).join("");
      return (0, Sr.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${Vr} ${Vr}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": Wr,
        children: [(0, Sr.jsx)("rect", {
          width: Vr,
          height: Vr,
          fill: "white"
        }), (0, Sr.jsx)("path", {
          d: Zr,
          fill: "black"
        })]
      })
    }

    function Ur(rr) {
      let {
        onDismiss: Wr
      } = rr;
      const or = Br(),
        xr = (0, mr.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, Rr.f)("skipped"), (0, mr.useEffect)((() => ((0, gr.u)(Er, {
        overridesPause: !0
      }), () => {
        (0, gr.t)(Er)
      })), []);
      return (0, Sr.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, Sr.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, Sr.jsx)("span", {
            onClick: () => {
              const rr = performance.now();
              xr.current = {
                run: (0, nr.f)(xr.current.run, xr.current.at, rr),
                at: rr
              }, xr.current.run >= nr.d && ((0, Xr.c)(), Wr())
            },
            children: "p"
          }), "hone"]
        }), null === or && (0, Sr.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== or && void 0 !== or && (0, Sr.jsxs)(Sr.Fragment, {
          children: [(0, Sr.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, Sr.jsx)(Nr, {
            text: or
          }), (0, Sr.jsx)(dr.e, {
            text: or,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  37111: (rr, Wr, or) => {
    or.d(Wr, {
      encode: () => br
    });
    var mr = (rr => (rr[rr.Border = -1] = "Border", rr[rr.Data = 0] = "Data", rr[rr.Function = 1] = "Function", rr[rr.Position = 2] = "Position", rr[rr.Timing = 3] = "Timing", rr[rr.Alignment = 4] = "Alignment", rr))(mr || {});
    const xr = [1, 0],
      Vr = [2, 3],
      Zr = [3, 2],
      dr = {
        L: [0, 1],
        M: xr,
        Q: Vr,
        H: Zr
      },
      Rr = /^\d*$/,
      gr = /^[A-Z0-9 $%*+./:-]*$/,
      Xr = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      nr = 1,
      Sr = 40,
      Er = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      Br = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class Nr {
      constructor(rr, Wr, or, mr) {
        if (this.version = rr, this.ecc = Wr, rr < nr || rr > Sr) throw new RangeError("Version value out of range");
        if (mr < -1 || mr > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * rr + 17;
        const xr = Array.from({
          length: this.size
        }).fill(!1);
        for (let Zr = 0; Zr < this.size; Zr++) this.modules.push(xr.slice()), this.types.push(xr.map((() => 0)));
        this.drawFunctionPatterns();
        const Vr = this.addEccAndInterleave(or);
        if (this.drawCodewords(Vr), -1 === mr) {
          let rr = 1e9;
          for (let Wr = 0; Wr < 8; Wr++) {
            this.applyMask(Wr), this.drawFormatBits(Wr);
            const or = this.getPenaltyScore();
            or < rr && (mr = Wr, rr = or), this.applyMask(Wr)
          }
        }
        this.mask = mr, this.applyMask(mr), this.drawFormatBits(mr)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(rr, Wr) {
        return rr >= 0 && rr < this.size && Wr >= 0 && Wr < this.size && this.modules[Wr][rr]
      }
      drawFunctionPatterns() {
        for (let or = 0; or < this.size; or++) this.setFunctionModule(6, or, or % 2 === 0, mr.Timing), this.setFunctionModule(or, 6, or % 2 === 0, mr.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const rr = this.getAlignmentPatternPositions(),
          Wr = rr.length;
        for (let or = 0; or < Wr; or++)
          for (let mr = 0; mr < Wr; mr++) 0 === or && 0 === mr || 0 === or && mr === Wr - 1 || or === Wr - 1 && 0 === mr || this.drawAlignmentPattern(rr[or], rr[mr]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(rr) {
        const Wr = this.ecc[1] << 3 | rr;
        let or = Wr;
        for (let xr = 0; xr < 10; xr++) or = or << 1 ^ 1335 * (or >>> 9);
        const mr = 21522 ^ (Wr << 10 | or);
        for (let xr = 0; xr <= 5; xr++) this.setFunctionModule(8, xr, zr(mr, xr));
        this.setFunctionModule(8, 7, zr(mr, 6)), this.setFunctionModule(8, 8, zr(mr, 7)), this.setFunctionModule(7, 8, zr(mr, 8));
        for (let xr = 9; xr < 15; xr++) this.setFunctionModule(14 - xr, 8, zr(mr, xr));
        for (let xr = 0; xr < 8; xr++) this.setFunctionModule(this.size - 1 - xr, 8, zr(mr, xr));
        for (let xr = 8; xr < 15; xr++) this.setFunctionModule(8, this.size - 15 + xr, zr(mr, xr));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let rr = this.version;
        for (let or = 0; or < 12; or++) rr = rr << 1 ^ 7973 * (rr >>> 11);
        const Wr = this.version << 12 | rr;
        for (let or = 0; or < 18; or++) {
          const rr = zr(Wr, or),
            mr = this.size - 11 + or % 3,
            xr = Math.floor(or / 3);
          this.setFunctionModule(mr, xr, rr), this.setFunctionModule(xr, mr, rr)
        }
      }
      drawFinderPattern(rr, Wr) {
        for (let or = -4; or <= 4; or++)
          for (let xr = -4; xr <= 4; xr++) {
            const Vr = Math.max(Math.abs(xr), Math.abs(or)),
              Zr = rr + xr,
              dr = Wr + or;
            Zr >= 0 && Zr < this.size && dr >= 0 && dr < this.size && this.setFunctionModule(Zr, dr, 2 !== Vr && 4 !== Vr, mr.Position)
          }
      }
      drawAlignmentPattern(rr, Wr) {
        for (let or = -2; or <= 2; or++)
          for (let xr = -2; xr <= 2; xr++) this.setFunctionModule(rr + xr, Wr + or, 1 !== Math.max(Math.abs(xr), Math.abs(or)), mr.Alignment)
      }
      setFunctionModule(rr, Wr, or) {
        let xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : mr.Function;
        this.modules[Wr][rr] = or, this.types[Wr][rr] = xr
      }
      addEccAndInterleave(rr) {
        const Wr = this.version,
          or = this.ecc;
        if (rr.length !== kr(Wr, or)) throw new RangeError("Invalid argument");
        const mr = Br[or[0]][Wr],
          xr = Er[or[0]][Wr],
          Vr = Math.floor(Or(Wr) / 8),
          Zr = mr - Vr % mr,
          dr = Math.floor(Vr / mr),
          Rr = [],
          gr = function(rr) {
            if (rr < 1 || rr > 255) throw new RangeError("Degree out of range");
            const Wr = [];
            for (let mr = 0; mr < rr - 1; mr++) Wr.push(0);
            Wr.push(1);
            let or = 1;
            for (let mr = 0; mr < rr; mr++) {
              for (let rr = 0; rr < Wr.length; rr++) Wr[rr] = cr(Wr[rr], or), rr + 1 < Wr.length && (Wr[rr] ^= Wr[rr + 1]);
              or = cr(or, 2)
            }
            return Wr
          }(xr);
        for (let nr = 0, Sr = 0; nr < mr; nr++) {
          const Wr = rr.slice(Sr, Sr + dr - xr + (nr < Zr ? 0 : 1));
          Sr += Wr.length;
          const or = hr(Wr, gr);
          nr < Zr && Wr.push(0), Rr.push(Wr.concat(or))
        }
        const Xr = [];
        for (let nr = 0; nr < Rr[0].length; nr++) Rr.forEach(((rr, Wr) => {
          (nr !== dr - xr || Wr >= Zr) && Xr.push(rr[nr])
        }));
        return Xr
      }
      drawCodewords(rr) {
        if (rr.length !== Math.floor(Or(this.version) / 8)) throw new RangeError("Invalid argument");
        let Wr = 0;
        for (let or = this.size - 1; or >= 1; or -= 2) {
          6 === or && (or = 5);
          for (let mr = 0; mr < this.size; mr++)
            for (let xr = 0; xr < 2; xr++) {
              const Vr = or - xr,
                Zr = 0 === (or + 1 & 2) ? this.size - 1 - mr : mr;
              !this.types[Zr][Vr] && Wr < 8 * rr.length && (this.modules[Zr][Vr] = zr(rr[Wr >>> 3], 7 - (7 & Wr)), Wr++)
            }
        }
      }
      applyMask(rr) {
        if (rr < 0 || rr > 7) throw new RangeError("Mask value out of range");
        for (let Wr = 0; Wr < this.size; Wr++)
          for (let or = 0; or < this.size; or++) {
            let mr;
            switch (rr) {
              case 0:
                mr = (or + Wr) % 2 === 0;
                break;
              case 1:
                mr = Wr % 2 === 0;
                break;
              case 2:
                mr = or % 3 === 0;
                break;
              case 3:
                mr = (or + Wr) % 3 === 0;
                break;
              case 4:
                mr = (Math.floor(or / 3) + Math.floor(Wr / 2)) % 2 === 0;
                break;
              case 5:
                mr = or * Wr % 2 + or * Wr % 3 === 0;
                break;
              case 6:
                mr = (or * Wr % 2 + or * Wr % 3) % 2 === 0;
                break;
              case 7:
                mr = ((or + Wr) % 2 + or * Wr % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[Wr][or] && mr && (this.modules[Wr][or] = !this.modules[Wr][or])
          }
      }
      getPenaltyScore() {
        let rr = 0;
        for (let mr = 0; mr < this.size; mr++) {
          let Wr = !1,
            or = 0;
          const xr = [0, 0, 0, 0, 0, 0, 0];
          for (let Vr = 0; Vr < this.size; Vr++) this.modules[mr][Vr] === Wr ? (or++, 5 === or ? rr += 3 : or > 5 && rr++) : (this.finderPenaltyAddHistory(or, xr), Wr || (rr += 40 * this.finderPenaltyCountPatterns(xr)), Wr = this.modules[mr][Vr], or = 1);
          rr += 40 * this.finderPenaltyTerminateAndCount(Wr, or, xr)
        }
        for (let mr = 0; mr < this.size; mr++) {
          let Wr = !1,
            or = 0;
          const xr = [0, 0, 0, 0, 0, 0, 0];
          for (let Vr = 0; Vr < this.size; Vr++) this.modules[Vr][mr] === Wr ? (or++, 5 === or ? rr += 3 : or > 5 && rr++) : (this.finderPenaltyAddHistory(or, xr), Wr || (rr += 40 * this.finderPenaltyCountPatterns(xr)), Wr = this.modules[Vr][mr], or = 1);
          rr += 40 * this.finderPenaltyTerminateAndCount(Wr, or, xr)
        }
        for (let mr = 0; mr < this.size - 1; mr++)
          for (let Wr = 0; Wr < this.size - 1; Wr++) {
            const or = this.modules[mr][Wr];
            or === this.modules[mr][Wr + 1] && or === this.modules[mr + 1][Wr] && or === this.modules[mr + 1][Wr + 1] && (rr += 3)
          }
        let Wr = 0;
        for (const mr of this.modules) Wr = mr.reduce(((rr, Wr) => rr + (Wr ? 1 : 0)), Wr);
        const or = this.size * this.size;
        return rr += 10 * (Math.ceil(Math.abs(20 * Wr - 10 * or) / or) - 1), rr
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const rr = Math.floor(this.version / 7) + 2,
            Wr = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * rr - 2)),
            or = [6];
          for (let mr = this.size - 7; or.length < rr; mr -= Wr) or.splice(1, 0, mr);
          return or
        }
      }
      finderPenaltyCountPatterns(rr) {
        const Wr = rr[1],
          or = Wr > 0 && rr[2] === Wr && rr[3] === 3 * Wr && rr[4] === Wr && rr[5] === Wr;
        return (or && rr[0] >= 4 * Wr && rr[6] >= Wr ? 1 : 0) + (or && rr[6] >= 4 * Wr && rr[0] >= Wr ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(rr, Wr, or) {
        return rr && (this.finderPenaltyAddHistory(Wr, or), Wr = 0), Wr += this.size, this.finderPenaltyAddHistory(Wr, or), this.finderPenaltyCountPatterns(or)
      }
      finderPenaltyAddHistory(rr, Wr) {
        0 === Wr[0] && (rr += this.size), Wr.pop(), Wr.unshift(rr)
      }
    }

    function Ur(rr, Wr, or) {
      if (Wr < 0 || Wr > 31 || rr >>> Wr !== 0) throw new RangeError("Value out of range");
      for (let mr = Wr - 1; mr >= 0; mr--) or.push(rr >>> mr & 1)
    }

    function zr(rr, Wr) {
      return 0 !== (rr >>> Wr & 1)
    }
    class Dr {
      constructor(rr, Wr, or) {
        if (this.mode = rr, this.numChars = Wr, this.bitData = or, Wr < 0) throw new RangeError("Invalid argument");
        this.bitData = or.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const pr = [1, 10, 12, 14],
      Kr = [2, 9, 11, 13],
      Lr = [4, 8, 16, 16];

    function lr(rr, Wr) {
      return rr[Math.floor((Wr + 7) / 17) + 1]
    }

    function Qr(rr) {
      const Wr = [];
      for (const or of rr) Ur(or, 8, Wr);
      return new Dr(Lr, rr.length, Wr)
    }

    function Fr(rr) {
      if (!Cr(rr)) throw new RangeError("String contains non-numeric characters");
      const Wr = [];
      for (let or = 0; or < rr.length;) {
        const mr = Math.min(rr.length - or, 3);
        Ur(Number.parseInt(rr.substring(or, or + mr), 10), 3 * mr + 1, Wr), or += mr
      }
      return new Dr(pr, rr.length, Wr)
    }

    function ar(rr) {
      if (!Ar(rr)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const Wr = [];
      let or;
      for (or = 0; or + 2 <= rr.length; or += 2) {
        let mr = 45 * Xr.indexOf(rr.charAt(or));
        mr += Xr.indexOf(rr.charAt(or + 1)), Ur(mr, 11, Wr)
      }
      return or < rr.length && Ur(Xr.indexOf(rr.charAt(or)), 6, Wr), new Dr(Kr, rr.length, Wr)
    }

    function Cr(rr) {
      return Rr.test(rr)
    }

    function Ar(rr) {
      return gr.test(rr)
    }

    function fr(rr, Wr) {
      let or = 0;
      for (const mr of rr) {
        const rr = lr(mr.mode, Wr);
        if (mr.numChars >= 1 << rr) return Number.POSITIVE_INFINITY;
        or += 4 + rr + mr.bitData.length
      }
      return or
    }

    function wr(rr) {
      rr = encodeURI(rr);
      const Wr = [];
      for (let or = 0; or < rr.length; or++) "%" !== rr.charAt(or) ? Wr.push(rr.charCodeAt(or)) : (Wr.push(Number.parseInt(rr.substring(or + 1, or + 3), 16)), or += 2);
      return Wr
    }

    function Or(rr) {
      if (rr < nr || rr > Sr) throw new RangeError("Version number out of range");
      let Wr = (16 * rr + 128) * rr + 64;
      if (rr >= 2) {
        const or = Math.floor(rr / 7) + 2;
        Wr -= (25 * or - 10) * or - 55, rr >= 7 && (Wr -= 36)
      }
      return Wr
    }

    function kr(rr, Wr) {
      return Math.floor(Or(rr) / 8) - Er[Wr[0]][rr] * Br[Wr[0]][rr]
    }

    function hr(rr, Wr) {
      const or = Wr.map((rr => 0));
      for (const mr of rr) {
        const rr = mr ^ or.shift();
        or.push(0), Wr.forEach(((Wr, mr) => or[mr] ^= cr(Wr, rr)))
      }
      return or
    }

    function cr(rr, Wr) {
      if (rr >>> 8 !== 0 || Wr >>> 8 !== 0) throw new RangeError("Byte out of range");
      let or = 0;
      for (let mr = 7; mr >= 0; mr--) or = or << 1 ^ 285 * (or >>> 7), or ^= (Wr >>> mr & 1) * rr;
      return or
    }

    function br(rr, Wr) {
      const {
        ecc: or = "L",
        boostEcc: Rr = !1,
        minVersion: gr = 1,
        maxVersion: Xr = 40,
        maskPattern: Er = -1,
        border: Br = 1
      } = Wr || {}, zr = "string" === typeof rr ? "" === (Dr = rr) ? [] : Cr(Dr) ? [Fr(Dr)] : Ar(Dr) ? [ar(Dr)] : [Qr(wr(Dr))] : Array.isArray(rr) ? [Qr(rr)] : void 0;
      var Dr;
      if (!zr) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof rr);
      const pr = function(rr, Wr) {
          let or, mr, dr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Rr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            gr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            Xr = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(nr <= dr && dr <= Rr && Rr <= Sr) || gr < -1 || gr > 7) throw new RangeError("Invalid value");
          for (or = dr;; or++) {
            const xr = 8 * kr(or, Wr),
              Vr = fr(rr, or);
            if (Vr <= xr) {
              mr = Vr;
              break
            }
            if (or >= Rr) throw new RangeError("Data too long")
          }
          for (const nr of [xr, Vr, Zr]) Xr && mr <= 8 * kr(or, nr) && (Wr = nr);
          const Er = [];
          for (const xr of rr) {
            Ur(xr.mode[0], 4, Er), Ur(xr.numChars, lr(xr.mode, or), Er);
            for (const rr of xr.getData()) Er.push(rr)
          }
          const Br = 8 * kr(or, Wr);
          Ur(0, Math.min(4, Br - Er.length), Er), Ur(0, (8 - Er.length % 8) % 8, Er);
          for (let xr = 236; Er.length < Br; xr ^= 253) Ur(xr, 8, Er);
          const zr = Array.from({
            length: Math.ceil(Er.length / 8)
          }, (() => 0));
          return Er.forEach(((rr, Wr) => zr[Wr >>> 3] |= rr << 7 - (7 & Wr))), new Nr(or, Wr, zr, gr)
        }(zr, dr[or], gr, Xr, Er, Rr),
        Kr = function(rr) {
          let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!Wr) return rr;
          const {
            size: or
          } = rr, xr = or + 2 * Wr;
          rr.size = xr, rr.data.forEach((rr => {
            for (let or = 0; or < Wr; or++) rr.unshift(!1), rr.push(!1)
          }));
          for (let mr = 0; mr < Wr; mr++) rr.data.unshift(Array.from({
            length: xr
          }, (rr => !1))), rr.data.push(Array.from({
            length: xr
          }, (rr => !1)));
          const Vr = mr.Border;
          rr.types.forEach((rr => {
            for (let or = 0; or < Wr; or++) rr.unshift(Vr), rr.push(Vr)
          }));
          for (let mr = 0; mr < Wr; mr++) rr.types.unshift(Array.from({
            length: xr
          }, (rr => Vr))), rr.types.push(Array.from({
            length: xr
          }, (rr => Vr)));
          return rr
        }({
          version: pr.version,
          maskPattern: pr.mask,
          size: pr.size,
          data: pr.modules,
          types: pr.types
        }, Br);
      return Wr?.invert && (Kr.data = Kr.data.map((rr => rr.map((rr => !rr))))), Wr?.onEncoded?.(Kr), Kr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);