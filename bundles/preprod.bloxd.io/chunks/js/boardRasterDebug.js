export const id = 9;
export const ids = [9];
export const modules = {
  6324: (II, RI, sI) => {
    sI.d(RI, {
      b: () => gI,
      f: () => MI,
      j: () => cI,
      l: () => eI,
      p: () => zI,
      r: () => JI
    });
    var WI = sI(1686),
      QI = sI(6326);
    const TI = "skyblock_hub";

    function eI() {
      var II;
      const RI = (0, WI.b)();
      return RI.gameNameWithVariation !== TI || null === RI.websocketUrl ? null : `${RI.websocketUrl} ${null!==(II=RI.lobbyName)&&void 0!==II?II:""}`
    }
    const gI = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      MI = "other",
      OI = new Map;
    let lI = null,
      AI = new Map;

    function cI() {
      OI.clear(), lI = null
    }

    function zI(II, RI, sI, WI) {
      var TI, cI;
      const zI = eI();
      if (null === zI) return;
      zI !== lI && (OI.clear(), lI = zI);
      const JI = (0, QI.l)(II, {}),
        qI = "string" === typeof JI.opts ? JI.opts : null,
        XI = "string" === typeof JI.top ? JI.top : null,
        wI = JSON.stringify(null !== (TI = JI.around) && void 0 !== TI ? TI : null),
        EI = function(II) {
          var RI;
          const sI = null === (RI = (0, QI.l)(II, null)) || void 0 === RI ? void 0 : RI.leaderboard;
          return "string" === typeof sI ? sI : ""
        }(qI),
        kI = null !== (cI = gI.get(EI)) && void 0 !== cI ? cI : MI;
      let bI = AI.get(kI);
      void 0 === bI && (bI = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, AI.set(kI, bI)), bI.rasters++, bI.pixels += RI * sI, bI.ms += WI;
      const xI = OI.get(EI);
      void 0 === xI ? bI.first++ : xI.text === II ? bI.same++ : xI.top !== XI ? bI.top++ : xI.around !== wI ? bI.around++ : bI.opts++, OI.set(EI, {
        text: II,
        top: XI,
        around: wI
      })
    }

    function JI() {
      const II = AI;
      return AI = new Map, II
    }
  },
  6316: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      startBoardRasterDebug: () => qI
    });
    var WI = sI(6324);
    const QI = 6e4,
      TI = 5,
      eI = [...WI.b.values(), WI.f];
    var gI = sI(4371);
    const MI = 1e3,
      OI = [];
    let lI = 0,
      AI = 0,
      cI = 0,
      zI = 0,
      JI = !1;

    function qI() {
      (0, gI.z)() && (0, gI.J)((() => {
        wI(), EI()
      })), zI = Date.now(), document.addEventListener("visibilitychange", (() => {
        JI ||= document.hidden
      })), setInterval(XI, MI)
    }

    function XI() {
      const II = Date.now(),
        RI = Math.max(0, II - zI);
      zI = II;
      const sI = JI || document.hidden;
      if (JI = document.hidden, null === (0, WI.l)()) return wI(), void(0, WI.j)();
      AI += RI, sI && (cI += RI), AI >= QI && wI()
    }

    function wI() {
      const II = (0, WI.r)();
      if (0 === II.size && (0 === AI || cI >= AI)) return AI = 0, void(cI = 0);
      const RI = function(II) {
        let {
          minute: RI,
          hubMs: sI,
          hiddenMs: WI,
          counts: QI
        } = II;
        const TI = [`boards v1 min=${RI} hubS=${Math.round(sI/1e3)} hidS=${Math.round(WI/1e3)}`];
        for (const gI of eI) {
          const II = QI.get(gI);
          if (void 0 === II || 0 === II.rasters) continue;
          const RI = (II.pixels / 1e6).toFixed(1);
          TI.push(`${gI}=${II.rasters}/${II.first}/${II.same}/${II.top}/${II.around}/${II.opts}/${RI}/${Math.round(II.ms)}`)
        }
        return 1 === TI.length && TI.push("none"), TI.join(" ")
      }({
        minute: lI,
        hubMs: AI,
        hiddenMs: cI,
        counts: II
      });
      lI++, AI = 0, cI = 0, (0, gI.z)() ? (OI.push(RI), OI.length >= TI && EI()) : (0, gI.o)("boards", RI)
    }

    function EI() {
      for (const II of OI.splice(0))(0, gI.o)("boards", II)
    }
  },
  6326: (II, RI, sI) => {
    sI.d(RI, {
      b: () => qI,
      f: () => JI,
      j: () => cI,
      l: () => lI,
      m: () => AI
    });
    var WI = sI(3432),
      QI = sI(421);
    const TI = 1024,
      eI = 1536,
      gI = 2 * WI.m + 1,
      MI = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      OI = 1.5;

    function lI(II, RI, sI) {
      if ("string" !== typeof II) return RI;
      try {
        const sI = JSON.parse(II);
        return sI && "object" === typeof sI ? sI : RI
      } catch (WI) {
        return void 0 !== sI && console.error(`Couldn't parse ${sI}`, WI), RI
      }
    }

    function AI(II) {
      return lI(II, null, "a leaderboard's rows")
    }

    function cI(II, RI) {
      var sI, WI;
      return null !== RI && void 0 !== RI ? RI : {
        status: null !== (sI = II.status) && void 0 !== sI ? sI : "loading",
        entries: null !== (WI = II.entries) && void 0 !== WI ? WI : []
      }
    }

    function zI(II, RI) {
      return "number" === typeof II && Number.isFinite(II) && II > 0 ? II : RI
    }

    function JI(II, RI) {
      const sI = zI(II.size, 1);
      let WI = zI(II.width, zI(2.5 * sI, 2.5)),
        QI = zI(II.height, zI(3.75 * sI, 3.75));
      Number.isFinite(TI * QI / WI) && Number.isFinite(eI * WI / QI) || (WI = 2.5, QI = 3.75);
      const gI = QI / WI,
        MI = Math.max(1, Math.min(TI, RI / gI));
      return {
        width: WI,
        height: QI,
        layoutWidth: Math.max(TI, eI / gI),
        layoutHeight: Math.max(eI, TI * gI),
        pixelWidth: Math.round(MI),
        pixelHeight: Math.round(Math.max(1, Math.min(RI, MI * gI)))
      }
    }

    function qI(II, RI, sI, eI, lI, AI) {
      II.setTransform(1, 0, 0, 1, 0, 0), II.fillStyle = QI.L.defaultNameTagBackground, II.fillRect(0, 0, RI, sI), II.scale(RI / eI.layoutWidth, sI / eI.layoutHeight), II.translate((eI.layoutWidth - TI) / 2, 0),
        function(II, RI, sI, TI) {
          var eI, lI, AI, cI;
          const {
            top: zI,
            around: JI,
            showPlayerText: qI,
            localPlayerDbId: EI
          } = sI, {
            whiteUiText: kI,
            grayUiText: bI,
            yellowUiText: xI
          } = QI.L;
          II.textBaseline = "middle";
          const SI = function(RI, sI, WI, QI, TI, eI) {
              let gI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              II.font = `bold ${QI}px 'Jetbrains Mono', monospace`, II.fillStyle = TI, II.textAlign = gI;
              let MI = RI.replace(/[\r\n\t]/g, " ");
              if (II.measureText(MI).width > eI) {
                for (; MI.length > 0 && II.measureText(`${MI}\u2026`).width > eI;) MI = MI.slice(0, -1);
                MI += "\u2026"
              }
              II.fillText(MI, sI, WI)
            },
            HI = RI => {
              II.fillStyle = kI, II.globalAlpha = .15, II.fillRect(24, RI, 976, 2), II.globalAlpha = 1
            },
            pI = null === EI ? null : (0, QI.Kc)(EI),
            vI = II => null !== pI && II.playerHash === pI,
            KI = XI(zI.entries, WI.q),
            rI = "ready" === zI.status && KI.length > 0,
            dI = null === JI ? [] : XI(JI.entries, gI),
            jI = KI.some(vI),
            nI = null === JI ? null : function(II) {
              const RI = II;
              if (!RI || !Number.isFinite(RI.rank) || !Number.isFinite(RI.tied) || !Number.isFinite(RI.total)) return null;
              return RI
            }(JI.standing),
            ZI = dI.find(vI),
            LI = KI.find(vI),
            CI = null === nI || void 0 === ZI ? null : {
              value: ZI.value,
              rank: nI.rank
            },
            FI = wI(KI, void 0 === LI || LI.value === (null === CI || void 0 === CI ? void 0 : CI.value) ? CI : null),
            iI = wI(dI, CI),
            mI = (II, RI) => {
              const sI = II.findIndex(vI);
              return sI >= 0 ? RI[sI] : null
            },
            VI = null !== (eI = null !== (lI = null === nI || void 0 === nI ? void 0 : nI.rank) && void 0 !== lI ? lI : mI(dI, iI)) && void 0 !== eI ? eI : mI(KI, FI);
          II.font = "bold 34px 'Jetbrains Mono', monospace";
          const DI = [...rI ? FI : [], ...jI ? [] : iI],
            BI = Math.min(280, Math.max(0, ...DI.map((RI => II.measureText(MI.format(RI)).width)))),
            tI = BI <= 80,
            fI = tI ? 80 : 32 + BI,
            YI = tI ? 148 : fI + 28,
            UI = 660 - YI;
          SI(`TOP ${WI.q}  /  ALL TIME`, 24, 52, 28, bI, 976), SI(qI ? String(null !== (AI = RI.title) && void 0 !== AI ? AI : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, kI, 976), SI("RANK", 32, 174, 28, bI, YI - 40), SI("PLAYER", YI, 174, 28, bI, UI), SI(qI ? String(null !== (cI = RI.scoreLabel) && void 0 !== cI ? cI : "Score").slice(0, 24) : "Score", 992, 174, 28, bI, 304, "right"), HI(202);
          const GI = (TI - 232) / (WI.q + OI + gI),
            uI = 208 + WI.q * GI,
            NI = uI + OI * GI,
            aI = (RI, sI, WI, QI) => {
              const TI = vI(RI);
              II.fillStyle = TI ? xI : kI, II.globalAlpha = TI ? .15 : QI ? .035 : 0, II.fillRect(24, WI - GI / 2 + 1, 976, GI - 2), II.globalAlpha = 1;
              const eI = TI ? xI : kI;
              SI(MI.format(sI), fI, WI, 34, eI, tI ? 80 : BI, tI ? "center" : "right"), SI(qI ? String(RI.name).slice(0, 64) : "Player", YI, WI, 34, eI, UI);
              const gI = MI.format(RI.value);
              SI(II.measureText(gI).width > 304 ? RI.value.toExponential(6) : gI, 992, WI, 34, eI, 304, "right")
            };
          if (rI)
            for (const [WI, QI] of KI.entries()) aI(QI, FI[WI], 208 + (WI + .5) * GI, WI % 2 === 0);
          else {
            const II = "error" === zI.status,
              RI = II ? "Couldn't load leaderboard" : "ready" === zI.status ? "No scores yet" : "Loading leaderboard\u2026",
              sI = II ? "Trying again shortly" : "ready" === zI.status ? "Be the first on the board!" : "Fetching the top players",
              WI = (208 + uI) / 2;
            SI(RI, 512, WI - 28, 40, II ? QI.L.redUiText : kI, 960, "center"), SI(sI, 512, WI + 27, 30, bI, 960, "center")
          }
          const oI = uI + OI * GI / 2;
          if (null === VI) HI(oI);
          else {
            const RI = null === nI ? 0 : nI.tied - 1,
              sI = `YOUR RANK #${MI.format(VI)}${null===nI?"":` of ${MI.format(nI.total)}`}`;
            II.font = "bold 36px 'Jetbrains Mono', monospace";
            const WI = Math.max(20, Math.min(36, Math.floor(34560 / II.measureText(sI).width)));
            SI(sI, 512, oI - (RI > 0 ? 15 : 0), WI, xI, 960, "center"), RI > 0 && SI(`Tied with ${MI.format(RI)} other${1===RI?"":"s"}`, 512, oI + 24, 24, bI, 960, "center")
          }
          if (null === JI) return;
          const PI = NI + gI * GI / 2;
          if (jI) SI(`You're in the top ${WI.q}!`, 512, PI, 40, xI, 960, "center");
          else if (0 === dI.length) SI("You're not on this board yet", 512, PI, 34, bI, 960, "center");
          else
            for (const [WI, QI] of dI.entries()) aI(QI, iI[WI], NI + (WI + .5) * GI, WI % 2 === 0)
        }(II, lI, AI, eI.layoutHeight)
    }

    function XI(II, RI) {
      return Array.isArray(II) ? II.slice(0, RI).filter((II => II && Number.isFinite(II.rank) && Number.isFinite(II.value))) : []
    }

    function wI(II, RI) {
      const sI = [];
      let WI = !1;
      return II.forEach(((QI, TI) => {
        if (null !== RI && QI.value === RI.value) return void sI.push(RI.rank);
        const eI = TI > 0 && QI.value === II[TI - 1].value;
        eI || (WI = 0 === TI && 1 !== QI.rank), sI.push(eI && !WI ? sI[TI - 1] : QI.rank)
      })), sI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);