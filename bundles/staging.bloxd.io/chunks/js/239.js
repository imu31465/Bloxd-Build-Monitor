export const id = 239;
export const ids = [238, 239];
export const modules = {
  37174: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => bs
    });
    var us = Gs(4814),
      ns = Gs(1389),
      cs = Gs(4865),
      Es = Gs(1733),
      Ks = Gs(1481);

    function bs(ss) {
      let {
        text: ws,
        shareLabel: Gs
      } = ss;
      const {
        t: bs
      } = (0, ns.B)(), [os, Zs] = (0, cs.h)(), Us = void 0 !== Gs && (0, cs.e)();
      return (0, Ks.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Ks.jsx)("div", {
          className: "CopyTextRowText",
          children: ws
        }), (0, Ks.jsx)(Es.h, {
          className: "CopyTextRowButton",
          onClick: () => {
            Us ? (0, cs.f)(ws, {
              useShareSheet: !0,
              onOutcome: ss => {
                "copied" === ss && Zs()
              }
            }) : ((0, us.f)(ws).catch((ss => {
              console.error("Failed to copy text:", ss)
            })), Zs())
          },
          disabled: os,
          children: os ? bs("general:copied") : Us ? Gs : bs("general:copy")
        })]
      })
    }
  },
  37530: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      DevPhoneTestOverlay: () => Qs
    });
    var us = Gs(67),
      ns = Gs(37047),
      cs = Gs(795),
      Es = Gs(367),
      Ks = Gs(37174),
      bs = Gs(5465),
      os = Gs(1490),
      Zs = Gs(5480),
      Us = Gs(5483),
      Ps = Gs(1481);
    const xs = "DevPhoneTest";

    function qs() {
      const [ss, ws] = (0, us.useState)((() => (0, Us.l)(window.location.hostname, (0, Zs.l)()) ? window.location.href : void 0));
      return (0, us.useEffect)((() => {
        if (void 0 !== ss) return;
        let Gs = !0;
        return async function() {
          if ((0, cs.j)(Es.e.localDomain)) return Es.e.localDomain;
          try {
            const ss = await fetch(cs.e, {
                cache: "no-store"
              }),
              {
                addresses: ws
              } = await ss.json();
            return Array.isArray(ws) && "string" === typeof ws[0] ? ws[0] : null
          } catch (ss) {
            return console.warn("The dev server gave no LAN address for the phone link", ss), null
          }
        }().then((ss => {
          Gs && ws((0, Us.n)(window.location.href, ss, (0, Zs.l)()))
        })), () => {
          Gs = !1
        }
      }), [ss]), ss
    }

    function ks(ss) {
      let {
        text: ws
      } = ss;
      const {
        data: Gs,
        size: cs
      } = (0, us.useMemo)((() => (0, ns.encode)(ws, {
        ecc: "M",
        border: 4
      })), [ws]), Es = Gs.flatMap(((ss, ws) => ss.map(((ss, Gs) => ss ? `M${Gs} ${ws}h1v1h-1z` : "")))).join("");
      return (0, Ps.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${cs} ${cs}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": ws,
        children: [(0, Ps.jsx)("rect", {
          width: cs,
          height: cs,
          fill: "white"
        }), (0, Ps.jsx)("path", {
          d: Es,
          fill: "black"
        })]
      })
    }

    function Qs(ss) {
      let {
        onDismiss: ws
      } = ss;
      const Gs = qs(),
        ns = (0, us.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, bs.d)("skipped"), (0, us.useEffect)((() => ((0, os.x)(xs, {
        overridesPause: !0
      }), () => {
        (0, os.t)(xs)
      })), []);
      return (0, Ps.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, Ps.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, Ps.jsx)("span", {
            onClick: () => {
              const ss = performance.now();
              ns.current = {
                run: (0, Us.h)(ns.current.run, ns.current.at, ss),
                at: ss
              }, ns.current.run >= Us.c && ((0, Zs.c)(), ws())
            },
            children: "p"
          }), "hone"]
        }), null === Gs && (0, Ps.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100)."
        }), null !== Gs && void 0 !== Gs && (0, Ps.jsxs)(Ps.Fragment, {
          children: [(0, Ps.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, Ps.jsx)(ks, {
            text: Gs
          }), (0, Ps.jsx)(Ks.b, {
            text: Gs,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  37047: (ss, ws, Gs) => {
    Gs.d(ws, {
      encode: () => Ss
    });
    var us = (ss => (ss[ss.Border = -1] = "Border", ss[ss.Data = 0] = "Data", ss[ss.Function = 1] = "Function", ss[ss.Position = 2] = "Position", ss[ss.Timing = 3] = "Timing", ss[ss.Alignment = 4] = "Alignment", ss))(us || {});
    const ns = [1, 0],
      cs = [2, 3],
      Es = [3, 2],
      Ks = {
        L: [0, 1],
        M: ns,
        Q: cs,
        H: Es
      },
      bs = /^\d*$/,
      os = /^[A-Z0-9 $%*+./:-]*$/,
      Zs = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      Us = 1,
      Ps = 40,
      xs = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      qs = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class ks {
      constructor(ss, ws, Gs, us) {
        if (this.version = ss, this.ecc = ws, ss < Us || ss > Ps) throw new RangeError("Version value out of range");
        if (us < -1 || us > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * ss + 17;
        const ns = Array.from({
          length: this.size
        }).fill(!1);
        for (let Es = 0; Es < this.size; Es++) this.modules.push(ns.slice()), this.types.push(ns.map((() => 0)));
        this.drawFunctionPatterns();
        const cs = this.addEccAndInterleave(Gs);
        if (this.drawCodewords(cs), -1 === us) {
          let ss = 1e9;
          for (let ws = 0; ws < 8; ws++) {
            this.applyMask(ws), this.drawFormatBits(ws);
            const Gs = this.getPenaltyScore();
            Gs < ss && (us = ws, ss = Gs), this.applyMask(ws)
          }
        }
        this.mask = us, this.applyMask(us), this.drawFormatBits(us)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(ss, ws) {
        return ss >= 0 && ss < this.size && ws >= 0 && ws < this.size && this.modules[ws][ss]
      }
      drawFunctionPatterns() {
        for (let Gs = 0; Gs < this.size; Gs++) this.setFunctionModule(6, Gs, Gs % 2 === 0, us.Timing), this.setFunctionModule(Gs, 6, Gs % 2 === 0, us.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const ss = this.getAlignmentPatternPositions(),
          ws = ss.length;
        for (let Gs = 0; Gs < ws; Gs++)
          for (let us = 0; us < ws; us++) 0 === Gs && 0 === us || 0 === Gs && us === ws - 1 || Gs === ws - 1 && 0 === us || this.drawAlignmentPattern(ss[Gs], ss[us]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(ss) {
        const ws = this.ecc[1] << 3 | ss;
        let Gs = ws;
        for (let ns = 0; ns < 10; ns++) Gs = Gs << 1 ^ 1335 * (Gs >>> 9);
        const us = 21522 ^ (ws << 10 | Gs);
        for (let ns = 0; ns <= 5; ns++) this.setFunctionModule(8, ns, Ms(us, ns));
        this.setFunctionModule(8, 7, Ms(us, 6)), this.setFunctionModule(8, 8, Ms(us, 7)), this.setFunctionModule(7, 8, Ms(us, 8));
        for (let ns = 9; ns < 15; ns++) this.setFunctionModule(14 - ns, 8, Ms(us, ns));
        for (let ns = 0; ns < 8; ns++) this.setFunctionModule(this.size - 1 - ns, 8, Ms(us, ns));
        for (let ns = 8; ns < 15; ns++) this.setFunctionModule(8, this.size - 15 + ns, Ms(us, ns));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let ss = this.version;
        for (let Gs = 0; Gs < 12; Gs++) ss = ss << 1 ^ 7973 * (ss >>> 11);
        const ws = this.version << 12 | ss;
        for (let Gs = 0; Gs < 18; Gs++) {
          const ss = Ms(ws, Gs),
            us = this.size - 11 + Gs % 3,
            ns = Math.floor(Gs / 3);
          this.setFunctionModule(us, ns, ss), this.setFunctionModule(ns, us, ss)
        }
      }
      drawFinderPattern(ss, ws) {
        for (let Gs = -4; Gs <= 4; Gs++)
          for (let ns = -4; ns <= 4; ns++) {
            const cs = Math.max(Math.abs(ns), Math.abs(Gs)),
              Es = ss + ns,
              Ks = ws + Gs;
            Es >= 0 && Es < this.size && Ks >= 0 && Ks < this.size && this.setFunctionModule(Es, Ks, 2 !== cs && 4 !== cs, us.Position)
          }
      }
      drawAlignmentPattern(ss, ws) {
        for (let Gs = -2; Gs <= 2; Gs++)
          for (let ns = -2; ns <= 2; ns++) this.setFunctionModule(ss + ns, ws + Gs, 1 !== Math.max(Math.abs(ns), Math.abs(Gs)), us.Alignment)
      }
      setFunctionModule(ss, ws, Gs) {
        let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : us.Function;
        this.modules[ws][ss] = Gs, this.types[ws][ss] = ns
      }
      addEccAndInterleave(ss) {
        const ws = this.version,
          Gs = this.ecc;
        if (ss.length !== Hs(ws, Gs)) throw new RangeError("Invalid argument");
        const us = qs[Gs[0]][ws],
          ns = xs[Gs[0]][ws],
          cs = Math.floor(Bs(ws) / 8),
          Es = us - cs % us,
          Ks = Math.floor(cs / us),
          bs = [],
          os = function(ss) {
            if (ss < 1 || ss > 255) throw new RangeError("Degree out of range");
            const ws = [];
            for (let us = 0; us < ss - 1; us++) ws.push(0);
            ws.push(1);
            let Gs = 1;
            for (let us = 0; us < ss; us++) {
              for (let ss = 0; ss < ws.length; ss++) ws[ss] = hs(ws[ss], Gs), ss + 1 < ws.length && (ws[ss] ^= ws[ss + 1]);
              Gs = hs(Gs, 2)
            }
            return ws
          }(ns);
        for (let Us = 0, Ps = 0; Us < us; Us++) {
          const ws = ss.slice(Ps, Ps + Ks - ns + (Us < Es ? 0 : 1));
          Ps += ws.length;
          const Gs = Ts(ws, os);
          Us < Es && ws.push(0), bs.push(ws.concat(Gs))
        }
        const Zs = [];
        for (let Us = 0; Us < bs[0].length; Us++) bs.forEach(((ss, ws) => {
          (Us !== Ks - ns || ws >= Es) && Zs.push(ss[Us])
        }));
        return Zs
      }
      drawCodewords(ss) {
        if (ss.length !== Math.floor(Bs(this.version) / 8)) throw new RangeError("Invalid argument");
        let ws = 0;
        for (let Gs = this.size - 1; Gs >= 1; Gs -= 2) {
          6 === Gs && (Gs = 5);
          for (let us = 0; us < this.size; us++)
            for (let ns = 0; ns < 2; ns++) {
              const cs = Gs - ns,
                Es = 0 === (Gs + 1 & 2) ? this.size - 1 - us : us;
              !this.types[Es][cs] && ws < 8 * ss.length && (this.modules[Es][cs] = Ms(ss[ws >>> 3], 7 - (7 & ws)), ws++)
            }
        }
      }
      applyMask(ss) {
        if (ss < 0 || ss > 7) throw new RangeError("Mask value out of range");
        for (let ws = 0; ws < this.size; ws++)
          for (let Gs = 0; Gs < this.size; Gs++) {
            let us;
            switch (ss) {
              case 0:
                us = (Gs + ws) % 2 === 0;
                break;
              case 1:
                us = ws % 2 === 0;
                break;
              case 2:
                us = Gs % 3 === 0;
                break;
              case 3:
                us = (Gs + ws) % 3 === 0;
                break;
              case 4:
                us = (Math.floor(Gs / 3) + Math.floor(ws / 2)) % 2 === 0;
                break;
              case 5:
                us = Gs * ws % 2 + Gs * ws % 3 === 0;
                break;
              case 6:
                us = (Gs * ws % 2 + Gs * ws % 3) % 2 === 0;
                break;
              case 7:
                us = ((Gs + ws) % 2 + Gs * ws % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[ws][Gs] && us && (this.modules[ws][Gs] = !this.modules[ws][Gs])
          }
      }
      getPenaltyScore() {
        let ss = 0;
        for (let us = 0; us < this.size; us++) {
          let ws = !1,
            Gs = 0;
          const ns = [0, 0, 0, 0, 0, 0, 0];
          for (let cs = 0; cs < this.size; cs++) this.modules[us][cs] === ws ? (Gs++, 5 === Gs ? ss += 3 : Gs > 5 && ss++) : (this.finderPenaltyAddHistory(Gs, ns), ws || (ss += 40 * this.finderPenaltyCountPatterns(ns)), ws = this.modules[us][cs], Gs = 1);
          ss += 40 * this.finderPenaltyTerminateAndCount(ws, Gs, ns)
        }
        for (let us = 0; us < this.size; us++) {
          let ws = !1,
            Gs = 0;
          const ns = [0, 0, 0, 0, 0, 0, 0];
          for (let cs = 0; cs < this.size; cs++) this.modules[cs][us] === ws ? (Gs++, 5 === Gs ? ss += 3 : Gs > 5 && ss++) : (this.finderPenaltyAddHistory(Gs, ns), ws || (ss += 40 * this.finderPenaltyCountPatterns(ns)), ws = this.modules[cs][us], Gs = 1);
          ss += 40 * this.finderPenaltyTerminateAndCount(ws, Gs, ns)
        }
        for (let us = 0; us < this.size - 1; us++)
          for (let ws = 0; ws < this.size - 1; ws++) {
            const Gs = this.modules[us][ws];
            Gs === this.modules[us][ws + 1] && Gs === this.modules[us + 1][ws] && Gs === this.modules[us + 1][ws + 1] && (ss += 3)
          }
        let ws = 0;
        for (const us of this.modules) ws = us.reduce(((ss, ws) => ss + (ws ? 1 : 0)), ws);
        const Gs = this.size * this.size;
        return ss += 10 * (Math.ceil(Math.abs(20 * ws - 10 * Gs) / Gs) - 1), ss
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const ss = Math.floor(this.version / 7) + 2,
            ws = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * ss - 2)),
            Gs = [6];
          for (let us = this.size - 7; Gs.length < ss; us -= ws) Gs.splice(1, 0, us);
          return Gs
        }
      }
      finderPenaltyCountPatterns(ss) {
        const ws = ss[1],
          Gs = ws > 0 && ss[2] === ws && ss[3] === 3 * ws && ss[4] === ws && ss[5] === ws;
        return (Gs && ss[0] >= 4 * ws && ss[6] >= ws ? 1 : 0) + (Gs && ss[6] >= 4 * ws && ss[0] >= ws ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(ss, ws, Gs) {
        return ss && (this.finderPenaltyAddHistory(ws, Gs), ws = 0), ws += this.size, this.finderPenaltyAddHistory(ws, Gs), this.finderPenaltyCountPatterns(Gs)
      }
      finderPenaltyAddHistory(ss, ws) {
        0 === ws[0] && (ss += this.size), ws.pop(), ws.unshift(ss)
      }
    }

    function Qs(ss, ws, Gs) {
      if (ws < 0 || ws > 31 || ss >>> ws !== 0) throw new RangeError("Value out of range");
      for (let us = ws - 1; us >= 0; us--) Gs.push(ss >>> us & 1)
    }

    function Ms(ss, ws) {
      return 0 !== (ss >>> ws & 1)
    }
    class ls {
      constructor(ss, ws, Gs) {
        if (this.mode = ss, this.numChars = ws, this.bitData = Gs, ws < 0) throw new RangeError("Invalid argument");
        this.bitData = Gs.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const Cs = [1, 10, 12, 14],
      ms = [2, 9, 11, 13],
      gs = [4, 8, 16, 16];

    function rs(ss, ws) {
      return ss[Math.floor((ws + 7) / 17) + 1]
    }

    function Ds(ss) {
      const ws = [];
      for (const Gs of ss) Qs(Gs, 8, ws);
      return new ls(gs, ss.length, ws)
    }

    function ys(ss) {
      if (!zs(ss)) throw new RangeError("String contains non-numeric characters");
      const ws = [];
      for (let Gs = 0; Gs < ss.length;) {
        const us = Math.min(ss.length - Gs, 3);
        Qs(Number.parseInt(ss.substring(Gs, Gs + us), 10), 3 * us + 1, ws), Gs += us
      }
      return new ls(Cs, ss.length, ws)
    }

    function Fs(ss) {
      if (!Os(ss)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const ws = [];
      let Gs;
      for (Gs = 0; Gs + 2 <= ss.length; Gs += 2) {
        let us = 45 * Zs.indexOf(ss.charAt(Gs));
        us += Zs.indexOf(ss.charAt(Gs + 1)), Qs(us, 11, ws)
      }
      return Gs < ss.length && Qs(Zs.indexOf(ss.charAt(Gs)), 6, ws), new ls(ms, ss.length, ws)
    }

    function zs(ss) {
      return bs.test(ss)
    }

    function Os(ss) {
      return os.test(ss)
    }

    function Is(ss, ws) {
      let Gs = 0;
      for (const us of ss) {
        const ss = rs(us.mode, ws);
        if (us.numChars >= 1 << ss) return Number.POSITIVE_INFINITY;
        Gs += 4 + ss + us.bitData.length
      }
      return Gs
    }

    function es(ss) {
      ss = encodeURI(ss);
      const ws = [];
      for (let Gs = 0; Gs < ss.length; Gs++) "%" !== ss.charAt(Gs) ? ws.push(ss.charCodeAt(Gs)) : (ws.push(Number.parseInt(ss.substring(Gs + 1, Gs + 3), 16)), Gs += 2);
      return ws
    }

    function Bs(ss) {
      if (ss < Us || ss > Ps) throw new RangeError("Version number out of range");
      let ws = (16 * ss + 128) * ss + 64;
      if (ss >= 2) {
        const Gs = Math.floor(ss / 7) + 2;
        ws -= (25 * Gs - 10) * Gs - 55, ss >= 7 && (ws -= 36)
      }
      return ws
    }

    function Hs(ss, ws) {
      return Math.floor(Bs(ss) / 8) - xs[ws[0]][ss] * qs[ws[0]][ss]
    }

    function Ts(ss, ws) {
      const Gs = ws.map((ss => 0));
      for (const us of ss) {
        const ss = us ^ Gs.shift();
        Gs.push(0), ws.forEach(((ws, us) => Gs[us] ^= hs(ws, ss)))
      }
      return Gs
    }

    function hs(ss, ws) {
      if (ss >>> 8 !== 0 || ws >>> 8 !== 0) throw new RangeError("Byte out of range");
      let Gs = 0;
      for (let us = 7; us >= 0; us--) Gs = Gs << 1 ^ 285 * (Gs >>> 7), Gs ^= (ws >>> us & 1) * ss;
      return Gs
    }

    function Ss(ss, ws) {
      const {
        ecc: Gs = "L",
        boostEcc: bs = !1,
        minVersion: os = 1,
        maxVersion: Zs = 40,
        maskPattern: xs = -1,
        border: qs = 1
      } = ws || {}, Ms = "string" === typeof ss ? "" === (ls = ss) ? [] : zs(ls) ? [ys(ls)] : Os(ls) ? [Fs(ls)] : [Ds(es(ls))] : Array.isArray(ss) ? [Ds(ss)] : void 0;
      var ls;
      if (!Ms) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof ss);
      const Cs = function(ss, ws) {
          let Gs, us, Ks = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            Zs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(Us <= Ks && Ks <= bs && bs <= Ps) || os < -1 || os > 7) throw new RangeError("Invalid value");
          for (Gs = Ks;; Gs++) {
            const ns = 8 * Hs(Gs, ws),
              cs = Is(ss, Gs);
            if (cs <= ns) {
              us = cs;
              break
            }
            if (Gs >= bs) throw new RangeError("Data too long")
          }
          for (const Us of [ns, cs, Es]) Zs && us <= 8 * Hs(Gs, Us) && (ws = Us);
          const xs = [];
          for (const ns of ss) {
            Qs(ns.mode[0], 4, xs), Qs(ns.numChars, rs(ns.mode, Gs), xs);
            for (const ss of ns.getData()) xs.push(ss)
          }
          const qs = 8 * Hs(Gs, ws);
          Qs(0, Math.min(4, qs - xs.length), xs), Qs(0, (8 - xs.length % 8) % 8, xs);
          for (let ns = 236; xs.length < qs; ns ^= 253) Qs(ns, 8, xs);
          const Ms = Array.from({
            length: Math.ceil(xs.length / 8)
          }, (() => 0));
          return xs.forEach(((ss, ws) => Ms[ws >>> 3] |= ss << 7 - (7 & ws))), new ks(Gs, ws, Ms, os)
        }(Ms, Ks[Gs], os, Zs, xs, bs),
        ms = function(ss) {
          let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!ws) return ss;
          const {
            size: Gs
          } = ss, ns = Gs + 2 * ws;
          ss.size = ns, ss.data.forEach((ss => {
            for (let Gs = 0; Gs < ws; Gs++) ss.unshift(!1), ss.push(!1)
          }));
          for (let us = 0; us < ws; us++) ss.data.unshift(Array.from({
            length: ns
          }, (ss => !1))), ss.data.push(Array.from({
            length: ns
          }, (ss => !1)));
          const cs = us.Border;
          ss.types.forEach((ss => {
            for (let Gs = 0; Gs < ws; Gs++) ss.unshift(cs), ss.push(cs)
          }));
          for (let us = 0; us < ws; us++) ss.types.unshift(Array.from({
            length: ns
          }, (ss => cs))), ss.types.push(Array.from({
            length: ns
          }, (ss => cs)));
          return ss
        }({
          version: Cs.version,
          maskPattern: Cs.mask,
          size: Cs.size,
          data: Cs.modules,
          types: Cs.types
        }, qs);
      return ws?.invert && (ms.data = ms.data.map((ss => ss.map((ss => !ss))))), ws?.onEncoded?.(ms), ms
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);