export const id = 324;
export const ids = [324];
export const modules = {
  44594: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU,
      d: () => KU
    });
    var nU = eU(4538),
      FU = eU(1527),
      OU = eU(42045),
      pU = eU(1435);

    function KU(UU) {
      return `AchievementDifficulty-${UU}`
    }

    function TU(UU) {
      let {
        difficulty: jU,
        labelShown: eU = !0
      } = UU;
      const {
        t: TU
      } = (0, FU.P)(), wU = nU.h.indexOf(jU) + 1;
      return (0, pU.jsxs)("span", {
        className: `AchievementDifficultyPips ${KU(jU)}`,
        children: [(0, pU.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: nU.h.map(((UU, jU) => (0, pU.jsx)("span", {
            className: jU < wU ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, UU)))
        }), (0, pU.jsx)("span", {
          className: eU ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, OU.k)(TU, jU)
        })]
      })
    }
  },
  44582: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(1527),
      pU = eU(1435);

    function KU(UU) {
      let {
        value: jU,
        target: eU,
        compact: nU = !1
      } = UU;
      const {
        t: KU,
        selectedLanguage: TU
      } = (0, OU.P)(), wU = KU("achievements:progress", {
        value: jU.toLocaleString(TU.code),
        target: eU.toLocaleString(TU.code)
      });
      return (0, pU.jsxs)("div", {
        className: FU()("AchievementProgress", {
          Compact: nU
        }),
        children: [(0, pU.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": eU,
          "aria-valuenow": jU,
          "aria-valuetext": wU,
          children: (0, pU.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*jU/eU)}%`
            }
          })
        }), (0, pU.jsx)("span", {
          className: "AchievementProgressLabel",
          children: wU
        })]
      })
    }
  },
  44614: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => wU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(1527),
      pU = eU(1899),
      KU = eU(42045),
      TU = eU(1435);

    function wU(UU) {
      let {
        rarity: jU,
        className: eU
      } = UU;
      const {
        t: nU,
        selectedLanguage: wU
      } = (0, OU.P)();
      return (0, TU.jsxs)("span", {
        className: FU()("AchievementRarityLabel", `AchievementRarity-${jU.tier}`, eU),
        children: [(0, TU.jsx)(pU.c, {
          name: "gem"
        }), (0, KU.q)(nU, wU.code, jU)]
      })
    }
  },
  44603: (UU, jU, eU) => {
    eU.d(jU, {
      A: () => qU,
      e: () => lU,
      i: () => uU,
      l: () => aU,
      n: () => KU,
      p: () => AU,
      s: () => zU,
      t: () => fU,
      u: () => WU,
      w: () => wU,
      z: () => JU
    });
    var nU = eU(4538),
      FU = eU(44569),
      OU = eU(44606);

    function pU(UU) {
      var jU, eU;
      const nU = UU.filter((UU => null !== UU.unlockedAt)),
        FU = null !== (jU = nU.at(-1)) && void 0 !== jU ? jU : UU[0],
        OU = null !== (eU = UU.slice(null === FU.unlockedAt ? 0 : UU.indexOf(FU) + 1).find((UU => null === UU.unlockedAt))) && void 0 !== eU ? eU : null,
        pU = nU.filter((UU => UU.toClaim));
      return {
        key: UU[0].key,
        tiers: UU,
        face: FU,
        next: OU,
        toClaim: pU
      }
    }

    function KU(UU) {
      if (0 === UU.toClaim.length) return null;
      const jU = UU.toClaim.filter((UU => UU.claimableHere)),
        eU = jU.length > 0 ? jU : UU.toClaim;
      let nU = 0;
      for (const FU of eU) nU += FU.xp;
      return {
        keys: jU.map((UU => UU.key)),
        xp: nU,
        rewards: (0, FU.h)(eU.map((UU => UU.reward))),
        here: jU.length > 0
      }
    }

    function TU(UU) {
      let jU = null;
      for (const eU of UU.toClaim) eU.claimableHere && (null === jU || eU.unlockedAt > jU) && (jU = eU.unlockedAt);
      return jU
    }

    function wU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return uU((0, OU.m)(UU, jU, eU).filter((UU => !(0, nU.rb)(UU.definition, eU))), (0, nU.db)(jU))
    }

    function qU(UU, jU) {
      return (0, nU.jb)(UU, jU).length > 0
    }

    function uU(UU, jU) {
      const eU = new Map(UU.map((UU => [UU.id, UU]))),
        nU = new Map;
      for (const OU of jU) {
        const UU = OU.ids.flatMap((UU => {
          var jU;
          return null !== (jU = eU.get(UU)) && void 0 !== jU ? jU : []
        }));
        for (const jU of OU.ids) nU.set(jU, UU)
      }
      const FU = [];
      for (const OU of UU) {
        const UU = nU.get(OU.id);
        UU ? UU[0] === OU && FU.push(pU(UU)) : FU.push(pU([OU]))
      }
      return FU
    }

    function AU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const eU = UU.scopes.filter((UU => UU !== nU.nb)),
        FU = UU => {
          if (UU.scope === nU.nb) return eU.length;
          const jU = eU.indexOf(UU.scope);
          return -1 === jU ? eU.length + 1 : jU
        };
      return UU.shown.sets.filter((UU => qU(UU, jU))).sort(((UU, jU) => FU(UU) - FU(jU)))
    }

    function lU(UU, jU) {
      return UU.tiers.some((UU => UU.key === jU))
    }

    function JU(UU, jU) {
      var eU;
      return null !== (eU = UU.tiers.find((UU => UU.key === jU))) && void 0 !== eU ? eU : UU.face
    }

    function WU(UU, jU) {
      return UU.tiers.filter((UU => UU !== jU))
    }

    function aU(UU, jU) {
      var eU;
      return null !== (eU = UU.find((UU => lU(UU, jU)))) && void 0 !== eU ? eU : null
    }

    function zU(UU) {
      var jU, eU;
      let nU = null;
      for (const pU of UU) {
        var FU;
        const {
          next: UU
        } = pU;
        if (!UU || !(0, OU.q)(UU)) continue;
        const jU = null === (FU = nU) || void 0 === FU ? void 0 : FU.next;
        (!jU || (0, OU.g)(UU, jU) < 0) && (nU = pU)
      }
      return null !== (jU = null === (eU = nU) || void 0 === eU ? void 0 : eU.key) && void 0 !== jU ? jU : null
    }

    function fU(UU, jU) {
      var eU, nU, FU, pU, KU;
      let wU = null;
      for (const OU of jU) {
        const UU = TU(OU);
        null !== UU && (null === wU || UU > wU.at) && (wU = {
          key: OU.key,
          at: UU
        })
      }
      if (wU) return wU.key;
      const qU = null === (eU = jU[0]) || void 0 === eU ? void 0 : eU.face.scope,
        uU = void 0 !== qU && UU.scopes.includes(qU) ? zU(jU) : null;
      if (null !== uU) return uU;
      const AU = null !== (nU = null !== (FU = null !== (pU = jU.find((UU => {
        let {
          next: jU
        } = UU;
        return null !== jU && (0, OU.q)(jU)
      }))) && void 0 !== pU ? pU : jU.find((UU => {
        let {
          next: jU
        } = UU;
        return null !== jU && !jU.hidden
      }))) && void 0 !== FU ? FU : jU.find((UU => {
        let {
          next: jU
        } = UU;
        return null !== jU
      }))) && void 0 !== nU ? nU : jU[0];
      return null !== (KU = null === AU || void 0 === AU ? void 0 : AU.key) && void 0 !== KU ? KU : null
    }
  },
  44558: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => uU,
      h: () => wU,
      l: () => lU
    });
    var nU = eU(70),
      FU = eU(44560);

    function OU(UU) {
      let {
        achRarities: jU
      } = UU;
      return new Map(Object.entries(jU).map((UU => {
        let [jU, {
          achPercent: eU,
          achTier: nU
        }] = UU;
        return [jU, {
          percent: eU,
          tier: nU
        }]
      })))
    }
    var pU = eU(2020),
      KU = eU(1475),
      TU = eU(15);

    function wU() {
      const [UU, jU] = (0, nU.useState)((() => FU.achievementClientState.getSnapshot()));
      return (0, nU.useEffect)((() => (jU(FU.achievementClientState.getSnapshot()), FU.achievementClientState.subscribe((() => {
        jU(FU.achievementClientState.getSnapshot())
      })))), []), UU
    }
    const qU = new class {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = UU, this.now = jU, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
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
          this.mocked || this.set(OU(UU))
        }), (UU => {
          console.error("Failed to load achievement rarities", UU)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(UU) {
        this.mocked = !0, this.set(OU(UU))
      }
      set(UU) {
        this.rarities = UU;
        for (const jU of this.listeners) jU()
      }
    }((async () => pU.e.makeSocialApiRequest("/social/get-achievement-rarity", await KU.userContextManager.getCurrentUserContext())));

    function uU() {
      const [UU, jU] = (0, nU.useState)((() => qU.get()));
      return (0, nU.useEffect)((() => (qU.load(), jU(qU.get()), qU.subscribe((() => {
        jU(qU.get())
      })))), []), UU
    }
    const AU = (0, nU.createContext)(null);

    function lU() {
      const UU = (0, nU.useContext)(AU),
        {
          gameState: jU
        } = (0, TU.p)(["gameState"]),
        {
          hasRecord: eU
        } = wU();
      return null !== UU && void 0 !== UU ? UU : "inGame" === jU && eU
    }
  },
  44596: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => uU,
      f: () => WU,
      g: () => HU,
      k: () => fU,
      o: () => zU,
      s: () => aU,
      u: () => DU
    });
    var nU = eU(70),
      FU = eU(4538),
      OU = eU(44603),
      pU = eU(42045),
      KU = eU(44606);
    const TU = 6e4,
      wU = 60 * TU,
      qU = 24 * wU;

    function uU(UU, jU) {
      const eU = UU - jU;
      return eU <= 0 ? null : eU >= qU ? {
        unit: "days",
        count: Math.floor(eU / qU)
      } : eU >= wU ? {
        unit: "hours",
        count: Math.floor(eU / wU)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(eU / TU))
      }
    }

    function AU(UU) {
      let {
        retiresAt: jU
      } = UU;
      return void 0 === jU ? null : Date.parse(jU)
    }

    function lU(UU) {
      return UU.hidesCountdown ? null : AU(UU)
    }

    function JU(UU, jU) {
      return (0, FU.rb)(UU, jU) ? null : lU(UU)
    }

    function WU(UU, jU) {
      let eU = null;
      for (const nU of UU.tiers) {
        const UU = null === nU.unlockedAt ? JU(nU.definition, jU) : null;
        null !== UU && (null === eU || UU < eU) && (eU = UU)
      }
      return eU
    }

    function aU(UU) {
      const jU = Object.values(UU.achievements).map((UU => {
        var jU;
        return null !== (jU = lU(UU)) && void 0 !== jU ? jU : Number.NaN
      }));
      return jU.length > 0 && !Number.isNaN(jU[0]) && jU.every((UU => UU === jU[0])) ? jU[0] : null
    }

    function zU(UU) {
      if (void 0 === UU.retiresAt) return null;
      const jU = void 0 === UU.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(UU.addedAt);
      return Math.max(jU, Date.parse(UU.retiresAt) - qU)
    }

    function fU(UU, jU, eU, nU) {
      let {
        definition: OU,
        unlockedAt: KU
      } = eU;
      const TU = null === KU ? JU(OU, nU) : null,
        wU = null === TU ? null : uU(TU, nU);
      if (null !== wU) return (0, pU.m)(UU, jU, wU);
      if (!(0, FU.rb)(OU, nU)) return null;
      const qU = zU(OU);
      return null === qU ? UU("achievements:limitedTime") : UU("achievements:limitedTimeOn", {
        date: (0, pU.c)(jU, qU)
      })
    }

    function tU(UU, jU, eU) {
      const nU = Object.keys(jU.achievements).filter((UU => (0, FU.rb)(jU.achievements[UU], eU))).map((eU => (0, KU.k)(UU, jU, eU))).filter((UU => null !== UU.unlockedAt)),
        pU = Object.keys(jU.counters).map((UU => ({
          counter: UU,
          ids: (0, FU.T)(jU, UU)
        })));
      return (0, OU.i)(nU, pU)
    }

    function HU(UU, jU) {
      const eU = [],
        nU = [];
      for (const FU of UU.shown.sets) {
        const pU = tU(UU, FU, jU);
        0 !== pU.length && ((0, OU.A)(FU, jU) ? eU.push(...pU) : nU.push({
          set: FU,
          badges: pU
        }))
      }
      return eU.length > 0 ? [{
        set: null,
        badges: eU
      }, ...nU] : nU
    }

    function DU(UU) {
      const [jU, eU] = (0, nU.useState)(Date.now);
      let OU = Number.POSITIVE_INFINITY;
      for (const nU of UU)
        for (const UU of Object.values(nU.achievements)) {
          const eU = (0, FU.rb)(UU, jU) ? null : AU(UU);
          OU = Math.min(OU, null !== eU && void 0 !== eU ? eU : Number.POSITIVE_INFINITY)
        }
      return (0, nU.useEffect)((() => {
        if (OU === Number.POSITIVE_INFINITY) return;
        const UU = setTimeout((() => {
          eU(Date.now())
        }), Math.min(TU, OU - jU));
        return () => {
          clearTimeout(UU)
        }
      }), [jU, OU]), jU
    }
  },
  44606: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => JU,
      g: () => LU,
      j: () => zU,
      k: () => lU,
      l: () => aU,
      m: () => tU,
      o: () => WU,
      q: () => RU,
      t: () => HU,
      u: () => cU
    });
    var nU = eU(144),
      FU = eU(4538),
      OU = eU(4534),
      pU = eU(38894),
      KU = eU(44538),
      TU = eU(41697),
      wU = eU(4520);
    const qU = new Map;

    function uU(UU) {
      let jU = qU.get(UU);
      if (!jU) {
        jU = new Map;
        for (const eU of (0, FU.db)(UU)) eU.ids.forEach(((UU, nU) => {
          jU.set(UU, {
            index: nU + 1,
            count: eU.ids.length
          })
        }));
        qU.set(UU, jU)
      }
      return jU
    }

    function AU(UU, jU) {
      var eU;
      const nU = null === (eU = jU.progress) || void 0 === eU ? void 0 : eU.counter;
      return UU.scope === FU.nb && void 0 !== nU && FU.E.includes(nU)
    }

    function lU(UU, jU, eU) {
      var KU, TU, wU, qU;
      const lU = jU.achievements[eU],
        JU = (0, OU.f)(jU.scope, eU),
        WU = Object.hasOwn(UU.unlocks, JU) ? UU.unlocks[JU] : null,
        aU = UU.unclaimed.includes(JU),
        zU = null !== (KU = null === (TU = lU.progress) || void 0 === TU ? void 0 : TU.target) && void 0 !== KU ? KU : 0,
        fU = lU.progress && (0, OU.f)(jU.scope, lU.progress.counter),
        tU = fU && Object.hasOwn(UU.counters, fU) ? UU.counters[fU] : 0,
        HU = void 0 !== UU.otherPlayer,
        DU = !HU && null === WU && void 0 !== lU.progress && zU > 1;
      return {
        key: JU,
        scope: jU.scope,
        id: eU,
        definition: lU,
        difficulty: (0, FU.R)(lU),
        xp: (0, FU.gb)(lU),
        unlockedAt: WU,
        undated: HU && null !== WU,
        toClaim: aU,
        claimableHere: aU && pU.h.isClaimableIn(JU, UU.rewardScopes),
        reward: pU.h.getReward(JU),
        progress: DU ? {
          value: Math.min(tU, zU),
          target: zU
        } : null,
        tier: null !== (wU = uU(jU).get(eU)) && void 0 !== wU ? wU : null,
        hidden: null === WU && !0 === lU.secret,
        meta: AU(jU, lU),
        progressLimit: (0, FU.X)(jU, lU),
        companion: null === WU ? null : null !== (qU = (0, nU.c)(UU.companions, JU)) && void 0 !== qU ? qU : null,
        countsIn: (0, FU.N)(jU, eU),
        countsInMaxPerMinute: (0, FU._)(jU, lU)
      }
    }

    function JU(UU, jU, eU) {
      var FU, OU;
      const wU = (0, nU.h)();
      for (const nU of jU.achUnlocked) wU[nU] = 0;
      return {
        hasRecord: !0,
        releasedScopes: eU,
        shown: (0, KU.c)(pU.h, eU).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: wU,
        claims: wU,
        counters: (0, nU.h)(),
        xp: null !== (FU = UU.achXp) && void 0 !== FU ? FU : 0,
        level: (0, TU.j)(null !== (OU = UU.achXp) && void 0 !== OU ? OU : 0),
        unclaimed: [],
        claimable: [],
        showcase: UU.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, nU.h)(),
        otherPlayer: {
          secrets: jU.achSecrets
        }
      }
    }

    function WU(UU, jU) {
      var eU, FU, OU;
      return null !== (eU = (0, nU.c)(null !== (FU = null === (OU = UU.otherPlayer) || void 0 === OU ? void 0 : OU.secrets) && void 0 !== FU ? FU : {}, jU)) && void 0 !== eU ? eU : 0
    }

    function aU(UU) {
      const jU = new Map;
      for (const {
          definition: nU
        }
        of UU) {
        var eU;
        if (nU.hint) jU.set(nU.hint, (null !== (eU = jU.get(nU.hint)) && void 0 !== eU ? eU : 0) + 1)
      }
      return [...jU]
    }

    function zU(UU, jU) {
      const eU = (0, OU.h)(jU),
        nU = eU && UU.shown.getAchievementSet(eU.scope);
      return nU && Object.hasOwn(nU.achievements, eU.name) ? lU(UU, nU, eU.name) : null
    }

    function fU(UU, jU) {
      return (0, wU.d)(jU) || Object.hasOwn(UU.unlocks, jU)
    }

    function tU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(jU.achievements).map((eU => lU(UU, jU, eU))).filter((jU => fU(UU, jU.key) && (!(0, FU.rb)(jU.definition, eU) || null !== jU.unlockedAt)))
    }

    function HU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        nU = 0,
        pU = 0,
        KU = 0;
      const TU = [];
      for (const wU of (0, FU.jb)(jU, eU)) {
        const eU = (0, OU.f)(jU.scope, wU);
        if (!fU(UU, eU)) continue;
        TU.push(wU);
        const qU = (0, FU.gb)(jU.achievements[wU]);
        KU += qU, Object.hasOwn(UU.unlocks, eU) && (nU++, pU += Object.hasOwn(UU.claims, eU) ? qU : 0)
      }
      return nU = Math.min(TU.length, nU + WU(UU, jU.scope)), {
        scope: jU.scope,
        unlocked: nU,
        total: TU.length,
        toClaim: UU.unclaimed.filter((UU => {
          const eU = (0, OU.h)(UU);
          return (null === eU || void 0 === eU ? void 0 : eU.scope) === jU.scope && TU.includes(eU.name)
        })).length,
        earnedXp: pU,
        totalXp: KU,
        fraction: 0 === TU.length ? 0 : nU / TU.length,
        mastered: TU.length > 0 && nU === TU.length
      }
    }

    function DU(UU) {
      return null === UU.progress ? 0 : UU.progress.value / UU.progress.target
    }

    function RU(UU) {
      return null === UU.unlockedAt && !UU.hidden && !(0, FU.rb)(UU.definition) && null !== UU.progress && UU.progress.value > 0
    }

    function LU(UU, jU) {
      return DU(jU) - DU(UU) || UU.xp - jU.xp
    }
    const SU = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function cU(UU) {
      let jU = UU,
        eU = "";
      for (const [nU, FU] of SU)
        for (; jU >= nU;) eU += FU, jU -= nU;
      return eU
    }
  },
  42059: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => DU,
      e: () => WU,
      g: () => RU
    });
    var nU = eU(70),
      FU = eU(2276),
      OU = eU.n(FU),
      pU = eU(769),
      KU = eU(783),
      TU = eU(2471),
      wU = eU(2020),
      qU = eU(2298),
      uU = eU(2293),
      AU = eU(1468);
    const lU = new(OU())({
        ttl: 6e4,
        max: 100
      }),
      JU = new Set;

    function WU() {
      lU.clear();
      for (const UU of JU) UU()
    }

    function aU(UU) {
      var jU, eU, nU;
      return `${null!==(jU=UU.playerUrlId)&&void 0!==jU?jU:""}|${null!==(eU=UU.playerLowerCaseName)&&void 0!==eU?eU:""}|${null!==(nU=UU.achScope)&&void 0!==nU?nU:""}|${!0===UU.achAll}`
    }
    const zU = new Set([420, 435]),
      fU = new WeakSet;
    const tU = 1500;

    function HU(UU, jU) {
      const eU = aU(jU),
        nU = lU.get(eU);
      if ((null === nU || void 0 === nU ? void 0 : nU.userContext) === UU) return nU.response;
      const FU = async function(UU, jU) {
        try {
          return await UU()
        } catch (nU) {
          var eU;
          if (!(nU instanceof pU.e) || 429 !== nU.httpCode) throw nU;
          if (await (0, KU.L)((0, qU.h)(Math.max(tU, null !== (eU = nU.retryAfterMs) && void 0 !== eU ? eU : 0))), !jU()) throw fU.add(nU), nU;
          return UU()
        }
      }((() => wU.e.makeSocialApiRequest("/social/get-player-achievements", UU, jU)), (() => {
        var UU;
        return (null === (UU = lU.get(eU)) || void 0 === UU ? void 0 : UU.response) === FU
      })).then((UU => function(UU) {
        var jU, eU;
        return null === UU.achView ? UU : {
          ...UU,
          achReleasedScopes: null !== (jU = UU.achReleasedScopes) && void 0 !== jU ? jU : [],
          achOwnAll: null !== (eU = UU.achOwnAll) && void 0 !== eU ? eU : null
        }
      }(UU)));
      return lU.set(eU, {
        userContext: UU,
        response: FU
      }), FU.catch((UU => {
        var jU;
        ! function(UU) {
          UU instanceof pU.e && zU.has(UU.httpCode) || UU instanceof Error && fU.has(UU) || (0, TU.reportClientError)("uncaught", UU, `achievements_${(0,uU.h)(UU)}`)
        }(UU), (null === (jU = lU.get(eU)) || void 0 === jU ? void 0 : jU.response) === FU && lU.delete(eU)
      })), FU
    }

    function DU(UU) {
      return UU.urlId ? {
        playerUrlId: UU.urlId
      } : {
        playerLowerCaseName: UU.name.toLowerCase()
      }
    }

    function RU(UU) {
      const {
        userContext: jU,
        isUserContextUpdating: eU
      } = (0, AU.b)(), FU = null === UU || void 0 === UU ? void 0 : UU.playerUrlId, OU = null === UU || void 0 === UU ? void 0 : UU.playerLowerCaseName, pU = null === UU || void 0 === UU ? void 0 : UU.achScope, KU = null === UU || void 0 === UU ? void 0 : UU.achAll, TU = UU && aU(UU), [wU, qU] = (0, nU.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [uU, lU] = (0, nU.useState)(0);
      return (0, nU.useEffect)((() => {
        const UU = () => {
          lU((UU => UU + 1))
        };
        return JU.add(UU), () => {
          JU.delete(UU)
        }
      }), []), (0, nU.useEffect)((() => {
        if (null === TU || eU) return;
        let UU = !0;
        return qU((UU => UU.key === TU && UU.userContext === jU && "loaded" === UU.state.status ? UU : {
          key: TU,
          userContext: jU,
          state: {
            status: "loading"
          }
        })), HU(jU, {
          playerUrlId: FU,
          playerLowerCaseName: OU,
          achScope: pU,
          achAll: KU
        }).then((eU => {
          UU && qU({
            key: TU,
            userContext: jU,
            state: {
              status: "loaded",
              response: eU
            }
          })
        })).catch((eU => {
          console.error("Failed to load player achievements", eU), UU && qU({
            key: TU,
            userContext: jU,
            state: {
              status: "failed"
            }
          })
        })), () => {
          UU = !1
        }
      }), [TU, eU, jU, uU]), wU.key === TU ? wU.state : {
        status: "loading"
      }
    }
  },
  42592: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU,
      e: () => nU,
      h: () => KU
    });
    const nU = "Plugin|Achievements",
      FU = 8,
      OU = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function pU(UU) {
      return "object" === typeof UU && null !== UU && !Array.isArray(UU)
    }

    function KU(UU) {
      return pU(UU) && OU.includes(UU.achKind) ? UU : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  44589: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);