export const id = 307;
export const ids = [307];
export const modules = {
  42315: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => GT,
      h: () => YT
    });
    var dT = NT(4260),
      yT = NT(1414),
      rT = NT(40056),
      xT = NT(1513);

    function YT(TT) {
      return `AchievementDifficulty-${TT}`
    }

    function GT(TT) {
      let {
        difficulty: wT,
        labelShown: NT = !0
      } = TT;
      const {
        t: GT
      } = (0, yT.G)(), oT = dT.f.indexOf(wT) + 1;
      return (0, xT.jsxs)("span", {
        className: `AchievementDifficultyPips ${YT(wT)}`,
        children: [(0, xT.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: dT.f.map(((TT, wT) => (0, xT.jsx)("span", {
            className: wT < oT ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, TT)))
        }), (0, xT.jsx)("span", {
          className: NT ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, rT.l)(GT, wT)
        })]
      })
    }
  },
  42333: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(1414),
      xT = NT(1513);

    function YT(TT) {
      let {
        value: wT,
        target: NT,
        compact: dT = !1
      } = TT;
      const {
        t: YT,
        selectedLanguage: GT
      } = (0, rT.G)(), oT = YT("achievements:progress", {
        value: wT.toLocaleString(GT.code),
        target: NT.toLocaleString(GT.code)
      });
      return (0, xT.jsxs)("div", {
        className: yT()("AchievementProgress", {
          Compact: dT
        }),
        children: [(0, xT.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": NT,
          "aria-valuenow": wT,
          "aria-valuetext": oT,
          children: (0, xT.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*wT/NT)}%`
            }
          })
        }), (0, xT.jsx)("span", {
          className: "AchievementProgressLabel",
          children: oT
        })]
      })
    }
  },
  42341: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => oT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(1414),
      xT = NT(1763),
      YT = NT(40056),
      GT = NT(1513);

    function oT(TT) {
      let {
        rarity: wT,
        className: NT
      } = TT;
      const {
        t: dT,
        selectedLanguage: oT
      } = (0, rT.G)();
      return (0, GT.jsxs)("span", {
        className: yT()("AchievementRarityLabel", `AchievementRarity-${wT.tier}`, NT),
        children: [(0, GT.jsx)(xT.d, {
          name: "gem"
        }), (0, YT.r)(dT, oT.code, wT)]
      })
    }
  },
  42297: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => WT,
      e: () => hT,
      f: () => RT,
      g: () => YT,
      h: () => mT,
      i: () => ST,
      m: () => AT,
      n: () => FT,
      o: () => oT,
      r: () => BT,
      u: () => VT
    });
    var dT = NT(4260),
      yT = NT(42255),
      rT = NT(42303);

    function xT(TT) {
      var wT, NT;
      const dT = TT.filter((TT => null !== TT.unlockedAt)),
        yT = null !== (wT = dT.at(-1)) && void 0 !== wT ? wT : TT[0],
        rT = null !== (NT = TT.slice(null === yT.unlockedAt ? 0 : TT.indexOf(yT) + 1).find((TT => null === TT.unlockedAt))) && void 0 !== NT ? NT : null,
        xT = dT.filter((TT => TT.toClaim));
      return {
        key: TT[0].key,
        tiers: TT,
        face: yT,
        next: rT,
        toClaim: xT
      }
    }

    function YT(TT) {
      if (0 === TT.toClaim.length) return null;
      const wT = TT.toClaim.filter((TT => TT.claimableHere)),
        NT = wT.length > 0 ? wT : TT.toClaim;
      let dT = 0;
      for (const yT of NT) dT += yT.xp;
      return {
        keys: wT.map((TT => TT.key)),
        xp: dT,
        rewards: (0, yT.g)(NT.map((TT => TT.reward))),
        here: wT.length > 0
      }
    }

    function GT(TT) {
      let wT = null;
      for (const NT of TT.toClaim) NT.claimableHere && (null === wT || NT.unlockedAt > wT) && (wT = NT.unlockedAt);
      return wT
    }

    function oT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return hT((0, rT.n)(TT, wT, NT).filter((TT => !(0, dT.fb)(TT.definition, NT))), (0, dT.W)(wT))
    }

    function VT(TT, wT) {
      return (0, dT.ab)(TT, wT).length > 0
    }

    function hT(TT, wT) {
      const NT = new Map(TT.map((TT => [TT.id, TT]))),
        dT = new Map;
      for (const rT of wT) {
        const TT = rT.ids.flatMap((TT => {
          var wT;
          return null !== (wT = NT.get(TT)) && void 0 !== wT ? wT : []
        }));
        for (const wT of rT.ids) dT.set(wT, TT)
      }
      const yT = [];
      for (const rT of TT) {
        const TT = dT.get(rT.id);
        TT ? TT[0] === rT && yT.push(xT(TT)) : yT.push(xT([rT]))
      }
      return yT
    }

    function mT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const NT = TT.scopes.filter((TT => TT !== dT.cb)),
        yT = TT => {
          if (TT.scope === dT.cb) return NT.length;
          const wT = NT.indexOf(TT.scope);
          return -1 === wT ? NT.length + 1 : wT
        };
      return TT.shown.sets.filter((TT => VT(TT, wT))).sort(((TT, wT) => yT(TT) - yT(wT)))
    }

    function WT(TT, wT) {
      return TT.tiers.some((TT => TT.key === wT))
    }

    function BT(TT, wT) {
      var NT;
      return null !== (NT = TT.tiers.find((TT => TT.key === wT))) && void 0 !== NT ? NT : TT.face
    }

    function FT(TT, wT) {
      return TT.tiers.filter((TT => TT !== wT))
    }

    function RT(TT, wT) {
      var NT;
      return null !== (NT = TT.find((TT => WT(TT, wT)))) && void 0 !== NT ? NT : null
    }

    function ST(TT) {
      var wT, NT;
      let dT = null;
      for (const xT of TT) {
        var yT;
        const {
          next: TT
        } = xT;
        if (!TT || !(0, rT.s)(TT)) continue;
        const wT = null === (yT = dT) || void 0 === yT ? void 0 : yT.next;
        (!wT || (0, rT.c)(TT, wT) < 0) && (dT = xT)
      }
      return null !== (wT = null === (NT = dT) || void 0 === NT ? void 0 : NT.key) && void 0 !== wT ? wT : null
    }

    function AT(TT, wT) {
      var NT, dT, yT, xT, YT;
      let oT = null;
      for (const rT of wT) {
        const TT = GT(rT);
        null !== TT && (null === oT || TT > oT.at) && (oT = {
          key: rT.key,
          at: TT
        })
      }
      if (oT) return oT.key;
      const VT = null === (NT = wT[0]) || void 0 === NT ? void 0 : NT.face.scope,
        hT = void 0 !== VT && TT.scopes.includes(VT) ? ST(wT) : null;
      if (null !== hT) return hT;
      const mT = null !== (dT = null !== (yT = null !== (xT = wT.find((TT => {
        let {
          next: wT
        } = TT;
        return null !== wT && (0, rT.s)(wT)
      }))) && void 0 !== xT ? xT : wT.find((TT => {
        let {
          next: wT
        } = TT;
        return null !== wT && !wT.hidden
      }))) && void 0 !== yT ? yT : wT.find((TT => {
        let {
          next: wT
        } = TT;
        return null !== wT
      }))) && void 0 !== dT ? dT : wT[0];
      return null !== (YT = null === mT || void 0 === mT ? void 0 : mT.key) && void 0 !== YT ? YT : null
    }
  },
  42285: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => hT,
      f: () => oT,
      h: () => WT
    });
    var dT = NT(78),
      yT = NT(42247);

    function rT(TT) {
      let {
        achRarities: wT
      } = TT;
      return new Map(Object.entries(wT).map((TT => {
        let [wT, {
          achPercent: NT,
          achTier: dT
        }] = TT;
        return [wT, {
          percent: NT,
          tier: dT
        }]
      })))
    }
    var xT = NT(1876),
      YT = NT(1345),
      GT = NT(26);

    function oT() {
      const [TT, wT] = (0, dT.useState)((() => yT.achievementClientState.getSnapshot()));
      return (0, dT.useEffect)((() => (wT(yT.achievementClientState.getSnapshot()), yT.achievementClientState.subscribe((() => {
        wT(yT.achievementClientState.getSnapshot())
      })))), []), TT
    }
    const VT = new class {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = TT, this.now = wT, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
      load() {
        const TT = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && TT - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = TT, this.fetchRarities().then((TT => {
          this.mocked || this.set(rT(TT))
        }), (TT => {
          console.error("Failed to load achievement rarities", TT)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(TT) {
        this.mocked = !0, this.set(rT(TT))
      }
      set(TT) {
        this.rarities = TT;
        for (const wT of this.listeners) wT()
      }
    }((async () => xT.e.makeSocialApiRequest("/social/get-achievement-rarity", await YT.userContextManager.getCurrentUserContext())));

    function hT() {
      const [TT, wT] = (0, dT.useState)((() => VT.get()));
      return (0, dT.useEffect)((() => (VT.load(), wT(VT.get()), VT.subscribe((() => {
        wT(VT.get())
      })))), []), TT
    }
    const mT = (0, dT.createContext)(null);

    function WT() {
      const TT = (0, dT.useContext)(mT),
        {
          gameState: wT
        } = (0, GT.i)(["gameState"]),
        {
          hasRecord: NT
        } = oT();
      return null !== TT && void 0 !== TT ? TT : "inGame" === wT && NT
    }
  },
  42323: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => hT,
      e: () => FT,
      h: () => MT,
      l: () => AT,
      p: () => ST,
      q: () => RT,
      s: () => uT
    });
    var dT = NT(78),
      yT = NT(4260),
      rT = NT(42297),
      xT = NT(40056),
      YT = NT(42303);
    const GT = 6e4,
      oT = 60 * GT,
      VT = 24 * oT;

    function hT(TT, wT) {
      const NT = TT - wT;
      return NT <= 0 ? null : NT >= VT ? {
        unit: "days",
        count: Math.floor(NT / VT)
      } : NT >= oT ? {
        unit: "hours",
        count: Math.floor(NT / oT)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(NT / GT))
      }
    }

    function mT(TT) {
      let {
        retiresAt: wT
      } = TT;
      return void 0 === wT ? null : Date.parse(wT)
    }

    function WT(TT) {
      return TT.hidesCountdown ? null : mT(TT)
    }

    function BT(TT, wT) {
      return (0, yT.fb)(TT, wT) ? null : WT(TT)
    }

    function FT(TT, wT) {
      let NT = null;
      for (const dT of TT.tiers) {
        const TT = null === dT.unlockedAt ? BT(dT.definition, wT) : null;
        null !== TT && (null === NT || TT < NT) && (NT = TT)
      }
      return NT
    }

    function RT(TT) {
      const wT = Object.values(TT.achievements).map((TT => {
        var wT;
        return null !== (wT = WT(TT)) && void 0 !== wT ? wT : Number.NaN
      }));
      return wT.length > 0 && !Number.isNaN(wT[0]) && wT.every((TT => TT === wT[0])) ? wT[0] : null
    }

    function ST(TT) {
      if (void 0 === TT.retiresAt) return null;
      const wT = void 0 === TT.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(TT.addedAt);
      return Math.max(wT, Date.parse(TT.retiresAt) - VT)
    }

    function AT(TT, wT, NT, dT) {
      let {
        definition: rT,
        unlockedAt: YT
      } = NT;
      const GT = null === YT ? BT(rT, dT) : null,
        oT = null === GT ? null : hT(GT, dT);
      if (null !== oT) return (0, xT.o)(TT, wT, oT);
      if (!(0, yT.fb)(rT, dT)) return null;
      const VT = ST(rT);
      return null === VT ? TT("achievements:limitedTime") : TT("achievements:limitedTimeOn", {
        date: (0, xT.d)(wT, VT)
      })
    }

    function DT(TT, wT, NT) {
      const dT = Object.keys(wT.achievements).filter((TT => (0, yT.fb)(wT.achievements[TT], NT))).map((NT => (0, YT.g)(TT, wT, NT))).filter((TT => null !== TT.unlockedAt)),
        xT = Object.keys(wT.counters).map((TT => ({
          counter: TT,
          ids: (0, yT.J)(wT, TT)
        })));
      return (0, rT.e)(dT, xT)
    }

    function MT(TT, wT) {
      const NT = [],
        dT = [];
      for (const yT of TT.shown.sets) {
        const xT = DT(TT, yT, wT);
        0 !== xT.length && ((0, rT.u)(yT, wT) ? NT.push(...xT) : dT.push({
          set: yT,
          badges: xT
        }))
      }
      return NT.length > 0 ? [{
        set: null,
        badges: NT
      }, ...dT] : dT
    }

    function uT(TT) {
      const [wT, NT] = (0, dT.useState)(Date.now);
      let rT = Number.POSITIVE_INFINITY;
      for (const dT of TT)
        for (const TT of Object.values(dT.achievements)) {
          const NT = (0, yT.fb)(TT, wT) ? null : mT(TT);
          rT = Math.min(rT, null !== NT && void 0 !== NT ? NT : Number.POSITIVE_INFINITY)
        }
      return (0, dT.useEffect)((() => {
        if (rT === Number.POSITIVE_INFINITY) return;
        const TT = setTimeout((() => {
          NT(Date.now())
        }), Math.min(GT, rT - wT));
        return () => {
          clearTimeout(TT)
        }
      }), [wT, rT]), wT
    }
  },
  42303: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => BT,
      c: () => kT,
      d: () => ST,
      g: () => WT,
      j: () => RT,
      n: () => DT,
      q: () => FT,
      s: () => fT,
      v: () => MT,
      w: () => UT
    });
    var dT = NT(147),
      yT = NT(4260),
      rT = NT(4253),
      xT = NT(40043),
      YT = NT(42266),
      GT = NT(40076),
      oT = NT(4242);
    const VT = new Map;

    function hT(TT) {
      let wT = VT.get(TT);
      if (!wT) {
        wT = new Map;
        for (const NT of (0, yT.W)(TT)) NT.ids.forEach(((TT, dT) => {
          wT.set(TT, {
            index: dT + 1,
            count: NT.ids.length
          })
        }));
        VT.set(TT, wT)
      }
      return wT
    }

    function mT(TT, wT) {
      var NT;
      const dT = null === (NT = wT.progress) || void 0 === NT ? void 0 : NT.counter;
      return TT.scope === yT.cb && void 0 !== dT && yT.A.includes(dT)
    }

    function WT(TT, wT, NT) {
      var YT, GT, oT, VT;
      const WT = wT.achievements[NT],
        BT = (0, rT.f)(wT.scope, NT),
        FT = Object.hasOwn(TT.unlocks, BT) ? TT.unlocks[BT] : null,
        RT = null !== FT && !Object.hasOwn(TT.claims, BT),
        ST = null !== (YT = null === (GT = WT.progress) || void 0 === GT ? void 0 : GT.target) && void 0 !== YT ? YT : 0,
        AT = WT.progress && (0, rT.f)(wT.scope, WT.progress.counter),
        DT = AT && Object.hasOwn(TT.counters, AT) ? TT.counters[AT] : 0,
        MT = void 0 !== TT.otherPlayer,
        uT = !MT && null === FT && void 0 !== WT.progress && ST > 1;
      return {
        key: BT,
        scope: wT.scope,
        id: NT,
        definition: WT,
        difficulty: (0, yT.I)(WT),
        xp: (0, yT.Y)(WT),
        unlockedAt: FT,
        undated: MT && null !== FT,
        toClaim: RT,
        claimableHere: RT && xT.f.isClaimableIn(BT, TT.rewardScopes),
        reward: xT.f.getReward(BT),
        progress: uT ? {
          value: Math.min(DT, ST),
          target: ST
        } : null,
        tier: null !== (oT = hT(wT).get(NT)) && void 0 !== oT ? oT : null,
        hidden: null === FT && !0 === WT.secret,
        meta: mT(wT, WT),
        progressLimit: (0, yT.N)(wT, WT),
        companion: null === FT ? null : null !== (VT = (0, dT.b)(TT.companions, BT)) && void 0 !== VT ? VT : null,
        countsIn: (0, yT.F)(wT, NT),
        countsInMaxPerMinute: (0, yT.Q)(wT, WT)
      }
    }

    function BT(TT, wT, NT) {
      var yT, rT;
      const oT = (0, dT.g)();
      for (const dT of wT.achUnlocked) oT[dT] = 0;
      return {
        hasRecord: !0,
        releasedScopes: NT,
        shown: (0, YT.e)(xT.f, NT).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: oT,
        claims: oT,
        counters: (0, dT.g)(),
        xp: null !== (yT = TT.achXp) && void 0 !== yT ? yT : 0,
        level: (0, GT.h)(null !== (rT = TT.achXp) && void 0 !== rT ? rT : 0),
        unclaimed: [],
        claimable: [],
        showcase: TT.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, dT.g)(),
        otherPlayer: {
          secrets: wT.achSecrets
        }
      }
    }

    function FT(TT, wT) {
      var NT, yT, rT;
      return null !== (NT = (0, dT.b)(null !== (yT = null === (rT = TT.otherPlayer) || void 0 === rT ? void 0 : rT.secrets) && void 0 !== yT ? yT : {}, wT)) && void 0 !== NT ? NT : 0
    }

    function RT(TT) {
      const wT = new Map;
      for (const {
          definition: dT
        }
        of TT) {
        var NT;
        if (dT.hint) wT.set(dT.hint, (null !== (NT = wT.get(dT.hint)) && void 0 !== NT ? NT : 0) + 1)
      }
      return [...wT]
    }

    function ST(TT, wT) {
      const NT = (0, rT.l)(wT),
        dT = NT && TT.shown.getAchievementSet(NT.scope);
      return dT && Object.hasOwn(dT.achievements, NT.name) ? WT(TT, dT, NT.name) : null
    }

    function AT(TT, wT) {
      return (0, oT.g)(wT) || Object.hasOwn(TT.unlocks, wT)
    }

    function DT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(wT.achievements).map((NT => WT(TT, wT, NT))).filter((wT => AT(TT, wT.key) && (!(0, yT.fb)(wT.definition, NT) || null !== wT.unlockedAt)))
    }

    function MT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        dT = 0,
        xT = 0,
        YT = 0;
      const GT = [];
      for (const oT of (0, yT.ab)(wT, NT)) {
        const NT = (0, rT.f)(wT.scope, oT);
        if (!AT(TT, NT)) continue;
        GT.push(oT);
        const VT = (0, yT.Y)(wT.achievements[oT]);
        YT += VT, Object.hasOwn(TT.unlocks, NT) && (dT++, xT += Object.hasOwn(TT.claims, NT) ? VT : 0)
      }
      return dT = Math.min(GT.length, dT + FT(TT, wT.scope)), {
        scope: wT.scope,
        unlocked: dT,
        total: GT.length,
        toClaim: TT.unclaimed.filter((TT => {
          const NT = (0, rT.l)(TT);
          return (null === NT || void 0 === NT ? void 0 : NT.scope) === wT.scope && GT.includes(NT.name)
        })).length,
        earnedXp: xT,
        totalXp: YT,
        fraction: 0 === GT.length ? 0 : dT / GT.length,
        mastered: GT.length > 0 && dT === GT.length
      }
    }

    function uT(TT) {
      return null === TT.progress ? 0 : TT.progress.value / TT.progress.target
    }

    function fT(TT) {
      return null === TT.unlockedAt && !TT.hidden && !(0, yT.fb)(TT.definition) && null !== TT.progress && TT.progress.value > 0
    }

    function kT(TT, wT) {
      return uT(wT) - uT(TT) || TT.xp - wT.xp
    }
    const XT = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function UT(TT) {
      let wT = TT,
        NT = "";
      for (const [dT, yT] of XT)
        for (; wT >= dT;) NT += yT, wT -= dT;
      return NT
    }
  },
  40623: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => yT,
      i: () => dT,
      m: () => YT
    });
    const dT = "Plugin|Achievements",
      yT = 8,
      rT = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function xT(TT) {
      return "object" === typeof TT && null !== TT && !Array.isArray(TT)
    }

    function YT(TT) {
      return xT(TT) && rT.includes(TT.achKind) ? TT : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  42354: () => {}
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);