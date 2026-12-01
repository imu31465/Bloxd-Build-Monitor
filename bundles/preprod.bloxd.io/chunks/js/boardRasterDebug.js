export const id = 9;
export const ids = [9];
export const modules = {
  5963: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => tF,
      d: () => KF,
      h: () => gF,
      l: () => WF,
      n: () => iF,
      q: () => lF
    });
    var HF = pF(1518),
      oF = pF(5972);
    const vF = "skyblock_hub";

    function WF() {
      var FF;
      const jF = (0, HF.b)();
      return jF.gameNameWithVariation !== vF || null === jF.websocketUrl ? null : `${jF.websocketUrl} ${null!==(FF=jF.lobbyName)&&void 0!==FF?FF:""}`
    }
    const tF = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      KF = "other",
      zF = new Map;
    let CF = null,
      qF = new Map;

    function gF() {
      zF.clear(), CF = null
    }

    function iF(FF, jF, pF, HF) {
      var vF, gF;
      const iF = WF();
      if (null === iF) return;
      iF !== CF && (zF.clear(), CF = iF);
      const lF = (0, oF.k)(FF, {}),
        sF = "string" === typeof lF.opts ? lF.opts : null,
        ZF = "string" === typeof lF.top ? lF.top : null,
        yF = JSON.stringify(null !== (vF = lF.around) && void 0 !== vF ? vF : null),
        JF = function(FF) {
          var jF;
          const pF = null === (jF = (0, oF.k)(FF, null)) || void 0 === jF ? void 0 : jF.leaderboard;
          return "string" === typeof pF ? pF : ""
        }(sF),
        RF = null !== (gF = tF.get(JF)) && void 0 !== gF ? gF : KF;
      let DF = qF.get(RF);
      void 0 === DF && (DF = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, qF.set(RF, DF)), DF.rasters++, DF.pixels += jF * pF, DF.ms += HF;
      const hF = zF.get(JF);
      void 0 === hF ? DF.first++ : hF.text === FF ? DF.same++ : hF.top !== ZF ? DF.top++ : hF.around !== yF ? DF.around++ : DF.opts++, zF.set(JF, {
        text: FF,
        top: ZF,
        around: yF
      })
    }

    function lF() {
      const FF = qF;
      return qF = new Map, FF
    }
  },
  5961: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      startBoardRasterDebug: () => sF
    });
    var HF = pF(5963);
    const oF = 6e4,
      vF = 5,
      WF = [...HF.b.values(), HF.d];
    var tF = pF(4155);
    const KF = 1e3,
      zF = [];
    let CF = 0,
      qF = 0,
      gF = 0,
      iF = 0,
      lF = !1;

    function sF() {
      (0, tF.u)() && (0, tF.C)((() => {
        yF(), JF()
      })), iF = Date.now(), document.addEventListener("visibilitychange", (() => {
        lF ||= document.hidden
      })), setInterval(ZF, KF)
    }

    function ZF() {
      const FF = Date.now(),
        jF = Math.max(0, FF - iF);
      iF = FF;
      const pF = lF || document.hidden;
      if (lF = document.hidden, null === (0, HF.l)()) return yF(), void(0, HF.h)();
      qF += jF, pF && (gF += jF), qF >= oF && yF()
    }

    function yF() {
      const FF = (0, HF.q)();
      if (0 === FF.size && (0 === qF || gF >= qF)) return qF = 0, void(gF = 0);
      const jF = function(FF) {
        let {
          minute: jF,
          hubMs: pF,
          hiddenMs: HF,
          counts: oF
        } = FF;
        const vF = [`boards v1 min=${jF} hubS=${Math.round(pF/1e3)} hidS=${Math.round(HF/1e3)}`];
        for (const tF of WF) {
          const FF = oF.get(tF);
          if (void 0 === FF || 0 === FF.rasters) continue;
          const jF = (FF.pixels / 1e6).toFixed(1);
          vF.push(`${tF}=${FF.rasters}/${FF.first}/${FF.same}/${FF.top}/${FF.around}/${FF.opts}/${jF}/${Math.round(FF.ms)}`)
        }
        return 1 === vF.length && vF.push("none"), vF.join(" ")
      }({
        minute: CF,
        hubMs: qF,
        hiddenMs: gF,
        counts: FF
      });
      CF++, qF = 0, gF = 0, (0, tF.u)() ? (zF.push(jF), zF.length >= vF && JF()) : (0, tF.m)("boards", jF)
    }

    function JF() {
      for (const FF of zF.splice(0))(0, tF.m)("boards", FF)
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
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);