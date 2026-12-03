export const id = 102;
export const ids = [102];
export const modules = {
  39063: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI
    });
    var WI = sI(1498);

    function QI(II) {
      const RI = /(\d*\.?\d+)px/.exec(II);
      return RI ? Number(RI[1]) : null
    }

    function TI(II) {
      return II.split(/[\s,]+/).pop()
    }
    let eI = !1;
    const gI = {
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
      drawText: function(II, RI, WI, gI, MI, OI) {
        if (MI <= 0 || OI <= 0 || this.fontSize <= 0) return {
          height: 0
        };
        const {
          fontStyle: lI,
          fontVariant: AI,
          fontWeight: cI,
          fontSize: zI,
          font: JI
        } = this, qI = [lI, AI, cI, `${zI}px`, JI].filter(Boolean).join(" "), XI = [
          [cI, `${zI}px`, TI(JI)].filter(Boolean).join(" "), `${zI}px sans-serif`
        ], wI = II.font, EI = function(II, RI, sI) {
          for (const WI of RI) {
            II.font = WI;
            const RI = QI(II.font),
              eI = TI(WI);
            if (null !== RI && Math.abs(RI - sI) <= .5 && II.font.toLowerCase().includes(eI.toLowerCase())) return WI
          }
          return null
        }(II, [qI, ...XI], zI);
        EI !== qI && function(II, RI, WI) {
          eI || (eI = !0, Promise.resolve().then((() => sI(1611))).then((sI => {
            let {
              rq: QI
            } = sI;
            QI(new Error("A canvas didn't take canvasTxt's font"), {
              font: II,
              gA: RI,
              drawnWith: null !== WI && void 0 !== WI ? WI : "the kept font, scaled"
            })
          })).catch((() => {})))
        }(qI, wI, EI);
        const kI = QI(II.font);
        if (null === EI && null !== kI && kI > 0) {
          const sI = zI / kI;
          II.save();
          try {
            return II.scale(sI, sI), {
              height: this.drawLines(II, RI, WI / sI, gI / sI, MI / sI, OI / sI, kI).height * sI
            }
          } finally {
            II.restore()
          }
        }
        return this.drawLines(II, RI, WI, gI, MI, OI, zI)
      },
      drawLines: function(II, RI, sI, QI, TI, eI, gI) {
        const MI = sI + TI,
          OI = QI + eI;
        let lI, AI = QI + eI / 2 + gI / 2;
        "right" === this.align ? (lI = MI, II.textAlign = "right") : "left" === this.align ? (lI = sI, II.textAlign = "left") : (lI = sI + TI / 2, II.textAlign = "center");
        for (const WI of RI) {
          II.measureText(WI).width >= TI && (RI = RI.replace(WI, ""))
        }
        RI = (0, WI.U)(RI);
        const cI = [],
          zI = RI.split("\n"),
          JI = this.justify ? II.measureText("\u200a").width : 0;
        zI.forEach((RI => {
          let sI = II.measureText(RI).width;
          if (sI <= TI) cI.push(RI);
          else {
            let WI = RI;
            const QI = TI;
            let eI, gI, MI;
            for (sI = II.measureText(WI).width; sI > QI;) {
              for (eI = 0, gI = 0, MI = ""; gI < QI;) eI++, MI = WI.substr(0, eI), gI = II.measureText(MI).width;
              eI--, MI = MI.substr(0, eI);
              const RI = eI;
              if (" " !== WI.substr(eI, 1)) {
                for (;
                  " " !== WI.substr(eI, 1) && 0 !== eI;) eI--;
                0 === eI && (eI = RI), MI = WI.substr(0, eI)
              }
              MI = this.justify ? this.justifyLine(II, MI, JI, "\u200a", TI) : MI, WI = WI.substr(eI), sI = II.measureText(WI).width, cI.push(MI)
            }
            sI > 0 && cI.push(WI)
          }
        }));
        const qI = this.lineHeight ? this.lineHeight : this.getTextHeight(II, RI),
          XI = qI * (cI.length - 1),
          wI = XI / 2;
        let EI = QI;
        "top" === this.vAlign ? AI = QI + gI : "bottom" === this.vAlign ? (AI = OI - XI, EI = OI) : (EI = QI + eI / 2, AI -= wI), cI.forEach((RI => {
          RI = RI.trim(), II.fillText(RI, lI, AI), AI += qI
        })), this.debug && (II.lineWidth = 3, II.strokeStyle = "#00909e", II.strokeRect(sI, QI, TI, eI), II.lineWidth = 2, II.strokeStyle = "#f6d743", II.beginPath(), II.moveTo(lI, QI), II.lineTo(lI, OI), II.stroke(), II.strokeStyle = "#ff6363", II.beginPath(), II.moveTo(sI, EI), II.lineTo(MI, EI), II.stroke());
        return {
          height: XI + qI
        }
      },
      getTextHeight: function(II, RI) {
        const sI = II.textBaseline;
        II.textBaseline = "bottom";
        const {
          actualBoundingBoxAscent: WI
        } = II.measureText(RI);
        return II.textBaseline = sI, WI
      },
      justifyLine: function(II, RI, sI, WI, QI) {
        const TI = RI.trim(),
          eI = II.measureText(TI).width,
          gI = TI.split(/\s+/).length - 1,
          MI = Math.floor((QI - eI) / sI);
        if (gI <= 0 || MI <= 0) return TI;
        const OI = Math.floor(MI / gI);
        let lI = MI - gI * OI,
          AI = [];
        for (let cI = 0; cI < OI; cI++) AI.push(WI);
        AI = AI.join("");
        return TI.replace(/\s+/g, (II => {
          const RI = lI > 0 ? AI + WI : AI;
          return lI--, II + RI
        }))
      }
    }
  },
  6326: (II, RI, sI) => {
    sI.d(RI, {
      b: () => qI,
      f: () => JI,
      j: () => cI,
      l: () => lI,
      m: () => AI
    });
    var WI = sI(3432),
      QI = sI(421);
    const TI = 1024,
      eI = 1536,
      gI = 2 * WI.m + 1,
      MI = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      OI = 1.5;

    function lI(II, RI, sI) {
      if ("string" !== typeof II) return RI;
      try {
        const sI = JSON.parse(II);
        return sI && "object" === typeof sI ? sI : RI
      } catch (WI) {
        return void 0 !== sI && console.error(`Couldn't parse ${sI}`, WI), RI
      }
    }

    function AI(II) {
      return lI(II, null, "a leaderboard's rows")
    }

    function cI(II, RI) {
      var sI, WI;
      return null !== RI && void 0 !== RI ? RI : {
        status: null !== (sI = II.status) && void 0 !== sI ? sI : "loading",
        entries: null !== (WI = II.entries) && void 0 !== WI ? WI : []
      }
    }

    function zI(II, RI) {
      return "number" === typeof II && Number.isFinite(II) && II > 0 ? II : RI
    }

    function JI(II, RI) {
      const sI = zI(II.size, 1);
      let WI = zI(II.width, zI(2.5 * sI, 2.5)),
        QI = zI(II.height, zI(3.75 * sI, 3.75));
      Number.isFinite(TI * QI / WI) && Number.isFinite(eI * WI / QI) || (WI = 2.5, QI = 3.75);
      const gI = QI / WI,
        MI = Math.max(1, Math.min(TI, RI / gI));
      return {
        width: WI,
        height: QI,
        layoutWidth: Math.max(TI, eI / gI),
        layoutHeight: Math.max(eI, TI * gI),
        pixelWidth: Math.round(MI),
        pixelHeight: Math.round(Math.max(1, Math.min(RI, MI * gI)))
      }
    }

    function qI(II, RI, sI, eI, lI, AI) {
      II.setTransform(1, 0, 0, 1, 0, 0), II.fillStyle = QI.L.defaultNameTagBackground, II.fillRect(0, 0, RI, sI), II.scale(RI / eI.layoutWidth, sI / eI.layoutHeight), II.translate((eI.layoutWidth - TI) / 2, 0),
        function(II, RI, sI, TI) {
          var eI, lI, AI, cI;
          const {
            top: zI,
            around: JI,
            showPlayerText: qI,
            localPlayerDbId: EI
          } = sI, {
            whiteUiText: kI,
            grayUiText: bI,
            yellowUiText: xI
          } = QI.L;
          II.textBaseline = "middle";
          const SI = function(RI, sI, WI, QI, TI, eI) {
              let gI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              II.font = `bold ${QI}px 'Jetbrains Mono', monospace`, II.fillStyle = TI, II.textAlign = gI;
              let MI = RI.replace(/[\r\n\t]/g, " ");
              if (II.measureText(MI).width > eI) {
                for (; MI.length > 0 && II.measureText(`${MI}\u2026`).width > eI;) MI = MI.slice(0, -1);
                MI += "\u2026"
              }
              II.fillText(MI, sI, WI)
            },
            HI = RI => {
              II.fillStyle = kI, II.globalAlpha = .15, II.fillRect(24, RI, 976, 2), II.globalAlpha = 1
            },
            pI = null === EI ? null : (0, QI.Kc)(EI),
            vI = II => null !== pI && II.playerHash === pI,
            KI = XI(zI.entries, WI.q),
            rI = "ready" === zI.status && KI.length > 0,
            dI = null === JI ? [] : XI(JI.entries, gI),
            jI = KI.some(vI),
            nI = null === JI ? null : function(II) {
              const RI = II;
              if (!RI || !Number.isFinite(RI.rank) || !Number.isFinite(RI.tied) || !Number.isFinite(RI.total)) return null;
              return RI
            }(JI.standing),
            ZI = dI.find(vI),
            LI = KI.find(vI),
            CI = null === nI || void 0 === ZI ? null : {
              value: ZI.value,
              rank: nI.rank
            },
            FI = wI(KI, void 0 === LI || LI.value === (null === CI || void 0 === CI ? void 0 : CI.value) ? CI : null),
            iI = wI(dI, CI),
            mI = (II, RI) => {
              const sI = II.findIndex(vI);
              return sI >= 0 ? RI[sI] : null
            },
            VI = null !== (eI = null !== (lI = null === nI || void 0 === nI ? void 0 : nI.rank) && void 0 !== lI ? lI : mI(dI, iI)) && void 0 !== eI ? eI : mI(KI, FI);
          II.font = "bold 34px 'Jetbrains Mono', monospace";
          const DI = [...rI ? FI : [], ...jI ? [] : iI],
            BI = Math.min(280, Math.max(0, ...DI.map((RI => II.measureText(MI.format(RI)).width)))),
            tI = BI <= 80,
            fI = tI ? 80 : 32 + BI,
            YI = tI ? 148 : fI + 28,
            UI = 660 - YI;
          SI(`TOP ${WI.q}  /  ALL TIME`, 24, 52, 28, bI, 976), SI(qI ? String(null !== (AI = RI.title) && void 0 !== AI ? AI : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, kI, 976), SI("RANK", 32, 174, 28, bI, YI - 40), SI("PLAYER", YI, 174, 28, bI, UI), SI(qI ? String(null !== (cI = RI.scoreLabel) && void 0 !== cI ? cI : "Score").slice(0, 24) : "Score", 992, 174, 28, bI, 304, "right"), HI(202);
          const GI = (TI - 232) / (WI.q + OI + gI),
            uI = 208 + WI.q * GI,
            NI = uI + OI * GI,
            aI = (RI, sI, WI, QI) => {
              const TI = vI(RI);
              II.fillStyle = TI ? xI : kI, II.globalAlpha = TI ? .15 : QI ? .035 : 0, II.fillRect(24, WI - GI / 2 + 1, 976, GI - 2), II.globalAlpha = 1;
              const eI = TI ? xI : kI;
              SI(MI.format(sI), fI, WI, 34, eI, tI ? 80 : BI, tI ? "center" : "right"), SI(qI ? String(RI.name).slice(0, 64) : "Player", YI, WI, 34, eI, UI);
              const gI = MI.format(RI.value);
              SI(II.measureText(gI).width > 304 ? RI.value.toExponential(6) : gI, 992, WI, 34, eI, 304, "right")
            };
          if (rI)
            for (const [WI, QI] of KI.entries()) aI(QI, FI[WI], 208 + (WI + .5) * GI, WI % 2 === 0);
          else {
            const II = "error" === zI.status,
              RI = II ? "Couldn't load leaderboard" : "ready" === zI.status ? "No scores yet" : "Loading leaderboard\u2026",
              sI = II ? "Trying again shortly" : "ready" === zI.status ? "Be the first on the board!" : "Fetching the top players",
              WI = (208 + uI) / 2;
            SI(RI, 512, WI - 28, 40, II ? QI.L.redUiText : kI, 960, "center"), SI(sI, 512, WI + 27, 30, bI, 960, "center")
          }
          const oI = uI + OI * GI / 2;
          if (null === VI) HI(oI);
          else {
            const RI = null === nI ? 0 : nI.tied - 1,
              sI = `YOUR RANK #${MI.format(VI)}${null===nI?"":` of ${MI.format(nI.total)}`}`;
            II.font = "bold 36px 'Jetbrains Mono', monospace";
            const WI = Math.max(20, Math.min(36, Math.floor(34560 / II.measureText(sI).width)));
            SI(sI, 512, oI - (RI > 0 ? 15 : 0), WI, xI, 960, "center"), RI > 0 && SI(`Tied with ${MI.format(RI)} other${1===RI?"":"s"}`, 512, oI + 24, 24, bI, 960, "center")
          }
          if (null === JI) return;
          const PI = NI + gI * GI / 2;
          if (jI) SI(`You're in the top ${WI.q}!`, 512, PI, 40, xI, 960, "center");
          else if (0 === dI.length) SI("You're not on this board yet", 512, PI, 34, bI, 960, "center");
          else
            for (const [WI, QI] of dI.entries()) aI(QI, iI[WI], NI + (WI + .5) * GI, WI % 2 === 0)
        }(II, lI, AI, eI.layoutHeight)
    }

    function XI(II, RI) {
      return Array.isArray(II) ? II.slice(0, RI).filter((II => II && Number.isFinite(II.rank) && Number.isFinite(II.value))) : []
    }

    function wI(II, RI) {
      const sI = [];
      let WI = !1;
      return II.forEach(((QI, TI) => {
        if (null !== RI && QI.value === RI.value) return void sI.push(RI.rank);
        const eI = TI > 0 && QI.value === II[TI - 1].value;
        eI || (WI = 0 === TI && 1 !== QI.rank), sI.push(eI && !WI ? sI[TI - 1] : QI.rank)
      })), sI
    }
  },
  38991: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      e: () => TI
    });
    const WI = 32;

    function QI(II) {
      return Array.from(II).length
    }

    function TI(II) {
      const RI = [""];
      let sI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        QI = "";
      const TI = () => {
        RI.push(""), sI = 0, QI = ""
      };
      for (const eI of II.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(eI)) TI();
        else if (/^\s+$/.test(eI)) QI += eI;
      else if (eI.length > 0) {
        const II = Array.from(eI);
        sI > 0 && sI + QI.length + II.length > WI && TI(), RI[RI.length - 1] += QI, sI += QI.length, QI = "";
        for (const QI of II) sI >= WI && TI(), RI[RI.length - 1] += QI, sI++
      }
      return RI[RI.length - 1] += QI, RI
    }
  },
  39070: (II, RI, sI) => {
    sI.d(RI, {
      B: () => qI,
      E: () => XI,
      I: () => wI,
      K: () => kI,
      e: () => QI,
      i: () => zI,
      k: () => eI,
      m: () => JI,
      n: () => EI,
      q: () => cI,
      t: () => bI,
      v: () => TI,
      w: () => lI,
      y: () => AI
    });
    var WI = sI(2399);
    const QI = [{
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

    function TI(II) {
      return (0, WI.s)(II.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function eI(II, RI) {
      const {
        numLines: sI,
        charsPerLine: WI
      } = QI[RI];
      return xI(II, sI, WI, !1)
    }
    const gI = 7 / 8,
      MI = .25,
      OI = 8;

    function lI(II, RI) {
      return {
        width: Math.min(II, OI) - 2 * MI,
        height: Math.min(RI, OI) - 2 * MI
      }
    }

    function AI(II, RI, sI) {
      const WI = lI(II, RI),
        {
          numLines: TI,
          charsPerLine: eI
        } = QI[sI];
      return {
        numLines: Math.max(1, Math.floor(TI / gI * WI.height)),
        charsPerLine: Math.max(1, Math.floor(eI * WI.width))
      }
    }

    function cI(II, RI, sI, WI) {
      const {
        numLines: QI,
        charsPerLine: TI
      } = AI(sI, WI, RI);
      return xI(II, QI, TI, !1)
    }
    const zI = 32e3;

    function JI(II) {
      return II.slice(0, zI)
    }
    const qI = 512e3,
      XI = 64,
      wI = qI;

    function EI(II, RI) {
      const sI = Math.max(0, wI - RI),
        WI = Math.min(qI, sI);
      return II.slice(0, WI)
    }
    const kI = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      HO: {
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

    function bI(II, RI) {
      const {
        numLines: sI,
        charsPerLine: WI
      } = kI[RI];
      return xI(II, sI, WI, !1)
    }

    function xI(II, RI, sI, WI, QI) {
      (QI || WI) && (II = II.slice(0, null !== QI && void 0 !== QI ? QI : RI * sI));
      const TI = II.split("\n");
      if (TI.length > RI && TI.splice(RI, TI.length - RI), !WI)
        for (let eI = 0; eI < TI.length; eI++) {
          const II = TI[eI];
          II.length > sI && (TI[eI] = II.substring(0, sI), TI.length < RI && TI.splice(eI + 1, 0, II.substring(sI)))
        }
      return TI.join("\n")
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);