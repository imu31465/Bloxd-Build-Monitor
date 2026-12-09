export const id = 239;
export const ids = [238, 239];
export const modules = {
  37300: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Gt
    });
    var Lt = ht(4871),
      Rt = ht(1418),
      At = ht(4913),
      bt = ht(1762),
      Ut = ht(1504);

    function Gt(tt) {
      let {
        text: pt,
        shareLabel: ht
      } = tt;
      const {
        t: Gt
      } = (0, Rt.A)(), [et, kt] = (0, At.h)(), mt = void 0 !== ht && (0, At.e)();
      return (0, Ut.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Ut.jsx)("div", {
          className: "CopyTextRowText",
          children: pt
        }), (0, Ut.jsx)(bt.e, {
          className: "CopyTextRowButton",
          onClick: () => {
            mt ? (0, At.f)(pt, {
              useShareSheet: !0,
              onOutcome: tt => {
                "copied" === tt && kt()
              }
            }) : ((0, Lt.h)(pt).catch((tt => {
              console.error("Failed to copy text:", tt)
            })), kt())
          },
          disabled: et,
          children: et ? Gt("general:copied") : mt ? ht : Gt("general:copy")
        })]
      })
    }
  },
  37618: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      DevPhoneTestOverlay: () => Kt
    });
    var Lt = ht(64),
      Rt = ht(37146),
      At = ht(814),
      bt = ht(388),
      Ut = ht(37300),
      Gt = ht(5507),
      et = ht(1516),
      kt = ht(5526),
      mt = ht(5535),
      Tt = ht(1504);
    const Ot = "DevPhoneTest";

    function rt() {
      const [tt, pt] = (0, Lt.useState)((() => (0, mt.k)(window.location.hostname, (0, kt.m)()) ? window.location.href : void 0));
      return (0, Lt.useEffect)((() => {
        if (void 0 !== tt) return;
        let ht = !0;
        return async function() {
          if ((0, At.j)(bt.d.localDomain)) return bt.d.localDomain;
          try {
            const tt = await fetch(At.d, {
                cache: "no-store"
              }),
              {
                addresses: pt
              } = await tt.json();
            return Array.isArray(pt) && "string" === typeof pt[0] ? pt[0] : null
          } catch (tt) {
            return console.warn("The dev server gave no LAN address for the phone link", tt), null
          }
        }().then((tt => {
          ht && pt((0, mt.n)(window.location.href, tt, (0, kt.m)()))
        })), () => {
          ht = !1
        }
      }), [tt]), tt
    }

    function ft(tt) {
      let {
        text: pt
      } = tt;
      const {
        data: ht,
        size: At
      } = (0, Lt.useMemo)((() => (0, Rt.encode)(pt, {
        ecc: "M",
        border: 4
      })), [pt]), bt = ht.flatMap(((tt, pt) => tt.map(((tt, ht) => tt ? `M${ht} ${pt}h1v1h-1z` : "")))).join("");
      return (0, Tt.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${At} ${At}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": pt,
        children: [(0, Tt.jsx)("rect", {
          width: At,
          height: At,
          fill: "white"
        }), (0, Tt.jsx)("path", {
          d: bt,
          fill: "black"
        })]
      })
    }

    function Kt(tt) {
      let {
        onDismiss: pt
      } = tt;
      const ht = rt(),
        Rt = (0, Lt.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, Gt.e)("skipped"), (0, Lt.useEffect)((() => ((0, et.x)(Ot, {
        overridesPause: !0
      }), () => {
        (0, et.u)(Ot)
      })), []);
      return (0, Tt.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, Tt.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, Tt.jsx)("span", {
            onClick: () => {
              const tt = performance.now();
              Rt.current = {
                run: (0, mt.h)(Rt.current.run, Rt.current.at, tt),
                at: tt
              }, Rt.current.run >= mt.b && ((0, kt.d)(), pt())
            },
            children: "p"
          }), "hone"]
        }), null === ht && (0, Tt.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100)."
        }), null !== ht && void 0 !== ht && (0, Tt.jsxs)(Tt.Fragment, {
          children: [(0, Tt.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, Tt.jsx)(ft, {
            text: ht
          }), (0, Tt.jsx)(Ut.b, {
            text: ht,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  37146: (tt, pt, ht) => {
    ht.d(pt, {
      encode: () => Pt
    });
    var Lt = (tt => (tt[tt.Border = -1] = "Border", tt[tt.Data = 0] = "Data", tt[tt.Function = 1] = "Function", tt[tt.Position = 2] = "Position", tt[tt.Timing = 3] = "Timing", tt[tt.Alignment = 4] = "Alignment", tt))(Lt || {});
    const Rt = [1, 0],
      At = [2, 3],
      bt = [3, 2],
      Ut = {
        L: [0, 1],
        M: Rt,
        Q: At,
        H: bt
      },
      Gt = /^\d*$/,
      et = /^[A-Z0-9 $%*+./:-]*$/,
      kt = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      mt = 1,
      Tt = 40,
      Ot = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      rt = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class ft {
      constructor(tt, pt, ht, Lt) {
        if (this.version = tt, this.ecc = pt, tt < mt || tt > Tt) throw new RangeError("Version value out of range");
        if (Lt < -1 || Lt > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * tt + 17;
        const Rt = Array.from({
          length: this.size
        }).fill(!1);
        for (let bt = 0; bt < this.size; bt++) this.modules.push(Rt.slice()), this.types.push(Rt.map((() => 0)));
        this.drawFunctionPatterns();
        const At = this.addEccAndInterleave(ht);
        if (this.drawCodewords(At), -1 === Lt) {
          let tt = 1e9;
          for (let pt = 0; pt < 8; pt++) {
            this.applyMask(pt), this.drawFormatBits(pt);
            const ht = this.getPenaltyScore();
            ht < tt && (Lt = pt, tt = ht), this.applyMask(pt)
          }
        }
        this.mask = Lt, this.applyMask(Lt), this.drawFormatBits(Lt)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(tt, pt) {
        return tt >= 0 && tt < this.size && pt >= 0 && pt < this.size && this.modules[pt][tt]
      }
      drawFunctionPatterns() {
        for (let ht = 0; ht < this.size; ht++) this.setFunctionModule(6, ht, ht % 2 === 0, Lt.Timing), this.setFunctionModule(ht, 6, ht % 2 === 0, Lt.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const tt = this.getAlignmentPatternPositions(),
          pt = tt.length;
        for (let ht = 0; ht < pt; ht++)
          for (let Lt = 0; Lt < pt; Lt++) 0 === ht && 0 === Lt || 0 === ht && Lt === pt - 1 || ht === pt - 1 && 0 === Lt || this.drawAlignmentPattern(tt[ht], tt[Lt]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(tt) {
        const pt = this.ecc[1] << 3 | tt;
        let ht = pt;
        for (let Rt = 0; Rt < 10; Rt++) ht = ht << 1 ^ 1335 * (ht >>> 9);
        const Lt = 21522 ^ (pt << 10 | ht);
        for (let Rt = 0; Rt <= 5; Rt++) this.setFunctionModule(8, Rt, it(Lt, Rt));
        this.setFunctionModule(8, 7, it(Lt, 6)), this.setFunctionModule(8, 8, it(Lt, 7)), this.setFunctionModule(7, 8, it(Lt, 8));
        for (let Rt = 9; Rt < 15; Rt++) this.setFunctionModule(14 - Rt, 8, it(Lt, Rt));
        for (let Rt = 0; Rt < 8; Rt++) this.setFunctionModule(this.size - 1 - Rt, 8, it(Lt, Rt));
        for (let Rt = 8; Rt < 15; Rt++) this.setFunctionModule(8, this.size - 15 + Rt, it(Lt, Rt));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let tt = this.version;
        for (let ht = 0; ht < 12; ht++) tt = tt << 1 ^ 7973 * (tt >>> 11);
        const pt = this.version << 12 | tt;
        for (let ht = 0; ht < 18; ht++) {
          const tt = it(pt, ht),
            Lt = this.size - 11 + ht % 3,
            Rt = Math.floor(ht / 3);
          this.setFunctionModule(Lt, Rt, tt), this.setFunctionModule(Rt, Lt, tt)
        }
      }
      drawFinderPattern(tt, pt) {
        for (let ht = -4; ht <= 4; ht++)
          for (let Rt = -4; Rt <= 4; Rt++) {
            const At = Math.max(Math.abs(Rt), Math.abs(ht)),
              bt = tt + Rt,
              Ut = pt + ht;
            bt >= 0 && bt < this.size && Ut >= 0 && Ut < this.size && this.setFunctionModule(bt, Ut, 2 !== At && 4 !== At, Lt.Position)
          }
      }
      drawAlignmentPattern(tt, pt) {
        for (let ht = -2; ht <= 2; ht++)
          for (let Rt = -2; Rt <= 2; Rt++) this.setFunctionModule(tt + Rt, pt + ht, 1 !== Math.max(Math.abs(Rt), Math.abs(ht)), Lt.Alignment)
      }
      setFunctionModule(tt, pt, ht) {
        let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Lt.Function;
        this.modules[pt][tt] = ht, this.types[pt][tt] = Rt
      }
      addEccAndInterleave(tt) {
        const pt = this.version,
          ht = this.ecc;
        if (tt.length !== dt(pt, ht)) throw new RangeError("Invalid argument");
        const Lt = rt[ht[0]][pt],
          Rt = Ot[ht[0]][pt],
          At = Math.floor(st(pt) / 8),
          bt = Lt - At % Lt,
          Ut = Math.floor(At / Lt),
          Gt = [],
          et = function(tt) {
            if (tt < 1 || tt > 255) throw new RangeError("Degree out of range");
            const pt = [];
            for (let Lt = 0; Lt < tt - 1; Lt++) pt.push(0);
            pt.push(1);
            let ht = 1;
            for (let Lt = 0; Lt < tt; Lt++) {
              for (let tt = 0; tt < pt.length; tt++) pt[tt] = ut(pt[tt], ht), tt + 1 < pt.length && (pt[tt] ^= pt[tt + 1]);
              ht = ut(ht, 2)
            }
            return pt
          }(Rt);
        for (let mt = 0, Tt = 0; mt < Lt; mt++) {
          const pt = tt.slice(Tt, Tt + Ut - Rt + (mt < bt ? 0 : 1));
          Tt += pt.length;
          const ht = Wt(pt, et);
          mt < bt && pt.push(0), Gt.push(pt.concat(ht))
        }
        const kt = [];
        for (let mt = 0; mt < Gt[0].length; mt++) Gt.forEach(((tt, pt) => {
          (mt !== Ut - Rt || pt >= bt) && kt.push(tt[mt])
        }));
        return kt
      }
      drawCodewords(tt) {
        if (tt.length !== Math.floor(st(this.version) / 8)) throw new RangeError("Invalid argument");
        let pt = 0;
        for (let ht = this.size - 1; ht >= 1; ht -= 2) {
          6 === ht && (ht = 5);
          for (let Lt = 0; Lt < this.size; Lt++)
            for (let Rt = 0; Rt < 2; Rt++) {
              const At = ht - Rt,
                bt = 0 === (ht + 1 & 2) ? this.size - 1 - Lt : Lt;
              !this.types[bt][At] && pt < 8 * tt.length && (this.modules[bt][At] = it(tt[pt >>> 3], 7 - (7 & pt)), pt++)
            }
        }
      }
      applyMask(tt) {
        if (tt < 0 || tt > 7) throw new RangeError("Mask value out of range");
        for (let pt = 0; pt < this.size; pt++)
          for (let ht = 0; ht < this.size; ht++) {
            let Lt;
            switch (tt) {
              case 0:
                Lt = (ht + pt) % 2 === 0;
                break;
              case 1:
                Lt = pt % 2 === 0;
                break;
              case 2:
                Lt = ht % 3 === 0;
                break;
              case 3:
                Lt = (ht + pt) % 3 === 0;
                break;
              case 4:
                Lt = (Math.floor(ht / 3) + Math.floor(pt / 2)) % 2 === 0;
                break;
              case 5:
                Lt = ht * pt % 2 + ht * pt % 3 === 0;
                break;
              case 6:
                Lt = (ht * pt % 2 + ht * pt % 3) % 2 === 0;
                break;
              case 7:
                Lt = ((ht + pt) % 2 + ht * pt % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[pt][ht] && Lt && (this.modules[pt][ht] = !this.modules[pt][ht])
          }
      }
      getPenaltyScore() {
        let tt = 0;
        for (let Lt = 0; Lt < this.size; Lt++) {
          let pt = !1,
            ht = 0;
          const Rt = [0, 0, 0, 0, 0, 0, 0];
          for (let At = 0; At < this.size; At++) this.modules[Lt][At] === pt ? (ht++, 5 === ht ? tt += 3 : ht > 5 && tt++) : (this.finderPenaltyAddHistory(ht, Rt), pt || (tt += 40 * this.finderPenaltyCountPatterns(Rt)), pt = this.modules[Lt][At], ht = 1);
          tt += 40 * this.finderPenaltyTerminateAndCount(pt, ht, Rt)
        }
        for (let Lt = 0; Lt < this.size; Lt++) {
          let pt = !1,
            ht = 0;
          const Rt = [0, 0, 0, 0, 0, 0, 0];
          for (let At = 0; At < this.size; At++) this.modules[At][Lt] === pt ? (ht++, 5 === ht ? tt += 3 : ht > 5 && tt++) : (this.finderPenaltyAddHistory(ht, Rt), pt || (tt += 40 * this.finderPenaltyCountPatterns(Rt)), pt = this.modules[At][Lt], ht = 1);
          tt += 40 * this.finderPenaltyTerminateAndCount(pt, ht, Rt)
        }
        for (let Lt = 0; Lt < this.size - 1; Lt++)
          for (let pt = 0; pt < this.size - 1; pt++) {
            const ht = this.modules[Lt][pt];
            ht === this.modules[Lt][pt + 1] && ht === this.modules[Lt + 1][pt] && ht === this.modules[Lt + 1][pt + 1] && (tt += 3)
          }
        let pt = 0;
        for (const Lt of this.modules) pt = Lt.reduce(((tt, pt) => tt + (pt ? 1 : 0)), pt);
        const ht = this.size * this.size;
        return tt += 10 * (Math.ceil(Math.abs(20 * pt - 10 * ht) / ht) - 1), tt
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const tt = Math.floor(this.version / 7) + 2,
            pt = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * tt - 2)),
            ht = [6];
          for (let Lt = this.size - 7; ht.length < tt; Lt -= pt) ht.splice(1, 0, Lt);
          return ht
        }
      }
      finderPenaltyCountPatterns(tt) {
        const pt = tt[1],
          ht = pt > 0 && tt[2] === pt && tt[3] === 3 * pt && tt[4] === pt && tt[5] === pt;
        return (ht && tt[0] >= 4 * pt && tt[6] >= pt ? 1 : 0) + (ht && tt[6] >= 4 * pt && tt[0] >= pt ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(tt, pt, ht) {
        return tt && (this.finderPenaltyAddHistory(pt, ht), pt = 0), pt += this.size, this.finderPenaltyAddHistory(pt, ht), this.finderPenaltyCountPatterns(ht)
      }
      finderPenaltyAddHistory(tt, pt) {
        0 === pt[0] && (tt += this.size), pt.pop(), pt.unshift(tt)
      }
    }

    function Kt(tt, pt, ht) {
      if (pt < 0 || pt > 31 || tt >>> pt !== 0) throw new RangeError("Value out of range");
      for (let Lt = pt - 1; Lt >= 0; Lt--) ht.push(tt >>> Lt & 1)
    }

    function it(tt, pt) {
      return 0 !== (tt >>> pt & 1)
    }
    class qt {
      constructor(tt, pt, ht) {
        if (this.mode = tt, this.numChars = pt, this.bitData = ht, pt < 0) throw new RangeError("Invalid argument");
        this.bitData = ht.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const ot = [1, 10, 12, 14],
      It = [2, 9, 11, 13],
      Qt = [4, 8, 16, 16];

    function Yt(tt, pt) {
      return tt[Math.floor((pt + 7) / 17) + 1]
    }

    function Bt(tt) {
      const pt = [];
      for (const ht of tt) Kt(ht, 8, pt);
      return new qt(Qt, tt.length, pt)
    }

    function Dt(tt) {
      if (!Ct(tt)) throw new RangeError("String contains non-numeric characters");
      const pt = [];
      for (let ht = 0; ht < tt.length;) {
        const Lt = Math.min(tt.length - ht, 3);
        Kt(Number.parseInt(tt.substring(ht, ht + Lt), 10), 3 * Lt + 1, pt), ht += Lt
      }
      return new qt(ot, tt.length, pt)
    }

    function Mt(tt) {
      if (!jt(tt)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const pt = [];
      let ht;
      for (ht = 0; ht + 2 <= tt.length; ht += 2) {
        let Lt = 45 * kt.indexOf(tt.charAt(ht));
        Lt += kt.indexOf(tt.charAt(ht + 1)), Kt(Lt, 11, pt)
      }
      return ht < tt.length && Kt(kt.indexOf(tt.charAt(ht)), 6, pt), new qt(It, tt.length, pt)
    }

    function Ct(tt) {
      return Gt.test(tt)
    }

    function jt(tt) {
      return et.test(tt)
    }

    function lt(tt, pt) {
      let ht = 0;
      for (const Lt of tt) {
        const tt = Yt(Lt.mode, pt);
        if (Lt.numChars >= 1 << tt) return Number.POSITIVE_INFINITY;
        ht += 4 + tt + Lt.bitData.length
      }
      return ht
    }

    function Xt(tt) {
      tt = encodeURI(tt);
      const pt = [];
      for (let ht = 0; ht < tt.length; ht++) "%" !== tt.charAt(ht) ? pt.push(tt.charCodeAt(ht)) : (pt.push(Number.parseInt(tt.substring(ht + 1, ht + 3), 16)), ht += 2);
      return pt
    }

    function st(tt) {
      if (tt < mt || tt > Tt) throw new RangeError("Version number out of range");
      let pt = (16 * tt + 128) * tt + 64;
      if (tt >= 2) {
        const ht = Math.floor(tt / 7) + 2;
        pt -= (25 * ht - 10) * ht - 55, tt >= 7 && (pt -= 36)
      }
      return pt
    }

    function dt(tt, pt) {
      return Math.floor(st(tt) / 8) - Ot[pt[0]][tt] * rt[pt[0]][tt]
    }

    function Wt(tt, pt) {
      const ht = pt.map((tt => 0));
      for (const Lt of tt) {
        const tt = Lt ^ ht.shift();
        ht.push(0), pt.forEach(((pt, Lt) => ht[Lt] ^= ut(pt, tt)))
      }
      return ht
    }

    function ut(tt, pt) {
      if (tt >>> 8 !== 0 || pt >>> 8 !== 0) throw new RangeError("Byte out of range");
      let ht = 0;
      for (let Lt = 7; Lt >= 0; Lt--) ht = ht << 1 ^ 285 * (ht >>> 7), ht ^= (pt >>> Lt & 1) * tt;
      return ht
    }

    function Pt(tt, pt) {
      const {
        ecc: ht = "L",
        boostEcc: Gt = !1,
        minVersion: et = 1,
        maxVersion: kt = 40,
        maskPattern: Ot = -1,
        border: rt = 1
      } = pt || {}, it = "string" === typeof tt ? "" === (qt = tt) ? [] : Ct(qt) ? [Dt(qt)] : jt(qt) ? [Mt(qt)] : [Bt(Xt(qt))] : Array.isArray(tt) ? [Bt(tt)] : void 0;
      var qt;
      if (!it) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof tt);
      const ot = function(tt, pt) {
          let ht, Lt, Ut = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Gt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            et = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            kt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(mt <= Ut && Ut <= Gt && Gt <= Tt) || et < -1 || et > 7) throw new RangeError("Invalid value");
          for (ht = Ut;; ht++) {
            const Rt = 8 * dt(ht, pt),
              At = lt(tt, ht);
            if (At <= Rt) {
              Lt = At;
              break
            }
            if (ht >= Gt) throw new RangeError("Data too long")
          }
          for (const mt of [Rt, At, bt]) kt && Lt <= 8 * dt(ht, mt) && (pt = mt);
          const Ot = [];
          for (const Rt of tt) {
            Kt(Rt.mode[0], 4, Ot), Kt(Rt.numChars, Yt(Rt.mode, ht), Ot);
            for (const tt of Rt.getData()) Ot.push(tt)
          }
          const rt = 8 * dt(ht, pt);
          Kt(0, Math.min(4, rt - Ot.length), Ot), Kt(0, (8 - Ot.length % 8) % 8, Ot);
          for (let Rt = 236; Ot.length < rt; Rt ^= 253) Kt(Rt, 8, Ot);
          const it = Array.from({
            length: Math.ceil(Ot.length / 8)
          }, (() => 0));
          return Ot.forEach(((tt, pt) => it[pt >>> 3] |= tt << 7 - (7 & pt))), new ft(ht, pt, it, et)
        }(it, Ut[ht], et, kt, Ot, Gt),
        It = function(tt) {
          let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!pt) return tt;
          const {
            size: ht
          } = tt, Rt = ht + 2 * pt;
          tt.size = Rt, tt.data.forEach((tt => {
            for (let ht = 0; ht < pt; ht++) tt.unshift(!1), tt.push(!1)
          }));
          for (let Lt = 0; Lt < pt; Lt++) tt.data.unshift(Array.from({
            length: Rt
          }, (tt => !1))), tt.data.push(Array.from({
            length: Rt
          }, (tt => !1)));
          const At = Lt.Border;
          tt.types.forEach((tt => {
            for (let ht = 0; ht < pt; ht++) tt.unshift(At), tt.push(At)
          }));
          for (let Lt = 0; Lt < pt; Lt++) tt.types.unshift(Array.from({
            length: Rt
          }, (tt => At))), tt.types.push(Array.from({
            length: Rt
          }, (tt => At)));
          return tt
        }({
          version: ot.version,
          maskPattern: ot.mask,
          size: ot.size,
          data: ot.modules,
          types: ot.types
        }, rt);
      return pt?.invert && (It.data = It.data.map((tt => tt.map((tt => !tt))))), pt?.onEncoded?.(It), It
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);