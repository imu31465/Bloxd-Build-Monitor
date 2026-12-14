export const id = 9;
export const ids = [9];
export const modules = {
  7141: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => YT,
      c: () => GT,
      d: () => mT,
      h: () => xT,
      l: () => WT,
      o: () => BT
    });
    var dT = NT(1706),
      yT = NT(7147);
    const rT = "skyblock_hub";

    function xT() {
      var TT;
      const wT = (0, dT.e)();
      return wT.gameNameWithVariation !== rT || null === wT.websocketUrl ? null : `${wT.websocketUrl} ${null!==(TT=wT.lobbyName)&&void 0!==TT?TT:""}`
    }
    const YT = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      GT = "other",
      oT = new Map;
    let VT = null,
      hT = new Map;

    function mT() {
      oT.clear(), VT = null
    }

    function WT(TT, wT, NT, dT) {
      var rT, mT;
      const WT = xT();
      if (null === WT) return;
      WT !== VT && (oT.clear(), VT = WT);
      const BT = (0, yT.j)(TT, {}),
        FT = "string" === typeof BT.opts ? BT.opts : null,
        RT = "string" === typeof BT.top ? BT.top : null,
        ST = JSON.stringify(null !== (rT = BT.around) && void 0 !== rT ? rT : null),
        AT = function(TT) {
          var wT;
          const NT = null === (wT = (0, yT.j)(TT, null)) || void 0 === wT ? void 0 : wT.leaderboard;
          return "string" === typeof NT ? NT : ""
        }(FT),
        DT = null !== (mT = YT.get(AT)) && void 0 !== mT ? mT : GT;
      let MT = hT.get(DT);
      void 0 === MT && (MT = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, hT.set(DT, MT)), MT.rasters++, MT.pixels += wT * NT, MT.ms += dT;
      const uT = oT.get(AT);
      void 0 === uT ? MT.first++ : uT.text === TT ? MT.same++ : uT.top !== RT ? MT.top++ : uT.around !== ST ? MT.around++ : MT.opts++, oT.set(AT, {
        text: TT,
        top: RT,
        around: ST
      })
    }

    function BT() {
      const TT = hT;
      return hT = new Map, TT
    }
  },
  7139: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      startBoardRasterDebug: () => FT
    });
    var dT = NT(7141);
    const yT = 6e4,
      rT = 5,
      xT = [...dT.b.values(), dT.c];
    var YT = NT(1608);
    const GT = 1e3,
      oT = [];
    let VT = 0,
      hT = 0,
      mT = 0,
      WT = 0,
      BT = !1;

    function FT() {
      (0, YT.p)() && (0, YT.B)((() => {
        ST(), AT()
      })), WT = Date.now(), document.addEventListener("visibilitychange", (() => {
        BT ||= document.hidden
      })), setInterval(RT, GT)
    }

    function RT() {
      const TT = Date.now(),
        wT = Math.max(0, TT - WT);
      WT = TT;
      const NT = BT || document.hidden;
      if (BT = document.hidden, null === (0, dT.h)()) return ST(), void(0, dT.d)();
      hT += wT, NT && (mT += wT), hT >= yT && ST()
    }

    function ST() {
      const TT = (0, dT.o)();
      if (0 === TT.size && (0 === hT || mT >= hT)) return hT = 0, void(mT = 0);
      const wT = function(TT) {
        let {
          minute: wT,
          hubMs: NT,
          hiddenMs: dT,
          counts: yT
        } = TT;
        const rT = [`boards v1 min=${wT} hubS=${Math.round(NT/1e3)} hidS=${Math.round(dT/1e3)}`];
        for (const YT of xT) {
          const TT = yT.get(YT);
          if (void 0 === TT || 0 === TT.rasters) continue;
          const wT = (TT.pixels / 1e6).toFixed(1);
          rT.push(`${YT}=${TT.rasters}/${TT.first}/${TT.same}/${TT.top}/${TT.around}/${TT.opts}/${wT}/${Math.round(TT.ms)}`)
        }
        return 1 === rT.length && rT.push("none"), rT.join(" ")
      }({
        minute: VT,
        hubMs: hT,
        hiddenMs: mT,
        counts: TT
      });
      VT++, hT = 0, mT = 0, (0, YT.p)() ? (oT.push(wT), oT.length >= rT && AT()) : (0, YT.h)("boards", wT)
    }

    function AT() {
      for (const TT of oT.splice(0))(0, YT.h)("boards", TT)
    }
  },
  7147: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => FT,
      h: () => BT,
      i: () => mT,
      j: () => VT,
      n: () => hT
    });
    var dT = NT(3777),
      yT = NT(433);
    const rT = 1024,
      xT = 1536,
      YT = 2 * dT.l + 1,
      GT = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      oT = 1.5;

    function VT(TT, wT, NT) {
      if ("string" !== typeof TT) return wT;
      try {
        const NT = JSON.parse(TT);
        return NT && "object" === typeof NT ? NT : wT
      } catch (dT) {
        return void 0 !== NT && console.error(`Couldn't parse ${NT}`, dT), wT
      }
    }

    function hT(TT) {
      return VT(TT, null, "a leaderboard's rows")
    }

    function mT(TT, wT) {
      var NT, dT;
      return null !== wT && void 0 !== wT ? wT : {
        status: null !== (NT = TT.status) && void 0 !== NT ? NT : "loading",
        entries: null !== (dT = TT.entries) && void 0 !== dT ? dT : []
      }
    }

    function WT(TT, wT) {
      return "number" === typeof TT && Number.isFinite(TT) && TT > 0 ? TT : wT
    }

    function BT(TT, wT) {
      const NT = WT(TT.size, 1);
      let dT = WT(TT.width, WT(2.5 * NT, 2.5)),
        yT = WT(TT.height, WT(3.75 * NT, 3.75));
      Number.isFinite(rT * yT / dT) && Number.isFinite(xT * dT / yT) || (dT = 2.5, yT = 3.75);
      const YT = yT / dT,
        GT = Math.max(1, Math.min(rT, wT / YT));
      return {
        width: dT,
        height: yT,
        layoutWidth: Math.max(rT, xT / YT),
        layoutHeight: Math.max(xT, rT * YT),
        pixelWidth: Math.round(GT),
        pixelHeight: Math.round(Math.max(1, Math.min(wT, GT * YT)))
      }
    }

    function FT(TT, wT, NT, xT, VT, hT) {
      TT.setTransform(1, 0, 0, 1, 0, 0), TT.fillStyle = yT.y.defaultNameTagBackground, TT.fillRect(0, 0, wT, NT), TT.scale(wT / xT.layoutWidth, NT / xT.layoutHeight), TT.translate((xT.layoutWidth - rT) / 2, 0),
        function(TT, wT, NT, rT) {
          var xT, VT, hT, mT;
          const {
            top: WT,
            around: BT,
            showPlayerText: FT,
            localPlayerDbId: AT
          } = NT, {
            whiteUiText: DT,
            grayUiText: MT,
            yellowUiText: uT
          } = yT.y;
          TT.textBaseline = "middle";
          const fT = function(wT, NT, dT, yT, rT, xT) {
              let YT = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              TT.font = `bold ${yT}px 'Jetbrains Mono', monospace`, TT.fillStyle = rT, TT.textAlign = YT;
              let GT = wT.replace(/[\r\n\t]/g, " ");
              if (TT.measureText(GT).width > xT) {
                for (; GT.length > 0 && TT.measureText(`${GT}\u2026`).width > xT;) GT = GT.slice(0, -1);
                GT += "\u2026"
              }
              TT.fillText(GT, NT, dT)
            },
            kT = wT => {
              TT.fillStyle = DT, TT.globalAlpha = .15, TT.fillRect(24, wT, 976, 2), TT.globalAlpha = 1
            },
            XT = null === AT ? null : (0, yT.tc)(AT),
            UT = TT => null !== XT && TT.playerHash === XT,
            lT = RT(WT.entries, dT.p),
            bT = "ready" === WT.status && lT.length > 0,
            gT = null === BT ? [] : RT(BT.entries, YT),
            eT = lT.some(UT),
            LT = null === BT ? null : function(TT) {
              const wT = TT;
              if (!wT || !Number.isFinite(wT.rank) || !Number.isFinite(wT.tied) || !Number.isFinite(wT.total)) return null;
              return wT
            }(BT.standing),
            ET = gT.find(UT),
            iT = lT.find(UT),
            cT = null === LT || void 0 === ET ? null : {
              value: ET.value,
              rank: LT.rank
            },
            KT = ST(lT, void 0 === iT || iT.value === (null === cT || void 0 === cT ? void 0 : cT.value) ? cT : null),
            jT = ST(gT, cT),
            PT = (TT, wT) => {
              const NT = TT.findIndex(UT);
              return NT >= 0 ? wT[NT] : null
            },
            qT = null !== (xT = null !== (VT = null === LT || void 0 === LT ? void 0 : LT.rank) && void 0 !== VT ? VT : PT(gT, jT)) && void 0 !== xT ? xT : PT(lT, KT);
          TT.font = "bold 34px 'Jetbrains Mono', monospace";
          const zT = [...bT ? KT : [], ...eT ? [] : jT],
            sT = Math.min(280, Math.max(0, ...zT.map((wT => TT.measureText(GT.format(wT)).width)))),
            aT = sT <= 80,
            pT = aT ? 80 : 32 + sT,
            nT = aT ? 148 : pT + 28,
            vT = 660 - nT;
          fT(`TOP ${dT.p}  /  ALL TIME`, 24, 52, 28, MT, 976), fT(FT ? String(null !== (hT = wT.title) && void 0 !== hT ? hT : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, DT, 976), fT("RANK", 32, 174, 28, MT, nT - 40), fT("PLAYER", nT, 174, 28, MT, vT), fT(FT ? String(null !== (mT = wT.scoreLabel) && void 0 !== mT ? mT : "Score").slice(0, 24) : "Score", 992, 174, 28, MT, 304, "right"), kT(202);
          const JT = (rT - 232) / (dT.p + oT + YT),
            OT = 208 + dT.p * JT,
            CT = OT + oT * JT,
            ZT = (wT, NT, dT, yT) => {
              const rT = UT(wT);
              TT.fillStyle = rT ? uT : DT, TT.globalAlpha = rT ? .15 : yT ? .035 : 0, TT.fillRect(24, dT - JT / 2 + 1, 976, JT - 2), TT.globalAlpha = 1;
              const xT = rT ? uT : DT;
              fT(GT.format(NT), pT, dT, 34, xT, aT ? 80 : sT, aT ? "center" : "right"), fT(FT ? String(wT.name).slice(0, 64) : "Player", nT, dT, 34, xT, vT);
              const YT = GT.format(wT.value);
              fT(TT.measureText(YT).width > 304 ? wT.value.toExponential(6) : YT, 992, dT, 34, xT, 304, "right")
            };
          if (bT)
            for (const [dT, yT] of lT.entries()) ZT(yT, KT[dT], 208 + (dT + .5) * JT, dT % 2 === 0);
          else {
            const TT = "error" === WT.status,
              wT = TT ? "Couldn't load leaderboard" : "ready" === WT.status ? "No scores yet" : "Loading leaderboard\u2026",
              NT = TT ? "Trying again shortly" : "ready" === WT.status ? "Be the first on the board!" : "Fetching the top players",
              dT = (208 + OT) / 2;
            fT(wT, 512, dT - 28, 40, TT ? yT.y.redUiText : DT, 960, "center"), fT(NT, 512, dT + 27, 30, MT, 960, "center")
          }
          const IT = OT + oT * JT / 2;
          if (null === qT) kT(IT);
          else {
            const wT = null === LT ? 0 : LT.tied - 1,
              NT = `YOUR RANK #${GT.format(qT)}${null===LT?"":` of ${GT.format(LT.total)}`}`;
            TT.font = "bold 36px 'Jetbrains Mono', monospace";
            const dT = Math.max(20, Math.min(36, Math.floor(34560 / TT.measureText(NT).width)));
            fT(NT, 512, IT - (wT > 0 ? 15 : 0), dT, uT, 960, "center"), wT > 0 && fT(`Tied with ${GT.format(wT)} other${1===wT?"":"s"}`, 512, IT + 24, 24, MT, 960, "center")
          }
          if (null === BT) return;
          const tT = CT + YT * JT / 2;
          if (eT) fT(`You're in the top ${dT.p}!`, 512, tT, 40, uT, 960, "center");
          else if (0 === gT.length) fT("You're not on this board yet", 512, tT, 34, MT, 960, "center");
          else
            for (const [dT, yT] of gT.entries()) ZT(yT, jT[dT], CT + (dT + .5) * JT, dT % 2 === 0)
        }(TT, VT, hT, xT.layoutHeight)
    }

    function RT(TT, wT) {
      return Array.isArray(TT) ? TT.slice(0, wT).filter((TT => TT && Number.isFinite(TT.rank) && Number.isFinite(TT.value))) : []
    }

    function ST(TT, wT) {
      const NT = [];
      let dT = !1;
      return TT.forEach(((yT, rT) => {
        if (null !== wT && yT.value === wT.value) return void NT.push(wT.rank);
        const xT = rT > 0 && yT.value === TT[rT - 1].value;
        xT || (dT = 0 === rT && 1 !== yT.rank), NT.push(xT && !dT ? NT[rT - 1] : yT.rank)
      })), NT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);