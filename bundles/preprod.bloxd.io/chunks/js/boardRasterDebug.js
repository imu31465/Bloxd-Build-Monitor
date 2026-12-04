export const id = 9;
export const ids = [9];
export const modules = {
  6396: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => iF,
      c: () => bF,
      e: () => kF,
      g: () => uF,
      i: () => QF,
      k: () => YF
    });
    var KF = IF(1582),
      sF = IF(6404);
    const AF = "skyblock_hub";

    function uF() {
      var FF;
      const cF = (0, KF.e)();
      return cF.gameNameWithVariation !== AF || null === cF.websocketUrl ? null : `${cF.websocketUrl} ${null!==(FF=cF.lobbyName)&&void 0!==FF?FF:""}`
    }
    const iF = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      bF = "other",
      oF = new Map;
    let rF = null,
      GF = new Map;

    function kF() {
      oF.clear(), rF = null
    }

    function QF(FF, cF, IF, KF) {
      var AF, kF;
      const QF = uF();
      if (null === QF) return;
      QF !== rF && (oF.clear(), rF = QF);
      const YF = (0, sF.n)(FF, {}),
        zF = "string" === typeof YF.opts ? YF.opts : null,
        BF = "string" === typeof YF.top ? YF.top : null,
        JF = JSON.stringify(null !== (AF = YF.around) && void 0 !== AF ? AF : null),
        SF = function(FF) {
          var cF;
          const IF = null === (cF = (0, sF.n)(FF, null)) || void 0 === cF ? void 0 : cF.leaderboard;
          return "string" === typeof IF ? IF : ""
        }(zF),
        VF = null !== (kF = iF.get(SF)) && void 0 !== kF ? kF : bF;
      let tF = GF.get(VF);
      void 0 === tF && (tF = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, GF.set(VF, tF)), tF.rasters++, tF.pixels += cF * IF, tF.ms += KF;
      const RF = oF.get(SF);
      void 0 === RF ? tF.first++ : RF.text === FF ? tF.same++ : RF.top !== BF ? tF.top++ : RF.around !== JF ? tF.around++ : tF.opts++, oF.set(SF, {
        text: FF,
        top: BF,
        around: JF
      })
    }

    function YF() {
      const FF = GF;
      return GF = new Map, FF
    }
  },
  6387: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      startBoardRasterDebug: () => zF
    });
    var KF = IF(6396);
    const sF = 6e4,
      AF = 5,
      uF = [...KF.b.values(), KF.c];
    var iF = IF(4290);
    const bF = 1e3,
      oF = [];
    let rF = 0,
      GF = 0,
      kF = 0,
      QF = 0,
      YF = !1;

    function zF() {
      (0, iF.r)() && (0, iF.z)((() => {
        JF(), SF()
      })), QF = Date.now(), document.addEventListener("visibilitychange", (() => {
        YF ||= document.hidden
      })), setInterval(BF, bF)
    }

    function BF() {
      const FF = Date.now(),
        cF = Math.max(0, FF - QF);
      QF = FF;
      const IF = YF || document.hidden;
      if (YF = document.hidden, null === (0, KF.g)()) return JF(), void(0, KF.e)();
      GF += cF, IF && (kF += cF), GF >= sF && JF()
    }

    function JF() {
      const FF = (0, KF.k)();
      if (0 === FF.size && (0 === GF || kF >= GF)) return GF = 0, void(kF = 0);
      const cF = function(FF) {
        let {
          minute: cF,
          hubMs: IF,
          hiddenMs: KF,
          counts: sF
        } = FF;
        const AF = [`boards v1 min=${cF} hubS=${Math.round(IF/1e3)} hidS=${Math.round(KF/1e3)}`];
        for (const iF of uF) {
          const FF = sF.get(iF);
          if (void 0 === FF || 0 === FF.rasters) continue;
          const cF = (FF.pixels / 1e6).toFixed(1);
          AF.push(`${iF}=${FF.rasters}/${FF.first}/${FF.same}/${FF.top}/${FF.around}/${FF.opts}/${cF}/${Math.round(FF.ms)}`)
        }
        return 1 === AF.length && AF.push("none"), AF.join(" ")
      }({
        minute: rF,
        hubMs: GF,
        hiddenMs: kF,
        counts: FF
      });
      rF++, GF = 0, kF = 0, (0, iF.r)() ? (oF.push(cF), oF.length >= AF && SF()) : (0, iF.i)("boards", cF)
    }

    function SF() {
      for (const FF of oF.splice(0))(0, iF.i)("boards", FF)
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
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);