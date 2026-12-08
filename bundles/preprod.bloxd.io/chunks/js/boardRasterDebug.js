export const id = 9;
export const ids = [9];
export const modules = {
  6746: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP,
      g: () => lP,
      j: () => jP,
      m: () => SP,
      n: () => vP,
      r: () => yP
    });
    var AP = RP(1637),
      fP = RP(6752);
    const sP = "skyblock_hub";

    function SP() {
      var PP;
      const JP = (0, AP.c)();
      return JP.gameNameWithVariation !== sP || null === JP.websocketUrl ? null : `${JP.websocketUrl} ${null!==(PP=JP.lobbyName)&&void 0!==PP?PP:""}`
    }
    const GP = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      lP = "other",
      wP = new Map;
    let IP = null,
      gP = new Map;

    function jP() {
      wP.clear(), IP = null
    }

    function vP(PP, JP, RP, AP) {
      var sP, jP;
      const vP = SP();
      if (null === vP) return;
      vP !== IP && (wP.clear(), IP = vP);
      const yP = (0, fP.q)(PP, {}),
        zP = "string" === typeof yP.opts ? yP.opts : null,
        pP = "string" === typeof yP.top ? yP.top : null,
        xP = JSON.stringify(null !== (sP = yP.around) && void 0 !== sP ? sP : null),
        LP = function(PP) {
          var JP;
          const RP = null === (JP = (0, fP.q)(PP, null)) || void 0 === JP ? void 0 : JP.leaderboard;
          return "string" === typeof RP ? RP : ""
        }(zP),
        HP = null !== (jP = GP.get(LP)) && void 0 !== jP ? jP : lP;
      let ZP = gP.get(HP);
      void 0 === ZP && (ZP = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, gP.set(HP, ZP)), ZP.rasters++, ZP.pixels += JP * RP, ZP.ms += AP;
      const nP = wP.get(LP);
      void 0 === nP ? ZP.first++ : nP.text === PP ? ZP.same++ : nP.top !== pP ? ZP.top++ : nP.around !== xP ? ZP.around++ : ZP.opts++, wP.set(LP, {
        text: PP,
        top: pP,
        around: xP
      })
    }

    function yP() {
      const PP = gP;
      return gP = new Map, PP
    }
  },
  6740: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      startBoardRasterDebug: () => zP
    });
    var AP = RP(6746);
    const fP = 6e4,
      sP = 5,
      SP = [...AP.e.values(), AP.g];
    var GP = RP(4492);
    const lP = 1e3,
      wP = [];
    let IP = 0,
      gP = 0,
      jP = 0,
      vP = 0,
      yP = !1;

    function zP() {
      (0, GP.k)() && (0, GP.u)((() => {
        xP(), LP()
      })), vP = Date.now(), document.addEventListener("visibilitychange", (() => {
        yP ||= document.hidden
      })), setInterval(pP, lP)
    }

    function pP() {
      const PP = Date.now(),
        JP = Math.max(0, PP - vP);
      vP = PP;
      const RP = yP || document.hidden;
      if (yP = document.hidden, null === (0, AP.m)()) return xP(), void(0, AP.j)();
      gP += JP, RP && (jP += JP), gP >= fP && xP()
    }

    function xP() {
      const PP = (0, AP.r)();
      if (0 === PP.size && (0 === gP || jP >= gP)) return gP = 0, void(jP = 0);
      const JP = function(PP) {
        let {
          minute: JP,
          hubMs: RP,
          hiddenMs: AP,
          counts: fP
        } = PP;
        const sP = [`boards v1 min=${JP} hubS=${Math.round(RP/1e3)} hidS=${Math.round(AP/1e3)}`];
        for (const GP of SP) {
          const PP = fP.get(GP);
          if (void 0 === PP || 0 === PP.rasters) continue;
          const JP = (PP.pixels / 1e6).toFixed(1);
          sP.push(`${GP}=${PP.rasters}/${PP.first}/${PP.same}/${PP.top}/${PP.around}/${PP.opts}/${JP}/${Math.round(PP.ms)}`)
        }
        return 1 === sP.length && sP.push("none"), sP.join(" ")
      }({
        minute: IP,
        hubMs: gP,
        hiddenMs: jP,
        counts: PP
      });
      IP++, gP = 0, jP = 0, (0, GP.k)() ? (wP.push(JP), wP.length >= sP && LP()) : (0, GP.e)("boards", JP)
    }

    function LP() {
      for (const PP of wP.splice(0))(0, GP.e)("boards", PP)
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
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);