export const id = 9;
export const ids = [9];
export const modules = {
  7146: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => dO,
      e: () => BO,
      g: () => VO,
      j: () => nO,
      l: () => tO,
      n: () => gO
    });
    var kO = EO(1611),
      LO = EO(7154);
    const zO = "skyblock_hub";

    function nO() {
      var OO;
      const yO = (0, kO.e)();
      return yO.gameNameWithVariation !== zO || null === yO.websocketUrl ? null : `${yO.websocketUrl} ${null!==(OO=yO.lobbyName)&&void 0!==OO?OO:""}`
    }
    const dO = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      BO = "other",
      HO = new Map;
    let QO = null,
      hO = new Map;

    function VO() {
      HO.clear(), QO = null
    }

    function tO(OO, yO, EO, kO) {
      var zO, VO;
      const tO = nO();
      if (null === tO) return;
      tO !== QO && (HO.clear(), QO = tO);
      const gO = (0, LO.n)(OO, {}),
        wO = "string" === typeof gO.opts ? gO.opts : null,
        bO = "string" === typeof gO.top ? gO.top : null,
        DO = JSON.stringify(null !== (zO = gO.around) && void 0 !== zO ? zO : null),
        UO = function(OO) {
          var yO;
          const EO = null === (yO = (0, LO.n)(OO, null)) || void 0 === yO ? void 0 : yO.leaderboard;
          return "string" === typeof EO ? EO : ""
        }(wO),
        RO = null !== (VO = dO.get(UO)) && void 0 !== VO ? VO : BO;
      let KO = hO.get(RO);
      void 0 === KO && (KO = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, hO.set(RO, KO)), KO.rasters++, KO.pixels += yO * EO, KO.ms += kO;
      const cO = HO.get(UO);
      void 0 === cO ? KO.first++ : cO.text === OO ? KO.same++ : cO.top !== bO ? KO.top++ : cO.around !== DO ? KO.around++ : KO.opts++, HO.set(UO, {
        text: OO,
        top: bO,
        around: DO
      })
    }

    function gO() {
      const OO = hO;
      return hO = new Map, OO
    }
  },
  7137: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      startBoardRasterDebug: () => wO
    });
    var kO = EO(7146);
    const LO = 6e4,
      zO = 5,
      nO = [...kO.d.values(), kO.e];
    var dO = EO(1527);
    const BO = 1e3,
      HO = [];
    let QO = 0,
      hO = 0,
      VO = 0,
      tO = 0,
      gO = !1;

    function wO() {
      (0, dO.p)() && (0, dO.y)((() => {
        DO(), UO()
      })), tO = Date.now(), document.addEventListener("visibilitychange", (() => {
        gO ||= document.hidden
      })), setInterval(bO, BO)
    }

    function bO() {
      const OO = Date.now(),
        yO = Math.max(0, OO - tO);
      tO = OO;
      const EO = gO || document.hidden;
      if (gO = document.hidden, null === (0, kO.j)()) return DO(), void(0, kO.g)();
      hO += yO, EO && (VO += yO), hO >= LO && DO()
    }

    function DO() {
      const OO = (0, kO.n)();
      if (0 === OO.size && (0 === hO || VO >= hO)) return hO = 0, void(VO = 0);
      const yO = function(OO) {
        let {
          minute: yO,
          hubMs: EO,
          hiddenMs: kO,
          counts: LO
        } = OO;
        const zO = [`boards v1 min=${yO} hubS=${Math.round(EO/1e3)} hidS=${Math.round(kO/1e3)}`];
        for (const dO of nO) {
          const OO = LO.get(dO);
          if (void 0 === OO || 0 === OO.rasters) continue;
          const yO = (OO.pixels / 1e6).toFixed(1);
          zO.push(`${dO}=${OO.rasters}/${OO.first}/${OO.same}/${OO.top}/${OO.around}/${OO.opts}/${yO}/${Math.round(OO.ms)}`)
        }
        return 1 === zO.length && zO.push("none"), zO.join(" ")
      }({
        minute: QO,
        hubMs: hO,
        hiddenMs: VO,
        counts: OO
      });
      QO++, hO = 0, VO = 0, (0, dO.p)() ? (HO.push(yO), HO.length >= zO && UO()) : (0, dO.j)("boards", yO)
    }

    function UO() {
      for (const OO of HO.splice(0))(0, dO.j)("boards", OO)
    }
  },
  7154: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => wO,
      i: () => gO,
      m: () => VO,
      n: () => QO,
      q: () => hO
    });
    var kO = EO(3784),
      LO = EO(404);
    const zO = 1024,
      nO = 1536,
      dO = 2 * kO.j + 1,
      BO = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      HO = 1.5;

    function QO(OO, yO, EO) {
      if ("string" !== typeof OO) return yO;
      try {
        const EO = JSON.parse(OO);
        return EO && "object" === typeof EO ? EO : yO
      } catch (kO) {
        return void 0 !== EO && console.error(`Couldn't parse ${EO}`, kO), yO
      }
    }

    function hO(OO) {
      return QO(OO, null, "a leaderboard's rows")
    }

    function VO(OO, yO) {
      var EO, kO;
      return null !== yO && void 0 !== yO ? yO : {
        status: null !== (EO = OO.status) && void 0 !== EO ? EO : "loading",
        entries: null !== (kO = OO.entries) && void 0 !== kO ? kO : []
      }
    }

    function tO(OO, yO) {
      return "number" === typeof OO && Number.isFinite(OO) && OO > 0 ? OO : yO
    }

    function gO(OO, yO) {
      const EO = tO(OO.size, 1);
      let kO = tO(OO.width, tO(2.5 * EO, 2.5)),
        LO = tO(OO.height, tO(3.75 * EO, 3.75));
      Number.isFinite(zO * LO / kO) && Number.isFinite(nO * kO / LO) || (kO = 2.5, LO = 3.75);
      const dO = LO / kO,
        BO = Math.max(1, Math.min(zO, yO / dO));
      return {
        width: kO,
        height: LO,
        layoutWidth: Math.max(zO, nO / dO),
        layoutHeight: Math.max(nO, zO * dO),
        pixelWidth: Math.round(BO),
        pixelHeight: Math.round(Math.max(1, Math.min(yO, BO * dO)))
      }
    }

    function wO(OO, yO, EO, nO, QO, hO) {
      OO.setTransform(1, 0, 0, 1, 0, 0), OO.fillStyle = LO.v.defaultNameTagBackground, OO.fillRect(0, 0, yO, EO), OO.scale(yO / nO.layoutWidth, EO / nO.layoutHeight), OO.translate((nO.layoutWidth - zO) / 2, 0),
        function(OO, yO, EO, zO) {
          var nO, QO, hO, VO;
          const {
            top: tO,
            around: gO,
            showPlayerText: wO,
            localPlayerDbId: UO
          } = EO, {
            whiteUiText: RO,
            grayUiText: KO,
            yellowUiText: cO
          } = LO.v;
          OO.textBaseline = "middle";
          const FO = function(yO, EO, kO, LO, zO, nO) {
              let dO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              OO.font = `bold ${LO}px 'Jetbrains Mono', monospace`, OO.fillStyle = zO, OO.textAlign = dO;
              let BO = yO.replace(/[\r\n\t]/g, " ");
              if (OO.measureText(BO).width > nO) {
                for (; BO.length > 0 && OO.measureText(`${BO}\u2026`).width > nO;) BO = BO.slice(0, -1);
                BO += "\u2026"
              }
              OO.fillText(BO, EO, kO)
            },
            fO = yO => {
              OO.fillStyle = RO, OO.globalAlpha = .15, OO.fillRect(24, yO, 976, 2), OO.globalAlpha = 1
            },
            GO = null === UO ? null : (0, LO.$b)(UO),
            ZO = OO => null !== GO && OO.playerHash === GO,
            vO = bO(tO.entries, kO.l),
            JO = "ready" === tO.status && vO.length > 0,
            pO = null === gO ? [] : bO(gO.entries, dO),
            mO = vO.some(ZO),
            jO = null === gO ? null : function(OO) {
              const yO = OO;
              if (!yO || !Number.isFinite(yO.rank) || !Number.isFinite(yO.tied) || !Number.isFinite(yO.total)) return null;
              return yO
            }(gO.standing),
            sO = pO.find(ZO),
            oO = vO.find(ZO),
            iO = null === jO || void 0 === sO ? null : {
              value: sO.value,
              rank: jO.rank
            },
            lO = DO(vO, void 0 === oO || oO.value === (null === iO || void 0 === iO ? void 0 : iO.value) ? iO : null),
            TO = DO(pO, iO),
            uO = (OO, yO) => {
              const EO = OO.findIndex(ZO);
              return EO >= 0 ? yO[EO] : null
            },
            qO = null !== (nO = null !== (QO = null === jO || void 0 === jO ? void 0 : jO.rank) && void 0 !== QO ? QO : uO(pO, TO)) && void 0 !== nO ? nO : uO(vO, lO);
          OO.font = "bold 34px 'Jetbrains Mono', monospace";
          const xO = [...JO ? lO : [], ...mO ? [] : TO],
            NO = Math.min(280, Math.max(0, ...xO.map((yO => OO.measureText(BO.format(yO)).width)))),
            IO = NO <= 80,
            YO = IO ? 80 : 32 + NO,
            XO = IO ? 148 : YO + 28,
            aO = 660 - XO;
          FO(`TOP ${kO.l}  /  ALL TIME`, 24, 52, 28, KO, 976), FO(wO ? String(null !== (hO = yO.title) && void 0 !== hO ? hO : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, RO, 976), FO("RANK", 32, 174, 28, KO, XO - 40), FO("PLAYER", XO, 174, 28, KO, aO), FO(wO ? String(null !== (VO = yO.scoreLabel) && void 0 !== VO ? VO : "Score").slice(0, 24) : "Score", 992, 174, 28, KO, 304, "right"), fO(202);
          const CO = (zO - 232) / (kO.l + HO + dO),
            PO = 208 + kO.l * CO,
            rO = PO + HO * CO,
            WO = (yO, EO, kO, LO) => {
              const zO = ZO(yO);
              OO.fillStyle = zO ? cO : RO, OO.globalAlpha = zO ? .15 : LO ? .035 : 0, OO.fillRect(24, kO - CO / 2 + 1, 976, CO - 2), OO.globalAlpha = 1;
              const nO = zO ? cO : RO;
              FO(BO.format(EO), YO, kO, 34, nO, IO ? 80 : NO, IO ? "center" : "right"), FO(wO ? String(yO.name).slice(0, 64) : "Player", XO, kO, 34, nO, aO);
              const dO = BO.format(yO.value);
              FO(OO.measureText(dO).width > 304 ? yO.value.toExponential(6) : dO, 992, kO, 34, nO, 304, "right")
            };
          if (JO)
            for (const [kO, LO] of vO.entries()) WO(LO, lO[kO], 208 + (kO + .5) * CO, kO % 2 === 0);
          else {
            const OO = "error" === tO.status,
              yO = OO ? "Couldn't load leaderboard" : "ready" === tO.status ? "No scores yet" : "Loading leaderboard\u2026",
              EO = OO ? "Trying again shortly" : "ready" === tO.status ? "Be the first on the board!" : "Fetching the top players",
              kO = (208 + PO) / 2;
            FO(yO, 512, kO - 28, 40, OO ? LO.v.redUiText : RO, 960, "center"), FO(EO, 512, kO + 27, 30, KO, 960, "center")
          }
          const AO = PO + HO * CO / 2;
          if (null === qO) fO(AO);
          else {
            const yO = null === jO ? 0 : jO.tied - 1,
              EO = `YOUR RANK #${BO.format(qO)}${null===jO?"":` of ${BO.format(jO.total)}`}`;
            OO.font = "bold 36px 'Jetbrains Mono', monospace";
            const kO = Math.max(20, Math.min(36, Math.floor(34560 / OO.measureText(EO).width)));
            FO(EO, 512, AO - (yO > 0 ? 15 : 0), kO, cO, 960, "center"), yO > 0 && FO(`Tied with ${BO.format(yO)} other${1===yO?"":"s"}`, 512, AO + 24, 24, KO, 960, "center")
          }
          if (null === gO) return;
          const eO = rO + dO * CO / 2;
          if (mO) FO(`You're in the top ${kO.l}!`, 512, eO, 40, cO, 960, "center");
          else if (0 === pO.length) FO("You're not on this board yet", 512, eO, 34, KO, 960, "center");
          else
            for (const [kO, LO] of pO.entries()) WO(LO, TO[kO], rO + (kO + .5) * CO, kO % 2 === 0)
        }(OO, QO, hO, nO.layoutHeight)
    }

    function bO(OO, yO) {
      return Array.isArray(OO) ? OO.slice(0, yO).filter((OO => OO && Number.isFinite(OO.rank) && Number.isFinite(OO.value))) : []
    }

    function DO(OO, yO) {
      const EO = [];
      let kO = !1;
      return OO.forEach(((LO, zO) => {
        if (null !== yO && LO.value === yO.value) return void EO.push(yO.rank);
        const nO = zO > 0 && LO.value === OO[zO - 1].value;
        nO || (kO = 0 === zO && 1 !== LO.rank), EO.push(nO && !kO ? EO[zO - 1] : LO.rank)
      })), EO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);