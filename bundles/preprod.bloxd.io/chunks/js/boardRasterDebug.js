export const id = 9;
export const ids = [9];
export const modules = {
  6327: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU,
      f: () => NU,
      i: () => WU,
      k: () => pU,
      n: () => KU,
      o: () => xU
    });
    var tU = FU(1646),
      aU = FU(6330);
    const gU = "skyblock_hub";

    function pU() {
      var UU;
      const uU = (0, tU.c)();
      return uU.gameNameWithVariation !== gU || null === uU.websocketUrl ? null : `${uU.websocketUrl} ${null!==(UU=uU.lobbyName)&&void 0!==UU?UU:""}`
    }
    const nU = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      NU = "other",
      dU = new Map;
    let AU = null,
      oU = new Map;

    function WU() {
      dU.clear(), AU = null
    }

    function KU(UU, uU, FU, tU) {
      var gU, WU;
      const KU = pU();
      if (null === KU) return;
      KU !== AU && (dU.clear(), AU = KU);
      const xU = (0, aU.f)(UU, {}),
        LU = "string" === typeof xU.opts ? xU.opts : null,
        eU = "string" === typeof xU.top ? xU.top : null,
        bU = JSON.stringify(null !== (gU = xU.around) && void 0 !== gU ? gU : null),
        qU = function(UU) {
          var uU;
          const FU = null === (uU = (0, aU.f)(UU, null)) || void 0 === uU ? void 0 : uU.leaderboard;
          return "string" === typeof FU ? FU : ""
        }(LU),
        CU = null !== (WU = nU.get(qU)) && void 0 !== WU ? WU : NU;
      let vU = oU.get(CU);
      void 0 === vU && (vU = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, oU.set(CU, vU)), vU.rasters++, vU.pixels += uU * FU, vU.ms += tU;
      const iU = dU.get(qU);
      void 0 === iU ? vU.first++ : iU.text === UU ? vU.same++ : iU.top !== eU ? vU.top++ : iU.around !== bU ? vU.around++ : vU.opts++, dU.set(qU, {
        text: UU,
        top: eU,
        around: bU
      })
    }

    function xU() {
      const UU = oU;
      return oU = new Map, UU
    }
  },
  6322: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      startBoardRasterDebug: () => LU
    });
    var tU = FU(6327);
    const aU = 6e4,
      gU = 5,
      pU = [...tU.b.values(), tU.f];
    var nU = FU(4437);
    const NU = 1e3,
      dU = [];
    let AU = 0,
      oU = 0,
      WU = 0,
      KU = 0,
      xU = !1;

    function LU() {
      (0, nU.s)() && (0, nU.C)((() => {
        bU(), qU()
      })), KU = Date.now(), document.addEventListener("visibilitychange", (() => {
        xU ||= document.hidden
      })), setInterval(eU, NU)
    }

    function eU() {
      const UU = Date.now(),
        uU = Math.max(0, UU - KU);
      KU = UU;
      const FU = xU || document.hidden;
      if (xU = document.hidden, null === (0, tU.k)()) return bU(), void(0, tU.i)();
      oU += uU, FU && (WU += uU), oU >= aU && bU()
    }

    function bU() {
      const UU = (0, tU.o)();
      if (0 === UU.size && (0 === oU || WU >= oU)) return oU = 0, void(WU = 0);
      const uU = function(UU) {
        let {
          minute: uU,
          hubMs: FU,
          hiddenMs: tU,
          counts: aU
        } = UU;
        const gU = [`boards v1 min=${uU} hubS=${Math.round(FU/1e3)} hidS=${Math.round(tU/1e3)}`];
        for (const nU of pU) {
          const UU = aU.get(nU);
          if (void 0 === UU || 0 === UU.rasters) continue;
          const uU = (UU.pixels / 1e6).toFixed(1);
          gU.push(`${nU}=${UU.rasters}/${UU.first}/${UU.same}/${UU.top}/${UU.around}/${UU.opts}/${uU}/${Math.round(UU.ms)}`)
        }
        return 1 === gU.length && gU.push("none"), gU.join(" ")
      }({
        minute: AU,
        hubMs: oU,
        hiddenMs: WU,
        counts: UU
      });
      AU++, oU = 0, WU = 0, (0, nU.s)() ? (dU.push(uU), dU.length >= gU && qU()) : (0, nU.l)("boards", uU)
    }

    function qU() {
      for (const UU of dU.splice(0))(0, nU.l)("boards", UU)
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
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);