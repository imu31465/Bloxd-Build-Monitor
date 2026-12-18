export const id = 282;
export const ids = [281, 282];
export const modules = {
  38783: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => le
    });
    var Me = Ne(5398),
      qe = Ne(1535),
      ye = Ne(5437),
      Ye = Ne(1974),
      te = Ne(1411);

    function le(ee) {
      let {
        text: Pe,
        shareLabel: Ne
      } = ee;
      const {
        t: le
      } = (0, qe.D)(), [se, Qe] = (0, ye.k)(), xe = void 0 !== Ne && (0, ye.f)();
      return (0, te.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, te.jsx)("div", {
          className: "CopyTextRowText",
          children: Pe
        }), (0, te.jsx)(Ye.e, {
          className: "CopyTextRowButton",
          onClick: () => {
            xe ? (0, ye.h)(Pe, {
              useShareSheet: !0,
              onOutcome: ee => {
                "copied" === ee && Qe()
              }
            }) : ((0, Me.h)(Pe).catch((ee => {
              console.error("Failed to copy text:", ee)
            })), Qe())
          },
          disabled: se,
          children: se ? le("general:copied") : xe ? Ne : le("general:copy")
        })]
      })
    }
  },
  39150: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      DevPhoneTestOverlay: () => ue
    });
    var Me = Ne(64),
      qe = Ne(38545),
      ye = Ne(884),
      Ye = Ne(420),
      te = Ne(38783),
      le = Ne(6147),
      se = Ne(1663),
      Qe = Ne(6180),
      xe = Ne(6184),
      Re = Ne(1411);
    const Le = "DevPhoneTest";

    function me() {
      const [ee, Pe] = (0, Me.useState)((() => {
        if ((0, xe.j)(window.location.hostname, (0, Qe.l)())) return window.location.href;
        const ee = (0, Qe.p)();
        return null !== ee ? (0, xe.v)(window.location.href, ee) : void 0
      }));
      return (0, Me.useEffect)((() => {
        if (void 0 !== ee) return;
        let Ne = !0;
        return async function() {
          if ((0, ye.m)(Ye.c.localDomain)) return Ye.c.localDomain;
          try {
            const ee = await fetch(ye.c, {
                cache: "no-store"
              }),
              {
                addresses: Pe
              } = await ee.json();
            return Array.isArray(Pe) && "string" === typeof Pe[0] ? Pe[0] : null
          } catch (ee) {
            return console.warn("The dev server gave no LAN address for the phone link", ee), null
          }
        }().then((ee => {
          Ne && Pe((0, xe.n)(window.location.href, ee, (0, Qe.l)()))
        })), () => {
          Ne = !1
        }
      }), [ee]), ee
    }

    function he(ee) {
      let {
        text: Pe
      } = ee;
      const {
        data: Ne,
        size: ye
      } = (0, Me.useMemo)((() => (0, qe.encode)(Pe, {
        ecc: "M",
        border: 4
      })), [Pe]), Ye = Ne.flatMap(((ee, Pe) => ee.map(((ee, Ne) => ee ? `M${Ne} ${Pe}h1v1h-1z` : "")))).join("");
      return (0, Re.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${ye} ${ye}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": Pe,
        children: [(0, Re.jsx)("rect", {
          width: ye,
          height: ye,
          fill: "white"
        }), (0, Re.jsx)("path", {
          d: Ye,
          fill: "black"
        })]
      })
    }

    function ue(ee) {
      let {
        onDismiss: Pe
      } = ee;
      const Ne = me(),
        qe = (0, Me.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, le.h)("skipped"), (0, Me.useEffect)((() => ((0, se.A)(Le, {
        overridesPause: !0
      }), () => {
        (0, se.w)(Le)
      })), []);
      return (0, Re.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, Re.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, Re.jsx)("span", {
            onClick: () => {
              const ee = performance.now();
              qe.current = {
                run: (0, xe.i)(qe.current.run, qe.current.at, ee),
                at: ee
              }, qe.current.run >= xe.b && ((0, Qe.c)(), Pe())
            },
            children: "p"
          }), "hone"]
        }), null === Ne && (0, Re.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== Ne && void 0 !== Ne && (0, Re.jsxs)(Re.Fragment, {
          children: [(0, Re.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, Re.jsx)(he, {
            text: Ne
          }), (0, Re.jsx)(te.b, {
            text: Ne,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  38545: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      encode: () => ne
    });
    var Me = (ee => (ee[ee.Border = -1] = "Border", ee[ee.Data = 0] = "Data", ee[ee.Function = 1] = "Function", ee[ee.Position = 2] = "Position", ee[ee.Timing = 3] = "Timing", ee[ee.Alignment = 4] = "Alignment", ee))(Me || {});
    const qe = [1, 0],
      ye = [2, 3],
      Ye = [3, 2],
      te = {
        L: [0, 1],
        M: qe,
        Q: ye,
        H: Ye
      },
      le = /^\d*$/,
      se = /^[A-Z0-9 $%*+./:-]*$/,
      Qe = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      xe = 1,
      Re = 40,
      Le = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      me = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class he {
      constructor(ee, Pe, Ne, Me) {
        if (this.version = ee, this.ecc = Pe, ee < xe || ee > Re) throw new RangeError("Version value out of range");
        if (Me < -1 || Me > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * ee + 17;
        const qe = Array.from({
          length: this.size
        }).fill(!1);
        for (let Ye = 0; Ye < this.size; Ye++) this.modules.push(qe.slice()), this.types.push(qe.map((() => 0)));
        this.drawFunctionPatterns();
        const ye = this.addEccAndInterleave(Ne);
        if (this.drawCodewords(ye), -1 === Me) {
          let ee = 1e9;
          for (let Pe = 0; Pe < 8; Pe++) {
            this.applyMask(Pe), this.drawFormatBits(Pe);
            const Ne = this.getPenaltyScore();
            Ne < ee && (Me = Pe, ee = Ne), this.applyMask(Pe)
          }
        }
        this.mask = Me, this.applyMask(Me), this.drawFormatBits(Me)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(ee, Pe) {
        return ee >= 0 && ee < this.size && Pe >= 0 && Pe < this.size && this.modules[Pe][ee]
      }
      drawFunctionPatterns() {
        for (let Ne = 0; Ne < this.size; Ne++) this.setFunctionModule(6, Ne, Ne % 2 === 0, Me.Timing), this.setFunctionModule(Ne, 6, Ne % 2 === 0, Me.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const ee = this.getAlignmentPatternPositions(),
          Pe = ee.length;
        for (let Ne = 0; Ne < Pe; Ne++)
          for (let Me = 0; Me < Pe; Me++) 0 === Ne && 0 === Me || 0 === Ne && Me === Pe - 1 || Ne === Pe - 1 && 0 === Me || this.drawAlignmentPattern(ee[Ne], ee[Me]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(ee) {
        const Pe = this.ecc[1] << 3 | ee;
        let Ne = Pe;
        for (let qe = 0; qe < 10; qe++) Ne = Ne << 1 ^ 1335 * (Ne >>> 9);
        const Me = 21522 ^ (Pe << 10 | Ne);
        for (let qe = 0; qe <= 5; qe++) this.setFunctionModule(8, qe, He(Me, qe));
        this.setFunctionModule(8, 7, He(Me, 6)), this.setFunctionModule(8, 8, He(Me, 7)), this.setFunctionModule(7, 8, He(Me, 8));
        for (let qe = 9; qe < 15; qe++) this.setFunctionModule(14 - qe, 8, He(Me, qe));
        for (let qe = 0; qe < 8; qe++) this.setFunctionModule(this.size - 1 - qe, 8, He(Me, qe));
        for (let qe = 8; qe < 15; qe++) this.setFunctionModule(8, this.size - 15 + qe, He(Me, qe));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let ee = this.version;
        for (let Ne = 0; Ne < 12; Ne++) ee = ee << 1 ^ 7973 * (ee >>> 11);
        const Pe = this.version << 12 | ee;
        for (let Ne = 0; Ne < 18; Ne++) {
          const ee = He(Pe, Ne),
            Me = this.size - 11 + Ne % 3,
            qe = Math.floor(Ne / 3);
          this.setFunctionModule(Me, qe, ee), this.setFunctionModule(qe, Me, ee)
        }
      }
      drawFinderPattern(ee, Pe) {
        for (let Ne = -4; Ne <= 4; Ne++)
          for (let qe = -4; qe <= 4; qe++) {
            const ye = Math.max(Math.abs(qe), Math.abs(Ne)),
              Ye = ee + qe,
              te = Pe + Ne;
            Ye >= 0 && Ye < this.size && te >= 0 && te < this.size && this.setFunctionModule(Ye, te, 2 !== ye && 4 !== ye, Me.Position)
          }
      }
      drawAlignmentPattern(ee, Pe) {
        for (let Ne = -2; Ne <= 2; Ne++)
          for (let qe = -2; qe <= 2; qe++) this.setFunctionModule(ee + qe, Pe + Ne, 1 !== Math.max(Math.abs(qe), Math.abs(Ne)), Me.Alignment)
      }
      setFunctionModule(ee, Pe, Ne) {
        let qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Me.Function;
        this.modules[Pe][ee] = Ne, this.types[Pe][ee] = qe
      }
      addEccAndInterleave(ee) {
        const Pe = this.version,
          Ne = this.ecc;
        if (ee.length !== ve(Pe, Ne)) throw new RangeError("Invalid argument");
        const Me = me[Ne[0]][Pe],
          qe = Le[Ne[0]][Pe],
          ye = Math.floor(Je(Pe) / 8),
          Ye = Me - ye % Me,
          te = Math.floor(ye / Me),
          le = [],
          se = function(ee) {
            if (ee < 1 || ee > 255) throw new RangeError("Degree out of range");
            const Pe = [];
            for (let Me = 0; Me < ee - 1; Me++) Pe.push(0);
            Pe.push(1);
            let Ne = 1;
            for (let Me = 0; Me < ee; Me++) {
              for (let ee = 0; ee < Pe.length; ee++) Pe[ee] = Ae(Pe[ee], Ne), ee + 1 < Pe.length && (Pe[ee] ^= Pe[ee + 1]);
              Ne = Ae(Ne, 2)
            }
            return Pe
          }(qe);
        for (let xe = 0, Re = 0; xe < Me; xe++) {
          const Pe = ee.slice(Re, Re + te - qe + (xe < Ye ? 0 : 1));
          Re += Pe.length;
          const Ne = pe(Pe, se);
          xe < Ye && Pe.push(0), le.push(Pe.concat(Ne))
        }
        const Qe = [];
        for (let xe = 0; xe < le[0].length; xe++) le.forEach(((ee, Pe) => {
          (xe !== te - qe || Pe >= Ye) && Qe.push(ee[xe])
        }));
        return Qe
      }
      drawCodewords(ee) {
        if (ee.length !== Math.floor(Je(this.version) / 8)) throw new RangeError("Invalid argument");
        let Pe = 0;
        for (let Ne = this.size - 1; Ne >= 1; Ne -= 2) {
          6 === Ne && (Ne = 5);
          for (let Me = 0; Me < this.size; Me++)
            for (let qe = 0; qe < 2; qe++) {
              const ye = Ne - qe,
                Ye = 0 === (Ne + 1 & 2) ? this.size - 1 - Me : Me;
              !this.types[Ye][ye] && Pe < 8 * ee.length && (this.modules[Ye][ye] = He(ee[Pe >>> 3], 7 - (7 & Pe)), Pe++)
            }
        }
      }
      applyMask(ee) {
        if (ee < 0 || ee > 7) throw new RangeError("Mask value out of range");
        for (let Pe = 0; Pe < this.size; Pe++)
          for (let Ne = 0; Ne < this.size; Ne++) {
            let Me;
            switch (ee) {
              case 0:
                Me = (Ne + Pe) % 2 === 0;
                break;
              case 1:
                Me = Pe % 2 === 0;
                break;
              case 2:
                Me = Ne % 3 === 0;
                break;
              case 3:
                Me = (Ne + Pe) % 3 === 0;
                break;
              case 4:
                Me = (Math.floor(Ne / 3) + Math.floor(Pe / 2)) % 2 === 0;
                break;
              case 5:
                Me = Ne * Pe % 2 + Ne * Pe % 3 === 0;
                break;
              case 6:
                Me = (Ne * Pe % 2 + Ne * Pe % 3) % 2 === 0;
                break;
              case 7:
                Me = ((Ne + Pe) % 2 + Ne * Pe % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[Pe][Ne] && Me && (this.modules[Pe][Ne] = !this.modules[Pe][Ne])
          }
      }
      getPenaltyScore() {
        let ee = 0;
        for (let Me = 0; Me < this.size; Me++) {
          let Pe = !1,
            Ne = 0;
          const qe = [0, 0, 0, 0, 0, 0, 0];
          for (let ye = 0; ye < this.size; ye++) this.modules[Me][ye] === Pe ? (Ne++, 5 === Ne ? ee += 3 : Ne > 5 && ee++) : (this.finderPenaltyAddHistory(Ne, qe), Pe || (ee += 40 * this.finderPenaltyCountPatterns(qe)), Pe = this.modules[Me][ye], Ne = 1);
          ee += 40 * this.finderPenaltyTerminateAndCount(Pe, Ne, qe)
        }
        for (let Me = 0; Me < this.size; Me++) {
          let Pe = !1,
            Ne = 0;
          const qe = [0, 0, 0, 0, 0, 0, 0];
          for (let ye = 0; ye < this.size; ye++) this.modules[ye][Me] === Pe ? (Ne++, 5 === Ne ? ee += 3 : Ne > 5 && ee++) : (this.finderPenaltyAddHistory(Ne, qe), Pe || (ee += 40 * this.finderPenaltyCountPatterns(qe)), Pe = this.modules[ye][Me], Ne = 1);
          ee += 40 * this.finderPenaltyTerminateAndCount(Pe, Ne, qe)
        }
        for (let Me = 0; Me < this.size - 1; Me++)
          for (let Pe = 0; Pe < this.size - 1; Pe++) {
            const Ne = this.modules[Me][Pe];
            Ne === this.modules[Me][Pe + 1] && Ne === this.modules[Me + 1][Pe] && Ne === this.modules[Me + 1][Pe + 1] && (ee += 3)
          }
        let Pe = 0;
        for (const Me of this.modules) Pe = Me.reduce(((ee, Pe) => ee + (Pe ? 1 : 0)), Pe);
        const Ne = this.size * this.size;
        return ee += 10 * (Math.ceil(Math.abs(20 * Pe - 10 * Ne) / Ne) - 1), ee
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const ee = Math.floor(this.version / 7) + 2,
            Pe = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * ee - 2)),
            Ne = [6];
          for (let Me = this.size - 7; Ne.length < ee; Me -= Pe) Ne.splice(1, 0, Me);
          return Ne
        }
      }
      finderPenaltyCountPatterns(ee) {
        const Pe = ee[1],
          Ne = Pe > 0 && ee[2] === Pe && ee[3] === 3 * Pe && ee[4] === Pe && ee[5] === Pe;
        return (Ne && ee[0] >= 4 * Pe && ee[6] >= Pe ? 1 : 0) + (Ne && ee[6] >= 4 * Pe && ee[0] >= Pe ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(ee, Pe, Ne) {
        return ee && (this.finderPenaltyAddHistory(Pe, Ne), Pe = 0), Pe += this.size, this.finderPenaltyAddHistory(Pe, Ne), this.finderPenaltyCountPatterns(Ne)
      }
      finderPenaltyAddHistory(ee, Pe) {
        0 === Pe[0] && (ee += this.size), Pe.pop(), Pe.unshift(ee)
      }
    }

    function ue(ee, Pe, Ne) {
      if (Pe < 0 || Pe > 31 || ee >>> Pe !== 0) throw new RangeError("Value out of range");
      for (let Me = Pe - 1; Me >= 0; Me--) Ne.push(ee >>> Me & 1)
    }

    function He(ee, Pe) {
      return 0 !== (ee >>> Pe & 1)
    }
    class Xe {
      constructor(ee, Pe, Ne) {
        if (this.mode = ee, this.numChars = Pe, this.bitData = Ne, Pe < 0) throw new RangeError("Invalid argument");
        this.bitData = Ne.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const de = [1, 10, 12, 14],
      Ve = [2, 9, 11, 13],
      Fe = [4, 8, 16, 16];

    function Se(ee, Pe) {
      return ee[Math.floor((Pe + 7) / 17) + 1]
    }

    function Ze(ee) {
      const Pe = [];
      for (const Ne of ee) ue(Ne, 8, Pe);
      return new Xe(Fe, ee.length, Pe)
    }

    function je(ee) {
      if (!ze(ee)) throw new RangeError("String contains non-numeric characters");
      const Pe = [];
      for (let Ne = 0; Ne < ee.length;) {
        const Me = Math.min(ee.length - Ne, 3);
        ue(Number.parseInt(ee.substring(Ne, Ne + Me), 10), 3 * Me + 1, Pe), Ne += Me
      }
      return new Xe(de, ee.length, Pe)
    }

    function Ke(ee) {
      if (!We(ee)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const Pe = [];
      let Ne;
      for (Ne = 0; Ne + 2 <= ee.length; Ne += 2) {
        let Me = 45 * Qe.indexOf(ee.charAt(Ne));
        Me += Qe.indexOf(ee.charAt(Ne + 1)), ue(Me, 11, Pe)
      }
      return Ne < ee.length && ue(Qe.indexOf(ee.charAt(Ne)), 6, Pe), new Xe(Ve, ee.length, Pe)
    }

    function ze(ee) {
      return le.test(ee)
    }

    function We(ee) {
      return se.test(ee)
    }

    function ke(ee, Pe) {
      let Ne = 0;
      for (const Me of ee) {
        const ee = Se(Me.mode, Pe);
        if (Me.numChars >= 1 << ee) return Number.POSITIVE_INFINITY;
        Ne += 4 + ee + Me.bitData.length
      }
      return Ne
    }

    function De(ee) {
      ee = encodeURI(ee);
      const Pe = [];
      for (let Ne = 0; Ne < ee.length; Ne++) "%" !== ee.charAt(Ne) ? Pe.push(ee.charCodeAt(Ne)) : (Pe.push(Number.parseInt(ee.substring(Ne + 1, Ne + 3), 16)), Ne += 2);
      return Pe
    }

    function Je(ee) {
      if (ee < xe || ee > Re) throw new RangeError("Version number out of range");
      let Pe = (16 * ee + 128) * ee + 64;
      if (ee >= 2) {
        const Ne = Math.floor(ee / 7) + 2;
        Pe -= (25 * Ne - 10) * Ne - 55, ee >= 7 && (Pe -= 36)
      }
      return Pe
    }

    function ve(ee, Pe) {
      return Math.floor(Je(ee) / 8) - Le[Pe[0]][ee] * me[Pe[0]][ee]
    }

    function pe(ee, Pe) {
      const Ne = Pe.map((ee => 0));
      for (const Me of ee) {
        const ee = Me ^ Ne.shift();
        Ne.push(0), Pe.forEach(((Pe, Me) => Ne[Me] ^= Ae(Pe, ee)))
      }
      return Ne
    }

    function Ae(ee, Pe) {
      if (ee >>> 8 !== 0 || Pe >>> 8 !== 0) throw new RangeError("Byte out of range");
      let Ne = 0;
      for (let Me = 7; Me >= 0; Me--) Ne = Ne << 1 ^ 285 * (Ne >>> 7), Ne ^= (Pe >>> Me & 1) * ee;
      return Ne
    }

    function ne(ee, Pe) {
      const {
        ecc: Ne = "L",
        boostEcc: le = !1,
        minVersion: se = 1,
        maxVersion: Qe = 40,
        maskPattern: Le = -1,
        border: me = 1
      } = Pe || {}, He = "string" === typeof ee ? "" === (Xe = ee) ? [] : ze(Xe) ? [je(Xe)] : We(Xe) ? [Ke(Xe)] : [Ze(De(Xe))] : Array.isArray(ee) ? [Ze(ee)] : void 0;
      var Xe;
      if (!He) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof ee);
      const de = function(ee, Pe) {
          let Ne, Me, te = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            se = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            Qe = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(xe <= te && te <= le && le <= Re) || se < -1 || se > 7) throw new RangeError("Invalid value");
          for (Ne = te;; Ne++) {
            const qe = 8 * ve(Ne, Pe),
              ye = ke(ee, Ne);
            if (ye <= qe) {
              Me = ye;
              break
            }
            if (Ne >= le) throw new RangeError("Data too long")
          }
          for (const xe of [qe, ye, Ye]) Qe && Me <= 8 * ve(Ne, xe) && (Pe = xe);
          const Le = [];
          for (const qe of ee) {
            ue(qe.mode[0], 4, Le), ue(qe.numChars, Se(qe.mode, Ne), Le);
            for (const ee of qe.getData()) Le.push(ee)
          }
          const me = 8 * ve(Ne, Pe);
          ue(0, Math.min(4, me - Le.length), Le), ue(0, (8 - Le.length % 8) % 8, Le);
          for (let qe = 236; Le.length < me; qe ^= 253) ue(qe, 8, Le);
          const He = Array.from({
            length: Math.ceil(Le.length / 8)
          }, (() => 0));
          return Le.forEach(((ee, Pe) => He[Pe >>> 3] |= ee << 7 - (7 & Pe))), new he(Ne, Pe, He, se)
        }(He, te[Ne], se, Qe, Le, le),
        Ve = function(ee) {
          let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!Pe) return ee;
          const {
            size: Ne
          } = ee, qe = Ne + 2 * Pe;
          ee.size = qe, ee.data.forEach((ee => {
            for (let Ne = 0; Ne < Pe; Ne++) ee.unshift(!1), ee.push(!1)
          }));
          for (let Me = 0; Me < Pe; Me++) ee.data.unshift(Array.from({
            length: qe
          }, (ee => !1))), ee.data.push(Array.from({
            length: qe
          }, (ee => !1)));
          const ye = Me.Border;
          ee.types.forEach((ee => {
            for (let Ne = 0; Ne < Pe; Ne++) ee.unshift(ye), ee.push(ye)
          }));
          for (let Me = 0; Me < Pe; Me++) ee.types.unshift(Array.from({
            length: qe
          }, (ee => ye))), ee.types.push(Array.from({
            length: qe
          }, (ee => ye)));
          return ee
        }({
          version: de.version,
          maskPattern: de.mask,
          size: de.size,
          data: de.modules,
          types: de.types
        }, me);
      return Pe?.invert && (Ve.data = Ve.data.map((ee => ee.map((ee => !ee))))), Pe?.onEncoded?.(Ve), Ve
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);