export const id = 102;
export const ids = [102];
export const modules = {
  39193: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => nU
    });
    var tU = FU(1471);

    function aU(UU) {
      const uU = /(\d*\.?\d+)px/.exec(UU);
      return uU ? Number(uU[1]) : null
    }

    function gU(UU) {
      return UU.split(/[\s,]+/).pop()
    }
    let pU = !1;
    const nU = {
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
      drawText: function(UU, uU, tU, nU, NU, dU) {
        if (NU <= 0 || dU <= 0 || this.fontSize <= 0) return {
          height: 0
        };
        const {
          fontStyle: AU,
          fontVariant: oU,
          fontWeight: WU,
          fontSize: KU,
          font: xU
        } = this, LU = [AU, oU, WU, `${KU}px`, xU].filter(Boolean).join(" "), eU = [
          [WU, `${KU}px`, gU(xU)].filter(Boolean).join(" "), `${KU}px sans-serif`
        ], bU = UU.font, qU = function(UU, uU, FU) {
          for (const tU of uU) {
            UU.font = tU;
            const uU = aU(UU.font),
              pU = gU(tU);
            if (null !== uU && Math.abs(uU - FU) <= .5 && UU.font.toLowerCase().includes(pU.toLowerCase())) return tU
          }
          return null
        }(UU, [LU, ...eU], KU);
        qU !== LU && function(UU, uU, tU) {
          pU || (pU = !0, Promise.resolve().then((() => FU(1583))).then((FU => {
            let {
              OL: aU
            } = FU;
            aU(new Error("A canvas didn't take canvasTxt's font"), {
              font: UU,
              oo: uU,
              drawnWith: null !== tU && void 0 !== tU ? tU : "the kept font, scaled"
            })
          })).catch((() => {})))
        }(LU, bU, qU);
        const CU = aU(UU.font);
        if (null === qU && null !== CU && CU > 0) {
          const FU = KU / CU;
          UU.save();
          try {
            return UU.scale(FU, FU), {
              height: this.drawLines(UU, uU, tU / FU, nU / FU, NU / FU, dU / FU, CU).height * FU
            }
          } finally {
            UU.restore()
          }
        }
        return this.drawLines(UU, uU, tU, nU, NU, dU, KU)
      },
      drawLines: function(UU, uU, FU, aU, gU, pU, nU) {
        const NU = FU + gU,
          dU = aU + pU;
        let AU, oU = aU + pU / 2 + nU / 2;
        "right" === this.align ? (AU = NU, UU.textAlign = "right") : "left" === this.align ? (AU = FU, UU.textAlign = "left") : (AU = FU + gU / 2, UU.textAlign = "center");
        for (const tU of uU) {
          UU.measureText(tU).width >= gU && (uU = uU.replace(tU, ""))
        }
        uU = (0, tU.R)(uU);
        const WU = [],
          KU = uU.split("\n"),
          xU = this.justify ? UU.measureText("\u200a").width : 0;
        KU.forEach((uU => {
          let FU = UU.measureText(uU).width;
          if (FU <= gU) WU.push(uU);
          else {
            let tU = uU;
            const aU = gU;
            let pU, nU, NU;
            for (FU = UU.measureText(tU).width; FU > aU;) {
              for (pU = 0, nU = 0, NU = ""; nU < aU;) pU++, NU = tU.substr(0, pU), nU = UU.measureText(NU).width;
              pU--, NU = NU.substr(0, pU);
              const uU = pU;
              if (" " !== tU.substr(pU, 1)) {
                for (;
                  " " !== tU.substr(pU, 1) && 0 !== pU;) pU--;
                0 === pU && (pU = uU), NU = tU.substr(0, pU)
              }
              NU = this.justify ? this.justifyLine(UU, NU, xU, "\u200a", gU) : NU, tU = tU.substr(pU), FU = UU.measureText(tU).width, WU.push(NU)
            }
            FU > 0 && WU.push(tU)
          }
        }));
        const LU = this.lineHeight ? this.lineHeight : this.getTextHeight(UU, uU),
          eU = LU * (WU.length - 1),
          bU = eU / 2;
        let qU = aU;
        "top" === this.vAlign ? oU = aU + nU : "bottom" === this.vAlign ? (oU = dU - eU, qU = dU) : (qU = aU + pU / 2, oU -= bU), WU.forEach((uU => {
          uU = uU.trim(), UU.fillText(uU, AU, oU), oU += LU
        })), this.debug && (UU.lineWidth = 3, UU.strokeStyle = "#00909e", UU.strokeRect(FU, aU, gU, pU), UU.lineWidth = 2, UU.strokeStyle = "#f6d743", UU.beginPath(), UU.moveTo(AU, aU), UU.lineTo(AU, dU), UU.stroke(), UU.strokeStyle = "#ff6363", UU.beginPath(), UU.moveTo(FU, qU), UU.lineTo(NU, qU), UU.stroke());
        return {
          height: eU + LU
        }
      },
      getTextHeight: function(UU, uU) {
        const FU = UU.textBaseline;
        UU.textBaseline = "bottom";
        const {
          actualBoundingBoxAscent: tU
        } = UU.measureText(uU);
        return UU.textBaseline = FU, tU
      },
      justifyLine: function(UU, uU, FU, tU, aU) {
        const gU = uU.trim(),
          pU = UU.measureText(gU).width,
          nU = gU.split(/\s+/).length - 1,
          NU = Math.floor((aU - pU) / FU);
        if (nU <= 0 || NU <= 0) return gU;
        const dU = Math.floor(NU / nU);
        let AU = NU - nU * dU,
          oU = [];
        for (let WU = 0; WU < dU; WU++) oU.push(tU);
        oU = oU.join("");
        return gU.replace(/\s+/g, (UU => {
          const uU = AU > 0 ? oU + tU : oU;
          return AU--, UU + uU
        }))
      }
    }
  },
  6330: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => LU,
      d: () => xU,
      e: () => WU,
      f: () => AU,
      i: () => oU
    });
    var tU = FU(3436),
      aU = FU(384);
    const gU = 1024,
      pU = 1536,
      nU = 2 * tU.k + 1,
      NU = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      dU = 1.5;

    function AU(UU, uU, FU) {
      if ("string" !== typeof UU) return uU;
      try {
        const FU = JSON.parse(UU);
        return FU && "object" === typeof FU ? FU : uU
      } catch (tU) {
        return void 0 !== FU && console.error(`Couldn't parse ${FU}`, tU), uU
      }
    }

    function oU(UU) {
      return AU(UU, null, "a leaderboard's rows")
    }

    function WU(UU, uU) {
      var FU, tU;
      return null !== uU && void 0 !== uU ? uU : {
        status: null !== (FU = UU.status) && void 0 !== FU ? FU : "loading",
        entries: null !== (tU = UU.entries) && void 0 !== tU ? tU : []
      }
    }

    function KU(UU, uU) {
      return "number" === typeof UU && Number.isFinite(UU) && UU > 0 ? UU : uU
    }

    function xU(UU, uU) {
      const FU = KU(UU.size, 1);
      let tU = KU(UU.width, KU(2.5 * FU, 2.5)),
        aU = KU(UU.height, KU(3.75 * FU, 3.75));
      Number.isFinite(gU * aU / tU) && Number.isFinite(pU * tU / aU) || (tU = 2.5, aU = 3.75);
      const nU = aU / tU,
        NU = Math.max(1, Math.min(gU, uU / nU));
      return {
        width: tU,
        height: aU,
        layoutWidth: Math.max(gU, pU / nU),
        layoutHeight: Math.max(pU, gU * nU),
        pixelWidth: Math.round(NU),
        pixelHeight: Math.round(Math.max(1, Math.min(uU, NU * nU)))
      }
    }

    function LU(UU, uU, FU, pU, AU, oU) {
      UU.setTransform(1, 0, 0, 1, 0, 0), UU.fillStyle = aU.I.defaultNameTagBackground, UU.fillRect(0, 0, uU, FU), UU.scale(uU / pU.layoutWidth, FU / pU.layoutHeight), UU.translate((pU.layoutWidth - gU) / 2, 0),
        function(UU, uU, FU, gU) {
          var pU, AU, oU, WU;
          const {
            top: KU,
            around: xU,
            showPlayerText: LU,
            localPlayerDbId: qU
          } = FU, {
            whiteUiText: CU,
            grayUiText: vU,
            yellowUiText: iU
          } = aU.I;
          UU.textBaseline = "middle";
          const sU = function(uU, FU, tU, aU, gU, pU) {
              let nU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              UU.font = `bold ${aU}px 'Jetbrains Mono', monospace`, UU.fillStyle = gU, UU.textAlign = nU;
              let NU = uU.replace(/[\r\n\t]/g, " ");
              if (UU.measureText(NU).width > pU) {
                for (; NU.length > 0 && UU.measureText(`${NU}\u2026`).width > pU;) NU = NU.slice(0, -1);
                NU += "\u2026"
              }
              UU.fillText(NU, FU, tU)
            },
            GU = uU => {
              UU.fillStyle = CU, UU.globalAlpha = .15, UU.fillRect(24, uU, 976, 2), UU.globalAlpha = 1
            },
            PU = null === qU ? null : (0, aU.yc)(qU),
            hU = UU => null !== PU && UU.playerHash === PU,
            EU = eU(KU.entries, tU.m),
            yU = "ready" === KU.status && EU.length > 0,
            cU = null === xU ? [] : eU(xU.entries, nU),
            zU = EU.some(hU),
            JU = null === xU ? null : function(UU) {
              const uU = UU;
              if (!uU || !Number.isFinite(uU.rank) || !Number.isFinite(uU.tied) || !Number.isFinite(uU.total)) return null;
              return uU
            }(xU.standing),
            SU = cU.find(hU),
            ZU = EU.find(hU),
            jU = null === JU || void 0 === SU ? null : {
              value: SU.value,
              rank: JU.rank
            },
            QU = bU(EU, void 0 === ZU || ZU.value === (null === jU || void 0 === jU ? void 0 : jU.value) ? jU : null),
            rU = bU(cU, jU),
            IU = (UU, uU) => {
              const FU = UU.findIndex(hU);
              return FU >= 0 ? uU[FU] : null
            },
            kU = null !== (pU = null !== (AU = null === JU || void 0 === JU ? void 0 : JU.rank) && void 0 !== AU ? AU : IU(cU, rU)) && void 0 !== pU ? pU : IU(EU, QU);
          UU.font = "bold 34px 'Jetbrains Mono', monospace";
          const BU = [...yU ? QU : [], ...zU ? [] : rU],
            MU = Math.min(280, Math.max(0, ...BU.map((uU => UU.measureText(NU.format(uU)).width)))),
            XU = MU <= 80,
            RU = XU ? 80 : 32 + MU,
            fU = XU ? 148 : RU + 28,
            lU = 660 - fU;
          sU(`TOP ${tU.m}  /  ALL TIME`, 24, 52, 28, vU, 976), sU(LU ? String(null !== (oU = uU.title) && void 0 !== oU ? oU : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, CU, 976), sU("RANK", 32, 174, 28, vU, fU - 40), sU("PLAYER", fU, 174, 28, vU, lU), sU(LU ? String(null !== (WU = uU.scoreLabel) && void 0 !== WU ? WU : "Score").slice(0, 24) : "Score", 992, 174, 28, vU, 304, "right"), GU(202);
          const OU = (gU - 232) / (tU.m + dU + nU),
            TU = 208 + tU.m * OU,
            HU = TU + dU * OU,
            mU = (uU, FU, tU, aU) => {
              const gU = hU(uU);
              UU.fillStyle = gU ? iU : CU, UU.globalAlpha = gU ? .15 : aU ? .035 : 0, UU.fillRect(24, tU - OU / 2 + 1, 976, OU - 2), UU.globalAlpha = 1;
              const pU = gU ? iU : CU;
              sU(NU.format(FU), RU, tU, 34, pU, XU ? 80 : MU, XU ? "center" : "right"), sU(LU ? String(uU.name).slice(0, 64) : "Player", fU, tU, 34, pU, lU);
              const nU = NU.format(uU.value);
              sU(UU.measureText(nU).width > 304 ? uU.value.toExponential(6) : nU, 992, tU, 34, pU, 304, "right")
            };
          if (yU)
            for (const [tU, aU] of EU.entries()) mU(aU, QU[tU], 208 + (tU + .5) * OU, tU % 2 === 0);
          else {
            const UU = "error" === KU.status,
              uU = UU ? "Couldn't load leaderboard" : "ready" === KU.status ? "No scores yet" : "Loading leaderboard\u2026",
              FU = UU ? "Trying again shortly" : "ready" === KU.status ? "Be the first on the board!" : "Fetching the top players",
              tU = (208 + TU) / 2;
            sU(uU, 512, tU - 28, 40, UU ? aU.I.redUiText : CU, 960, "center"), sU(FU, 512, tU + 27, 30, vU, 960, "center")
          }
          const wU = TU + dU * OU / 2;
          if (null === kU) GU(wU);
          else {
            const uU = null === JU ? 0 : JU.tied - 1,
              FU = `YOUR RANK #${NU.format(kU)}${null===JU?"":` of ${NU.format(JU.total)}`}`;
            UU.font = "bold 36px 'Jetbrains Mono', monospace";
            const tU = Math.max(20, Math.min(36, Math.floor(34560 / UU.measureText(FU).width)));
            sU(FU, 512, wU - (uU > 0 ? 15 : 0), tU, iU, 960, "center"), uU > 0 && sU(`Tied with ${NU.format(uU)} other${1===uU?"":"s"}`, 512, wU + 24, 24, vU, 960, "center")
          }
          if (null === xU) return;
          const YU = HU + nU * OU / 2;
          if (zU) sU(`You're in the top ${tU.m}!`, 512, YU, 40, iU, 960, "center");
          else if (0 === cU.length) sU("You're not on this board yet", 512, YU, 34, vU, 960, "center");
          else
            for (const [tU, aU] of cU.entries()) mU(aU, rU[tU], HU + (tU + .5) * OU, tU % 2 === 0)
        }(UU, AU, oU, pU.layoutHeight)
    }

    function eU(UU, uU) {
      return Array.isArray(UU) ? UU.slice(0, uU).filter((UU => UU && Number.isFinite(UU.rank) && Number.isFinite(UU.value))) : []
    }

    function bU(UU, uU) {
      const FU = [];
      let tU = !1;
      return UU.forEach(((aU, gU) => {
        if (null !== uU && aU.value === uU.value) return void FU.push(uU.rank);
        const pU = gU > 0 && aU.value === UU[gU - 1].value;
        pU || (tU = 0 === gU && 1 !== aU.rank), FU.push(pU && !tU ? FU[gU - 1] : aU.rank)
      })), FU
    }
  },
  39120: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => aU,
      g: () => gU
    });
    const tU = 32;

    function aU(UU) {
      return Array.from(UU).length
    }

    function gU(UU) {
      const uU = [""];
      let FU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        aU = "";
      const gU = () => {
        uU.push(""), FU = 0, aU = ""
      };
      for (const pU of UU.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(pU)) gU();
        else if (/^\s+$/.test(pU)) aU += pU;
      else if (pU.length > 0) {
        const UU = Array.from(pU);
        FU > 0 && FU + aU.length + UU.length > tU && gU(), uU[uU.length - 1] += aU, FU += aU.length, aU = "";
        for (const aU of UU) FU >= tU && gU(), uU[uU.length - 1] += aU, FU++
      }
      return uU[uU.length - 1] += aU, uU
    }
  },
  39198: (UU, uU, FU) => {
    FU.d(uU, {
      B: () => eU,
      D: () => bU,
      H: () => CU,
      e: () => aU,
      i: () => KU,
      j: () => pU,
      l: () => xU,
      o: () => qU,
      p: () => WU,
      t: () => vU,
      v: () => gU,
      w: () => AU,
      x: () => oU,
      z: () => LU
    });
    var tU = FU(2358);
    const aU = [{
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

    function gU(UU) {
      return (0, tU.u)(UU.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function pU(UU, uU) {
      const {
        numLines: FU,
        charsPerLine: tU
      } = aU[uU];
      return iU(UU, FU, tU, !1)
    }
    const nU = 7 / 8,
      NU = .25,
      dU = 8;

    function AU(UU, uU) {
      return {
        width: Math.min(UU, dU) - 2 * NU,
        height: Math.min(uU, dU) - 2 * NU
      }
    }

    function oU(UU, uU, FU) {
      const tU = AU(UU, uU),
        {
          numLines: gU,
          charsPerLine: pU
        } = aU[FU];
      return {
        numLines: Math.max(1, Math.floor(gU / nU * tU.height)),
        charsPerLine: Math.max(1, Math.floor(pU * tU.width))
      }
    }

    function WU(UU, uU, FU, tU) {
      const {
        numLines: aU,
        charsPerLine: gU
      } = oU(FU, tU, uU);
      return iU(UU, aU, gU, !1)
    }
    const KU = 32e3;

    function xU(UU) {
      return UU.slice(0, KU)
    }
    const LU = 512e3,
      eU = 64,
      bU = LU;

    function qU(UU, uU) {
      const FU = Math.max(0, bU - uU),
        tU = Math.min(LU, FU);
      return UU.slice(0, tU)
    }
    const CU = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      vd: {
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

    function vU(UU, uU) {
      const {
        numLines: FU,
        charsPerLine: tU
      } = CU[uU];
      return iU(UU, FU, tU, !1)
    }

    function iU(UU, uU, FU, tU, aU) {
      (aU || tU) && (UU = UU.slice(0, null !== aU && void 0 !== aU ? aU : uU * FU));
      const gU = UU.split("\n");
      if (gU.length > uU && gU.splice(uU, gU.length - uU), !tU)
        for (let pU = 0; pU < gU.length; pU++) {
          const UU = gU[pU];
          UU.length > FU && (gU[pU] = UU.substring(0, FU), gU.length < uU && gU.splice(pU + 1, 0, UU.substring(FU)))
        }
      return gU.join("\n")
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);