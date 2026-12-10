export const id = 9;
export const ids = [9];
export const modules = {
  7103: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => KN,
      e: () => HN,
      i: () => dN,
      m: () => uN,
      p: () => LN,
      s: () => BN
    });
    var tN = eN(1650),
      ON = eN(7106);
    const VN = "skyblock_hub";

    function uN() {
      var NN;
      const nN = (0, tN.b)();
      return nN.gameNameWithVariation !== VN || null === nN.websocketUrl ? null : `${nN.websocketUrl} ${null!==(NN=nN.lobbyName)&&void 0!==NN?NN:""}`
    }
    const KN = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      HN = "other",
      FN = new Map;
    let fN = null,
      rN = new Map;

    function dN() {
      FN.clear(), fN = null
    }

    function LN(NN, nN, eN, tN) {
      var VN, dN;
      const LN = uN();
      if (null === LN) return;
      LN !== fN && (FN.clear(), fN = LN);
      const BN = (0, ON.n)(NN, {}),
        jN = "string" === typeof BN.opts ? BN.opts : null,
        TN = "string" === typeof BN.top ? BN.top : null,
        hN = JSON.stringify(null !== (VN = BN.around) && void 0 !== VN ? VN : null),
        RN = function(NN) {
          var nN;
          const eN = null === (nN = (0, ON.n)(NN, null)) || void 0 === nN ? void 0 : nN.leaderboard;
          return "string" === typeof eN ? eN : ""
        }(jN),
        XN = null !== (dN = KN.get(RN)) && void 0 !== dN ? dN : HN;
      let YN = rN.get(XN);
      void 0 === YN && (YN = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, rN.set(XN, YN)), YN.rasters++, YN.pixels += nN * eN, YN.ms += tN;
      const gN = FN.get(RN);
      void 0 === gN ? YN.first++ : gN.text === NN ? YN.same++ : gN.top !== TN ? YN.top++ : gN.around !== hN ? YN.around++ : YN.opts++, FN.set(RN, {
        text: NN,
        top: TN,
        around: hN
      })
    }

    function BN() {
      const NN = rN;
      return rN = new Map, NN
    }
  },
  7096: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      startBoardRasterDebug: () => jN
    });
    var tN = eN(7103);
    const ON = 6e4,
      VN = 5,
      uN = [...tN.c.values(), tN.e];
    var KN = eN(2892);
    const HN = 1e3,
      FN = [];
    let fN = 0,
      rN = 0,
      dN = 0,
      LN = 0,
      BN = !1;

    function jN() {
      (0, KN.p)() && (0, KN.x)((() => {
        hN(), RN()
      })), LN = Date.now(), document.addEventListener("visibilitychange", (() => {
        BN ||= document.hidden
      })), setInterval(TN, HN)
    }

    function TN() {
      const NN = Date.now(),
        nN = Math.max(0, NN - LN);
      LN = NN;
      const eN = BN || document.hidden;
      if (BN = document.hidden, null === (0, tN.m)()) return hN(), void(0, tN.i)();
      rN += nN, eN && (dN += nN), rN >= ON && hN()
    }

    function hN() {
      const NN = (0, tN.s)();
      if (0 === NN.size && (0 === rN || dN >= rN)) return rN = 0, void(dN = 0);
      const nN = function(NN) {
        let {
          minute: nN,
          hubMs: eN,
          hiddenMs: tN,
          counts: ON
        } = NN;
        const VN = [`boards v1 min=${nN} hubS=${Math.round(eN/1e3)} hidS=${Math.round(tN/1e3)}`];
        for (const KN of uN) {
          const NN = ON.get(KN);
          if (void 0 === NN || 0 === NN.rasters) continue;
          const nN = (NN.pixels / 1e6).toFixed(1);
          VN.push(`${KN}=${NN.rasters}/${NN.first}/${NN.same}/${NN.top}/${NN.around}/${NN.opts}/${nN}/${Math.round(NN.ms)}`)
        }
        return 1 === VN.length && VN.push("none"), VN.join(" ")
      }({
        minute: fN,
        hubMs: rN,
        hiddenMs: dN,
        counts: NN
      });
      fN++, rN = 0, dN = 0, (0, KN.p)() ? (FN.push(nN), FN.length >= VN && RN()) : (0, KN.l)("boards", nN)
    }

    function RN() {
      for (const NN of FN.splice(0))(0, KN.l)("boards", NN)
    }
  },
  7106: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => jN,
      g: () => BN,
      k: () => dN,
      n: () => fN,
      q: () => rN
    });
    var tN = eN(3723),
      ON = eN(448);
    const VN = 1024,
      uN = 1536,
      KN = 2 * tN.k + 1,
      HN = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      FN = 1.5;

    function fN(NN, nN, eN) {
      if ("string" !== typeof NN) return nN;
      try {
        const eN = JSON.parse(NN);
        return eN && "object" === typeof eN ? eN : nN
      } catch (tN) {
        return void 0 !== eN && console.error(`Couldn't parse ${eN}`, tN), nN
      }
    }

    function rN(NN) {
      return fN(NN, null, "a leaderboard's rows")
    }

    function dN(NN, nN) {
      var eN, tN;
      return null !== nN && void 0 !== nN ? nN : {
        status: null !== (eN = NN.status) && void 0 !== eN ? eN : "loading",
        entries: null !== (tN = NN.entries) && void 0 !== tN ? tN : []
      }
    }

    function LN(NN, nN) {
      return "number" === typeof NN && Number.isFinite(NN) && NN > 0 ? NN : nN
    }

    function BN(NN, nN) {
      const eN = LN(NN.size, 1);
      let tN = LN(NN.width, LN(2.5 * eN, 2.5)),
        ON = LN(NN.height, LN(3.75 * eN, 3.75));
      Number.isFinite(VN * ON / tN) && Number.isFinite(uN * tN / ON) || (tN = 2.5, ON = 3.75);
      const KN = ON / tN,
        HN = Math.max(1, Math.min(VN, nN / KN));
      return {
        width: tN,
        height: ON,
        layoutWidth: Math.max(VN, uN / KN),
        layoutHeight: Math.max(uN, VN * KN),
        pixelWidth: Math.round(HN),
        pixelHeight: Math.round(Math.max(1, Math.min(nN, HN * KN)))
      }
    }

    function jN(NN, nN, eN, uN, fN, rN) {
      NN.setTransform(1, 0, 0, 1, 0, 0), NN.fillStyle = ON.S.defaultNameTagBackground, NN.fillRect(0, 0, nN, eN), NN.scale(nN / uN.layoutWidth, eN / uN.layoutHeight), NN.translate((uN.layoutWidth - VN) / 2, 0),
        function(NN, nN, eN, VN) {
          var uN, fN, rN, dN;
          const {
            top: LN,
            around: BN,
            showPlayerText: jN,
            localPlayerDbId: RN
          } = eN, {
            whiteUiText: XN,
            grayUiText: YN,
            yellowUiText: gN
          } = ON.S;
          NN.textBaseline = "middle";
          const JN = function(nN, eN, tN, ON, VN, uN) {
              let KN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              NN.font = `bold ${ON}px 'Jetbrains Mono', monospace`, NN.fillStyle = VN, NN.textAlign = KN;
              let HN = nN.replace(/[\r\n\t]/g, " ");
              if (NN.measureText(HN).width > uN) {
                for (; HN.length > 0 && NN.measureText(`${HN}\u2026`).width > uN;) HN = HN.slice(0, -1);
                HN += "\u2026"
              }
              NN.fillText(HN, eN, tN)
            },
            iN = nN => {
              NN.fillStyle = XN, NN.globalAlpha = .15, NN.fillRect(24, nN, 976, 2), NN.globalAlpha = 1
            },
            wN = null === RN ? null : (0, ON.Tc)(RN),
            ZN = NN => null !== wN && NN.playerHash === wN,
            bN = TN(LN.entries, tN.l),
            GN = "ready" === LN.status && bN.length > 0,
            sN = null === BN ? [] : TN(BN.entries, KN),
            cN = bN.some(ZN),
            oN = null === BN ? null : function(NN) {
              const nN = NN;
              if (!nN || !Number.isFinite(nN.rank) || !Number.isFinite(nN.tied) || !Number.isFinite(nN.total)) return null;
              return nN
            }(BN.standing),
            yN = sN.find(ZN),
            CN = bN.find(ZN),
            MN = null === oN || void 0 === yN ? null : {
              value: yN.value,
              rank: oN.rank
            },
            DN = hN(bN, void 0 === CN || CN.value === (null === MN || void 0 === MN ? void 0 : MN.value) ? MN : null),
            pN = hN(sN, MN),
            vN = (NN, nN) => {
              const eN = NN.findIndex(ZN);
              return eN >= 0 ? nN[eN] : null
            },
            IN = null !== (uN = null !== (fN = null === oN || void 0 === oN ? void 0 : oN.rank) && void 0 !== fN ? fN : vN(sN, pN)) && void 0 !== uN ? uN : vN(bN, DN);
          NN.font = "bold 34px 'Jetbrains Mono', monospace";
          const SN = [...GN ? DN : [], ...cN ? [] : pN],
            kN = Math.min(280, Math.max(0, ...SN.map((nN => NN.measureText(HN.format(nN)).width)))),
            UN = kN <= 80,
            QN = UN ? 80 : 32 + kN,
            lN = UN ? 148 : QN + 28,
            xN = 660 - lN;
          JN(`TOP ${tN.l}  /  ALL TIME`, 24, 52, 28, YN, 976), JN(jN ? String(null !== (rN = nN.title) && void 0 !== rN ? rN : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, XN, 976), JN("RANK", 32, 174, 28, YN, lN - 40), JN("PLAYER", lN, 174, 28, YN, xN), JN(jN ? String(null !== (dN = nN.scoreLabel) && void 0 !== dN ? dN : "Score").slice(0, 24) : "Score", 992, 174, 28, YN, 304, "right"), iN(202);
          const aN = (VN - 232) / (tN.l + FN + KN),
            PN = 208 + tN.l * aN,
            EN = PN + FN * aN,
            mN = (nN, eN, tN, ON) => {
              const VN = ZN(nN);
              NN.fillStyle = VN ? gN : XN, NN.globalAlpha = VN ? .15 : ON ? .035 : 0, NN.fillRect(24, tN - aN / 2 + 1, 976, aN - 2), NN.globalAlpha = 1;
              const uN = VN ? gN : XN;
              JN(HN.format(eN), QN, tN, 34, uN, UN ? 80 : kN, UN ? "center" : "right"), JN(jN ? String(nN.name).slice(0, 64) : "Player", lN, tN, 34, uN, xN);
              const KN = HN.format(nN.value);
              JN(NN.measureText(KN).width > 304 ? nN.value.toExponential(6) : KN, 992, tN, 34, uN, 304, "right")
            };
          if (GN)
            for (const [tN, ON] of bN.entries()) mN(ON, DN[tN], 208 + (tN + .5) * aN, tN % 2 === 0);
          else {
            const NN = "error" === LN.status,
              nN = NN ? "Couldn't load leaderboard" : "ready" === LN.status ? "No scores yet" : "Loading leaderboard\u2026",
              eN = NN ? "Trying again shortly" : "ready" === LN.status ? "Be the first on the board!" : "Fetching the top players",
              tN = (208 + PN) / 2;
            JN(nN, 512, tN - 28, 40, NN ? ON.S.redUiText : XN, 960, "center"), JN(eN, 512, tN + 27, 30, YN, 960, "center")
          }
          const WN = PN + FN * aN / 2;
          if (null === IN) iN(WN);
          else {
            const nN = null === oN ? 0 : oN.tied - 1,
              eN = `YOUR RANK #${HN.format(IN)}${null===oN?"":` of ${HN.format(oN.total)}`}`;
            NN.font = "bold 36px 'Jetbrains Mono', monospace";
            const tN = Math.max(20, Math.min(36, Math.floor(34560 / NN.measureText(eN).width)));
            JN(eN, 512, WN - (nN > 0 ? 15 : 0), tN, gN, 960, "center"), nN > 0 && JN(`Tied with ${HN.format(nN)} other${1===nN?"":"s"}`, 512, WN + 24, 24, YN, 960, "center")
          }
          if (null === BN) return;
          const zN = EN + KN * aN / 2;
          if (cN) JN(`You're in the top ${tN.l}!`, 512, zN, 40, gN, 960, "center");
          else if (0 === sN.length) JN("You're not on this board yet", 512, zN, 34, YN, 960, "center");
          else
            for (const [tN, ON] of sN.entries()) mN(ON, pN[tN], EN + (tN + .5) * aN, tN % 2 === 0)
        }(NN, fN, rN, uN.layoutHeight)
    }

    function TN(NN, nN) {
      return Array.isArray(NN) ? NN.slice(0, nN).filter((NN => NN && Number.isFinite(NN.rank) && Number.isFinite(NN.value))) : []
    }

    function hN(NN, nN) {
      const eN = [];
      let tN = !1;
      return NN.forEach(((ON, VN) => {
        if (null !== nN && ON.value === nN.value) return void eN.push(nN.rank);
        const uN = VN > 0 && ON.value === NN[VN - 1].value;
        uN || (tN = 0 === VN && 1 !== ON.rank), eN.push(uN && !tN ? eN[VN - 1] : ON.rank)
      })), eN
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);