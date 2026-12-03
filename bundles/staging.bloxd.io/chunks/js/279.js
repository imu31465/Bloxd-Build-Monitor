export const id = 279;
export const ids = [279];
export const modules = {
  44756: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => NU,
      g: () => nU
    });
    var tU = FU(39540),
      aU = FU(1424),
      gU = FU(39573),
      pU = FU(1548);

    function nU(UU) {
      return `AchievementDifficulty-${UU}`
    }

    function NU(UU) {
      let {
        difficulty: uU,
        labelShown: FU = !0
      } = UU;
      const {
        t: NU
      } = (0, aU.C)(), dU = tU.d.indexOf(uU) + 1;
      return (0, pU.jsxs)("span", {
        className: `AchievementDifficultyPips ${nU(uU)}`,
        children: [(0, pU.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: tU.d.map(((UU, uU) => (0, pU.jsx)("span", {
            className: uU < dU ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, UU)))
        }), (0, pU.jsx)("span", {
          className: FU ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, gU.g)(NU, uU)
        })]
      })
    }
  },
  44768: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => nU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(1424),
      pU = FU(1548);

    function nU(UU) {
      let {
        value: uU,
        target: FU,
        compact: tU = !1
      } = UU;
      const {
        t: nU,
        selectedLanguage: NU
      } = (0, gU.C)(), dU = nU("achievements:progress", {
        value: uU.toLocaleString(NU.code),
        target: FU.toLocaleString(NU.code)
      });
      return (0, pU.jsxs)("div", {
        className: aU()("AchievementProgress", {
          Compact: tU
        }),
        children: [(0, pU.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": FU,
          "aria-valuenow": uU,
          "aria-valuetext": dU,
          children: (0, pU.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*uU/FU)}%`
            }
          })
        }), (0, pU.jsx)("span", {
          className: "AchievementProgressLabel",
          children: dU
        })]
      })
    }
  },
  44773: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => NU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(1424),
      pU = FU(39573),
      nU = FU(1548);

    function NU(UU) {
      let {
        view: uU,
        className: FU
      } = UU;
      const {
        t: tU
      } = (0, gU.C)(), NU = (0, pU.i)(tU, uU);
      return null !== NU && (0, nU.jsx)("span", {
        className: aU()("AchievementProgressNote", FU),
        title: tU("achievements:progressLimitDetail"),
        children: NU
      })
    }
  },
  44771: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => dU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(1424),
      pU = FU(1712),
      nU = FU(39573),
      NU = FU(1548);

    function dU(UU) {
      let {
        rarity: uU,
        className: FU
      } = UU;
      const {
        t: tU,
        selectedLanguage: dU
      } = (0, gU.C)();
      return (0, NU.jsxs)("span", {
        className: aU()("AchievementRarityLabel", `AchievementRarity-${uU.tier}`, FU),
        children: [(0, NU.jsx)(pU.c, {
          name: "gem"
        }), (0, nU.k)(tU, dU.code, uU)]
      })
    }
  },
  44732: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => oU,
      e: () => dU,
      g: () => KU
    });
    var tU = FU(55),
      aU = FU(44698);

    function gU(UU) {
      let {
        achRarities: uU
      } = UU;
      return new Map(Object.entries(uU).map((UU => {
        let [uU, {
          achPercent: FU,
          achTier: tU
        }] = UU;
        return [uU, {
          percent: FU,
          tier: tU
        }]
      })))
    }
    var pU = FU(1849),
      nU = FU(1345),
      NU = FU(22);

    function dU() {
      const [UU, uU] = (0, tU.useState)((() => aU.achievementClientState.getSnapshot()));
      return (0, tU.useEffect)((() => (uU(aU.achievementClientState.getSnapshot()), aU.achievementClientState.subscribe((() => {
        uU(aU.achievementClientState.getSnapshot())
      })))), []), UU
    }
    const AU = new class {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = UU, this.now = uU, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      load() {
        const UU = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && UU - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = UU, this.fetchRarities().then((UU => {
          this.mocked || this.set(gU(UU))
        }), (UU => {
          console.error("Failed to load achievement rarities", UU)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(UU) {
        this.mocked = !0, this.set(gU(UU))
      }
      set(UU) {
        this.rarities = UU;
        for (const uU of this.listeners) uU()
      }
    }((async () => pU.e.makeSocialApiRequest("/social/get-achievement-rarity", await nU.userContextManager.getCurrentUserContext())));

    function oU() {
      const [UU, uU] = (0, tU.useState)((() => AU.get()));
      return (0, tU.useEffect)((() => (AU.load(), uU(AU.get()), AU.subscribe((() => {
        uU(AU.get())
      })))), []), UU
    }
    const WU = (0, tU.createContext)(null);

    function KU() {
      const UU = (0, tU.useContext)(WU),
        {
          gameState: uU
        } = (0, NU.m)(["gameState"]),
        {
          hasRecord: FU
        } = dU();
      return null !== UU && void 0 !== UU ? UU : "inGame" === uU && FU
    }
  },
  44751: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => KU,
      h: () => iU,
      k: () => eU,
      m: () => LU,
      q: () => bU,
      s: () => xU,
      v: () => vU,
      x: () => qU,
      z: () => GU
    });
    var tU = FU(229),
      aU = FU(39540),
      gU = FU(39566),
      pU = FU(39564),
      nU = FU(44714),
      NU = FU(39610);
    const dU = new Map;

    function AU(UU) {
      let uU = dU.get(UU);
      if (!uU) {
        uU = new Map;
        for (const FU of (0, aU.S)(UU)) FU.ids.forEach(((UU, tU) => {
          uU.set(UU, {
            index: tU + 1,
            count: FU.ids.length
          })
        }));
        dU.set(UU, uU)
      }
      return uU
    }

    function oU(UU, uU) {
      var FU;
      const tU = null === (FU = uU.progress) || void 0 === FU ? void 0 : FU.counter;
      return UU.scope === aU.ab && void 0 !== tU && aU.A.includes(tU)
    }

    function WU(UU, uU, FU) {
      var nU, NU, dU, WU;
      const KU = uU.achievements[FU],
        xU = (0, gU.f)(uU.scope, FU),
        LU = Object.hasOwn(UU.unlocks, xU) ? UU.unlocks[xU] : null,
        eU = null !== LU && !Object.hasOwn(UU.claims, xU),
        bU = null !== (nU = null === (NU = KU.progress) || void 0 === NU ? void 0 : NU.target) && void 0 !== nU ? nU : 0,
        qU = KU.progress && (0, gU.f)(uU.scope, KU.progress.counter),
        CU = qU && Object.hasOwn(UU.counters, qU) ? UU.counters[qU] : 0,
        vU = void 0 !== UU.otherPlayer,
        iU = !vU && null === LU && void 0 !== KU.progress && bU > 1;
      return {
        key: xU,
        scope: uU.scope,
        id: FU,
        definition: KU,
        difficulty: (0, aU.G)(KU),
        xp: (0, aU.U)(KU),
        unlockedAt: LU,
        undated: vU && null !== LU,
        toClaim: eU,
        claimableHere: eU && pU.h.isClaimableIn(xU, UU.rewardScopes),
        reward: pU.h.getReward(xU),
        progress: iU ? {
          value: Math.min(CU, bU),
          target: bU
        } : null,
        tier: null !== (dU = AU(uU).get(FU)) && void 0 !== dU ? dU : null,
        hidden: null === LU && !0 === KU.secret,
        meta: oU(uU, KU),
        progressLimit: (0, aU.L)(uU, KU),
        companion: null === LU ? null : null !== (WU = (0, tU.b)(UU.companions, xU)) && void 0 !== WU ? WU : null
      }
    }

    function KU(UU, uU, FU) {
      var aU, gU;
      const dU = (0, tU.f)();
      for (const tU of uU.achUnlocked) dU[tU] = 0;
      return {
        hasRecord: !0,
        releasedScopes: FU,
        shown: (0, nU.b)(pU.h, FU).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: dU,
        claims: dU,
        counters: (0, tU.f)(),
        xp: null !== (aU = UU.achXp) && void 0 !== aU ? aU : 0,
        level: (0, NU.e)(null !== (gU = UU.achXp) && void 0 !== gU ? gU : 0),
        unclaimed: [],
        claimable: [],
        showcase: UU.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, tU.f)(),
        otherPlayer: {
          secrets: uU.achSecrets
        }
      }
    }

    function xU(UU, uU) {
      var FU, aU, gU;
      return null !== (FU = (0, tU.b)(null !== (aU = null === (gU = UU.otherPlayer) || void 0 === gU ? void 0 : gU.secrets) && void 0 !== aU ? aU : {}, uU)) && void 0 !== FU ? FU : 0
    }

    function LU(UU) {
      const uU = new Map;
      for (const {
          definition: tU
        }
        of UU) {
        var FU;
        if (tU.hint) uU.set(tU.hint, (null !== (FU = uU.get(tU.hint)) && void 0 !== FU ? FU : 0) + 1)
      }
      return [...uU]
    }

    function eU(UU, uU) {
      const FU = (0, gU.i)(uU),
        tU = FU && UU.shown.getAchievementSet(FU.scope);
      return tU && Object.hasOwn(tU.achievements, FU.name) ? WU(UU, tU, FU.name) : null
    }

    function bU(UU, uU) {
      return Object.keys(uU.achievements).map((FU => WU(UU, uU, FU))).filter((UU => !UU.definition.retired || null !== UU.unlockedAt))
    }

    function qU(UU, uU) {
      let FU = 0,
        tU = 0,
        pU = 0;
      const nU = (0, aU.Y)(uU);
      for (const NU of nU) {
        const nU = (0, aU.U)(uU.achievements[NU]);
        pU += nU;
        const dU = (0, gU.f)(uU.scope, NU);
        Object.hasOwn(UU.unlocks, dU) && (FU++, tU += Object.hasOwn(UU.claims, dU) ? nU : 0)
      }
      return FU = Math.min(nU.length, FU + xU(UU, uU.scope)), {
        scope: uU.scope,
        unlocked: FU,
        total: nU.length,
        toClaim: UU.unclaimed.filter((UU => {
          var FU;
          return (null === (FU = (0, gU.i)(UU)) || void 0 === FU ? void 0 : FU.scope) === uU.scope
        })).length,
        earnedXp: tU,
        totalXp: pU,
        fraction: 0 === nU.length ? 0 : FU / nU.length,
        mastered: nU.length > 0 && FU === nU.length
      }
    }

    function CU(UU) {
      return null === UU.progress ? 0 : UU.progress.value / UU.progress.target
    }

    function vU(UU) {
      return null === UU.unlockedAt && !UU.hidden && !UU.definition.retired && null !== UU.progress && UU.progress.value > 0
    }

    function iU(UU, uU) {
      return CU(uU) - CU(UU) || UU.xp - uU.xp
    }
    const sU = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function GU(UU) {
      let uU = UU,
        FU = "";
      for (const [tU, aU] of sU)
        for (; uU >= tU;) FU += aU, uU -= tU;
      return FU
    }
  },
  39595: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => bU,
      f: () => KU,
      h: () => qU
    });
    var tU = FU(55),
      aU = FU(2013),
      gU = FU.n(aU),
      pU = FU(177),
      nU = FU(2204),
      NU = FU(1849),
      dU = FU(2030),
      AU = FU(1342);
    const oU = new(gU())({
        ttl: 6e4,
        max: 100
      }),
      WU = new Set;

    function KU() {
      oU.clear();
      for (const UU of WU) UU()
    }

    function xU(UU) {
      var uU, FU, tU;
      return `${null!==(uU=UU.playerUrlId)&&void 0!==uU?uU:""}|${null!==(FU=UU.playerLowerCaseName)&&void 0!==FU?FU:""}|${null!==(tU=UU.achScope)&&void 0!==tU?tU:""}|${!0===UU.achAll}`
    }
    const LU = new Set([420, 435]);

    function eU(UU, uU) {
      const FU = xU(uU),
        tU = oU.get(FU);
      if ((null === tU || void 0 === tU ? void 0 : tU.userContext) === UU) return tU.response;
      const aU = NU.e.makeSocialApiRequest("/social/get-player-achievements", UU, uU).then((UU => function(UU) {
        var uU, FU;
        return null === UU.achView ? UU : {
          ...UU,
          achReleasedScopes: null !== (uU = UU.achReleasedScopes) && void 0 !== uU ? uU : [],
          achOwnAll: null !== (FU = UU.achOwnAll) && void 0 !== FU ? FU : null
        }
      }(UU)));
      return oU.set(FU, {
        userContext: UU,
        response: aU
      }), aU.catch((UU => {
        var uU;
        ! function(UU) {
          UU instanceof pU.c && LU.has(UU.httpCode) || (0, nU.reportClientError)("uncaught", UU, `achievements_${(0,dU.i)(UU)}`)
        }(UU), (null === (uU = oU.get(FU)) || void 0 === uU ? void 0 : uU.response) === aU && oU.delete(FU)
      })), aU
    }

    function bU(UU) {
      return UU.urlId ? {
        playerUrlId: UU.urlId
      } : {
        playerLowerCaseName: UU.name.toLowerCase()
      }
    }

    function qU(UU) {
      const {
        userContext: uU,
        isUserContextUpdating: FU
      } = (0, AU.b)(), aU = null === UU || void 0 === UU ? void 0 : UU.playerUrlId, gU = null === UU || void 0 === UU ? void 0 : UU.playerLowerCaseName, pU = null === UU || void 0 === UU ? void 0 : UU.achScope, nU = null === UU || void 0 === UU ? void 0 : UU.achAll, NU = UU && xU(UU), [dU, oU] = (0, tU.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [KU, LU] = (0, tU.useState)(0);
      return (0, tU.useEffect)((() => {
        const UU = () => {
          LU((UU => UU + 1))
        };
        return WU.add(UU), () => {
          WU.delete(UU)
        }
      }), []), (0, tU.useEffect)((() => {
        if (null === NU || FU) return;
        let UU = !0;
        return oU((UU => UU.key === NU && UU.userContext === uU && "loaded" === UU.state.status ? UU : {
          key: NU,
          userContext: uU,
          state: {
            status: "loading"
          }
        })), eU(uU, {
          playerUrlId: aU,
          playerLowerCaseName: gU,
          achScope: pU,
          achAll: nU
        }).then((FU => {
          UU && oU({
            key: NU,
            userContext: uU,
            state: {
              status: "loaded",
              response: FU
            }
          })
        })).catch((FU => {
          console.error("Failed to load player achievements", FU), UU && oU({
            key: NU,
            userContext: uU,
            state: {
              status: "failed"
            }
          })
        })), () => {
          UU = !1
        }
      }), [NU, FU, uU, KU]), dU.key === NU ? dU.state : {
        status: "loading"
      }
    }
  },
  40134: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU,
      g: () => tU,
      h: () => nU
    });
    const tU = "Plugin|Achievements",
      aU = 8,
      gU = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function pU(UU) {
      return "object" === typeof UU && null !== UU && !Array.isArray(UU)
    }

    function nU(UU) {
      return pU(UU) && gU.includes(UU.achKind) ? UU : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  44783: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);