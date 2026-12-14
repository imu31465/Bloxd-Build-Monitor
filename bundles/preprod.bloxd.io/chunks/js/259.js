export const id = 259;
export const ids = [258, 259];
export const modules = {
  37983: (pp, op, gp) => {
    gp.d(op, {
      c: () => ap
    });
    var Zp = gp(5225),
      Tp = gp(1521),
      zp = gp(5257),
      Op = gp(1954),
      Dp = gp(1620);

    function ap(pp) {
      let {
        text: op,
        shareLabel: gp
      } = pp;
      const {
        t: ap
      } = (0, Tp.D)(), [Bp, Ip] = (0, zp.g)(), lp = void 0 !== gp && (0, zp.b)();
      return (0, Dp.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Dp.jsx)("div", {
          className: "CopyTextRowText",
          children: op
        }), (0, Dp.jsx)(Op.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            lp ? (0, zp.f)(op, {
              useShareSheet: !0,
              onOutcome: pp => {
                "copied" === pp && Ip()
              }
            }) : ((0, Zp.h)(op).catch((pp => {
              console.error("Failed to copy text:", pp)
            })), Ip())
          },
          disabled: Bp,
          children: Bp ? ap("general:copied") : lp ? gp : ap("general:copy")
        })]
      })
    }
  },
  38603: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      DevPhoneTestOverlay: () => ip
    });
    var Zp = gp(64),
      Tp = gp(37694),
      zp = gp(886),
      Op = gp(397),
      Dp = gp(37983),
      ap = gp(5898),
      Bp = gp(1662),
      Ip = gp(5916),
      lp = gp(5923),
      bp = gp(1620);
    const jp = "DevPhoneTest";

    function qp() {
      const [pp, op] = (0, Zp.useState)((() => {
        if ((0, lp.j)(window.location.hostname, (0, Ip.p)())) return window.location.href;
        const pp = (0, Ip.t)();
        return null !== pp ? (0, lp.t)(window.location.href, pp) : void 0
      }));
      return (0, Zp.useEffect)((() => {
        if (void 0 !== pp) return;
        let gp = !0;
        return async function() {
          if ((0, zp.o)(Op.d.localDomain)) return Op.d.localDomain;
          try {
            const pp = await fetch(zp.d, {
                cache: "no-store"
              }),
              {
                addresses: op
              } = await pp.json();
            return Array.isArray(op) && "string" === typeof op[0] ? op[0] : null
          } catch (pp) {
            return console.warn("The dev server gave no LAN address for the phone link", pp), null
          }
        }().then((pp => {
          gp && op((0, lp.m)(window.location.href, pp, (0, Ip.p)()))
        })), () => {
          gp = !1
        }
      }), [pp]), pp
    }

    function Cp(pp) {
      let {
        text: op
      } = pp;
      const {
        data: gp,
        size: zp
      } = (0, Zp.useMemo)((() => (0, Tp.encode)(op, {
        ecc: "M",
        border: 4
      })), [op]), Op = gp.flatMap(((pp, op) => pp.map(((pp, gp) => pp ? `M${gp} ${op}h1v1h-1z` : "")))).join("");
      return (0, bp.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${zp} ${zp}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": op,
        children: [(0, bp.jsx)("rect", {
          width: zp,
          height: zp,
          fill: "white"
        }), (0, bp.jsx)("path", {
          d: Op,
          fill: "black"
        })]
      })
    }

    function ip(pp) {
      let {
        onDismiss: op
      } = pp;
      const gp = qp(),
        Tp = (0, Zp.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, ap.f)("skipped"), (0, Zp.useEffect)((() => ((0, Bp.A)(jp, {
        overridesPause: !0
      }), () => {
        (0, Bp.x)(jp)
      })), []);
      return (0, bp.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, bp.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, bp.jsx)("span", {
            onClick: () => {
              const pp = performance.now();
              Tp.current = {
                run: (0, lp.i)(Tp.current.run, Tp.current.at, pp),
                at: pp
              }, Tp.current.run >= lp.b && ((0, Ip.e)(), op())
            },
            children: "p"
          }), "hone"]
        }), null === gp && (0, bp.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== gp && void 0 !== gp && (0, bp.jsxs)(bp.Fragment, {
          children: [(0, bp.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, bp.jsx)(Cp, {
            text: gp
          }), (0, bp.jsx)(Dp.c, {
            text: gp,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  37694: (pp, op, gp) => {
    gp.d(op, {
      encode: () => mp
    });
    var Zp = (pp => (pp[pp.Border = -1] = "Border", pp[pp.Data = 0] = "Data", pp[pp.Function = 1] = "Function", pp[pp.Position = 2] = "Position", pp[pp.Timing = 3] = "Timing", pp[pp.Alignment = 4] = "Alignment", pp))(Zp || {});
    const Tp = [1, 0],
      zp = [2, 3],
      Op = [3, 2],
      Dp = {
        L: [0, 1],
        M: Tp,
        Q: zp,
        H: Op
      },
      ap = /^\d*$/,
      Bp = /^[A-Z0-9 $%*+./:-]*$/,
      Ip = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      lp = 1,
      bp = 40,
      jp = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      qp = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class Cp {
      constructor(pp, op, gp, Zp) {
        if (this.version = pp, this.ecc = op, pp < lp || pp > bp) throw new RangeError("Version value out of range");
        if (Zp < -1 || Zp > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * pp + 17;
        const Tp = Array.from({
          length: this.size
        }).fill(!1);
        for (let Op = 0; Op < this.size; Op++) this.modules.push(Tp.slice()), this.types.push(Tp.map((() => 0)));
        this.drawFunctionPatterns();
        const zp = this.addEccAndInterleave(gp);
        if (this.drawCodewords(zp), -1 === Zp) {
          let pp = 1e9;
          for (let op = 0; op < 8; op++) {
            this.applyMask(op), this.drawFormatBits(op);
            const gp = this.getPenaltyScore();
            gp < pp && (Zp = op, pp = gp), this.applyMask(op)
          }
        }
        this.mask = Zp, this.applyMask(Zp), this.drawFormatBits(Zp)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(pp, op) {
        return pp >= 0 && pp < this.size && op >= 0 && op < this.size && this.modules[op][pp]
      }
      drawFunctionPatterns() {
        for (let gp = 0; gp < this.size; gp++) this.setFunctionModule(6, gp, gp % 2 === 0, Zp.Timing), this.setFunctionModule(gp, 6, gp % 2 === 0, Zp.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const pp = this.getAlignmentPatternPositions(),
          op = pp.length;
        for (let gp = 0; gp < op; gp++)
          for (let Zp = 0; Zp < op; Zp++) 0 === gp && 0 === Zp || 0 === gp && Zp === op - 1 || gp === op - 1 && 0 === Zp || this.drawAlignmentPattern(pp[gp], pp[Zp]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(pp) {
        const op = this.ecc[1] << 3 | pp;
        let gp = op;
        for (let Tp = 0; Tp < 10; Tp++) gp = gp << 1 ^ 1335 * (gp >>> 9);
        const Zp = 21522 ^ (op << 10 | gp);
        for (let Tp = 0; Tp <= 5; Tp++) this.setFunctionModule(8, Tp, Up(Zp, Tp));
        this.setFunctionModule(8, 7, Up(Zp, 6)), this.setFunctionModule(8, 8, Up(Zp, 7)), this.setFunctionModule(7, 8, Up(Zp, 8));
        for (let Tp = 9; Tp < 15; Tp++) this.setFunctionModule(14 - Tp, 8, Up(Zp, Tp));
        for (let Tp = 0; Tp < 8; Tp++) this.setFunctionModule(this.size - 1 - Tp, 8, Up(Zp, Tp));
        for (let Tp = 8; Tp < 15; Tp++) this.setFunctionModule(8, this.size - 15 + Tp, Up(Zp, Tp));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let pp = this.version;
        for (let gp = 0; gp < 12; gp++) pp = pp << 1 ^ 7973 * (pp >>> 11);
        const op = this.version << 12 | pp;
        for (let gp = 0; gp < 18; gp++) {
          const pp = Up(op, gp),
            Zp = this.size - 11 + gp % 3,
            Tp = Math.floor(gp / 3);
          this.setFunctionModule(Zp, Tp, pp), this.setFunctionModule(Tp, Zp, pp)
        }
      }
      drawFinderPattern(pp, op) {
        for (let gp = -4; gp <= 4; gp++)
          for (let Tp = -4; Tp <= 4; Tp++) {
            const zp = Math.max(Math.abs(Tp), Math.abs(gp)),
              Op = pp + Tp,
              Dp = op + gp;
            Op >= 0 && Op < this.size && Dp >= 0 && Dp < this.size && this.setFunctionModule(Op, Dp, 2 !== zp && 4 !== zp, Zp.Position)
          }
      }
      drawAlignmentPattern(pp, op) {
        for (let gp = -2; gp <= 2; gp++)
          for (let Tp = -2; Tp <= 2; Tp++) this.setFunctionModule(pp + Tp, op + gp, 1 !== Math.max(Math.abs(Tp), Math.abs(gp)), Zp.Alignment)
      }
      setFunctionModule(pp, op, gp) {
        let Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Zp.Function;
        this.modules[op][pp] = gp, this.types[op][pp] = Tp
      }
      addEccAndInterleave(pp) {
        const op = this.version,
          gp = this.ecc;
        if (pp.length !== Mp(op, gp)) throw new RangeError("Invalid argument");
        const Zp = qp[gp[0]][op],
          Tp = jp[gp[0]][op],
          zp = Math.floor(kp(op) / 8),
          Op = Zp - zp % Zp,
          Dp = Math.floor(zp / Zp),
          ap = [],
          Bp = function(pp) {
            if (pp < 1 || pp > 255) throw new RangeError("Degree out of range");
            const op = [];
            for (let Zp = 0; Zp < pp - 1; Zp++) op.push(0);
            op.push(1);
            let gp = 1;
            for (let Zp = 0; Zp < pp; Zp++) {
              for (let pp = 0; pp < op.length; pp++) op[pp] = Xp(op[pp], gp), pp + 1 < op.length && (op[pp] ^= op[pp + 1]);
              gp = Xp(gp, 2)
            }
            return op
          }(Tp);
        for (let lp = 0, bp = 0; lp < Zp; lp++) {
          const op = pp.slice(bp, bp + Dp - Tp + (lp < Op ? 0 : 1));
          bp += op.length;
          const gp = np(op, Bp);
          lp < Op && op.push(0), ap.push(op.concat(gp))
        }
        const Ip = [];
        for (let lp = 0; lp < ap[0].length; lp++) ap.forEach(((pp, op) => {
          (lp !== Dp - Tp || op >= Op) && Ip.push(pp[lp])
        }));
        return Ip
      }
      drawCodewords(pp) {
        if (pp.length !== Math.floor(kp(this.version) / 8)) throw new RangeError("Invalid argument");
        let op = 0;
        for (let gp = this.size - 1; gp >= 1; gp -= 2) {
          6 === gp && (gp = 5);
          for (let Zp = 0; Zp < this.size; Zp++)
            for (let Tp = 0; Tp < 2; Tp++) {
              const zp = gp - Tp,
                Op = 0 === (gp + 1 & 2) ? this.size - 1 - Zp : Zp;
              !this.types[Op][zp] && op < 8 * pp.length && (this.modules[Op][zp] = Up(pp[op >>> 3], 7 - (7 & op)), op++)
            }
        }
      }
      applyMask(pp) {
        if (pp < 0 || pp > 7) throw new RangeError("Mask value out of range");
        for (let op = 0; op < this.size; op++)
          for (let gp = 0; gp < this.size; gp++) {
            let Zp;
            switch (pp) {
              case 0:
                Zp = (gp + op) % 2 === 0;
                break;
              case 1:
                Zp = op % 2 === 0;
                break;
              case 2:
                Zp = gp % 3 === 0;
                break;
              case 3:
                Zp = (gp + op) % 3 === 0;
                break;
              case 4:
                Zp = (Math.floor(gp / 3) + Math.floor(op / 2)) % 2 === 0;
                break;
              case 5:
                Zp = gp * op % 2 + gp * op % 3 === 0;
                break;
              case 6:
                Zp = (gp * op % 2 + gp * op % 3) % 2 === 0;
                break;
              case 7:
                Zp = ((gp + op) % 2 + gp * op % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[op][gp] && Zp && (this.modules[op][gp] = !this.modules[op][gp])
          }
      }
      getPenaltyScore() {
        let pp = 0;
        for (let Zp = 0; Zp < this.size; Zp++) {
          let op = !1,
            gp = 0;
          const Tp = [0, 0, 0, 0, 0, 0, 0];
          for (let zp = 0; zp < this.size; zp++) this.modules[Zp][zp] === op ? (gp++, 5 === gp ? pp += 3 : gp > 5 && pp++) : (this.finderPenaltyAddHistory(gp, Tp), op || (pp += 40 * this.finderPenaltyCountPatterns(Tp)), op = this.modules[Zp][zp], gp = 1);
          pp += 40 * this.finderPenaltyTerminateAndCount(op, gp, Tp)
        }
        for (let Zp = 0; Zp < this.size; Zp++) {
          let op = !1,
            gp = 0;
          const Tp = [0, 0, 0, 0, 0, 0, 0];
          for (let zp = 0; zp < this.size; zp++) this.modules[zp][Zp] === op ? (gp++, 5 === gp ? pp += 3 : gp > 5 && pp++) : (this.finderPenaltyAddHistory(gp, Tp), op || (pp += 40 * this.finderPenaltyCountPatterns(Tp)), op = this.modules[zp][Zp], gp = 1);
          pp += 40 * this.finderPenaltyTerminateAndCount(op, gp, Tp)
        }
        for (let Zp = 0; Zp < this.size - 1; Zp++)
          for (let op = 0; op < this.size - 1; op++) {
            const gp = this.modules[Zp][op];
            gp === this.modules[Zp][op + 1] && gp === this.modules[Zp + 1][op] && gp === this.modules[Zp + 1][op + 1] && (pp += 3)
          }
        let op = 0;
        for (const Zp of this.modules) op = Zp.reduce(((pp, op) => pp + (op ? 1 : 0)), op);
        const gp = this.size * this.size;
        return pp += 10 * (Math.ceil(Math.abs(20 * op - 10 * gp) / gp) - 1), pp
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const pp = Math.floor(this.version / 7) + 2,
            op = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * pp - 2)),
            gp = [6];
          for (let Zp = this.size - 7; gp.length < pp; Zp -= op) gp.splice(1, 0, Zp);
          return gp
        }
      }
      finderPenaltyCountPatterns(pp) {
        const op = pp[1],
          gp = op > 0 && pp[2] === op && pp[3] === 3 * op && pp[4] === op && pp[5] === op;
        return (gp && pp[0] >= 4 * op && pp[6] >= op ? 1 : 0) + (gp && pp[6] >= 4 * op && pp[0] >= op ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(pp, op, gp) {
        return pp && (this.finderPenaltyAddHistory(op, gp), op = 0), op += this.size, this.finderPenaltyAddHistory(op, gp), this.finderPenaltyCountPatterns(gp)
      }
      finderPenaltyAddHistory(pp, op) {
        0 === op[0] && (pp += this.size), op.pop(), op.unshift(pp)
      }
    }

    function ip(pp, op, gp) {
      if (op < 0 || op > 31 || pp >>> op !== 0) throw new RangeError("Value out of range");
      for (let Zp = op - 1; Zp >= 0; Zp--) gp.push(pp >>> Zp & 1)
    }

    function Up(pp, op) {
      return 0 !== (pp >>> op & 1)
    }
    class rp {
      constructor(pp, op, gp) {
        if (this.mode = pp, this.numChars = op, this.bitData = gp, op < 0) throw new RangeError("Invalid argument");
        this.bitData = gp.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const dp = [1, 10, 12, 14],
      Vp = [2, 9, 11, 13],
      vp = [4, 8, 16, 16];

    function Sp(pp, op) {
      return pp[Math.floor((op + 7) / 17) + 1]
    }

    function Rp(pp) {
      const op = [];
      for (const gp of pp) ip(gp, 8, op);
      return new rp(vp, pp.length, op)
    }

    function Fp(pp) {
      if (!yp(pp)) throw new RangeError("String contains non-numeric characters");
      const op = [];
      for (let gp = 0; gp < pp.length;) {
        const Zp = Math.min(pp.length - gp, 3);
        ip(Number.parseInt(pp.substring(gp, gp + Zp), 10), 3 * Zp + 1, op), gp += Zp
      }
      return new rp(dp, pp.length, op)
    }

    function Ap(pp) {
      if (!sp(pp)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const op = [];
      let gp;
      for (gp = 0; gp + 2 <= pp.length; gp += 2) {
        let Zp = 45 * Ip.indexOf(pp.charAt(gp));
        Zp += Ip.indexOf(pp.charAt(gp + 1)), ip(Zp, 11, op)
      }
      return gp < pp.length && ip(Ip.indexOf(pp.charAt(gp)), 6, op), new rp(Vp, pp.length, op)
    }

    function yp(pp) {
      return ap.test(pp)
    }

    function sp(pp) {
      return Bp.test(pp)
    }

    function Jp(pp, op) {
      let gp = 0;
      for (const Zp of pp) {
        const pp = Sp(Zp.mode, op);
        if (Zp.numChars >= 1 << pp) return Number.POSITIVE_INFINITY;
        gp += 4 + pp + Zp.bitData.length
      }
      return gp
    }

    function Lp(pp) {
      pp = encodeURI(pp);
      const op = [];
      for (let gp = 0; gp < pp.length; gp++) "%" !== pp.charAt(gp) ? op.push(pp.charCodeAt(gp)) : (op.push(Number.parseInt(pp.substring(gp + 1, gp + 3), 16)), gp += 2);
      return op
    }

    function kp(pp) {
      if (pp < lp || pp > bp) throw new RangeError("Version number out of range");
      let op = (16 * pp + 128) * pp + 64;
      if (pp >= 2) {
        const gp = Math.floor(pp / 7) + 2;
        op -= (25 * gp - 10) * gp - 55, pp >= 7 && (op -= 36)
      }
      return op
    }

    function Mp(pp, op) {
      return Math.floor(kp(pp) / 8) - jp[op[0]][pp] * qp[op[0]][pp]
    }

    function np(pp, op) {
      const gp = op.map((pp => 0));
      for (const Zp of pp) {
        const pp = Zp ^ gp.shift();
        gp.push(0), op.forEach(((op, Zp) => gp[Zp] ^= Xp(op, pp)))
      }
      return gp
    }

    function Xp(pp, op) {
      if (pp >>> 8 !== 0 || op >>> 8 !== 0) throw new RangeError("Byte out of range");
      let gp = 0;
      for (let Zp = 7; Zp >= 0; Zp--) gp = gp << 1 ^ 285 * (gp >>> 7), gp ^= (op >>> Zp & 1) * pp;
      return gp
    }

    function mp(pp, op) {
      const {
        ecc: gp = "L",
        boostEcc: ap = !1,
        minVersion: Bp = 1,
        maxVersion: Ip = 40,
        maskPattern: jp = -1,
        border: qp = 1
      } = op || {}, Up = "string" === typeof pp ? "" === (rp = pp) ? [] : yp(rp) ? [Fp(rp)] : sp(rp) ? [Ap(rp)] : [Rp(Lp(rp))] : Array.isArray(pp) ? [Rp(pp)] : void 0;
      var rp;
      if (!Up) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof pp);
      const dp = function(pp, op) {
          let gp, Zp, Dp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            ap = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            Bp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            Ip = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(lp <= Dp && Dp <= ap && ap <= bp) || Bp < -1 || Bp > 7) throw new RangeError("Invalid value");
          for (gp = Dp;; gp++) {
            const Tp = 8 * Mp(gp, op),
              zp = Jp(pp, gp);
            if (zp <= Tp) {
              Zp = zp;
              break
            }
            if (gp >= ap) throw new RangeError("Data too long")
          }
          for (const lp of [Tp, zp, Op]) Ip && Zp <= 8 * Mp(gp, lp) && (op = lp);
          const jp = [];
          for (const Tp of pp) {
            ip(Tp.mode[0], 4, jp), ip(Tp.numChars, Sp(Tp.mode, gp), jp);
            for (const pp of Tp.getData()) jp.push(pp)
          }
          const qp = 8 * Mp(gp, op);
          ip(0, Math.min(4, qp - jp.length), jp), ip(0, (8 - jp.length % 8) % 8, jp);
          for (let Tp = 236; jp.length < qp; Tp ^= 253) ip(Tp, 8, jp);
          const Up = Array.from({
            length: Math.ceil(jp.length / 8)
          }, (() => 0));
          return jp.forEach(((pp, op) => Up[op >>> 3] |= pp << 7 - (7 & op))), new Cp(gp, op, Up, Bp)
        }(Up, Dp[gp], Bp, Ip, jp, ap),
        Vp = function(pp) {
          let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!op) return pp;
          const {
            size: gp
          } = pp, Tp = gp + 2 * op;
          pp.size = Tp, pp.data.forEach((pp => {
            for (let gp = 0; gp < op; gp++) pp.unshift(!1), pp.push(!1)
          }));
          for (let Zp = 0; Zp < op; Zp++) pp.data.unshift(Array.from({
            length: Tp
          }, (pp => !1))), pp.data.push(Array.from({
            length: Tp
          }, (pp => !1)));
          const zp = Zp.Border;
          pp.types.forEach((pp => {
            for (let gp = 0; gp < op; gp++) pp.unshift(zp), pp.push(zp)
          }));
          for (let Zp = 0; Zp < op; Zp++) pp.types.unshift(Array.from({
            length: Tp
          }, (pp => zp))), pp.types.push(Array.from({
            length: Tp
          }, (pp => zp)));
          return pp
        }({
          version: dp.version,
          maskPattern: dp.mask,
          size: dp.size,
          data: dp.modules,
          types: dp.types
        }, qp);
      return op?.invert && (Vp.data = Vp.data.map((pp => pp.map((pp => !pp))))), op?.onEncoded?.(Vp), Vp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);