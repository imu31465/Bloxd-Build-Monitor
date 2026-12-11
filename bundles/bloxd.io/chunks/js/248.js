export const id = 248;
export const ids = [247, 248];
export const modules = {
  37348: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => fx
    });
    var Kx = Hx(4953),
      rx = Hx(1391),
      vx = Hx(4991),
      Bx = Hx(1772),
      ox = Hx(1482);

    function fx(xx) {
      let {
        text: Ex,
        shareLabel: Hx
      } = xx;
      const {
        t: fx
      } = (0, rx.J)(), [cx, Tx] = (0, vx.h)(), px = void 0 !== Hx && (0, vx.b)();
      return (0, ox.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, ox.jsx)("div", {
          className: "CopyTextRowText",
          children: Ex
        }), (0, ox.jsx)(Bx.f, {
          className: "CopyTextRowButton",
          onClick: () => {
            px ? (0, vx.f)(Ex, {
              useShareSheet: !0,
              onOutcome: xx => {
                "copied" === xx && Tx()
              }
            }) : ((0, Kx.j)(Ex).catch((xx => {
              console.error("Failed to copy text:", xx)
            })), Tx())
          },
          disabled: cx,
          children: cx ? fx("general:copied") : px ? Hx : fx("general:copy")
        })]
      })
    }
  },
  37683: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      DevPhoneTestOverlay: () => Yx
    });
    var Kx = Hx(76),
      rx = Hx(37206),
      vx = Hx(836),
      Bx = Hx(412),
      ox = Hx(37348),
      fx = Hx(5572),
      cx = Hx(1513),
      Tx = Hx(5598),
      px = Hx(5603),
      hx = Hx(1482);
    const Px = "DevPhoneTest";

    function Zx() {
      const [xx, Ex] = (0, Kx.useState)((() => {
        if ((0, px.i)(window.location.hostname, (0, Tx.n)())) return window.location.href;
        const xx = (0, Tx.s)();
        return null !== xx ? (0, px.p)(window.location.href, xx) : void 0
      }));
      return (0, Kx.useEffect)((() => {
        if (void 0 !== xx) return;
        let Hx = !0;
        return async function() {
          if ((0, vx.k)(Bx.b.localDomain)) return Bx.b.localDomain;
          try {
            const xx = await fetch(vx.b, {
                cache: "no-store"
              }),
              {
                addresses: Ex
              } = await xx.json();
            return Array.isArray(Ex) && "string" === typeof Ex[0] ? Ex[0] : null
          } catch (xx) {
            return console.warn("The dev server gave no LAN address for the phone link", xx), null
          }
        }().then((xx => {
          Hx && Ex((0, px.l)(window.location.href, xx, (0, Tx.n)()))
        })), () => {
          Hx = !1
        }
      }), [xx]), xx
    }

    function jx(xx) {
      let {
        text: Ex
      } = xx;
      const {
        data: Hx,
        size: vx
      } = (0, Kx.useMemo)((() => (0, rx.encode)(Ex, {
        ecc: "M",
        border: 4
      })), [Ex]), Bx = Hx.flatMap(((xx, Ex) => xx.map(((xx, Hx) => xx ? `M${Hx} ${Ex}h1v1h-1z` : "")))).join("");
      return (0, hx.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${vx} ${vx}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": Ex,
        children: [(0, hx.jsx)("rect", {
          width: vx,
          height: vx,
          fill: "white"
        }), (0, hx.jsx)("path", {
          d: Bx,
          fill: "black"
        })]
      })
    }

    function Yx(xx) {
      let {
        onDismiss: Ex
      } = xx;
      const Hx = Zx(),
        rx = (0, Kx.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, fx.f)("skipped"), (0, Kx.useEffect)((() => ((0, cx.p)(Px, {
        overridesPause: !0
      }), () => {
        (0, cx.o)(Px)
      })), []);
      return (0, hx.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, hx.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, hx.jsx)("span", {
            onClick: () => {
              const xx = performance.now();
              rx.current = {
                run: (0, px.h)(rx.current.run, rx.current.at, xx),
                at: xx
              }, rx.current.run >= px.d && ((0, Tx.e)(), Ex())
            },
            children: "p"
          }), "hone"]
        }), null === Hx && (0, hx.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== Hx && void 0 !== Hx && (0, hx.jsxs)(hx.Fragment, {
          children: [(0, hx.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, hx.jsx)(jx, {
            text: Hx
          }), (0, hx.jsx)(ox.e, {
            text: Hx,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  37206: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      encode: () => Vx
    });
    var Kx = (xx => (xx[xx.Border = -1] = "Border", xx[xx.Data = 0] = "Data", xx[xx.Function = 1] = "Function", xx[xx.Position = 2] = "Position", xx[xx.Timing = 3] = "Timing", xx[xx.Alignment = 4] = "Alignment", xx))(Kx || {});
    const rx = [1, 0],
      vx = [2, 3],
      Bx = [3, 2],
      ox = {
        L: [0, 1],
        M: rx,
        Q: vx,
        H: Bx
      },
      fx = /^\d*$/,
      cx = /^[A-Z0-9 $%*+./:-]*$/,
      Tx = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      px = 1,
      hx = 40,
      Px = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      Zx = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class jx {
      constructor(xx, Ex, Hx, Kx) {
        if (this.version = xx, this.ecc = Ex, xx < px || xx > hx) throw new RangeError("Version value out of range");
        if (Kx < -1 || Kx > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * xx + 17;
        const rx = Array.from({
          length: this.size
        }).fill(!1);
        for (let Bx = 0; Bx < this.size; Bx++) this.modules.push(rx.slice()), this.types.push(rx.map((() => 0)));
        this.drawFunctionPatterns();
        const vx = this.addEccAndInterleave(Hx);
        if (this.drawCodewords(vx), -1 === Kx) {
          let xx = 1e9;
          for (let Ex = 0; Ex < 8; Ex++) {
            this.applyMask(Ex), this.drawFormatBits(Ex);
            const Hx = this.getPenaltyScore();
            Hx < xx && (Kx = Ex, xx = Hx), this.applyMask(Ex)
          }
        }
        this.mask = Kx, this.applyMask(Kx), this.drawFormatBits(Kx)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(xx, Ex) {
        return xx >= 0 && xx < this.size && Ex >= 0 && Ex < this.size && this.modules[Ex][xx]
      }
      drawFunctionPatterns() {
        for (let Hx = 0; Hx < this.size; Hx++) this.setFunctionModule(6, Hx, Hx % 2 === 0, Kx.Timing), this.setFunctionModule(Hx, 6, Hx % 2 === 0, Kx.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const xx = this.getAlignmentPatternPositions(),
          Ex = xx.length;
        for (let Hx = 0; Hx < Ex; Hx++)
          for (let Kx = 0; Kx < Ex; Kx++) 0 === Hx && 0 === Kx || 0 === Hx && Kx === Ex - 1 || Hx === Ex - 1 && 0 === Kx || this.drawAlignmentPattern(xx[Hx], xx[Kx]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(xx) {
        const Ex = this.ecc[1] << 3 | xx;
        let Hx = Ex;
        for (let rx = 0; rx < 10; rx++) Hx = Hx << 1 ^ 1335 * (Hx >>> 9);
        const Kx = 21522 ^ (Ex << 10 | Hx);
        for (let rx = 0; rx <= 5; rx++) this.setFunctionModule(8, rx, Sx(Kx, rx));
        this.setFunctionModule(8, 7, Sx(Kx, 6)), this.setFunctionModule(8, 8, Sx(Kx, 7)), this.setFunctionModule(7, 8, Sx(Kx, 8));
        for (let rx = 9; rx < 15; rx++) this.setFunctionModule(14 - rx, 8, Sx(Kx, rx));
        for (let rx = 0; rx < 8; rx++) this.setFunctionModule(this.size - 1 - rx, 8, Sx(Kx, rx));
        for (let rx = 8; rx < 15; rx++) this.setFunctionModule(8, this.size - 15 + rx, Sx(Kx, rx));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let xx = this.version;
        for (let Hx = 0; Hx < 12; Hx++) xx = xx << 1 ^ 7973 * (xx >>> 11);
        const Ex = this.version << 12 | xx;
        for (let Hx = 0; Hx < 18; Hx++) {
          const xx = Sx(Ex, Hx),
            Kx = this.size - 11 + Hx % 3,
            rx = Math.floor(Hx / 3);
          this.setFunctionModule(Kx, rx, xx), this.setFunctionModule(rx, Kx, xx)
        }
      }
      drawFinderPattern(xx, Ex) {
        for (let Hx = -4; Hx <= 4; Hx++)
          for (let rx = -4; rx <= 4; rx++) {
            const vx = Math.max(Math.abs(rx), Math.abs(Hx)),
              Bx = xx + rx,
              ox = Ex + Hx;
            Bx >= 0 && Bx < this.size && ox >= 0 && ox < this.size && this.setFunctionModule(Bx, ox, 2 !== vx && 4 !== vx, Kx.Position)
          }
      }
      drawAlignmentPattern(xx, Ex) {
        for (let Hx = -2; Hx <= 2; Hx++)
          for (let rx = -2; rx <= 2; rx++) this.setFunctionModule(xx + rx, Ex + Hx, 1 !== Math.max(Math.abs(rx), Math.abs(Hx)), Kx.Alignment)
      }
      setFunctionModule(xx, Ex, Hx) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Kx.Function;
        this.modules[Ex][xx] = Hx, this.types[Ex][xx] = rx
      }
      addEccAndInterleave(xx) {
        const Ex = this.version,
          Hx = this.ecc;
        if (xx.length !== Xx(Ex, Hx)) throw new RangeError("Invalid argument");
        const Kx = Zx[Hx[0]][Ex],
          rx = Px[Hx[0]][Ex],
          vx = Math.floor(Fx(Ex) / 8),
          Bx = Kx - vx % Kx,
          ox = Math.floor(vx / Kx),
          fx = [],
          cx = function(xx) {
            if (xx < 1 || xx > 255) throw new RangeError("Degree out of range");
            const Ex = [];
            for (let Kx = 0; Kx < xx - 1; Kx++) Ex.push(0);
            Ex.push(1);
            let Hx = 1;
            for (let Kx = 0; Kx < xx; Kx++) {
              for (let xx = 0; xx < Ex.length; xx++) Ex[xx] = gx(Ex[xx], Hx), xx + 1 < Ex.length && (Ex[xx] ^= Ex[xx + 1]);
              Hx = gx(Hx, 2)
            }
            return Ex
          }(rx);
        for (let px = 0, hx = 0; px < Kx; px++) {
          const Ex = xx.slice(hx, hx + ox - rx + (px < Bx ? 0 : 1));
          hx += Ex.length;
          const Hx = qx(Ex, cx);
          px < Bx && Ex.push(0), fx.push(Ex.concat(Hx))
        }
        const Tx = [];
        for (let px = 0; px < fx[0].length; px++) fx.forEach(((xx, Ex) => {
          (px !== ox - rx || Ex >= Bx) && Tx.push(xx[px])
        }));
        return Tx
      }
      drawCodewords(xx) {
        if (xx.length !== Math.floor(Fx(this.version) / 8)) throw new RangeError("Invalid argument");
        let Ex = 0;
        for (let Hx = this.size - 1; Hx >= 1; Hx -= 2) {
          6 === Hx && (Hx = 5);
          for (let Kx = 0; Kx < this.size; Kx++)
            for (let rx = 0; rx < 2; rx++) {
              const vx = Hx - rx,
                Bx = 0 === (Hx + 1 & 2) ? this.size - 1 - Kx : Kx;
              !this.types[Bx][vx] && Ex < 8 * xx.length && (this.modules[Bx][vx] = Sx(xx[Ex >>> 3], 7 - (7 & Ex)), Ex++)
            }
        }
      }
      applyMask(xx) {
        if (xx < 0 || xx > 7) throw new RangeError("Mask value out of range");
        for (let Ex = 0; Ex < this.size; Ex++)
          for (let Hx = 0; Hx < this.size; Hx++) {
            let Kx;
            switch (xx) {
              case 0:
                Kx = (Hx + Ex) % 2 === 0;
                break;
              case 1:
                Kx = Ex % 2 === 0;
                break;
              case 2:
                Kx = Hx % 3 === 0;
                break;
              case 3:
                Kx = (Hx + Ex) % 3 === 0;
                break;
              case 4:
                Kx = (Math.floor(Hx / 3) + Math.floor(Ex / 2)) % 2 === 0;
                break;
              case 5:
                Kx = Hx * Ex % 2 + Hx * Ex % 3 === 0;
                break;
              case 6:
                Kx = (Hx * Ex % 2 + Hx * Ex % 3) % 2 === 0;
                break;
              case 7:
                Kx = ((Hx + Ex) % 2 + Hx * Ex % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[Ex][Hx] && Kx && (this.modules[Ex][Hx] = !this.modules[Ex][Hx])
          }
      }
      getPenaltyScore() {
        let xx = 0;
        for (let Kx = 0; Kx < this.size; Kx++) {
          let Ex = !1,
            Hx = 0;
          const rx = [0, 0, 0, 0, 0, 0, 0];
          for (let vx = 0; vx < this.size; vx++) this.modules[Kx][vx] === Ex ? (Hx++, 5 === Hx ? xx += 3 : Hx > 5 && xx++) : (this.finderPenaltyAddHistory(Hx, rx), Ex || (xx += 40 * this.finderPenaltyCountPatterns(rx)), Ex = this.modules[Kx][vx], Hx = 1);
          xx += 40 * this.finderPenaltyTerminateAndCount(Ex, Hx, rx)
        }
        for (let Kx = 0; Kx < this.size; Kx++) {
          let Ex = !1,
            Hx = 0;
          const rx = [0, 0, 0, 0, 0, 0, 0];
          for (let vx = 0; vx < this.size; vx++) this.modules[vx][Kx] === Ex ? (Hx++, 5 === Hx ? xx += 3 : Hx > 5 && xx++) : (this.finderPenaltyAddHistory(Hx, rx), Ex || (xx += 40 * this.finderPenaltyCountPatterns(rx)), Ex = this.modules[vx][Kx], Hx = 1);
          xx += 40 * this.finderPenaltyTerminateAndCount(Ex, Hx, rx)
        }
        for (let Kx = 0; Kx < this.size - 1; Kx++)
          for (let Ex = 0; Ex < this.size - 1; Ex++) {
            const Hx = this.modules[Kx][Ex];
            Hx === this.modules[Kx][Ex + 1] && Hx === this.modules[Kx + 1][Ex] && Hx === this.modules[Kx + 1][Ex + 1] && (xx += 3)
          }
        let Ex = 0;
        for (const Kx of this.modules) Ex = Kx.reduce(((xx, Ex) => xx + (Ex ? 1 : 0)), Ex);
        const Hx = this.size * this.size;
        return xx += 10 * (Math.ceil(Math.abs(20 * Ex - 10 * Hx) / Hx) - 1), xx
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const xx = Math.floor(this.version / 7) + 2,
            Ex = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * xx - 2)),
            Hx = [6];
          for (let Kx = this.size - 7; Hx.length < xx; Kx -= Ex) Hx.splice(1, 0, Kx);
          return Hx
        }
      }
      finderPenaltyCountPatterns(xx) {
        const Ex = xx[1],
          Hx = Ex > 0 && xx[2] === Ex && xx[3] === 3 * Ex && xx[4] === Ex && xx[5] === Ex;
        return (Hx && xx[0] >= 4 * Ex && xx[6] >= Ex ? 1 : 0) + (Hx && xx[6] >= 4 * Ex && xx[0] >= Ex ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(xx, Ex, Hx) {
        return xx && (this.finderPenaltyAddHistory(Ex, Hx), Ex = 0), Ex += this.size, this.finderPenaltyAddHistory(Ex, Hx), this.finderPenaltyCountPatterns(Hx)
      }
      finderPenaltyAddHistory(xx, Ex) {
        0 === Ex[0] && (xx += this.size), Ex.pop(), Ex.unshift(xx)
      }
    }

    function Yx(xx, Ex, Hx) {
      if (Ex < 0 || Ex > 31 || xx >>> Ex !== 0) throw new RangeError("Value out of range");
      for (let Kx = Ex - 1; Kx >= 0; Kx--) Hx.push(xx >>> Kx & 1)
    }

    function Sx(xx, Ex) {
      return 0 !== (xx >>> Ex & 1)
    }
    class dx {
      constructor(xx, Ex, Hx) {
        if (this.mode = xx, this.numChars = Ex, this.bitData = Hx, Ex < 0) throw new RangeError("Invalid argument");
        this.bitData = Hx.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const Gx = [1, 10, 12, 14],
      ux = [2, 9, 11, 13],
      ax = [4, 8, 16, 16];

    function Rx(xx, Ex) {
      return xx[Math.floor((Ex + 7) / 17) + 1]
    }

    function tx(xx) {
      const Ex = [];
      for (const Hx of xx) Yx(Hx, 8, Ex);
      return new dx(ax, xx.length, Ex)
    }

    function Ax(xx) {
      if (!Qx(xx)) throw new RangeError("String contains non-numeric characters");
      const Ex = [];
      for (let Hx = 0; Hx < xx.length;) {
        const Kx = Math.min(xx.length - Hx, 3);
        Yx(Number.parseInt(xx.substring(Hx, Hx + Kx), 10), 3 * Kx + 1, Ex), Hx += Kx
      }
      return new dx(Gx, xx.length, Ex)
    }

    function bx(xx) {
      if (!nx(xx)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const Ex = [];
      let Hx;
      for (Hx = 0; Hx + 2 <= xx.length; Hx += 2) {
        let Kx = 45 * Tx.indexOf(xx.charAt(Hx));
        Kx += Tx.indexOf(xx.charAt(Hx + 1)), Yx(Kx, 11, Ex)
      }
      return Hx < xx.length && Yx(Tx.indexOf(xx.charAt(Hx)), 6, Ex), new dx(ux, xx.length, Ex)
    }

    function Qx(xx) {
      return fx.test(xx)
    }

    function nx(xx) {
      return cx.test(xx)
    }

    function wx(xx, Ex) {
      let Hx = 0;
      for (const Kx of xx) {
        const xx = Rx(Kx.mode, Ex);
        if (Kx.numChars >= 1 << xx) return Number.POSITIVE_INFINITY;
        Hx += 4 + xx + Kx.bitData.length
      }
      return Hx
    }

    function Dx(xx) {
      xx = encodeURI(xx);
      const Ex = [];
      for (let Hx = 0; Hx < xx.length; Hx++) "%" !== xx.charAt(Hx) ? Ex.push(xx.charCodeAt(Hx)) : (Ex.push(Number.parseInt(xx.substring(Hx + 1, Hx + 3), 16)), Hx += 2);
      return Ex
    }

    function Fx(xx) {
      if (xx < px || xx > hx) throw new RangeError("Version number out of range");
      let Ex = (16 * xx + 128) * xx + 64;
      if (xx >= 2) {
        const Hx = Math.floor(xx / 7) + 2;
        Ex -= (25 * Hx - 10) * Hx - 55, xx >= 7 && (Ex -= 36)
      }
      return Ex
    }

    function Xx(xx, Ex) {
      return Math.floor(Fx(xx) / 8) - Px[Ex[0]][xx] * Zx[Ex[0]][xx]
    }

    function qx(xx, Ex) {
      const Hx = Ex.map((xx => 0));
      for (const Kx of xx) {
        const xx = Kx ^ Hx.shift();
        Hx.push(0), Ex.forEach(((Ex, Kx) => Hx[Kx] ^= gx(Ex, xx)))
      }
      return Hx
    }

    function gx(xx, Ex) {
      if (xx >>> 8 !== 0 || Ex >>> 8 !== 0) throw new RangeError("Byte out of range");
      let Hx = 0;
      for (let Kx = 7; Kx >= 0; Kx--) Hx = Hx << 1 ^ 285 * (Hx >>> 7), Hx ^= (Ex >>> Kx & 1) * xx;
      return Hx
    }

    function Vx(xx, Ex) {
      const {
        ecc: Hx = "L",
        boostEcc: fx = !1,
        minVersion: cx = 1,
        maxVersion: Tx = 40,
        maskPattern: Px = -1,
        border: Zx = 1
      } = Ex || {}, Sx = "string" === typeof xx ? "" === (dx = xx) ? [] : Qx(dx) ? [Ax(dx)] : nx(dx) ? [bx(dx)] : [tx(Dx(dx))] : Array.isArray(xx) ? [tx(xx)] : void 0;
      var dx;
      if (!Sx) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof xx);
      const Gx = function(xx, Ex) {
          let Hx, Kx, ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            fx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            cx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            Tx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(px <= ox && ox <= fx && fx <= hx) || cx < -1 || cx > 7) throw new RangeError("Invalid value");
          for (Hx = ox;; Hx++) {
            const rx = 8 * Xx(Hx, Ex),
              vx = wx(xx, Hx);
            if (vx <= rx) {
              Kx = vx;
              break
            }
            if (Hx >= fx) throw new RangeError("Data too long")
          }
          for (const px of [rx, vx, Bx]) Tx && Kx <= 8 * Xx(Hx, px) && (Ex = px);
          const Px = [];
          for (const rx of xx) {
            Yx(rx.mode[0], 4, Px), Yx(rx.numChars, Rx(rx.mode, Hx), Px);
            for (const xx of rx.getData()) Px.push(xx)
          }
          const Zx = 8 * Xx(Hx, Ex);
          Yx(0, Math.min(4, Zx - Px.length), Px), Yx(0, (8 - Px.length % 8) % 8, Px);
          for (let rx = 236; Px.length < Zx; rx ^= 253) Yx(rx, 8, Px);
          const Sx = Array.from({
            length: Math.ceil(Px.length / 8)
          }, (() => 0));
          return Px.forEach(((xx, Ex) => Sx[Ex >>> 3] |= xx << 7 - (7 & Ex))), new jx(Hx, Ex, Sx, cx)
        }(Sx, ox[Hx], cx, Tx, Px, fx),
        ux = function(xx) {
          let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!Ex) return xx;
          const {
            size: Hx
          } = xx, rx = Hx + 2 * Ex;
          xx.size = rx, xx.data.forEach((xx => {
            for (let Hx = 0; Hx < Ex; Hx++) xx.unshift(!1), xx.push(!1)
          }));
          for (let Kx = 0; Kx < Ex; Kx++) xx.data.unshift(Array.from({
            length: rx
          }, (xx => !1))), xx.data.push(Array.from({
            length: rx
          }, (xx => !1)));
          const vx = Kx.Border;
          xx.types.forEach((xx => {
            for (let Hx = 0; Hx < Ex; Hx++) xx.unshift(vx), xx.push(vx)
          }));
          for (let Kx = 0; Kx < Ex; Kx++) xx.types.unshift(Array.from({
            length: rx
          }, (xx => vx))), xx.types.push(Array.from({
            length: rx
          }, (xx => vx)));
          return xx
        }({
          version: Gx.version,
          maskPattern: Gx.mask,
          size: Gx.size,
          data: Gx.modules,
          types: Gx.types
        }, Zx);
      return Ex?.invert && (ux.data = ux.data.map((xx => xx.map((xx => !xx))))), Ex?.onEncoded?.(ux), ux
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);