export const id = 244;
export const ids = [244];
export const modules = {
  36971: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => lP
    });
    var AP = RP(5934),
      fP = RP(1442),
      sP = RP(4801),
      SP = RP(1784),
      GP = RP(1536);

    function lP(PP) {
      let {
        text: JP,
        shareLabel: RP
      } = PP;
      const {
        t: lP
      } = (0, fP.A)(), [wP, IP] = (0, sP.k)(), gP = void 0 !== RP && (0, sP.d)();
      return (0, GP.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, GP.jsx)("div", {
          className: "CopyTextRowText",
          children: JP
        }), (0, GP.jsx)(SP.c, {
          className: "CopyTextRowButton",
          onClick: () => {
            gP ? (0, sP.g)(JP, {
              useShareSheet: !0,
              onOutcome: PP => {
                "copied" === PP && IP()
              }
            }) : ((0, AP.b)(JP).catch((PP => {
              console.error("Failed to copy text:", PP)
            })), IP())
          },
          disabled: wP,
          children: wP ? lP("general:copied") : gP ? RP : lP("general:copy")
        })]
      })
    }
  },
  37313: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      DevPhoneTestOverlay: () => tP
    });
    var AP = RP(71),
      fP = (PP => (PP[PP.Border = -1] = "Border", PP[PP.Data = 0] = "Data", PP[PP.Function = 1] = "Function", PP[PP.Position = 2] = "Position", PP[PP.Timing = 3] = "Timing", PP[PP.Alignment = 4] = "Alignment", PP))(fP || {});
    const sP = [1, 0],
      SP = [2, 3],
      GP = [3, 2],
      lP = {
        L: [0, 1],
        M: sP,
        Q: SP,
        H: GP
      },
      wP = /^\d*$/,
      IP = /^[A-Z0-9 $%*+./:-]*$/,
      gP = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      jP = 1,
      vP = 40,
      yP = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      zP = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class pP {
      constructor(PP, JP, RP, AP) {
        if (this.version = PP, this.ecc = JP, PP < jP || PP > vP) throw new RangeError("Version value out of range");
        if (AP < -1 || AP > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * PP + 17;
        const fP = Array.from({
          length: this.size
        }).fill(!1);
        for (let SP = 0; SP < this.size; SP++) this.modules.push(fP.slice()), this.types.push(fP.map((() => 0)));
        this.drawFunctionPatterns();
        const sP = this.addEccAndInterleave(RP);
        if (this.drawCodewords(sP), -1 === AP) {
          let PP = 1e9;
          for (let JP = 0; JP < 8; JP++) {
            this.applyMask(JP), this.drawFormatBits(JP);
            const RP = this.getPenaltyScore();
            RP < PP && (AP = JP, PP = RP), this.applyMask(JP)
          }
        }
        this.mask = AP, this.applyMask(AP), this.drawFormatBits(AP)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(PP, JP) {
        return PP >= 0 && PP < this.size && JP >= 0 && JP < this.size && this.modules[JP][PP]
      }
      drawFunctionPatterns() {
        for (let RP = 0; RP < this.size; RP++) this.setFunctionModule(6, RP, RP % 2 === 0, fP.Timing), this.setFunctionModule(RP, 6, RP % 2 === 0, fP.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const PP = this.getAlignmentPatternPositions(),
          JP = PP.length;
        for (let RP = 0; RP < JP; RP++)
          for (let AP = 0; AP < JP; AP++) 0 === RP && 0 === AP || 0 === RP && AP === JP - 1 || RP === JP - 1 && 0 === AP || this.drawAlignmentPattern(PP[RP], PP[AP]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(PP) {
        const JP = this.ecc[1] << 3 | PP;
        let RP = JP;
        for (let fP = 0; fP < 10; fP++) RP = RP << 1 ^ 1335 * (RP >>> 9);
        const AP = 21522 ^ (JP << 10 | RP);
        for (let fP = 0; fP <= 5; fP++) this.setFunctionModule(8, fP, LP(AP, fP));
        this.setFunctionModule(8, 7, LP(AP, 6)), this.setFunctionModule(8, 8, LP(AP, 7)), this.setFunctionModule(7, 8, LP(AP, 8));
        for (let fP = 9; fP < 15; fP++) this.setFunctionModule(14 - fP, 8, LP(AP, fP));
        for (let fP = 0; fP < 8; fP++) this.setFunctionModule(this.size - 1 - fP, 8, LP(AP, fP));
        for (let fP = 8; fP < 15; fP++) this.setFunctionModule(8, this.size - 15 + fP, LP(AP, fP));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let PP = this.version;
        for (let RP = 0; RP < 12; RP++) PP = PP << 1 ^ 7973 * (PP >>> 11);
        const JP = this.version << 12 | PP;
        for (let RP = 0; RP < 18; RP++) {
          const PP = LP(JP, RP),
            AP = this.size - 11 + RP % 3,
            fP = Math.floor(RP / 3);
          this.setFunctionModule(AP, fP, PP), this.setFunctionModule(fP, AP, PP)
        }
      }
      drawFinderPattern(PP, JP) {
        for (let RP = -4; RP <= 4; RP++)
          for (let AP = -4; AP <= 4; AP++) {
            const sP = Math.max(Math.abs(AP), Math.abs(RP)),
              SP = PP + AP,
              GP = JP + RP;
            SP >= 0 && SP < this.size && GP >= 0 && GP < this.size && this.setFunctionModule(SP, GP, 2 !== sP && 4 !== sP, fP.Position)
          }
      }
      drawAlignmentPattern(PP, JP) {
        for (let RP = -2; RP <= 2; RP++)
          for (let AP = -2; AP <= 2; AP++) this.setFunctionModule(PP + AP, JP + RP, 1 !== Math.max(Math.abs(AP), Math.abs(RP)), fP.Alignment)
      }
      setFunctionModule(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : fP.Function;
        this.modules[JP][PP] = RP, this.types[JP][PP] = AP
      }
      addEccAndInterleave(PP) {
        const JP = this.version,
          RP = this.ecc;
        if (PP.length !== XP(JP, RP)) throw new RangeError("Invalid argument");
        const AP = zP[RP[0]][JP],
          fP = yP[RP[0]][JP],
          sP = Math.floor(rP(JP) / 8),
          SP = AP - sP % AP,
          GP = Math.floor(sP / AP),
          lP = [],
          wP = function(PP) {
            if (PP < 1 || PP > 255) throw new RangeError("Degree out of range");
            const JP = [];
            for (let AP = 0; AP < PP - 1; AP++) JP.push(0);
            JP.push(1);
            let RP = 1;
            for (let AP = 0; AP < PP; AP++) {
              for (let PP = 0; PP < JP.length; PP++) JP[PP] = NP(JP[PP], RP), PP + 1 < JP.length && (JP[PP] ^= JP[PP + 1]);
              RP = NP(RP, 2)
            }
            return JP
          }(fP);
        for (let gP = 0, jP = 0; gP < AP; gP++) {
          const JP = PP.slice(jP, jP + GP - fP + (gP < SP ? 0 : 1));
          jP += JP.length;
          const RP = oP(JP, wP);
          gP < SP && JP.push(0), lP.push(JP.concat(RP))
        }
        const IP = [];
        for (let gP = 0; gP < lP[0].length; gP++) lP.forEach(((PP, JP) => {
          (gP !== GP - fP || JP >= SP) && IP.push(PP[gP])
        }));
        return IP
      }
      drawCodewords(PP) {
        if (PP.length !== Math.floor(rP(this.version) / 8)) throw new RangeError("Invalid argument");
        let JP = 0;
        for (let RP = this.size - 1; RP >= 1; RP -= 2) {
          6 === RP && (RP = 5);
          for (let AP = 0; AP < this.size; AP++)
            for (let fP = 0; fP < 2; fP++) {
              const sP = RP - fP,
                SP = 0 === (RP + 1 & 2) ? this.size - 1 - AP : AP;
              !this.types[SP][sP] && JP < 8 * PP.length && (this.modules[SP][sP] = LP(PP[JP >>> 3], 7 - (7 & JP)), JP++)
            }
        }
      }
      applyMask(PP) {
        if (PP < 0 || PP > 7) throw new RangeError("Mask value out of range");
        for (let JP = 0; JP < this.size; JP++)
          for (let RP = 0; RP < this.size; RP++) {
            let AP;
            switch (PP) {
              case 0:
                AP = (RP + JP) % 2 === 0;
                break;
              case 1:
                AP = JP % 2 === 0;
                break;
              case 2:
                AP = RP % 3 === 0;
                break;
              case 3:
                AP = (RP + JP) % 3 === 0;
                break;
              case 4:
                AP = (Math.floor(RP / 3) + Math.floor(JP / 2)) % 2 === 0;
                break;
              case 5:
                AP = RP * JP % 2 + RP * JP % 3 === 0;
                break;
              case 6:
                AP = (RP * JP % 2 + RP * JP % 3) % 2 === 0;
                break;
              case 7:
                AP = ((RP + JP) % 2 + RP * JP % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[JP][RP] && AP && (this.modules[JP][RP] = !this.modules[JP][RP])
          }
      }
      getPenaltyScore() {
        let PP = 0;
        for (let AP = 0; AP < this.size; AP++) {
          let JP = !1,
            RP = 0;
          const fP = [0, 0, 0, 0, 0, 0, 0];
          for (let sP = 0; sP < this.size; sP++) this.modules[AP][sP] === JP ? (RP++, 5 === RP ? PP += 3 : RP > 5 && PP++) : (this.finderPenaltyAddHistory(RP, fP), JP || (PP += 40 * this.finderPenaltyCountPatterns(fP)), JP = this.modules[AP][sP], RP = 1);
          PP += 40 * this.finderPenaltyTerminateAndCount(JP, RP, fP)
        }
        for (let AP = 0; AP < this.size; AP++) {
          let JP = !1,
            RP = 0;
          const fP = [0, 0, 0, 0, 0, 0, 0];
          for (let sP = 0; sP < this.size; sP++) this.modules[sP][AP] === JP ? (RP++, 5 === RP ? PP += 3 : RP > 5 && PP++) : (this.finderPenaltyAddHistory(RP, fP), JP || (PP += 40 * this.finderPenaltyCountPatterns(fP)), JP = this.modules[sP][AP], RP = 1);
          PP += 40 * this.finderPenaltyTerminateAndCount(JP, RP, fP)
        }
        for (let AP = 0; AP < this.size - 1; AP++)
          for (let JP = 0; JP < this.size - 1; JP++) {
            const RP = this.modules[AP][JP];
            RP === this.modules[AP][JP + 1] && RP === this.modules[AP + 1][JP] && RP === this.modules[AP + 1][JP + 1] && (PP += 3)
          }
        let JP = 0;
        for (const AP of this.modules) JP = AP.reduce(((PP, JP) => PP + (JP ? 1 : 0)), JP);
        const RP = this.size * this.size;
        return PP += 10 * (Math.ceil(Math.abs(20 * JP - 10 * RP) / RP) - 1), PP
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const PP = Math.floor(this.version / 7) + 2,
            JP = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * PP - 2)),
            RP = [6];
          for (let AP = this.size - 7; RP.length < PP; AP -= JP) RP.splice(1, 0, AP);
          return RP
        }
      }
      finderPenaltyCountPatterns(PP) {
        const JP = PP[1],
          RP = JP > 0 && PP[2] === JP && PP[3] === 3 * JP && PP[4] === JP && PP[5] === JP;
        return (RP && PP[0] >= 4 * JP && PP[6] >= JP ? 1 : 0) + (RP && PP[6] >= 4 * JP && PP[0] >= JP ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(PP, JP, RP) {
        return PP && (this.finderPenaltyAddHistory(JP, RP), JP = 0), JP += this.size, this.finderPenaltyAddHistory(JP, RP), this.finderPenaltyCountPatterns(RP)
      }
      finderPenaltyAddHistory(PP, JP) {
        0 === JP[0] && (PP += this.size), JP.pop(), JP.unshift(PP)
      }
    }

    function xP(PP, JP, RP) {
      if (JP < 0 || JP > 31 || PP >>> JP !== 0) throw new RangeError("Value out of range");
      for (let AP = JP - 1; AP >= 0; AP--) RP.push(PP >>> AP & 1)
    }

    function LP(PP, JP) {
      return 0 !== (PP >>> JP & 1)
    }
    class HP {
      constructor(PP, JP, RP) {
        if (this.mode = PP, this.numChars = JP, this.bitData = RP, JP < 0) throw new RangeError("Invalid argument");
        this.bitData = RP.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const ZP = [1, 10, 12, 14],
      nP = [2, 9, 11, 13],
      DP = [4, 8, 16, 16];

    function TP(PP, JP) {
      return PP[Math.floor((JP + 7) / 17) + 1]
    }

    function hP(PP) {
      const JP = [];
      for (const RP of PP) xP(RP, 8, JP);
      return new HP(DP, PP.length, JP)
    }

    function aP(PP) {
      if (!iP(PP)) throw new RangeError("String contains non-numeric characters");
      const JP = [];
      for (let RP = 0; RP < PP.length;) {
        const AP = Math.min(PP.length - RP, 3);
        xP(Number.parseInt(PP.substring(RP, RP + AP), 10), 3 * AP + 1, JP), RP += AP
      }
      return new HP(ZP, PP.length, JP)
    }

    function YP(PP) {
      if (!WP(PP)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const JP = [];
      let RP;
      for (RP = 0; RP + 2 <= PP.length; RP += 2) {
        let AP = 45 * gP.indexOf(PP.charAt(RP));
        AP += gP.indexOf(PP.charAt(RP + 1)), xP(AP, 11, JP)
      }
      return RP < PP.length && xP(gP.indexOf(PP.charAt(RP)), 6, JP), new HP(nP, PP.length, JP)
    }

    function iP(PP) {
      return wP.test(PP)
    }

    function WP(PP) {
      return IP.test(PP)
    }

    function mP(PP, JP) {
      let RP = 0;
      for (const AP of PP) {
        const PP = TP(AP.mode, JP);
        if (AP.numChars >= 1 << PP) return Number.POSITIVE_INFINITY;
        RP += 4 + PP + AP.bitData.length
      }
      return RP
    }

    function OP(PP) {
      PP = encodeURI(PP);
      const JP = [];
      for (let RP = 0; RP < PP.length; RP++) "%" !== PP.charAt(RP) ? JP.push(PP.charCodeAt(RP)) : (JP.push(Number.parseInt(PP.substring(RP + 1, RP + 3), 16)), RP += 2);
      return JP
    }

    function rP(PP) {
      if (PP < jP || PP > vP) throw new RangeError("Version number out of range");
      let JP = (16 * PP + 128) * PP + 64;
      if (PP >= 2) {
        const RP = Math.floor(PP / 7) + 2;
        JP -= (25 * RP - 10) * RP - 55, PP >= 7 && (JP -= 36)
      }
      return JP
    }

    function XP(PP, JP) {
      return Math.floor(rP(PP) / 8) - yP[JP[0]][PP] * zP[JP[0]][PP]
    }

    function oP(PP, JP) {
      const RP = JP.map((PP => 0));
      for (const AP of PP) {
        const PP = AP ^ RP.shift();
        RP.push(0), JP.forEach(((JP, AP) => RP[AP] ^= NP(JP, PP)))
      }
      return RP
    }

    function NP(PP, JP) {
      if (PP >>> 8 !== 0 || JP >>> 8 !== 0) throw new RangeError("Byte out of range");
      let RP = 0;
      for (let AP = 7; AP >= 0; AP--) RP = RP << 1 ^ 285 * (RP >>> 7), RP ^= (JP >>> AP & 1) * PP;
      return RP
    }

    function cP(PP, JP) {
      const {
        ecc: RP = "L",
        boostEcc: AP = !1,
        minVersion: wP = 1,
        maxVersion: IP = 40,
        maskPattern: gP = -1,
        border: yP = 1
      } = JP || {}, zP = "string" === typeof PP ? "" === (LP = PP) ? [] : iP(LP) ? [aP(LP)] : WP(LP) ? [YP(LP)] : [hP(OP(LP))] : Array.isArray(PP) ? [hP(PP)] : void 0;
      var LP;
      if (!zP) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof PP);
      const HP = function(PP, JP) {
          let RP, AP, fP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            lP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            wP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            IP = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(jP <= fP && fP <= lP && lP <= vP) || wP < -1 || wP > 7) throw new RangeError("Invalid value");
          for (RP = fP;; RP++) {
            const fP = 8 * XP(RP, JP),
              sP = mP(PP, RP);
            if (sP <= fP) {
              AP = sP;
              break
            }
            if (RP >= lP) throw new RangeError("Data too long")
          }
          for (const jP of [sP, SP, GP]) IP && AP <= 8 * XP(RP, jP) && (JP = jP);
          const gP = [];
          for (const sP of PP) {
            xP(sP.mode[0], 4, gP), xP(sP.numChars, TP(sP.mode, RP), gP);
            for (const PP of sP.getData()) gP.push(PP)
          }
          const yP = 8 * XP(RP, JP);
          xP(0, Math.min(4, yP - gP.length), gP), xP(0, (8 - gP.length % 8) % 8, gP);
          for (let sP = 236; gP.length < yP; sP ^= 253) xP(sP, 8, gP);
          const zP = Array.from({
            length: Math.ceil(gP.length / 8)
          }, (() => 0));
          return gP.forEach(((PP, JP) => zP[JP >>> 3] |= PP << 7 - (7 & JP))), new pP(RP, JP, zP, wP)
        }(zP, lP[RP], wP, IP, gP, AP),
        ZP = function(PP) {
          let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!JP) return PP;
          const {
            size: RP
          } = PP, AP = RP + 2 * JP;
          PP.size = AP, PP.data.forEach((PP => {
            for (let RP = 0; RP < JP; RP++) PP.unshift(!1), PP.push(!1)
          }));
          for (let fP = 0; fP < JP; fP++) PP.data.unshift(Array.from({
            length: AP
          }, (PP => !1))), PP.data.push(Array.from({
            length: AP
          }, (PP => !1)));
          const sP = fP.Border;
          PP.types.forEach((PP => {
            for (let RP = 0; RP < JP; RP++) PP.unshift(sP), PP.push(sP)
          }));
          for (let fP = 0; fP < JP; fP++) PP.types.unshift(Array.from({
            length: AP
          }, (PP => sP))), PP.types.push(Array.from({
            length: AP
          }, (PP => sP)));
          return PP
        }({
          version: HP.version,
          maskPattern: HP.mask,
          size: HP.size,
          data: HP.modules,
          types: HP.types
        }, yP);
      return JP?.invert && (ZP.data = ZP.data.map((PP => PP.map((PP => !PP))))), JP?.onEncoded?.(ZP), ZP
    }
    var FP = RP(864),
      kP = RP(411),
      qP = RP(36971),
      eP = RP(5290),
      dP = RP(1548),
      KP = RP(5305),
      BP = RP(5313),
      QP = RP(1536);
    const CP = "DevPhoneTest";

    function MP() {
      const [PP, JP] = (0, AP.useState)((() => (0, BP.j)(window.location.hostname, (0, KP.n)()) ? window.location.href : void 0));
      return (0, AP.useEffect)((() => {
        if (void 0 !== PP) return;
        let RP = !0;
        return async function() {
          if ((0, FP.g)(kP.b.localDomain)) return kP.b.localDomain;
          try {
            const PP = await fetch(FP.b, {
                cache: "no-store"
              }),
              {
                addresses: JP
              } = await PP.json();
            return Array.isArray(JP) && "string" === typeof JP[0] ? JP[0] : null
          } catch (PP) {
            return console.warn("The dev server gave no LAN address for the phone link", PP), null
          }
        }().then((PP => {
          RP && JP((0, BP.n)(window.location.href, PP, (0, KP.n)()))
        })), () => {
          RP = !1
        }
      }), [PP]), PP
    }

    function UP(PP) {
      let {
        text: JP
      } = PP;
      const {
        data: RP,
        size: fP
      } = (0, AP.useMemo)((() => cP(JP, {
        ecc: "M",
        border: 4
      })), [JP]), sP = RP.flatMap(((PP, JP) => PP.map(((PP, RP) => PP ? `M${RP} ${JP}h1v1h-1z` : "")))).join("");
      return (0, QP.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${fP} ${fP}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": JP,
        children: [(0, QP.jsx)("rect", {
          width: fP,
          height: fP,
          fill: "white"
        }), (0, QP.jsx)("path", {
          d: sP,
          fill: "black"
        })]
      })
    }

    function tP(PP) {
      let {
        onDismiss: JP
      } = PP;
      const RP = MP(),
        fP = (0, AP.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, eP.f)("skipped"), (0, AP.useEffect)((() => ((0, dP.q)(CP, {
        overridesPause: !0
      }), () => {
        (0, dP.p)(CP)
      })), []);
      return (0, QP.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, QP.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, QP.jsx)("span", {
            onClick: () => {
              const PP = performance.now();
              fP.current = {
                run: (0, BP.f)(fP.current.run, fP.current.at, PP),
                at: PP
              }, fP.current.run >= BP.b && ((0, KP.e)(), JP())
            },
            children: "p"
          }), "hone"]
        }), null === RP && (0, QP.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100)."
        }), null !== RP && void 0 !== RP && (0, QP.jsxs)(QP.Fragment, {
          children: [(0, QP.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, QP.jsx)(UP, {
            text: RP
          }), (0, QP.jsx)(qP.b, {
            text: RP,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);