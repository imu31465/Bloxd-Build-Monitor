export const id = 324;
export const ids = [324];
export const modules = {
  44173: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => le,
      d: () => te
    });
    var Me = Ne(4456),
      qe = Ne(1535),
      ye = Ne(41614),
      Ye = Ne(1411);

    function te(ee) {
      return `AchievementDifficulty-${ee}`
    }

    function le(ee) {
      let {
        difficulty: Pe,
        labelShown: Ne = !0
      } = ee;
      const {
        t: le
      } = (0, qe.D)(), se = Me.g.indexOf(Pe) + 1;
      return (0, Ye.jsxs)("span", {
        className: `AchievementDifficultyPips ${te(Pe)}`,
        children: [(0, Ye.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: Me.g.map(((ee, Pe) => (0, Ye.jsx)("span", {
            className: Pe < se ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, ee)))
        }), (0, Ye.jsx)("span", {
          className: Ne ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, ye.j)(le, Pe)
        })]
      })
    }
  },
  44157: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(1535),
      Ye = Ne(1411);

    function te(ee) {
      let {
        value: Pe,
        target: Ne,
        compact: Me = !1
      } = ee;
      const {
        t: te,
        selectedLanguage: le
      } = (0, ye.D)(), se = te("achievements:progress", {
        value: Pe.toLocaleString(le.code),
        target: Ne.toLocaleString(le.code)
      });
      return (0, Ye.jsxs)("div", {
        className: qe()("AchievementProgress", {
          Compact: Me
        }),
        children: [(0, Ye.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Ne,
          "aria-valuenow": Pe,
          "aria-valuetext": se,
          children: (0, Ye.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*Pe/Ne)}%`
            }
          })
        }), (0, Ye.jsx)("span", {
          className: "AchievementProgressLabel",
          children: se
        })]
      })
    }
  },
  44197: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => se
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(1535),
      Ye = Ne(1874),
      te = Ne(41614),
      le = Ne(1411);

    function se(ee) {
      let {
        rarity: Pe,
        className: Ne
      } = ee;
      const {
        t: Me,
        selectedLanguage: se
      } = (0, ye.D)();
      return (0, le.jsxs)("span", {
        className: qe()("AchievementRarityLabel", `AchievementRarity-${Pe.tier}`, Ne),
        children: [(0, le.jsx)(Ye.b, {
          name: "gem"
        }), (0, te.u)(Me, se.code, Pe)]
      })
    }
  },
  44186: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      C: () => me,
      E: () => Qe,
      d: () => Le,
      h: () => xe,
      i: () => ue,
      m: () => te,
      q: () => Re,
      r: () => He,
      u: () => Xe,
      v: () => he,
      y: () => se
    });
    var Me = Ne(4456),
      qe = Ne(44139),
      ye = Ne(44193);

    function Ye(ee) {
      var Pe, Ne;
      const Me = ee.filter((ee => null !== ee.unlockedAt)),
        qe = null !== (Pe = Me.at(-1)) && void 0 !== Pe ? Pe : ee[0],
        ye = null !== (Ne = ee.slice(null === qe.unlockedAt ? 0 : ee.indexOf(qe) + 1).find((ee => null === ee.unlockedAt))) && void 0 !== Ne ? Ne : null,
        Ye = Me.filter((ee => ee.toClaim));
      return {
        key: ee[0].key,
        tiers: ee,
        face: qe,
        next: ye,
        toClaim: Ye
      }
    }

    function te(ee) {
      if (0 === ee.toClaim.length) return null;
      const Pe = ee.toClaim.filter((ee => ee.claimableHere)),
        Ne = Pe.length > 0 ? Pe : ee.toClaim;
      let Me = 0;
      for (const qe of Ne) Me += qe.xp;
      return {
        keys: Pe.map((ee => ee.key)),
        xp: Me,
        rewards: (0, qe.j)(Ne.map((ee => ee.reward))),
        here: Pe.length > 0
      }
    }

    function le(ee) {
      let Pe = null;
      for (const Ne of ee.toClaim) Ne.claimableHere && (null === Pe || Ne.unlockedAt > Pe) && (Pe = Ne.unlockedAt);
      return Pe
    }

    function se(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return xe((0, ye.p)(ee, Pe, Ne).filter((ee => !(0, Me.rb)(ee.definition, Ne))), (0, Me.fb)(Pe))
    }

    function Qe(ee, Pe) {
      return (0, Me.lb)(ee, Pe).length > 0
    }

    function xe(ee, Pe) {
      const Ne = new Map(ee.map((ee => [ee.id, ee]))),
        Me = new Map;
      for (const ye of Pe) {
        const ee = ye.ids.flatMap((ee => {
          var Pe;
          return null !== (Pe = Ne.get(ee)) && void 0 !== Pe ? Pe : []
        }));
        for (const Pe of ye.ids) Me.set(Pe, ee)
      }
      const qe = [];
      for (const ye of ee) {
        const ee = Me.get(ye.id);
        ee ? ee[0] === ye && qe.push(Ye(ee)) : qe.push(Ye([ye]))
      }
      return qe
    }

    function Re(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const Ne = ee.scopes.filter((ee => ee !== Me.ob)),
        qe = ee => {
          if (ee.scope === Me.ob) return Ne.length;
          const Pe = Ne.indexOf(ee.scope);
          return -1 === Pe ? Ne.length + 1 : Pe
        };
      return ee.shown.sets.filter((ee => Qe(ee, Pe))).sort(((ee, Pe) => qe(ee) - qe(Pe)))
    }

    function Le(ee, Pe) {
      return ee.tiers.some((ee => ee.key === Pe))
    }

    function me(ee, Pe) {
      var Ne;
      return null !== (Ne = ee.tiers.find((ee => ee.key === Pe))) && void 0 !== Ne ? Ne : ee.face
    }

    function he(ee, Pe) {
      return ee.tiers.filter((ee => ee !== Pe))
    }

    function ue(ee, Pe) {
      var Ne;
      return null !== (Ne = ee.find((ee => Le(ee, Pe)))) && void 0 !== Ne ? Ne : null
    }

    function He(ee) {
      var Pe, Ne;
      let Me = null;
      for (const Ye of ee) {
        var qe;
        const {
          next: ee
        } = Ye;
        if (!ee || !(0, ye.v)(ee)) continue;
        const Pe = null === (qe = Me) || void 0 === qe ? void 0 : qe.next;
        (!Pe || (0, ye.e)(ee, Pe) < 0) && (Me = Ye)
      }
      return null !== (Pe = null === (Ne = Me) || void 0 === Ne ? void 0 : Ne.key) && void 0 !== Pe ? Pe : null
    }

    function Xe(ee, Pe) {
      var Ne, Me, qe, Ye, te;
      let se = null;
      for (const ye of Pe) {
        const ee = le(ye);
        null !== ee && (null === se || ee > se.at) && (se = {
          key: ye.key,
          at: ee
        })
      }
      if (se) return se.key;
      const Qe = null === (Ne = Pe[0]) || void 0 === Ne ? void 0 : Ne.face.scope,
        xe = void 0 !== Qe && ee.scopes.includes(Qe) ? He(Pe) : null;
      if (null !== xe) return xe;
      const Re = null !== (Me = null !== (qe = null !== (Ye = Pe.find((ee => {
        let {
          next: Pe
        } = ee;
        return null !== Pe && (0, ye.v)(Pe)
      }))) && void 0 !== Ye ? Ye : Pe.find((ee => {
        let {
          next: Pe
        } = ee;
        return null !== Pe && !Pe.hidden
      }))) && void 0 !== qe ? qe : Pe.find((ee => {
        let {
          next: Pe
        } = ee;
        return null !== Pe
      }))) && void 0 !== Me ? Me : Pe[0];
      return null !== (te = null === Re || void 0 === Re ? void 0 : Re.key) && void 0 !== te ? te : null
    }
  },
  44133: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => xe,
      c: () => se,
      g: () => Le
    });
    var Me = Ne(64),
      qe = Ne(44136);

    function ye(ee) {
      let {
        achRarities: Pe
      } = ee;
      return new Map(Object.entries(Pe).map((ee => {
        let [Pe, {
          achPercent: Ne,
          achTier: Me
        }] = ee;
        return [Pe, {
          percent: Ne,
          tier: Me
        }]
      })))
    }
    var Ye = Ne(2006),
      te = Ne(1464),
      le = Ne(23);

    function se() {
      const [ee, Pe] = (0, Me.useState)((() => qe.achievementClientState.getSnapshot()));
      return (0, Me.useEffect)((() => (Pe(qe.achievementClientState.getSnapshot()), qe.achievementClientState.subscribe((() => {
        Pe(qe.achievementClientState.getSnapshot())
      })))), []), ee
    }
    const Qe = new class {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = ee, this.now = Pe, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      load() {
        const ee = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && ee - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = ee, this.fetchRarities().then((ee => {
          this.mocked || this.set(ye(ee))
        }), (ee => {
          console.error("Failed to load achievement rarities", ee)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(ee) {
        this.mocked = !0, this.set(ye(ee))
      }
      set(ee) {
        this.rarities = ee;
        for (const Pe of this.listeners) Pe()
      }
    }((async () => Ye.c.makeSocialApiRequest("/social/get-achievement-rarity", await te.userContextManager.getCurrentUserContext())));

    function xe() {
      const [ee, Pe] = (0, Me.useState)((() => Qe.get()));
      return (0, Me.useEffect)((() => (Qe.load(), Pe(Qe.get()), Qe.subscribe((() => {
        Pe(Qe.get())
      })))), []), ee
    }
    const Re = (0, Me.createContext)(null);

    function Le() {
      const ee = (0, Me.useContext)(Re),
        {
          gameState: Pe
        } = (0, le.m)(["gameState"]),
        {
          hasRecord: Ne
        } = se();
      return null !== ee && void 0 !== ee ? ee : "inGame" === Pe && Ne
    }
  },
  44180: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => xe,
      h: () => he,
      j: () => Ve,
      m: () => Xe,
      o: () => He,
      q: () => ue,
      r: () => Fe
    });
    var Me = Ne(64),
      qe = Ne(4456),
      ye = Ne(44186),
      Ye = Ne(41614),
      te = Ne(44193);
    const le = 6e4,
      se = 60 * le,
      Qe = 24 * se;

    function xe(ee, Pe) {
      const Ne = ee - Pe;
      return Ne <= 0 ? null : Ne >= Qe ? {
        unit: "days",
        count: Math.floor(Ne / Qe)
      } : Ne >= se ? {
        unit: "hours",
        count: Math.floor(Ne / se)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(Ne / le))
      }
    }

    function Re(ee) {
      let {
        retiresAt: Pe
      } = ee;
      return void 0 === Pe ? null : Date.parse(Pe)
    }

    function Le(ee) {
      return ee.hidesCountdown ? null : Re(ee)
    }

    function me(ee, Pe) {
      return (0, qe.rb)(ee, Pe) ? null : Le(ee)
    }

    function he(ee, Pe) {
      let Ne = null;
      for (const Me of ee.tiers) {
        const ee = null === Me.unlockedAt ? me(Me.definition, Pe) : null;
        null !== ee && (null === Ne || ee < Ne) && (Ne = ee)
      }
      return Ne
    }

    function ue(ee) {
      const Pe = Object.values(ee.achievements).map((ee => {
        var Pe;
        return null !== (Pe = Le(ee)) && void 0 !== Pe ? Pe : Number.NaN
      }));
      return Pe.length > 0 && !Number.isNaN(Pe[0]) && Pe.every((ee => ee === Pe[0])) ? Pe[0] : null
    }

    function He(ee) {
      if (void 0 === ee.retiresAt) return null;
      const Pe = void 0 === ee.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(ee.addedAt);
      return Math.max(Pe, Date.parse(ee.retiresAt) - Qe)
    }

    function Xe(ee, Pe, Ne, Me) {
      let {
        definition: ye,
        unlockedAt: te
      } = Ne;
      const le = null === te ? me(ye, Me) : null,
        se = null === le ? null : xe(le, Me);
      if (null !== se) return (0, Ye.n)(ee, Pe, se);
      if (!(0, qe.rb)(ye, Me)) return null;
      const Qe = He(ye);
      return null === Qe ? ee("achievements:limitedTime") : ee("achievements:limitedTimeOn", {
        date: (0, Ye.f)(Pe, Qe)
      })
    }

    function de(ee, Pe, Ne) {
      const Me = Object.keys(Pe.achievements).filter((ee => (0, qe.rb)(Pe.achievements[ee], Ne))).map((Ne => (0, te.k)(ee, Pe, Ne))).filter((ee => null !== ee.unlockedAt)),
        Ye = Object.keys(Pe.counters).map((ee => ({
          counter: ee,
          ids: (0, qe.T)(Pe, ee)
        })));
      return (0, ye.h)(Me, Ye)
    }

    function Ve(ee, Pe) {
      const Ne = [],
        Me = [];
      for (const qe of ee.shown.sets) {
        const Ye = de(ee, qe, Pe);
        0 !== Ye.length && ((0, ye.E)(qe, Pe) ? Ne.push(...Ye) : Me.push({
          set: qe,
          badges: Ye
        }))
      }
      return Ne.length > 0 ? [{
        set: null,
        badges: Ne
      }, ...Me] : Me
    }

    function Fe(ee) {
      const [Pe, Ne] = (0, Me.useState)(Date.now);
      let ye = Number.POSITIVE_INFINITY;
      for (const Me of ee)
        for (const ee of Object.values(Me.achievements)) {
          const Ne = (0, qe.rb)(ee, Pe) ? null : Re(ee);
          ye = Math.min(ye, null !== Ne && void 0 !== Ne ? Ne : Number.POSITIVE_INFINITY)
        }
      return (0, Me.useEffect)((() => {
        if (ye === Number.POSITIVE_INFINITY) return;
        const ee = setTimeout((() => {
          Ne(Date.now())
        }), Math.min(le, ye - Pe));
        return () => {
          clearTimeout(ee)
        }
      }), [Pe, ye]), Pe
    }
  },
  44193: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      D: () => Ke,
      c: () => me,
      e: () => Ze,
      g: () => He,
      k: () => Le,
      l: () => ue,
      p: () => de,
      s: () => he,
      v: () => Se,
      z: () => Ve
    });
    var Me = Ne(141),
      qe = Ne(4456),
      ye = Ne(4450),
      Ye = Ne(38434),
      te = Ne(44118),
      le = Ne(41202),
      se = Ne(4434);
    const Qe = new Map;

    function xe(ee) {
      let Pe = Qe.get(ee);
      if (!Pe) {
        Pe = new Map;
        for (const Ne of (0, qe.fb)(ee)) Ne.ids.forEach(((ee, Me) => {
          Pe.set(ee, {
            index: Me + 1,
            count: Ne.ids.length
          })
        }));
        Qe.set(ee, Pe)
      }
      return Pe
    }

    function Re(ee, Pe) {
      var Ne;
      const Me = null === (Ne = Pe.progress) || void 0 === Ne ? void 0 : Ne.counter;
      return ee.scope === qe.ob && void 0 !== Me && qe.E.includes(Me)
    }

    function Le(ee, Pe, Ne) {
      var te, le, se, Qe;
      const Le = Pe.achievements[Ne],
        me = (0, ye.h)(Pe.scope, Ne),
        he = Object.hasOwn(ee.unlocks, me) ? ee.unlocks[me] : null,
        ue = ee.unclaimed.includes(me),
        He = null !== (te = null === (le = Le.progress) || void 0 === le ? void 0 : le.target) && void 0 !== te ? te : 0,
        Xe = Le.progress && (0, ye.h)(Pe.scope, Le.progress.counter),
        de = Xe && Object.hasOwn(ee.counters, Xe) ? ee.counters[Xe] : 0,
        Ve = void 0 !== ee.otherPlayer,
        Fe = !Ve && null === he && void 0 !== Le.progress && He > 1;
      return {
        key: me,
        scope: Pe.scope,
        id: Ne,
        definition: Le,
        difficulty: (0, qe.Q)(Le),
        xp: (0, qe.jb)(Le),
        unlockedAt: he,
        undated: Ve && null !== he,
        toClaim: ue,
        claimableHere: ue && Ye.c.isClaimableIn(me, ee.rewardScopes),
        reward: Ye.c.getReward(me),
        progress: Fe ? {
          value: Math.min(de, He),
          target: He
        } : null,
        tier: null !== (se = xe(Pe).get(Ne)) && void 0 !== se ? se : null,
        hidden: null === he && !0 === Le.secret,
        meta: Re(Pe, Le),
        progressLimit: (0, qe.X)(Pe, Le),
        companion: null === he ? null : null !== (Qe = (0, Me.e)(ee.companions, me)) && void 0 !== Qe ? Qe : null,
        countsIn: (0, qe.N)(Pe, Ne),
        countsInMaxPerMinute: (0, qe.$)(Pe, Le)
      }
    }

    function me(ee, Pe, Ne) {
      var qe, ye;
      const se = (0, Me.k)();
      for (const Me of Pe.achUnlocked) se[Me] = 0;
      return {
        hasRecord: !0,
        releasedScopes: Ne,
        shown: (0, te.e)(Ye.c, Ne).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: se,
        claims: se,
        counters: (0, Me.k)(),
        xp: null !== (qe = ee.achXp) && void 0 !== qe ? qe : 0,
        level: (0, le.n)(null !== (ye = ee.achXp) && void 0 !== ye ? ye : 0),
        unclaimed: [],
        claimable: [],
        showcase: ee.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, Me.k)(),
        otherPlayer: {
          secrets: Pe.achSecrets
        }
      }
    }

    function he(ee, Pe) {
      var Ne, qe, ye;
      return null !== (Ne = (0, Me.e)(null !== (qe = null === (ye = ee.otherPlayer) || void 0 === ye ? void 0 : ye.secrets) && void 0 !== qe ? qe : {}, Pe)) && void 0 !== Ne ? Ne : 0
    }

    function ue(ee) {
      const Pe = new Map;
      for (const {
          definition: Me
        }
        of ee) {
        var Ne;
        if (Me.hint) Pe.set(Me.hint, (null !== (Ne = Pe.get(Me.hint)) && void 0 !== Ne ? Ne : 0) + 1)
      }
      return [...Pe]
    }

    function He(ee, Pe) {
      const Ne = (0, ye.j)(Pe),
        Me = Ne && ee.shown.getAchievementSet(Ne.scope);
      return Me && Object.hasOwn(Me.achievements, Ne.name) ? Le(ee, Me, Ne.name) : null
    }

    function Xe(ee, Pe) {
      return (0, se.g)(Pe) || Object.hasOwn(ee.unlocks, Pe)
    }

    function de(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(Pe.achievements).map((Ne => Le(ee, Pe, Ne))).filter((Pe => Xe(ee, Pe.key) && (!(0, qe.rb)(Pe.definition, Ne) || null !== Pe.unlockedAt)))
    }

    function Ve(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        Me = 0,
        Ye = 0,
        te = 0;
      const le = [];
      for (const se of (0, qe.lb)(Pe, Ne)) {
        const Ne = (0, ye.h)(Pe.scope, se);
        if (!Xe(ee, Ne)) continue;
        le.push(se);
        const Qe = (0, qe.jb)(Pe.achievements[se]);
        te += Qe, Object.hasOwn(ee.unlocks, Ne) && (Me++, Ye += Object.hasOwn(ee.claims, Ne) ? Qe : 0)
      }
      return Me = Math.min(le.length, Me + he(ee, Pe.scope)), {
        scope: Pe.scope,
        unlocked: Me,
        total: le.length,
        toClaim: ee.unclaimed.filter((ee => {
          const Ne = (0, ye.j)(ee);
          return (null === Ne || void 0 === Ne ? void 0 : Ne.scope) === Pe.scope && le.includes(Ne.name)
        })).length,
        earnedXp: Ye,
        totalXp: te,
        fraction: 0 === le.length ? 0 : Me / le.length,
        mastered: le.length > 0 && Me === le.length
      }
    }

    function Fe(ee) {
      return null === ee.progress ? 0 : ee.progress.value / ee.progress.target
    }

    function Se(ee) {
      return null === ee.unlockedAt && !ee.hidden && !(0, qe.rb)(ee.definition) && null !== ee.progress && ee.progress.value > 0
    }

    function Ze(ee, Pe) {
      return Fe(Pe) - Fe(ee) || ee.xp - Pe.xp
    }
    const je = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function Ke(ee) {
      let Pe = ee,
        Ne = "";
      for (const [Me, qe] of je)
        for (; Pe >= Me;) Ne += qe, Pe -= Me;
      return Ne
    }
  },
  41622: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Fe,
      g: () => he,
      h: () => Se
    });
    var Me = Ne(64),
      qe = Ne(2261),
      ye = Ne.n(qe),
      Ye = Ne(742),
      te = Ne(755),
      le = Ne(2429),
      se = Ne(2006),
      Qe = Ne(2281),
      xe = Ne(2275),
      Re = Ne(1458);
    const Le = new(ye())({
        ttl: 6e4,
        max: 100
      }),
      me = new Set;

    function he() {
      Le.clear();
      for (const ee of me) ee()
    }

    function ue(ee) {
      var Pe, Ne, Me;
      return `${null!==(Pe=ee.playerUrlId)&&void 0!==Pe?Pe:""}|${null!==(Ne=ee.playerLowerCaseName)&&void 0!==Ne?Ne:""}|${null!==(Me=ee.achScope)&&void 0!==Me?Me:""}|${!0===ee.achAll}`
    }
    const He = new Set([420, 435]),
      Xe = new WeakSet;
    const de = 1500;

    function Ve(ee, Pe) {
      const Ne = ue(Pe),
        Me = Le.get(Ne);
      if ((null === Me || void 0 === Me ? void 0 : Me.userContext) === ee) return Me.response;
      const qe = async function(ee, Pe) {
        try {
          return await ee()
        } catch (Me) {
          var Ne;
          if (!(Me instanceof Ye.b) || 429 !== Me.httpCode) throw Me;
          if (await (0, te.E)((0, Qe.k)(Math.max(de, null !== (Ne = Me.retryAfterMs) && void 0 !== Ne ? Ne : 0))), !Pe()) throw Xe.add(Me), Me;
          return ee()
        }
      }((() => se.c.makeSocialApiRequest("/social/get-player-achievements", ee, Pe)), (() => {
        var ee;
        return (null === (ee = Le.get(Ne)) || void 0 === ee ? void 0 : ee.response) === qe
      })).then((ee => function(ee) {
        var Pe, Ne;
        return null === ee.achView ? ee : {
          ...ee,
          achReleasedScopes: null !== (Pe = ee.achReleasedScopes) && void 0 !== Pe ? Pe : [],
          achOwnAll: null !== (Ne = ee.achOwnAll) && void 0 !== Ne ? Ne : null
        }
      }(ee)));
      return Le.set(Ne, {
        userContext: ee,
        response: qe
      }), qe.catch((ee => {
        var Pe;
        ! function(ee) {
          ee instanceof Ye.b && He.has(ee.httpCode) || ee instanceof Error && Xe.has(ee) || (0, le.reportClientError)("uncaught", ee, `achievements_${(0,xe.h)(ee)}`)
        }(ee), (null === (Pe = Le.get(Ne)) || void 0 === Pe ? void 0 : Pe.response) === qe && Le.delete(Ne)
      })), qe
    }

    function Fe(ee) {
      return ee.urlId ? {
        playerUrlId: ee.urlId
      } : {
        playerLowerCaseName: ee.name.toLowerCase()
      }
    }

    function Se(ee) {
      const {
        userContext: Pe,
        isUserContextUpdating: Ne
      } = (0, Re.d)(), qe = null === ee || void 0 === ee ? void 0 : ee.playerUrlId, ye = null === ee || void 0 === ee ? void 0 : ee.playerLowerCaseName, Ye = null === ee || void 0 === ee ? void 0 : ee.achScope, te = null === ee || void 0 === ee ? void 0 : ee.achAll, le = ee && ue(ee), [se, Qe] = (0, Me.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [xe, Le] = (0, Me.useState)(0);
      return (0, Me.useEffect)((() => {
        const ee = () => {
          Le((ee => ee + 1))
        };
        return me.add(ee), () => {
          me.delete(ee)
        }
      }), []), (0, Me.useEffect)((() => {
        if (null === le || Ne) return;
        let ee = !0;
        return Qe((ee => ee.key === le && ee.userContext === Pe && "loaded" === ee.state.status ? ee : {
          key: le,
          userContext: Pe,
          state: {
            status: "loading"
          }
        })), Ve(Pe, {
          playerUrlId: qe,
          playerLowerCaseName: ye,
          achScope: Ye,
          achAll: te
        }).then((Ne => {
          ee && Qe({
            key: le,
            userContext: Pe,
            state: {
              status: "loaded",
              response: Ne
            }
          })
        })).catch((Ne => {
          console.error("Failed to load player achievements", Ne), ee && Qe({
            key: le,
            userContext: Pe,
            state: {
              status: "failed"
            }
          })
        })), () => {
          ee = !1
        }
      }), [le, Ne, Pe, xe]), se.key === le ? se.state : {
        status: "loading"
      }
    }
  },
  42179: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe,
      f: () => Me,
      j: () => te
    });
    const Me = "Plugin|Achievements",
      qe = 8,
      ye = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function Ye(ee) {
      return "object" === typeof ee && null !== ee && !Array.isArray(ee)
    }

    function te(ee) {
      return Ye(ee) && ye.includes(ee.achKind) ? ee : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  44164: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);