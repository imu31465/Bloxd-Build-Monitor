export const id = 276;
export const ids = [275, 276];
export const modules = {
  39974: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Gk
    });
    var Xk = Ck(6025),
      Sk = Ck(1510),
      Tk = Ck(6077),
      wk = Ck(2007),
      ik = Ck(1402);

    function Gk(kk) {
      let {
        text: ek,
        shareLabel: Ck
      } = kk;
      const {
        t: Gk
      } = (0, Sk.D)(), [Vk, Yk] = (0, Tk.k)(), dk = void 0 !== Ck && (0, Tk.e)();
      return (0, ik.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, ik.jsx)("div", {
          className: "CopyTextRowText",
          children: ek
        }), (0, ik.jsx)(wk.d, {
          className: "CopyTextRowButton",
          onClick: () => {
            dk ? (0, Tk.g)(ek, {
              useShareSheet: !0,
              onOutcome: kk => {
                "copied" === kk && Yk()
              }
            }) : (0, Xk.k)(ek).then(Yk, (kk => {
              console.error("Failed to copy text:", kk)
            }))
          },
          disabled: Vk,
          children: Vk ? Gk("general:copied") : dk ? Ck : Gk("general:copy")
        })]
      })
    }
  },
  40359: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      DevPhoneTestOverlay: () => Pk
    });
    var Xk = Ck(62),
      Sk = Ck(39776),
      Tk = Ck(866),
      wk = Ck(733),
      ik = Ck(39974),
      Gk = Ck(6709),
      Vk = Ck(1627),
      Yk = Ck(6760),
      dk = Ck(6768),
      uk = Ck(1402);
    const Kk = "DevPhoneTest";

    function Qk() {
      const [kk, ek] = (0, Xk.useState)((() => {
        if ((0, dk.l)(window.location.hostname, (0, Yk.k)())) return window.location.href;
        const kk = (0, Yk.r)();
        return null !== kk ? (0, dk.t)(window.location.href, kk) : void 0
      }));
      return (0, Xk.useEffect)((() => {
        if (void 0 !== kk) return;
        let Ck = !0;
        return async function() {
          if ((0, Tk.l)(wk.c.localDomain)) return wk.c.localDomain;
          try {
            const kk = await fetch(Tk.d, {
                cache: "no-store"
              }),
              {
                addresses: ek
              } = await kk.json();
            return Array.isArray(ek) && "string" === typeof ek[0] ? ek[0] : null
          } catch (kk) {
            return console.warn("The dev server gave no LAN address for the phone link", kk), null
          }
        }().then((kk => {
          Ck && ek((0, dk.n)(window.location.href, kk, (0, Yk.k)()))
        })), () => {
          Ck = !1
        }
      }), [kk]), kk
    }

    function Jk(kk) {
      let {
        text: ek
      } = kk;
      const {
        data: Ck,
        size: Tk
      } = (0, Xk.useMemo)((() => (0, Sk.encode)(ek, {
        ecc: "M",
        border: 4
      })), [ek]), wk = Ck.flatMap(((kk, ek) => kk.map(((kk, Ck) => kk ? `M${Ck} ${ek}h1v1h-1z` : "")))).join("");
      return (0, uk.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${Tk} ${Tk}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": ek,
        children: [(0, uk.jsx)("rect", {
          width: Tk,
          height: Tk,
          fill: "white"
        }), (0, uk.jsx)("path", {
          d: wk,
          fill: "black"
        })]
      })
    }

    function Pk(kk) {
      let {
        onDismiss: ek
      } = kk;
      const Ck = Qk(),
        Sk = (0, Xk.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, Gk.h)("skipped"), (0, Xk.useEffect)((() => ((0, Vk.o)(Kk, {
        overridesPause: !0
      }), () => {
        (0, Vk.n)(Kk)
      })), []);
      return (0, uk.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, uk.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your", " ", (0, uk.jsx)("span", {
            "data-click-sound": "off",
            onClick: () => {
              const kk = performance.now();
              Sk.current = {
                run: (0, dk.j)(Sk.current.run, Sk.current.at, kk),
                at: kk
              }, Sk.current.run >= dk.c && ((0, Yk.b)(), ek())
            },
            children: "p"
          }), "hone"]
        }), null === Ck && (0, uk.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== Ck && void 0 !== Ck && (0, uk.jsxs)(uk.Fragment, {
          children: [(0, uk.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, uk.jsx)(Jk, {
            text: Ck
          }), (0, uk.jsx)(ik.c, {
            text: Ck,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  39776: (kk, ek, Ck) => {
    Ck.d(ek, {
      encode: () => Lk
    });
    var Xk = (kk => (kk[kk.Border = -1] = "Border", kk[kk.Data = 0] = "Data", kk[kk.Function = 1] = "Function", kk[kk.Position = 2] = "Position", kk[kk.Timing = 3] = "Timing", kk[kk.Alignment = 4] = "Alignment", kk))(Xk || {});
    const Sk = [1, 0],
      Tk = [2, 3],
      wk = [3, 2],
      ik = {
        L: [0, 1],
        M: Sk,
        Q: Tk,
        H: wk
      },
      Gk = /^\d*$/,
      Vk = /^[A-Z0-9 $%*+./:-]*$/,
      Yk = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      dk = 1,
      uk = 40,
      Kk = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      Qk = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class Jk {
      constructor(kk, ek, Ck, Xk) {
        if (this.version = kk, this.ecc = ek, kk < dk || kk > uk) throw new RangeError("Version value out of range");
        if (Xk < -1 || Xk > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * kk + 17;
        const Sk = Array.from({
          length: this.size
        }).fill(!1);
        for (let wk = 0; wk < this.size; wk++) this.modules.push(Sk.slice()), this.types.push(Sk.map((() => 0)));
        this.drawFunctionPatterns();
        const Tk = this.addEccAndInterleave(Ck);
        if (this.drawCodewords(Tk), -1 === Xk) {
          let kk = 1e9;
          for (let ek = 0; ek < 8; ek++) {
            this.applyMask(ek), this.drawFormatBits(ek);
            const Ck = this.getPenaltyScore();
            Ck < kk && (Xk = ek, kk = Ck), this.applyMask(ek)
          }
        }
        this.mask = Xk, this.applyMask(Xk), this.drawFormatBits(Xk)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(kk, ek) {
        return kk >= 0 && kk < this.size && ek >= 0 && ek < this.size && this.modules[ek][kk]
      }
      drawFunctionPatterns() {
        for (let Ck = 0; Ck < this.size; Ck++) this.setFunctionModule(6, Ck, Ck % 2 === 0, Xk.Timing), this.setFunctionModule(Ck, 6, Ck % 2 === 0, Xk.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const kk = this.getAlignmentPatternPositions(),
          ek = kk.length;
        for (let Ck = 0; Ck < ek; Ck++)
          for (let Xk = 0; Xk < ek; Xk++) 0 === Ck && 0 === Xk || 0 === Ck && Xk === ek - 1 || Ck === ek - 1 && 0 === Xk || this.drawAlignmentPattern(kk[Ck], kk[Xk]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(kk) {
        const ek = this.ecc[1] << 3 | kk;
        let Ck = ek;
        for (let Sk = 0; Sk < 10; Sk++) Ck = Ck << 1 ^ 1335 * (Ck >>> 9);
        const Xk = 21522 ^ (ek << 10 | Ck);
        for (let Sk = 0; Sk <= 5; Sk++) this.setFunctionModule(8, Sk, xk(Xk, Sk));
        this.setFunctionModule(8, 7, xk(Xk, 6)), this.setFunctionModule(8, 8, xk(Xk, 7)), this.setFunctionModule(7, 8, xk(Xk, 8));
        for (let Sk = 9; Sk < 15; Sk++) this.setFunctionModule(14 - Sk, 8, xk(Xk, Sk));
        for (let Sk = 0; Sk < 8; Sk++) this.setFunctionModule(this.size - 1 - Sk, 8, xk(Xk, Sk));
        for (let Sk = 8; Sk < 15; Sk++) this.setFunctionModule(8, this.size - 15 + Sk, xk(Xk, Sk));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let kk = this.version;
        for (let Ck = 0; Ck < 12; Ck++) kk = kk << 1 ^ 7973 * (kk >>> 11);
        const ek = this.version << 12 | kk;
        for (let Ck = 0; Ck < 18; Ck++) {
          const kk = xk(ek, Ck),
            Xk = this.size - 11 + Ck % 3,
            Sk = Math.floor(Ck / 3);
          this.setFunctionModule(Xk, Sk, kk), this.setFunctionModule(Sk, Xk, kk)
        }
      }
      drawFinderPattern(kk, ek) {
        for (let Ck = -4; Ck <= 4; Ck++)
          for (let Sk = -4; Sk <= 4; Sk++) {
            const Tk = Math.max(Math.abs(Sk), Math.abs(Ck)),
              wk = kk + Sk,
              ik = ek + Ck;
            wk >= 0 && wk < this.size && ik >= 0 && ik < this.size && this.setFunctionModule(wk, ik, 2 !== Tk && 4 !== Tk, Xk.Position)
          }
      }
      drawAlignmentPattern(kk, ek) {
        for (let Ck = -2; Ck <= 2; Ck++)
          for (let Sk = -2; Sk <= 2; Sk++) this.setFunctionModule(kk + Sk, ek + Ck, 1 !== Math.max(Math.abs(Sk), Math.abs(Ck)), Xk.Alignment)
      }
      setFunctionModule(kk, ek, Ck) {
        let Sk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Xk.Function;
        this.modules[ek][kk] = Ck, this.types[ek][kk] = Sk
      }
      addEccAndInterleave(kk) {
        const ek = this.version,
          Ck = this.ecc;
        if (kk.length !== rk(ek, Ck)) throw new RangeError("Invalid argument");
        const Xk = Qk[Ck[0]][ek],
          Sk = Kk[Ck[0]][ek],
          Tk = Math.floor(bk(ek) / 8),
          wk = Xk - Tk % Xk,
          ik = Math.floor(Tk / Xk),
          Gk = [],
          Vk = function(kk) {
            if (kk < 1 || kk > 255) throw new RangeError("Degree out of range");
            const ek = [];
            for (let Xk = 0; Xk < kk - 1; Xk++) ek.push(0);
            ek.push(1);
            let Ck = 1;
            for (let Xk = 0; Xk < kk; Xk++) {
              for (let kk = 0; kk < ek.length; kk++) ek[kk] = jk(ek[kk], Ck), kk + 1 < ek.length && (ek[kk] ^= ek[kk + 1]);
              Ck = jk(Ck, 2)
            }
            return ek
          }(Sk);
        for (let dk = 0, uk = 0; dk < Xk; dk++) {
          const ek = kk.slice(uk, uk + ik - Sk + (dk < wk ? 0 : 1));
          uk += ek.length;
          const Ck = Mk(ek, Vk);
          dk < wk && ek.push(0), Gk.push(ek.concat(Ck))
        }
        const Yk = [];
        for (let dk = 0; dk < Gk[0].length; dk++) Gk.forEach(((kk, ek) => {
          (dk !== ik - Sk || ek >= wk) && Yk.push(kk[dk])
        }));
        return Yk
      }
      drawCodewords(kk) {
        if (kk.length !== Math.floor(bk(this.version) / 8)) throw new RangeError("Invalid argument");
        let ek = 0;
        for (let Ck = this.size - 1; Ck >= 1; Ck -= 2) {
          6 === Ck && (Ck = 5);
          for (let Xk = 0; Xk < this.size; Xk++)
            for (let Sk = 0; Sk < 2; Sk++) {
              const Tk = Ck - Sk,
                wk = 0 === (Ck + 1 & 2) ? this.size - 1 - Xk : Xk;
              !this.types[wk][Tk] && ek < 8 * kk.length && (this.modules[wk][Tk] = xk(kk[ek >>> 3], 7 - (7 & ek)), ek++)
            }
        }
      }
      applyMask(kk) {
        if (kk < 0 || kk > 7) throw new RangeError("Mask value out of range");
        for (let ek = 0; ek < this.size; ek++)
          for (let Ck = 0; Ck < this.size; Ck++) {
            let Xk;
            switch (kk) {
              case 0:
                Xk = (Ck + ek) % 2 === 0;
                break;
              case 1:
                Xk = ek % 2 === 0;
                break;
              case 2:
                Xk = Ck % 3 === 0;
                break;
              case 3:
                Xk = (Ck + ek) % 3 === 0;
                break;
              case 4:
                Xk = (Math.floor(Ck / 3) + Math.floor(ek / 2)) % 2 === 0;
                break;
              case 5:
                Xk = Ck * ek % 2 + Ck * ek % 3 === 0;
                break;
              case 6:
                Xk = (Ck * ek % 2 + Ck * ek % 3) % 2 === 0;
                break;
              case 7:
                Xk = ((Ck + ek) % 2 + Ck * ek % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[ek][Ck] && Xk && (this.modules[ek][Ck] = !this.modules[ek][Ck])
          }
      }
      getPenaltyScore() {
        let kk = 0;
        for (let Xk = 0; Xk < this.size; Xk++) {
          let ek = !1,
            Ck = 0;
          const Sk = [0, 0, 0, 0, 0, 0, 0];
          for (let Tk = 0; Tk < this.size; Tk++) this.modules[Xk][Tk] === ek ? (Ck++, 5 === Ck ? kk += 3 : Ck > 5 && kk++) : (this.finderPenaltyAddHistory(Ck, Sk), ek || (kk += 40 * this.finderPenaltyCountPatterns(Sk)), ek = this.modules[Xk][Tk], Ck = 1);
          kk += 40 * this.finderPenaltyTerminateAndCount(ek, Ck, Sk)
        }
        for (let Xk = 0; Xk < this.size; Xk++) {
          let ek = !1,
            Ck = 0;
          const Sk = [0, 0, 0, 0, 0, 0, 0];
          for (let Tk = 0; Tk < this.size; Tk++) this.modules[Tk][Xk] === ek ? (Ck++, 5 === Ck ? kk += 3 : Ck > 5 && kk++) : (this.finderPenaltyAddHistory(Ck, Sk), ek || (kk += 40 * this.finderPenaltyCountPatterns(Sk)), ek = this.modules[Tk][Xk], Ck = 1);
          kk += 40 * this.finderPenaltyTerminateAndCount(ek, Ck, Sk)
        }
        for (let Xk = 0; Xk < this.size - 1; Xk++)
          for (let ek = 0; ek < this.size - 1; ek++) {
            const Ck = this.modules[Xk][ek];
            Ck === this.modules[Xk][ek + 1] && Ck === this.modules[Xk + 1][ek] && Ck === this.modules[Xk + 1][ek + 1] && (kk += 3)
          }
        let ek = 0;
        for (const Xk of this.modules) ek = Xk.reduce(((kk, ek) => kk + (ek ? 1 : 0)), ek);
        const Ck = this.size * this.size;
        return kk += 10 * (Math.ceil(Math.abs(20 * ek - 10 * Ck) / Ck) - 1), kk
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const kk = Math.floor(this.version / 7) + 2,
            ek = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * kk - 2)),
            Ck = [6];
          for (let Xk = this.size - 7; Ck.length < kk; Xk -= ek) Ck.splice(1, 0, Xk);
          return Ck
        }
      }
      finderPenaltyCountPatterns(kk) {
        const ek = kk[1],
          Ck = ek > 0 && kk[2] === ek && kk[3] === 3 * ek && kk[4] === ek && kk[5] === ek;
        return (Ck && kk[0] >= 4 * ek && kk[6] >= ek ? 1 : 0) + (Ck && kk[6] >= 4 * ek && kk[0] >= ek ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(kk, ek, Ck) {
        return kk && (this.finderPenaltyAddHistory(ek, Ck), ek = 0), ek += this.size, this.finderPenaltyAddHistory(ek, Ck), this.finderPenaltyCountPatterns(Ck)
      }
      finderPenaltyAddHistory(kk, ek) {
        0 === ek[0] && (kk += this.size), ek.pop(), ek.unshift(kk)
      }
    }

    function Pk(kk, ek, Ck) {
      if (ek < 0 || ek > 31 || kk >>> ek !== 0) throw new RangeError("Value out of range");
      for (let Xk = ek - 1; Xk >= 0; Xk--) Ck.push(kk >>> Xk & 1)
    }

    function xk(kk, ek) {
      return 0 !== (kk >>> ek & 1)
    }
    class ck {
      constructor(kk, ek, Ck) {
        if (this.mode = kk, this.numChars = ek, this.bitData = Ck, ek < 0) throw new RangeError("Invalid argument");
        this.bitData = Ck.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const Ak = [1, 10, 12, 14],
      yk = [2, 9, 11, 13],
      Uk = [4, 8, 16, 16];

    function Rk(kk, ek) {
      return kk[Math.floor((ek + 7) / 17) + 1]
    }

    function lk(kk) {
      const ek = [];
      for (const Ck of kk) Pk(Ck, 8, ek);
      return new ck(Uk, kk.length, ek)
    }

    function pk(kk) {
      if (!fk(kk)) throw new RangeError("String contains non-numeric characters");
      const ek = [];
      for (let Ck = 0; Ck < kk.length;) {
        const Xk = Math.min(kk.length - Ck, 3);
        Pk(Number.parseInt(kk.substring(Ck, Ck + Xk), 10), 3 * Xk + 1, ek), Ck += Xk
      }
      return new ck(Ak, kk.length, ek)
    }

    function nk(kk) {
      if (!Zk(kk)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const ek = [];
      let Ck;
      for (Ck = 0; Ck + 2 <= kk.length; Ck += 2) {
        let Xk = 45 * Yk.indexOf(kk.charAt(Ck));
        Xk += Yk.indexOf(kk.charAt(Ck + 1)), Pk(Xk, 11, ek)
      }
      return Ck < kk.length && Pk(Yk.indexOf(kk.charAt(Ck)), 6, ek), new ck(yk, kk.length, ek)
    }

    function fk(kk) {
      return Gk.test(kk)
    }

    function Zk(kk) {
      return Vk.test(kk)
    }

    function ak(kk, ek) {
      let Ck = 0;
      for (const Xk of kk) {
        const kk = Rk(Xk.mode, ek);
        if (Xk.numChars >= 1 << kk) return Number.POSITIVE_INFINITY;
        Ck += 4 + kk + Xk.bitData.length
      }
      return Ck
    }

    function qk(kk) {
      kk = encodeURI(kk);
      const ek = [];
      for (let Ck = 0; Ck < kk.length; Ck++) "%" !== kk.charAt(Ck) ? ek.push(kk.charCodeAt(Ck)) : (ek.push(Number.parseInt(kk.substring(Ck + 1, Ck + 3), 16)), Ck += 2);
      return ek
    }

    function bk(kk) {
      if (kk < dk || kk > uk) throw new RangeError("Version number out of range");
      let ek = (16 * kk + 128) * kk + 64;
      if (kk >= 2) {
        const Ck = Math.floor(kk / 7) + 2;
        ek -= (25 * Ck - 10) * Ck - 55, kk >= 7 && (ek -= 36)
      }
      return ek
    }

    function rk(kk, ek) {
      return Math.floor(bk(kk) / 8) - Kk[ek[0]][kk] * Qk[ek[0]][kk]
    }

    function Mk(kk, ek) {
      const Ck = ek.map((kk => 0));
      for (const Xk of kk) {
        const kk = Xk ^ Ck.shift();
        Ck.push(0), ek.forEach(((ek, Xk) => Ck[Xk] ^= jk(ek, kk)))
      }
      return Ck
    }

    function jk(kk, ek) {
      if (kk >>> 8 !== 0 || ek >>> 8 !== 0) throw new RangeError("Byte out of range");
      let Ck = 0;
      for (let Xk = 7; Xk >= 0; Xk--) Ck = Ck << 1 ^ 285 * (Ck >>> 7), Ck ^= (ek >>> Xk & 1) * kk;
      return Ck
    }

    function Lk(kk, ek) {
      const {
        ecc: Ck = "L",
        boostEcc: Gk = !1,
        minVersion: Vk = 1,
        maxVersion: Yk = 40,
        maskPattern: Kk = -1,
        border: Qk = 1
      } = ek || {}, xk = "string" === typeof kk ? "" === (ck = kk) ? [] : fk(ck) ? [pk(ck)] : Zk(ck) ? [nk(ck)] : [lk(qk(ck))] : Array.isArray(kk) ? [lk(kk)] : void 0;
      var ck;
      if (!xk) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof kk);
      const Ak = function(kk, ek) {
          let Ck, Xk, ik = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Gk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            Vk = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            Yk = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(dk <= ik && ik <= Gk && Gk <= uk) || Vk < -1 || Vk > 7) throw new RangeError("Invalid value");
          for (Ck = ik;; Ck++) {
            const Sk = 8 * rk(Ck, ek),
              Tk = ak(kk, Ck);
            if (Tk <= Sk) {
              Xk = Tk;
              break
            }
            if (Ck >= Gk) throw new RangeError("Data too long")
          }
          for (const dk of [Sk, Tk, wk]) Yk && Xk <= 8 * rk(Ck, dk) && (ek = dk);
          const Kk = [];
          for (const Sk of kk) {
            Pk(Sk.mode[0], 4, Kk), Pk(Sk.numChars, Rk(Sk.mode, Ck), Kk);
            for (const kk of Sk.getData()) Kk.push(kk)
          }
          const Qk = 8 * rk(Ck, ek);
          Pk(0, Math.min(4, Qk - Kk.length), Kk), Pk(0, (8 - Kk.length % 8) % 8, Kk);
          for (let Sk = 236; Kk.length < Qk; Sk ^= 253) Pk(Sk, 8, Kk);
          const xk = Array.from({
            length: Math.ceil(Kk.length / 8)
          }, (() => 0));
          return Kk.forEach(((kk, ek) => xk[ek >>> 3] |= kk << 7 - (7 & ek))), new Jk(Ck, ek, xk, Vk)
        }(xk, ik[Ck], Vk, Yk, Kk, Gk),
        yk = function(kk) {
          let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!ek) return kk;
          const {
            size: Ck
          } = kk, Sk = Ck + 2 * ek;
          kk.size = Sk, kk.data.forEach((kk => {
            for (let Ck = 0; Ck < ek; Ck++) kk.unshift(!1), kk.push(!1)
          }));
          for (let Xk = 0; Xk < ek; Xk++) kk.data.unshift(Array.from({
            length: Sk
          }, (kk => !1))), kk.data.push(Array.from({
            length: Sk
          }, (kk => !1)));
          const Tk = Xk.Border;
          kk.types.forEach((kk => {
            for (let Ck = 0; Ck < ek; Ck++) kk.unshift(Tk), kk.push(Tk)
          }));
          for (let Xk = 0; Xk < ek; Xk++) kk.types.unshift(Array.from({
            length: Sk
          }, (kk => Tk))), kk.types.push(Array.from({
            length: Sk
          }, (kk => Tk)));
          return kk
        }({
          version: Ak.version,
          maskPattern: Ak.mask,
          size: Ak.size,
          data: Ak.modules,
          types: Ak.types
        }, Qk);
      return ek?.invert && (yk.data = yk.data.map((kk => kk.map((kk => !kk))))), ek?.onEncoded?.(yk), yk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);