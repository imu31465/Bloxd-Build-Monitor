export const id = 272;
export const ids = [271, 272];
export const modules = {
  38478: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => uD
    });
    var kD = FD(5199),
      sD = FD(1447),
      UD = FD(5229),
      xD = FD(1862),
      dD = FD(1349);

    function uD(DD) {
      let {
        text: JD,
        shareLabel: FD
      } = DD;
      const {
        t: uD
      } = (0, sD.I)(), [pD, zD] = (0, UD.g)(), jD = void 0 !== FD && (0, UD.c)();
      return (0, dD.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, dD.jsx)("div", {
          className: "CopyTextRowText",
          children: JD
        }), (0, dD.jsx)(xD.h, {
          className: "CopyTextRowButton",
          onClick: () => {
            jD ? (0, UD.f)(JD, {
              useShareSheet: !0,
              onOutcome: DD => {
                "copied" === DD && zD()
              }
            }) : ((0, kD.j)(JD).catch((DD => {
              console.error("Failed to copy text:", DD)
            })), zD())
          },
          disabled: pD,
          children: pD ? uD("general:copied") : jD ? FD : uD("general:copy")
        })]
      })
    }
  },
  39080: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      DevPhoneTestOverlay: () => rD
    });
    var kD = FD(66),
      sD = FD(38097),
      UD = FD(837),
      xD = FD(378),
      dD = FD(38478),
      uD = FD(5868),
      pD = FD(1564),
      zD = FD(5891),
      jD = FD(5898),
      tD = FD(1349);
    const eD = "DevPhoneTest";

    function yD() {
      const [DD, JD] = (0, kD.useState)((() => {
        if ((0, jD.l)(window.location.hostname, (0, zD.o)())) return window.location.href;
        const DD = (0, zD.s)();
        return null !== DD ? (0, jD.r)(window.location.href, DD) : void 0
      }));
      return (0, kD.useEffect)((() => {
        if (void 0 !== DD) return;
        let FD = !0;
        return async function() {
          if ((0, UD.p)(xD.e.localDomain)) return xD.e.localDomain;
          try {
            const DD = await fetch(UD.c, {
                cache: "no-store"
              }),
              {
                addresses: JD
              } = await DD.json();
            return Array.isArray(JD) && "string" === typeof JD[0] ? JD[0] : null
          } catch (DD) {
            return console.warn("The dev server gave no LAN address for the phone link", DD), null
          }
        }().then((DD => {
          FD && JD((0, jD.m)(window.location.href, DD, (0, zD.o)()))
        })), () => {
          FD = !1
        }
      }), [DD]), DD
    }

    function hD(DD) {
      let {
        text: JD
      } = DD;
      const {
        data: FD,
        size: UD
      } = (0, kD.useMemo)((() => (0, sD.encode)(JD, {
        ecc: "M",
        border: 4
      })), [JD]), xD = FD.flatMap(((DD, JD) => DD.map(((DD, FD) => DD ? `M${FD} ${JD}h1v1h-1z` : "")))).join("");
      return (0, tD.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${UD} ${UD}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": JD,
        children: [(0, tD.jsx)("rect", {
          width: UD,
          height: UD,
          fill: "white"
        }), (0, tD.jsx)("path", {
          d: xD,
          fill: "black"
        })]
      })
    }

    function rD(DD) {
      let {
        onDismiss: JD
      } = DD;
      const FD = yD(),
        sD = (0, kD.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, uD.h)("skipped"), (0, kD.useEffect)((() => ((0, pD.A)(eD, {
        overridesPause: !0
      }), () => {
        (0, pD.z)(eD)
      })), []);
      return (0, tD.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, tD.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, tD.jsx)("span", {
            onClick: () => {
              const DD = performance.now();
              sD.current = {
                run: (0, jD.h)(sD.current.run, sD.current.at, DD),
                at: DD
              }, sD.current.run >= jD.e && ((0, zD.d)(), JD())
            },
            children: "p"
          }), "hone"]
        }), null === FD && (0, tD.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== FD && void 0 !== FD && (0, tD.jsxs)(tD.Fragment, {
          children: [(0, tD.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, tD.jsx)(hD, {
            text: FD
          }), (0, tD.jsx)(dD.c, {
            text: FD,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  38097: (DD, JD, FD) => {
    FD.d(JD, {
      encode: () => ED
    });
    var kD = (DD => (DD[DD.Border = -1] = "Border", DD[DD.Data = 0] = "Data", DD[DD.Function = 1] = "Function", DD[DD.Position = 2] = "Position", DD[DD.Timing = 3] = "Timing", DD[DD.Alignment = 4] = "Alignment", DD))(kD || {});
    const sD = [1, 0],
      UD = [2, 3],
      xD = [3, 2],
      dD = {
        L: [0, 1],
        M: sD,
        Q: UD,
        H: xD
      },
      uD = /^\d*$/,
      pD = /^[A-Z0-9 $%*+./:-]*$/,
      zD = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      jD = 1,
      tD = 40,
      eD = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      yD = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class hD {
      constructor(DD, JD, FD, kD) {
        if (this.version = DD, this.ecc = JD, DD < jD || DD > tD) throw new RangeError("Version value out of range");
        if (kD < -1 || kD > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * DD + 17;
        const sD = Array.from({
          length: this.size
        }).fill(!1);
        for (let xD = 0; xD < this.size; xD++) this.modules.push(sD.slice()), this.types.push(sD.map((() => 0)));
        this.drawFunctionPatterns();
        const UD = this.addEccAndInterleave(FD);
        if (this.drawCodewords(UD), -1 === kD) {
          let DD = 1e9;
          for (let JD = 0; JD < 8; JD++) {
            this.applyMask(JD), this.drawFormatBits(JD);
            const FD = this.getPenaltyScore();
            FD < DD && (kD = JD, DD = FD), this.applyMask(JD)
          }
        }
        this.mask = kD, this.applyMask(kD), this.drawFormatBits(kD)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(DD, JD) {
        return DD >= 0 && DD < this.size && JD >= 0 && JD < this.size && this.modules[JD][DD]
      }
      drawFunctionPatterns() {
        for (let FD = 0; FD < this.size; FD++) this.setFunctionModule(6, FD, FD % 2 === 0, kD.Timing), this.setFunctionModule(FD, 6, FD % 2 === 0, kD.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const DD = this.getAlignmentPatternPositions(),
          JD = DD.length;
        for (let FD = 0; FD < JD; FD++)
          for (let kD = 0; kD < JD; kD++) 0 === FD && 0 === kD || 0 === FD && kD === JD - 1 || FD === JD - 1 && 0 === kD || this.drawAlignmentPattern(DD[FD], DD[kD]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(DD) {
        const JD = this.ecc[1] << 3 | DD;
        let FD = JD;
        for (let sD = 0; sD < 10; sD++) FD = FD << 1 ^ 1335 * (FD >>> 9);
        const kD = 21522 ^ (JD << 10 | FD);
        for (let sD = 0; sD <= 5; sD++) this.setFunctionModule(8, sD, GD(kD, sD));
        this.setFunctionModule(8, 7, GD(kD, 6)), this.setFunctionModule(8, 8, GD(kD, 7)), this.setFunctionModule(7, 8, GD(kD, 8));
        for (let sD = 9; sD < 15; sD++) this.setFunctionModule(14 - sD, 8, GD(kD, sD));
        for (let sD = 0; sD < 8; sD++) this.setFunctionModule(this.size - 1 - sD, 8, GD(kD, sD));
        for (let sD = 8; sD < 15; sD++) this.setFunctionModule(8, this.size - 15 + sD, GD(kD, sD));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let DD = this.version;
        for (let FD = 0; FD < 12; FD++) DD = DD << 1 ^ 7973 * (DD >>> 11);
        const JD = this.version << 12 | DD;
        for (let FD = 0; FD < 18; FD++) {
          const DD = GD(JD, FD),
            kD = this.size - 11 + FD % 3,
            sD = Math.floor(FD / 3);
          this.setFunctionModule(kD, sD, DD), this.setFunctionModule(sD, kD, DD)
        }
      }
      drawFinderPattern(DD, JD) {
        for (let FD = -4; FD <= 4; FD++)
          for (let sD = -4; sD <= 4; sD++) {
            const UD = Math.max(Math.abs(sD), Math.abs(FD)),
              xD = DD + sD,
              dD = JD + FD;
            xD >= 0 && xD < this.size && dD >= 0 && dD < this.size && this.setFunctionModule(xD, dD, 2 !== UD && 4 !== UD, kD.Position)
          }
      }
      drawAlignmentPattern(DD, JD) {
        for (let FD = -2; FD <= 2; FD++)
          for (let sD = -2; sD <= 2; sD++) this.setFunctionModule(DD + sD, JD + FD, 1 !== Math.max(Math.abs(sD), Math.abs(FD)), kD.Alignment)
      }
      setFunctionModule(DD, JD, FD) {
        let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kD.Function;
        this.modules[JD][DD] = FD, this.types[JD][DD] = sD
      }
      addEccAndInterleave(DD) {
        const JD = this.version,
          FD = this.ecc;
        if (DD.length !== iD(JD, FD)) throw new RangeError("Invalid argument");
        const kD = yD[FD[0]][JD],
          sD = eD[FD[0]][JD],
          UD = Math.floor(TD(JD) / 8),
          xD = kD - UD % kD,
          dD = Math.floor(UD / kD),
          uD = [],
          pD = function(DD) {
            if (DD < 1 || DD > 255) throw new RangeError("Degree out of range");
            const JD = [];
            for (let kD = 0; kD < DD - 1; kD++) JD.push(0);
            JD.push(1);
            let FD = 1;
            for (let kD = 0; kD < DD; kD++) {
              for (let DD = 0; DD < JD.length; DD++) JD[DD] = KD(JD[DD], FD), DD + 1 < JD.length && (JD[DD] ^= JD[DD + 1]);
              FD = KD(FD, 2)
            }
            return JD
          }(sD);
        for (let jD = 0, tD = 0; jD < kD; jD++) {
          const JD = DD.slice(tD, tD + dD - sD + (jD < xD ? 0 : 1));
          tD += JD.length;
          const FD = mD(JD, pD);
          jD < xD && JD.push(0), uD.push(JD.concat(FD))
        }
        const zD = [];
        for (let jD = 0; jD < uD[0].length; jD++) uD.forEach(((DD, JD) => {
          (jD !== dD - sD || JD >= xD) && zD.push(DD[jD])
        }));
        return zD
      }
      drawCodewords(DD) {
        if (DD.length !== Math.floor(TD(this.version) / 8)) throw new RangeError("Invalid argument");
        let JD = 0;
        for (let FD = this.size - 1; FD >= 1; FD -= 2) {
          6 === FD && (FD = 5);
          for (let kD = 0; kD < this.size; kD++)
            for (let sD = 0; sD < 2; sD++) {
              const UD = FD - sD,
                xD = 0 === (FD + 1 & 2) ? this.size - 1 - kD : kD;
              !this.types[xD][UD] && JD < 8 * DD.length && (this.modules[xD][UD] = GD(DD[JD >>> 3], 7 - (7 & JD)), JD++)
            }
        }
      }
      applyMask(DD) {
        if (DD < 0 || DD > 7) throw new RangeError("Mask value out of range");
        for (let JD = 0; JD < this.size; JD++)
          for (let FD = 0; FD < this.size; FD++) {
            let kD;
            switch (DD) {
              case 0:
                kD = (FD + JD) % 2 === 0;
                break;
              case 1:
                kD = JD % 2 === 0;
                break;
              case 2:
                kD = FD % 3 === 0;
                break;
              case 3:
                kD = (FD + JD) % 3 === 0;
                break;
              case 4:
                kD = (Math.floor(FD / 3) + Math.floor(JD / 2)) % 2 === 0;
                break;
              case 5:
                kD = FD * JD % 2 + FD * JD % 3 === 0;
                break;
              case 6:
                kD = (FD * JD % 2 + FD * JD % 3) % 2 === 0;
                break;
              case 7:
                kD = ((FD + JD) % 2 + FD * JD % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[JD][FD] && kD && (this.modules[JD][FD] = !this.modules[JD][FD])
          }
      }
      getPenaltyScore() {
        let DD = 0;
        for (let kD = 0; kD < this.size; kD++) {
          let JD = !1,
            FD = 0;
          const sD = [0, 0, 0, 0, 0, 0, 0];
          for (let UD = 0; UD < this.size; UD++) this.modules[kD][UD] === JD ? (FD++, 5 === FD ? DD += 3 : FD > 5 && DD++) : (this.finderPenaltyAddHistory(FD, sD), JD || (DD += 40 * this.finderPenaltyCountPatterns(sD)), JD = this.modules[kD][UD], FD = 1);
          DD += 40 * this.finderPenaltyTerminateAndCount(JD, FD, sD)
        }
        for (let kD = 0; kD < this.size; kD++) {
          let JD = !1,
            FD = 0;
          const sD = [0, 0, 0, 0, 0, 0, 0];
          for (let UD = 0; UD < this.size; UD++) this.modules[UD][kD] === JD ? (FD++, 5 === FD ? DD += 3 : FD > 5 && DD++) : (this.finderPenaltyAddHistory(FD, sD), JD || (DD += 40 * this.finderPenaltyCountPatterns(sD)), JD = this.modules[UD][kD], FD = 1);
          DD += 40 * this.finderPenaltyTerminateAndCount(JD, FD, sD)
        }
        for (let kD = 0; kD < this.size - 1; kD++)
          for (let JD = 0; JD < this.size - 1; JD++) {
            const FD = this.modules[kD][JD];
            FD === this.modules[kD][JD + 1] && FD === this.modules[kD + 1][JD] && FD === this.modules[kD + 1][JD + 1] && (DD += 3)
          }
        let JD = 0;
        for (const kD of this.modules) JD = kD.reduce(((DD, JD) => DD + (JD ? 1 : 0)), JD);
        const FD = this.size * this.size;
        return DD += 10 * (Math.ceil(Math.abs(20 * JD - 10 * FD) / FD) - 1), DD
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const DD = Math.floor(this.version / 7) + 2,
            JD = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * DD - 2)),
            FD = [6];
          for (let kD = this.size - 7; FD.length < DD; kD -= JD) FD.splice(1, 0, kD);
          return FD
        }
      }
      finderPenaltyCountPatterns(DD) {
        const JD = DD[1],
          FD = JD > 0 && DD[2] === JD && DD[3] === 3 * JD && DD[4] === JD && DD[5] === JD;
        return (FD && DD[0] >= 4 * JD && DD[6] >= JD ? 1 : 0) + (FD && DD[6] >= 4 * JD && DD[0] >= JD ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(DD, JD, FD) {
        return DD && (this.finderPenaltyAddHistory(JD, FD), JD = 0), JD += this.size, this.finderPenaltyAddHistory(JD, FD), this.finderPenaltyCountPatterns(FD)
      }
      finderPenaltyAddHistory(DD, JD) {
        0 === JD[0] && (DD += this.size), JD.pop(), JD.unshift(DD)
      }
    }

    function rD(DD, JD, FD) {
      if (JD < 0 || JD > 31 || DD >>> JD !== 0) throw new RangeError("Value out of range");
      for (let kD = JD - 1; kD >= 0; kD--) FD.push(DD >>> kD & 1)
    }

    function GD(DD, JD) {
      return 0 !== (DD >>> JD & 1)
    }
    class BD {
      constructor(DD, JD, FD) {
        if (this.mode = DD, this.numChars = JD, this.bitData = FD, JD < 0) throw new RangeError("Invalid argument");
        this.bitData = FD.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const LD = [1, 10, 12, 14],
      SD = [2, 9, 11, 13],
      fD = [4, 8, 16, 16];

    function nD(DD, JD) {
      return DD[Math.floor((JD + 7) / 17) + 1]
    }

    function qD(DD) {
      const JD = [];
      for (const FD of DD) rD(FD, 8, JD);
      return new BD(fD, DD.length, JD)
    }

    function ID(DD) {
      if (!CD(DD)) throw new RangeError("String contains non-numeric characters");
      const JD = [];
      for (let FD = 0; FD < DD.length;) {
        const kD = Math.min(DD.length - FD, 3);
        rD(Number.parseInt(DD.substring(FD, FD + kD), 10), 3 * kD + 1, JD), FD += kD
      }
      return new BD(LD, DD.length, JD)
    }

    function cD(DD) {
      if (!ZD(DD)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const JD = [];
      let FD;
      for (FD = 0; FD + 2 <= DD.length; FD += 2) {
        let kD = 45 * zD.indexOf(DD.charAt(FD));
        kD += zD.indexOf(DD.charAt(FD + 1)), rD(kD, 11, JD)
      }
      return FD < DD.length && rD(zD.indexOf(DD.charAt(FD)), 6, JD), new BD(SD, DD.length, JD)
    }

    function CD(DD) {
      return uD.test(DD)
    }

    function ZD(DD) {
      return pD.test(DD)
    }

    function VD(DD, JD) {
      let FD = 0;
      for (const kD of DD) {
        const DD = nD(kD.mode, JD);
        if (kD.numChars >= 1 << DD) return Number.POSITIVE_INFINITY;
        FD += 4 + DD + kD.bitData.length
      }
      return FD
    }

    function bD(DD) {
      DD = encodeURI(DD);
      const JD = [];
      for (let FD = 0; FD < DD.length; FD++) "%" !== DD.charAt(FD) ? JD.push(DD.charCodeAt(FD)) : (JD.push(Number.parseInt(DD.substring(FD + 1, FD + 3), 16)), FD += 2);
      return JD
    }

    function TD(DD) {
      if (DD < jD || DD > tD) throw new RangeError("Version number out of range");
      let JD = (16 * DD + 128) * DD + 64;
      if (DD >= 2) {
        const FD = Math.floor(DD / 7) + 2;
        JD -= (25 * FD - 10) * FD - 55, DD >= 7 && (JD -= 36)
      }
      return JD
    }

    function iD(DD, JD) {
      return Math.floor(TD(DD) / 8) - eD[JD[0]][DD] * yD[JD[0]][DD]
    }

    function mD(DD, JD) {
      const FD = JD.map((DD => 0));
      for (const kD of DD) {
        const DD = kD ^ FD.shift();
        FD.push(0), JD.forEach(((JD, kD) => FD[kD] ^= KD(JD, DD)))
      }
      return FD
    }

    function KD(DD, JD) {
      if (DD >>> 8 !== 0 || JD >>> 8 !== 0) throw new RangeError("Byte out of range");
      let FD = 0;
      for (let kD = 7; kD >= 0; kD--) FD = FD << 1 ^ 285 * (FD >>> 7), FD ^= (JD >>> kD & 1) * DD;
      return FD
    }

    function ED(DD, JD) {
      const {
        ecc: FD = "L",
        boostEcc: uD = !1,
        minVersion: pD = 1,
        maxVersion: zD = 40,
        maskPattern: eD = -1,
        border: yD = 1
      } = JD || {}, GD = "string" === typeof DD ? "" === (BD = DD) ? [] : CD(BD) ? [ID(BD)] : ZD(BD) ? [cD(BD)] : [qD(bD(BD))] : Array.isArray(DD) ? [qD(DD)] : void 0;
      var BD;
      if (!GD) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof DD);
      const LD = function(DD, JD) {
          let FD, kD, dD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            uD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            pD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            zD = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(jD <= dD && dD <= uD && uD <= tD) || pD < -1 || pD > 7) throw new RangeError("Invalid value");
          for (FD = dD;; FD++) {
            const sD = 8 * iD(FD, JD),
              UD = VD(DD, FD);
            if (UD <= sD) {
              kD = UD;
              break
            }
            if (FD >= uD) throw new RangeError("Data too long")
          }
          for (const jD of [sD, UD, xD]) zD && kD <= 8 * iD(FD, jD) && (JD = jD);
          const eD = [];
          for (const sD of DD) {
            rD(sD.mode[0], 4, eD), rD(sD.numChars, nD(sD.mode, FD), eD);
            for (const DD of sD.getData()) eD.push(DD)
          }
          const yD = 8 * iD(FD, JD);
          rD(0, Math.min(4, yD - eD.length), eD), rD(0, (8 - eD.length % 8) % 8, eD);
          for (let sD = 236; eD.length < yD; sD ^= 253) rD(sD, 8, eD);
          const GD = Array.from({
            length: Math.ceil(eD.length / 8)
          }, (() => 0));
          return eD.forEach(((DD, JD) => GD[JD >>> 3] |= DD << 7 - (7 & JD))), new hD(FD, JD, GD, pD)
        }(GD, dD[FD], pD, zD, eD, uD),
        SD = function(DD) {
          let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!JD) return DD;
          const {
            size: FD
          } = DD, sD = FD + 2 * JD;
          DD.size = sD, DD.data.forEach((DD => {
            for (let FD = 0; FD < JD; FD++) DD.unshift(!1), DD.push(!1)
          }));
          for (let kD = 0; kD < JD; kD++) DD.data.unshift(Array.from({
            length: sD
          }, (DD => !1))), DD.data.push(Array.from({
            length: sD
          }, (DD => !1)));
          const UD = kD.Border;
          DD.types.forEach((DD => {
            for (let FD = 0; FD < JD; FD++) DD.unshift(UD), DD.push(UD)
          }));
          for (let kD = 0; kD < JD; kD++) DD.types.unshift(Array.from({
            length: sD
          }, (DD => UD))), DD.types.push(Array.from({
            length: sD
          }, (DD => UD)));
          return DD
        }({
          version: LD.version,
          maskPattern: LD.mask,
          size: LD.size,
          data: LD.modules,
          types: LD.types
        }, yD);
      return JD?.invert && (SD.data = SD.data.map((DD => DD.map((DD => !DD))))), JD?.onEncoded?.(SD), SD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);