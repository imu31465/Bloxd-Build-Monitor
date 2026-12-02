export const id = 98;
export const ids = [98];
export const modules = {
  38873: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => SV
    });
    var tV = PV(1379);

    function pV(VV) {
      const XV = /(\d*\.?\d+)px/.exec(VV);
      return XV ? Number(XV[1]) : null
    }

    function fV(VV) {
      return VV.split(/[\s,]+/).pop()
    }
    let IV = !1;
    const SV = {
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
      drawText: function(VV, XV, tV, SV, gV, jV) {
        if (gV <= 0 || jV <= 0 || this.fontSize <= 0) return {
          height: 0
        };
        const {
          fontStyle: ZV,
          fontVariant: cV,
          fontWeight: bV,
          fontSize: kV,
          font: LV
        } = this, TV = [ZV, cV, bV, `${kV}px`, LV].filter(Boolean).join(" "), wV = [
          [bV, `${kV}px`, fV(LV)].filter(Boolean).join(" "), `${kV}px sans-serif`
        ], nV = VV.font, eV = function(VV, XV, PV) {
          for (const tV of XV) {
            VV.font = tV;
            const XV = pV(VV.font),
              IV = fV(tV);
            if (null !== XV && Math.abs(XV - PV) <= .5 && VV.font.toLowerCase().includes(IV.toLowerCase())) return tV
          }
          return null
        }(VV, [TV, ...wV], kV);
        eV !== TV && function(VV, XV, tV) {
          IV || (IV = !0, Promise.resolve().then((() => PV(1475))).then((PV => {
            let {
              WT: pV
            } = PV;
            pV(new Error("A canvas didn't take canvasTxt's font"), {
              font: VV,
              Pc: XV,
              drawnWith: null !== tV && void 0 !== tV ? tV : "the kept font, scaled"
            })
          })).catch((() => {})))
        }(TV, nV, eV);
        const sV = pV(VV.font);
        if (null === eV && null !== sV && sV > 0) {
          const PV = kV / sV;
          VV.save();
          try {
            return VV.scale(PV, PV), {
              height: this.drawLines(VV, XV, tV / PV, SV / PV, gV / PV, jV / PV, sV).height * PV
            }
          } finally {
            VV.restore()
          }
        }
        return this.drawLines(VV, XV, tV, SV, gV, jV, kV)
      },
      drawLines: function(VV, XV, PV, pV, fV, IV, SV) {
        const gV = PV + fV,
          jV = pV + IV;
        let ZV, cV = pV + IV / 2 + SV / 2;
        "right" === this.align ? (ZV = gV, VV.textAlign = "right") : "left" === this.align ? (ZV = PV, VV.textAlign = "left") : (ZV = PV + fV / 2, VV.textAlign = "center");
        for (const tV of XV) {
          VV.measureText(tV).width >= fV && (XV = XV.replace(tV, ""))
        }
        XV = (0, tV.O)(XV);
        const bV = [],
          kV = XV.split("\n"),
          LV = this.justify ? VV.measureText("\u200a").width : 0;
        kV.forEach((XV => {
          let PV = VV.measureText(XV).width;
          if (PV <= fV) bV.push(XV);
          else {
            let tV = XV;
            const pV = fV;
            let IV, SV, gV;
            for (PV = VV.measureText(tV).width; PV > pV;) {
              for (IV = 0, SV = 0, gV = ""; SV < pV;) IV++, gV = tV.substr(0, IV), SV = VV.measureText(gV).width;
              IV--, gV = gV.substr(0, IV);
              const XV = IV;
              if (" " !== tV.substr(IV, 1)) {
                for (;
                  " " !== tV.substr(IV, 1) && 0 !== IV;) IV--;
                0 === IV && (IV = XV), gV = tV.substr(0, IV)
              }
              gV = this.justify ? this.justifyLine(VV, gV, LV, "\u200a", fV) : gV, tV = tV.substr(IV), PV = VV.measureText(tV).width, bV.push(gV)
            }
            PV > 0 && bV.push(tV)
          }
        }));
        const TV = this.lineHeight ? this.lineHeight : this.getTextHeight(VV, XV),
          wV = TV * (bV.length - 1),
          nV = wV / 2;
        let eV = pV;
        "top" === this.vAlign ? cV = pV + SV : "bottom" === this.vAlign ? (cV = jV - wV, eV = jV) : (eV = pV + IV / 2, cV -= nV), bV.forEach((XV => {
          XV = XV.trim(), VV.fillText(XV, ZV, cV), cV += TV
        })), this.debug && (VV.lineWidth = 3, VV.strokeStyle = "#00909e", VV.strokeRect(PV, pV, fV, IV), VV.lineWidth = 2, VV.strokeStyle = "#f6d743", VV.beginPath(), VV.moveTo(ZV, pV), VV.lineTo(ZV, jV), VV.stroke(), VV.strokeStyle = "#ff6363", VV.beginPath(), VV.moveTo(PV, eV), VV.lineTo(gV, eV), VV.stroke());
        return {
          height: wV + TV
        }
      },
      getTextHeight: function(VV, XV) {
        const PV = VV.textBaseline;
        VV.textBaseline = "bottom";
        const {
          actualBoundingBoxAscent: tV
        } = VV.measureText(XV);
        return VV.textBaseline = PV, tV
      },
      justifyLine: function(VV, XV, PV, tV, pV) {
        const fV = XV.trim(),
          IV = VV.measureText(fV).width,
          SV = fV.split(/\s+/).length - 1,
          gV = Math.floor((pV - IV) / PV);
        if (SV <= 0 || gV <= 0) return fV;
        const jV = Math.floor(gV / SV);
        let ZV = gV - SV * jV,
          cV = [];
        for (let bV = 0; bV < jV; bV++) cV.push(tV);
        cV = cV.join("");
        return fV.replace(/\s+/g, (VV => {
          const XV = ZV > 0 ? cV + tV : cV;
          return ZV--, VV + XV
        }))
      }
    }
  },
  6122: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => TV,
      g: () => LV,
      j: () => bV,
      m: () => ZV,
      p: () => cV
    });
    var tV = PV(3333),
      pV = PV(411);
    const fV = 1024,
      IV = 1536,
      SV = 2 * tV.i + 1,
      gV = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      jV = 1.5;

    function ZV(VV, XV, PV) {
      if ("string" !== typeof VV) return XV;
      try {
        const PV = JSON.parse(VV);
        return PV && "object" === typeof PV ? PV : XV
      } catch (tV) {
        return void 0 !== PV && console.error(`Couldn't parse ${PV}`, tV), XV
      }
    }

    function cV(VV) {
      return ZV(VV, null, "a leaderboard's rows")
    }

    function bV(VV, XV) {
      var PV, tV;
      return null !== XV && void 0 !== XV ? XV : {
        status: null !== (PV = VV.status) && void 0 !== PV ? PV : "loading",
        entries: null !== (tV = VV.entries) && void 0 !== tV ? tV : []
      }
    }

    function kV(VV, XV) {
      return "number" === typeof VV && Number.isFinite(VV) && VV > 0 ? VV : XV
    }

    function LV(VV, XV) {
      const PV = kV(VV.size, 1);
      let tV = kV(VV.width, kV(2.5 * PV, 2.5)),
        pV = kV(VV.height, kV(3.75 * PV, 3.75));
      Number.isFinite(fV * pV / tV) && Number.isFinite(IV * tV / pV) || (tV = 2.5, pV = 3.75);
      const SV = pV / tV,
        gV = Math.max(1, Math.min(fV, XV / SV));
      return {
        width: tV,
        height: pV,
        layoutWidth: Math.max(fV, IV / SV),
        layoutHeight: Math.max(IV, fV * SV),
        pixelWidth: Math.round(gV),
        pixelHeight: Math.round(Math.max(1, Math.min(XV, gV * SV)))
      }
    }

    function TV(VV, XV, PV, IV, ZV, cV) {
      VV.setTransform(1, 0, 0, 1, 0, 0), VV.fillStyle = pV.L.defaultNameTagBackground, VV.fillRect(0, 0, XV, PV), VV.scale(XV / IV.layoutWidth, PV / IV.layoutHeight), VV.translate((IV.layoutWidth - fV) / 2, 0),
        function(VV, XV, PV, fV) {
          var IV, ZV, cV, bV;
          const {
            top: kV,
            around: LV,
            showPlayerText: TV,
            localPlayerDbId: eV
          } = PV, {
            whiteUiText: sV,
            grayUiText: YV,
            yellowUiText: UV
          } = pV.L;
          VV.textBaseline = "middle";
          const CV = function(XV, PV, tV, pV, fV, IV) {
              let SV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              VV.font = `bold ${pV}px 'Jetbrains Mono', monospace`, VV.fillStyle = fV, VV.textAlign = SV;
              let gV = XV.replace(/[\r\n\t]/g, " ");
              if (VV.measureText(gV).width > IV) {
                for (; gV.length > 0 && VV.measureText(`${gV}\u2026`).width > IV;) gV = gV.slice(0, -1);
                gV += "\u2026"
              }
              VV.fillText(gV, PV, tV)
            },
            lV = XV => {
              VV.fillStyle = sV, VV.globalAlpha = .15, VV.fillRect(24, XV, 976, 2), VV.globalAlpha = 1
            },
            EV = null === eV ? null : (0, pV.Dc)(eV),
            OV = VV => null !== EV && VV.playerHash === EV,
            FV = wV(kV.entries, tV.k),
            KV = "ready" === kV.status && FV.length > 0,
            rV = null === LV ? [] : wV(LV.entries, SV),
            WV = FV.some(OV),
            dV = null === LV ? null : function(VV) {
              const XV = VV;
              if (!XV || !Number.isFinite(XV.rank) || !Number.isFinite(XV.tied) || !Number.isFinite(XV.total)) return null;
              return XV
            }(LV.standing),
            aV = rV.find(OV),
            iV = FV.find(OV),
            zV = null === dV || void 0 === aV ? null : {
              value: aV.value,
              rank: dV.rank
            },
            uV = nV(FV, void 0 === iV || iV.value === (null === zV || void 0 === zV ? void 0 : zV.value) ? zV : null),
            vV = nV(rV, zV),
            DV = (VV, XV) => {
              const PV = VV.findIndex(OV);
              return PV >= 0 ? XV[PV] : null
            },
            BV = null !== (IV = null !== (ZV = null === dV || void 0 === dV ? void 0 : dV.rank) && void 0 !== ZV ? ZV : DV(rV, vV)) && void 0 !== IV ? IV : DV(FV, uV);
          VV.font = "bold 34px 'Jetbrains Mono', monospace";
          const QV = [...KV ? uV : [], ...WV ? [] : vV],
            oV = Math.min(280, Math.max(0, ...QV.map((XV => VV.measureText(gV.format(XV)).width)))),
            hV = oV <= 80,
            qV = hV ? 80 : 32 + oV,
            GV = hV ? 148 : qV + 28,
            JV = 660 - GV;
          CV(`TOP ${tV.k}  /  ALL TIME`, 24, 52, 28, YV, 976), CV(TV ? String(null !== (cV = XV.title) && void 0 !== cV ? cV : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, sV, 976), CV("RANK", 32, 174, 28, YV, GV - 40), CV("PLAYER", GV, 174, 28, YV, JV), CV(TV ? String(null !== (bV = XV.scoreLabel) && void 0 !== bV ? bV : "Score").slice(0, 24) : "Score", 992, 174, 28, YV, 304, "right"), lV(202);
          const NV = (fV - 232) / (tV.k + jV + SV),
            RV = 208 + tV.k * NV,
            MV = RV + jV * NV,
            AV = (XV, PV, tV, pV) => {
              const fV = OV(XV);
              VV.fillStyle = fV ? UV : sV, VV.globalAlpha = fV ? .15 : pV ? .035 : 0, VV.fillRect(24, tV - NV / 2 + 1, 976, NV - 2), VV.globalAlpha = 1;
              const IV = fV ? UV : sV;
              CV(gV.format(PV), qV, tV, 34, IV, hV ? 80 : oV, hV ? "center" : "right"), CV(TV ? String(XV.name).slice(0, 64) : "Player", GV, tV, 34, IV, JV);
              const SV = gV.format(XV.value);
              CV(VV.measureText(SV).width > 304 ? XV.value.toExponential(6) : SV, 992, tV, 34, IV, 304, "right")
            };
          if (KV)
            for (const [tV, pV] of FV.entries()) AV(pV, uV[tV], 208 + (tV + .5) * NV, tV % 2 === 0);
          else {
            const VV = "error" === kV.status,
              XV = VV ? "Couldn't load leaderboard" : "ready" === kV.status ? "No scores yet" : "Loading leaderboard\u2026",
              PV = VV ? "Trying again shortly" : "ready" === kV.status ? "Be the first on the board!" : "Fetching the top players",
              tV = (208 + RV) / 2;
            CV(XV, 512, tV - 28, 40, VV ? pV.L.redUiText : sV, 960, "center"), CV(PV, 512, tV + 27, 30, YV, 960, "center")
          }
          const yV = RV + jV * NV / 2;
          if (null === BV) lV(yV);
          else {
            const XV = null === dV ? 0 : dV.tied - 1,
              PV = `YOUR RANK #${gV.format(BV)}${null===dV?"":` of ${gV.format(dV.total)}`}`;
            VV.font = "bold 36px 'Jetbrains Mono', monospace";
            const tV = Math.max(20, Math.min(36, Math.floor(34560 / VV.measureText(PV).width)));
            CV(PV, 512, yV - (XV > 0 ? 15 : 0), tV, UV, 960, "center"), XV > 0 && CV(`Tied with ${gV.format(XV)} other${1===XV?"":"s"}`, 512, yV + 24, 24, YV, 960, "center")
          }
          if (null === LV) return;
          const xV = MV + SV * NV / 2;
          if (WV) CV(`You're in the top ${tV.k}!`, 512, xV, 40, UV, 960, "center");
          else if (0 === rV.length) CV("You're not on this board yet", 512, xV, 34, YV, 960, "center");
          else
            for (const [tV, pV] of rV.entries()) AV(pV, vV[tV], MV + (tV + .5) * NV, tV % 2 === 0)
        }(VV, ZV, cV, IV.layoutHeight)
    }

    function wV(VV, XV) {
      return Array.isArray(VV) ? VV.slice(0, XV).filter((VV => VV && Number.isFinite(VV.rank) && Number.isFinite(VV.value))) : []
    }

    function nV(VV, XV) {
      const PV = [];
      let tV = !1;
      return VV.forEach(((pV, fV) => {
        if (null !== XV && pV.value === XV.value) return void PV.push(XV.rank);
        const IV = fV > 0 && pV.value === VV[fV - 1].value;
        IV || (tV = 0 === fV && 1 !== pV.rank), PV.push(IV && !tV ? PV[fV - 1] : pV.rank)
      })), PV
    }
  },
  38795: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => pV,
      d: () => fV
    });
    const tV = 32;

    function pV(VV) {
      return Array.from(VV).length
    }

    function fV(VV) {
      const XV = [""];
      let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        pV = "";
      const fV = () => {
        XV.push(""), PV = 0, pV = ""
      };
      for (const IV of VV.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
        if (/^\r?\n$/.test(IV)) fV();
        else if (/^\s+$/.test(IV)) pV += IV;
      else if (IV.length > 0) {
        const VV = Array.from(IV);
        PV > 0 && PV + pV.length + VV.length > tV && fV(), XV[XV.length - 1] += pV, PV += pV.length, pV = "";
        for (const pV of VV) PV >= tV && fV(), XV[XV.length - 1] += pV, PV++
      }
      return XV[XV.length - 1] += pV, XV
    }
  },
  38882: (VV, XV, PV) => {
    PV.d(XV, {
      A: () => TV,
      B: () => wV,
      E: () => nV,
      F: () => sV,
      d: () => pV,
      g: () => kV,
      i: () => IV,
      l: () => LV,
      m: () => eV,
      p: () => bV,
      q: () => YV,
      s: () => fV,
      v: () => ZV,
      x: () => cV
    });
    var tV = PV(2263);
    const pV = [{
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

    function fV(VV) {
      return (0, tV.t)(VV.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function IV(VV, XV) {
      const {
        numLines: PV,
        charsPerLine: tV
      } = pV[XV];
      return UV(VV, PV, tV, !1)
    }
    const SV = 7 / 8,
      gV = .25,
      jV = 8;

    function ZV(VV, XV) {
      return {
        width: Math.min(VV, jV) - 2 * gV,
        height: Math.min(XV, jV) - 2 * gV
      }
    }

    function cV(VV, XV, PV) {
      const tV = ZV(VV, XV),
        {
          numLines: fV,
          charsPerLine: IV
        } = pV[PV];
      return {
        numLines: Math.max(1, Math.floor(fV / SV * tV.height)),
        charsPerLine: Math.max(1, Math.floor(IV * tV.width))
      }
    }

    function bV(VV, XV, PV, tV) {
      const {
        numLines: pV,
        charsPerLine: fV
      } = cV(PV, tV, XV);
      return UV(VV, pV, fV, !1)
    }
    const kV = 32e3;

    function LV(VV) {
      return VV.slice(0, kV)
    }
    const TV = 512e3,
      wV = 64,
      nV = TV;

    function eV(VV, XV) {
      const PV = Math.max(0, nV - XV),
        tV = Math.min(TV, PV);
      return VV.slice(0, tV)
    }
    const sV = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      HI: {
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

    function YV(VV, XV) {
      const {
        numLines: PV,
        charsPerLine: tV
      } = sV[XV];
      return UV(VV, PV, tV, !1)
    }

    function UV(VV, XV, PV, tV, pV) {
      (pV || tV) && (VV = VV.slice(0, null !== pV && void 0 !== pV ? pV : XV * PV));
      const fV = VV.split("\n");
      if (fV.length > XV && fV.splice(XV, fV.length - XV), !tV)
        for (let IV = 0; IV < fV.length; IV++) {
          const VV = fV[IV];
          VV.length > PV && (fV[IV] = VV.substring(0, PV), fV.length < XV && fV.splice(IV + 1, 0, VV.substring(PV)))
        }
      return fV.join("\n")
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);