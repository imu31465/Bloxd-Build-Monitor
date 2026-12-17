export const id = 9;
export const ids = [9];
export const modules = {
  7861: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => KU,
      g: () => TU,
      i: () => AU,
      j: () => pU,
      m: () => lU,
      q: () => JU
    });
    var nU = eU(1827),
      FU = eU(7864);
    const OU = "skyblock_hub";

    function pU() {
      var UU;
      const jU = (0, nU.d)();
      return jU.gameNameWithVariation !== OU || null === jU.websocketUrl ? null : `${jU.websocketUrl} ${null!==(UU=jU.lobbyName)&&void 0!==UU?UU:""}`
    }
    const KU = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      TU = "other",
      wU = new Map;
    let qU = null,
      uU = new Map;

    function AU() {
      wU.clear(), qU = null
    }

    function lU(UU, jU, eU, nU) {
      var OU, AU;
      const lU = pU();
      if (null === lU) return;
      lU !== qU && (wU.clear(), qU = lU);
      const JU = (0, FU.m)(UU, {}),
        WU = "string" === typeof JU.opts ? JU.opts : null,
        aU = "string" === typeof JU.top ? JU.top : null,
        zU = JSON.stringify(null !== (OU = JU.around) && void 0 !== OU ? OU : null),
        fU = function(UU) {
          var jU;
          const eU = null === (jU = (0, FU.m)(UU, null)) || void 0 === jU ? void 0 : jU.leaderboard;
          return "string" === typeof eU ? eU : ""
        }(WU),
        tU = null !== (AU = KU.get(fU)) && void 0 !== AU ? AU : TU;
      let HU = uU.get(tU);
      void 0 === HU && (HU = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, uU.set(tU, HU)), HU.rasters++, HU.pixels += jU * eU, HU.ms += nU;
      const DU = wU.get(fU);
      void 0 === DU ? HU.first++ : DU.text === UU ? HU.same++ : DU.top !== aU ? HU.top++ : DU.around !== zU ? HU.around++ : HU.opts++, wU.set(fU, {
        text: UU,
        top: aU,
        around: zU
      })
    }

    function JU() {
      const UU = uU;
      return uU = new Map, UU
    }
  },
  7853: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      startBoardRasterDebug: () => WU
    });
    var nU = eU(7861);
    const FU = 6e4,
      OU = 5,
      pU = [...nU.d.values(), nU.g];
    var KU = eU(1731);
    const TU = 1e3,
      wU = [];
    let qU = 0,
      uU = 0,
      AU = 0,
      lU = 0,
      JU = !1;

    function WU() {
      (0, KU.n)() && (0, KU.s)((() => {
        zU(), fU()
      })), lU = Date.now(), document.addEventListener("visibilitychange", (() => {
        JU ||= document.hidden
      })), setInterval(aU, TU)
    }

    function aU() {
      const UU = Date.now(),
        jU = Math.max(0, UU - lU);
      lU = UU;
      const eU = JU || document.hidden;
      if (JU = document.hidden, null === (0, nU.j)()) return zU(), void(0, nU.i)();
      uU += jU, eU && (AU += jU), uU >= FU && zU()
    }

    function zU() {
      const UU = (0, nU.q)();
      if (0 === UU.size && (0 === uU || AU >= uU)) return uU = 0, void(AU = 0);
      const jU = function(UU) {
        let {
          minute: jU,
          hubMs: eU,
          hiddenMs: nU,
          counts: FU
        } = UU;
        const OU = [`boards v1 min=${jU} hubS=${Math.round(eU/1e3)} hidS=${Math.round(nU/1e3)}`];
        for (const KU of pU) {
          const UU = FU.get(KU);
          if (void 0 === UU || 0 === UU.rasters) continue;
          const jU = (UU.pixels / 1e6).toFixed(1);
          OU.push(`${KU}=${UU.rasters}/${UU.first}/${UU.same}/${UU.top}/${UU.around}/${UU.opts}/${jU}/${Math.round(UU.ms)}`)
        }
        return 1 === OU.length && OU.push("none"), OU.join(" ")
      }({
        minute: qU,
        hubMs: uU,
        hiddenMs: AU,
        counts: UU
      });
      qU++, uU = 0, AU = 0, (0, KU.n)() ? (wU.push(jU), wU.length >= OU && fU()) : (0, KU.h)("boards", jU)
    }

    function fU() {
      for (const UU of wU.splice(0))(0, KU.h)("boards", UU)
    }
  },
  7864: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => WU,
      e: () => JU,
      i: () => AU,
      m: () => qU,
      p: () => uU
    });
    var nU = eU(4005),
      FU = eU(474);
    const OU = 1024,
      pU = 1536,
      KU = 2 * nU.l + 1,
      TU = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      wU = 1.5;

    function qU(UU, jU, eU) {
      if ("string" !== typeof UU) return jU;
      try {
        const eU = JSON.parse(UU);
        return eU && "object" === typeof eU ? eU : jU
      } catch (nU) {
        return void 0 !== eU && console.error(`Couldn't parse ${eU}`, nU), jU
      }
    }

    function uU(UU) {
      return qU(UU, null, "a leaderboard's rows")
    }

    function AU(UU, jU) {
      var eU, nU;
      return null !== jU && void 0 !== jU ? jU : {
        status: null !== (eU = UU.status) && void 0 !== eU ? eU : "loading",
        entries: null !== (nU = UU.entries) && void 0 !== nU ? nU : []
      }
    }

    function lU(UU, jU) {
      return "number" === typeof UU && Number.isFinite(UU) && UU > 0 ? UU : jU
    }

    function JU(UU, jU) {
      const eU = lU(UU.size, 1);
      let nU = lU(UU.width, lU(2.5 * eU, 2.5)),
        FU = lU(UU.height, lU(3.75 * eU, 3.75));
      Number.isFinite(OU * FU / nU) && Number.isFinite(pU * nU / FU) || (nU = 2.5, FU = 3.75);
      const KU = FU / nU,
        TU = Math.max(1, Math.min(OU, jU / KU));
      return {
        width: nU,
        height: FU,
        layoutWidth: Math.max(OU, pU / KU),
        layoutHeight: Math.max(pU, OU * KU),
        pixelWidth: Math.round(TU),
        pixelHeight: Math.round(Math.max(1, Math.min(jU, TU * KU)))
      }
    }

    function WU(UU, jU, eU, pU, qU, uU) {
      UU.setTransform(1, 0, 0, 1, 0, 0), UU.fillStyle = FU.B.defaultNameTagBackground, UU.fillRect(0, 0, jU, eU), UU.scale(jU / pU.layoutWidth, eU / pU.layoutHeight), UU.translate((pU.layoutWidth - OU) / 2, 0),
        function(UU, jU, eU, OU) {
          var pU, qU, uU, AU;
          const {
            top: lU,
            around: JU,
            showPlayerText: WU,
            localPlayerDbId: fU
          } = eU, {
            whiteUiText: tU,
            grayUiText: HU,
            yellowUiText: DU
          } = FU.B;
          UU.textBaseline = "middle";
          const RU = function(jU, eU, nU, FU, OU, pU) {
              let KU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              UU.font = `bold ${FU}px 'Jetbrains Mono', monospace`, UU.fillStyle = OU, UU.textAlign = KU;
              let TU = jU.replace(/[\r\n\t]/g, " ");
              if (UU.measureText(TU).width > pU) {
                for (; TU.length > 0 && UU.measureText(`${TU}\u2026`).width > pU;) TU = TU.slice(0, -1);
                TU += "\u2026"
              }
              UU.fillText(TU, eU, nU)
            },
            LU = jU => {
              UU.fillStyle = tU, UU.globalAlpha = .15, UU.fillRect(24, jU, 976, 2), UU.globalAlpha = 1
            },
            SU = null === fU ? null : (0, FU.nc)(fU),
            cU = UU => null !== SU && UU.playerHash === SU,
            NU = aU(lU.entries, nU.m),
            XU = "ready" === lU.status && NU.length > 0,
            oU = null === JU ? [] : aU(JU.entries, KU),
            EU = NU.some(cU),
            BU = null === JU ? null : function(UU) {
              const jU = UU;
              if (!jU || !Number.isFinite(jU.rank) || !Number.isFinite(jU.tied) || !Number.isFinite(jU.total)) return null;
              return jU
            }(JU.standing),
            ZU = oU.find(cU),
            rU = NU.find(cU),
            YU = null === BU || void 0 === ZU ? null : {
              value: ZU.value,
              rank: BU.rank
            },
            IU = zU(NU, void 0 === rU || rU.value === (null === YU || void 0 === YU ? void 0 : YU.value) ? YU : null),
            GU = zU(oU, YU),
            hU = (UU, jU) => {
              const eU = UU.findIndex(cU);
              return eU >= 0 ? jU[eU] : null
            },
            VU = null !== (pU = null !== (qU = null === BU || void 0 === BU ? void 0 : BU.rank) && void 0 !== qU ? qU : hU(oU, GU)) && void 0 !== pU ? pU : hU(NU, IU);
          UU.font = "bold 34px 'Jetbrains Mono', monospace";
          const yU = [...XU ? IU : [], ...EU ? [] : GU],
            iU = Math.min(280, Math.max(0, ...yU.map((jU => UU.measureText(TU.format(jU)).width)))),
            gU = iU <= 80,
            QU = gU ? 80 : 32 + iU,
            CU = gU ? 148 : QU + 28,
            mU = 660 - CU;
          RU(`TOP ${nU.m}  /  ALL TIME`, 24, 52, 28, HU, 976), RU(WU ? String(null !== (uU = jU.title) && void 0 !== uU ? uU : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, tU, 976), RU("RANK", 32, 174, 28, HU, CU - 40), RU("PLAYER", CU, 174, 28, HU, mU), RU(WU ? String(null !== (AU = jU.scoreLabel) && void 0 !== AU ? AU : "Score").slice(0, 24) : "Score", 992, 174, 28, HU, 304, "right"), LU(202);
          const kU = (OU - 232) / (nU.m + wU + KU),
            sU = 208 + nU.m * kU,
            bU = sU + wU * kU,
            MU = (jU, eU, nU, FU) => {
              const OU = cU(jU);
              UU.fillStyle = OU ? DU : tU, UU.globalAlpha = OU ? .15 : FU ? .035 : 0, UU.fillRect(24, nU - kU / 2 + 1, 976, kU - 2), UU.globalAlpha = 1;
              const pU = OU ? DU : tU;
              RU(TU.format(eU), QU, nU, 34, pU, gU ? 80 : iU, gU ? "center" : "right"), RU(WU ? String(jU.name).slice(0, 64) : "Player", CU, nU, 34, pU, mU);
              const KU = TU.format(jU.value);
              RU(UU.measureText(KU).width > 304 ? jU.value.toExponential(6) : KU, 992, nU, 34, pU, 304, "right")
            };
          if (XU)
            for (const [nU, FU] of NU.entries()) MU(FU, IU[nU], 208 + (nU + .5) * kU, nU % 2 === 0);
          else {
            const UU = "error" === lU.status,
              jU = UU ? "Couldn't load leaderboard" : "ready" === lU.status ? "No scores yet" : "Loading leaderboard\u2026",
              eU = UU ? "Trying again shortly" : "ready" === lU.status ? "Be the first on the board!" : "Fetching the top players",
              nU = (208 + sU) / 2;
            RU(jU, 512, nU - 28, 40, UU ? FU.B.redUiText : tU, 960, "center"), RU(eU, 512, nU + 27, 30, HU, 960, "center")
          }
          const xU = sU + wU * kU / 2;
          if (null === VU) LU(xU);
          else {
            const jU = null === BU ? 0 : BU.tied - 1,
              eU = `YOUR RANK #${TU.format(VU)}${null===BU?"":` of ${TU.format(BU.total)}`}`;
            UU.font = "bold 36px 'Jetbrains Mono', monospace";
            const nU = Math.max(20, Math.min(36, Math.floor(34560 / UU.measureText(eU).width)));
            RU(eU, 512, xU - (jU > 0 ? 15 : 0), nU, DU, 960, "center"), jU > 0 && RU(`Tied with ${TU.format(jU)} other${1===jU?"":"s"}`, 512, xU + 24, 24, HU, 960, "center")
          }
          if (null === JU) return;
          const vU = bU + KU * kU / 2;
          if (EU) RU(`You're in the top ${nU.m}!`, 512, vU, 40, DU, 960, "center");
          else if (0 === oU.length) RU("You're not on this board yet", 512, vU, 34, HU, 960, "center");
          else
            for (const [nU, FU] of oU.entries()) MU(FU, GU[nU], bU + (nU + .5) * kU, nU % 2 === 0)
        }(UU, qU, uU, pU.layoutHeight)
    }

    function aU(UU, jU) {
      return Array.isArray(UU) ? UU.slice(0, jU).filter((UU => UU && Number.isFinite(UU.rank) && Number.isFinite(UU.value))) : []
    }

    function zU(UU, jU) {
      const eU = [];
      let nU = !1;
      return UU.forEach(((FU, OU) => {
        if (null !== jU && FU.value === jU.value) return void eU.push(jU.rank);
        const pU = OU > 0 && FU.value === UU[OU - 1].value;
        pU || (nU = 0 === OU && 1 !== FU.rank), eU.push(pU && !nU ? eU[OU - 1] : FU.rank)
      })), eU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);