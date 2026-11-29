export const id = 246;
export const ids = [246];
export const modules = {
  37717: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => oX
    });
    var fX = CX(1314);

    function aX(XX) {
      const RX = /(\d*\.?\d+)px/.exec(XX);
      return RX ? Number(RX[1]) : null
    }

    function nX(XX) {
      return XX.split(/[\s,]+/).pop()
    }
    let AX = !1;
    const oX = {
      debug: !1,
      align: "center",
      vAlign: "middle",
      fontSize: 14,
      fontWeight: "",
      fontStyle: "",
      fontVariant: "",
      font: "Arial",
      lineHeight: null,
      justify: !1,
      drawText: function(XX, RX, fX, oX, iX, LX) {
        if (iX <= 0 || LX <= 0 || this.fontSize <= 0) return {
          height: 0
        };
        const {
          fontStyle: cX,
          fontVariant: dX,
          fontWeight: hX,
          fontSize: PX,
          font: GX
        } = this, NX = [cX, dX, hX, `${PX}px`, GX].filter(Boolean).join(" "), eX = [
          [hX, `${PX}px`, nX(GX)].filter(Boolean).join(" "), `${PX}px sans-serif`
        ], bX = XX.font, QX = function(XX, RX, CX) {
          for (const fX of RX) {
            XX.font = fX;
            const RX = aX(XX.font),
              AX = nX(fX);
            if (null !== RX && Math.abs(RX - CX) <= .5 && XX.font.toLowerCase().includes(AX.toLowerCase())) return fX
          }
          return null
        }(XX, [NX, ...eX], PX);
        QX !== NX && function(XX, RX, fX) {
          AX || (AX = !0, Promise.resolve().then((() => CX(1406))).then((CX => {
            let {
              KN: aX
            } = CX;
            aX(new Error("A canvas didn't take canvasTxt's font"), {
              font: XX,
              Td: RX,
              drawnWith: null !== fX && void 0 !== fX ? fX : "the kept font, scaled"
            })
          })).catch((() => {})))
        }(NX, bX, QX);
        const TX = aX(XX.font);
        if (null === QX && null !== TX && TX > 0) {
          const CX = PX / TX;
          XX.save();
          try {
            return XX.scale(CX, CX), {
              height: this.drawLines(XX, RX, fX / CX, oX / CX, iX / CX, LX / CX, TX).height * CX
            }
          } finally {
            XX.restore()
          }
        }
        return this.drawLines(XX, RX, fX, oX, iX, LX, PX)
      },
      drawLines: function(XX, RX, CX, aX, nX, AX, oX) {
        const iX = CX + nX,
          LX = aX + AX;
        let cX, dX = aX + AX / 2 + oX / 2;
        "right" === this.align ? (cX = iX, XX.textAlign = "right") : "left" === this.align ? (cX = CX, XX.textAlign = "left") : (cX = CX + nX / 2, XX.textAlign = "center");
        for (const fX of RX) {
          XX.measureText(fX).width >= nX && (RX = RX.replace(fX, ""))
        }
        RX = (0, fX.L)(RX);
        const hX = [],
          PX = RX.split("\n"),
          GX = this.justify ? XX.measureText("\u200a").width : 0;
        PX.forEach((RX => {
          let CX = XX.measureText(RX).width;
          if (CX <= nX) hX.push(RX);
          else {
            let fX = RX;
            const aX = nX;
            let AX, oX, iX;
            for (CX = XX.measureText(fX).width; CX > aX;) {
              for (AX = 0, oX = 0, iX = ""; oX < aX;) AX++, iX = fX.substr(0, AX), oX = XX.measureText(iX).width;
              AX--, iX = iX.substr(0, AX);
              const RX = AX;
              if (" " !== fX.substr(AX, 1)) {
                for (;
                  " " !== fX.substr(AX, 1) && 0 !== AX;) AX--;
                0 === AX && (AX = RX), iX = fX.substr(0, AX)
              }
              iX = this.justify ? this.justifyLine(XX, iX, GX, "\u200a", nX) : iX, fX = fX.substr(AX), CX = XX.measureText(fX).width, hX.push(iX)
            }
            CX > 0 && hX.push(fX)
          }
        }));
        const NX = this.lineHeight ? this.lineHeight : this.getTextHeight(XX, RX),
          eX = NX * (hX.length - 1),
          bX = eX / 2;
        let QX = aX;
        "top" === this.vAlign ? dX = aX + oX : "bottom" === this.vAlign ? (dX = LX - eX, QX = LX) : (QX = aX + AX / 2, dX -= bX), hX.forEach((RX => {
          RX = RX.trim(), XX.fillText(RX, cX, dX), dX += NX
        })), this.debug && (XX.lineWidth = 3, XX.strokeStyle = "#00909e", XX.strokeRect(CX, aX, nX, AX), XX.lineWidth = 2, XX.strokeStyle = "#f6d743", XX.beginPath(), XX.moveTo(cX, aX), XX.lineTo(cX, LX), XX.stroke(), XX.strokeStyle = "#ff6363", XX.beginPath(), XX.moveTo(CX, QX), XX.lineTo(iX, QX), XX.stroke());
        return {
          height: eX + NX
        }
      },
      getTextHeight: function(XX, RX) {
        const CX = XX.textBaseline;
        XX.textBaseline = "bottom";
        const {
          actualBoundingBoxAscent: fX
        } = XX.measureText(RX);
        return XX.textBaseline = CX, fX
      },
      justifyLine: function(XX, RX, CX, fX, aX) {
        const nX = RX.trim(),
          AX = XX.measureText(nX).width,
          oX = nX.split(/\s+/).length - 1,
          iX = Math.floor((aX - AX) / CX);
        if (oX <= 0 || iX <= 0) return nX;
        const LX = Math.floor(iX / oX);
        let cX = iX - oX * LX,
          dX = [];
        for (let hX = 0; hX < LX; hX++) dX.push(fX);
        dX = dX.join("");
        return nX.replace(/\s+/g, (XX => {
          const RX = cX > 0 ? dX + fX : dX;
          return cX--, XX + RX
        }))
      }
    }
  },
  37721: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => NX,
      f: () => GX,
      g: () => hX,
      i: () => cX,
      k: () => dX
    });
    var fX = CX(3047),
      aX = CX(395);
    const nX = 1024,
      AX = 1536,
      oX = 2 * fX.m + 1,
      iX = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      LX = 1.5;

    function cX(XX, RX, CX) {
      if ("string" !== typeof XX) return RX;
      try {
        const CX = JSON.parse(XX);
        return CX && "object" === typeof CX ? CX : RX
      } catch (fX) {
        return void 0 !== CX && console.error(`Couldn't parse ${CX}`, fX), RX
      }
    }

    function dX(XX) {
      return cX(XX, null, "a leaderboard's rows")
    }

    function hX(XX, RX) {
      var CX, fX;
      return null !== RX && void 0 !== RX ? RX : {
        status: null !== (CX = XX.status) && void 0 !== CX ? CX : "loading",
        entries: null !== (fX = XX.entries) && void 0 !== fX ? fX : []
      }
    }

    function PX(XX, RX) {
      return "number" === typeof XX && Number.isFinite(XX) && XX > 0 ? XX : RX
    }

    function GX(XX, RX) {
      const CX = PX(XX.size, 1);
      let fX = PX(XX.width, PX(2.5 * CX, 2.5)),
        aX = PX(XX.height, PX(3.75 * CX, 3.75));
      Number.isFinite(nX * aX / fX) && Number.isFinite(AX * fX / aX) || (fX = 2.5, aX = 3.75);
      const oX = aX / fX,
        iX = Math.max(1, Math.min(nX, RX / oX));
      return {
        width: fX,
        height: aX,
        layoutWidth: Math.max(nX, AX / oX),
        layoutHeight: Math.max(AX, nX * oX),
        pixelWidth: Math.round(iX),
        pixelHeight: Math.round(Math.max(1, Math.min(RX, iX * oX)))
      }
    }

    function NX(XX, RX, CX, AX, cX, dX) {
      XX.setTransform(1, 0, 0, 1, 0, 0), XX.fillStyle = aX.T.defaultNameTagBackground, XX.fillRect(0, 0, RX, CX), XX.scale(RX / AX.layoutWidth, CX / AX.layoutHeight), XX.translate((AX.layoutWidth - nX) / 2, 0),
        function(XX, RX, CX, nX) {
          var AX, cX, dX, hX;
          const {
            top: PX,
            around: GX,
            showPlayerText: NX,
            localPlayerDbId: QX
          } = CX, {
            whiteUiText: TX,
            grayUiText: uX,
            yellowUiText: jX
          } = aX.T;
          XX.textBaseline = "middle";
          const SX = function(RX, CX, fX, aX, nX, AX) {
              let oX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              XX.font = `bold ${aX}px 'Jetbrains Mono', monospace`, XX.fillStyle = nX, XX.textAlign = oX;
              let iX = RX.replace(/[\r\n\t]/g, " ");
              if (XX.measureText(iX).width > AX) {
                for (; iX.length > 0 && XX.measureText(`${iX}\u2026`).width > AX;) iX = iX.slice(0, -1);
                iX += "\u2026"
              }
              XX.fillText(iX, CX, fX)
            },
            zX = RX => {
              XX.fillStyle = TX, XX.globalAlpha = .15, XX.fillRect(24, RX, 976, 2), XX.globalAlpha = 1
            },
            WX = null === QX ? null : (0, aX.Hc)(QX),
            ZX = XX => null !== WX && XX.playerHash === WX,
            JX = eX(PX.entries, fX.o),
            pX = "ready" === PX.status && JX.length > 0,
            BX = null === GX ? [] : eX(GX.entries, oX),
            VX = JX.some(ZX),
            MX = null === GX ? null : function(XX) {
              const RX = XX;
              if (!RX || !Number.isFinite(RX.rank) || !Number.isFinite(RX.tied) || !Number.isFinite(RX.total)) return null;
              return RX
            }(GX.standing),
            UX = BX.find(ZX),
            FX = JX.find(ZX),
            xX = null === MX || void 0 === UX ? null : {
              value: UX.value,
              rank: MX.rank
            },
            yX = bX(JX, void 0 === FX || FX.value === (null === xX || void 0 === xX ? void 0 : xX.value) ? xX : null),
            kX = bX(BX, xX),
            mX = (XX, RX) => {
              const CX = XX.findIndex(ZX);
              return CX >= 0 ? RX[CX] : null
            },
            vX = null !== (AX = null !== (cX = null === MX || void 0 === MX ? void 0 : MX.rank) && void 0 !== cX ? cX : mX(BX, kX)) && void 0 !== AX ? AX : mX(JX, yX);
          XX.font = "bold 34px 'Jetbrains Mono', monospace";
          const KX = [...pX ? yX : [], ...VX ? [] : kX],
            qX = Math.min(280, Math.max(0, ...KX.map((RX => XX.measureText(iX.format(RX)).width)))),
            lX = qX <= 80,
            YX = lX ? 80 : 32 + qX,
            DX = lX ? 148 : YX + 28,
            IX = 660 - DX;
          SX(`TOP ${fX.o}  /  ALL TIME`, 24, 52, 28, uX, 976), SX(NX ? String(null !== (dX = RX.title) && void 0 !== dX ? dX : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, TX, 976), SX("RANK", 32, 174, 28, uX, DX - 40), SX("PLAYER", DX, 174, 28, uX, IX), SX(NX ? String(null !== (hX = RX.scoreLabel) && void 0 !== hX ? hX : "Score").slice(0, 24) : "Score", 992, 174, 28, uX, 304, "right"), zX(202);
          const wX = (nX - 232) / (fX.o + LX + oX),
            HX = 208 + fX.o * wX,
            sX = HX + LX * wX,
            OX = (RX, CX, fX, aX) => {
              const nX = ZX(RX);
              XX.fillStyle = nX ? jX : TX, XX.globalAlpha = nX ? .15 : aX ? .035 : 0, XX.fillRect(24, fX - wX / 2 + 1, 976, wX - 2), XX.globalAlpha = 1;
              const AX = nX ? jX : TX;
              SX(iX.format(CX), YX, fX, 34, AX, lX ? 80 : qX, lX ? "center" : "right"), SX(NX ? String(RX.name).slice(0, 64) : "Player", DX, fX, 34, AX, IX);
              const oX = iX.format(RX.value);
              SX(XX.measureText(oX).width > 304 ? RX.value.toExponential(6) : oX, 992, fX, 34, AX, 304, "right")
            };
          if (pX)
            for (const [fX, aX] of JX.entries()) OX(aX, yX[fX], 208 + (fX + .5) * wX, fX % 2 === 0);
          else {
            const XX = "error" === PX.status,
              RX = XX ? "Couldn't load leaderboard" : "ready" === PX.status ? "No scores yet" : "Loading leaderboard\u2026",
              CX = XX ? "Trying again shortly" : "ready" === PX.status ? "Be the first on the board!" : "Fetching the top players",
              fX = (208 + HX) / 2;
            SX(RX, 512, fX - 28, 40, XX ? aX.T.redUiText : TX, 960, "center"), SX(CX, 512, fX + 27, 30, uX, 960, "center")
          }
          const gX = HX + LX * wX / 2;
          if (null === vX) zX(gX);
          else {
            const RX = null === MX ? 0 : MX.tied - 1,
              CX = `YOUR RANK #${iX.format(vX)}${null===MX?"":` of ${iX.format(MX.total)}`}`;
            XX.font = "bold 36px 'Jetbrains Mono', monospace";
            const fX = Math.max(20, Math.min(36, Math.floor(34560 / XX.measureText(CX).width)));
            SX(CX, 512, gX - (RX > 0 ? 15 : 0), fX, jX, 960, "center"), RX > 0 && SX(`Tied with ${iX.format(RX)} other${1===RX?"":"s"}`, 512, gX + 24, 24, uX, 960, "center")
          }
          if (null === GX) return;
          const EX = sX + oX * wX / 2;
          if (VX) SX(`You're in the top ${fX.o}!`, 512, EX, 40, jX, 960, "center");
          else if (0 === BX.length) SX("You're not on this board yet", 512, EX, 34, uX, 960, "center");
          else
            for (const [fX, aX] of BX.entries()) OX(aX, kX[fX], sX + (fX + .5) * wX, fX % 2 === 0)
        }(XX, cX, dX, AX.layoutHeight)
    }

    function eX(XX, RX) {
      return Array.isArray(XX) ? XX.slice(0, RX).filter((XX => XX && Number.isFinite(XX.rank) && Number.isFinite(XX.value))) : []
    }

    function bX(XX, RX) {
      const CX = [];
      let fX = !1;
      return XX.forEach(((aX, nX) => {
        if (null !== RX && aX.value === RX.value) return void CX.push(RX.rank);
        const AX = nX > 0 && aX.value === XX[nX - 1].value;
        AX || (fX = 0 === nX && 1 !== aX.rank), CX.push(AX && !fX ? CX[nX - 1] : aX.rank)
      })), CX
    }
  },
  37642: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX,
      h: () => nX
    });
    const fX = 32;

    function aX(XX) {
      return Array.from(XX).length
    }

    function nX(XX) {
      const RX = [""];
      let CX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        aX = "";
      const nX = () => {
        RX.push(""), CX = 0, aX = ""
      };
      for (const AX of XX.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(AX)) nX();
        else if (/^\s+$/.test(AX)) aX += AX;
      else if (AX.length > 0) {
        const XX = Array.from(AX);
        CX > 0 && CX + aX.length + XX.length > fX && nX(), RX[RX.length - 1] += aX, CX += aX.length, aX = "";
        for (const aX of XX) CX >= fX && nX(), RX[RX.length - 1] += aX, CX++
      }
      return RX[RX.length - 1] += aX, RX
    }
  },
  37663: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => SX,
      e: () => pX,
      g: () => BX,
      h: () => VX
    });
    var fX = CX(37668),
      aX = CX(7899),
      nX = CX(7970),
      AX = CX(37673),
      oX = CX(37680),
      iX = CX(37689),
      LX = CX(8306),
      cX = CX(8439),
      dX = CX(37694),
      hX = CX(8649),
      PX = CX(7770),
      GX = CX(8924),
      NX = CX(37698),
      eX = CX(37705),
      bX = CX(8942),
      QX = CX(37711),
      TX = CX(37714),
      uX = CX(395);
    const jX = {
        redTeam: nX.e,
        blueTeam: eX.h,
        greenTeam: TX.g,
        yellowTeam: bX.c,
        cyanTeam: iX.d,
        whiteTeam: PX.faPlus,
        pinkTeam: cX.d,
        grayTeam: dX.e,
        blackTeam: NX.e,
        orangeTeam: QX.e,
        lilacTeam: AX.e,
        purpleTeam: hX.h,
        magentaTeam: oX.c,
        brownTeam: fX.g,
        limeTeam: aX.faBolt,
        lightGrayTeam: LX.e,
        lightBlueTeam: GX.g
      },
      SX = Object.fromEntries(Object.values(jX).map((XX => [zX(XX), XX])));

    function zX(XX) {
      return `team-${XX.iconName}`
    }
    const WX = new Map;
    for (const [MX, UX] of Object.entries(jX)) {
      const XX = zX(UX),
        RX = uX.T[MX];
      RX && WX.set(RX.toLowerCase(), {
        icon: XX,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let ZX = !1;
    const JX = new Set;

    function pX(XX) {
      if (XX !== ZX) {
        ZX = XX;
        for (const XX of JX) XX()
      }
    }

    function BX(XX) {
      var RX;
      return "string" === typeof XX && ZX && null !== (RX = WX.get(XX.toLowerCase())) && void 0 !== RX ? RX : null
    }

    function VX(XX) {
      return JX.add(XX), () => {
        JX.delete(XX)
      }
    }
  },
  37719: (XX, RX, CX) => {
    CX.d(RX, {
      D: () => eX,
      G: () => bX,
      K: () => TX,
      b: () => aX,
      c: () => PX,
      f: () => AX,
      h: () => GX,
      l: () => QX,
      o: () => hX,
      q: () => uX,
      s: () => nX,
      v: () => cX,
      y: () => dX,
      z: () => NX
    });
    var fX = CX(2110);
    const aX = [{
      numLines: 7,
      charsPerLine: 16,
      uiFontSize: 3.3,
      ingameFontSize: 25
    }, {
      numLines: 5,
      charsPerLine: 11,
      uiFontSize: 4.6,
      ingameFontSize: 36
    }, {
      numLines: 3,
      charsPerLine: 7,
      uiFontSize: 7.5,
      ingameFontSize: 58
    }];

    function nX(XX) {
      return (0, fX.w)(XX.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function AX(XX, RX) {
      const {
        numLines: CX,
        charsPerLine: fX
      } = aX[RX];
      return jX(XX, CX, fX, !1)
    }
    const oX = 7 / 8,
      iX = .25,
      LX = 8;

    function cX(XX, RX) {
      return {
        width: Math.min(XX, LX) - 2 * iX,
        height: Math.min(RX, LX) - 2 * iX
      }
    }

    function dX(XX, RX, CX) {
      const fX = cX(XX, RX),
        {
          numLines: nX,
          charsPerLine: AX
        } = aX[CX];
      return {
        numLines: Math.max(1, Math.floor(nX / oX * fX.height)),
        charsPerLine: Math.max(1, Math.floor(AX * fX.width))
      }
    }

    function hX(XX, RX, CX, fX) {
      const {
        numLines: aX,
        charsPerLine: nX
      } = dX(CX, fX, RX);
      return jX(XX, aX, nX, !1)
    }
    const PX = 32e3;

    function GX(XX) {
      return XX.slice(0, PX)
    }
    const NX = 512e3,
      eX = 64,
      bX = NX;

    function QX(XX, RX) {
      const CX = Math.max(0, bX - RX),
        fX = Math.min(NX, CX);
      return XX.slice(0, fX)
    }
    const TX = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      yc: {
        numLines: 1,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      nameTag: {
        numLines: 1,
        charsPerLine: 13,
        uiFontSize: 4.6
      }
    };

    function uX(XX, RX) {
      const {
        numLines: CX,
        charsPerLine: fX
      } = TX[RX];
      return jX(XX, CX, fX, !1)
    }

    function jX(XX, RX, CX, fX, aX) {
      (aX || fX) && (XX = XX.slice(0, null !== aX && void 0 !== aX ? aX : RX * CX));
      const nX = XX.split("\n");
      if (nX.length > RX && nX.splice(RX, nX.length - RX), !fX)
        for (let AX = 0; AX < nX.length; AX++) {
          const XX = nX[AX];
          XX.length > CX && (nX[AX] = XX.substring(0, CX), nX.length < RX && nX.splice(AX + 1, 0, XX.substring(CX)))
        }
      return nX.join("\n")
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);