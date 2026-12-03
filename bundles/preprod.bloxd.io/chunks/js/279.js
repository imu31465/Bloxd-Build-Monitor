export const id = 279;
export const ids = [279];
export const modules = {
  44573: (II, RI, sI) => {
    sI.d(RI, {
      d: () => MI,
      g: () => gI
    });
    var WI = sI(39360),
      QI = sI(1468),
      TI = sI(39373),
      eI = sI(1575);

    function gI(II) {
      return `AchievementDifficulty-${II}`
    }

    function MI(II) {
      let {
        difficulty: RI,
        labelShown: sI = !0
      } = II;
      const {
        t: MI
      } = (0, QI.H)(), OI = WI.d.indexOf(RI) + 1;
      return (0, eI.jsxs)("span", {
        className: `AchievementDifficultyPips ${gI(RI)}`,
        children: [(0, eI.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: WI.d.map(((II, RI) => (0, eI.jsx)("span", {
            className: RI < OI ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, II)))
        }), (0, eI.jsx)("span", {
          className: sI ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, TI.h)(MI, RI)
        })]
      })
    }
  },
  44587: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(1468),
      eI = sI(1575);

    function gI(II) {
      let {
        value: RI,
        target: sI,
        compact: WI = !1
      } = II;
      const {
        t: gI,
        selectedLanguage: MI
      } = (0, TI.H)(), OI = gI("achievements:progress", {
        value: RI.toLocaleString(MI.code),
        target: sI.toLocaleString(MI.code)
      });
      return (0, eI.jsxs)("div", {
        className: QI()("AchievementProgress", {
          Compact: WI
        }),
        children: [(0, eI.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": sI,
          "aria-valuenow": RI,
          "aria-valuetext": OI,
          children: (0, eI.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*RI/sI)}%`
            }
          })
        }), (0, eI.jsx)("span", {
          className: "AchievementProgressLabel",
          children: OI
        })]
      })
    }
  },
  44605: (II, RI, sI) => {
    sI.d(RI, {
      e: () => MI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(1468),
      eI = sI(39373),
      gI = sI(1575);

    function MI(II) {
      let {
        view: RI,
        className: sI
      } = II;
      const {
        t: WI
      } = (0, TI.H)(), MI = (0, eI.l)(WI, RI);
      return null !== MI && (0, gI.jsx)("span", {
        className: QI()("AchievementProgressNote", sI),
        title: WI("achievements:progressLimitDetail"),
        children: MI
      })
    }
  },
  44596: (II, RI, sI) => {
    sI.d(RI, {
      b: () => OI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(1468),
      eI = sI(1747),
      gI = sI(39373),
      MI = sI(1575);

    function OI(II) {
      let {
        rarity: RI,
        className: sI
      } = II;
      const {
        t: WI,
        selectedLanguage: OI
      } = (0, TI.H)();
      return (0, MI.jsxs)("span", {
        className: QI()("AchievementRarityLabel", `AchievementRarity-${RI.tier}`, sI),
        children: [(0, MI.jsx)(eI.b, {
          name: "gem"
        }), (0, gI.p)(WI, OI.code, RI)]
      })
    }
  },
  44549: (II, RI, sI) => {
    sI.d(RI, {
      c: () => AI,
      f: () => OI,
      i: () => zI
    });
    var WI = sI(73),
      QI = sI(44506);

    function TI(II) {
      let {
        achRarities: RI
      } = II;
      return new Map(Object.entries(RI).map((II => {
        let [RI, {
          achPercent: sI,
          achTier: WI
        }] = II;
        return [RI, {
          percent: sI,
          tier: WI
        }]
      })))
    }
    var eI = sI(1895),
      gI = sI(1394),
      MI = sI(30);

    function OI() {
      const [II, RI] = (0, WI.useState)((() => QI.achievementClientState.getSnapshot()));
      return (0, WI.useEffect)((() => (RI(QI.achievementClientState.getSnapshot()), QI.achievementClientState.subscribe((() => {
        RI(QI.achievementClientState.getSnapshot())
      })))), []), II
    }
    const lI = new class {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = II, this.now = RI, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      load() {
        const II = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && II - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = II, this.fetchRarities().then((II => {
          this.mocked || this.set(TI(II))
        }), (II => {
          console.error("Failed to load achievement rarities", II)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(II) {
        this.mocked = !0, this.set(TI(II))
      }
      set(II) {
        this.rarities = II;
        for (const RI of this.listeners) RI()
      }
    }((async () => eI.c.makeSocialApiRequest("/social/get-achievement-rarity", await gI.userContextManager.getCurrentUserContext())));

    function AI() {
      const [II, RI] = (0, WI.useState)((() => lI.get()));
      return (0, WI.useEffect)((() => (lI.load(), RI(lI.get()), lI.subscribe((() => {
        RI(lI.get())
      })))), []), II
    }
    const cI = (0, WI.createContext)(null);

    function zI() {
      const II = (0, WI.useContext)(cI),
        {
          gameState: RI
        } = (0, MI.n)(["gameState"]),
        {
          hasRecord: sI
        } = OI();
      return null !== II && void 0 !== II ? II : "inGame" === RI && sI
    }
  },
  44568: (II, RI, sI) => {
    sI.d(RI, {
      d: () => zI,
      h: () => xI,
      i: () => XI,
      j: () => qI,
      m: () => wI,
      n: () => JI,
      q: () => bI,
      s: () => EI,
      u: () => HI
    });
    var WI = sI(252),
      QI = sI(39360),
      TI = sI(39371),
      eI = sI(39369),
      gI = sI(44526),
      MI = sI(39407);
    const OI = new Map;

    function lI(II) {
      let RI = OI.get(II);
      if (!RI) {
        RI = new Map;
        for (const sI of (0, QI.Y)(II)) sI.ids.forEach(((II, WI) => {
          RI.set(II, {
            index: WI + 1,
            count: sI.ids.length
          })
        }));
        OI.set(II, RI)
      }
      return RI
    }

    function AI(II, RI) {
      var sI;
      const WI = null === (sI = RI.progress) || void 0 === sI ? void 0 : sI.counter;
      return II.scope === QI.ab && void 0 !== WI && QI.A.includes(WI)
    }

    function cI(II, RI, sI) {
      var gI, MI, OI, cI;
      const zI = RI.achievements[sI],
        JI = (0, TI.g)(RI.scope, sI),
        qI = Object.hasOwn(II.unlocks, JI) ? II.unlocks[JI] : null,
        XI = null !== qI && !Object.hasOwn(II.claims, JI),
        wI = null !== (gI = null === (MI = zI.progress) || void 0 === MI ? void 0 : MI.target) && void 0 !== gI ? gI : 0,
        EI = zI.progress && (0, TI.g)(RI.scope, zI.progress.counter),
        kI = EI && Object.hasOwn(II.counters, EI) ? II.counters[EI] : 0,
        bI = void 0 !== II.otherPlayer,
        xI = !bI && null === qI && void 0 !== zI.progress && wI > 1;
      return {
        key: JI,
        scope: RI.scope,
        id: sI,
        definition: zI,
        difficulty: (0, QI.L)(zI),
        xp: (0, QI.Z)(zI),
        unlockedAt: qI,
        undated: bI && null !== qI,
        toClaim: XI,
        claimableHere: XI && eI.i.isClaimableIn(JI, II.rewardScopes),
        reward: eI.i.getReward(JI),
        progress: xI ? {
          value: Math.min(kI, wI),
          target: wI
        } : null,
        tier: null !== (OI = lI(RI).get(sI)) && void 0 !== OI ? OI : null,
        hidden: null === qI && !0 === zI.secret,
        meta: AI(RI, zI),
        progressLimit: (0, QI.R)(RI, zI),
        companion: null === qI ? null : null !== (cI = (0, WI.c)(II.companions, JI)) && void 0 !== cI ? cI : null
      }
    }

    function zI(II, RI, sI) {
      var QI, TI;
      const OI = (0, WI.f)();
      for (const WI of RI.achUnlocked) OI[WI] = 0;
      return {
        hasRecord: !0,
        releasedScopes: sI,
        shown: (0, gI.b)(eI.i, sI).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: OI,
        claims: OI,
        counters: (0, WI.f)(),
        xp: null !== (QI = II.achXp) && void 0 !== QI ? QI : 0,
        level: (0, MI.k)(null !== (TI = II.achXp) && void 0 !== TI ? TI : 0),
        unclaimed: [],
        claimable: [],
        showcase: II.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, WI.f)(),
        otherPlayer: {
          secrets: RI.achSecrets
        }
      }
    }

    function JI(II, RI) {
      var sI, QI, TI;
      return null !== (sI = (0, WI.c)(null !== (QI = null === (TI = II.otherPlayer) || void 0 === TI ? void 0 : TI.secrets) && void 0 !== QI ? QI : {}, RI)) && void 0 !== sI ? sI : 0
    }

    function qI(II) {
      const RI = new Map;
      for (const {
          definition: WI
        }
        of II) {
        var sI;
        if (WI.hint) RI.set(WI.hint, (null !== (sI = RI.get(WI.hint)) && void 0 !== sI ? sI : 0) + 1)
      }
      return [...RI]
    }

    function XI(II, RI) {
      const sI = (0, TI.m)(RI),
        WI = sI && II.shown.getAchievementSet(sI.scope);
      return WI && Object.hasOwn(WI.achievements, sI.name) ? cI(II, WI, sI.name) : null
    }

    function wI(II, RI) {
      return Object.keys(RI.achievements).map((sI => cI(II, RI, sI))).filter((II => !II.definition.retired || null !== II.unlockedAt))
    }

    function EI(II, RI) {
      let sI = 0,
        WI = 0,
        eI = 0;
      const gI = (0, QI.$)(RI);
      for (const MI of gI) {
        const gI = (0, QI.Z)(RI.achievements[MI]);
        eI += gI;
        const OI = (0, TI.g)(RI.scope, MI);
        Object.hasOwn(II.unlocks, OI) && (sI++, WI += Object.hasOwn(II.claims, OI) ? gI : 0)
      }
      return sI = Math.min(gI.length, sI + JI(II, RI.scope)), {
        scope: RI.scope,
        unlocked: sI,
        total: gI.length,
        toClaim: II.unclaimed.filter((II => {
          var sI;
          return (null === (sI = (0, TI.m)(II)) || void 0 === sI ? void 0 : sI.scope) === RI.scope
        })).length,
        earnedXp: WI,
        totalXp: eI,
        fraction: 0 === gI.length ? 0 : sI / gI.length,
        mastered: gI.length > 0 && sI === gI.length
      }
    }

    function kI(II) {
      return null === II.progress ? 0 : II.progress.value / II.progress.target
    }

    function bI(II) {
      return null === II.unlockedAt && !II.hidden && !II.definition.retired && null !== II.progress && II.progress.value > 0
    }

    function xI(II, RI) {
      return kI(RI) - kI(II) || II.xp - RI.xp
    }
    const SI = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function HI(II) {
      let RI = II,
        sI = "";
      for (const [WI, QI] of SI)
        for (; RI >= WI;) sI += QI, RI -= WI;
      return sI
    }
  },
  39398: (II, RI, sI) => {
    sI.d(RI, {
      b: () => wI,
      c: () => zI,
      f: () => EI
    });
    var WI = sI(73),
      QI = sI(2077),
      TI = sI.n(QI),
      eI = sI(197),
      gI = sI(2254),
      MI = sI(1895),
      OI = sI(2089),
      lI = sI(1388);
    const AI = new(TI())({
        ttl: 6e4,
        max: 100
      }),
      cI = new Set;

    function zI() {
      AI.clear();
      for (const II of cI) II()
    }

    function JI(II) {
      var RI, sI, WI;
      return `${null!==(RI=II.playerUrlId)&&void 0!==RI?RI:""}|${null!==(sI=II.playerLowerCaseName)&&void 0!==sI?sI:""}|${null!==(WI=II.achScope)&&void 0!==WI?WI:""}|${!0===II.achAll}`
    }
    const qI = new Set([420, 435]);

    function XI(II, RI) {
      const sI = JI(RI),
        WI = AI.get(sI);
      if ((null === WI || void 0 === WI ? void 0 : WI.userContext) === II) return WI.response;
      const QI = MI.c.makeSocialApiRequest("/social/get-player-achievements", II, RI).then((II => function(II) {
        var RI, sI;
        return null === II.achView ? II : {
          ...II,
          achReleasedScopes: null !== (RI = II.achReleasedScopes) && void 0 !== RI ? RI : [],
          achOwnAll: null !== (sI = II.achOwnAll) && void 0 !== sI ? sI : null
        }
      }(II)));
      return AI.set(sI, {
        userContext: II,
        response: QI
      }), QI.catch((II => {
        var RI;
        ! function(II) {
          II instanceof eI.c && qI.has(II.httpCode) || (0, gI.reportClientError)("uncaught", II, `achievements_${(0,OI.f)(II)}`)
        }(II), (null === (RI = AI.get(sI)) || void 0 === RI ? void 0 : RI.response) === QI && AI.delete(sI)
      })), QI
    }

    function wI(II) {
      return II.urlId ? {
        playerUrlId: II.urlId
      } : {
        playerLowerCaseName: II.name.toLowerCase()
      }
    }

    function EI(II) {
      const {
        userContext: RI,
        isUserContextUpdating: sI
      } = (0, lI.b)(), QI = null === II || void 0 === II ? void 0 : II.playerUrlId, TI = null === II || void 0 === II ? void 0 : II.playerLowerCaseName, eI = null === II || void 0 === II ? void 0 : II.achScope, gI = null === II || void 0 === II ? void 0 : II.achAll, MI = II && JI(II), [OI, AI] = (0, WI.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [zI, qI] = (0, WI.useState)(0);
      return (0, WI.useEffect)((() => {
        const II = () => {
          qI((II => II + 1))
        };
        return cI.add(II), () => {
          cI.delete(II)
        }
      }), []), (0, WI.useEffect)((() => {
        if (null === MI || sI) return;
        let II = !0;
        return AI((II => II.key === MI && II.userContext === RI && "loaded" === II.state.status ? II : {
          key: MI,
          userContext: RI,
          state: {
            status: "loading"
          }
        })), XI(RI, {
          playerUrlId: QI,
          playerLowerCaseName: TI,
          achScope: eI,
          achAll: gI
        }).then((sI => {
          II && AI({
            key: MI,
            userContext: RI,
            state: {
              status: "loaded",
              response: sI
            }
          })
        })).catch((sI => {
          console.error("Failed to load player achievements", sI), II && AI({
            key: MI,
            userContext: RI,
            state: {
              status: "failed"
            }
          })
        })), () => {
          II = !1
        }
      }), [MI, sI, RI, zI]), OI.key === MI ? OI.state : {
        status: "loading"
      }
    }
  },
  39967: (II, RI, sI) => {
    sI.d(RI, {
      e: () => QI,
      f: () => WI,
      j: () => gI
    });
    const WI = "Plugin|Achievements",
      QI = 8,
      TI = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function eI(II) {
      return "object" === typeof II && null !== II && !Array.isArray(II)
    }

    function gI(II) {
      return eI(II) && TI.includes(II.achKind) ? II : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  44618: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);