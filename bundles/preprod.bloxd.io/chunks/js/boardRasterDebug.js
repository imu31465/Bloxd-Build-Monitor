export const id = 9;
export const ids = [9];
export const modules = {
  7734: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI,
      e: () => wI,
      f: () => kI,
      i: () => EI,
      m: () => eI,
      p: () => PI
    });
    var pI = iI(1829),
      rI = iI(7736);
    const mI = "skyblock_hub";

    function EI() {
      var II;
      const JI = (0, pI.c)();
      return JI.gameNameWithVariation !== mI || null === JI.websocketUrl ? null : `${JI.websocketUrl} ${null!==(II=JI.lobbyName)&&void 0!==II?II:""}`
    }
    const gI = new Map([
        ["richest", "rich"],
        ["skill_level_v2_foraging", "forag"],
        ["skill_level_v2_combat", "combat"],
        ["skill_level_v2_mining", "mining"],
        ["skill_level_v2_farming", "farm"],
        ["skill_level_v2_fishing", "fish"]
      ]),
      wI = "other",
      MI = new Map;
    let uI = null,
      xI = new Map;

    function kI() {
      MI.clear(), uI = null
    }

    function eI(II, JI, iI, pI) {
      var mI, kI;
      const eI = EI();
      if (null === eI) return;
      eI !== uI && (MI.clear(), uI = eI);
      const PI = (0, rI.k)(II, {}),
        DI = "string" === typeof PI.opts ? PI.opts : null,
        LI = "string" === typeof PI.top ? PI.top : null,
        XI = JSON.stringify(null !== (mI = PI.around) && void 0 !== mI ? mI : null),
        HI = function(II) {
          var JI;
          const iI = null === (JI = (0, rI.k)(II, null)) || void 0 === JI ? void 0 : JI.leaderboard;
          return "string" === typeof iI ? iI : ""
        }(DI),
        qI = null !== (kI = gI.get(HI)) && void 0 !== kI ? kI : wI;
      let hI = xI.get(qI);
      void 0 === hI && (hI = {
        rasters: 0,
        first: 0,
        same: 0,
        top: 0,
        around: 0,
        opts: 0,
        pixels: 0,
        ms: 0
      }, xI.set(qI, hI)), hI.rasters++, hI.pixels += JI * iI, hI.ms += pI;
      const ZI = MI.get(HI);
      void 0 === ZI ? hI.first++ : ZI.text === II ? hI.same++ : ZI.top !== LI ? hI.top++ : ZI.around !== XI ? hI.around++ : hI.opts++, MI.set(HI, {
        text: II,
        top: LI,
        around: XI
      })
    }

    function PI() {
      const II = xI;
      return xI = new Map, II
    }
  },
  7731: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      startBoardRasterDebug: () => DI
    });
    var pI = iI(7734);
    const rI = 6e4,
      mI = 5,
      EI = [...pI.d.values(), pI.e];
    var gI = iI(1746);
    const wI = 1e3,
      MI = [];
    let uI = 0,
      xI = 0,
      kI = 0,
      eI = 0,
      PI = !1;

    function DI() {
      (0, gI.u)() && (0, gI.A)((() => {
        XI(), HI()
      })), eI = Date.now(), document.addEventListener("visibilitychange", (() => {
        PI ||= document.hidden
      })), setInterval(LI, wI)
    }

    function LI() {
      const II = Date.now(),
        JI = Math.max(0, II - eI);
      eI = II;
      const iI = PI || document.hidden;
      if (PI = document.hidden, null === (0, pI.i)()) return XI(), void(0, pI.f)();
      xI += JI, iI && (kI += JI), xI >= rI && XI()
    }

    function XI() {
      const II = (0, pI.p)();
      if (0 === II.size && (0 === xI || kI >= xI)) return xI = 0, void(kI = 0);
      const JI = function(II) {
        let {
          minute: JI,
          hubMs: iI,
          hiddenMs: pI,
          counts: rI
        } = II;
        const mI = [`boards v1 min=${JI} hubS=${Math.round(iI/1e3)} hidS=${Math.round(pI/1e3)}`];
        for (const gI of EI) {
          const II = rI.get(gI);
          if (void 0 === II || 0 === II.rasters) continue;
          const JI = (II.pixels / 1e6).toFixed(1);
          mI.push(`${gI}=${II.rasters}/${II.first}/${II.same}/${II.top}/${II.around}/${II.opts}/${JI}/${Math.round(II.ms)}`)
        }
        return 1 === mI.length && mI.push("none"), mI.join(" ")
      }({
        minute: uI,
        hubMs: xI,
        hiddenMs: kI,
        counts: II
      });
      uI++, xI = 0, kI = 0, (0, gI.u)() ? (MI.push(JI), MI.length >= mI && HI()) : (0, gI.k)("boards", JI)
    }

    function HI() {
      for (const II of MI.splice(0))(0, gI.k)("boards", II)
    }
  },
  7736: (II, JI, iI) => {
    iI.d(JI, {
      b: () => DI,
      e: () => PI,
      h: () => kI,
      k: () => uI,
      o: () => xI
    });
    var pI = iI(4034),
      rI = iI(468);
    const mI = 1024,
      EI = 1536,
      gI = 2 * pI.n + 1,
      wI = new Intl.NumberFormat("en", {
        maximumSignificantDigits: 15
      }),
      MI = 1.5;

    function uI(II, JI, iI) {
      if ("string" !== typeof II) return JI;
      try {
        const iI = JSON.parse(II);
        return iI && "object" === typeof iI ? iI : JI
      } catch (pI) {
        return void 0 !== iI && console.error(`Couldn't parse ${iI}`, pI), JI
      }
    }

    function xI(II) {
      return uI(II, null, "a leaderboard's rows")
    }

    function kI(II, JI) {
      var iI, pI;
      return null !== JI && void 0 !== JI ? JI : {
        status: null !== (iI = II.status) && void 0 !== iI ? iI : "loading",
        entries: null !== (pI = II.entries) && void 0 !== pI ? pI : []
      }
    }

    function eI(II, JI) {
      return "number" === typeof II && Number.isFinite(II) && II > 0 ? II : JI
    }

    function PI(II, JI) {
      const iI = eI(II.size, 1);
      let pI = eI(II.width, eI(2.5 * iI, 2.5)),
        rI = eI(II.height, eI(3.75 * iI, 3.75));
      Number.isFinite(mI * rI / pI) && Number.isFinite(EI * pI / rI) || (pI = 2.5, rI = 3.75);
      const gI = rI / pI,
        wI = Math.max(1, Math.min(mI, JI / gI));
      return {
        width: pI,
        height: rI,
        layoutWidth: Math.max(mI, EI / gI),
        layoutHeight: Math.max(EI, mI * gI),
        pixelWidth: Math.round(wI),
        pixelHeight: Math.round(Math.max(1, Math.min(JI, wI * gI)))
      }
    }

    function DI(II, JI, iI, EI, uI, xI) {
      II.setTransform(1, 0, 0, 1, 0, 0), II.fillStyle = rI.D.defaultNameTagBackground, II.fillRect(0, 0, JI, iI), II.scale(JI / EI.layoutWidth, iI / EI.layoutHeight), II.translate((EI.layoutWidth - mI) / 2, 0),
        function(II, JI, iI, mI) {
          var EI, uI, xI, kI;
          const {
            top: eI,
            around: PI,
            showPlayerText: DI,
            localPlayerDbId: HI
          } = iI, {
            whiteUiText: qI,
            grayUiText: hI,
            yellowUiText: ZI
          } = rI.D;
          II.textBaseline = "middle";
          const KI = function(JI, iI, pI, rI, mI, EI) {
              let gI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : "left";
              II.font = `bold ${rI}px 'Jetbrains Mono', monospace`, II.fillStyle = mI, II.textAlign = gI;
              let wI = JI.replace(/[\r\n\t]/g, " ");
              if (II.measureText(wI).width > EI) {
                for (; wI.length > 0 && II.measureText(`${wI}\u2026`).width > EI;) wI = wI.slice(0, -1);
                wI += "\u2026"
              }
              II.fillText(wI, iI, pI)
            },
            yI = JI => {
              II.fillStyle = qI, II.globalAlpha = .15, II.fillRect(24, JI, 976, 2), II.globalAlpha = 1
            },
            cI = null === HI ? null : (0, rI.zc)(HI),
            nI = II => null !== cI && II.playerHash === cI,
            CI = LI(eI.entries, pI.o),
            FI = "ready" === eI.status && CI.length > 0,
            NI = null === PI ? [] : LI(PI.entries, gI),
            AI = CI.some(nI),
            VI = null === PI ? null : function(II) {
              const JI = II;
              if (!JI || !Number.isFinite(JI.rank) || !Number.isFinite(JI.tied) || !Number.isFinite(JI.total)) return null;
              return JI
            }(PI.standing),
            bI = NI.find(nI),
            WI = CI.find(nI),
            GI = null === VI || void 0 === bI ? null : {
              value: bI.value,
              rank: VI.rank
            },
            jI = XI(CI, void 0 === WI || WI.value === (null === GI || void 0 === GI ? void 0 : GI.value) ? GI : null),
            oI = XI(NI, GI),
            fI = (II, JI) => {
              const iI = II.findIndex(nI);
              return iI >= 0 ? JI[iI] : null
            },
            sI = null !== (EI = null !== (uI = null === VI || void 0 === VI ? void 0 : VI.rank) && void 0 !== uI ? uI : fI(NI, oI)) && void 0 !== EI ? EI : fI(CI, jI);
          II.font = "bold 34px 'Jetbrains Mono', monospace";
          const tI = [...FI ? jI : [], ...AI ? [] : oI],
            SI = Math.min(280, Math.max(0, ...tI.map((JI => II.measureText(wI.format(JI)).width)))),
            TI = SI <= 80,
            dI = TI ? 80 : 32 + SI,
            aI = TI ? 148 : dI + 28,
            OI = 660 - aI;
          KI(`TOP ${pI.o}  /  ALL TIME`, 24, 52, 28, hI, 976), KI(DI ? String(null !== (xI = JI.title) && void 0 !== xI ? xI : "Leaderboard").slice(0, 64) : "Leaderboard", 24, 108, 52, qI, 976), KI("RANK", 32, 174, 28, hI, aI - 40), KI("PLAYER", aI, 174, 28, hI, OI), KI(DI ? String(null !== (kI = JI.scoreLabel) && void 0 !== kI ? kI : "Score").slice(0, 24) : "Score", 992, 174, 28, hI, 304, "right"), yI(202);
          const YI = (mI - 232) / (pI.o + MI + gI),
            RI = 208 + pI.o * YI,
            QI = RI + MI * YI,
            UI = (JI, iI, pI, rI) => {
              const mI = nI(JI);
              II.fillStyle = mI ? ZI : qI, II.globalAlpha = mI ? .15 : rI ? .035 : 0, II.fillRect(24, pI - YI / 2 + 1, 976, YI - 2), II.globalAlpha = 1;
              const EI = mI ? ZI : qI;
              KI(wI.format(iI), dI, pI, 34, EI, TI ? 80 : SI, TI ? "center" : "right"), KI(DI ? String(JI.name).slice(0, 64) : "Player", aI, pI, 34, EI, OI);
              const gI = wI.format(JI.value);
              KI(II.measureText(gI).width > 304 ? JI.value.toExponential(6) : gI, 992, pI, 34, EI, 304, "right")
            };
          if (FI)
            for (const [pI, rI] of CI.entries()) UI(rI, jI[pI], 208 + (pI + .5) * YI, pI % 2 === 0);
          else {
            const II = "error" === eI.status,
              JI = II ? "Couldn't load leaderboard" : "ready" === eI.status ? "No scores yet" : "Loading leaderboard\u2026",
              iI = II ? "Trying again shortly" : "ready" === eI.status ? "Be the first on the board!" : "Fetching the top players",
              pI = (208 + RI) / 2;
            KI(JI, 512, pI - 28, 40, II ? rI.D.redUiText : qI, 960, "center"), KI(iI, 512, pI + 27, 30, hI, 960, "center")
          }
          const lI = RI + MI * YI / 2;
          if (null === sI) yI(lI);
          else {
            const JI = null === VI ? 0 : VI.tied - 1,
              iI = `YOUR RANK #${wI.format(sI)}${null===VI?"":` of ${wI.format(VI.total)}`}`;
            II.font = "bold 36px 'Jetbrains Mono', monospace";
            const pI = Math.max(20, Math.min(36, Math.floor(34560 / II.measureText(iI).width)));
            KI(iI, 512, lI - (JI > 0 ? 15 : 0), pI, ZI, 960, "center"), JI > 0 && KI(`Tied with ${wI.format(JI)} other${1===JI?"":"s"}`, 512, lI + 24, 24, hI, 960, "center")
          }
          if (null === PI) return;
          const vI = QI + gI * YI / 2;
          if (AI) KI(`You're in the top ${pI.o}!`, 512, vI, 40, ZI, 960, "center");
          else if (0 === NI.length) KI("You're not on this board yet", 512, vI, 34, hI, 960, "center");
          else
            for (const [pI, rI] of NI.entries()) UI(rI, oI[pI], QI + (pI + .5) * YI, pI % 2 === 0)
        }(II, uI, xI, EI.layoutHeight)
    }

    function LI(II, JI) {
      return Array.isArray(II) ? II.slice(0, JI).filter((II => II && Number.isFinite(II.rank) && Number.isFinite(II.value))) : []
    }

    function XI(II, JI) {
      const iI = [];
      let pI = !1;
      return II.forEach(((rI, mI) => {
        if (null !== JI && rI.value === JI.value) return void iI.push(JI.rank);
        const EI = mI > 0 && rI.value === II[mI - 1].value;
        EI || (pI = 0 === mI && 1 !== rI.rank), iI.push(EI && !pI ? iI[mI - 1] : rI.rank)
      })), iI
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);