export const id = 9;
export const ids = [9];
export const modules = {
  7626: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => uO,
      d: () => kO,
      h: () => gO,
      k: () => IO,
      o: () => zO,
      p: () => EO
    });
    var TO = MO(1779),
      SO = MO(7629);
    const HO = "skyblock_hub";

    function IO() {
      var OO;
      const DO = (0, TO.b)();
      return DO.gameNameWithVariation !== HO || null === DO.websocketUrl ? null : `${DO.websocketUrl} ${null!==(OO=DO.lobbyName)&&void 0!==OO?OO:""}`
    }
    const uO = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      kO = "other",
      aO = new Map;
    let QO = null,
      LO = new Map;

    function gO() {
      aO.clear(), QO = null
    }

    function zO(OO, DO, MO, TO) {
      var HO, gO;
      const zO = IO();
      if (null === zO) return;
      zO !== QO && (aO.clear(), QO = zO);
      const EO = (0, SO.m)(OO, {}),
        PO = "string" === typeof EO.opts ? EO.opts : null,
        xO = "string" === typeof EO.top ? EO.top : null,
        XO = JSON.stringify(null !== (HO = EO.around) && void 0 !== HO ? HO : null),
        pO = function(OO) {
          var DO;
          const MO = null === (DO = (0, SO.m)(OO, null)) || void 0 === DO ? void 0 : DO.leaderboard;
          return "string" === typeof MO ? MO : ""
        }(PO),
        wO = null !== (gO = uO.get(pO)) && void 0 !== gO ? gO : kO;
      let CO = LO.get(wO);
      void 0 === CO && (CO = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, LO.set(wO, CO)), CO.rasters++, CO.pixels += DO * MO, CO.ms += TO;
      const ZO = aO.get(pO);
      void 0 === ZO ? CO.first++ : ZO.text === OO ? CO.same++ : ZO.top !== xO ? CO.top++ : ZO.around !== XO ? CO.around++ : CO.opts++, aO.set(pO, {
        text: OO,
        top: xO,
        around: XO
      })
    }

    function EO() {
      const OO = LO;
      return LO = new Map, OO
    }
  },
  7617: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      startBoardRasterDebug: () => PO
    });
    var TO = MO(7626);
    const SO = 6e4,
      HO = 5,
      IO = [...TO.c.values(), TO.d];
    var uO = MO(1687);
    const kO = 1e3,
      aO = [];
    let QO = 0,
      LO = 0,
      gO = 0,
      zO = 0,
      EO = !1;

    function PO() {
      (0, uO.m)() && (0, uO.s)((() => {
        XO(), pO()
      })), zO = Date.now(), document.addEventListener("visibilitychange", (() => {
        EO ||= document.hidden
      })), setInterval(xO, kO)
    }

    function xO() {
      const OO = Date.now(),
        DO = Math.max(0, OO - zO);
      zO = OO;
      const MO = EO || document.hidden;
      if (EO = document.hidden, null === (0, TO.k)()) return XO(), void(0, TO.h)();
      LO += DO, MO && (gO += DO), LO >= SO && XO()
    }

    function XO() {
      const OO = (0, TO.p)();
      if (0 === OO.size && (0 === LO || gO >= LO)) return LO = 0, void(gO = 0);
      const DO = function(OO) {
        let {
          minute: DO,
          hubMs: MO,
          hiddenMs: TO,
          counts: SO
        } = OO;
        const HO = [`boards v1 min=${DO} hubS=${Math.round(MO/1e3)} hidS=${Math.round(TO/1e3)}`];
        for (const uO of IO) {
          const OO = SO.get(uO);
          if (void 0 === OO || 0 === OO.rasters) continue;
          const DO = (OO.pixels / 1e6).toFixed(1);
          HO.push(`${uO}=${OO.rasters}/${OO.first}/${OO.same}/${OO.top}/${OO.around}/${OO.opts}/${DO}/${Math.round(OO.ms)}`)
        }
        return 1 === HO.length && HO.push("none"), HO.join(" ")
      }({
        minute: QO,
        hubMs: LO,
        hiddenMs: gO,
        counts: OO
      });
      QO++, LO = 0, gO = 0, (0, uO.m)() ? (aO.push(DO), aO.length >= HO && pO()) : (0, uO.f)("boards", DO)
    }

    function pO() {
      for (const OO of aO.splice(0))(0, uO.f)("boards", OO)
    }
  },
  7629: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => PO,
      i: () => EO,
      j: () => gO,
      m: () => QO,
      p: () => LO
    });
    var TO = MO(3911),
      SO = MO(390);
    const HO = 1024,
      IO = 1536,
      uO = 2 * TO.n + 1,
      kO = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      aO = 1.5;

    function QO(OO, DO, MO) {
      if ("string" !== typeof OO) return DO;
      try {
        const MO = JSON.parse(OO);
        return MO && "object" === typeof MO ? MO : DO
      } catch (TO) {
        return void 0 !== MO && console.error(`Couldn't parse ${MO}`, TO), DO
      }
    }

    function LO(OO) {
      return QO(OO, null, "a leaderboard's rows")
    }

    function gO(OO, DO) {
      var MO, TO;
      return null !== DO && void 0 !== DO ? DO : {
        status: null !== (MO = OO.status) && void 0 !== MO ? MO : "loading",
        entries: null !== (TO = OO.entries) && void 0 !== TO ? TO : []
      }
    }

    function zO(OO, DO) {
      return "number" === typeof OO && Number.isFinite(OO) && OO > 0 ? OO : DO
    }

    function EO(OO, DO) {
      const MO = zO(OO.size, 1);
      let TO = zO(OO.width, zO(2.5 * MO, 2.5)),
        SO = zO(OO.height, zO(3.75 * MO, 3.75));
      Number.isFinite(HO * SO / TO) && Number.isFinite(IO * TO / SO) || (TO = 2.5, SO = 3.75);
      const uO = SO / TO,
        kO = Math.max(1, Math.min(HO, DO / uO));
      return {
        width: TO,
        height: SO,
        layoutWidth: Math.max(HO, IO / uO),
        layoutHeight: Math.max(IO, HO * uO),
        pixelWidth: Math.round(kO),
        pixelHeight: Math.round(Math.max(1, Math.min(DO, kO * uO)))
      }
    }

    function PO(OO, DO, MO, IO, QO, LO) {
      OO.setTransform(1, 0, 0, 1, 0, 0), OO.fillStyle = SO.H.defaultNameTagBackground, OO.fillRect(0, 0, DO, MO), OO.scale(DO / IO.layoutWidth, MO / IO.layoutHeight), OO.translate((IO.layoutWidth - HO) / 2, 0),
        function(OO, DO, MO, HO) {
          var IO, QO, LO, gO;
          const {
            top: zO,
            around: EO,
            showPlayerText: PO,
            localPlayerDbId: pO
          } = MO, {
            whiteUiText: wO,
            grayUiText: CO,
            yellowUiText: ZO
          } = SO.H;
          OO.textBaseline = "middle";
          const KO = function(DO, MO, TO, SO, HO, IO) {
              let uO = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              OO.font = `bold ${SO}px 'Jetbrains Mono', monospace`, OO.fillStyle = HO, OO.textAlign = uO;
              let kO = DO.replace(/[\r\n\t]/g, " ");
              if (OO.measureText(kO).width > IO) {
                for (; kO.length > 0 && OO.measureText(`${kO}\u2026`).width > IO;) kO = kO.slice(0, -1);
                kO += "\u2026"
              }
              OO.fillText(kO, MO, TO)
            },
            UO = DO => {
              OO.fillStyle = wO, OO.globalAlpha = .15, OO.fillRect(24, DO, 976, 2), OO.globalAlpha = 1
            },
            sO = null === pO ? null : (0, SO.zc)(pO),
            AO = OO => null !== sO && OO.playerHash === sO,
            RO = xO(zO.entries, TO.q),
            jO = "ready" === zO.status && RO.length > 0,
            eO = null === EO ? [] : xO(EO.entries, uO),
            yO = RO.some(AO),
            iO = null === EO ? null : function(OO) {
              const DO = OO;
              if (!DO || !Number.isFinite(DO.rank) || !Number.isFinite(DO.tied) || !Number.isFinite(DO.total)) return null;
              return DO
            }(EO.standing),
            YO = eO.find(AO),
            WO = RO.find(AO),
            fO = null === iO || void 0 === YO ? null : {
              value: YO.value,
              rank: iO.rank
            },
            NO = XO(RO, void 0 === WO || WO.value === (null === fO || void 0 === fO ? void 0 : fO.value) ? fO : null),
            lO = XO(eO, fO),
            dO = (OO, DO) => {
              const MO = OO.findIndex(AO);
              return MO >= 0 ? DO[MO] : null
            },
            qO = null !== (IO = null !== (QO = null === iO || void 0 === iO ? void 0 : iO.rank) && void 0 !== QO ? QO : dO(eO, lO)) && void 0 !== IO ? IO : dO(RO, NO);
          OO.font = "bold 34px 'Jetbrains Mono', monospace";
          const hO = [...jO ? NO : [], ...yO ? [] : lO],
            rO = Math.min(280, Math.max(0, ...hO.map((DO => OO.measureText(kO.format(DO)).width)))),
            cO = rO <= 80,
            JO = cO ? 80 : 32 + rO,
            BO = cO ? 148 : JO + 28,
            mO = 660 - BO;
          KO(`TOP ${TO.q}  /  ALL TIME`, 24, 52, 28, CO, 976), KO(PO ? String(null !== (LO = DO.title) && void 0 !== LO ? LO : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, wO, 976), KO("RANK", 32, 174, 28, CO, BO - 40), KO("PLAYER", BO, 174, 28, CO, mO), KO(PO ? String(null !== (gO = DO.scoreLabel) && void 0 !== gO ? gO : "Score").slice(0, 24) : "Score", 992, 174, 28, CO, 304, "right"), UO(202);
          const FO = (HO - 232) / (TO.q + aO + uO),
            tO = 208 + TO.q * FO,
            oO = tO + aO * FO,
            vO = (DO, MO, TO, SO) => {
              const HO = AO(DO);
              OO.fillStyle = HO ? ZO : wO, OO.globalAlpha = HO ? .15 : SO ? .035 : 0, OO.fillRect(24, TO - FO / 2 + 1, 976, FO - 2), OO.globalAlpha = 1;
              const IO = HO ? ZO : wO;
              KO(kO.format(MO), JO, TO, 34, IO, cO ? 80 : rO, cO ? "center" : "right"), KO(PO ? String(DO.name).slice(0, 64) : "Player", BO, TO, 34, IO, mO);
              const uO = kO.format(DO.value);
              KO(OO.measureText(uO).width > 304 ? DO.value.toExponential(6) : uO, 992, TO, 34, IO, 304, "right")
            };
          if (jO)
            for (const [TO, SO] of RO.entries()) vO(SO, NO[TO], 208 + (TO + .5) * FO, TO % 2 === 0);
          else {
            const OO = "error" === zO.status,
              DO = OO ? "Couldn't load leaderboard" : "ready" === zO.status ? "No scores yet" : "Loading leaderboard\u2026",
              MO = OO ? "Trying again shortly" : "ready" === zO.status ? "Be the first on the board!" : "Fetching the top players",
              TO = (208 + tO) / 2;
            KO(DO, 512, TO - 28, 40, OO ? SO.H.redUiText : wO, 960, "center"), KO(MO, 512, TO + 27, 30, CO, 960, "center")
          }
          const VO = tO + aO * FO / 2;
          if (null === qO) UO(VO);
          else {
            const DO = null === iO ? 0 : iO.tied - 1,
              MO = `YOUR RANK #${kO.format(qO)}${null===iO?"":` of ${kO.format(iO.total)}`}`;
            OO.font = "bold 36px 'Jetbrains Mono', monospace";
            const TO = Math.max(20, Math.min(36, Math.floor(34560 / OO.measureText(MO).width)));
            KO(MO, 512, VO - (DO > 0 ? 15 : 0), TO, ZO, 960, "center"), DO > 0 && KO(`Tied with ${kO.format(DO)} other${1===DO?"":"s"}`, 512, VO + 24, 24, CO, 960, "center")
          }
          if (null === EO) return;
          const bO = oO + uO * FO / 2;
          if (yO) KO(`You're in the top ${TO.q}!`, 512, bO, 40, ZO, 960, "center");
          else if (0 === eO.length) KO("You're not on this board yet", 512, bO, 34, CO, 960, "center");
          else
            for (const [TO, SO] of eO.entries()) vO(SO, lO[TO], oO + (TO + .5) * FO, TO % 2 === 0)
        }(OO, QO, LO, IO.layoutHeight)
    }

    function xO(OO, DO) {
      return Array.isArray(OO) ? OO.slice(0, DO).filter((OO => OO && Number.isFinite(OO.rank) && Number.isFinite(OO.value))) : []
    }

    function XO(OO, DO) {
      const MO = [];
      let TO = !1;
      return OO.forEach(((SO, HO) => {
        if (null !== DO && SO.value === DO.value) return void MO.push(DO.rank);
        const IO = HO > 0 && SO.value === OO[HO - 1].value;
        IO || (TO = 0 === HO && 1 !== SO.rank), MO.push(IO && !TO ? MO[HO - 1] : SO.rank)
      })), MO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);