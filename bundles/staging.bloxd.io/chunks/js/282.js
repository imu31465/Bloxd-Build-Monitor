export const id = 282;
export const ids = [281, 282];
export const modules = {
  38983: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => ck
    });
    var rk = jk(5378),
      Yk = jk(1528),
      Qk = jk(5415),
      wk = jk(1970),
      Tk = jk(1413);

    function ck(kk) {
      let {
        text: Rk,
        shareLabel: jk
      } = kk;
      const {
        t: ck
      } = (0, Yk.D)(), [yk, Uk] = (0, Qk.j)(), Ak = void 0 !== jk && (0, Qk.e)();
      return (0, Tk.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, Tk.jsx)("div", {
          className: "CopyTextRowText",
          children: Rk
        }), (0, Tk.jsx)(wk.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            Ak ? (0, Qk.g)(Rk, {
              useShareSheet: !0,
              onOutcome: kk => {
                "copied" === kk && Uk()
              }
            }) : ((0, rk.j)(Rk).catch((kk => {
              console.error("Failed to copy text:", kk)
            })), Uk())
          },
          disabled: yk,
          children: yk ? ck("general:copied") : Ak ? jk : ck("general:copy")
        })]
      })
    }
  },
  39339: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      DevPhoneTestOverlay: () => Dk
    });
    var rk = jk(76),
      Yk = jk(38764),
      Qk = jk(878),
      wk = jk(429),
      Tk = jk(38983),
      ck = jk(6115),
      yk = jk(1650),
      Uk = jk(6145),
      Ak = jk(6149),
      Ck = jk(1413);
    const Ek = "DevPhoneTest";

    function Gk() {
      const [kk, Rk] = (0, rk.useState)((() => {
        if ((0, Ak.k)(window.location.hostname, (0, Uk.q)())) return window.location.href;
        const kk = (0, Uk.w)();
        return null !== kk ? (0, Ak.t)(window.location.href, kk) : void 0
      }));
      return (0, rk.useEffect)((() => {
        if (void 0 !== kk) return;
        let jk = !0;
        return async function() {
          if ((0, Qk.o)(wk.b.localDomain)) return wk.b.localDomain;
          try {
            const kk = await fetch(Qk.b, {
                cache: "no-store"
              }),
              {
                addresses: Rk
              } = await kk.json();
            return Array.isArray(Rk) && "string" === typeof Rk[0] ? Rk[0] : null
          } catch (kk) {
            return console.warn("The dev server gave no LAN address for the phone link", kk), null
          }
        }().then((kk => {
          jk && Rk((0, Ak.o)(window.location.href, kk, (0, Uk.q)()))
        })), () => {
          jk = !1
        }
      }), [kk]), kk
    }

    function Lk(kk) {
      let {
        text: Rk
      } = kk;
      const {
        data: jk,
        size: Qk
      } = (0, rk.useMemo)((() => (0, Yk.encode)(Rk, {
        ecc: "M",
        border: 4
      })), [Rk]), wk = jk.flatMap(((kk, Rk) => kk.map(((kk, jk) => kk ? `M${jk} ${Rk}h1v1h-1z` : "")))).join("");
      return (0, Ck.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${Qk} ${Qk}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": Rk,
        children: [(0, Ck.jsx)("rect", {
          width: Qk,
          height: Qk,
          fill: "white"
        }), (0, Ck.jsx)("path", {
          d: wk,
          fill: "black"
        })]
      })
    }

    function Dk(kk) {
      let {
        onDismiss: Rk
      } = kk;
      const jk = Gk(),
        Yk = (0, rk.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, ck.g)("skipped"), (0, rk.useEffect)((() => ((0, yk.w)(Ek, {
        overridesPause: !0
      }), () => {
        (0, yk.t)(Ek)
      })), []);
      return (0, Ck.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, Ck.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, Ck.jsx)("span", {
            onClick: () => {
              const kk = performance.now();
              Yk.current = {
                run: (0, Ak.j)(Yk.current.run, Yk.current.at, kk),
                at: kk
              }, Yk.current.run >= Ak.e && ((0, Uk.e)(), Rk())
            },
            children: "p"
          }), "hone"]
        }), null === jk && (0, Ck.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== jk && void 0 !== jk && (0, Ck.jsxs)(Ck.Fragment, {
          children: [(0, Ck.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, Ck.jsx)(Lk, {
            text: jk
          }), (0, Ck.jsx)(Tk.e, {
            text: jk,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  38764: (kk, Rk, jk) => {
    jk.d(Rk, {
      encode: () => xk
    });
    var rk = (kk => (kk[kk.Border = -1] = "Border", kk[kk.Data = 0] = "Data", kk[kk.Function = 1] = "Function", kk[kk.Position = 2] = "Position", kk[kk.Timing = 3] = "Timing", kk[kk.Alignment = 4] = "Alignment", kk))(rk || {});
    const Yk = [1, 0],
      Qk = [2, 3],
      wk = [3, 2],
      Tk = {
        L: [0, 1],
        M: Yk,
        Q: Qk,
        H: wk
      },
      ck = /^\d*$/,
      yk = /^[A-Z0-9 $%*+./:-]*$/,
      Uk = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      Ak = 1,
      Ck = 40,
      Ek = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      Gk = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class Lk {
      constructor(kk, Rk, jk, rk) {
        if (this.version = kk, this.ecc = Rk, kk < Ak || kk > Ck) throw new RangeError("Version value out of range");
        if (rk < -1 || rk > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * kk + 17;
        const Yk = Array.from({
          length: this.size
        }).fill(!1);
        for (let wk = 0; wk < this.size; wk++) this.modules.push(Yk.slice()), this.types.push(Yk.map((() => 0)));
        this.drawFunctionPatterns();
        const Qk = this.addEccAndInterleave(jk);
        if (this.drawCodewords(Qk), -1 === rk) {
          let kk = 1e9;
          for (let Rk = 0; Rk < 8; Rk++) {
            this.applyMask(Rk), this.drawFormatBits(Rk);
            const jk = this.getPenaltyScore();
            jk < kk && (rk = Rk, kk = jk), this.applyMask(Rk)
          }
        }
        this.mask = rk, this.applyMask(rk), this.drawFormatBits(rk)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(kk, Rk) {
        return kk >= 0 && kk < this.size && Rk >= 0 && Rk < this.size && this.modules[Rk][kk]
      }
      drawFunctionPatterns() {
        for (let jk = 0; jk < this.size; jk++) this.setFunctionModule(6, jk, jk % 2 === 0, rk.Timing), this.setFunctionModule(jk, 6, jk % 2 === 0, rk.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const kk = this.getAlignmentPatternPositions(),
          Rk = kk.length;
        for (let jk = 0; jk < Rk; jk++)
          for (let rk = 0; rk < Rk; rk++) 0 === jk && 0 === rk || 0 === jk && rk === Rk - 1 || jk === Rk - 1 && 0 === rk || this.drawAlignmentPattern(kk[jk], kk[rk]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(kk) {
        const Rk = this.ecc[1] << 3 | kk;
        let jk = Rk;
        for (let Yk = 0; Yk < 10; Yk++) jk = jk << 1 ^ 1335 * (jk >>> 9);
        const rk = 21522 ^ (Rk << 10 | jk);
        for (let Yk = 0; Yk <= 5; Yk++) this.setFunctionModule(8, Yk, bk(rk, Yk));
        this.setFunctionModule(8, 7, bk(rk, 6)), this.setFunctionModule(8, 8, bk(rk, 7)), this.setFunctionModule(7, 8, bk(rk, 8));
        for (let Yk = 9; Yk < 15; Yk++) this.setFunctionModule(14 - Yk, 8, bk(rk, Yk));
        for (let Yk = 0; Yk < 8; Yk++) this.setFunctionModule(this.size - 1 - Yk, 8, bk(rk, Yk));
        for (let Yk = 8; Yk < 15; Yk++) this.setFunctionModule(8, this.size - 15 + Yk, bk(rk, Yk));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let kk = this.version;
        for (let jk = 0; jk < 12; jk++) kk = kk << 1 ^ 7973 * (kk >>> 11);
        const Rk = this.version << 12 | kk;
        for (let jk = 0; jk < 18; jk++) {
          const kk = bk(Rk, jk),
            rk = this.size - 11 + jk % 3,
            Yk = Math.floor(jk / 3);
          this.setFunctionModule(rk, Yk, kk), this.setFunctionModule(Yk, rk, kk)
        }
      }
      drawFinderPattern(kk, Rk) {
        for (let jk = -4; jk <= 4; jk++)
          for (let Yk = -4; Yk <= 4; Yk++) {
            const Qk = Math.max(Math.abs(Yk), Math.abs(jk)),
              wk = kk + Yk,
              Tk = Rk + jk;
            wk >= 0 && wk < this.size && Tk >= 0 && Tk < this.size && this.setFunctionModule(wk, Tk, 2 !== Qk && 4 !== Qk, rk.Position)
          }
      }
      drawAlignmentPattern(kk, Rk) {
        for (let jk = -2; jk <= 2; jk++)
          for (let Yk = -2; Yk <= 2; Yk++) this.setFunctionModule(kk + Yk, Rk + jk, 1 !== Math.max(Math.abs(Yk), Math.abs(jk)), rk.Alignment)
      }
      setFunctionModule(kk, Rk, jk) {
        let Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rk.Function;
        this.modules[Rk][kk] = jk, this.types[Rk][kk] = Yk
      }
      addEccAndInterleave(kk) {
        const Rk = this.version,
          jk = this.ecc;
        if (kk.length !== Zk(Rk, jk)) throw new RangeError("Invalid argument");
        const rk = Gk[jk[0]][Rk],
          Yk = Ek[jk[0]][Rk],
          Qk = Math.floor(Hk(Rk) / 8),
          wk = rk - Qk % rk,
          Tk = Math.floor(Qk / rk),
          ck = [],
          yk = function(kk) {
            if (kk < 1 || kk > 255) throw new RangeError("Degree out of range");
            const Rk = [];
            for (let rk = 0; rk < kk - 1; rk++) Rk.push(0);
            Rk.push(1);
            let jk = 1;
            for (let rk = 0; rk < kk; rk++) {
              for (let kk = 0; kk < Rk.length; kk++) Rk[kk] = Xk(Rk[kk], jk), kk + 1 < Rk.length && (Rk[kk] ^= Rk[kk + 1]);
              jk = Xk(jk, 2)
            }
            return Rk
          }(Yk);
        for (let Ak = 0, Ck = 0; Ak < rk; Ak++) {
          const Rk = kk.slice(Ck, Ck + Tk - Yk + (Ak < wk ? 0 : 1));
          Ck += Rk.length;
          const jk = tk(Rk, yk);
          Ak < wk && Rk.push(0), ck.push(Rk.concat(jk))
        }
        const Uk = [];
        for (let Ak = 0; Ak < ck[0].length; Ak++) ck.forEach(((kk, Rk) => {
          (Ak !== Tk - Yk || Rk >= wk) && Uk.push(kk[Ak])
        }));
        return Uk
      }
      drawCodewords(kk) {
        if (kk.length !== Math.floor(Hk(this.version) / 8)) throw new RangeError("Invalid argument");
        let Rk = 0;
        for (let jk = this.size - 1; jk >= 1; jk -= 2) {
          6 === jk && (jk = 5);
          for (let rk = 0; rk < this.size; rk++)
            for (let Yk = 0; Yk < 2; Yk++) {
              const Qk = jk - Yk,
                wk = 0 === (jk + 1 & 2) ? this.size - 1 - rk : rk;
              !this.types[wk][Qk] && Rk < 8 * kk.length && (this.modules[wk][Qk] = bk(kk[Rk >>> 3], 7 - (7 & Rk)), Rk++)
            }
        }
      }
      applyMask(kk) {
        if (kk < 0 || kk > 7) throw new RangeError("Mask value out of range");
        for (let Rk = 0; Rk < this.size; Rk++)
          for (let jk = 0; jk < this.size; jk++) {
            let rk;
            switch (kk) {
              case 0:
                rk = (jk + Rk) % 2 === 0;
                break;
              case 1:
                rk = Rk % 2 === 0;
                break;
              case 2:
                rk = jk % 3 === 0;
                break;
              case 3:
                rk = (jk + Rk) % 3 === 0;
                break;
              case 4:
                rk = (Math.floor(jk / 3) + Math.floor(Rk / 2)) % 2 === 0;
                break;
              case 5:
                rk = jk * Rk % 2 + jk * Rk % 3 === 0;
                break;
              case 6:
                rk = (jk * Rk % 2 + jk * Rk % 3) % 2 === 0;
                break;
              case 7:
                rk = ((jk + Rk) % 2 + jk * Rk % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[Rk][jk] && rk && (this.modules[Rk][jk] = !this.modules[Rk][jk])
          }
      }
      getPenaltyScore() {
        let kk = 0;
        for (let rk = 0; rk < this.size; rk++) {
          let Rk = !1,
            jk = 0;
          const Yk = [0, 0, 0, 0, 0, 0, 0];
          for (let Qk = 0; Qk < this.size; Qk++) this.modules[rk][Qk] === Rk ? (jk++, 5 === jk ? kk += 3 : jk > 5 && kk++) : (this.finderPenaltyAddHistory(jk, Yk), Rk || (kk += 40 * this.finderPenaltyCountPatterns(Yk)), Rk = this.modules[rk][Qk], jk = 1);
          kk += 40 * this.finderPenaltyTerminateAndCount(Rk, jk, Yk)
        }
        for (let rk = 0; rk < this.size; rk++) {
          let Rk = !1,
            jk = 0;
          const Yk = [0, 0, 0, 0, 0, 0, 0];
          for (let Qk = 0; Qk < this.size; Qk++) this.modules[Qk][rk] === Rk ? (jk++, 5 === jk ? kk += 3 : jk > 5 && kk++) : (this.finderPenaltyAddHistory(jk, Yk), Rk || (kk += 40 * this.finderPenaltyCountPatterns(Yk)), Rk = this.modules[Qk][rk], jk = 1);
          kk += 40 * this.finderPenaltyTerminateAndCount(Rk, jk, Yk)
        }
        for (let rk = 0; rk < this.size - 1; rk++)
          for (let Rk = 0; Rk < this.size - 1; Rk++) {
            const jk = this.modules[rk][Rk];
            jk === this.modules[rk][Rk + 1] && jk === this.modules[rk + 1][Rk] && jk === this.modules[rk + 1][Rk + 1] && (kk += 3)
          }
        let Rk = 0;
        for (const rk of this.modules) Rk = rk.reduce(((kk, Rk) => kk + (Rk ? 1 : 0)), Rk);
        const jk = this.size * this.size;
        return kk += 10 * (Math.ceil(Math.abs(20 * Rk - 10 * jk) / jk) - 1), kk
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const kk = Math.floor(this.version / 7) + 2,
            Rk = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * kk - 2)),
            jk = [6];
          for (let rk = this.size - 7; jk.length < kk; rk -= Rk) jk.splice(1, 0, rk);
          return jk
        }
      }
      finderPenaltyCountPatterns(kk) {
        const Rk = kk[1],
          jk = Rk > 0 && kk[2] === Rk && kk[3] === 3 * Rk && kk[4] === Rk && kk[5] === Rk;
        return (jk && kk[0] >= 4 * Rk && kk[6] >= Rk ? 1 : 0) + (jk && kk[6] >= 4 * Rk && kk[0] >= Rk ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(kk, Rk, jk) {
        return kk && (this.finderPenaltyAddHistory(Rk, jk), Rk = 0), Rk += this.size, this.finderPenaltyAddHistory(Rk, jk), this.finderPenaltyCountPatterns(jk)
      }
      finderPenaltyAddHistory(kk, Rk) {
        0 === Rk[0] && (kk += this.size), Rk.pop(), Rk.unshift(kk)
      }
    }

    function Dk(kk, Rk, jk) {
      if (Rk < 0 || Rk > 31 || kk >>> Rk !== 0) throw new RangeError("Value out of range");
      for (let rk = Rk - 1; rk >= 0; rk--) jk.push(kk >>> rk & 1)
    }

    function bk(kk, Rk) {
      return 0 !== (kk >>> Rk & 1)
    }
    class Bk {
      constructor(kk, Rk, jk) {
        if (this.mode = kk, this.numChars = Rk, this.bitData = jk, Rk < 0) throw new RangeError("Invalid argument");
        this.bitData = jk.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const Ik = [1, 10, 12, 14],
      dk = [2, 9, 11, 13],
      lk = [4, 8, 16, 16];

    function Sk(kk, Rk) {
      return kk[Math.floor((Rk + 7) / 17) + 1]
    }

    function qk(kk) {
      const Rk = [];
      for (const jk of kk) Dk(jk, 8, Rk);
      return new Bk(lk, kk.length, Rk)
    }

    function nk(kk) {
      if (!ak(kk)) throw new RangeError("String contains non-numeric characters");
      const Rk = [];
      for (let jk = 0; jk < kk.length;) {
        const rk = Math.min(kk.length - jk, 3);
        Dk(Number.parseInt(kk.substring(jk, jk + rk), 10), 3 * rk + 1, Rk), jk += rk
      }
      return new Bk(Ik, kk.length, Rk)
    }

    function Kk(kk) {
      if (!pk(kk)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const Rk = [];
      let jk;
      for (jk = 0; jk + 2 <= kk.length; jk += 2) {
        let rk = 45 * Uk.indexOf(kk.charAt(jk));
        rk += Uk.indexOf(kk.charAt(jk + 1)), Dk(rk, 11, Rk)
      }
      return jk < kk.length && Dk(Uk.indexOf(kk.charAt(jk)), 6, Rk), new Bk(dk, kk.length, Rk)
    }

    function ak(kk) {
      return ck.test(kk)
    }

    function pk(kk) {
      return yk.test(kk)
    }

    function zk(kk, Rk) {
      let jk = 0;
      for (const rk of kk) {
        const kk = Sk(rk.mode, Rk);
        if (rk.numChars >= 1 << kk) return Number.POSITIVE_INFINITY;
        jk += 4 + kk + rk.bitData.length
      }
      return jk
    }

    function Fk(kk) {
      kk = encodeURI(kk);
      const Rk = [];
      for (let jk = 0; jk < kk.length; jk++) "%" !== kk.charAt(jk) ? Rk.push(kk.charCodeAt(jk)) : (Rk.push(Number.parseInt(kk.substring(jk + 1, jk + 3), 16)), jk += 2);
      return Rk
    }

    function Hk(kk) {
      if (kk < Ak || kk > Ck) throw new RangeError("Version number out of range");
      let Rk = (16 * kk + 128) * kk + 64;
      if (kk >= 2) {
        const jk = Math.floor(kk / 7) + 2;
        Rk -= (25 * jk - 10) * jk - 55, kk >= 7 && (Rk -= 36)
      }
      return Rk
    }

    function Zk(kk, Rk) {
      return Math.floor(Hk(kk) / 8) - Ek[Rk[0]][kk] * Gk[Rk[0]][kk]
    }

    function tk(kk, Rk) {
      const jk = Rk.map((kk => 0));
      for (const rk of kk) {
        const kk = rk ^ jk.shift();
        jk.push(0), Rk.forEach(((Rk, rk) => jk[rk] ^= Xk(Rk, kk)))
      }
      return jk
    }

    function Xk(kk, Rk) {
      if (kk >>> 8 !== 0 || Rk >>> 8 !== 0) throw new RangeError("Byte out of range");
      let jk = 0;
      for (let rk = 7; rk >= 0; rk--) jk = jk << 1 ^ 285 * (jk >>> 7), jk ^= (Rk >>> rk & 1) * kk;
      return jk
    }

    function xk(kk, Rk) {
      const {
        ecc: jk = "L",
        boostEcc: ck = !1,
        minVersion: yk = 1,
        maxVersion: Uk = 40,
        maskPattern: Ek = -1,
        border: Gk = 1
      } = Rk || {}, bk = "string" === typeof kk ? "" === (Bk = kk) ? [] : ak(Bk) ? [nk(Bk)] : pk(Bk) ? [Kk(Bk)] : [qk(Fk(Bk))] : Array.isArray(kk) ? [qk(kk)] : void 0;
      var Bk;
      if (!bk) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof kk);
      const Ik = function(kk, Rk) {
          let jk, rk, Tk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            ck = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            yk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            Uk = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(Ak <= Tk && Tk <= ck && ck <= Ck) || yk < -1 || yk > 7) throw new RangeError("Invalid value");
          for (jk = Tk;; jk++) {
            const Yk = 8 * Zk(jk, Rk),
              Qk = zk(kk, jk);
            if (Qk <= Yk) {
              rk = Qk;
              break
            }
            if (jk >= ck) throw new RangeError("Data too long")
          }
          for (const Ak of [Yk, Qk, wk]) Uk && rk <= 8 * Zk(jk, Ak) && (Rk = Ak);
          const Ek = [];
          for (const Yk of kk) {
            Dk(Yk.mode[0], 4, Ek), Dk(Yk.numChars, Sk(Yk.mode, jk), Ek);
            for (const kk of Yk.getData()) Ek.push(kk)
          }
          const Gk = 8 * Zk(jk, Rk);
          Dk(0, Math.min(4, Gk - Ek.length), Ek), Dk(0, (8 - Ek.length % 8) % 8, Ek);
          for (let Yk = 236; Ek.length < Gk; Yk ^= 253) Dk(Yk, 8, Ek);
          const bk = Array.from({
            length: Math.ceil(Ek.length / 8)
          }, (() => 0));
          return Ek.forEach(((kk, Rk) => bk[Rk >>> 3] |= kk << 7 - (7 & Rk))), new Lk(jk, Rk, bk, yk)
        }(bk, Tk[jk], yk, Uk, Ek, ck),
        dk = function(kk) {
          let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!Rk) return kk;
          const {
            size: jk
          } = kk, Yk = jk + 2 * Rk;
          kk.size = Yk, kk.data.forEach((kk => {
            for (let jk = 0; jk < Rk; jk++) kk.unshift(!1), kk.push(!1)
          }));
          for (let rk = 0; rk < Rk; rk++) kk.data.unshift(Array.from({
            length: Yk
          }, (kk => !1))), kk.data.push(Array.from({
            length: Yk
          }, (kk => !1)));
          const Qk = rk.Border;
          kk.types.forEach((kk => {
            for (let jk = 0; jk < Rk; jk++) kk.unshift(Qk), kk.push(Qk)
          }));
          for (let rk = 0; rk < Rk; rk++) kk.types.unshift(Array.from({
            length: Yk
          }, (kk => Qk))), kk.types.push(Array.from({
            length: Yk
          }, (kk => Qk)));
          return kk
        }({
          version: Ik.version,
          maskPattern: Ik.mask,
          size: Ik.size,
          data: Ik.modules,
          types: Ik.types
        }, Gk);
      return Rk?.invert && (dk.data = dk.data.map((kk => kk.map((kk => !kk))))), Rk?.onEncoded?.(dk), dk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);