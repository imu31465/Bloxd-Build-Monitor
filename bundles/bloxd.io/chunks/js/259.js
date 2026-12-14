export const id = 259;
export const ids = [258, 259];
export const modules = {
  38152: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY
    });
    var lY = bY(5126),
      HY = bY(1517),
      vY = bY(5163),
      qY = bY(1900),
      BY = bY(1418);

    function VY(YY) {
      let {
        text: QY,
        shareLabel: bY
      } = YY;
      const {
        t: VY
      } = (0, HY.B)(), [yY, pY] = (0, vY.j)(), ZY = void 0 !== bY && (0, vY.d)();
      return (0, BY.jsxs)("div", {
        className: "CopyTextRow",
        children: [(0, BY.jsx)("div", {
          className: "CopyTextRowText",
          children: QY
        }), (0, BY.jsx)(qY.e, {
          className: "CopyTextRowButton",
          onClick: () => {
            ZY ? (0, vY.g)(QY, {
              useShareSheet: !0,
              onOutcome: YY => {
                "copied" === YY && pY()
              }
            }) : ((0, lY.k)(QY).catch((YY => {
              console.error("Failed to copy text:", YY)
            })), pY())
          },
          disabled: yY,
          children: yY ? VY("general:copied") : ZY ? bY : VY("general:copy")
        })]
      })
    }
  },
  38728: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      DevPhoneTestOverlay: () => xY
    });
    var lY = bY(64),
      HY = bY(37900),
      vY = bY(854),
      qY = bY(403),
      BY = bY(38152),
      VY = bY(5769),
      yY = bY(1626),
      pY = bY(5788),
      ZY = bY(5794),
      fY = bY(1418);
    const CY = "DevPhoneTest";

    function oY() {
      const [YY, QY] = (0, lY.useState)((() => {
        if ((0, ZY.e)(window.location.hostname, (0, pY.t)())) return window.location.href;
        const YY = (0, pY.A)();
        return null !== YY ? (0, ZY.i)(window.location.href, YY) : void 0
      }));
      return (0, lY.useEffect)((() => {
        if (void 0 !== YY) return;
        let bY = !0;
        return async function() {
          if ((0, vY.o)(qY.e.localDomain)) return qY.e.localDomain;
          try {
            const YY = await fetch(vY.e, {
                cache: "no-store"
              }),
              {
                addresses: QY
              } = await YY.json();
            return Array.isArray(QY) && "string" === typeof QY[0] ? QY[0] : null
          } catch (YY) {
            return console.warn("The dev server gave no LAN address for the phone link", YY), null
          }
        }().then((YY => {
          bY && QY((0, ZY.g)(window.location.href, YY, (0, pY.t)()))
        })), () => {
          bY = !1
        }
      }), [YY]), YY
    }

    function FY(YY) {
      let {
        text: QY
      } = YY;
      const {
        data: bY,
        size: vY
      } = (0, lY.useMemo)((() => (0, HY.encode)(QY, {
        ecc: "M",
        border: 4
      })), [QY]), qY = bY.flatMap(((YY, QY) => YY.map(((YY, bY) => YY ? `M${bY} ${QY}h1v1h-1z` : "")))).join("");
      return (0, fY.jsxs)("svg", {
        className: "DevPhoneTestQr",
        viewBox: `0 0 ${vY} ${vY}`,
        shapeRendering: "crispEdges",
        role: "img",
        "aria-label": QY,
        children: [(0, fY.jsx)("rect", {
          width: vY,
          height: vY,
          fill: "white"
        }), (0, fY.jsx)("path", {
          d: qY,
          fill: "black"
        })]
      })
    }

    function xY(YY) {
      let {
        onDismiss: QY
      } = YY;
      const bY = oY(),
        HY = (0, lY.useRef)({
          run: 0,
          at: -1 / 0
        });
      (0, VY.h)("skipped"), (0, lY.useEffect)((() => ((0, yY.v)(CY, {
        overridesPause: !0
      }), () => {
        (0, yY.u)(CY)
      })), []);
      return (0, fY.jsxs)("div", {
        className: "DevPhoneTestOverlay",
        children: [(0, fY.jsxs)("h1", {
          className: "DevPhoneTestTitle",
          children: ["Test on your ", (0, fY.jsx)("span", {
            onClick: () => {
              const YY = performance.now();
              HY.current = {
                run: (0, ZY.d)(HY.current.run, HY.current.at, YY),
                at: YY
              }, HY.current.run >= ZY.b && ((0, pY.e)(), QY())
            },
            children: "p"
          }), "hone"]
        }), null === bY && (0, fY.jsx)("p", {
          className: "DevPhoneTestBody",
          children: "Set localDomain in packages/shared/src/localConfigValues.ts to this computer's network address (e.g. 192.168.1.100), or for a build reached through a tunnel, open the link npm run dev:phone-forward prints."
        }), null !== bY && void 0 !== bY && (0, fY.jsxs)(fY.Fragment, {
          children: [(0, fY.jsx)("p", {
            className: "DevPhoneTestBody",
            children: "Scan to open this page."
          }), (0, fY.jsx)(FY, {
            text: bY
          }), (0, fY.jsx)(BY.c, {
            text: bY,
            shareLabel: "Send to phone"
          })]
        })]
      })
    }
  },
  37900: (YY, QY, bY) => {
    bY.d(QY, {
      encode: () => uY
    });
    var lY = (YY => (YY[YY.Border = -1] = "Border", YY[YY.Data = 0] = "Data", YY[YY.Function = 1] = "Function", YY[YY.Position = 2] = "Position", YY[YY.Timing = 3] = "Timing", YY[YY.Alignment = 4] = "Alignment", YY))(lY || {});
    const HY = [1, 0],
      vY = [2, 3],
      qY = [3, 2],
      BY = {
        L: [0, 1],
        M: HY,
        Q: vY,
        H: qY
      },
      VY = /^\d*$/,
      yY = /^[A-Z0-9 $%*+./:-]*$/,
      pY = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",
      ZY = 1,
      fY = 40,
      CY = [
        [-1, 7, 10, 15, 20, 26, 18, 20, 24, 30, 18, 20, 24, 26, 30, 22, 24, 28, 30, 28, 28, 28, 28, 30, 30, 26, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 10, 16, 26, 18, 24, 16, 18, 22, 22, 26, 30, 22, 22, 24, 24, 28, 28, 26, 26, 26, 26, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28, 28],
        [-1, 13, 22, 18, 26, 18, 24, 18, 22, 20, 24, 28, 26, 24, 20, 30, 24, 28, 28, 26, 30, 28, 30, 30, 30, 30, 28, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30],
        [-1, 17, 28, 22, 16, 22, 28, 26, 26, 24, 28, 24, 28, 22, 24, 24, 30, 28, 28, 26, 28, 30, 24, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30, 30]
      ],
      oY = [
        [-1, 1, 1, 1, 1, 1, 2, 2, 2, 2, 4, 4, 4, 4, 4, 6, 6, 6, 6, 7, 8, 8, 9, 9, 10, 12, 12, 12, 13, 14, 15, 16, 17, 18, 19, 19, 20, 21, 22, 24, 25],
        [-1, 1, 1, 1, 2, 2, 4, 4, 4, 5, 5, 5, 8, 9, 9, 10, 10, 11, 13, 14, 16, 17, 17, 18, 20, 21, 23, 25, 26, 28, 29, 31, 33, 35, 37, 38, 40, 43, 45, 47, 49],
        [-1, 1, 1, 2, 2, 4, 4, 6, 6, 8, 8, 8, 10, 12, 16, 12, 17, 16, 18, 21, 20, 23, 23, 25, 27, 29, 34, 34, 35, 38, 40, 43, 45, 48, 51, 53, 56, 59, 62, 65, 68],
        [-1, 1, 1, 2, 4, 4, 4, 5, 6, 8, 8, 11, 11, 16, 16, 18, 16, 19, 21, 25, 25, 25, 34, 30, 32, 35, 37, 40, 42, 45, 48, 51, 54, 57, 60, 63, 66, 70, 74, 77, 81]
      ];
    class FY {
      constructor(YY, QY, bY, lY) {
        if (this.version = YY, this.ecc = QY, YY < ZY || YY > fY) throw new RangeError("Version value out of range");
        if (lY < -1 || lY > 7) throw new RangeError("Mask value out of range");
        this.size = 4 * YY + 17;
        const HY = Array.from({
          length: this.size
        }).fill(!1);
        for (let qY = 0; qY < this.size; qY++) this.modules.push(HY.slice()), this.types.push(HY.map((() => 0)));
        this.drawFunctionPatterns();
        const vY = this.addEccAndInterleave(bY);
        if (this.drawCodewords(vY), -1 === lY) {
          let YY = 1e9;
          for (let QY = 0; QY < 8; QY++) {
            this.applyMask(QY), this.drawFormatBits(QY);
            const bY = this.getPenaltyScore();
            bY < YY && (lY = QY, YY = bY), this.applyMask(QY)
          }
        }
        this.mask = lY, this.applyMask(lY), this.drawFormatBits(lY)
      }
      size;
      mask;
      modules = [];
      types = [];
      getModule(YY, QY) {
        return YY >= 0 && YY < this.size && QY >= 0 && QY < this.size && this.modules[QY][YY]
      }
      drawFunctionPatterns() {
        for (let bY = 0; bY < this.size; bY++) this.setFunctionModule(6, bY, bY % 2 === 0, lY.Timing), this.setFunctionModule(bY, 6, bY % 2 === 0, lY.Timing);
        this.drawFinderPattern(3, 3), this.drawFinderPattern(this.size - 4, 3), this.drawFinderPattern(3, this.size - 4);
        const YY = this.getAlignmentPatternPositions(),
          QY = YY.length;
        for (let bY = 0; bY < QY; bY++)
          for (let lY = 0; lY < QY; lY++) 0 === bY && 0 === lY || 0 === bY && lY === QY - 1 || bY === QY - 1 && 0 === lY || this.drawAlignmentPattern(YY[bY], YY[lY]);
        this.drawFormatBits(0), this.drawVersion()
      }
      drawFormatBits(YY) {
        const QY = this.ecc[1] << 3 | YY;
        let bY = QY;
        for (let HY = 0; HY < 10; HY++) bY = bY << 1 ^ 1335 * (bY >>> 9);
        const lY = 21522 ^ (QY << 10 | bY);
        for (let HY = 0; HY <= 5; HY++) this.setFunctionModule(8, HY, KY(lY, HY));
        this.setFunctionModule(8, 7, KY(lY, 6)), this.setFunctionModule(8, 8, KY(lY, 7)), this.setFunctionModule(7, 8, KY(lY, 8));
        for (let HY = 9; HY < 15; HY++) this.setFunctionModule(14 - HY, 8, KY(lY, HY));
        for (let HY = 0; HY < 8; HY++) this.setFunctionModule(this.size - 1 - HY, 8, KY(lY, HY));
        for (let HY = 8; HY < 15; HY++) this.setFunctionModule(8, this.size - 15 + HY, KY(lY, HY));
        this.setFunctionModule(8, this.size - 8, !0)
      }
      drawVersion() {
        if (this.version < 7) return;
        let YY = this.version;
        for (let bY = 0; bY < 12; bY++) YY = YY << 1 ^ 7973 * (YY >>> 11);
        const QY = this.version << 12 | YY;
        for (let bY = 0; bY < 18; bY++) {
          const YY = KY(QY, bY),
            lY = this.size - 11 + bY % 3,
            HY = Math.floor(bY / 3);
          this.setFunctionModule(lY, HY, YY), this.setFunctionModule(HY, lY, YY)
        }
      }
      drawFinderPattern(YY, QY) {
        for (let bY = -4; bY <= 4; bY++)
          for (let HY = -4; HY <= 4; HY++) {
            const vY = Math.max(Math.abs(HY), Math.abs(bY)),
              qY = YY + HY,
              BY = QY + bY;
            qY >= 0 && qY < this.size && BY >= 0 && BY < this.size && this.setFunctionModule(qY, BY, 2 !== vY && 4 !== vY, lY.Position)
          }
      }
      drawAlignmentPattern(YY, QY) {
        for (let bY = -2; bY <= 2; bY++)
          for (let HY = -2; HY <= 2; HY++) this.setFunctionModule(YY + HY, QY + bY, 1 !== Math.max(Math.abs(HY), Math.abs(bY)), lY.Alignment)
      }
      setFunctionModule(YY, QY, bY) {
        let HY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : lY.Function;
        this.modules[QY][YY] = bY, this.types[QY][YY] = HY
      }
      addEccAndInterleave(YY) {
        const QY = this.version,
          bY = this.ecc;
        if (YY.length !== gY(QY, bY)) throw new RangeError("Invalid argument");
        const lY = oY[bY[0]][QY],
          HY = CY[bY[0]][QY],
          vY = Math.floor(dY(QY) / 8),
          qY = lY - vY % lY,
          BY = Math.floor(vY / lY),
          VY = [],
          yY = function(YY) {
            if (YY < 1 || YY > 255) throw new RangeError("Degree out of range");
            const QY = [];
            for (let lY = 0; lY < YY - 1; lY++) QY.push(0);
            QY.push(1);
            let bY = 1;
            for (let lY = 0; lY < YY; lY++) {
              for (let YY = 0; YY < QY.length; YY++) QY[YY] = iY(QY[YY], bY), YY + 1 < QY.length && (QY[YY] ^= QY[YY + 1]);
              bY = iY(bY, 2)
            }
            return QY
          }(HY);
        for (let ZY = 0, fY = 0; ZY < lY; ZY++) {
          const QY = YY.slice(fY, fY + BY - HY + (ZY < qY ? 0 : 1));
          fY += QY.length;
          const bY = zY(QY, yY);
          ZY < qY && QY.push(0), VY.push(QY.concat(bY))
        }
        const pY = [];
        for (let ZY = 0; ZY < VY[0].length; ZY++) VY.forEach(((YY, QY) => {
          (ZY !== BY - HY || QY >= qY) && pY.push(YY[ZY])
        }));
        return pY
      }
      drawCodewords(YY) {
        if (YY.length !== Math.floor(dY(this.version) / 8)) throw new RangeError("Invalid argument");
        let QY = 0;
        for (let bY = this.size - 1; bY >= 1; bY -= 2) {
          6 === bY && (bY = 5);
          for (let lY = 0; lY < this.size; lY++)
            for (let HY = 0; HY < 2; HY++) {
              const vY = bY - HY,
                qY = 0 === (bY + 1 & 2) ? this.size - 1 - lY : lY;
              !this.types[qY][vY] && QY < 8 * YY.length && (this.modules[qY][vY] = KY(YY[QY >>> 3], 7 - (7 & QY)), QY++)
            }
        }
      }
      applyMask(YY) {
        if (YY < 0 || YY > 7) throw new RangeError("Mask value out of range");
        for (let QY = 0; QY < this.size; QY++)
          for (let bY = 0; bY < this.size; bY++) {
            let lY;
            switch (YY) {
              case 0:
                lY = (bY + QY) % 2 === 0;
                break;
              case 1:
                lY = QY % 2 === 0;
                break;
              case 2:
                lY = bY % 3 === 0;
                break;
              case 3:
                lY = (bY + QY) % 3 === 0;
                break;
              case 4:
                lY = (Math.floor(bY / 3) + Math.floor(QY / 2)) % 2 === 0;
                break;
              case 5:
                lY = bY * QY % 2 + bY * QY % 3 === 0;
                break;
              case 6:
                lY = (bY * QY % 2 + bY * QY % 3) % 2 === 0;
                break;
              case 7:
                lY = ((bY + QY) % 2 + bY * QY % 3) % 2 === 0;
                break;
              default:
                throw new Error("Unreachable")
            }!this.types[QY][bY] && lY && (this.modules[QY][bY] = !this.modules[QY][bY])
          }
      }
      getPenaltyScore() {
        let YY = 0;
        for (let lY = 0; lY < this.size; lY++) {
          let QY = !1,
            bY = 0;
          const HY = [0, 0, 0, 0, 0, 0, 0];
          for (let vY = 0; vY < this.size; vY++) this.modules[lY][vY] === QY ? (bY++, 5 === bY ? YY += 3 : bY > 5 && YY++) : (this.finderPenaltyAddHistory(bY, HY), QY || (YY += 40 * this.finderPenaltyCountPatterns(HY)), QY = this.modules[lY][vY], bY = 1);
          YY += 40 * this.finderPenaltyTerminateAndCount(QY, bY, HY)
        }
        for (let lY = 0; lY < this.size; lY++) {
          let QY = !1,
            bY = 0;
          const HY = [0, 0, 0, 0, 0, 0, 0];
          for (let vY = 0; vY < this.size; vY++) this.modules[vY][lY] === QY ? (bY++, 5 === bY ? YY += 3 : bY > 5 && YY++) : (this.finderPenaltyAddHistory(bY, HY), QY || (YY += 40 * this.finderPenaltyCountPatterns(HY)), QY = this.modules[vY][lY], bY = 1);
          YY += 40 * this.finderPenaltyTerminateAndCount(QY, bY, HY)
        }
        for (let lY = 0; lY < this.size - 1; lY++)
          for (let QY = 0; QY < this.size - 1; QY++) {
            const bY = this.modules[lY][QY];
            bY === this.modules[lY][QY + 1] && bY === this.modules[lY + 1][QY] && bY === this.modules[lY + 1][QY + 1] && (YY += 3)
          }
        let QY = 0;
        for (const lY of this.modules) QY = lY.reduce(((YY, QY) => YY + (QY ? 1 : 0)), QY);
        const bY = this.size * this.size;
        return YY += 10 * (Math.ceil(Math.abs(20 * QY - 10 * bY) / bY) - 1), YY
      }
      getAlignmentPatternPositions() {
        if (1 === this.version) return [];
        {
          const YY = Math.floor(this.version / 7) + 2,
            QY = 32 === this.version ? 26 : 2 * Math.ceil((4 * this.version + 4) / (2 * YY - 2)),
            bY = [6];
          for (let lY = this.size - 7; bY.length < YY; lY -= QY) bY.splice(1, 0, lY);
          return bY
        }
      }
      finderPenaltyCountPatterns(YY) {
        const QY = YY[1],
          bY = QY > 0 && YY[2] === QY && YY[3] === 3 * QY && YY[4] === QY && YY[5] === QY;
        return (bY && YY[0] >= 4 * QY && YY[6] >= QY ? 1 : 0) + (bY && YY[6] >= 4 * QY && YY[0] >= QY ? 1 : 0)
      }
      finderPenaltyTerminateAndCount(YY, QY, bY) {
        return YY && (this.finderPenaltyAddHistory(QY, bY), QY = 0), QY += this.size, this.finderPenaltyAddHistory(QY, bY), this.finderPenaltyCountPatterns(bY)
      }
      finderPenaltyAddHistory(YY, QY) {
        0 === QY[0] && (YY += this.size), QY.pop(), QY.unshift(YY)
      }
    }

    function xY(YY, QY, bY) {
      if (QY < 0 || QY > 31 || YY >>> QY !== 0) throw new RangeError("Value out of range");
      for (let lY = QY - 1; lY >= 0; lY--) bY.push(YY >>> lY & 1)
    }

    function KY(YY, QY) {
      return 0 !== (YY >>> QY & 1)
    }
    class eY {
      constructor(YY, QY, bY) {
        if (this.mode = YY, this.numChars = QY, this.bitData = bY, QY < 0) throw new RangeError("Invalid argument");
        this.bitData = bY.slice()
      }
      getData() {
        return this.bitData.slice()
      }
    }
    const DY = [1, 10, 12, 14],
      GY = [2, 9, 11, 13],
      AY = [4, 8, 16, 16];

    function LY(YY, QY) {
      return YY[Math.floor((QY + 7) / 17) + 1]
    }

    function mY(YY) {
      const QY = [];
      for (const bY of YY) xY(bY, 8, QY);
      return new eY(AY, YY.length, QY)
    }

    function PY(YY) {
      if (!jY(YY)) throw new RangeError("String contains non-numeric characters");
      const QY = [];
      for (let bY = 0; bY < YY.length;) {
        const lY = Math.min(YY.length - bY, 3);
        xY(Number.parseInt(YY.substring(bY, bY + lY), 10), 3 * lY + 1, QY), bY += lY
      }
      return new eY(DY, YY.length, QY)
    }

    function rY(YY) {
      if (!cY(YY)) throw new RangeError("String contains unencodable characters in alphanumeric mode");
      const QY = [];
      let bY;
      for (bY = 0; bY + 2 <= YY.length; bY += 2) {
        let lY = 45 * pY.indexOf(YY.charAt(bY));
        lY += pY.indexOf(YY.charAt(bY + 1)), xY(lY, 11, QY)
      }
      return bY < YY.length && xY(pY.indexOf(YY.charAt(bY)), 6, QY), new eY(GY, YY.length, QY)
    }

    function jY(YY) {
      return VY.test(YY)
    }

    function cY(YY) {
      return yY.test(YY)
    }

    function hY(YY, QY) {
      let bY = 0;
      for (const lY of YY) {
        const YY = LY(lY.mode, QY);
        if (lY.numChars >= 1 << YY) return Number.POSITIVE_INFINITY;
        bY += 4 + YY + lY.bitData.length
      }
      return bY
    }

    function wY(YY) {
      YY = encodeURI(YY);
      const QY = [];
      for (let bY = 0; bY < YY.length; bY++) "%" !== YY.charAt(bY) ? QY.push(YY.charCodeAt(bY)) : (QY.push(Number.parseInt(YY.substring(bY + 1, bY + 3), 16)), bY += 2);
      return QY
    }

    function dY(YY) {
      if (YY < ZY || YY > fY) throw new RangeError("Version number out of range");
      let QY = (16 * YY + 128) * YY + 64;
      if (YY >= 2) {
        const bY = Math.floor(YY / 7) + 2;
        QY -= (25 * bY - 10) * bY - 55, YY >= 7 && (QY -= 36)
      }
      return QY
    }

    function gY(YY, QY) {
      return Math.floor(dY(YY) / 8) - CY[QY[0]][YY] * oY[QY[0]][YY]
    }

    function zY(YY, QY) {
      const bY = QY.map((YY => 0));
      for (const lY of YY) {
        const YY = lY ^ bY.shift();
        bY.push(0), QY.forEach(((QY, lY) => bY[lY] ^= iY(QY, YY)))
      }
      return bY
    }

    function iY(YY, QY) {
      if (YY >>> 8 !== 0 || QY >>> 8 !== 0) throw new RangeError("Byte out of range");
      let bY = 0;
      for (let lY = 7; lY >= 0; lY--) bY = bY << 1 ^ 285 * (bY >>> 7), bY ^= (QY >>> lY & 1) * YY;
      return bY
    }

    function uY(YY, QY) {
      const {
        ecc: bY = "L",
        boostEcc: VY = !1,
        minVersion: yY = 1,
        maxVersion: pY = 40,
        maskPattern: CY = -1,
        border: oY = 1
      } = QY || {}, KY = "string" === typeof YY ? "" === (eY = YY) ? [] : jY(eY) ? [PY(eY)] : cY(eY) ? [rY(eY)] : [mY(wY(eY))] : Array.isArray(YY) ? [mY(YY)] : void 0;
      var eY;
      if (!KY) throw new Error("uqr only supports encoding string and binary data, but got: " + typeof YY);
      const DY = function(YY, QY) {
          let bY, lY, BY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
            VY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 40,
            yY = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
            pY = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
          if (!(ZY <= BY && BY <= VY && VY <= fY) || yY < -1 || yY > 7) throw new RangeError("Invalid value");
          for (bY = BY;; bY++) {
            const HY = 8 * gY(bY, QY),
              vY = hY(YY, bY);
            if (vY <= HY) {
              lY = vY;
              break
            }
            if (bY >= VY) throw new RangeError("Data too long")
          }
          for (const ZY of [HY, vY, qY]) pY && lY <= 8 * gY(bY, ZY) && (QY = ZY);
          const CY = [];
          for (const HY of YY) {
            xY(HY.mode[0], 4, CY), xY(HY.numChars, LY(HY.mode, bY), CY);
            for (const YY of HY.getData()) CY.push(YY)
          }
          const oY = 8 * gY(bY, QY);
          xY(0, Math.min(4, oY - CY.length), CY), xY(0, (8 - CY.length % 8) % 8, CY);
          for (let HY = 236; CY.length < oY; HY ^= 253) xY(HY, 8, CY);
          const KY = Array.from({
            length: Math.ceil(CY.length / 8)
          }, (() => 0));
          return CY.forEach(((YY, QY) => KY[QY >>> 3] |= YY << 7 - (7 & QY))), new FY(bY, QY, KY, yY)
        }(KY, BY[bY], yY, pY, CY, VY),
        GY = function(YY) {
          let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
          if (!QY) return YY;
          const {
            size: bY
          } = YY, HY = bY + 2 * QY;
          YY.size = HY, YY.data.forEach((YY => {
            for (let bY = 0; bY < QY; bY++) YY.unshift(!1), YY.push(!1)
          }));
          for (let lY = 0; lY < QY; lY++) YY.data.unshift(Array.from({
            length: HY
          }, (YY => !1))), YY.data.push(Array.from({
            length: HY
          }, (YY => !1)));
          const vY = lY.Border;
          YY.types.forEach((YY => {
            for (let bY = 0; bY < QY; bY++) YY.unshift(vY), YY.push(vY)
          }));
          for (let lY = 0; lY < QY; lY++) YY.types.unshift(Array.from({
            length: HY
          }, (YY => vY))), YY.types.push(Array.from({
            length: HY
          }, (YY => vY)));
          return YY
        }({
          version: DY.version,
          maskPattern: DY.mask,
          size: DY.size,
          data: DY.modules,
          types: DY.types
        }, oY);
      return QY?.invert && (GY.data = GY.data.map((YY => YY.map((YY => !YY))))), QY?.onEncoded?.(GY), GY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);