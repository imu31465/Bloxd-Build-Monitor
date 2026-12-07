export const id = 243;
export const ids = [243];
export const modules = {
  36673: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => fb
    });
    var Yb = Qb(5872),
      Vb = Qb(1477),
      Hb = Qb(4687),
      Sb = Qb(1811),
      rb = Qb(1569);

    function fb(bb) {
      let {
        text: Lb,
        shareLabel: Qb
      } = bb;
      const {
        t: fb
      } = (0, Vb.F)(), [mb, Ab] = (0, Hb.k)(), Fb = void 0 !== Qb && (0, Hb.c)();
      return (0, rb.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, rb.jsx)("div", {
          className: "CopyTextRowText",
          children: Lb
        }), (0, rb.jsx)(Sb.e, {
          className: "CopyTextRowButton",
          onClick: () => {
            Fb ? (0, Hb.g)(Lb, {
              useShareSheet: !0,
              onOutcome: bb => {
                "copied" === bb && Ab()
              }
            }) : ((0, Yb.c)(Lb).catch((bb => {
              console.error("Failed to copy text:", bb)
            })), Ab())
          },
          disabled: mb,
          children: mb ? fb("general:copied") : Fb ? Qb : fb("general:copy")
        })]
      })
    }
  },
  37012: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      DevPhoneTestOverlay: () => Zb
    });
    var Yb = Qb(73),
      Vb = (bb => (bb[bb.Border = -1] = "Border", bb[bb.Data = 0] = "Data", bb[bb.Function = 1] = "Function", bb[bb.Position = 2] = "Position", bb[bb.Timing = 3] = "Timing", bb[bb.Alignment = 4] = "Alignment", bb))(Vb || {});
    const Hb = [1, 0],
      Sb = [2, 3],
      rb = [3, 2],
      fb = {
        L: [0, 1],
        M: Hb,
        Q: Sb,
        H: rb
      },
      mb = /^\d*$/,
      Ab = /^[A-Z0-9 $%*+./:-]*$/,
      Fb = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      wb = 1,
      Xb = 40,
      Gb = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      Tb = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class kb {
      constructor(bb, Lb, Qb, Yb) {
        if (this.version = bb, this.ecc = Lb, bb < wb || bb > Xb) throw new RangeError("Version value out of range");
        if (Yb < -1 || Yb > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * bb + 17;
        const Vb = Array.from({
          length: this.size
        }).fill(!1);
        for (let Sb = 0; Sb < this.size; Sb++) this.modules.push(Vb.slice()), this.types.push(Vb.map((() => 0)));
        this.drawFunctionPatterns();
        const Hb = this.addEccAndInterleave(Qb);
        if (this.drawCodewords(Hb), -1 === Yb) {
          let bb = 1e9;
          for (let Lb = 0; Lb < 8; Lb++) {
            this.applyMask(Lb), this.drawFormatBits(Lb);
            const Qb = this.getPenaltyScore();
            Qb < bb && (Yb = Lb, bb = Qb), this.applyMask(Lb)
          }
        }
        this.mask = Yb, this.applyMask(Yb), this.drawFormatBits(Yb)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(bb, Lb) {
        return bb >= 0 && bb < this.size && Lb >= 0 && Lb < this.size && this.modules[Lb][bb]
      }
      drawFunctionPatterns() {
        for (let Qb = 0; Qb < this.size; Qb++) this.setFunctionModule(6, Qb, Qb % 2 === 0, Vb.Timing), this.setFunctionModule(Qb, 6, Qb % 2 === 0, Vb.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const bb = this.getAlignmentPatternPositions(),
          Lb = bb.length;
        for (let Qb = 0; Qb < Lb; Qb++)
          for (let Yb = 0; Yb < Lb; Yb++) 0 === Qb && 0 === Yb || 0 === Qb && Yb === Lb - 1 || Qb === Lb - 1 && 0 === Yb || this.drawAlignmentPattern(bb[Qb], bb[Yb]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(bb) {
        const Lb = this.ecc[1] << 3 | bb;
        let Qb = Lb;
        for (let Vb = 0; Vb < 10; Vb++) Qb = Qb << 1 ^ 1335 * (Qb >>> 9);
        const Yb = 21522 ^ (Lb << 10 | Qb);
        for (let Vb = 0; Vb <= 5; Vb++) this.setFunctionModule(8, Vb, ab(Yb, Vb));
        this.setFunctionModule(8, 7, ab(Yb, 6)), this.setFunctionModule(8, 8, ab(Yb, 7)), this.setFunctionModule(7, 8, ab(Yb, 8));
        for (let Vb = 9; Vb < 15; Vb++) this.setFunctionModule(14 - Vb, 8, ab(Yb, Vb));
        for (let Vb = 0; Vb < 8; Vb++) this.setFunctionModule(this.size - 1 - Vb, 8, ab(Yb, Vb));
        for (let Vb = 8; Vb < 15; Vb++) this.setFunctionModule(8, this.size - 15 + Vb, ab(Yb, Vb));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let bb = this.version;
        for (let Qb = 0; Qb < 12; Qb++) bb = bb << 1 ^ 7973 * (bb >>> 11);
        const Lb = this.version << 12 | bb;
        for (let Qb = 0; Qb < 18; Qb++) {
          const bb = ab(Lb, Qb),
            Yb = this.size - 11 + Qb % 3,
            Vb = Math.floor(Qb / 3);
          this.setFunctionModule(Yb, Vb, bb), this.setFunctionModule(Vb, Yb, bb)
        }
      }
      drawFinderPattern(bb, Lb) {
        for (let Qb = -4; Qb <= 4; Qb++)
          for (let Yb = -4; Yb <= 4; Yb++) {
            const Hb = Math.max(Math.abs(Yb), Math.abs(Qb)),
              Sb = bb + Yb,
              rb = Lb + Qb;
            Sb >= 0 && Sb < this.size && rb >= 0 && rb < this.size && this.setFunctionModule(Sb, rb, 2 !== Hb && 4 !== Hb, Vb.Position)
          }
      }
      drawAlignmentPattern(bb, Lb) {
        for (let Qb = -2; Qb <= 2; Qb++)
          for (let Yb = -2; Yb <= 2; Yb++) this.setFunctionModule(bb + Yb, Lb + Qb, 1 !== Math.max(Math.abs(Yb), Math.abs(Qb)), Vb.Alignment)
      }
      setFunctionModule(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Vb.Function;
        this.modules[Lb][bb] = Qb, this.types[Lb][bb] = Yb
      }
      addEccAndInterleave(bb) {
        const Lb = this.version,
          Qb = this.ecc;
        if (bb.length !== jb(Lb, Qb)) throw new RangeError("Invalid argument");
        const Yb = Tb[Qb[0]][Lb],
          Vb = Gb[Qb[0]][Lb],
          Hb = Math.floor(ob(Lb) / 8),
          Sb = Yb - Hb % Yb,
          rb = Math.floor(Hb / Yb),
          fb = [],
          mb = function(bb) {
            if (bb < 1 || bb > 255) throw new RangeError("Degree out of range");
            const Lb = [];
            for (let Yb = 0; Yb < bb - 1; Yb++) Lb.push(0);
            Lb.push(1);
            let Qb = 1;
            for (let Yb = 0; Yb < bb; Yb++) {
              for (let bb = 0; bb < Lb.length; bb++) Lb[bb] = Eb(Lb[bb], Qb), bb + 1 < Lb.length && (Lb[bb] ^= Lb[bb + 1]);
              Qb = Eb(Qb, 2)
            }
            return Lb
          }(Vb);
        for (let Fb = 0, wb = 0; Fb < Yb; Fb++) {
          const Lb = bb.slice(wb, wb + rb - Vb + (Fb < Sb ? 0 : 1));
          wb += Lb.length;
          const Qb = Ib(Lb, mb);
          Fb < Sb && Lb.push(0), fb.push(Lb.concat(Qb))
        }
        const Ab = [];
        for (let Fb = 0; Fb < fb[0].length; Fb++) fb.forEach(((bb, Lb) => {
          (Fb !== rb - Vb || Lb >= Sb) && Ab.push(bb[Fb])
        }));
        return Ab
      }
      drawCodewords(bb) {
        if (bb.length !== Math.floor(ob(this.version) / 8)) throw new RangeError("Invalid argument");
        let Lb = 0;
        for (let Qb = this.size - 1; Qb >= 1; Qb -= 2) {
          6 === Qb && (Qb = 5);
          for (let Yb = 0; Yb < this.size; Yb++)
            for (let Vb = 0; Vb < 2; Vb++) {
              const Hb = Qb - Vb,
                Sb = 0 === (Qb + 1 & 2) ? this.size - 1 - Yb : Yb;
              !this.types[Sb][Hb] && Lb < 8 * bb.length && (this.modules[Sb][Hb] = ab(bb[Lb >>> 3], 7 - (7 & Lb)), Lb++)
            }
        }
      }
      applyMask(bb) {
        if (bb < 0 || bb > 7) throw new RangeError("Mask value out of range");
        for (let Lb = 0; Lb < this.size; Lb++)
          for (let Qb = 0; Qb < this.size; Qb++) {
            let Yb;
            switch (bb) {
              case 0:
                Yb = (Qb + Lb) % 2 === 0;
                break;
              case 1:
                Yb = Lb % 2 === 0;
                break;
              case 2:
                Yb = Qb % 3 === 0;
                break;
              case 3:
                Yb = (Qb + Lb) % 3 === 0;
                break;
              case 4:
                Yb = (Math.floor(Qb / 3) + Math.floor(Lb / 2)) % 2 === 0;
                break;
              case 5:
                Yb = Qb * Lb % 2 + Qb * Lb % 3 === 0;
                break;
              case 6:
                Yb = (Qb * Lb % 2 + Qb * Lb % 3) % 2 === 0;
                break;
              case 7:
                Yb = ((Qb + Lb) % 2 + Qb * Lb % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[Lb][Qb] && Yb && (this.modules[Lb][Qb] = !this.modules[Lb][Qb])
          }
      }
      getPenaltyScore() {
        let bb = 0;
        for (let Yb = 0; Yb < this.size; Yb++) {
          let Lb = !1,
            Qb = 0;
          const Vb = [0, 0, 0, 0, 0, 0, 0];
          for (let Hb = 0; Hb < this.size; Hb++) this.modules[Yb][Hb] === Lb ? (Qb++, 5 === Qb ? bb += 3 : Qb > 5 && bb++) : (this.finderPenaltyAddHistory(Qb, Vb), Lb || (bb += 40 * this.finderPenaltyCountPatterns(Vb)), Lb = this.modules[Yb][Hb], Qb = 1);
          bb += 40 * this.finderPenaltyTerminateAndCount(Lb, Qb, Vb)
        }
        for (let Yb = 0; Yb < this.size; Yb++) {
          let Lb = !1,
            Qb = 0;
          const Vb = [0, 0, 0, 0, 0, 0, 0];
          for (let Hb = 0; Hb < this.size; Hb++) this.modules[Hb][Yb] === Lb ? (Qb++, 5 === Qb ? bb += 3 : Qb > 5 && bb++) : (this.finderPenaltyAddHistory(Qb, Vb), Lb || (bb += 40 * this.finderPenaltyCountPatterns(Vb)), Lb = this.modules[Hb][Yb], Qb = 1);
          bb += 40 * this.finderPenaltyTerminateAndCount(Lb, Qb, Vb)
        }
        for (let Yb = 0; Yb < this.size - 1; Yb++)
          for (let Lb = 0; Lb < this.size - 1; Lb++) {
            const Qb = this.modules[Yb][Lb];
            Qb === this.modules[Yb][Lb + 1] && Qb === this.modules[Yb + 1][Lb] && Qb === this.modules[Yb + 1][Lb + 1] && (bb += 3)
          }
        let Lb = 0;
        for (const Yb of this.modules) Lb = Yb.reduce(((bb, Lb) => bb + (Lb ? 1 : 0)), Lb);
        const Qb = this.size * this.size;
        return bb += 10 * (Math.ceil(Math.abs(20 * Lb - 10 * Qb) / Qb) - 1), bb
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const bb = Math.floor(this.version / 7) + 2,
            Lb = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * bb - 2)),
            Qb = [6];
          for (let Yb = this.size - 7; Qb.length < bb; Yb -= Lb) Qb.splice(1, 0, Yb);
          return Qb
        }
      }
      finderPenaltyCountPatterns(bb) {
        const Lb = bb[1],
          Qb = Lb > 0 && bb[2] === Lb && bb[3] === 3 * Lb && bb[4] === Lb && bb[5] === Lb;
        return (Qb && bb[0] >= 4 * Lb && bb[6] >= Lb ? 1 : 0) + (Qb && bb[6] >= 4 * Lb && bb[0] >= Lb ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(bb, Lb, Qb) {
        return bb && (this.finderPenaltyAddHistory(Lb, Qb), Lb = 0), Lb += this.size, this.finderPenaltyAddHistory(Lb, Qb), this.finderPenaltyCountPatterns(Qb)
      }
      finderPenaltyAddHistory(bb, Lb) {
        0 === Lb[0] && (bb += this.size), Lb.pop(), Lb.unshift(bb)
      }
    }

    function ib(bb, Lb, Qb) {
      if (Lb < 0 || Lb > 31 || bb >>> Lb !== 0) throw new RangeError("Value out of range");
      for (let Yb = Lb - 1; Yb >= 0; Yb--) Qb.push(bb >>> Yb & 1)
    }

    function ab(bb, Lb) {
      return 0 !== (bb >>> Lb & 1)
    }
    class lb {
      constructor(bb, Lb, Qb) {
        if (this.mode = bb, this.numChars = Lb, this.bitData = Qb, Lb < 0) throw new RangeError("Invalid argument");
        this.bitData = Qb.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const Nb = [1, 10, 12, 14],
      sb = [2, 9, 11, 13],
      xb = [4, 8, 16, 16];

    function zb(bb, Lb) {
      return bb[Math.floor((Lb + 7) / 17) + 1]
    }

    function Pb(bb) {
      const Lb = [];
      for (const Qb of bb) ib(Qb, 8, Lb);
      return new lb(xb, bb.length, Lb)
    }

    function gb(bb) {
      if (!eb(bb)) throw new RangeError("String contains non-numeric characters");
      const Lb = [];
      for (let Qb = 0; Qb < bb.length;) {
        const Yb = Math.min(bb.length - Qb, 3);
        ib(Number.parseInt(bb.substring(Qb, Qb + Yb), 10), 3 * Yb + 1, Lb), Qb += Yb
      }
      return new lb(Nb, bb.length, Lb)
    }

    function Jb(bb) {
      if (!Kb(bb)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const Lb = [];
      let Qb;
      for (Qb = 0; Qb + 2 <= bb.length; Qb += 2) {
        let Yb = 45 * Fb.indexOf(bb.charAt(Qb));
        Yb += Fb.indexOf(bb.charAt(Qb + 1)), ib(Yb, 11, Lb)
      }
      return Qb < bb.length && ib(Fb.indexOf(bb.charAt(Qb)), 6, Lb), new lb(sb, bb.length, Lb)
    }

    function eb(bb) {
      return mb.test(bb)
    }

    function Kb(bb) {
      return Ab.test(bb)
    }

    function pb(bb, Lb) {
      let Qb = 0;
      for (const Yb of bb) {
        const bb = zb(Yb.mode, Lb);
        if (Yb.numChars >= 1 << bb) return Number.POSITIVE_INFINITY;
        Qb += 4 + bb + Yb.bitData.length
      }
      return Qb
    }

    function Mb(bb) {
      bb = encodeURI(bb);
      const Lb = [];
      for (let Qb = 0; Qb < bb.length; Qb++) "%" !== bb.charAt(Qb) ? Lb.push(bb.charCodeAt(Qb)) : (Lb.push(Number.parseInt(bb.substring(Qb + 1, Qb + 3), 16)), Qb += 2);
      return Lb
    }

    function ob(bb) {
      if (bb < wb || bb > Xb) throw new RangeError("Version number out of range");
      let Lb = (16 * bb + 128) * bb + 64;
      if (bb >= 2) {
        const Qb = Math.floor(bb / 7) + 2;
        Lb -= (25 * Qb - 10) * Qb - 55, bb >= 7 && (Lb -= 36)
      }
      return Lb
    }

    function jb(bb, Lb) {
      return Math.floor(ob(bb) / 8) - Gb[Lb[0]][bb] * Tb[Lb[0]][bb]
    }

    function Ib(bb, Lb) {
      const Qb = Lb.map((bb => 0));
      for (const Yb of bb) {
        const bb = Yb ^ Qb.shift();
        Qb.push(0), Lb.forEach(((Lb, Yb) => Qb[Yb] ^= Eb(Lb, bb)))
      }
      return Qb
    }

    function Eb(bb, Lb) {
      if (bb >>> 8 !== 0 || Lb >>> 8 !== 0) throw new RangeError("Byte out of range");
      let Qb = 0;
      for (let Yb = 7; Yb >= 0; Yb--) Qb = Qb << 1 ^ 285 * (Qb >>> 7), Qb ^= (Lb >>> Yb & 1) * bb;
      return Qb
    }

    function Ob(bb, Lb) {
      const {
        ecc: Qb = "L",
        boostEcc: Yb = !1,
        minVersion: mb = 1,
        maxVersion: Ab = 40,
        maskPattern: Fb = -1,
        border: Gb = 1
      } = Lb || {}, Tb = "string" === typeof bb ? "" === (ab = bb) ? [] : eb(ab) ? [gb(ab)] : Kb(ab) ? [Jb(ab)] : [Pb(Mb(ab))] : Array.isArray(bb) ? [Pb(bb)] : void 0;
      var ab;
      if (!Tb) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof bb);
      const lb = function(bb, Lb) {
          let Qb, Yb, Vb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            fb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            mb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            Ab = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(wb <= Vb && Vb <= fb && fb <= Xb) || mb < -1 || mb > 7) throw new RangeError("Invalid value");
          for (Qb = Vb;; Qb++) {
            const Vb = 8 * jb(Qb, Lb),
              Hb = pb(bb, Qb);
            if (Hb <= Vb) {
              Yb = Hb;
              break
            }
            if (Qb >= fb) throw new RangeError("Data too long")
          }
          for (const wb of [Hb, Sb, rb]) Ab && Yb <= 8 * jb(Qb, wb) && (Lb = wb);
          const Fb = [];
          for (const Hb of bb) {
            ib(Hb.mode[0], 4, Fb), ib(Hb.numChars, zb(Hb.mode, Qb), Fb);
            for (const bb of Hb.getData()) Fb.push(bb)
          }
          const Gb = 8 * jb(Qb, Lb);
          ib(0, Math.min(4, Gb - Fb.length), Fb), ib(0, (8 - Fb.length % 8) % 8, Fb);
          for (let Hb = 236; Fb.length < Gb; Hb ^= 253) ib(Hb, 8, Fb);
          const Tb = Array.from({
            length: Math.ceil(Fb.length / 8)
          }, (() => 0));
          return Fb.forEach(((bb, Lb) => Tb[Lb >>> 3] |= bb << 7 - (7 & Lb))), new kb(Qb, Lb, Tb, mb)
        }(Tb, fb[Qb], mb, Ab, Fb, Yb),
        Nb = function(bb) {
          let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!Lb) return bb;
          const {
            size: Qb
          } = bb, Yb = Qb + 2 * Lb;
          bb.size = Yb, bb.data.forEach((bb => {
            for (let Qb = 0; Qb < Lb; Qb++) bb.unshift(!1), bb.push(!1)
          }));
          for (let Vb = 0; Vb < Lb; Vb++) bb.data.unshift(Array.from({
            length: Yb
          }, (bb => !1))), bb.data.push(Array.from({
            length: Yb
          }, (bb => !1)));
          const Hb = Vb.Border;
          bb.types.forEach((bb => {
            for (let Qb = 0; Qb < Lb; Qb++) bb.unshift(Hb), bb.push(Hb)
          }));
          for (let Vb = 0; Vb < Lb; Vb++) bb.types.unshift(Array.from({
            length: Yb
          }, (bb => Hb))), bb.types.push(Array.from({
            length: Yb
          }, (bb => Hb)));
          return bb
        }({
          version: lb.version,
          maskPattern: lb.mask,
          size: lb.size,
          data: lb.modules,
          types: lb.types
        }, Gb);
      return Lb?.invert && (Nb.data = Nb.data.map((bb => bb.map((bb => !bb))))), Lb?.onEncoded?.(Nb), Nb
    }
    var Bb = Qb(852),
      hb = Qb(391),
      tb = Qb(36673),
      Cb = Qb(5184),
      qb = Qb(1577),
      ub = Qb(5211),
      cb = Qb(5220),
      yb = Qb(1569);
    const Wb = "DevPhoneTest";

    function Db() {
      const [bb, Lb] = (0, Yb.useState)((() => (0, cb.k)(window.location.hostname, (0, ub.j)()) ? window.location.href : void 0));
      return (0, Yb.useEffect)((() => {
        if (void 0 !== bb) return;
        let Qb = !0;
        return async function() {
          if ((0, Bb.j)(hb.d.localDomain)) return hb.d.localDomain;
          try {
            const bb = await fetch(Bb.e, {
                cache: "no-store"
              }),
              {
                addresses: Lb
              } = await bb.json();
            return Array.isArray(Lb) && "string" === typeof Lb[0] ? Lb[0] : null
          } catch (bb) {
            return console.warn("The dev server gave no LAN address for the phone link", bb), null
          }
        }().then((bb => {
          Qb && Lb((0, cb.m)(window.location.href, bb, (0, ub.j)()))
        })), () => {
          Qb = !1
        }
      }), [bb]), bb
    }

    function Ub(bb) {
      let {
        text: Lb
      } = bb;
      const {
        data: Qb,
        size: Vb
      } = (0, Yb.useMemo)((() => Ob(Lb, {
        ecc: "M",
        border: 4
      })), [Lb]), Hb = Qb.flatMap(((bb, Lb) => bb.map(((bb, Qb) => bb ? `M${Qb} ${Lb}h1v1h-1z` : "")))).join("");
      return (0, yb.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${Vb} ${Vb}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": Lb,
        children: [(0, yb.jsx)("rect", {
          width: Vb,
          height: Vb,
          fill: "white"
        }), (0, yb.jsx)("path", {
          d: Hb,
          fill: "black"
        })]
      })
    }

    function Zb(bb) {
      let {
        onDismiss: Lb
      } = bb;
      const Qb = Db(),
        Vb = (0, Yb.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, Cb.e)("skipped"), (0, Yb.useEffect)((() => ((0, qb.A)(Wb, {
        overridesPause: !0
      }), () => {
        (0, qb.y)(Wb)
      })), []);
      return (0, yb.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, yb.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, yb.jsx)("span", {
            onClick: () => {
              const bb = performance.now();
              Vb.current = {
                run: (0, cb.i)(Vb.current.run, Vb.current.at, bb),
                at: bb
              }, Vb.current.run >= cb.d && ((0, ub.e)(), Lb())
            },
            children: "p"
          }), "hone"]
        }), null === Qb && (0, yb.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100)."
        }), null !== Qb && void 0 !== Qb && (0, yb.jsxs)(yb.Fragment, {
          children: [(0, yb.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, yb.jsx)(Ub, {
            text: Qb
          }), (0, yb.jsx)(tb.c, {
            text: Qb,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);