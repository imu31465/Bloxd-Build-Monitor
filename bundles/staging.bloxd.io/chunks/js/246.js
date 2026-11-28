export const id = 246;
export const ids = [246];
export const modules = {
  37750: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => PJ
    });
    var eJ = cJ(1247);

    function sJ(JJ) {
      const ZJ = /(\d*\.?\d+)px/.exec(JJ);
      return ZJ ? Number(ZJ[1]) : null
    }

    function nJ(JJ) {
      return JJ.split(/[\s,]+/).pop()
    }
    let WJ = !1;
    const PJ = {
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
      drawText: function(JJ, ZJ, eJ, PJ, xJ, FJ) {
        if (xJ <= 0 || FJ <= 0 || this.fontSize <= 0) return {
          height: 0
        };
        const {
          fontStyle: iJ,
          fontVariant: hJ,
          fontWeight: SJ,
          fontSize: RJ,
          font: CJ
        } = this, tJ = [iJ, hJ, SJ, `${RJ}px`, CJ].filter(Boolean).join(" "), gJ = [
          [SJ, `${RJ}px`, nJ(CJ)].filter(Boolean).join(" "), `${RJ}px sans-serif`
        ], pJ = JJ.font, qJ = function(JJ, ZJ, cJ) {
          for (const eJ of ZJ) {
            JJ.font = eJ;
            const ZJ = sJ(JJ.font),
              WJ = nJ(eJ);
            if (null !== ZJ && Math.abs(ZJ - cJ) <= .5 && JJ.font.toLowerCase().includes(WJ.toLowerCase())) return eJ
          }
          return null
        }(JJ, [tJ, ...gJ], RJ);
        qJ !== tJ && function(JJ, ZJ, eJ) {
          WJ || (WJ = !0, Promise.resolve().then((() => cJ(1334))).then((cJ => {
            let {
              ft: sJ
            } = cJ;
            sJ(new Error("A canvas didn't take canvasTxt's font"), {
              font: JJ,
              Ih: ZJ,
              drawnWith: null !== eJ && void 0 !== eJ ? eJ : "the kept font, scaled"
            })
          })).catch((() => {})))
        }(tJ, pJ, qJ);
        const jJ = sJ(JJ.font);
        if (null === qJ && null !== jJ && jJ > 0) {
          const cJ = RJ / jJ;
          JJ.save();
          try {
            return JJ.scale(cJ, cJ), {
              height: this.drawLines(JJ, ZJ, eJ / cJ, PJ / cJ, xJ / cJ, FJ / cJ, jJ).height * cJ
            }
          } finally {
            JJ.restore()
          }
        }
        return this.drawLines(JJ, ZJ, eJ, PJ, xJ, FJ, RJ)
      },
      drawLines: function(JJ, ZJ, cJ, sJ, nJ, WJ, PJ) {
        const xJ = cJ + nJ,
          FJ = sJ + WJ;
        let iJ, hJ = sJ + WJ / 2 + PJ / 2;
        "right" === this.align ? (iJ = xJ, JJ.textAlign = "right") : "left" === this.align ? (iJ = cJ, JJ.textAlign = "left") : (iJ = cJ + nJ / 2, JJ.textAlign = "center");
        for (const eJ of ZJ) {
          JJ.measureText(eJ).width >= nJ && (ZJ = ZJ.replace(eJ, ""))
        }
        ZJ = (0, eJ.O)(ZJ);
        const SJ = [],
          RJ = ZJ.split("\n"),
          CJ = this.justify ? JJ.measureText("\u200a").width : 0;
        RJ.forEach((ZJ => {
          let cJ = JJ.measureText(ZJ).width;
          if (cJ <= nJ) SJ.push(ZJ);
          else {
            let eJ = ZJ;
            const sJ = nJ;
            let WJ, PJ, xJ;
            for (cJ = JJ.measureText(eJ).width; cJ > sJ;) {
              for (WJ = 0, PJ = 0, xJ = ""; PJ < sJ;) WJ++, xJ = eJ.substr(0, WJ), PJ = JJ.measureText(xJ).width;
              WJ--, xJ = xJ.substr(0, WJ);
              const ZJ = WJ;
              if (" " !== eJ.substr(WJ, 1)) {
                for (;
                  " " !== eJ.substr(WJ, 1) && 0 !== WJ;) WJ--;
                0 === WJ && (WJ = ZJ), xJ = eJ.substr(0, WJ)
              }
              xJ = this.justify ? this.justifyLine(JJ, xJ, CJ, "\u200a", nJ) : xJ, eJ = eJ.substr(WJ), cJ = JJ.measureText(eJ).width, SJ.push(xJ)
            }
            cJ > 0 && SJ.push(eJ)
          }
        }));
        const tJ = this.lineHeight ? this.lineHeight : this.getTextHeight(JJ, ZJ),
          gJ = tJ * (SJ.length - 1),
          pJ = gJ / 2;
        let qJ = sJ;
        "top" === this.vAlign ? hJ = sJ + PJ : "bottom" === this.vAlign ? (hJ = FJ - gJ, qJ = FJ) : (qJ = sJ + WJ / 2, hJ -= pJ), SJ.forEach((ZJ => {
          ZJ = ZJ.trim(), JJ.fillText(ZJ, iJ, hJ), hJ += tJ
        })), this.debug && (JJ.lineWidth = 3, JJ.strokeStyle = "#00909e", JJ.strokeRect(cJ, sJ, nJ, WJ), JJ.lineWidth = 2, JJ.strokeStyle = "#f6d743", JJ.beginPath(), JJ.moveTo(iJ, sJ), JJ.lineTo(iJ, FJ), JJ.stroke(), JJ.strokeStyle = "#ff6363", JJ.beginPath(), JJ.moveTo(cJ, qJ), JJ.lineTo(xJ, qJ), JJ.stroke());
        return {
          height: gJ + tJ
        }
      },
      getTextHeight: function(JJ, ZJ) {
        const cJ = JJ.textBaseline;
        JJ.textBaseline = "bottom";
        const {
          actualBoundingBoxAscent: eJ
        } = JJ.measureText(ZJ);
        return JJ.textBaseline = cJ, eJ
      },
      justifyLine: function(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = ZJ.trim(),
          WJ = JJ.measureText(nJ).width,
          PJ = nJ.split(/\s+/).length - 1,
          xJ = Math.floor((sJ - WJ) / cJ);
        if (PJ <= 0 || xJ <= 0) return nJ;
        const FJ = Math.floor(xJ / PJ);
        let iJ = xJ - PJ * FJ,
          hJ = [];
        for (let SJ = 0; SJ < FJ; SJ++) hJ.push(eJ);
        hJ = hJ.join("");
        return nJ.replace(/\s+/g, (JJ => {
          const ZJ = iJ > 0 ? hJ + eJ : hJ;
          return iJ--, JJ + ZJ
        }))
      }
    }
  },
  37756: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => tJ,
      d: () => CJ,
      g: () => SJ,
      i: () => iJ,
      k: () => hJ
    });
    var eJ = cJ(3034),
      sJ = cJ(378);
    const nJ = 1024,
      WJ = 1536,
      PJ = 2 * eJ.l + 1,
      xJ = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      FJ = 1.5;

    function iJ(JJ, ZJ, cJ) {
      if ("string" !== typeof JJ) return ZJ;
      try {
        const cJ = JSON.parse(JJ);
        return cJ && "object" === typeof cJ ? cJ : ZJ
      } catch (eJ) {
        return void 0 !== cJ && console.error(`Couldn't parse ${cJ}`, eJ), ZJ
      }
    }

    function hJ(JJ) {
      return iJ(JJ, null, "a leaderboard's rows")
    }

    function SJ(JJ, ZJ) {
      var cJ, eJ;
      return null !== ZJ && void 0 !== ZJ ? ZJ : {
        status: null !== (cJ = JJ.status) && void 0 !== cJ ? cJ : "loading",
        entries: null !== (eJ = JJ.entries) && void 0 !== eJ ? eJ : []
      }
    }

    function RJ(JJ, ZJ) {
      return "number" === typeof JJ && Number.isFinite(JJ) && JJ > 0 ? JJ : ZJ
    }

    function CJ(JJ, ZJ) {
      const cJ = RJ(JJ.size, 1);
      let eJ = RJ(JJ.width, RJ(2.5 * cJ, 2.5)),
        sJ = RJ(JJ.height, RJ(3.75 * cJ, 3.75));
      Number.isFinite(nJ * sJ / eJ) && Number.isFinite(WJ * eJ / sJ) || (eJ = 2.5, sJ = 3.75);
      const PJ = sJ / eJ,
        xJ = Math.max(1, Math.min(nJ, ZJ / PJ));
      return {
        width: eJ,
        height: sJ,
        layoutWidth: Math.max(nJ, WJ / PJ),
        layoutHeight: Math.max(WJ, nJ * PJ),
        pixelWidth: Math.round(xJ),
        pixelHeight: Math.round(Math.max(1, Math.min(ZJ, xJ * PJ)))
      }
    }

    function tJ(JJ, ZJ, cJ, WJ, iJ, hJ) {
      JJ.setTransform(1, 0, 0, 1, 0, 0), JJ.fillStyle = sJ.L.defaultNameTagBackground, JJ.fillRect(0, 0, ZJ, cJ), JJ.scale(ZJ / WJ.layoutWidth, cJ / WJ.layoutHeight), JJ.translate((WJ.layoutWidth - nJ) / 2, 0),
        function(JJ, ZJ, cJ, nJ) {
          var WJ, iJ, hJ, SJ;
          const {
            top: RJ,
            around: CJ,
            showPlayerText: tJ,
            localPlayerDbId: qJ
          } = cJ, {
            whiteUiText: jJ,
            grayUiText: IJ,
            yellowUiText: wJ
          } = sJ.L;
          JJ.textBaseline = "middle";
          const LJ = function(ZJ, cJ, eJ, sJ, nJ, WJ) {
              let PJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              JJ.font = `bold ${sJ}px 'Jetbrains Mono', monospace`, JJ.fillStyle = nJ, JJ.textAlign = PJ;
              let xJ = ZJ.replace(/[\r\n\t]/g, " ");
              if (JJ.measureText(xJ).width > WJ) {
                for (; xJ.length > 0 && JJ.measureText(`${xJ}\u2026`).width > WJ;) xJ = xJ.slice(0, -1);
                xJ += "\u2026"
              }
              JJ.fillText(xJ, cJ, eJ)
            },
            AJ = ZJ => {
              JJ.fillStyle = jJ, JJ.globalAlpha = .15, JJ.fillRect(24, ZJ, 976, 2), JJ.globalAlpha = 1
            },
            bJ = null === qJ ? null : (0, sJ.Gc)(qJ),
            EJ = JJ => null !== bJ && JJ.playerHash === bJ,
            HJ = gJ(RJ.entries, eJ.p),
            aJ = "ready" === RJ.status && HJ.length > 0,
            vJ = null === CJ ? [] : gJ(CJ.entries, PJ),
            zJ = HJ.some(EJ),
            QJ = null === CJ ? null : function(JJ) {
              const ZJ = JJ;
              if (!ZJ || !Number.isFinite(ZJ.rank) || !Number.isFinite(ZJ.tied) || !Number.isFinite(ZJ.total)) return null;
              return ZJ
            }(CJ.standing),
            VJ = vJ.find(EJ),
            GJ = HJ.find(EJ),
            kJ = null === QJ || void 0 === VJ ? null : {
              value: VJ.value,
              rank: QJ.rank
            },
            dJ = pJ(HJ, void 0 === GJ || GJ.value === (null === kJ || void 0 === kJ ? void 0 : kJ.value) ? kJ : null),
            MJ = pJ(vJ, kJ),
            YJ = (JJ, ZJ) => {
              const cJ = JJ.findIndex(EJ);
              return cJ >= 0 ? ZJ[cJ] : null
            },
            uJ = null !== (WJ = null !== (iJ = null === QJ || void 0 === QJ ? void 0 : QJ.rank) && void 0 !== iJ ? iJ : YJ(vJ, MJ)) && void 0 !== WJ ? WJ : YJ(HJ, dJ);
          JJ.font = "bold 34px 'Jetbrains Mono', monospace";
          const OJ = [...aJ ? dJ : [], ...zJ ? [] : MJ],
            KJ = Math.min(280, Math.max(0, ...OJ.map((ZJ => JJ.measureText(xJ.format(ZJ)).width)))),
            lJ = KJ <= 80,
            NJ = lJ ? 80 : 32 + KJ,
            yJ = lJ ? 148 : NJ + 28,
            DJ = 660 - yJ;
          LJ(`TOP ${eJ.p}  /  ALL TIME`, 24, 52, 28, IJ, 976), LJ(tJ ? String(null !== (hJ = ZJ.title) && void 0 !== hJ ? hJ : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, jJ, 976), LJ("RANK", 32, 174, 28, IJ, yJ - 40), LJ("PLAYER", yJ, 174, 28, IJ, DJ), LJ(tJ ? String(null !== (SJ = ZJ.scoreLabel) && void 0 !== SJ ? SJ : "Score").slice(0, 24) : "Score", 992, 174, 28, IJ, 304, "right"), AJ(202);
          const BJ = (nJ - 232) / (eJ.p + FJ + PJ),
            rJ = 208 + eJ.p * BJ,
            mJ = rJ + FJ * BJ,
            fJ = (ZJ, cJ, eJ, sJ) => {
              const nJ = EJ(ZJ);
              JJ.fillStyle = nJ ? wJ : jJ, JJ.globalAlpha = nJ ? .15 : sJ ? .035 : 0, JJ.fillRect(24, eJ - BJ / 2 + 1, 976, BJ - 2), JJ.globalAlpha = 1;
              const WJ = nJ ? wJ : jJ;
              LJ(xJ.format(cJ), NJ, eJ, 34, WJ, lJ ? 80 : KJ, lJ ? "center" : "right"), LJ(tJ ? String(ZJ.name).slice(0, 64) : "Player", yJ, eJ, 34, WJ, DJ);
              const PJ = xJ.format(ZJ.value);
              LJ(JJ.measureText(PJ).width > 304 ? ZJ.value.toExponential(6) : PJ, 992, eJ, 34, WJ, 304, "right")
            };
          if (aJ)
            for (const [eJ, sJ] of HJ.entries()) fJ(sJ, dJ[eJ], 208 + (eJ + .5) * BJ, eJ % 2 === 0);
          else {
            const JJ = "error" === RJ.status,
              ZJ = JJ ? "Couldn't load leaderboard" : "ready" === RJ.status ? "No scores yet" : "Loading leaderboard\u2026",
              cJ = JJ ? "Trying again shortly" : "ready" === RJ.status ? "Be the first on the board!" : "Fetching the top players",
              eJ = (208 + rJ) / 2;
            LJ(ZJ, 512, eJ - 28, 40, JJ ? sJ.L.redUiText : jJ, 960, "center"), LJ(cJ, 512, eJ + 27, 30, IJ, 960, "center")
          }
          const XJ = rJ + FJ * BJ / 2;
          if (null === uJ) AJ(XJ);
          else {
            const ZJ = null === QJ ? 0 : QJ.tied - 1,
              cJ = `YOUR RANK #${xJ.format(uJ)}${null===QJ?"":` of ${xJ.format(QJ.total)}`}`;
            JJ.font = "bold 36px 'Jetbrains Mono', monospace";
            const eJ = Math.max(20, Math.min(36, Math.floor(34560 / JJ.measureText(cJ).width)));
            LJ(cJ, 512, XJ - (ZJ > 0 ? 15 : 0), eJ, wJ, 960, "center"), ZJ > 0 && LJ(`Tied with ${xJ.format(ZJ)} other${1===ZJ?"":"s"}`, 512, XJ + 24, 24, IJ, 960, "center")
          }
          if (null === CJ) return;
          const UJ = mJ + PJ * BJ / 2;
          if (zJ) LJ(`You're in the top ${eJ.p}!`, 512, UJ, 40, wJ, 960, "center");
          else if (0 === vJ.length) LJ("You're not on this board yet", 512, UJ, 34, IJ, 960, "center");
          else
            for (const [eJ, sJ] of vJ.entries()) fJ(sJ, MJ[eJ], mJ + (eJ + .5) * BJ, eJ % 2 === 0)
        }(JJ, iJ, hJ, WJ.layoutHeight)
    }

    function gJ(JJ, ZJ) {
      return Array.isArray(JJ) ? JJ.slice(0, ZJ).filter((JJ => JJ && Number.isFinite(JJ.rank) && Number.isFinite(JJ.value))) : []
    }

    function pJ(JJ, ZJ) {
      const cJ = [];
      let eJ = !1;
      return JJ.forEach(((sJ, nJ) => {
        if (null !== ZJ && sJ.value === ZJ.value) return void cJ.push(ZJ.rank);
        const WJ = nJ > 0 && sJ.value === JJ[nJ - 1].value;
        WJ || (eJ = 0 === nJ && 1 !== sJ.rank), cJ.push(WJ && !eJ ? cJ[nJ - 1] : sJ.rank)
      })), cJ
    }
  },
  37672: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ,
      e: () => nJ
    });
    const eJ = 32;

    function sJ(JJ) {
      return Array.from(JJ).length
    }

    function nJ(JJ) {
      const ZJ = [""];
      let cJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        sJ = "";
      const nJ = () => {
        ZJ.push(""), cJ = 0, sJ = ""
      };
      for (const WJ of JJ.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(WJ)) nJ();
        else if (/^\s+$/.test(WJ)) sJ += WJ;
      else if (WJ.length > 0) {
        const JJ = Array.from(WJ);
        cJ > 0 && cJ + sJ.length + JJ.length > eJ && nJ(), ZJ[ZJ.length - 1] += sJ, cJ += sJ.length, sJ = "";
        for (const sJ of JJ) cJ >= eJ && nJ(), ZJ[ZJ.length - 1] += sJ, cJ++
      }
      return ZJ[ZJ.length - 1] += sJ, ZJ
    }
  },
  37688: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => LJ,
      d: () => aJ,
      g: () => vJ,
      j: () => zJ
    });
    var eJ = cJ(37694),
      sJ = cJ(8030),
      nJ = cJ(8106),
      WJ = cJ(37698),
      PJ = cJ(37700),
      xJ = cJ(37705),
      FJ = cJ(8440),
      iJ = cJ(8570),
      hJ = cJ(37714),
      SJ = cJ(8789),
      RJ = cJ(7870),
      CJ = cJ(9051),
      tJ = cJ(37722),
      gJ = cJ(37725),
      pJ = cJ(9084),
      qJ = cJ(37732),
      jJ = cJ(37741),
      IJ = cJ(378);
    const wJ = {
        redTeam: nJ.h,
        blueTeam: gJ.g,
        greenTeam: jJ.g,
        yellowTeam: pJ.f,
        cyanTeam: xJ.e,
        whiteTeam: RJ.faPlus,
        pinkTeam: iJ.g,
        grayTeam: hJ.d,
        blackTeam: tJ.e,
        orangeTeam: qJ.f,
        lilacTeam: WJ.e,
        purpleTeam: SJ.f,
        magentaTeam: PJ.g,
        brownTeam: eJ.f,
        limeTeam: sJ.faBolt,
        lightGrayTeam: FJ.e,
        lightBlueTeam: CJ.f
      },
      LJ = Object.fromEntries(Object.values(wJ).map((JJ => [AJ(JJ), JJ])));

    function AJ(JJ) {
      return `team-${JJ.iconName}`
    }
    const bJ = new Map;
    for (const [QJ, VJ] of Object.entries(wJ)) {
      const JJ = AJ(VJ),
        ZJ = IJ.L[QJ];
      ZJ && bJ.set(ZJ.toLowerCase(), {
        icon: JJ,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let EJ = !1;
    const HJ = new Set;

    function aJ(JJ) {
      if (JJ !== EJ) {
        EJ = JJ;
        for (const JJ of HJ) JJ()
      }
    }

    function vJ(JJ) {
      var ZJ;
      return "string" === typeof JJ && EJ && null !== (ZJ = bJ.get(JJ.toLowerCase())) && void 0 !== ZJ ? ZJ : null
    }

    function zJ(JJ) {
      return HJ.add(JJ), () => {
        HJ.delete(JJ)
      }
    }
  },
  37753: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      C: () => gJ,
      D: () => pJ,
      H: () => jJ,
      b: () => sJ,
      c: () => RJ,
      e: () => WJ,
      i: () => CJ,
      j: () => qJ,
      m: () => SJ,
      o: () => IJ,
      r: () => nJ,
      v: () => iJ,
      w: () => hJ,
      z: () => tJ
    });
    var eJ = cJ(2040);
    const sJ = [{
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

    function nJ(JJ) {
      return (0, eJ.s)(JJ.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function WJ(JJ, ZJ) {
      const {
        numLines: cJ,
        charsPerLine: eJ
      } = sJ[ZJ];
      return wJ(JJ, cJ, eJ, !1)
    }
    const PJ = 7 / 8,
      xJ = .25,
      FJ = 8;

    function iJ(JJ, ZJ) {
      return {
        width: Math.min(JJ, FJ) - 2 * xJ,
        height: Math.min(ZJ, FJ) - 2 * xJ
      }
    }

    function hJ(JJ, ZJ, cJ) {
      const eJ = iJ(JJ, ZJ),
        {
          numLines: nJ,
          charsPerLine: WJ
        } = sJ[cJ];
      return {
        numLines: Math.max(1, Math.floor(nJ / PJ * eJ.height)),
        charsPerLine: Math.max(1, Math.floor(WJ * eJ.width))
      }
    }

    function SJ(JJ, ZJ, cJ, eJ) {
      const {
        numLines: sJ,
        charsPerLine: nJ
      } = hJ(cJ, eJ, ZJ);
      return wJ(JJ, sJ, nJ, !1)
    }
    const RJ = 32e3;

    function CJ(JJ) {
      return JJ.slice(0, RJ)
    }
    const tJ = 512e3,
      gJ = 64,
      pJ = tJ;

    function qJ(JJ, ZJ) {
      const cJ = Math.max(0, pJ - ZJ),
        eJ = Math.min(tJ, cJ);
      return JJ.slice(0, eJ)
    }
    const jJ = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      Mi: {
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

    function IJ(JJ, ZJ) {
      const {
        numLines: cJ,
        charsPerLine: eJ
      } = jJ[ZJ];
      return wJ(JJ, cJ, eJ, !1)
    }

    function wJ(JJ, ZJ, cJ, eJ, sJ) {
      (sJ || eJ) && (JJ = JJ.slice(0, null !== sJ && void 0 !== sJ ? sJ : ZJ * cJ));
      const nJ = JJ.split("\n");
      if (nJ.length > ZJ && nJ.splice(ZJ, nJ.length - ZJ), !eJ)
        for (let WJ = 0; WJ < nJ.length; WJ++) {
          const JJ = nJ[WJ];
          JJ.length > cJ && (nJ[WJ] = JJ.substring(0, cJ), nJ.length < ZJ && nJ.splice(WJ + 1, 0, JJ.substring(cJ)))
        }
      return nJ.join("\n")
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);