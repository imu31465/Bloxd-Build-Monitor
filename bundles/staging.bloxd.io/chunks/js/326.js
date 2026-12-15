export const id = 326;
export const ids = [326];
export const modules = {
  44634: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => uD,
      h: () => dD
    });
    var kD = FD(4323),
      sD = FD(1447),
      UD = FD(41669),
      xD = FD(1349);

    function dD(DD) {
      return `AchievementDifficulty-${DD}`
    }

    function uD(DD) {
      let {
        difficulty: JD,
        labelShown: FD = !0
      } = DD;
      const {
        t: uD
      } = (0, sD.I)(), pD = kD.h.indexOf(JD) + 1;
      return (0, xD.jsxs)("span", {
        className: `AchievementDifficultyPips ${dD(JD)}`,
        children: [(0, xD.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: kD.h.map(((DD, JD) => (0, xD.jsx)("span", {
            className: JD < pD ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, DD)))
        }), (0, xD.jsx)("span", {
          className: FD ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, UD.l)(uD, JD)
        })]
      })
    }
  },
  44657: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => dD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(1447),
      xD = FD(1349);

    function dD(DD) {
      let {
        value: JD,
        target: FD,
        compact: kD = !1
      } = DD;
      const {
        t: dD,
        selectedLanguage: uD
      } = (0, UD.I)(), pD = dD("achievements:progress", {
        value: JD.toLocaleString(uD.code),
        target: FD.toLocaleString(uD.code)
      });
      return (0, xD.jsxs)("div", {
        className: sD()("AchievementProgress", {
          Compact: kD
        }),
        children: [(0, xD.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": FD,
          "aria-valuenow": JD,
          "aria-valuetext": pD,
          children: (0, xD.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*JD/FD)}%`
            }
          })
        }), (0, xD.jsx)("span", {
          className: "AchievementProgressLabel",
          children: pD
        })]
      })
    }
  },
  44665: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => pD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(1447),
      xD = FD(1788),
      dD = FD(41669),
      uD = FD(1349);

    function pD(DD) {
      let {
        rarity: JD,
        className: FD
      } = DD;
      const {
        t: kD,
        selectedLanguage: pD
      } = (0, UD.I)();
      return (0, uD.jsxs)("span", {
        className: sD()("AchievementRarityLabel", `AchievementRarity-${JD.tier}`, FD),
        children: [(0, uD.jsx)(xD.e, {
          name: "gem"
        }), (0, dD.t)(kD, pD.code, JD)]
      })
    }
  },
  44616: (DD, JD, FD) => {
    FD.d(JD, {
      A: () => yD,
      E: () => zD,
      c: () => eD,
      g: () => jD,
      j: () => rD,
      l: () => dD,
      m: () => tD,
      n: () => GD,
      r: () => BD,
      t: () => hD,
      x: () => pD
    });
    var kD = FD(4323),
      sD = FD(44567),
      UD = FD(44625);

    function xD(DD) {
      var JD, FD;
      const kD = DD.filter((DD => null !== DD.unlockedAt)),
        sD = null !== (JD = kD.at(-1)) && void 0 !== JD ? JD : DD[0],
        UD = null !== (FD = DD.slice(null === sD.unlockedAt ? 0 : DD.indexOf(sD) + 1).find((DD => null === DD.unlockedAt))) && void 0 !== FD ? FD : null,
        xD = kD.filter((DD => DD.toClaim));
      return {
        key: DD[0].key,
        tiers: DD,
        face: sD,
        next: UD,
        toClaim: xD
      }
    }

    function dD(DD) {
      if (0 === DD.toClaim.length) return null;
      const JD = DD.toClaim.filter((DD => DD.claimableHere)),
        FD = JD.length > 0 ? JD : DD.toClaim;
      let kD = 0;
      for (const sD of FD) kD += sD.xp;
      return {
        keys: JD.map((DD => DD.key)),
        xp: kD,
        rewards: (0, sD.j)(FD.map((DD => DD.reward))),
        here: JD.length > 0
      }
    }

    function uD(DD) {
      let JD = null;
      for (const FD of DD.toClaim) FD.claimableHere && (null === JD || FD.unlockedAt > JD) && (JD = FD.unlockedAt);
      return JD
    }

    function pD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return jD((0, UD.q)(DD, JD, FD).filter((DD => !(0, kD.Z)(DD.definition, FD))), (0, kD.P)(JD))
    }

    function zD(DD, JD) {
      return (0, kD.S)(DD, JD).length > 0
    }

    function jD(DD, JD) {
      const FD = new Map(DD.map((DD => [DD.id, DD]))),
        kD = new Map;
      for (const UD of JD) {
        const DD = UD.ids.flatMap((DD => {
          var JD;
          return null !== (JD = FD.get(DD)) && void 0 !== JD ? JD : []
        }));
        for (const JD of UD.ids) kD.set(JD, DD)
      }
      const sD = [];
      for (const UD of DD) {
        const DD = kD.get(UD.id);
        DD ? DD[0] === UD && sD.push(xD(DD)) : sD.push(xD([UD]))
      }
      return sD
    }

    function tD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const FD = DD.scopes.filter((DD => DD !== kD.W)),
        sD = DD => {
          if (DD.scope === kD.W) return FD.length;
          const JD = FD.indexOf(DD.scope);
          return -1 === JD ? FD.length + 1 : JD
        };
      return DD.shown.sets.filter((DD => zD(DD, JD))).sort(((DD, JD) => sD(DD) - sD(JD)))
    }

    function eD(DD, JD) {
      return DD.tiers.some((DD => DD.key === JD))
    }

    function yD(DD, JD) {
      var FD;
      return null !== (FD = DD.tiers.find((DD => DD.key === JD))) && void 0 !== FD ? FD : DD.face
    }

    function hD(DD, JD) {
      return DD.tiers.filter((DD => DD !== JD))
    }

    function rD(DD, JD) {
      var FD;
      return null !== (FD = DD.find((DD => eD(DD, JD)))) && void 0 !== FD ? FD : null
    }

    function GD(DD) {
      var JD, FD;
      let kD = null;
      for (const xD of DD) {
        var sD;
        const {
          next: DD
        } = xD;
        if (!DD || !(0, UD.v)(DD)) continue;
        const JD = null === (sD = kD) || void 0 === sD ? void 0 : sD.next;
        (!JD || (0, UD.h)(DD, JD) < 0) && (kD = xD)
      }
      return null !== (JD = null === (FD = kD) || void 0 === FD ? void 0 : FD.key) && void 0 !== JD ? JD : null
    }

    function BD(DD, JD) {
      var FD, kD, sD, xD, dD;
      let pD = null;
      for (const UD of JD) {
        const DD = uD(UD);
        null !== DD && (null === pD || DD > pD.at) && (pD = {
          key: UD.key,
          at: DD
        })
      }
      if (pD) return pD.key;
      const zD = null === (FD = JD[0]) || void 0 === FD ? void 0 : FD.face.scope,
        jD = void 0 !== zD && DD.scopes.includes(zD) ? GD(JD) : null;
      if (null !== jD) return jD;
      const tD = null !== (kD = null !== (sD = null !== (xD = JD.find((DD => {
        let {
          next: JD
        } = DD;
        return null !== JD && (0, UD.v)(JD)
      }))) && void 0 !== xD ? xD : JD.find((DD => {
        let {
          next: JD
        } = DD;
        return null !== JD && !JD.hidden
      }))) && void 0 !== sD ? sD : JD.find((DD => {
        let {
          next: JD
        } = DD;
        return null !== JD
      }))) && void 0 !== kD ? kD : JD[0];
      return null !== (dD = null === tD || void 0 === tD ? void 0 : tD.key) && void 0 !== dD ? dD : null
    }
  },
  44600: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => jD,
      c: () => pD,
      f: () => eD
    });
    var kD = FD(66),
      sD = FD(44559);

    function UD(DD) {
      let {
        achRarities: JD
      } = DD;
      return new Map(Object.entries(JD).map((DD => {
        let [JD, {
          achPercent: FD,
          achTier: kD
        }] = DD;
        return [JD, {
          percent: FD,
          tier: kD
        }]
      })))
    }
    var xD = FD(1927),
      dD = FD(1393),
      uD = FD(18);

    function pD() {
      const [DD, JD] = (0, kD.useState)((() => sD.achievementClientState.getSnapshot()));
      return (0, kD.useEffect)((() => (JD(sD.achievementClientState.getSnapshot()), sD.achievementClientState.subscribe((() => {
        JD(sD.achievementClientState.getSnapshot())
      })))), []), DD
    }
    const zD = new class {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = DD, this.now = JD, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      load() {
        const DD = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && DD - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = DD, this.fetchRarities().then((DD => {
          this.mocked || this.set(UD(DD))
        }), (DD => {
          console.error("Failed to load achievement rarities", DD)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(DD) {
        this.mocked = !0, this.set(UD(DD))
      }
      set(DD) {
        this.rarities = DD;
        for (const JD of this.listeners) JD()
      }
    }((async () => xD.b.makeSocialApiRequest("/social/get-achievement-rarity", await dD.userContextManager.getCurrentUserContext())));

    function jD() {
      const [DD, JD] = (0, kD.useState)((() => zD.get()));
      return (0, kD.useEffect)((() => (zD.load(), JD(zD.get()), zD.subscribe((() => {
        JD(zD.get())
      })))), []), DD
    }
    const tD = (0, kD.createContext)(null);

    function eD() {
      const DD = (0, kD.useContext)(tD),
        {
          gameState: JD
        } = (0, uD.p)(["gameState"]),
        {
          hasRecord: FD
        } = pD();
      return null !== DD && void 0 !== DD ? DD : "inGame" === JD && FD
    }
  },
  44647: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => jD,
      e: () => hD,
      i: () => SD,
      l: () => BD,
      m: () => GD,
      q: () => rD,
      r: () => fD
    });
    var kD = FD(66),
      sD = FD(4323),
      UD = FD(44616),
      xD = FD(41669),
      dD = FD(44625);
    const uD = 6e4,
      pD = 60 * uD,
      zD = 24 * pD;

    function jD(DD, JD) {
      const FD = DD - JD;
      return FD <= 0 ? null : FD >= zD ? {
        unit: "days",
        count: Math.floor(FD / zD)
      } : FD >= pD ? {
        unit: "hours",
        count: Math.floor(FD / pD)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(FD / uD))
      }
    }

    function tD(DD) {
      let {
        retiresAt: JD
      } = DD;
      return void 0 === JD ? null : Date.parse(JD)
    }

    function eD(DD) {
      return DD.hidesCountdown ? null : tD(DD)
    }

    function yD(DD, JD) {
      return (0, sD.Z)(DD, JD) ? null : eD(DD)
    }

    function hD(DD, JD) {
      let FD = null;
      for (const kD of DD.tiers) {
        const DD = null === kD.unlockedAt ? yD(kD.definition, JD) : null;
        null !== DD && (null === FD || DD < FD) && (FD = DD)
      }
      return FD
    }

    function rD(DD) {
      const JD = Object.values(DD.achievements).map((DD => {
        var JD;
        return null !== (JD = eD(DD)) && void 0 !== JD ? JD : Number.NaN
      }));
      return JD.length > 0 && !Number.isNaN(JD[0]) && JD.every((DD => DD === JD[0])) ? JD[0] : null
    }

    function GD(DD) {
      if (void 0 === DD.retiresAt) return null;
      const JD = void 0 === DD.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(DD.addedAt);
      return Math.max(JD, Date.parse(DD.retiresAt) - zD)
    }

    function BD(DD, JD, FD, kD) {
      let {
        definition: UD,
        unlockedAt: dD
      } = FD;
      const uD = null === dD ? yD(UD, kD) : null,
        pD = null === uD ? null : jD(uD, kD);
      if (null !== pD) return (0, xD.n)(DD, JD, pD);
      if (!(0, sD.Z)(UD, kD)) return null;
      const zD = GD(UD);
      return null === zD ? DD("achievements:limitedTime") : DD("achievements:limitedTimeOn", {
        date: (0, xD.f)(JD, zD)
      })
    }

    function LD(DD, JD, FD) {
      const kD = Object.keys(JD.achievements).filter((DD => (0, sD.Z)(JD.achievements[DD], FD))).map((FD => (0, dD.k)(DD, JD, FD))).filter((DD => null !== DD.unlockedAt)),
        xD = Object.keys(JD.counters).map((DD => ({
          counter: DD,
          ids: (0, sD.J)(JD, DD)
        })));
      return (0, UD.g)(kD, xD)
    }

    function SD(DD, JD) {
      const FD = [],
        kD = [];
      for (const sD of DD.shown.sets) {
        const xD = LD(DD, sD, JD);
        0 !== xD.length && ((0, UD.E)(sD, JD) ? FD.push(...xD) : kD.push({
          set: sD,
          badges: xD
        }))
      }
      return FD.length > 0 ? [{
        set: null,
        badges: FD
      }, ...kD] : kD
    }

    function fD(DD) {
      const [JD, FD] = (0, kD.useState)(Date.now);
      let UD = Number.POSITIVE_INFINITY;
      for (const kD of DD)
        for (const DD of Object.values(kD.achievements)) {
          const FD = (0, sD.Z)(DD, JD) ? null : tD(DD);
          UD = Math.min(UD, null !== FD && void 0 !== FD ? FD : Number.POSITIVE_INFINITY)
        }
      return (0, kD.useEffect)((() => {
        if (UD === Number.POSITIVE_INFINITY) return;
        const DD = setTimeout((() => {
          FD(Date.now())
        }), Math.min(uD, UD - JD));
        return () => {
          clearTimeout(DD)
        }
      }), [JD, UD]), JD
    }
  },
  44625: (DD, JD, FD) => {
    FD.d(JD, {
      B: () => cD,
      d: () => yD,
      h: () => qD,
      i: () => GD,
      k: () => eD,
      n: () => rD,
      q: () => LD,
      s: () => hD,
      v: () => nD,
      x: () => SD
    });
    var kD = FD(132),
      sD = FD(4323),
      UD = FD(4316),
      xD = FD(12639),
      dD = FD(44582),
      uD = FD(41696),
      pD = FD(4299);
    const zD = new Map;

    function jD(DD) {
      let JD = zD.get(DD);
      if (!JD) {
        JD = new Map;
        for (const FD of (0, sD.P)(DD)) FD.ids.forEach(((DD, kD) => {
          JD.set(DD, {
            index: kD + 1,
            count: FD.ids.length
          })
        }));
        zD.set(DD, JD)
      }
      return JD
    }

    function tD(DD, JD) {
      var FD;
      const kD = null === (FD = JD.progress) || void 0 === FD ? void 0 : FD.counter;
      return DD.scope === sD.W && void 0 !== kD && sD.A.includes(kD)
    }

    function eD(DD, JD, FD) {
      var dD, uD, pD, zD;
      const eD = JD.achievements[FD],
        yD = (0, UD.f)(JD.scope, FD),
        hD = Object.hasOwn(DD.unlocks, yD) ? DD.unlocks[yD] : null,
        rD = null !== hD && !Object.hasOwn(DD.claims, yD),
        GD = null !== (dD = null === (uD = eD.progress) || void 0 === uD ? void 0 : uD.target) && void 0 !== dD ? dD : 0,
        BD = eD.progress && (0, UD.f)(JD.scope, eD.progress.counter),
        LD = BD && Object.hasOwn(DD.counters, BD) ? DD.counters[BD] : 0,
        SD = void 0 !== DD.otherPlayer,
        fD = !SD && null === hD && void 0 !== eD.progress && GD > 1;
      return {
        key: yD,
        scope: JD.scope,
        id: FD,
        definition: eD,
        difficulty: (0, sD.I)(eD),
        xp: (0, sD.Q)(eD),
        unlockedAt: hD,
        undated: SD && null !== hD,
        toClaim: rD,
        claimableHere: rD && xD.f.isClaimableIn(yD, DD.rewardScopes),
        reward: xD.f.getReward(yD),
        progress: fD ? {
          value: Math.min(LD, GD),
          target: GD
        } : null,
        tier: null !== (pD = jD(JD).get(FD)) && void 0 !== pD ? pD : null,
        hidden: null === hD && !0 === eD.secret,
        meta: tD(JD, eD),
        progressLimit: (0, sD.K)(JD, eD),
        companion: null === hD ? null : null !== (zD = (0, kD.b)(DD.companions, yD)) && void 0 !== zD ? zD : null,
        countsIn: (0, sD.H)(JD, FD),
        countsInMaxPerMinute: (0, sD.L)(JD, eD)
      }
    }

    function yD(DD, JD, FD) {
      var sD, UD;
      const pD = (0, kD.e)();
      for (const kD of JD.achUnlocked) pD[kD] = 0;
      return {
        hasRecord: !0,
        releasedScopes: FD,
        shown: (0, dD.d)(xD.f, FD).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: pD,
        claims: pD,
        counters: (0, kD.e)(),
        xp: null !== (sD = DD.achXp) && void 0 !== sD ? sD : 0,
        level: (0, uD.j)(null !== (UD = DD.achXp) && void 0 !== UD ? UD : 0),
        unclaimed: [],
        claimable: [],
        showcase: DD.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, kD.e)(),
        otherPlayer: {
          secrets: JD.achSecrets
        }
      }
    }

    function hD(DD, JD) {
      var FD, sD, UD;
      return null !== (FD = (0, kD.b)(null !== (sD = null === (UD = DD.otherPlayer) || void 0 === UD ? void 0 : UD.secrets) && void 0 !== sD ? sD : {}, JD)) && void 0 !== FD ? FD : 0
    }

    function rD(DD) {
      const JD = new Map;
      for (const {
          definition: kD
        }
        of DD) {
        var FD;
        if (kD.hint) JD.set(kD.hint, (null !== (FD = JD.get(kD.hint)) && void 0 !== FD ? FD : 0) + 1)
      }
      return [...JD]
    }

    function GD(DD, JD) {
      const FD = (0, UD.j)(JD),
        kD = FD && DD.shown.getAchievementSet(FD.scope);
      return kD && Object.hasOwn(kD.achievements, FD.name) ? eD(DD, kD, FD.name) : null
    }

    function BD(DD, JD) {
      return (0, pD.e)(JD) || Object.hasOwn(DD.unlocks, JD)
    }

    function LD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(JD.achievements).map((FD => eD(DD, JD, FD))).filter((JD => BD(DD, JD.key) && (!(0, sD.Z)(JD.definition, FD) || null !== JD.unlockedAt)))
    }

    function SD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        kD = 0,
        xD = 0,
        dD = 0;
      const uD = [];
      for (const pD of (0, sD.S)(JD, FD)) {
        const FD = (0, UD.f)(JD.scope, pD);
        if (!BD(DD, FD)) continue;
        uD.push(pD);
        const zD = (0, sD.Q)(JD.achievements[pD]);
        dD += zD, Object.hasOwn(DD.unlocks, FD) && (kD++, xD += Object.hasOwn(DD.claims, FD) ? zD : 0)
      }
      return kD = Math.min(uD.length, kD + hD(DD, JD.scope)), {
        scope: JD.scope,
        unlocked: kD,
        total: uD.length,
        toClaim: DD.unclaimed.filter((DD => {
          const FD = (0, UD.j)(DD);
          return (null === FD || void 0 === FD ? void 0 : FD.scope) === JD.scope && uD.includes(FD.name)
        })).length,
        earnedXp: xD,
        totalXp: dD,
        fraction: 0 === uD.length ? 0 : kD / uD.length,
        mastered: uD.length > 0 && kD === uD.length
      }
    }

    function fD(DD) {
      return null === DD.progress ? 0 : DD.progress.value / DD.progress.target
    }

    function nD(DD) {
      return null === DD.unlockedAt && !DD.hidden && !(0, sD.Z)(DD.definition) && null !== DD.progress && DD.progress.value > 0
    }

    function qD(DD, JD) {
      return fD(JD) - fD(DD) || DD.xp - JD.xp
    }
    const ID = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function cD(DD) {
      let JD = DD,
        FD = "";
      for (const [kD, sD] of ID)
        for (; JD >= kD;) FD += sD, JD -= kD;
      return FD
    }
  },
  42271: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => sD,
      e: () => kD,
      h: () => dD
    });
    const kD = "Plugin|Achievements",
      sD = 8,
      UD = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function xD(DD) {
      return "object" === typeof DD && null !== DD && !Array.isArray(DD)
    }

    function dD(DD) {
      return xD(DD) && UD.includes(DD.achKind) ? DD : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  44679: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);