export const id = 102;
export const ids = [102];
export const modules = {
  38896: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF
    });
    var KF = IF(432);

    function sF(FF) {
      const cF = /(\d*\.?\d+)px/.exec(FF);
      return cF ? Number(cF[1]) : null
    }

    function AF(FF) {
      return FF.split(/[\s,]+/).pop()
    }
    let uF = !1;
    const iF = {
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
      drawText: function(FF, cF, KF, iF, bF, oF) {
        if (bF <= 0 || oF <= 0 || this.fontSize <= 0) return {
          height: 0
        };
        const {
          fontStyle: rF,
          fontVariant: GF,
          fontWeight: kF,
          fontSize: QF,
          font: YF
        } = this, zF = [rF, GF, kF, `${QF}px`, YF].filter(Boolean).join(" "), BF = [
          [kF, `${QF}px`, AF(YF)].filter(Boolean).join(" "), `${QF}px sans-serif`
        ], JF = FF.font, SF = function(FF, cF, IF) {
          for (const KF of cF) {
            FF.font = KF;
            const cF = sF(FF.font),
              uF = AF(KF);
            if (null !== cF && Math.abs(cF - IF) <= .5 && FF.font.toLowerCase().includes(uF.toLowerCase())) return KF
          }
          return null
        }(FF, [zF, ...BF], QF);
        SF !== zF && function(FF, cF, KF) {
          uF || (uF = !0, Promise.resolve().then((() => IF(1516))).then((IF => {
            let {
              nz: sF
            } = IF;
            sF(new Error("A canvas didn't take canvasTxt's font"), {
              font: FF,
              SG: cF,
              drawnWith: null !== KF && void 0 !== KF ? KF : "the kept font, scaled"
            })
          })).catch((() => {})))
        }(zF, JF, SF);
        const VF = sF(FF.font);
        if (null === SF && null !== VF && VF > 0) {
          const IF = QF / VF;
          FF.save();
          try {
            return FF.scale(IF, IF), {
              height: this.drawLines(FF, cF, KF / IF, iF / IF, bF / IF, oF / IF, VF).height * IF
            }
          } finally {
            FF.restore()
          }
        }
        return this.drawLines(FF, cF, KF, iF, bF, oF, QF)
      },
      drawLines: function(FF, cF, IF, sF, AF, uF, iF) {
        const bF = IF + AF,
          oF = sF + uF;
        let rF, GF = sF + uF / 2 + iF / 2;
        "right" === this.align ? (rF = bF, FF.textAlign = "right") : "left" === this.align ? (rF = IF, FF.textAlign = "left") : (rF = IF + AF / 2, FF.textAlign = "center");
        for (const KF of cF) {
          FF.measureText(KF).width >= AF && (cF = cF.replace(KF, ""))
        }
        cF = (0, KF.R)(cF);
        const kF = [],
          QF = cF.split("\n"),
          YF = this.justify ? FF.measureText("\u200a").width : 0;
        QF.forEach((cF => {
          let IF = FF.measureText(cF).width;
          if (IF <= AF) kF.push(cF);
          else {
            let KF = cF;
            const sF = AF;
            let uF, iF, bF;
            for (IF = FF.measureText(KF).width; IF > sF;) {
              for (uF = 0, iF = 0, bF = ""; iF < sF;) uF++, bF = KF.substr(0, uF), iF = FF.measureText(bF).width;
              uF--, bF = bF.substr(0, uF);
              const cF = uF;
              if (" " !== KF.substr(uF, 1)) {
                for (;
                  " " !== KF.substr(uF, 1) && 0 !== uF;) uF--;
                0 === uF && (uF = cF), bF = KF.substr(0, uF)
              }
              bF = this.justify ? this.justifyLine(FF, bF, YF, "\u200a", AF) : bF, KF = KF.substr(uF), IF = FF.measureText(KF).width, kF.push(bF)
            }
            IF > 0 && kF.push(KF)
          }
        }));
        const zF = this.lineHeight ? this.lineHeight : this.getTextHeight(FF, cF),
          BF = zF * (kF.length - 1),
          JF = BF / 2;
        let SF = sF;
        "top" === this.vAlign ? GF = sF + iF : "bottom" === this.vAlign ? (GF = oF - BF, SF = oF) : (SF = sF + uF / 2, GF -= JF), kF.forEach((cF => {
          cF = cF.trim(), FF.fillText(cF, rF, GF), GF += zF
        })), this.debug && (FF.lineWidth = 3, FF.strokeStyle = "#00909e", FF.strokeRect(IF, sF, AF, uF), FF.lineWidth = 2, FF.strokeStyle = "#f6d743", FF.beginPath(), FF.moveTo(rF, sF), FF.lineTo(rF, oF), FF.stroke(), FF.strokeStyle = "#ff6363", FF.beginPath(), FF.moveTo(IF, SF), FF.lineTo(bF, SF), FF.stroke());
        return {
          height: BF + zF
        }
      },
      getTextHeight: function(FF, cF) {
        const IF = FF.textBaseline;
        FF.textBaseline = "bottom";
        const {
          actualBoundingBoxAscent: KF
        } = FF.measureText(cF);
        return FF.textBaseline = IF, KF
      },
      justifyLine: function(FF, cF, IF, KF, sF) {
        const AF = cF.trim(),
          uF = FF.measureText(AF).width,
          iF = AF.split(/\s+/).length - 1,
          bF = Math.floor((sF - uF) / IF);
        if (iF <= 0 || bF <= 0) return AF;
        const oF = Math.floor(bF / iF);
        let rF = bF - iF * oF,
          GF = [];
        for (let kF = 0; kF < oF; kF++) GF.push(KF);
        GF = GF.join("");
        return AF.replace(/\s+/g, (FF => {
          const cF = rF > 0 ? GF + KF : GF;
          return rF--, FF + cF
        }))
      }
    }
  },
  6404: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => zF,
      i: () => YF,
      k: () => kF,
      n: () => rF,
      r: () => GF
    });
    var KF = IF(3339),
      sF = IF(450);
    const AF = 1024,
      uF = 1536,
      iF = 2 * KF.j + 1,
      bF = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      oF = 1.5;

    function rF(FF, cF, IF) {
      if ("string" !== typeof FF) return cF;
      try {
        const IF = JSON.parse(FF);
        return IF && "object" === typeof IF ? IF : cF
      } catch (KF) {
        return void 0 !== IF && console.error(`Couldn't parse ${IF}`, KF), cF
      }
    }

    function GF(FF) {
      return rF(FF, null, "a leaderboard's rows")
    }

    function kF(FF, cF) {
      var IF, KF;
      return null !== cF && void 0 !== cF ? cF : {
        status: null !== (IF = FF.status) && void 0 !== IF ? IF : "loading",
        entries: null !== (KF = FF.entries) && void 0 !== KF ? KF : []
      }
    }

    function QF(FF, cF) {
      return "number" === typeof FF && Number.isFinite(FF) && FF > 0 ? FF : cF
    }

    function YF(FF, cF) {
      const IF = QF(FF.size, 1);
      let KF = QF(FF.width, QF(2.5 * IF, 2.5)),
        sF = QF(FF.height, QF(3.75 * IF, 3.75));
      Number.isFinite(AF * sF / KF) && Number.isFinite(uF * KF / sF) || (KF = 2.5, sF = 3.75);
      const iF = sF / KF,
        bF = Math.max(1, Math.min(AF, cF / iF));
      return {
        width: KF,
        height: sF,
        layoutWidth: Math.max(AF, uF / iF),
        layoutHeight: Math.max(uF, AF * iF),
        pixelWidth: Math.round(bF),
        pixelHeight: Math.round(Math.max(1, Math.min(cF, bF * iF)))
      }
    }

    function zF(FF, cF, IF, uF, rF, GF) {
      FF.setTransform(1, 0, 0, 1, 0, 0), FF.fillStyle = sF.M.defaultNameTagBackground, FF.fillRect(0, 0, cF, IF), FF.scale(cF / uF.layoutWidth, IF / uF.layoutHeight), FF.translate((uF.layoutWidth - AF) / 2, 0),
        function(FF, cF, IF, AF) {
          var uF, rF, GF, kF;
          const {
            top: QF,
            around: YF,
            showPlayerText: zF,
            localPlayerDbId: SF
          } = IF, {
            whiteUiText: VF,
            grayUiText: tF,
            yellowUiText: RF
          } = sF.M;
          FF.textBaseline = "middle";
          const pF = function(cF, IF, KF, sF, AF, uF) {
              let iF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              FF.font = `bold ${sF}px 'Jetbrains Mono', monospace`, FF.fillStyle = AF, FF.textAlign = iF;
              let bF = cF.replace(/[\r\n\t]/g, " ");
              if (FF.measureText(bF).width > uF) {
                for (; bF.length > 0 && FF.measureText(`${bF}\u2026`).width > uF;) bF = bF.slice(0, -1);
                bF += "\u2026"
              }
              FF.fillText(bF, IF, KF)
            },
            fF = cF => {
              FF.fillStyle = VF, FF.globalAlpha = .15, FF.fillRect(24, cF, 976, 2), FF.globalAlpha = 1
            },
            MF = null === SF ? null : (0, sF.Fc)(SF),
            eF = FF => null !== MF && FF.playerHash === MF,
            DF = BF(QF.entries, KF.k),
            LF = "ready" === QF.status && DF.length > 0,
            CF = null === YF ? [] : BF(YF.entries, iF),
            xF = DF.some(eF),
            aF = null === YF ? null : function(FF) {
              const cF = FF;
              if (!cF || !Number.isFinite(cF.rank) || !Number.isFinite(cF.tied) || !Number.isFinite(cF.total)) return null;
              return cF
            }(YF.standing),
            qF = CF.find(eF),
            PF = DF.find(eF),
            TF = null === aF || void 0 === qF ? null : {
              value: qF.value,
              rank: aF.rank
            },
            dF = JF(DF, void 0 === PF || PF.value === (null === TF || void 0 === TF ? void 0 : TF.value) ? TF : null),
            XF = JF(CF, TF),
            yF = (FF, cF) => {
              const IF = FF.findIndex(eF);
              return IF >= 0 ? cF[IF] : null
            },
            lF = null !== (uF = null !== (rF = null === aF || void 0 === aF ? void 0 : aF.rank) && void 0 !== rF ? rF : yF(CF, XF)) && void 0 !== uF ? uF : yF(DF, dF);
          FF.font = "bold 34px 'Jetbrains Mono', monospace";
          const HF = [...LF ? dF : [], ...xF ? [] : XF],
            OF = Math.min(280, Math.max(0, ...HF.map((cF => FF.measureText(bF.format(cF)).width)))),
            UF = OF <= 80,
            hF = UF ? 80 : 32 + OF,
            mF = UF ? 148 : hF + 28,
            nF = 660 - mF;
          pF(`TOP ${KF.k}  /  ALL TIME`, 24, 52, 28, tF, 976), pF(zF ? String(null !== (GF = cF.title) && void 0 !== GF ? GF : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, VF, 976), pF("RANK", 32, 174, 28, tF, mF - 40), pF("PLAYER", mF, 174, 28, tF, nF), pF(zF ? String(null !== (kF = cF.scoreLabel) && void 0 !== kF ? kF : "Score").slice(0, 24) : "Score", 992, 174, 28, tF, 304, "right"), fF(202);
          const ZF = (AF - 232) / (KF.k + oF + iF),
            jF = 208 + KF.k * ZF,
            NF = jF + oF * ZF,
            wF = (cF, IF, KF, sF) => {
              const AF = eF(cF);
              FF.fillStyle = AF ? RF : VF, FF.globalAlpha = AF ? .15 : sF ? .035 : 0, FF.fillRect(24, KF - ZF / 2 + 1, 976, ZF - 2), FF.globalAlpha = 1;
              const uF = AF ? RF : VF;
              pF(bF.format(IF), hF, KF, 34, uF, UF ? 80 : OF, UF ? "center" : "right"), pF(zF ? String(cF.name).slice(0, 64) : "Player", mF, KF, 34, uF, nF);
              const iF = bF.format(cF.value);
              pF(FF.measureText(iF).width > 304 ? cF.value.toExponential(6) : iF, 992, KF, 34, uF, 304, "right")
            };
          if (LF)
            for (const [KF, sF] of DF.entries()) wF(sF, dF[KF], 208 + (KF + .5) * ZF, KF % 2 === 0);
          else {
            const FF = "error" === QF.status,
              cF = FF ? "Couldn't load leaderboard" : "ready" === QF.status ? "No scores yet" : "Loading leaderboard\u2026",
              IF = FF ? "Trying again shortly" : "ready" === QF.status ? "Be the first on the board!" : "Fetching the top players",
              KF = (208 + jF) / 2;
            pF(cF, 512, KF - 28, 40, FF ? sF.M.redUiText : VF, 960, "center"), pF(IF, 512, KF + 27, 30, tF, 960, "center")
          }
          const EF = jF + oF * ZF / 2;
          if (null === lF) fF(EF);
          else {
            const cF = null === aF ? 0 : aF.tied - 1,
              IF = `YOUR RANK #${bF.format(lF)}${null===aF?"":` of ${bF.format(aF.total)}`}`;
            FF.font = "bold 36px 'Jetbrains Mono', monospace";
            const KF = Math.max(20, Math.min(36, Math.floor(34560 / FF.measureText(IF).width)));
            pF(IF, 512, EF - (cF > 0 ? 15 : 0), KF, RF, 960, "center"), cF > 0 && pF(`Tied with ${bF.format(cF)} other${1===cF?"":"s"}`, 512, EF + 24, 24, tF, 960, "center")
          }
          if (null === YF) return;
          const gF = NF + iF * ZF / 2;
          if (xF) pF(`You're in the top ${KF.k}!`, 512, gF, 40, RF, 960, "center");
          else if (0 === CF.length) pF("You're not on this board yet", 512, gF, 34, tF, 960, "center");
          else
            for (const [KF, sF] of CF.entries()) wF(sF, XF[KF], NF + (KF + .5) * ZF, KF % 2 === 0)
        }(FF, rF, GF, uF.layoutHeight)
    }

    function BF(FF, cF) {
      return Array.isArray(FF) ? FF.slice(0, cF).filter((FF => FF && Number.isFinite(FF.rank) && Number.isFinite(FF.value))) : []
    }

    function JF(FF, cF) {
      const IF = [];
      let KF = !1;
      return FF.forEach(((sF, AF) => {
        if (null !== cF && sF.value === cF.value) return void IF.push(cF.rank);
        const uF = AF > 0 && sF.value === FF[AF - 1].value;
        uF || (KF = 0 === AF && 1 !== sF.rank), IF.push(uF && !KF ? IF[AF - 1] : sF.rank)
      })), IF
    }
  },
  38817: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF,
      i: () => AF
    });
    const KF = 32;

    function sF(FF) {
      return Array.from(FF).length
    }

    function AF(FF) {
      const cF = [""];
      let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        sF = "";
      const AF = () => {
        cF.push(""), IF = 0, sF = ""
      };
      for (const uF of FF.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(uF)) AF();
        else if (/^\s+$/.test(uF)) sF += uF;
      else if (uF.length > 0) {
        const FF = Array.from(uF);
        IF > 0 && IF + sF.length + FF.length > KF && AF(), cF[cF.length - 1] += sF, IF += sF.length, sF = "";
        for (const sF of FF) IF >= KF && AF(), cF[cF.length - 1] += sF, IF++
      }
      return cF[cF.length - 1] += sF, cF
    }
  },
  38905: (FF, cF, IF) => {
    IF.d(cF, {
      C: () => BF,
      E: () => JF,
      H: () => VF,
      d: () => sF,
      e: () => QF,
      g: () => uF,
      h: () => YF,
      k: () => SF,
      n: () => kF,
      r: () => tF,
      s: () => AF,
      u: () => rF,
      v: () => GF,
      y: () => zF
    });
    var KF = IF(2240);
    const sF = [{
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

    function AF(FF) {
      return (0, KF.t)(FF.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function uF(FF, cF) {
      const {
        numLines: IF,
        charsPerLine: KF
      } = sF[cF];
      return RF(FF, IF, KF, !1)
    }
    const iF = 7 / 8,
      bF = .25,
      oF = 8;

    function rF(FF, cF) {
      return {
        width: Math.min(FF, oF) - 2 * bF,
        height: Math.min(cF, oF) - 2 * bF
      }
    }

    function GF(FF, cF, IF) {
      const KF = rF(FF, cF),
        {
          numLines: AF,
          charsPerLine: uF
        } = sF[IF];
      return {
        numLines: Math.max(1, Math.floor(AF / iF * KF.height)),
        charsPerLine: Math.max(1, Math.floor(uF * KF.width))
      }
    }

    function kF(FF, cF, IF, KF) {
      const {
        numLines: sF,
        charsPerLine: AF
      } = GF(IF, KF, cF);
      return RF(FF, sF, AF, !1)
    }
    const QF = 32e3;

    function YF(FF) {
      return FF.slice(0, QF)
    }
    const zF = 512e3,
      BF = 64,
      JF = zF;

    function SF(FF, cF) {
      const IF = Math.max(0, JF - cF),
        KF = Math.min(zF, IF);
      return FF.slice(0, KF)
    }
    const VF = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      ui: {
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

    function tF(FF, cF) {
      const {
        numLines: IF,
        charsPerLine: KF
      } = VF[cF];
      return RF(FF, IF, KF, !1)
    }

    function RF(FF, cF, IF, KF, sF) {
      (sF || KF) && (FF = FF.slice(0, null !== sF && void 0 !== sF ? sF : cF * IF));
      const AF = FF.split("\n");
      if (AF.length > cF && AF.splice(cF, AF.length - cF), !KF)
        for (let uF = 0; uF < AF.length; uF++) {
          const FF = AF[uF];
          FF.length > IF && (AF[uF] = FF.substring(0, IF), AF.length < cF && AF.splice(uF + 1, 0, FF.substring(IF)))
        }
      return AF.join("\n")
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);