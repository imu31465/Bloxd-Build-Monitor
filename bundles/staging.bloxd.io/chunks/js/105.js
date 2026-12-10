export const id = 105;
export const ids = [105];
export const modules = {
  39868: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN
    });
    var tN = eN(423);

    function ON(NN) {
      const nN = /(\d*\.?\d+)px/.exec(NN);
      return nN ? Number(nN[1]) : null
    }

    function VN(NN) {
      return NN.split(/[\s,]+/).pop()
    }
    let uN = !1;
    const KN = {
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
      drawText: function(NN, nN, tN, KN, HN, FN) {
        if (HN <= 0 || FN <= 0 || this.fontSize <= 0) return {
          height: 0
        };
        const {
          fontStyle: fN,
          fontVariant: rN,
          fontWeight: dN,
          fontSize: LN,
          font: BN
        } = this, jN = [fN, rN, dN, `${LN}px`, BN].filter(Boolean).join(" "), TN = [
          [dN, `${LN}px`, VN(BN)].filter(Boolean).join(" "), `${LN}px sans-serif`
        ], hN = NN.font, RN = function(NN, nN, eN) {
          for (const tN of nN) {
            NN.font = tN;
            const nN = ON(NN.font),
              uN = VN(tN);
            if (null !== nN && Math.abs(nN - eN) <= .5 && NN.font.toLowerCase().includes(uN.toLowerCase())) return tN
          }
          return null
        }(NN, [jN, ...TN], LN);
        RN !== jN && function(NN, nN, tN) {
          uN || (uN = !0, Promise.resolve().then((() => eN(1546))).then((eN => {
            let {
              Qj: ON
            } = eN;
            ON(new Error("A canvas didn't take canvasTxt's font"), {
              font: NN,
              jr: nN,
              drawnWith: null !== tN && void 0 !== tN ? tN : "the kept font, scaled"
            })
          })).catch((() => {})))
        }(jN, hN, RN);
        const XN = ON(NN.font);
        if (null === RN && null !== XN && XN > 0) {
          const eN = LN / XN;
          NN.save();
          try {
            return NN.scale(eN, eN), {
              height: this.drawLines(NN, nN, tN / eN, KN / eN, HN / eN, FN / eN, XN).height * eN
            }
          } finally {
            NN.restore()
          }
        }
        return this.drawLines(NN, nN, tN, KN, HN, FN, LN)
      },
      drawLines: function(NN, nN, eN, ON, VN, uN, KN) {
        const HN = eN + VN,
          FN = ON + uN;
        let fN, rN = ON + uN / 2 + KN / 2;
        "right" === this.align ? (fN = HN, NN.textAlign = "right") : "left" === this.align ? (fN = eN, NN.textAlign = "left") : (fN = eN + VN / 2, NN.textAlign = "center");
        for (const tN of nN) {
          NN.measureText(tN).width >= VN && (nN = nN.replace(tN, ""))
        }
        nN = (0, tN.J)(nN);
        const dN = [],
          LN = nN.split("\n"),
          BN = this.justify ? NN.measureText("\u200a").width : 0;
        LN.forEach((nN => {
          let eN = NN.measureText(nN).width;
          if (eN <= VN) dN.push(nN);
          else {
            let tN = nN;
            const ON = VN;
            let uN, KN, HN;
            for (eN = NN.measureText(tN).width; eN > ON;) {
              for (uN = 0, KN = 0, HN = ""; KN < ON;) uN++, HN = tN.substr(0, uN), KN = NN.measureText(HN).width;
              uN--, HN = HN.substr(0, uN);
              const nN = uN;
              if (" " !== tN.substr(uN, 1)) {
                for (;
                  " " !== tN.substr(uN, 1) && 0 !== uN;) uN--;
                0 === uN && (uN = nN), HN = tN.substr(0, uN)
              }
              HN = this.justify ? this.justifyLine(NN, HN, BN, "\u200a", VN) : HN, tN = tN.substr(uN), eN = NN.measureText(tN).width, dN.push(HN)
            }
            eN > 0 && dN.push(tN)
          }
        }));
        const jN = this.lineHeight ? this.lineHeight : this.getTextHeight(NN, nN),
          TN = jN * (dN.length - 1),
          hN = TN / 2;
        let RN = ON;
        "top" === this.vAlign ? rN = ON + KN : "bottom" === this.vAlign ? (rN = FN - TN, RN = FN) : (RN = ON + uN / 2, rN -= hN), dN.forEach((nN => {
          nN = nN.trim(), NN.fillText(nN, fN, rN), rN += jN
        })), this.debug && (NN.lineWidth = 3, NN.strokeStyle = "#00909e", NN.strokeRect(eN, ON, VN, uN), NN.lineWidth = 2, NN.strokeStyle = "#f6d743", NN.beginPath(), NN.moveTo(fN, ON), NN.lineTo(fN, FN), NN.stroke(), NN.strokeStyle = "#ff6363", NN.beginPath(), NN.moveTo(eN, RN), NN.lineTo(HN, RN), NN.stroke());
        return {
          height: TN + jN
        }
      },
      getTextHeight: function(NN, nN) {
        const eN = NN.textBaseline;
        NN.textBaseline = "bottom";
        const {
          actualBoundingBoxAscent: tN
        } = NN.measureText(nN);
        return NN.textBaseline = eN, tN
      },
      justifyLine: function(NN, nN, eN, tN, ON) {
        const VN = nN.trim(),
          uN = NN.measureText(VN).width,
          KN = VN.split(/\s+/).length - 1,
          HN = Math.floor((ON - uN) / eN);
        if (KN <= 0 || HN <= 0) return VN;
        const FN = Math.floor(HN / KN);
        let fN = HN - KN * FN,
          rN = [];
        for (let dN = 0; dN < FN; dN++) rN.push(tN);
        rN = rN.join("");
        return VN.replace(/\s+/g, (NN => {
          const nN = fN > 0 ? rN + tN : rN;
          return fN--, NN + nN
        }))
      }
    }
  },
  7106: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => jN,
      g: () => BN,
      k: () => dN,
      n: () => fN,
      q: () => rN
    });
    var tN = eN(3723),
      ON = eN(448);
    const VN = 1024,
      uN = 1536,
      KN = 2 * tN.k + 1,
      HN = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      FN = 1.5;

    function fN(NN, nN, eN) {
      if ("string" !== typeof NN) return nN;
      try {
        const eN = JSON.parse(NN);
        return eN && "object" === typeof eN ? eN : nN
      } catch (tN) {
        return void 0 !== eN && console.error(`Couldn't parse ${eN}`, tN), nN
      }
    }

    function rN(NN) {
      return fN(NN, null, "a leaderboard's rows")
    }

    function dN(NN, nN) {
      var eN, tN;
      return null !== nN && void 0 !== nN ? nN : {
        status: null !== (eN = NN.status) && void 0 !== eN ? eN : "loading",
        entries: null !== (tN = NN.entries) && void 0 !== tN ? tN : []
      }
    }

    function LN(NN, nN) {
      return "number" === typeof NN && Number.isFinite(NN) && NN > 0 ? NN : nN
    }

    function BN(NN, nN) {
      const eN = LN(NN.size, 1);
      let tN = LN(NN.width, LN(2.5 * eN, 2.5)),
        ON = LN(NN.height, LN(3.75 * eN, 3.75));
      Number.isFinite(VN * ON / tN) && Number.isFinite(uN * tN / ON) || (tN = 2.5, ON = 3.75);
      const KN = ON / tN,
        HN = Math.max(1, Math.min(VN, nN / KN));
      return {
        width: tN,
        height: ON,
        layoutWidth: Math.max(VN, uN / KN),
        layoutHeight: Math.max(uN, VN * KN),
        pixelWidth: Math.round(HN),
        pixelHeight: Math.round(Math.max(1, Math.min(nN, HN * KN)))
      }
    }

    function jN(NN, nN, eN, uN, fN, rN) {
      NN.setTransform(1, 0, 0, 1, 0, 0), NN.fillStyle = ON.S.defaultNameTagBackground, NN.fillRect(0, 0, nN, eN), NN.scale(nN / uN.layoutWidth, eN / uN.layoutHeight), NN.translate((uN.layoutWidth - VN) / 2, 0),
        function(NN, nN, eN, VN) {
          var uN, fN, rN, dN;
          const {
            top: LN,
            around: BN,
            showPlayerText: jN,
            localPlayerDbId: RN
          } = eN, {
            whiteUiText: XN,
            grayUiText: YN,
            yellowUiText: gN
          } = ON.S;
          NN.textBaseline = "middle";
          const JN = function(nN, eN, tN, ON, VN, uN) {
              let KN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              NN.font = `bold ${ON}px 'Jetbrains Mono', monospace`, NN.fillStyle = VN, NN.textAlign = KN;
              let HN = nN.replace(/[\r\n\t]/g, " ");
              if (NN.measureText(HN).width > uN) {
                for (; HN.length > 0 && NN.measureText(`${HN}\u2026`).width > uN;) HN = HN.slice(0, -1);
                HN += "\u2026"
              }
              NN.fillText(HN, eN, tN)
            },
            iN = nN => {
              NN.fillStyle = XN, NN.globalAlpha = .15, NN.fillRect(24, nN, 976, 2), NN.globalAlpha = 1
            },
            wN = null === RN ? null : (0, ON.Tc)(RN),
            ZN = NN => null !== wN && NN.playerHash === wN,
            bN = TN(LN.entries, tN.l),
            GN = "ready" === LN.status && bN.length > 0,
            sN = null === BN ? [] : TN(BN.entries, KN),
            cN = bN.some(ZN),
            oN = null === BN ? null : function(NN) {
              const nN = NN;
              if (!nN || !Number.isFinite(nN.rank) || !Number.isFinite(nN.tied) || !Number.isFinite(nN.total)) return null;
              return nN
            }(BN.standing),
            yN = sN.find(ZN),
            CN = bN.find(ZN),
            MN = null === oN || void 0 === yN ? null : {
              value: yN.value,
              rank: oN.rank
            },
            DN = hN(bN, void 0 === CN || CN.value === (null === MN || void 0 === MN ? void 0 : MN.value) ? MN : null),
            pN = hN(sN, MN),
            vN = (NN, nN) => {
              const eN = NN.findIndex(ZN);
              return eN >= 0 ? nN[eN] : null
            },
            IN = null !== (uN = null !== (fN = null === oN || void 0 === oN ? void 0 : oN.rank) && void 0 !== fN ? fN : vN(sN, pN)) && void 0 !== uN ? uN : vN(bN, DN);
          NN.font = "bold 34px 'Jetbrains Mono', monospace";
          const SN = [...GN ? DN : [], ...cN ? [] : pN],
            kN = Math.min(280, Math.max(0, ...SN.map((nN => NN.measureText(HN.format(nN)).width)))),
            UN = kN <= 80,
            QN = UN ? 80 : 32 + kN,
            lN = UN ? 148 : QN + 28,
            xN = 660 - lN;
          JN(`TOP ${tN.l}  /  ALL TIME`, 24, 52, 28, YN, 976), JN(jN ? String(null !== (rN = nN.title) && void 0 !== rN ? rN : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, XN, 976), JN("RANK", 32, 174, 28, YN, lN - 40), JN("PLAYER", lN, 174, 28, YN, xN), JN(jN ? String(null !== (dN = nN.scoreLabel) && void 0 !== dN ? dN : "Score").slice(0, 24) : "Score", 992, 174, 28, YN, 304, "right"), iN(202);
          const aN = (VN - 232) / (tN.l + FN + KN),
            PN = 208 + tN.l * aN,
            EN = PN + FN * aN,
            mN = (nN, eN, tN, ON) => {
              const VN = ZN(nN);
              NN.fillStyle = VN ? gN : XN, NN.globalAlpha = VN ? .15 : ON ? .035 : 0, NN.fillRect(24, tN - aN / 2 + 1, 976, aN - 2), NN.globalAlpha = 1;
              const uN = VN ? gN : XN;
              JN(HN.format(eN), QN, tN, 34, uN, UN ? 80 : kN, UN ? "center" : "right"), JN(jN ? String(nN.name).slice(0, 64) : "Player", lN, tN, 34, uN, xN);
              const KN = HN.format(nN.value);
              JN(NN.measureText(KN).width > 304 ? nN.value.toExponential(6) : KN, 992, tN, 34, uN, 304, "right")
            };
          if (GN)
            for (const [tN, ON] of bN.entries()) mN(ON, DN[tN], 208 + (tN + .5) * aN, tN % 2 === 0);
          else {
            const NN = "error" === LN.status,
              nN = NN ? "Couldn't load leaderboard" : "ready" === LN.status ? "No scores yet" : "Loading leaderboard\u2026",
              eN = NN ? "Trying again shortly" : "ready" === LN.status ? "Be the first on the board!" : "Fetching the top players",
              tN = (208 + PN) / 2;
            JN(nN, 512, tN - 28, 40, NN ? ON.S.redUiText : XN, 960, "center"), JN(eN, 512, tN + 27, 30, YN, 960, "center")
          }
          const WN = PN + FN * aN / 2;
          if (null === IN) iN(WN);
          else {
            const nN = null === oN ? 0 : oN.tied - 1,
              eN = `YOUR RANK #${HN.format(IN)}${null===oN?"":` of ${HN.format(oN.total)}`}`;
            NN.font = "bold 36px 'Jetbrains Mono', monospace";
            const tN = Math.max(20, Math.min(36, Math.floor(34560 / NN.measureText(eN).width)));
            JN(eN, 512, WN - (nN > 0 ? 15 : 0), tN, gN, 960, "center"), nN > 0 && JN(`Tied with ${HN.format(nN)} other${1===nN?"":"s"}`, 512, WN + 24, 24, YN, 960, "center")
          }
          if (null === BN) return;
          const zN = EN + KN * aN / 2;
          if (cN) JN(`You're in the top ${tN.l}!`, 512, zN, 40, gN, 960, "center");
          else if (0 === sN.length) JN("You're not on this board yet", 512, zN, 34, YN, 960, "center");
          else
            for (const [tN, ON] of sN.entries()) mN(ON, pN[tN], EN + (tN + .5) * aN, tN % 2 === 0)
        }(NN, fN, rN, uN.layoutHeight)
    }

    function TN(NN, nN) {
      return Array.isArray(NN) ? NN.slice(0, nN).filter((NN => NN && Number.isFinite(NN.rank) && Number.isFinite(NN.value))) : []
    }

    function hN(NN, nN) {
      const eN = [];
      let tN = !1;
      return NN.forEach(((ON, VN) => {
        if (null !== nN && ON.value === nN.value) return void eN.push(nN.rank);
        const uN = VN > 0 && ON.value === NN[VN - 1].value;
        uN || (tN = 0 === VN && 1 !== ON.rank), eN.push(uN && !tN ? eN[VN - 1] : ON.rank)
      })), eN
    }
  },
  39786: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON,
      g: () => VN
    });
    const tN = 32;

    function ON(NN) {
      return Array.from(NN).length
    }

    function VN(NN) {
      const nN = [""];
      let eN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        ON = "";
      const VN = () => {
        nN.push(""), eN = 0, ON = ""
      };
      for (const uN of NN.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(uN)) VN();
        else if (/^\s+$/.test(uN)) ON += uN;
      else if (uN.length > 0) {
        const NN = Array.from(uN);
        eN > 0 && eN + ON.length + NN.length > tN && VN(), nN[nN.length - 1] += ON, eN += ON.length, ON = "";
        for (const ON of NN) eN >= tN && VN(), nN[nN.length - 1] += ON, eN++
      }
      return nN[nN.length - 1] += ON, nN
    }
  },
  39877: (NN, nN, eN) => {
    eN.d(nN, {
      A: () => TN,
      E: () => hN,
      F: () => XN,
      b: () => ON,
      d: () => LN,
      e: () => uN,
      i: () => BN,
      j: () => RN,
      m: () => dN,
      p: () => YN,
      q: () => VN,
      r: () => fN,
      t: () => rN,
      x: () => jN
    });
    var tN = eN(2378);
    const ON = [{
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

    function VN(NN) {
      return (0, tN.s)(NN.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function uN(NN, nN) {
      const {
        numLines: eN,
        charsPerLine: tN
      } = ON[nN];
      return gN(NN, eN, tN, !1)
    }
    const KN = 7 / 8,
      HN = .25,
      FN = 8;

    function fN(NN, nN) {
      return {
        width: Math.min(NN, FN) - 2 * HN,
        height: Math.min(nN, FN) - 2 * HN
      }
    }

    function rN(NN, nN, eN) {
      const tN = fN(NN, nN),
        {
          numLines: VN,
          charsPerLine: uN
        } = ON[eN];
      return {
        numLines: Math.max(1, Math.floor(VN / KN * tN.height)),
        charsPerLine: Math.max(1, Math.floor(uN * tN.width))
      }
    }

    function dN(NN, nN, eN, tN) {
      const {
        numLines: ON,
        charsPerLine: VN
      } = rN(eN, tN, nN);
      return gN(NN, ON, VN, !1)
    }
    const LN = 32e3;

    function BN(NN) {
      return NN.slice(0, LN)
    }
    const jN = 512e3,
      TN = 64,
      hN = jN;

    function RN(NN, nN) {
      const eN = Math.max(0, hN - nN),
        tN = Math.min(jN, eN);
      return NN.slice(0, tN)
    }
    const XN = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      cu: {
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

    function YN(NN, nN) {
      const {
        numLines: eN,
        charsPerLine: tN
      } = XN[nN];
      return gN(NN, eN, tN, !1)
    }

    function gN(NN, nN, eN, tN, ON) {
      (ON || tN) && (NN = NN.slice(0, null !== ON && void 0 !== ON ? ON : nN * eN));
      const VN = NN.split("\n");
      if (VN.length > nN && VN.splice(nN, VN.length - nN), !tN)
        for (let uN = 0; uN < VN.length; uN++) {
          const NN = VN[uN];
          NN.length > eN && (VN[uN] = NN.substring(0, eN), VN.length < nN && VN.splice(uN + 1, 0, NN.substring(eN)))
        }
      return VN.join("\n")
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);