export const id = 105;
export const ids = [105];
export const modules = {
  39599: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP
    });
    var AP = RP(433);

    function fP(PP) {
      const JP = /(\d*\.?\d+)px/.exec(PP);
      return JP ? Number(JP[1]) : null
    }

    function sP(PP) {
      return PP.split(/[\s,]+/).pop()
    }
    let SP = !1;
    const GP = {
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
      drawText: function(PP, JP, AP, GP, lP, wP) {
        if (lP <= 0 || wP <= 0 || this.fontSize <= 0) return {
          height: 0
        };
        const {
          fontStyle: IP,
          fontVariant: gP,
          fontWeight: jP,
          fontSize: vP,
          font: yP
        } = this, zP = [IP, gP, jP, `${vP}px`, yP].filter(Boolean).join(" "), pP = [
          [jP, `${vP}px`, sP(yP)].filter(Boolean).join(" "), `${vP}px sans-serif`
        ], xP = PP.font, LP = function(PP, JP, RP) {
          for (const AP of JP) {
            PP.font = AP;
            const JP = fP(PP.font),
              SP = sP(AP);
            if (null !== JP && Math.abs(JP - RP) <= .5 && PP.font.toLowerCase().includes(SP.toLowerCase())) return AP
          }
          return null
        }(PP, [zP, ...pP], vP);
        LP !== zP && function(PP, JP, AP) {
          SP || (SP = !0, Promise.resolve().then((() => RP(1556))).then((RP => {
            let {
              kz: fP
            } = RP;
            fP(new Error("A canvas didn't take canvasTxt's font"), {
              font: PP,
              jg: JP,
              drawnWith: null !== AP && void 0 !== AP ? AP : "the kept font, scaled"
            })
          })).catch((() => {})))
        }(zP, xP, LP);
        const HP = fP(PP.font);
        if (null === LP && null !== HP && HP > 0) {
          const RP = vP / HP;
          PP.save();
          try {
            return PP.scale(RP, RP), {
              height: this.drawLines(PP, JP, AP / RP, GP / RP, lP / RP, wP / RP, HP).height * RP
            }
          } finally {
            PP.restore()
          }
        }
        return this.drawLines(PP, JP, AP, GP, lP, wP, vP)
      },
      drawLines: function(PP, JP, RP, fP, sP, SP, GP) {
        const lP = RP + sP,
          wP = fP + SP;
        let IP, gP = fP + SP / 2 + GP / 2;
        "right" === this.align ? (IP = lP, PP.textAlign = "right") : "left" === this.align ? (IP = RP, PP.textAlign = "left") : (IP = RP + sP / 2, PP.textAlign = "center");
        for (const AP of JP) {
          PP.measureText(AP).width >= sP && (JP = JP.replace(AP, ""))
        }
        JP = (0, AP._)(JP);
        const jP = [],
          vP = JP.split("\n"),
          yP = this.justify ? PP.measureText("\u200a").width : 0;
        vP.forEach((JP => {
          let RP = PP.measureText(JP).width;
          if (RP <= sP) jP.push(JP);
          else {
            let AP = JP;
            const fP = sP;
            let SP, GP, lP;
            for (RP = PP.measureText(AP).width; RP > fP;) {
              for (SP = 0, GP = 0, lP = ""; GP < fP;) SP++, lP = AP.substr(0, SP), GP = PP.measureText(lP).width;
              SP--, lP = lP.substr(0, SP);
              const JP = SP;
              if (" " !== AP.substr(SP, 1)) {
                for (;
                  " " !== AP.substr(SP, 1) && 0 !== SP;) SP--;
                0 === SP && (SP = JP), lP = AP.substr(0, SP)
              }
              lP = this.justify ? this.justifyLine(PP, lP, yP, "\u200a", sP) : lP, AP = AP.substr(SP), RP = PP.measureText(AP).width, jP.push(lP)
            }
            RP > 0 && jP.push(AP)
          }
        }));
        const zP = this.lineHeight ? this.lineHeight : this.getTextHeight(PP, JP),
          pP = zP * (jP.length - 1),
          xP = pP / 2;
        let LP = fP;
        "top" === this.vAlign ? gP = fP + GP : "bottom" === this.vAlign ? (gP = wP - pP, LP = wP) : (LP = fP + SP / 2, gP -= xP), jP.forEach((JP => {
          JP = JP.trim(), PP.fillText(JP, IP, gP), gP += zP
        })), this.debug && (PP.lineWidth = 3, PP.strokeStyle = "#00909e", PP.strokeRect(RP, fP, sP, SP), PP.lineWidth = 2, PP.strokeStyle = "#f6d743", PP.beginPath(), PP.moveTo(IP, fP), PP.lineTo(IP, wP), PP.stroke(), PP.strokeStyle = "#ff6363", PP.beginPath(), PP.moveTo(RP, LP), PP.lineTo(lP, LP), PP.stroke());
        return {
          height: pP + zP
        }
      },
      getTextHeight: function(PP, JP) {
        const RP = PP.textBaseline;
        PP.textBaseline = "bottom";
        const {
          actualBoundingBoxAscent: AP
        } = PP.measureText(JP);
        return PP.textBaseline = RP, AP
      },
      justifyLine: function(PP, JP, RP, AP, fP) {
        const sP = JP.trim(),
          SP = PP.measureText(sP).width,
          GP = sP.split(/\s+/).length - 1,
          lP = Math.floor((fP - SP) / RP);
        if (GP <= 0 || lP <= 0) return sP;
        const wP = Math.floor(lP / GP);
        let IP = lP - GP * wP,
          gP = [];
        for (let jP = 0; jP < wP; jP++) gP.push(AP);
        gP = gP.join("");
        return sP.replace(/\s+/g, (PP => {
          const JP = IP > 0 ? gP + AP : gP;
          return IP--, PP + JP
        }))
      }
    }
  },
  6752: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => zP,
      i: () => yP,
      m: () => jP,
      q: () => IP,
      t: () => gP
    });
    var AP = RP(3587),
      fP = RP(457);
    const sP = 1024,
      SP = 1536,
      GP = 2 * AP.k + 1,
      lP = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      wP = 1.5;

    function IP(PP, JP, RP) {
      if ("string" !== typeof PP) return JP;
      try {
        const RP = JSON.parse(PP);
        return RP && "object" === typeof RP ? RP : JP
      } catch (AP) {
        return void 0 !== RP && console.error(`Couldn't parse ${RP}`, AP), JP
      }
    }

    function gP(PP) {
      return IP(PP, null, "a leaderboard's rows")
    }

    function jP(PP, JP) {
      var RP, AP;
      return null !== JP && void 0 !== JP ? JP : {
        status: null !== (RP = PP.status) && void 0 !== RP ? RP : "loading",
        entries: null !== (AP = PP.entries) && void 0 !== AP ? AP : []
      }
    }

    function vP(PP, JP) {
      return "number" === typeof PP && Number.isFinite(PP) && PP > 0 ? PP : JP
    }

    function yP(PP, JP) {
      const RP = vP(PP.size, 1);
      let AP = vP(PP.width, vP(2.5 * RP, 2.5)),
        fP = vP(PP.height, vP(3.75 * RP, 3.75));
      Number.isFinite(sP * fP / AP) && Number.isFinite(SP * AP / fP) || (AP = 2.5, fP = 3.75);
      const GP = fP / AP,
        lP = Math.max(1, Math.min(sP, JP / GP));
      return {
        width: AP,
        height: fP,
        layoutWidth: Math.max(sP, SP / GP),
        layoutHeight: Math.max(SP, sP * GP),
        pixelWidth: Math.round(lP),
        pixelHeight: Math.round(Math.max(1, Math.min(JP, lP * GP)))
      }
    }

    function zP(PP, JP, RP, SP, IP, gP) {
      PP.setTransform(1, 0, 0, 1, 0, 0), PP.fillStyle = fP.M.defaultNameTagBackground, PP.fillRect(0, 0, JP, RP), PP.scale(JP / SP.layoutWidth, RP / SP.layoutHeight), PP.translate((SP.layoutWidth - sP) / 2, 0),
        function(PP, JP, RP, sP) {
          var SP, IP, gP, jP;
          const {
            top: vP,
            around: yP,
            showPlayerText: zP,
            localPlayerDbId: LP
          } = RP, {
            whiteUiText: HP,
            grayUiText: ZP,
            yellowUiText: nP
          } = fP.M;
          PP.textBaseline = "middle";
          const DP = function(JP, RP, AP, fP, sP, SP) {
              let GP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              PP.font = `bold ${fP}px 'Jetbrains Mono', monospace`, PP.fillStyle = sP, PP.textAlign = GP;
              let lP = JP.replace(/[\r\n\t]/g, " ");
              if (PP.measureText(lP).width > SP) {
                for (; lP.length > 0 && PP.measureText(`${lP}\u2026`).width > SP;) lP = lP.slice(0, -1);
                lP += "\u2026"
              }
              PP.fillText(lP, RP, AP)
            },
            TP = JP => {
              PP.fillStyle = HP, PP.globalAlpha = .15, PP.fillRect(24, JP, 976, 2), PP.globalAlpha = 1
            },
            hP = null === LP ? null : (0, fP.Lc)(LP),
            aP = PP => null !== hP && PP.playerHash === hP,
            YP = pP(vP.entries, AP.m),
            iP = "ready" === vP.status && YP.length > 0,
            WP = null === yP ? [] : pP(yP.entries, GP),
            mP = YP.some(aP),
            OP = null === yP ? null : function(PP) {
              const JP = PP;
              if (!JP || !Number.isFinite(JP.rank) || !Number.isFinite(JP.tied) || !Number.isFinite(JP.total)) return null;
              return JP
            }(yP.standing),
            rP = WP.find(aP),
            XP = YP.find(aP),
            oP = null === OP || void 0 === rP ? null : {
              value: rP.value,
              rank: OP.rank
            },
            NP = xP(YP, void 0 === XP || XP.value === (null === oP || void 0 === oP ? void 0 : oP.value) ? oP : null),
            cP = xP(WP, oP),
            FP = (PP, JP) => {
              const RP = PP.findIndex(aP);
              return RP >= 0 ? JP[RP] : null
            },
            kP = null !== (SP = null !== (IP = null === OP || void 0 === OP ? void 0 : OP.rank) && void 0 !== IP ? IP : FP(WP, cP)) && void 0 !== SP ? SP : FP(YP, NP);
          PP.font = "bold 34px 'Jetbrains Mono', monospace";
          const qP = [...iP ? NP : [], ...mP ? [] : cP],
            eP = Math.min(280, Math.max(0, ...qP.map((JP => PP.measureText(lP.format(JP)).width)))),
            dP = eP <= 80,
            KP = dP ? 80 : 32 + eP,
            BP = dP ? 148 : KP + 28,
            QP = 660 - BP;
          DP(`TOP ${AP.m}  /  ALL TIME`, 24, 52, 28, ZP, 976), DP(zP ? String(null !== (gP = JP.title) && void 0 !== gP ? gP : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, HP, 976), DP("RANK", 32, 174, 28, ZP, BP - 40), DP("PLAYER", BP, 174, 28, ZP, QP), DP(zP ? String(null !== (jP = JP.scoreLabel) && void 0 !== jP ? jP : "Score").slice(0, 24) : "Score", 992, 174, 28, ZP, 304, "right"), TP(202);
          const CP = (sP - 232) / (AP.m + wP + GP),
            MP = 208 + AP.m * CP,
            UP = MP + wP * CP,
            tP = (JP, RP, AP, fP) => {
              const sP = aP(JP);
              PP.fillStyle = sP ? nP : HP, PP.globalAlpha = sP ? .15 : fP ? .035 : 0, PP.fillRect(24, AP - CP / 2 + 1, 976, CP - 2), PP.globalAlpha = 1;
              const SP = sP ? nP : HP;
              DP(lP.format(RP), KP, AP, 34, SP, dP ? 80 : eP, dP ? "center" : "right"), DP(zP ? String(JP.name).slice(0, 64) : "Player", BP, AP, 34, SP, QP);
              const GP = lP.format(JP.value);
              DP(PP.measureText(GP).width > 304 ? JP.value.toExponential(6) : GP, 992, AP, 34, SP, 304, "right")
            };
          if (iP)
            for (const [AP, fP] of YP.entries()) tP(fP, NP[AP], 208 + (AP + .5) * CP, AP % 2 === 0);
          else {
            const PP = "error" === vP.status,
              JP = PP ? "Couldn't load leaderboard" : "ready" === vP.status ? "No scores yet" : "Loading leaderboard\u2026",
              RP = PP ? "Trying again shortly" : "ready" === vP.status ? "Be the first on the board!" : "Fetching the top players",
              AP = (208 + MP) / 2;
            DP(JP, 512, AP - 28, 40, PP ? fP.M.redUiText : HP, 960, "center"), DP(RP, 512, AP + 27, 30, ZP, 960, "center")
          }
          const bP = MP + wP * CP / 2;
          if (null === kP) TP(bP);
          else {
            const JP = null === OP ? 0 : OP.tied - 1,
              RP = `YOUR RANK #${lP.format(kP)}${null===OP?"":` of ${lP.format(OP.total)}`}`;
            PP.font = "bold 36px 'Jetbrains Mono', monospace";
            const AP = Math.max(20, Math.min(36, Math.floor(34560 / PP.measureText(RP).width)));
            DP(RP, 512, bP - (JP > 0 ? 15 : 0), AP, nP, 960, "center"), JP > 0 && DP(`Tied with ${lP.format(JP)} other${1===JP?"":"s"}`, 512, bP + 24, 24, ZP, 960, "center")
          }
          if (null === yP) return;
          const VP = UP + GP * CP / 2;
          if (mP) DP(`You're in the top ${AP.m}!`, 512, VP, 40, nP, 960, "center");
          else if (0 === WP.length) DP("You're not on this board yet", 512, VP, 34, ZP, 960, "center");
          else
            for (const [AP, fP] of WP.entries()) tP(fP, cP[AP], UP + (AP + .5) * CP, AP % 2 === 0)
        }(PP, IP, gP, SP.layoutHeight)
    }

    function pP(PP, JP) {
      return Array.isArray(PP) ? PP.slice(0, JP).filter((PP => PP && Number.isFinite(PP.rank) && Number.isFinite(PP.value))) : []
    }

    function xP(PP, JP) {
      const RP = [];
      let AP = !1;
      return PP.forEach(((fP, sP) => {
        if (null !== JP && fP.value === JP.value) return void RP.push(JP.rank);
        const SP = sP > 0 && fP.value === PP[sP - 1].value;
        SP || (AP = 0 === sP && 1 !== fP.rank), RP.push(SP && !AP ? RP[sP - 1] : fP.rank)
      })), RP
    }
  },
  39533: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => fP,
      g: () => sP
    });
    const AP = 32;

    function fP(PP) {
      return Array.from(PP).length
    }

    function sP(PP) {
      const JP = [""];
      let RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        fP = "";
      const sP = () => {
        JP.push(""), RP = 0, fP = ""
      };
      for (const SP of PP.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(SP)) sP();
        else if (/^\s+$/.test(SP)) fP += SP;
      else if (SP.length > 0) {
        const PP = Array.from(SP);
        RP > 0 && RP + fP.length + PP.length > AP && sP(), JP[JP.length - 1] += fP, RP += fP.length, fP = "";
        for (const fP of PP) RP >= AP && sP(), JP[JP.length - 1] += fP, RP++
      }
      return JP[JP.length - 1] += fP, JP
    }
  },
  39603: (PP, JP, RP) => {
    RP.d(JP, {
      A: () => zP,
      E: () => pP,
      I: () => xP,
      L: () => HP,
      c: () => fP,
      d: () => vP,
      g: () => SP,
      k: () => yP,
      l: () => LP,
      p: () => jP,
      s: () => ZP,
      t: () => sP,
      u: () => IP,
      w: () => gP
    });
    var AP = RP(2356);
    const fP = [{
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

    function sP(PP) {
      return (0, AP.w)(PP.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function SP(PP, JP) {
      const {
        numLines: RP,
        charsPerLine: AP
      } = fP[JP];
      return nP(PP, RP, AP, !1)
    }
    const GP = 7 / 8,
      lP = .25,
      wP = 8;

    function IP(PP, JP) {
      return {
        width: Math.min(PP, wP) - 2 * lP,
        height: Math.min(JP, wP) - 2 * lP
      }
    }

    function gP(PP, JP, RP) {
      const AP = IP(PP, JP),
        {
          numLines: sP,
          charsPerLine: SP
        } = fP[RP];
      return {
        numLines: Math.max(1, Math.floor(sP / GP * AP.height)),
        charsPerLine: Math.max(1, Math.floor(SP * AP.width))
      }
    }

    function jP(PP, JP, RP, AP) {
      const {
        numLines: fP,
        charsPerLine: sP
      } = gP(RP, AP, JP);
      return nP(PP, fP, sP, !1)
    }
    const vP = 32e3;

    function yP(PP) {
      return PP.slice(0, vP)
    }
    const zP = 512e3,
      pP = 64,
      xP = zP;

    function LP(PP, JP) {
      const RP = Math.max(0, xP - JP),
        AP = Math.min(zP, RP);
      return PP.slice(0, AP)
    }
    const HP = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      FI: {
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

    function ZP(PP, JP) {
      const {
        numLines: RP,
        charsPerLine: AP
      } = HP[JP];
      return nP(PP, RP, AP, !1)
    }

    function nP(PP, JP, RP, AP, fP) {
      (fP || AP) && (PP = PP.slice(0, null !== fP && void 0 !== fP ? fP : JP * RP));
      const sP = PP.split("\n");
      if (sP.length > JP && sP.splice(JP, sP.length - JP), !AP)
        for (let SP = 0; SP < sP.length; SP++) {
          const PP = sP[SP];
          PP.length > RP && (sP[SP] = PP.substring(0, RP), sP.length < JP && sP.splice(SP + 1, 0, PP.substring(RP)))
        }
      return sP.join("\n")
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);