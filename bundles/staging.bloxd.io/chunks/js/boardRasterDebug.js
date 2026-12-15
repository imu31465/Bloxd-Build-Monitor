export const id = 9;
export const ids = [9];
export const modules = {
  7420: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => dD,
      d: () => uD,
      h: () => tD,
      i: () => xD,
      l: () => eD,
      n: () => yD
    });
    var kD = FD(1725),
      sD = FD(7423);
    const UD = "skyblock_hub";

    function xD() {
      var DD;
      const JD = (0, kD.d)();
      return JD.gameNameWithVariation !== UD || null === JD.websocketUrl ? null : `${JD.websocketUrl} ${null!==(DD=JD.lobbyName)&&void 0!==DD?DD:""}`
    }
    const dD = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      uD = "other",
      pD = new Map;
    let zD = null,
      jD = new Map;

    function tD() {
      pD.clear(), zD = null
    }

    function eD(DD, JD, FD, kD) {
      var UD, tD;
      const eD = xD();
      if (null === eD) return;
      eD !== zD && (pD.clear(), zD = eD);
      const yD = (0, sD.n)(DD, {}),
        hD = "string" === typeof yD.opts ? yD.opts : null,
        rD = "string" === typeof yD.top ? yD.top : null,
        GD = JSON.stringify(null !== (UD = yD.around) && void 0 !== UD ? UD : null),
        BD = function(DD) {
          var JD;
          const FD = null === (JD = (0, sD.n)(DD, null)) || void 0 === JD ? void 0 : JD.leaderboard;
          return "string" === typeof FD ? FD : ""
        }(hD),
        LD = null !== (tD = dD.get(BD)) && void 0 !== tD ? tD : uD;
      let SD = jD.get(LD);
      void 0 === SD && (SD = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, jD.set(LD, SD)), SD.rasters++, SD.pixels += JD * FD, SD.ms += kD;
      const fD = pD.get(BD);
      void 0 === fD ? SD.first++ : fD.text === DD ? SD.same++ : fD.top !== rD ? SD.top++ : fD.around !== GD ? SD.around++ : SD.opts++, pD.set(BD, {
        text: DD,
        top: rD,
        around: GD
      })
    }

    function yD() {
      const DD = jD;
      return jD = new Map, DD
    }
  },
  7411: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      startBoardRasterDebug: () => hD
    });
    var kD = FD(7420);
    const sD = 6e4,
      UD = 5,
      xD = [...kD.b.values(), kD.d];
    var dD = FD(1633);
    const uD = 1e3,
      pD = [];
    let zD = 0,
      jD = 0,
      tD = 0,
      eD = 0,
      yD = !1;

    function hD() {
      (0, dD.q)() && (0, dD.v)((() => {
        GD(), BD()
      })), eD = Date.now(), document.addEventListener("visibilitychange", (() => {
        yD ||= document.hidden
      })), setInterval(rD, uD)
    }

    function rD() {
      const DD = Date.now(),
        JD = Math.max(0, DD - eD);
      eD = DD;
      const FD = yD || document.hidden;
      if (yD = document.hidden, null === (0, kD.i)()) return GD(), void(0, kD.h)();
      jD += JD, FD && (tD += JD), jD >= sD && GD()
    }

    function GD() {
      const DD = (0, kD.n)();
      if (0 === DD.size && (0 === jD || tD >= jD)) return jD = 0, void(tD = 0);
      const JD = function(DD) {
        let {
          minute: JD,
          hubMs: FD,
          hiddenMs: kD,
          counts: sD
        } = DD;
        const UD = [`boards v1 min=${JD} hubS=${Math.round(FD/1e3)} hidS=${Math.round(kD/1e3)}`];
        for (const dD of xD) {
          const DD = sD.get(dD);
          if (void 0 === DD || 0 === DD.rasters) continue;
          const JD = (DD.pixels / 1e6).toFixed(1);
          UD.push(`${dD}=${DD.rasters}/${DD.first}/${DD.same}/${DD.top}/${DD.around}/${DD.opts}/${JD}/${Math.round(DD.ms)}`)
        }
        return 1 === UD.length && UD.push("none"), UD.join(" ")
      }({
        minute: zD,
        hubMs: jD,
        hiddenMs: tD,
        counts: DD
      });
      zD++, jD = 0, tD = 0, (0, dD.q)() ? (pD.push(JD), pD.length >= UD && BD()) : (0, dD.h)("boards", JD)
    }

    function BD() {
      for (const DD of pD.splice(0))(0, dD.h)("boards", DD)
    }
  },
  7423: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => hD,
      g: () => yD,
      j: () => tD,
      n: () => zD,
      r: () => jD
    });
    var kD = FD(3853),
      sD = FD(424);
    const UD = 1024,
      xD = 1536,
      dD = 2 * kD.j + 1,
      uD = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      pD = 1.5;

    function zD(DD, JD, FD) {
      if ("string" !== typeof DD) return JD;
      try {
        const FD = JSON.parse(DD);
        return FD && "object" === typeof FD ? FD : JD
      } catch (kD) {
        return void 0 !== FD && console.error(`Couldn't parse ${FD}`, kD), JD
      }
    }

    function jD(DD) {
      return zD(DD, null, "a leaderboard's rows")
    }

    function tD(DD, JD) {
      var FD, kD;
      return null !== JD && void 0 !== JD ? JD : {
        status: null !== (FD = DD.status) && void 0 !== FD ? FD : "loading",
        entries: null !== (kD = DD.entries) && void 0 !== kD ? kD : []
      }
    }

    function eD(DD, JD) {
      return "number" === typeof DD && Number.isFinite(DD) && DD > 0 ? DD : JD
    }

    function yD(DD, JD) {
      const FD = eD(DD.size, 1);
      let kD = eD(DD.width, eD(2.5 * FD, 2.5)),
        sD = eD(DD.height, eD(3.75 * FD, 3.75));
      Number.isFinite(UD * sD / kD) && Number.isFinite(xD * kD / sD) || (kD = 2.5, sD = 3.75);
      const dD = sD / kD,
        uD = Math.max(1, Math.min(UD, JD / dD));
      return {
        width: kD,
        height: sD,
        layoutWidth: Math.max(UD, xD / dD),
        layoutHeight: Math.max(xD, UD * dD),
        pixelWidth: Math.round(uD),
        pixelHeight: Math.round(Math.max(1, Math.min(JD, uD * dD)))
      }
    }

    function hD(DD, JD, FD, xD, zD, jD) {
      DD.setTransform(1, 0, 0, 1, 0, 0), DD.fillStyle = sD.F.defaultNameTagBackground, DD.fillRect(0, 0, JD, FD), DD.scale(JD / xD.layoutWidth, FD / xD.layoutHeight), DD.translate((xD.layoutWidth - UD) / 2, 0),
        function(DD, JD, FD, UD) {
          var xD, zD, jD, tD;
          const {
            top: eD,
            around: yD,
            showPlayerText: hD,
            localPlayerDbId: BD
          } = FD, {
            whiteUiText: LD,
            grayUiText: SD,
            yellowUiText: fD
          } = sD.F;
          DD.textBaseline = "middle";
          const nD = function(JD, FD, kD, sD, UD, xD) {
              let dD = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              DD.font = `bold ${sD}px 'Jetbrains Mono', monospace`, DD.fillStyle = UD, DD.textAlign = dD;
              let uD = JD.replace(/[\r\n\t]/g, " ");
              if (DD.measureText(uD).width > xD) {
                for (; uD.length > 0 && DD.measureText(`${uD}\u2026`).width > xD;) uD = uD.slice(0, -1);
                uD += "\u2026"
              }
              DD.fillText(uD, FD, kD)
            },
            qD = JD => {
              DD.fillStyle = LD, DD.globalAlpha = .15, DD.fillRect(24, JD, 976, 2), DD.globalAlpha = 1
            },
            ID = null === BD ? null : (0, sD.Dc)(BD),
            cD = DD => null !== ID && DD.playerHash === ID,
            CD = rD(eD.entries, kD.k),
            ZD = "ready" === eD.status && CD.length > 0,
            VD = null === yD ? [] : rD(yD.entries, dD),
            bD = CD.some(cD),
            TD = null === yD ? null : function(DD) {
              const JD = DD;
              if (!JD || !Number.isFinite(JD.rank) || !Number.isFinite(JD.tied) || !Number.isFinite(JD.total)) return null;
              return JD
            }(yD.standing),
            iD = VD.find(cD),
            mD = CD.find(cD),
            KD = null === TD || void 0 === iD ? null : {
              value: iD.value,
              rank: TD.rank
            },
            ED = GD(CD, void 0 === mD || mD.value === (null === KD || void 0 === KD ? void 0 : KD.value) ? KD : null),
            YD = GD(VD, KD),
            MD = (DD, JD) => {
              const FD = DD.findIndex(cD);
              return FD >= 0 ? JD[FD] : null
            },
            ND = null !== (xD = null !== (zD = null === TD || void 0 === TD ? void 0 : TD.rank) && void 0 !== zD ? zD : MD(VD, YD)) && void 0 !== xD ? xD : MD(CD, ED);
          DD.font = "bold 34px 'Jetbrains Mono', monospace";
          const aD = [...ZD ? ED : [], ...bD ? [] : YD],
            RD = Math.min(280, Math.max(0, ...aD.map((JD => DD.measureText(uD.format(JD)).width)))),
            HD = RD <= 80,
            oD = HD ? 80 : 32 + RD,
            gD = HD ? 148 : oD + 28,
            vD = 660 - gD;
          nD(`TOP ${kD.k}  /  ALL TIME`, 24, 52, 28, SD, 976), nD(hD ? String(null !== (jD = JD.title) && void 0 !== jD ? jD : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, LD, 976), nD("RANK", 32, 174, 28, SD, gD - 40), nD("PLAYER", gD, 174, 28, SD, vD), nD(hD ? String(null !== (tD = JD.scoreLabel) && void 0 !== tD ? tD : "Score").slice(0, 24) : "Score", 992, 174, 28, SD, 304, "right"), qD(202);
          const PD = (UD - 232) / (kD.k + pD + dD),
            lD = 208 + kD.k * PD,
            OD = lD + pD * PD,
            QD = (JD, FD, kD, sD) => {
              const UD = cD(JD);
              DD.fillStyle = UD ? fD : LD, DD.globalAlpha = UD ? .15 : sD ? .035 : 0, DD.fillRect(24, kD - PD / 2 + 1, 976, PD - 2), DD.globalAlpha = 1;
              const xD = UD ? fD : LD;
              nD(uD.format(FD), oD, kD, 34, xD, HD ? 80 : RD, HD ? "center" : "right"), nD(hD ? String(JD.name).slice(0, 64) : "Player", gD, kD, 34, xD, vD);
              const dD = uD.format(JD.value);
              nD(DD.measureText(dD).width > 304 ? JD.value.toExponential(6) : dD, 992, kD, 34, xD, 304, "right")
            };
          if (ZD)
            for (const [kD, sD] of CD.entries()) QD(sD, ED[kD], 208 + (kD + .5) * PD, kD % 2 === 0);
          else {
            const DD = "error" === eD.status,
              JD = DD ? "Couldn't load leaderboard" : "ready" === eD.status ? "No scores yet" : "Loading leaderboard\u2026",
              FD = DD ? "Trying again shortly" : "ready" === eD.status ? "Be the first on the board!" : "Fetching the top players",
              kD = (208 + lD) / 2;
            nD(JD, 512, kD - 28, 40, DD ? sD.F.redUiText : LD, 960, "center"), nD(FD, 512, kD + 27, 30, SD, 960, "center")
          }
          const XD = lD + pD * PD / 2;
          if (null === ND) qD(XD);
          else {
            const JD = null === TD ? 0 : TD.tied - 1,
              FD = `YOUR RANK #${uD.format(ND)}${null===TD?"":` of ${uD.format(TD.total)}`}`;
            DD.font = "bold 36px 'Jetbrains Mono', monospace";
            const kD = Math.max(20, Math.min(36, Math.floor(34560 / DD.measureText(FD).width)));
            nD(FD, 512, XD - (JD > 0 ? 15 : 0), kD, fD, 960, "center"), JD > 0 && nD(`Tied with ${uD.format(JD)} other${1===JD?"":"s"}`, 512, XD + 24, 24, SD, 960, "center")
          }
          if (null === yD) return;
          const wD = OD + dD * PD / 2;
          if (bD) nD(`You're in the top ${kD.k}!`, 512, wD, 40, fD, 960, "center");
          else if (0 === VD.length) nD("You're not on this board yet", 512, wD, 34, SD, 960, "center");
          else
            for (const [kD, sD] of VD.entries()) QD(sD, YD[kD], OD + (kD + .5) * PD, kD % 2 === 0)
        }(DD, zD, jD, xD.layoutHeight)
    }

    function rD(DD, JD) {
      return Array.isArray(DD) ? DD.slice(0, JD).filter((DD => DD && Number.isFinite(DD.rank) && Number.isFinite(DD.value))) : []
    }

    function GD(DD, JD) {
      const FD = [];
      let kD = !1;
      return DD.forEach(((sD, UD) => {
        if (null !== JD && sD.value === JD.value) return void FD.push(JD.rank);
        const xD = UD > 0 && sD.value === DD[UD - 1].value;
        xD || (kD = 0 === UD && 1 !== sD.rank), FD.push(xD && !kD ? FD[UD - 1] : sD.rank)
      })), FD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);