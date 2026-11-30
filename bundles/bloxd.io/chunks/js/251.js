export const id = 251;
export const ids = [251];
export const modules = {
  38121: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC
    });
    var oC = lC(1355);

    function aC(CC) {
      const DC = /(\d*\.?\d+)px/.exec(CC);
      return DC ? Number(DC[1]) : null
    }

    function PC(CC) {
      return CC.split(/[\s,]+/).pop()
    }
    let AC = !1;
    const KC = {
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
      drawText: function(CC, DC, oC, KC, LC, vC) {
        if (LC <= 0 || vC <= 0 || this.fontSize <= 0) return {
          height: 0
        };
        const {
          fontStyle: bC,
          fontVariant: cC,
          fontWeight: hC,
          fontSize: kC,
          font: QC
        } = this, rC = [bC, cC, hC, `${kC}px`, QC].filter(Boolean).join(" "), yC = [
          [hC, `${kC}px`, PC(QC)].filter(Boolean).join(" "), `${kC}px sans-serif`
        ], iC = CC.font, XC = function(CC, DC, lC) {
          for (const oC of DC) {
            CC.font = oC;
            const DC = aC(CC.font),
              AC = PC(oC);
            if (null !== DC && Math.abs(DC - lC) <= .5 && CC.font.toLowerCase().includes(AC.toLowerCase())) return oC
          }
          return null
        }(CC, [rC, ...yC], kC);
        XC !== rC && function(CC, DC, oC) {
          AC || (AC = !0, Promise.resolve().then((() => lC(1458))).then((lC => {
            let {
              sr: aC
            } = lC;
            aC(new Error("A canvas didn't take canvasTxt's font"), {
              font: CC,
              pb: DC,
              drawnWith: null !== oC && void 0 !== oC ? oC : "the kept font, scaled"
            })
          })).catch((() => {})))
        }(rC, iC, XC);
        const RC = aC(CC.font);
        if (null === XC && null !== RC && RC > 0) {
          const lC = kC / RC;
          CC.save();
          try {
            return CC.scale(lC, lC), {
              height: this.drawLines(CC, DC, oC / lC, KC / lC, LC / lC, vC / lC, RC).height * lC
            }
          } finally {
            CC.restore()
          }
        }
        return this.drawLines(CC, DC, oC, KC, LC, vC, kC)
      },
      drawLines: function(CC, DC, lC, aC, PC, AC, KC) {
        const LC = lC + PC,
          vC = aC + AC;
        let bC, cC = aC + AC / 2 + KC / 2;
        "right" === this.align ? (bC = LC, CC.textAlign = "right") : "left" === this.align ? (bC = lC, CC.textAlign = "left") : (bC = lC + PC / 2, CC.textAlign = "center");
        for (const oC of DC) {
          CC.measureText(oC).width >= PC && (DC = DC.replace(oC, ""))
        }
        DC = (0, oC.K)(DC);
        const hC = [],
          kC = DC.split("\n"),
          QC = this.justify ? CC.measureText("\u200a").width : 0;
        kC.forEach((DC => {
          let lC = CC.measureText(DC).width;
          if (lC <= PC) hC.push(DC);
          else {
            let oC = DC;
            const aC = PC;
            let AC, KC, LC;
            for (lC = CC.measureText(oC).width; lC > aC;) {
              for (AC = 0, KC = 0, LC = ""; KC < aC;) AC++, LC = oC.substr(0, AC), KC = CC.measureText(LC).width;
              AC--, LC = LC.substr(0, AC);
              const DC = AC;
              if (" " !== oC.substr(AC, 1)) {
                for (;
                  " " !== oC.substr(AC, 1) && 0 !== AC;) AC--;
                0 === AC && (AC = DC), LC = oC.substr(0, AC)
              }
              LC = this.justify ? this.justifyLine(CC, LC, QC, "\u200a", PC) : LC, oC = oC.substr(AC), lC = CC.measureText(oC).width, hC.push(LC)
            }
            lC > 0 && hC.push(oC)
          }
        }));
        const rC = this.lineHeight ? this.lineHeight : this.getTextHeight(CC, DC),
          yC = rC * (hC.length - 1),
          iC = yC / 2;
        let XC = aC;
        "top" === this.vAlign ? cC = aC + KC : "bottom" === this.vAlign ? (cC = vC - yC, XC = vC) : (XC = aC + AC / 2, cC -= iC), hC.forEach((DC => {
          DC = DC.trim(), CC.fillText(DC, bC, cC), cC += rC
        })), this.debug && (CC.lineWidth = 3, CC.strokeStyle = "#00909e", CC.strokeRect(lC, aC, PC, AC), CC.lineWidth = 2, CC.strokeStyle = "#f6d743", CC.beginPath(), CC.moveTo(bC, aC), CC.lineTo(bC, vC), CC.stroke(), CC.strokeStyle = "#ff6363", CC.beginPath(), CC.moveTo(lC, XC), CC.lineTo(LC, XC), CC.stroke());
        return {
          height: yC + rC
        }
      },
      getTextHeight: function(CC, DC) {
        const lC = CC.textBaseline;
        CC.textBaseline = "bottom";
        const {
          actualBoundingBoxAscent: oC
        } = CC.measureText(DC);
        return CC.textBaseline = lC, oC
      },
      justifyLine: function(CC, DC, lC, oC, aC) {
        const PC = DC.trim(),
          AC = CC.measureText(PC).width,
          KC = PC.split(/\s+/).length - 1,
          LC = Math.floor((aC - AC) / lC);
        if (KC <= 0 || LC <= 0) return PC;
        const vC = Math.floor(LC / KC);
        let bC = LC - KC * vC,
          cC = [];
        for (let hC = 0; hC < vC; hC++) cC.push(oC);
        cC = cC.join("");
        return PC.replace(/\s+/g, (CC => {
          const DC = bC > 0 ? cC + oC : cC;
          return bC--, CC + DC
        }))
      }
    }
  },
  38129: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => rC,
      c: () => QC,
      f: () => hC,
      i: () => bC,
      j: () => cC
    });
    var oC = lC(3176),
      aC = lC(382);
    const PC = 1024,
      AC = 1536,
      KC = 2 * oC.k + 1,
      LC = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      vC = 1.5;

    function bC(CC, DC, lC) {
      if ("string" !== typeof CC) return DC;
      try {
        const lC = JSON.parse(CC);
        return lC && "object" === typeof lC ? lC : DC
      } catch (oC) {
        return void 0 !== lC && console.error(`Couldn't parse ${lC}`, oC), DC
      }
    }

    function cC(CC) {
      return bC(CC, null, "a leaderboard's rows")
    }

    function hC(CC, DC) {
      var lC, oC;
      return null !== DC && void 0 !== DC ? DC : {
        status: null !== (lC = CC.status) && void 0 !== lC ? lC : "loading",
        entries: null !== (oC = CC.entries) && void 0 !== oC ? oC : []
      }
    }

    function kC(CC, DC) {
      return "number" === typeof CC && Number.isFinite(CC) && CC > 0 ? CC : DC
    }

    function QC(CC, DC) {
      const lC = kC(CC.size, 1);
      let oC = kC(CC.width, kC(2.5 * lC, 2.5)),
        aC = kC(CC.height, kC(3.75 * lC, 3.75));
      Number.isFinite(PC * aC / oC) && Number.isFinite(AC * oC / aC) || (oC = 2.5, aC = 3.75);
      const KC = aC / oC,
        LC = Math.max(1, Math.min(PC, DC / KC));
      return {
        width: oC,
        height: aC,
        layoutWidth: Math.max(PC, AC / KC),
        layoutHeight: Math.max(AC, PC * KC),
        pixelWidth: Math.round(LC),
        pixelHeight: Math.round(Math.max(1, Math.min(DC, LC * KC)))
      }
    }

    function rC(CC, DC, lC, AC, bC, cC) {
      CC.setTransform(1, 0, 0, 1, 0, 0), CC.fillStyle = aC.I.defaultNameTagBackground, CC.fillRect(0, 0, DC, lC), CC.scale(DC / AC.layoutWidth, lC / AC.layoutHeight), CC.translate((AC.layoutWidth - PC) / 2, 0),
        function(CC, DC, lC, PC) {
          var AC, bC, cC, hC;
          const {
            top: kC,
            around: QC,
            showPlayerText: rC,
            localPlayerDbId: XC
          } = lC, {
            whiteUiText: RC,
            grayUiText: EC,
            yellowUiText: xC
          } = aC.I;
          CC.textBaseline = "middle";
          const nC = function(DC, lC, oC, aC, PC, AC) {
              let KC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              CC.font = `bold ${aC}px 'Jetbrains Mono', monospace`, CC.fillStyle = PC, CC.textAlign = KC;
              let LC = DC.replace(/[\r\n\t]/g, " ");
              if (CC.measureText(LC).width > AC) {
                for (; LC.length > 0 && CC.measureText(`${LC}\u2026`).width > AC;) LC = LC.slice(0, -1);
                LC += "\u2026"
              }
              CC.fillText(LC, lC, oC)
            },
            wC = DC => {
              CC.fillStyle = RC, CC.globalAlpha = .15, CC.fillRect(24, DC, 976, 2), CC.globalAlpha = 1
            },
            uC = null === XC ? null : (0, aC.wc)(XC),
            jC = CC => null !== uC && CC.playerHash === uC,
            SC = yC(kC.entries, oC.o),
            BC = "ready" === kC.status && SC.length > 0,
            sC = null === QC ? [] : yC(QC.entries, KC),
            ZC = SC.some(jC),
            UC = null === QC ? null : function(CC) {
              const DC = CC;
              if (!DC || !Number.isFinite(DC.rank) || !Number.isFinite(DC.tied) || !Number.isFinite(DC.total)) return null;
              return DC
            }(QC.standing),
            TC = sC.find(jC),
            dC = SC.find(jC),
            MC = null === UC || void 0 === TC ? null : {
              value: TC.value,
              rank: UC.rank
            },
            IC = iC(SC, void 0 === dC || dC.value === (null === MC || void 0 === MC ? void 0 : MC.value) ? MC : null),
            eC = iC(sC, MC),
            qC = (CC, DC) => {
              const lC = CC.findIndex(jC);
              return lC >= 0 ? DC[lC] : null
            },
            tC = null !== (AC = null !== (bC = null === UC || void 0 === UC ? void 0 : UC.rank) && void 0 !== bC ? bC : qC(sC, eC)) && void 0 !== AC ? AC : qC(SC, IC);
          CC.font = "bold 34px 'Jetbrains Mono', monospace";
          const FC = [...BC ? IC : [], ...ZC ? [] : eC],
            JC = Math.min(280, Math.max(0, ...FC.map((DC => CC.measureText(LC.format(DC)).width)))),
            OC = JC <= 80,
            VC = OC ? 80 : 32 + JC,
            HC = OC ? 148 : VC + 28,
            WC = 660 - HC;
          nC(`TOP ${oC.o}  /  ALL TIME`, 24, 52, 28, EC, 976), nC(rC ? String(null !== (cC = DC.title) && void 0 !== cC ? cC : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, RC, 976), nC("RANK", 32, 174, 28, EC, HC - 40), nC("PLAYER", HC, 174, 28, EC, WC), nC(rC ? String(null !== (hC = DC.scoreLabel) && void 0 !== hC ? hC : "Score").slice(0, 24) : "Score", 992, 174, 28, EC, 304, "right"), wC(202);
          const mC = (PC - 232) / (oC.o + vC + KC),
            fC = 208 + oC.o * mC,
            GC = fC + vC * mC,
            gC = (DC, lC, oC, aC) => {
              const PC = jC(DC);
              CC.fillStyle = PC ? xC : RC, CC.globalAlpha = PC ? .15 : aC ? .035 : 0, CC.fillRect(24, oC - mC / 2 + 1, 976, mC - 2), CC.globalAlpha = 1;
              const AC = PC ? xC : RC;
              nC(LC.format(lC), VC, oC, 34, AC, OC ? 80 : JC, OC ? "center" : "right"), nC(rC ? String(DC.name).slice(0, 64) : "Player", HC, oC, 34, AC, WC);
              const KC = LC.format(DC.value);
              nC(CC.measureText(KC).width > 304 ? DC.value.toExponential(6) : KC, 992, oC, 34, AC, 304, "right")
            };
          if (BC)
            for (const [oC, aC] of SC.entries()) gC(aC, IC[oC], 208 + (oC + .5) * mC, oC % 2 === 0);
          else {
            const CC = "error" === kC.status,
              DC = CC ? "Couldn't load leaderboard" : "ready" === kC.status ? "No scores yet" : "Loading leaderboard\u2026",
              lC = CC ? "Trying again shortly" : "ready" === kC.status ? "Be the first on the board!" : "Fetching the top players",
              oC = (208 + fC) / 2;
            nC(DC, 512, oC - 28, 40, CC ? aC.I.redUiText : RC, 960, "center"), nC(lC, 512, oC + 27, 30, EC, 960, "center")
          }
          const zC = fC + vC * mC / 2;
          if (null === tC) wC(zC);
          else {
            const DC = null === UC ? 0 : UC.tied - 1,
              lC = `YOUR RANK #${LC.format(tC)}${null===UC?"":` of ${LC.format(UC.total)}`}`;
            CC.font = "bold 36px 'Jetbrains Mono', monospace";
            const oC = Math.max(20, Math.min(36, Math.floor(34560 / CC.measureText(lC).width)));
            nC(lC, 512, zC - (DC > 0 ? 15 : 0), oC, xC, 960, "center"), DC > 0 && nC(`Tied with ${LC.format(DC)} other${1===DC?"":"s"}`, 512, zC + 24, 24, EC, 960, "center")
          }
          if (null === QC) return;
          const YC = GC + KC * mC / 2;
          if (ZC) nC(`You're in the top ${oC.o}!`, 512, YC, 40, xC, 960, "center");
          else if (0 === sC.length) nC("You're not on this board yet", 512, YC, 34, EC, 960, "center");
          else
            for (const [oC, aC] of sC.entries()) gC(aC, eC[oC], GC + (oC + .5) * mC, oC % 2 === 0)
        }(CC, bC, cC, AC.layoutHeight)
    }

    function yC(CC, DC) {
      return Array.isArray(CC) ? CC.slice(0, DC).filter((CC => CC && Number.isFinite(CC.rank) && Number.isFinite(CC.value))) : []
    }

    function iC(CC, DC) {
      const lC = [];
      let oC = !1;
      return CC.forEach(((aC, PC) => {
        if (null !== DC && aC.value === DC.value) return void lC.push(DC.rank);
        const AC = PC > 0 && aC.value === CC[PC - 1].value;
        AC || (oC = 0 === PC && 1 !== aC.rank), lC.push(AC && !oC ? lC[PC - 1] : aC.rank)
      })), lC
    }
  },
  38059: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC,
      c: () => PC
    });
    const oC = 32;

    function aC(CC) {
      return Array.from(CC).length
    }

    function PC(CC) {
      const DC = [""];
      let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        aC = "";
      const PC = () => {
        DC.push(""), lC = 0, aC = ""
      };
      for (const AC of CC.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(AC)) PC();
        else if (/^\s+$/.test(AC)) aC += AC;
      else if (AC.length > 0) {
        const CC = Array.from(AC);
        lC > 0 && lC + aC.length + CC.length > oC && PC(), DC[DC.length - 1] += aC, lC += aC.length, aC = "";
        for (const aC of CC) lC >= oC && PC(), DC[DC.length - 1] += aC, lC++
      }
      return DC[DC.length - 1] += aC, DC
    }
  },
  38076: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => nC,
      e: () => BC,
      i: () => sC,
      j: () => ZC
    });
    var oC = lC(38082),
      aC = lC(8179),
      PC = lC(8267),
      AC = lC(38084),
      KC = lC(38088),
      LC = lC(38095),
      vC = lC(8593),
      bC = lC(8700),
      cC = lC(38102),
      hC = lC(8897),
      kC = lC(8034),
      QC = lC(9141),
      rC = lC(38105),
      yC = lC(38110),
      iC = lC(9167),
      XC = lC(38115),
      RC = lC(38119),
      EC = lC(382);
    const xC = {
        redTeam: PC.f,
        blueTeam: yC.e,
        greenTeam: RC.c,
        yellowTeam: iC.g,
        cyanTeam: LC.g,
        whiteTeam: kC.faPlus,
        pinkTeam: bC.h,
        grayTeam: cC.h,
        blackTeam: rC.f,
        orangeTeam: XC.f,
        lilacTeam: AC.f,
        purpleTeam: hC.d,
        magentaTeam: KC.e,
        brownTeam: oC.g,
        limeTeam: aC.faBolt,
        lightGrayTeam: vC.i,
        lightBlueTeam: QC.f
      },
      nC = Object.fromEntries(Object.values(xC).map((CC => [wC(CC), CC])));

    function wC(CC) {
      return `team-${CC.iconName}`
    }
    const uC = new Map;
    for (const [UC, TC] of Object.entries(xC)) {
      const CC = wC(TC),
        DC = EC.I[UC];
      DC && uC.set(DC.toLowerCase(), {
        icon: CC,
        mainRGB: "transparent",
        chatTag: [],
        nameTag: {
          iconRGB: "white",
          iconShadowRGB: "black"
        },
        visible: !0
      })
    }
    let jC = !1;
    const SC = new Set;

    function BC(CC) {
      if (CC !== jC) {
        jC = CC;
        for (const CC of SC) CC()
      }
    }

    function sC(CC) {
      var DC;
      return "string" === typeof CC && jC && null !== (DC = uC.get(CC.toLowerCase())) && void 0 !== DC ? DC : null
    }

    function ZC(CC) {
      return SC.add(CC), () => {
        SC.delete(CC)
      }
    }
  },
  38126: (CC, DC, lC) => {
    lC.d(DC, {
      B: () => rC,
      E: () => yC,
      G: () => iC,
      J: () => RC,
      e: () => aC,
      f: () => kC,
      i: () => AC,
      m: () => QC,
      n: () => XC,
      q: () => hC,
      s: () => EC,
      v: () => PC,
      w: () => bC,
      x: () => cC
    });
    var oC = lC(2178);
    const aC = [{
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

    function PC(CC) {
      return (0, oC.A)(CC.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function AC(CC, DC) {
      const {
        numLines: lC,
        charsPerLine: oC
      } = aC[DC];
      return xC(CC, lC, oC, !1)
    }
    const KC = 7 / 8,
      LC = .25,
      vC = 8;

    function bC(CC, DC) {
      return {
        width: Math.min(CC, vC) - 2 * LC,
        height: Math.min(DC, vC) - 2 * LC
      }
    }

    function cC(CC, DC, lC) {
      const oC = bC(CC, DC),
        {
          numLines: PC,
          charsPerLine: AC
        } = aC[lC];
      return {
        numLines: Math.max(1, Math.floor(PC / KC * oC.height)),
        charsPerLine: Math.max(1, Math.floor(AC * oC.width))
      }
    }

    function hC(CC, DC, lC, oC) {
      const {
        numLines: aC,
        charsPerLine: PC
      } = cC(lC, oC, DC);
      return xC(CC, aC, PC, !1)
    }
    const kC = 32e3;

    function QC(CC) {
      return CC.slice(0, kC)
    }
    const rC = 512e3,
      yC = 64,
      iC = rC;

    function XC(CC, DC) {
      const lC = Math.max(0, iC - DC),
        oC = Math.min(rC, lC);
      return CC.slice(0, oC)
    }
    const RC = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      RA: {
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

    function EC(CC, DC) {
      const {
        numLines: lC,
        charsPerLine: oC
      } = RC[DC];
      return xC(CC, lC, oC, !1)
    }

    function xC(CC, DC, lC, oC, aC) {
      (aC || oC) && (CC = CC.slice(0, null !== aC && void 0 !== aC ? aC : DC * lC));
      const PC = CC.split("\n");
      if (PC.length > DC && PC.splice(DC, PC.length - DC), !oC)
        for (let AC = 0; AC < PC.length; AC++) {
          const CC = PC[AC];
          CC.length > lC && (PC[AC] = CC.substring(0, lC), PC.length < DC && PC.splice(AC + 1, 0, CC.substring(lC)))
        }
      return PC.join("\n")
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);