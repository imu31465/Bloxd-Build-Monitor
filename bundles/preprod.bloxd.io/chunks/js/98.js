export const id = 98;
export const ids = [98];
export const modules = {
  38391: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tF
    });
    var HF = pF(1348);

    function oF(FF) {
      const jF = /(\d*\.?\d+)px/.exec(FF);
      return jF ? Number(jF[1]) : null
    }

    function vF(FF) {
      return FF.split(/[\s,]+/).pop()
    }
    let WF = !1;
    const tF = {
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
      drawText: function(FF, jF, HF, tF, KF, zF) {
        if (KF <= 0 || zF <= 0 || this.fontSize <= 0) return {
          height: 0
        };
        const {
          fontStyle: CF,
          fontVariant: qF,
          fontWeight: gF,
          fontSize: iF,
          font: lF
        } = this, sF = [CF, qF, gF, `${iF}px`, lF].filter(Boolean).join(" "), ZF = [
          [gF, `${iF}px`, vF(lF)].filter(Boolean).join(" "), `${iF}px sans-serif`
        ], yF = FF.font, JF = function(FF, jF, pF) {
          for (const HF of jF) {
            FF.font = HF;
            const jF = oF(FF.font),
              WF = vF(HF);
            if (null !== jF && Math.abs(jF - pF) <= .5 && FF.font.toLowerCase().includes(WF.toLowerCase())) return HF
          }
          return null
        }(FF, [sF, ...ZF], iF);
        JF !== sF && function(FF, jF, HF) {
          WF || (WF = !0, Promise.resolve().then((() => pF(1451))).then((pF => {
            let {
              es: oF
            } = pF;
            oF(new Error("A canvas didn't take canvasTxt's font"), {
              font: FF,
              Wq: jF,
              drawnWith: null !== HF && void 0 !== HF ? HF : "the kept font, scaled"
            })
          })).catch((() => {})))
        }(sF, yF, JF);
        const RF = oF(FF.font);
        if (null === JF && null !== RF && RF > 0) {
          const pF = iF / RF;
          FF.save();
          try {
            return FF.scale(pF, pF), {
              height: this.drawLines(FF, jF, HF / pF, tF / pF, KF / pF, zF / pF, RF).height * pF
            }
          } finally {
            FF.restore()
          }
        }
        return this.drawLines(FF, jF, HF, tF, KF, zF, iF)
      },
      drawLines: function(FF, jF, pF, oF, vF, WF, tF) {
        const KF = pF + vF,
          zF = oF + WF;
        let CF, qF = oF + WF / 2 + tF / 2;
        "right" === this.align ? (CF = KF, FF.textAlign = "right") : "left" === this.align ? (CF = pF, FF.textAlign = "left") : (CF = pF + vF / 2, FF.textAlign = "center");
        for (const HF of jF) {
          FF.measureText(HF).width >= vF && (jF = jF.replace(HF, ""))
        }
        jF = (0, HF.V)(jF);
        const gF = [],
          iF = jF.split("\n"),
          lF = this.justify ? FF.measureText("\u200a").width : 0;
        iF.forEach((jF => {
          let pF = FF.measureText(jF).width;
          if (pF <= vF) gF.push(jF);
          else {
            let HF = jF;
            const oF = vF;
            let WF, tF, KF;
            for (pF = FF.measureText(HF).width; pF > oF;) {
              for (WF = 0, tF = 0, KF = ""; tF < oF;) WF++, KF = HF.substr(0, WF), tF = FF.measureText(KF).width;
              WF--, KF = KF.substr(0, WF);
              const jF = WF;
              if (" " !== HF.substr(WF, 1)) {
                for (;
                  " " !== HF.substr(WF, 1) && 0 !== WF;) WF--;
                0 === WF && (WF = jF), KF = HF.substr(0, WF)
              }
              KF = this.justify ? this.justifyLine(FF, KF, lF, "\u200a", vF) : KF, HF = HF.substr(WF), pF = FF.measureText(HF).width, gF.push(KF)
            }
            pF > 0 && gF.push(HF)
          }
        }));
        const sF = this.lineHeight ? this.lineHeight : this.getTextHeight(FF, jF),
          ZF = sF * (gF.length - 1),
          yF = ZF / 2;
        let JF = oF;
        "top" === this.vAlign ? qF = oF + tF : "bottom" === this.vAlign ? (qF = zF - ZF, JF = zF) : (JF = oF + WF / 2, qF -= yF), gF.forEach((jF => {
          jF = jF.trim(), FF.fillText(jF, CF, qF), qF += sF
        })), this.debug && (FF.lineWidth = 3, FF.strokeStyle = "#00909e", FF.strokeRect(pF, oF, vF, WF), FF.lineWidth = 2, FF.strokeStyle = "#f6d743", FF.beginPath(), FF.moveTo(CF, oF), FF.lineTo(CF, zF), FF.stroke(), FF.strokeStyle = "#ff6363", FF.beginPath(), FF.moveTo(pF, JF), FF.lineTo(KF, JF), FF.stroke());
        return {
          height: ZF + sF
        }
      },
      getTextHeight: function(FF, jF) {
        const pF = FF.textBaseline;
        FF.textBaseline = "bottom";
        const {
          actualBoundingBoxAscent: HF
        } = FF.measureText(jF);
        return FF.textBaseline = pF, HF
      },
      justifyLine: function(FF, jF, pF, HF, oF) {
        const vF = jF.trim(),
          WF = FF.measureText(vF).width,
          tF = vF.split(/\s+/).length - 1,
          KF = Math.floor((oF - WF) / pF);
        if (tF <= 0 || KF <= 0) return vF;
        const zF = Math.floor(KF / tF);
        let CF = KF - tF * zF,
          qF = [];
        for (let gF = 0; gF < zF; gF++) qF.push(HF);
        qF = qF.join("");
        return vF.replace(/\s+/g, (FF => {
          const jF = CF > 0 ? qF + HF : qF;
          return CF--, FF + jF
        }))
      }
    }
  },
  5972: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => sF,
      d: () => lF,
      h: () => gF,
      k: () => CF,
      n: () => qF
    });
    var HF = pF(3120),
      oF = pF(362);
    const vF = 1024,
      WF = 1536,
      tF = 2 * HF.k + 1,
      KF = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      zF = 1.5;

    function CF(FF, jF, pF) {
      if ("string" !== typeof FF) return jF;
      try {
        const pF = JSON.parse(FF);
        return pF && "object" === typeof pF ? pF : jF
      } catch (HF) {
        return void 0 !== pF && console.error(`Couldn't parse ${pF}`, HF), jF
      }
    }

    function qF(FF) {
      return CF(FF, null, "a leaderboard's rows")
    }

    function gF(FF, jF) {
      var pF, HF;
      return null !== jF && void 0 !== jF ? jF : {
        status: null !== (pF = FF.status) && void 0 !== pF ? pF : "loading",
        entries: null !== (HF = FF.entries) && void 0 !== HF ? HF : []
      }
    }

    function iF(FF, jF) {
      return "number" === typeof FF && Number.isFinite(FF) && FF > 0 ? FF : jF
    }

    function lF(FF, jF) {
      const pF = iF(FF.size, 1);
      let HF = iF(FF.width, iF(2.5 * pF, 2.5)),
        oF = iF(FF.height, iF(3.75 * pF, 3.75));
      Number.isFinite(vF * oF / HF) && Number.isFinite(WF * HF / oF) || (HF = 2.5, oF = 3.75);
      const tF = oF / HF,
        KF = Math.max(1, Math.min(vF, jF / tF));
      return {
        width: HF,
        height: oF,
        layoutWidth: Math.max(vF, WF / tF),
        layoutHeight: Math.max(WF, vF * tF),
        pixelWidth: Math.round(KF),
        pixelHeight: Math.round(Math.max(1, Math.min(jF, KF * tF)))
      }
    }

    function sF(FF, jF, pF, WF, CF, qF) {
      FF.setTransform(1, 0, 0, 1, 0, 0), FF.fillStyle = oF.H.defaultNameTagBackground, FF.fillRect(0, 0, jF, pF), FF.scale(jF / WF.layoutWidth, pF / WF.layoutHeight), FF.translate((WF.layoutWidth - vF) / 2, 0),
        function(FF, jF, pF, vF) {
          var WF, CF, qF, gF;
          const {
            top: iF,
            around: lF,
            showPlayerText: sF,
            localPlayerDbId: JF
          } = pF, {
            whiteUiText: RF,
            grayUiText: DF,
            yellowUiText: hF
          } = oF.H;
          FF.textBaseline = "middle";
          const bF = function(jF, pF, HF, oF, vF, WF) {
              let tF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              FF.font = `bold ${oF}px 'Jetbrains Mono', monospace`, FF.fillStyle = vF, FF.textAlign = tF;
              let KF = jF.replace(/[\r\n\t]/g, " ");
              if (FF.measureText(KF).width > WF) {
                for (; KF.length > 0 && FF.measureText(`${KF}\u2026`).width > WF;) KF = KF.slice(0, -1);
                KF += "\u2026"
              }
              FF.fillText(KF, pF, HF)
            },
            OF = jF => {
              FF.fillStyle = RF, FF.globalAlpha = .15, FF.fillRect(24, jF, 976, 2), FF.globalAlpha = 1
            },
            YF = null === JF ? null : (0, oF.yc)(JF),
            XF = FF => null !== YF && FF.playerHash === YF,
            QF = ZF(iF.entries, HF.o),
            mF = "ready" === iF.status && QF.length > 0,
            IF = null === lF ? [] : ZF(lF.entries, tF),
            MF = QF.some(XF),
            TF = null === lF ? null : function(FF) {
              const jF = FF;
              if (!jF || !Number.isFinite(jF.rank) || !Number.isFinite(jF.tied) || !Number.isFinite(jF.total)) return null;
              return jF
            }(lF.standing),
            LF = IF.find(XF),
            xF = QF.find(XF),
            fF = null === TF || void 0 === LF ? null : {
              value: LF.value,
              rank: TF.rank
            },
            aF = yF(QF, void 0 === xF || xF.value === (null === fF || void 0 === fF ? void 0 : fF.value) ? fF : null),
            VF = yF(IF, fF),
            EF = (FF, jF) => {
              const pF = FF.findIndex(XF);
              return pF >= 0 ? jF[pF] : null
            },
            dF = null !== (WF = null !== (CF = null === TF || void 0 === TF ? void 0 : TF.rank) && void 0 !== CF ? CF : EF(IF, VF)) && void 0 !== WF ? WF : EF(QF, aF);
          FF.font = "bold 34px 'Jetbrains Mono', monospace";
          const nF = [...mF ? aF : [], ...MF ? [] : VF],
            BF = Math.min(280, Math.max(0, ...nF.map((jF => FF.measureText(KF.format(jF)).width)))),
            AF = BF <= 80,
            UF = AF ? 80 : 32 + BF,
            eF = AF ? 148 : UF + 28,
            GF = 660 - eF;
          bF(`TOP ${HF.o}  /  ALL TIME`, 24, 52, 28, DF, 976), bF(sF ? String(null !== (qF = jF.title) && void 0 !== qF ? qF : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, RF, 976), bF("RANK", 32, 174, 28, DF, eF - 40), bF("PLAYER", eF, 174, 28, DF, GF), bF(sF ? String(null !== (gF = jF.scoreLabel) && void 0 !== gF ? gF : "Score").slice(0, 24) : "Score", 992, 174, 28, DF, 304, "right"), OF(202);
          const SF = (vF - 232) / (HF.o + zF + tF),
            wF = 208 + HF.o * SF,
            cF = wF + zF * SF,
            uF = (jF, pF, HF, oF) => {
              const vF = XF(jF);
              FF.fillStyle = vF ? hF : RF, FF.globalAlpha = vF ? .15 : oF ? .035 : 0, FF.fillRect(24, HF - SF / 2 + 1, 976, SF - 2), FF.globalAlpha = 1;
              const WF = vF ? hF : RF;
              bF(KF.format(pF), UF, HF, 34, WF, AF ? 80 : BF, AF ? "center" : "right"), bF(sF ? String(jF.name).slice(0, 64) : "Player", eF, HF, 34, WF, GF);
              const tF = KF.format(jF.value);
              bF(FF.measureText(tF).width > 304 ? jF.value.toExponential(6) : tF, 992, HF, 34, WF, 304, "right")
            };
          if (mF)
            for (const [HF, oF] of QF.entries()) uF(oF, aF[HF], 208 + (HF + .5) * SF, HF % 2 === 0);
          else {
            const FF = "error" === iF.status,
              jF = FF ? "Couldn't load leaderboard" : "ready" === iF.status ? "No scores yet" : "Loading leaderboard\u2026",
              pF = FF ? "Trying again shortly" : "ready" === iF.status ? "Be the first on the board!" : "Fetching the top players",
              HF = (208 + wF) / 2;
            bF(jF, 512, HF - 28, 40, FF ? oF.H.redUiText : RF, 960, "center"), bF(pF, 512, HF + 27, 30, DF, 960, "center")
          }
          const rF = wF + zF * SF / 2;
          if (null === dF) OF(rF);
          else {
            const jF = null === TF ? 0 : TF.tied - 1,
              pF = `YOUR RANK #${KF.format(dF)}${null===TF?"":` of ${KF.format(TF.total)}`}`;
            FF.font = "bold 36px 'Jetbrains Mono', monospace";
            const HF = Math.max(20, Math.min(36, Math.floor(34560 / FF.measureText(pF).width)));
            bF(pF, 512, rF - (jF > 0 ? 15 : 0), HF, hF, 960, "center"), jF > 0 && bF(`Tied with ${KF.format(jF)} other${1===jF?"":"s"}`, 512, rF + 24, 24, DF, 960, "center")
          }
          if (null === lF) return;
          const kF = cF + tF * SF / 2;
          if (MF) bF(`You're in the top ${HF.o}!`, 512, kF, 40, hF, 960, "center");
          else if (0 === IF.length) bF("You're not on this board yet", 512, kF, 34, DF, 960, "center");
          else
            for (const [HF, oF] of IF.entries()) uF(oF, VF[HF], cF + (HF + .5) * SF, HF % 2 === 0)
        }(FF, CF, qF, WF.layoutHeight)
    }

    function ZF(FF, jF) {
      return Array.isArray(FF) ? FF.slice(0, jF).filter((FF => FF && Number.isFinite(FF.rank) && Number.isFinite(FF.value))) : []
    }

    function yF(FF, jF) {
      const pF = [];
      let HF = !1;
      return FF.forEach(((oF, vF) => {
        if (null !== jF && oF.value === jF.value) return void pF.push(jF.rank);
        const WF = vF > 0 && oF.value === FF[vF - 1].value;
        WF || (HF = 0 === vF && 1 !== oF.rank), pF.push(WF && !HF ? pF[vF - 1] : oF.rank)
      })), pF
    }
  },
  38318: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF,
      f: () => vF
    });
    const HF = 32;

    function oF(FF) {
      return Array.from(FF).length
    }

    function vF(FF) {
      const jF = [""];
      let pF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        oF = "";
      const vF = () => {
        jF.push(""), pF = 0, oF = ""
      };
      for (const WF of FF.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(WF)) vF();
        else if (/^\s+$/.test(WF)) oF += WF;
      else if (WF.length > 0) {
        const FF = Array.from(WF);
        pF > 0 && pF + oF.length + FF.length > HF && vF(), jF[jF.length - 1] += oF, pF += oF.length, oF = "";
        for (const oF of FF) pF >= HF && vF(), jF[jF.length - 1] += oF, pF++
      }
      return jF[jF.length - 1] += oF, jF
    }
  },
  38329: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => bF,
      f: () => mF,
      i: () => IF,
      j: () => MF
    });
    var HF = pF(38336),
      oF = pF(8284),
      vF = pF(8373),
      WF = pF(38345),
      tF = pF(38354),
      KF = pF(38361),
      zF = pF(8653),
      CF = pF(8791),
      qF = pF(38368),
      gF = pF(9009),
      iF = pF(8123),
      lF = pF(9284),
      sF = pF(38371),
      ZF = pF(38380),
      yF = pF(9315),
      JF = pF(38382),
      RF = pF(38384),
      DF = pF(362);
    const hF = {
        redTeam: vF.e,
        blueTeam: ZF.e,
        greenTeam: RF.f,
        yellowTeam: yF.c,
        cyanTeam: KF.h,
        whiteTeam: iF.faPlus,
        pinkTeam: CF.f,
        grayTeam: qF.c,
        blackTeam: sF.e,
        orangeTeam: JF.e,
        lilacTeam: WF.c,
        purpleTeam: gF.f,
        magentaTeam: tF.f,
        brownTeam: HF.f,
        limeTeam: oF.faBolt,
        lightGrayTeam: zF.h,
        lightBlueTeam: lF.f
      },
      bF = Object.fromEntries(Object.values(hF).map((FF => [OF(FF), FF])));

    function OF(FF) {
      return `team-${FF.iconName}`
    }
    const YF = new Map;
    for (const [TF, LF] of Object.entries(hF)) {
      const FF = OF(LF),
        jF = DF.H[TF];
      jF && YF.set(jF.toLowerCase(), {
        icon: FF,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let XF = !1;
    const QF = new Set;

    function mF(FF) {
      if (FF !== XF) {
        XF = FF;
        for (const FF of QF) FF()
      }
    }

    function IF(FF) {
      var jF;
      return "string" === typeof FF && XF && null !== (jF = YF.get(FF.toLowerCase())) && void 0 !== jF ? jF : null
    }

    function MF(FF) {
      return QF.add(FF), () => {
        QF.delete(FF)
      }
    }
  },
  38323: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF,
      d: () => WF
    });
    var HF = pF(9405);

    function oF(FF) {
      const [jF, pF, , , HF] = FF.icon;
      return {
        width: jF,
        height: pF,
        path: "string" === typeof HF ? HF : HF.join(" ")
      }
    }
    const vF = new Map([
      ["trophy", oF(HF.e)]
    ]);

    function WF(FF) {
      var jF;
      return null !== (jF = vF.get(FF)) && void 0 !== jF ? jF : null
    }
  },
  38399: (FF, jF, pF) => {
    pF.d(jF, {
      A: () => vF,
      B: () => CF,
      F: () => qF,
      H: () => sF,
      K: () => ZF,
      L: () => yF,
      N: () => RF,
      c: () => oF,
      f: () => iF,
      j: () => WF,
      l: () => lF,
      o: () => JF,
      s: () => gF,
      w: () => DF
    });
    var HF = pF(2197);
    const oF = [{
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

    function vF(FF) {
      return (0, HF.x)(FF.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function WF(FF, jF) {
      const {
        numLines: pF,
        charsPerLine: HF
      } = oF[jF];
      return hF(FF, pF, HF, !1)
    }
    const tF = 7 / 8,
      KF = .25,
      zF = 8;

    function CF(FF, jF) {
      return {
        width: Math.min(FF, zF) - 2 * KF,
        height: Math.min(jF, zF) - 2 * KF
      }
    }

    function qF(FF, jF, pF) {
      const HF = CF(FF, jF),
        {
          numLines: vF,
          charsPerLine: WF
        } = oF[pF];
      return {
        numLines: Math.max(1, Math.floor(vF / tF * HF.height)),
        charsPerLine: Math.max(1, Math.floor(WF * HF.width))
      }
    }

    function gF(FF, jF, pF, HF) {
      const {
        numLines: oF,
        charsPerLine: vF
      } = qF(pF, HF, jF);
      return hF(FF, oF, vF, !1)
    }
    const iF = 32e3;

    function lF(FF) {
      return FF.slice(0, iF)
    }
    const sF = 512e3,
      ZF = 64,
      yF = sF;

    function JF(FF, jF) {
      const pF = Math.max(0, yF - jF),
        HF = Math.min(sF, pF);
      return FF.slice(0, HF)
    }
    const RF = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      LW: {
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

    function DF(FF, jF) {
      const {
        numLines: pF,
        charsPerLine: HF
      } = RF[jF];
      return hF(FF, pF, HF, !1)
    }

    function hF(FF, jF, pF, HF, oF) {
      (oF || HF) && (FF = FF.slice(0, null !== oF && void 0 !== oF ? oF : jF * pF));
      const vF = FF.split("\n");
      if (vF.length > jF && vF.splice(jF, vF.length - jF), !HF)
        for (let WF = 0; WF < vF.length; WF++) {
          const FF = vF[WF];
          FF.length > pF && (vF[WF] = FF.substring(0, pF), vF.length < jF && vF.splice(WF + 1, 0, FF.substring(pF)))
        }
      return vF.join("\n")
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);