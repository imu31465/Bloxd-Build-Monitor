export const id = 244;
export const ids = [244];
export const modules = {
  36980: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ye
    });
    var le = je(5899),
      Me = je(1412),
      ae = je(4811),
      Re = je(1768),
      ne = je(1515);

    function Ye(ee) {
      let {
        text: Qe,
        shareLabel: je
      } = ee;
      const {
        t: Ye
      } = (0, Me.F)(), [re, oe] = (0, ae.g)(), Ke = void 0 !== je && (0, ae.d)();
      return (0, ne.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, ne.jsx)("div", {
          className: "CopyTextRowText",
          children: Qe
        }), (0, ne.jsx)(Re.i, {
          className: "CopyTextRowButton",
          onClick: () => {
            Ke ? (0, ae.f)(Qe, {
              useShareSheet: !0,
              onOutcome: ee => {
                "copied" === ee && oe()
              }
            }) : ((0, le.d)(Qe).catch((ee => {
              console.error("Failed to copy text:", ee)
            })), oe())
          },
          disabled: re,
          children: re ? Ye("general:copied") : Ke ? je : Ye("general:copy")
        })]
      })
    }
  },
  37300: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      DevPhoneTestOverlay: () => Ee
    });
    var le = je(69),
      Me = (ee => (ee[ee.Border = -1] = "Border", ee[ee.Data = 0] = "Data", ee[ee.Function = 1] = "Function", ee[ee.Position = 2] = "Position", ee[ee.Timing = 3] = "Timing", ee[ee.Alignment = 4] = "Alignment", ee))(Me || {});
    const ae = [1, 0],
      Re = [2, 3],
      ne = [3, 2],
      Ye = {
        L: [0, 1],
        M: ae,
        Q: Re,
        H: ne
      },
      re = /^\d*$/,
      oe = /^[A-Z0-9 $%*+./:-]*$/,
      Ke = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      ie = 1,
      Ae = 40,
      we = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      fe = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class Ne {
      constructor(ee, Qe, je, le) {
        if (this.version = ee, this.ecc = Qe, ee < ie || ee > Ae) throw new RangeError("Version value out of range");
        if (le < -1 || le > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * ee + 17;
        const Me = Array.from({
          length: this.size
        }).fill(!1);
        for (let Re = 0; Re < this.size; Re++) this.modules.push(Me.slice()), this.types.push(Me.map((() => 0)));
        this.drawFunctionPatterns();
        const ae = this.addEccAndInterleave(je);
        if (this.drawCodewords(ae), -1 === le) {
          let ee = 1e9;
          for (let Qe = 0; Qe < 8; Qe++) {
            this.applyMask(Qe), this.drawFormatBits(Qe);
            const je = this.getPenaltyScore();
            je < ee && (le = Qe, ee = je), this.applyMask(Qe)
          }
        }
        this.mask = le, this.applyMask(le), this.drawFormatBits(le)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(ee, Qe) {
        return ee >= 0 && ee < this.size && Qe >= 0 && Qe < this.size && this.modules[Qe][ee]
      }
      drawFunctionPatterns() {
        for (let je = 0; je < this.size; je++) this.setFunctionModule(6, je, je % 2 === 0, Me.Timing), this.setFunctionModule(je, 6, je % 2 === 0, Me.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const ee = this.getAlignmentPatternPositions(),
          Qe = ee.length;
        for (let je = 0; je < Qe; je++)
          for (let le = 0; le < Qe; le++) 0 === je && 0 === le || 0 === je && le === Qe - 1 || je === Qe - 1 && 0 === le || this.drawAlignmentPattern(ee[je], ee[le]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(ee) {
        const Qe = this.ecc[1] << 3 | ee;
        let je = Qe;
        for (let Me = 0; Me < 10; Me++) je = je << 1 ^ 1335 * (je >>> 9);
        const le = 21522 ^ (Qe << 10 | je);
        for (let Me = 0; Me <= 5; Me++) this.setFunctionModule(8, Me, me(le, Me));
        this.setFunctionModule(8, 7, me(le, 6)), this.setFunctionModule(8, 8, me(le, 7)), this.setFunctionModule(7, 8, me(le, 8));
        for (let Me = 9; Me < 15; Me++) this.setFunctionModule(14 - Me, 8, me(le, Me));
        for (let Me = 0; Me < 8; Me++) this.setFunctionModule(this.size - 1 - Me, 8, me(le, Me));
        for (let Me = 8; Me < 15; Me++) this.setFunctionModule(8, this.size - 15 + Me, me(le, Me));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let ee = this.version;
        for (let je = 0; je < 12; je++) ee = ee << 1 ^ 7973 * (ee >>> 11);
        const Qe = this.version << 12 | ee;
        for (let je = 0; je < 18; je++) {
          const ee = me(Qe, je),
            le = this.size - 11 + je % 3,
            Me = Math.floor(je / 3);
          this.setFunctionModule(le, Me, ee), this.setFunctionModule(Me, le, ee)
        }
      }
      drawFinderPattern(ee, Qe) {
        for (let je = -4; je <= 4; je++)
          for (let le = -4; le <= 4; le++) {
            const ae = Math.max(Math.abs(le), Math.abs(je)),
              Re = ee + le,
              ne = Qe + je;
            Re >= 0 && Re < this.size && ne >= 0 && ne < this.size && this.setFunctionModule(Re, ne, 2 !== ae && 4 !== ae, Me.Position)
          }
      }
      drawAlignmentPattern(ee, Qe) {
        for (let je = -2; je <= 2; je++)
          for (let le = -2; le <= 2; le++) this.setFunctionModule(ee + le, Qe + je, 1 !== Math.max(Math.abs(le), Math.abs(je)), Me.Alignment)
      }
      setFunctionModule(ee, Qe, je) {
        let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Me.Function;
        this.modules[Qe][ee] = je, this.types[Qe][ee] = le
      }
      addEccAndInterleave(ee) {
        const Qe = this.version,
          je = this.ecc;
        if (ee.length !== Ue(Qe, je)) throw new RangeError("Invalid argument");
        const le = fe[je[0]][Qe],
          Me = we[je[0]][Qe],
          ae = Math.floor(Te(Qe) / 8),
          Re = le - ae % le,
          ne = Math.floor(ae / le),
          Ye = [],
          re = function(ee) {
            if (ee < 1 || ee > 255) throw new RangeError("Degree out of range");
            const Qe = [];
            for (let le = 0; le < ee - 1; le++) Qe.push(0);
            Qe.push(1);
            let je = 1;
            for (let le = 0; le < ee; le++) {
              for (let ee = 0; ee < Qe.length; ee++) Qe[ee] = Je(Qe[ee], je), ee + 1 < Qe.length && (Qe[ee] ^= Qe[ee + 1]);
              je = Je(je, 2)
            }
            return Qe
          }(Me);
        for (let Ke = 0, ie = 0; Ke < le; Ke++) {
          const Qe = ee.slice(ie, ie + ne - Me + (Ke < Re ? 0 : 1));
          ie += Qe.length;
          const je = qe(Qe, re);
          Ke < Re && Qe.push(0), Ye.push(Qe.concat(je))
        }
        const oe = [];
        for (let Ke = 0; Ke < Ye[0].length; Ke++) Ye.forEach(((ee, Qe) => {
          (Ke !== ne - Me || Qe >= Re) && oe.push(ee[Ke])
        }));
        return oe
      }
      drawCodewords(ee) {
        if (ee.length !== Math.floor(Te(this.version) / 8)) throw new RangeError("Invalid argument");
        let Qe = 0;
        for (let je = this.size - 1; je >= 1; je -= 2) {
          6 === je && (je = 5);
          for (let le = 0; le < this.size; le++)
            for (let Me = 0; Me < 2; Me++) {
              const ae = je - Me,
                Re = 0 === (je + 1 & 2) ? this.size - 1 - le : le;
              !this.types[Re][ae] && Qe < 8 * ee.length && (this.modules[Re][ae] = me(ee[Qe >>> 3], 7 - (7 & Qe)), Qe++)
            }
        }
      }
      applyMask(ee) {
        if (ee < 0 || ee > 7) throw new RangeError("Mask value out of range");
        for (let Qe = 0; Qe < this.size; Qe++)
          for (let je = 0; je < this.size; je++) {
            let le;
            switch (ee) {
              case 0:
                le = (je + Qe) % 2 === 0;
                break;
              case 1:
                le = Qe % 2 === 0;
                break;
              case 2:
                le = je % 3 === 0;
                break;
              case 3:
                le = (je + Qe) % 3 === 0;
                break;
              case 4:
                le = (Math.floor(je / 3) + Math.floor(Qe / 2)) % 2 === 0;
                break;
              case 5:
                le = je * Qe % 2 + je * Qe % 3 === 0;
                break;
              case 6:
                le = (je * Qe % 2 + je * Qe % 3) % 2 === 0;
                break;
              case 7:
                le = ((je + Qe) % 2 + je * Qe % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[Qe][je] && le && (this.modules[Qe][je] = !this.modules[Qe][je])
          }
      }
      getPenaltyScore() {
        let ee = 0;
        for (let le = 0; le < this.size; le++) {
          let Qe = !1,
            je = 0;
          const Me = [0, 0, 0, 0, 0, 0, 0];
          for (let ae = 0; ae < this.size; ae++) this.modules[le][ae] === Qe ? (je++, 5 === je ? ee += 3 : je > 5 && ee++) : (this.finderPenaltyAddHistory(je, Me), Qe || (ee += 40 * this.finderPenaltyCountPatterns(Me)), Qe = this.modules[le][ae], je = 1);
          ee += 40 * this.finderPenaltyTerminateAndCount(Qe, je, Me)
        }
        for (let le = 0; le < this.size; le++) {
          let Qe = !1,
            je = 0;
          const Me = [0, 0, 0, 0, 0, 0, 0];
          for (let ae = 0; ae < this.size; ae++) this.modules[ae][le] === Qe ? (je++, 5 === je ? ee += 3 : je > 5 && ee++) : (this.finderPenaltyAddHistory(je, Me), Qe || (ee += 40 * this.finderPenaltyCountPatterns(Me)), Qe = this.modules[ae][le], je = 1);
          ee += 40 * this.finderPenaltyTerminateAndCount(Qe, je, Me)
        }
        for (let le = 0; le < this.size - 1; le++)
          for (let Qe = 0; Qe < this.size - 1; Qe++) {
            const je = this.modules[le][Qe];
            je === this.modules[le][Qe + 1] && je === this.modules[le + 1][Qe] && je === this.modules[le + 1][Qe + 1] && (ee += 3)
          }
        let Qe = 0;
        for (const le of this.modules) Qe = le.reduce(((ee, Qe) => ee + (Qe ? 1 : 0)), Qe);
        const je = this.size * this.size;
        return ee += 10 * (Math.ceil(Math.abs(20 * Qe - 10 * je) / je) - 1), ee
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const ee = Math.floor(this.version / 7) + 2,
            Qe = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * ee - 2)),
            je = [6];
          for (let le = this.size - 7; je.length < ee; le -= Qe) je.splice(1, 0, le);
          return je
        }
      }
      finderPenaltyCountPatterns(ee) {
        const Qe = ee[1],
          je = Qe > 0 && ee[2] === Qe && ee[3] === 3 * Qe && ee[4] === Qe && ee[5] === Qe;
        return (je && ee[0] >= 4 * Qe && ee[6] >= Qe ? 1 : 0) + (je && ee[6] >= 4 * Qe && ee[0] >= Qe ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(ee, Qe, je) {
        return ee && (this.finderPenaltyAddHistory(Qe, je), Qe = 0), Qe += this.size, this.finderPenaltyAddHistory(Qe, je), this.finderPenaltyCountPatterns(je)
      }
      finderPenaltyAddHistory(ee, Qe) {
        0 === Qe[0] && (ee += this.size), Qe.pop(), Qe.unshift(ee)
      }
    }

    function Pe(ee, Qe, je) {
      if (Qe < 0 || Qe > 31 || ee >>> Qe !== 0) throw new RangeError("Value out of range");
      for (let le = Qe - 1; le >= 0; le--) je.push(ee >>> le & 1)
    }

    function me(ee, Qe) {
      return 0 !== (ee >>> Qe & 1)
    }
    class pe {
      constructor(ee, Qe, je) {
        if (this.mode = ee, this.numChars = Qe, this.bitData = je, Qe < 0) throw new RangeError("Invalid argument");
        this.bitData = je.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const ce = [1, 10, 12, 14],
      ve = [2, 9, 11, 13],
      Se = [4, 8, 16, 16];

    function he(ee, Qe) {
      return ee[Math.floor((Qe + 7) / 17) + 1]
    }

    function Ge(ee) {
      const Qe = [];
      for (const je of ee) Pe(je, 8, Qe);
      return new pe(Se, ee.length, Qe)
    }

    function Fe(ee) {
      if (!te(ee)) throw new RangeError("String contains non-numeric characters");
      const Qe = [];
      for (let je = 0; je < ee.length;) {
        const le = Math.min(ee.length - je, 3);
        Pe(Number.parseInt(ee.substring(je, je + le), 10), 3 * le + 1, Qe), je += le
      }
      return new pe(ce, ee.length, Qe)
    }

    function ge(ee) {
      if (!Be(ee)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const Qe = [];
      let je;
      for (je = 0; je + 2 <= ee.length; je += 2) {
        let le = 45 * Ke.indexOf(ee.charAt(je));
        le += Ke.indexOf(ee.charAt(je + 1)), Pe(le, 11, Qe)
      }
      return je < ee.length && Pe(Ke.indexOf(ee.charAt(je)), 6, Qe), new pe(ve, ee.length, Qe)
    }

    function te(ee) {
      return re.test(ee)
    }

    function Be(ee) {
      return oe.test(ee)
    }

    function ze(ee, Qe) {
      let je = 0;
      for (const le of ee) {
        const ee = he(le.mode, Qe);
        if (le.numChars >= 1 << ee) return Number.POSITIVE_INFINITY;
        je += 4 + ee + le.bitData.length
      }
      return je
    }

    function Le(ee) {
      ee = encodeURI(ee);
      const Qe = [];
      for (let je = 0; je < ee.length; je++) "%" !== ee.charAt(je) ? Qe.push(ee.charCodeAt(je)) : (Qe.push(Number.parseInt(ee.substring(je + 1, je + 3), 16)), je += 2);
      return Qe
    }

    function Te(ee) {
      if (ee < ie || ee > Ae) throw new RangeError("Version number out of range");
      let Qe = (16 * ee + 128) * ee + 64;
      if (ee >= 2) {
        const je = Math.floor(ee / 7) + 2;
        Qe -= (25 * je - 10) * je - 55, ee >= 7 && (Qe -= 36)
      }
      return Qe
    }

    function Ue(ee, Qe) {
      return Math.floor(Te(ee) / 8) - we[Qe[0]][ee] * fe[Qe[0]][ee]
    }

    function qe(ee, Qe) {
      const je = Qe.map((ee => 0));
      for (const le of ee) {
        const ee = le ^ je.shift();
        je.push(0), Qe.forEach(((Qe, le) => je[le] ^= Je(Qe, ee)))
      }
      return je
    }

    function Je(ee, Qe) {
      if (ee >>> 8 !== 0 || Qe >>> 8 !== 0) throw new RangeError("Byte out of range");
      let je = 0;
      for (let le = 7; le >= 0; le--) je = je << 1 ^ 285 * (je >>> 7), je ^= (Qe >>> le & 1) * ee;
      return je
    }

    function We(ee, Qe) {
      const {
        ecc: je = "L",
        boostEcc: le = !1,
        minVersion: re = 1,
        maxVersion: oe = 40,
        maskPattern: Ke = -1,
        border: we = 1
      } = Qe || {}, fe = "string" === typeof ee ? "" === (me = ee) ? [] : te(me) ? [Fe(me)] : Be(me) ? [ge(me)] : [Ge(Le(me))] : Array.isArray(ee) ? [Ge(ee)] : void 0;
      var me;
      if (!fe) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof ee);
      const pe = function(ee, Qe) {
          let je, le, Me = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            Ye = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            re = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            oe = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(ie <= Me && Me <= Ye && Ye <= Ae) || re < -1 || re > 7) throw new RangeError("Invalid value");
          for (je = Me;; je++) {
            const Me = 8 * Ue(je, Qe),
              ae = ze(ee, je);
            if (ae <= Me) {
              le = ae;
              break
            }
            if (je >= Ye) throw new RangeError("Data too long")
          }
          for (const ie of [ae, Re, ne]) oe && le <= 8 * Ue(je, ie) && (Qe = ie);
          const Ke = [];
          for (const ae of ee) {
            Pe(ae.mode[0], 4, Ke), Pe(ae.numChars, he(ae.mode, je), Ke);
            for (const ee of ae.getData()) Ke.push(ee)
          }
          const we = 8 * Ue(je, Qe);
          Pe(0, Math.min(4, we - Ke.length), Ke), Pe(0, (8 - Ke.length % 8) % 8, Ke);
          for (let ae = 236; Ke.length < we; ae ^= 253) Pe(ae, 8, Ke);
          const fe = Array.from({
            length: Math.ceil(Ke.length / 8)
          }, (() => 0));
          return Ke.forEach(((ee, Qe) => fe[Qe >>> 3] |= ee << 7 - (7 & Qe))), new Ne(je, Qe, fe, re)
        }(fe, Ye[je], re, oe, Ke, le),
        ce = function(ee) {
          let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!Qe) return ee;
          const {
            size: je
          } = ee, le = je + 2 * Qe;
          ee.size = le, ee.data.forEach((ee => {
            for (let je = 0; je < Qe; je++) ee.unshift(!1), ee.push(!1)
          }));
          for (let Me = 0; Me < Qe; Me++) ee.data.unshift(Array.from({
            length: le
          }, (ee => !1))), ee.data.push(Array.from({
            length: le
          }, (ee => !1)));
          const ae = Me.Border;
          ee.types.forEach((ee => {
            for (let je = 0; je < Qe; je++) ee.unshift(ae), ee.push(ae)
          }));
          for (let Me = 0; Me < Qe; Me++) ee.types.unshift(Array.from({
            length: le
          }, (ee => ae))), ee.types.push(Array.from({
            length: le
          }, (ee => ae)));
          return ee
        }({
          version: pe.version,
          maskPattern: pe.mask,
          size: pe.size,
          data: pe.modules,
          types: pe.types
        }, we);
      return Qe?.invert && (ce.data = ce.data.map((ee => ee.map((ee => !ee))))), Qe?.onEncoded?.(ce), ce
    }
    var Ce = je(832),
      ye = je(402),
      Ie = je(36980),
      He = je(5280),
      se = je(1521),
      be = je(5303),
      de = je(5310),
      ke = je(1515);
    const Oe = "DevPhoneTest";

    function Xe() {
      const [ee, Qe] = (0, le.useState)((() => (0, de.n)(window.location.hostname, (0, be.l)()) ? window.location.href : void 0));
      return (0, le.useEffect)((() => {
        if (void 0 !== ee) return;
        let je = !0;
        return async function() {
          if ((0, Ce.e)(ye.d.localDomain)) return ye.d.localDomain;
          try {
            const ee = await fetch(Ce.b, {
                cache: "no-store"
              }),
              {
                addresses: Qe
              } = await ee.json();
            return Array.isArray(Qe) && "string" === typeof Qe[0] ? Qe[0] : null
          } catch (ee) {
            return console.warn("The dev server gave no LAN address for the phone link", ee), null
          }
        }().then((ee => {
          je && Qe((0, de.q)(window.location.href, ee, (0, be.l)()))
        })), () => {
          je = !1
        }
      }), [ee]), ee
    }

    function xe(ee) {
      let {
        text: Qe
      } = ee;
      const {
        data: je,
        size: Me
      } = (0, le.useMemo)((() => We(Qe, {
        ecc: "M",
        border: 4
      })), [Qe]), ae = je.flatMap(((ee, Qe) => ee.map(((ee, je) => ee ? `M${je} ${Qe}h1v1h-1z` : "")))).join("");
      return (0, ke.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${Me} ${Me}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": Qe,
        children: [(0, ke.jsx)("rect", {
          width: Me,
          height: Me,
          fill: "white"
        }), (0, ke.jsx)("path", {
          d: ae,
          fill: "black"
        })]
      })
    }

    function Ee(ee) {
      let {
        onDismiss: Qe
      } = ee;
      const je = Xe(),
        Me = (0, le.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, He.d)("skipped"), (0, le.useEffect)((() => ((0, se.p)(Oe, {
        overridesPause: !0
      }), () => {
        (0, se.n)(Oe)
      })), []);
      return (0, ke.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, ke.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, ke.jsx)("span", {
            onClick: () => {
              const ee = performance.now();
              Me.current = {
                run: (0, de.j)(Me.current.run, Me.current.at, ee),
                at: ee
              }, Me.current.run >= de.c && ((0, be.c)(), Qe())
            },
            children: "p"
          }), "hone"]
        }), null === je && (0, ke.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100)."
        }), null !== je && void 0 !== je && (0, ke.jsxs)(ke.Fragment, {
          children: [(0, ke.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, ke.jsx)(xe, {
            text: je
          }), (0, ke.jsx)(Ie.d, {
            text: je,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);