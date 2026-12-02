export const id = 9;
export const ids = [9];
export const modules = {
  6116: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      c: () => gV,
      e: () => bV,
      f: () => IV,
      g: () => kV,
      k: () => LV
    });
    var tV = PV(1559),
      pV = PV(6122);
    const fV = "skyblock_hub";

    function IV() {
      var VV;
      const XV = (0, tV.d)();
      return XV.gameNameWithVariation !== fV || null === XV.websocketUrl ? null : `${XV.websocketUrl} ${null!==(VV=XV.lobbyName)&&void 0!==VV?VV:""}`
    }
    const SV = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      gV = "other",
      jV = new Map;
    let ZV = null,
      cV = new Map;

    function bV() {
      jV.clear(), ZV = null
    }

    function kV(VV, XV, PV, tV) {
      var fV, bV;
      const kV = IV();
      if (null === kV) return;
      kV !== ZV && (jV.clear(), ZV = kV);
      const LV = (0, pV.m)(VV, {}),
        TV = "string" === typeof LV.opts ? LV.opts : null,
        wV = "string" === typeof LV.top ? LV.top : null,
        nV = JSON.stringify(null !== (fV = LV.around) && void 0 !== fV ? fV : null),
        eV = function(VV) {
          var XV;
          const PV = null === (XV = (0, pV.m)(VV, null)) || void 0 === XV ? void 0 : XV.leaderboard;
          return "string" === typeof PV ? PV : ""
        }(TV),
        sV = null !== (bV = SV.get(eV)) && void 0 !== bV ? bV : gV;
      let YV = cV.get(sV);
      void 0 === YV && (YV = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, cV.set(sV, YV)), YV.rasters++, YV.pixels += XV * PV, YV.ms += tV;
      const UV = jV.get(eV);
      void 0 === UV ? YV.first++ : UV.text === VV ? YV.same++ : UV.top !== wV ? YV.top++ : UV.around !== nV ? YV.around++ : YV.opts++, jV.set(eV, {
        text: VV,
        top: wV,
        around: nV
      })
    }

    function LV() {
      const VV = cV;
      return cV = new Map, VV
    }
  },
  6114: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      startBoardRasterDebug: () => TV
    });
    var tV = PV(6116);
    const pV = 6e4,
      fV = 5,
      IV = [...tV.b.values(), tV.c];
    var SV = PV(4265);
    const gV = 1e3,
      jV = [];
    let ZV = 0,
      cV = 0,
      bV = 0,
      kV = 0,
      LV = !1;

    function TV() {
      (0, SV.s)() && (0, SV.A)((() => {
        nV(), eV()
      })), kV = Date.now(), document.addEventListener("visibilitychange", (() => {
        LV ||= document.hidden
      })), setInterval(wV, gV)
    }

    function wV() {
      const VV = Date.now(),
        XV = Math.max(0, VV - kV);
      kV = VV;
      const PV = LV || document.hidden;
      if (LV = document.hidden, null === (0, tV.f)()) return nV(), void(0, tV.e)();
      cV += XV, PV && (bV += XV), cV >= pV && nV()
    }

    function nV() {
      const VV = (0, tV.k)();
      if (0 === VV.size && (0 === cV || bV >= cV)) return cV = 0, void(bV = 0);
      const XV = function(VV) {
        let {
          minute: XV,
          hubMs: PV,
          hiddenMs: tV,
          counts: pV
        } = VV;
        const fV = [`boards v1 min=${XV} hubS=${Math.round(PV/1e3)} hidS=${Math.round(tV/1e3)}`];
        for (const SV of IV) {
          const VV = pV.get(SV);
          if (void 0 === VV || 0 === VV.rasters) continue;
          const XV = (VV.pixels / 1e6).toFixed(1);
          fV.push(`${SV}=${VV.rasters}/${VV.first}/${VV.same}/${VV.top}/${VV.around}/${VV.opts}/${XV}/${Math.round(VV.ms)}`)
        }
        return 1 === fV.length && fV.push("none"), fV.join(" ")
      }({
        minute: ZV,
        hubMs: cV,
        hiddenMs: bV,
        counts: VV
      });
      ZV++, cV = 0, bV = 0, (0, SV.s)() ? (jV.push(XV), jV.length >= fV && eV()) : (0, SV.i)("boards", XV)
    }

    function eV() {
      for (const VV of jV.splice(0))(0, SV.i)("boards", VV)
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
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);