export const id = 291;
export const ids = [291];
export const modules = {
  45399: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ye,
      d: () => ne
    });
    var le = je(4058),
      Me = je(1412),
      ae = je(39898),
      Re = je(1515);

    function ne(ee) {
      return `AchievementDifficulty-${ee}`
    }

    function Ye(ee) {
      let {
        difficulty: Qe,
        labelShown: je = !0
      } = ee;
      const {
        t: Ye
      } = (0, Me.F)(), re = le.g.indexOf(Qe) + 1;
      return (0, Re.jsxs)("span", {
        className: `AchievementDifficultyPips ${ne(Qe)}`,
        children: [(0, Re.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: le.g.map(((ee, Qe) => (0, Re.jsx)("span", {
            className: Qe < re ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, ee)))
        }), (0, Re.jsx)("span", {
          className: je ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, ae.m)(Ye, Qe)
        })]
      })
    }
  },
  45424: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ne
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(1412),
      Re = je(1515);

    function ne(ee) {
      let {
        value: Qe,
        target: je,
        compact: le = !1
      } = ee;
      const {
        t: ne,
        selectedLanguage: Ye
      } = (0, ae.F)(), re = ne("achievements:progress", {
        value: Qe.toLocaleString(Ye.code),
        target: je.toLocaleString(Ye.code)
      });
      return (0, Re.jsxs)("div", {
        className: Me()("AchievementProgress", {
          Compact: le
        }),
        children: [(0, Re.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": je,
          "aria-valuenow": Qe,
          "aria-valuetext": re,
          children: (0, Re.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*Qe/je)}%`
            }
          })
        }), (0, Re.jsx)("span", {
          className: "AchievementProgressLabel",
          children: re
        })]
      })
    }
  },
  45431: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => re
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(1412),
      Re = je(1676),
      ne = je(39898),
      Ye = je(1515);

    function re(ee) {
      let {
        rarity: Qe,
        className: je
      } = ee;
      const {
        t: le,
        selectedLanguage: re
      } = (0, ae.F)();
      return (0, Ye.jsxs)("span", {
        className: Me()("AchievementRarityLabel", `AchievementRarity-${Qe.tier}`, je),
        children: [(0, Ye.jsx)(Re.e, {
          name: "gem"
        }), (0, ne.u)(le, re.code, Qe)]
      })
    }
  },
  45383: (ee, Qe, je) => {
    je.d(Qe, {
      A: () => we,
      E: () => oe,
      e: () => Ae,
      h: () => Ke,
      i: () => Ne,
      k: () => ne,
      o: () => ie,
      p: () => Pe,
      s: () => me,
      w: () => fe,
      y: () => re
    });
    var le = je(4058),
      Me = je(45339),
      ae = je(45391);

    function Re(ee) {
      var Qe, je;
      const le = ee.filter((ee => null !== ee.unlockedAt)),
        Me = null !== (Qe = le.at(-1)) && void 0 !== Qe ? Qe : ee[0],
        ae = null !== (je = ee.slice(null === Me.unlockedAt ? 0 : ee.indexOf(Me) + 1).find((ee => null === ee.unlockedAt))) && void 0 !== je ? je : null,
        Re = le.filter((ee => ee.toClaim));
      return {
        key: ee[0].key,
        tiers: ee,
        face: Me,
        next: ae,
        toClaim: Re
      }
    }

    function ne(ee) {
      if (0 === ee.toClaim.length) return null;
      const Qe = ee.toClaim.filter((ee => ee.claimableHere)),
        je = Qe.length > 0 ? Qe : ee.toClaim;
      let le = 0;
      for (const Me of je) le += Me.xp;
      return {
        keys: Qe.map((ee => ee.key)),
        xp: le,
        rewards: (0, Me.i)(je.map((ee => ee.reward))),
        here: Qe.length > 0
      }
    }

    function Ye(ee) {
      let Qe = null;
      for (const je of ee.toClaim) je.claimableHere && (null === Qe || je.unlockedAt > Qe) && (Qe = je.unlockedAt);
      return Qe
    }

    function re(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Ke((0, ae.l)(ee, Qe, je).filter((ee => !(0, le.gb)(ee.definition, je))), (0, le.Z)(Qe))
    }

    function oe(ee, Qe) {
      return (0, le.bb)(ee, Qe).length > 0
    }

    function Ke(ee, Qe) {
      const je = new Map(ee.map((ee => [ee.id, ee]))),
        le = new Map;
      for (const ae of Qe) {
        const ee = ae.ids.flatMap((ee => {
          var Qe;
          return null !== (Qe = je.get(ee)) && void 0 !== Qe ? Qe : []
        }));
        for (const Qe of ae.ids) le.set(Qe, ee)
      }
      const Me = [];
      for (const ae of ee) {
        const ee = le.get(ae.id);
        ee ? ee[0] === ae && Me.push(Re(ee)) : Me.push(Re([ae]))
      }
      return Me
    }

    function ie(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const je = ee.scopes.filter((ee => ee !== le.cb)),
        Me = ee => {
          if (ee.scope === le.cb) return je.length;
          const Qe = je.indexOf(ee.scope);
          return -1 === Qe ? je.length + 1 : Qe
        };
      return ee.shown.sets.filter((ee => oe(ee, Qe))).sort(((ee, Qe) => Me(ee) - Me(Qe)))
    }

    function Ae(ee, Qe) {
      return ee.tiers.some((ee => ee.key === Qe))
    }

    function we(ee, Qe) {
      var je;
      return null !== (je = ee.tiers.find((ee => ee.key === Qe))) && void 0 !== je ? je : ee.face
    }

    function fe(ee, Qe) {
      return ee.tiers.filter((ee => ee !== Qe))
    }

    function Ne(ee, Qe) {
      var je;
      return null !== (je = ee.find((ee => Ae(ee, Qe)))) && void 0 !== je ? je : null
    }

    function Pe(ee) {
      var Qe, je;
      let le = null;
      for (const Re of ee) {
        var Me;
        const {
          next: ee
        } = Re;
        if (!ee || !(0, ae.p)(ee)) continue;
        const Qe = null === (Me = le) || void 0 === Me ? void 0 : Me.next;
        (!Qe || (0, ae.c)(ee, Qe) < 0) && (le = Re)
      }
      return null !== (Qe = null === (je = le) || void 0 === je ? void 0 : je.key) && void 0 !== Qe ? Qe : null
    }

    function me(ee, Qe) {
      var je, le, Me, Re, ne;
      let re = null;
      for (const ae of Qe) {
        const ee = Ye(ae);
        null !== ee && (null === re || ee > re.at) && (re = {
          key: ae.key,
          at: ee
        })
      }
      if (re) return re.key;
      const oe = null === (je = Qe[0]) || void 0 === je ? void 0 : je.face.scope,
        Ke = void 0 !== oe && ee.scopes.includes(oe) ? Pe(Qe) : null;
      if (null !== Ke) return Ke;
      const ie = null !== (le = null !== (Me = null !== (Re = Qe.find((ee => {
        let {
          next: Qe
        } = ee;
        return null !== Qe && (0, ae.p)(Qe)
      }))) && void 0 !== Re ? Re : Qe.find((ee => {
        let {
          next: Qe
        } = ee;
        return null !== Qe && !Qe.hidden
      }))) && void 0 !== Me ? Me : Qe.find((ee => {
        let {
          next: Qe
        } = ee;
        return null !== Qe
      }))) && void 0 !== le ? le : Qe[0];
      return null !== (ne = null === ie || void 0 === ie ? void 0 : ie.key) && void 0 !== ne ? ne : null
    }
  },
  45373: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ke,
      f: () => re,
      j: () => Ae
    });
    var le = je(69),
      Me = je(45334);

    function ae(ee) {
      let {
        achRarities: Qe
      } = ee;
      return new Map(Object.entries(Qe).map((ee => {
        let [Qe, {
          achPercent: je,
          achTier: le
        }] = ee;
        return [Qe, {
          percent: je,
          tier: le
        }]
      })))
    }
    var Re = je(1837),
      ne = je(1336),
      Ye = je(20);

    function re() {
      const [ee, Qe] = (0, le.useState)((() => Me.achievementClientState.getSnapshot()));
      return (0, le.useEffect)((() => (Qe(Me.achievementClientState.getSnapshot()), Me.achievementClientState.subscribe((() => {
        Qe(Me.achievementClientState.getSnapshot())
      })))), []), ee
    }
    const oe = new class {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = ee, this.now = Qe, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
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
          this.mocked || this.set(ae(ee))
        }), (ee => {
          console.error("Failed to load achievement rarities", ee)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(ee) {
        this.mocked = !0, this.set(ae(ee))
      }
      set(ee) {
        this.rarities = ee;
        for (const Qe of this.listeners) Qe()
      }
    }((async () => Re.b.makeSocialApiRequest("/social/get-achievement-rarity", await ne.userContextManager.getCurrentUserContext())));

    function Ke() {
      const [ee, Qe] = (0, le.useState)((() => oe.get()));
      return (0, le.useEffect)((() => (oe.load(), Qe(oe.get()), oe.subscribe((() => {
        Qe(oe.get())
      })))), []), ee
    }
    const ie = (0, le.createContext)(null);

    function Ae() {
      const ee = (0, le.useContext)(ie),
        {
          gameState: Qe
        } = (0, Ye.n)(["gameState"]),
        {
          hasRecord: je
        } = re();
      return null !== ee && void 0 !== ee ? ee : "inGame" === Qe && je
    }
  },
  45411: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ke,
      c: () => fe,
      e: () => ce,
      f: () => me,
      i: () => Pe,
      k: () => Ne,
      n: () => ve
    });
    var le = je(69),
      Me = je(4058),
      ae = je(45383),
      Re = je(39898),
      ne = je(45391);
    const Ye = 6e4,
      re = 60 * Ye,
      oe = 24 * re;

    function Ke(ee, Qe) {
      const je = ee - Qe;
      return je <= 0 ? null : je >= oe ? {
        unit: "days",
        count: Math.floor(je / oe)
      } : je >= re ? {
        unit: "hours",
        count: Math.floor(je / re)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(je / Ye))
      }
    }

    function ie(ee) {
      let {
        retiresAt: Qe
      } = ee;
      return void 0 === Qe ? null : Date.parse(Qe)
    }

    function Ae(ee) {
      return ee.hidesCountdown ? null : ie(ee)
    }

    function we(ee, Qe) {
      return (0, Me.gb)(ee, Qe) ? null : Ae(ee)
    }

    function fe(ee, Qe) {
      let je = null;
      for (const le of ee.tiers) {
        const ee = null === le.unlockedAt ? we(le.definition, Qe) : null;
        null !== ee && (null === je || ee < je) && (je = ee)
      }
      return je
    }

    function Ne(ee) {
      const Qe = Object.values(ee.achievements).map((ee => {
        var Qe;
        return null !== (Qe = Ae(ee)) && void 0 !== Qe ? Qe : Number.NaN
      }));
      return Qe.length > 0 && !Number.isNaN(Qe[0]) && Qe.every((ee => ee === Qe[0])) ? Qe[0] : null
    }

    function Pe(ee) {
      if (void 0 === ee.retiresAt) return null;
      const Qe = void 0 === ee.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(ee.addedAt);
      return Math.max(Qe, Date.parse(ee.retiresAt) - oe)
    }

    function me(ee, Qe, je, le) {
      let {
        definition: ae,
        unlockedAt: ne
      } = je;
      const Ye = null === ne ? we(ae, le) : null,
        re = null === Ye ? null : Ke(Ye, le);
      if (null !== re) return (0, Re.n)(ee, Qe, re);
      if (!(0, Me.gb)(ae, le)) return null;
      const oe = Pe(ae);
      return null === oe ? ee("achievements:limitedTime") : ee("achievements:limitedTimeOn", {
        date: (0, Re.g)(Qe, oe)
      })
    }

    function pe(ee, Qe, je) {
      const le = Object.keys(Qe.achievements).filter((ee => (0, Me.gb)(Qe.achievements[ee], je))).map((je => (0, ne.g)(ee, Qe, je))).filter((ee => null !== ee.unlockedAt)),
        Re = Object.keys(Qe.counters).map((ee => ({
          counter: ee,
          ids: (0, Me.N)(Qe, ee)
        })));
      return (0, ae.h)(le, Re)
    }

    function ce(ee, Qe) {
      const je = [],
        le = [];
      for (const Me of ee.shown.sets) {
        const Re = pe(ee, Me, Qe);
        0 !== Re.length && ((0, ae.E)(Me, Qe) ? je.push(...Re) : le.push({
          set: Me,
          badges: Re
        }))
      }
      return je.length > 0 ? [{
        set: null,
        badges: je
      }, ...le] : le
    }

    function ve(ee) {
      const [Qe, je] = (0, le.useState)(Date.now);
      let ae = Number.POSITIVE_INFINITY;
      for (const le of ee)
        for (const ee of Object.values(le.achievements)) {
          const je = (0, Me.gb)(ee, Qe) ? null : ie(ee);
          ae = Math.min(ae, null !== je && void 0 !== je ? je : Number.POSITIVE_INFINITY)
        }
      return (0, le.useEffect)((() => {
        if (ae === Number.POSITIVE_INFINITY) return;
        const ee = setTimeout((() => {
          je(Date.now())
        }), Math.min(Ye, ae - Qe));
        return () => {
          clearTimeout(ee)
        }
      }), [Qe, ae]), Qe
    }
  },
  45391: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => we,
      c: () => he,
      f: () => Pe,
      g: () => Ae,
      k: () => Ne,
      l: () => pe,
      n: () => fe,
      p: () => Se,
      q: () => ce,
      t: () => Fe
    });
    var le = je(151),
      Me = je(4058),
      ae = je(4056),
      Re = je(39888),
      ne = je(45350),
      Ye = je(39922),
      re = je(4046);
    const oe = new Map;

    function Ke(ee) {
      let Qe = oe.get(ee);
      if (!Qe) {
        Qe = new Map;
        for (const je of (0, Me.Z)(ee)) je.ids.forEach(((ee, le) => {
          Qe.set(ee, {
            index: le + 1,
            count: je.ids.length
          })
        }));
        oe.set(ee, Qe)
      }
      return Qe
    }

    function ie(ee, Qe) {
      var je;
      const le = null === (je = Qe.progress) || void 0 === je ? void 0 : je.counter;
      return ee.scope === Me.cb && void 0 !== le && Me.E.includes(le)
    }

    function Ae(ee, Qe, je) {
      var ne, Ye, re, oe;
      const Ae = Qe.achievements[je],
        we = (0, ae.g)(Qe.scope, je),
        fe = Object.hasOwn(ee.unlocks, we) ? ee.unlocks[we] : null,
        Ne = null !== fe && !Object.hasOwn(ee.claims, we),
        Pe = null !== (ne = null === (Ye = Ae.progress) || void 0 === Ye ? void 0 : Ye.target) && void 0 !== ne ? ne : 0,
        me = Ae.progress && (0, ae.g)(Qe.scope, Ae.progress.counter),
        pe = me && Object.hasOwn(ee.counters, me) ? ee.counters[me] : 0,
        ce = void 0 !== ee.otherPlayer,
        ve = !ce && null === fe && void 0 !== Ae.progress && Pe > 1;
      return {
        key: we,
        scope: Qe.scope,
        id: je,
        definition: Ae,
        difficulty: (0, Me.L)(Ae),
        xp: (0, Me._)(Ae),
        unlockedAt: fe,
        undated: ce && null !== fe,
        toClaim: Ne,
        claimableHere: Ne && Re.d.isClaimableIn(we, ee.rewardScopes),
        reward: Re.d.getReward(we),
        progress: ve ? {
          value: Math.min(pe, Pe),
          target: Pe
        } : null,
        tier: null !== (re = Ke(Qe).get(je)) && void 0 !== re ? re : null,
        hidden: null === fe && !0 === Ae.secret,
        meta: ie(Qe, Ae),
        progressLimit: (0, Me.O)(Qe, Ae),
        companion: null === fe ? null : null !== (oe = (0, le.c)(ee.companions, we)) && void 0 !== oe ? oe : null,
        countsIn: (0, Me.K)(Qe, je),
        countsInMaxPerMinute: (0, Me.S)(Qe, Ae)
      }
    }

    function we(ee, Qe, je) {
      var Me, ae;
      const re = (0, le.h)();
      for (const le of Qe.achUnlocked) re[le] = 0;
      return {
        hasRecord: !0,
        releasedScopes: je,
        shown: (0, ne.e)(Re.d, je).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: re,
        claims: re,
        counters: (0, le.h)(),
        xp: null !== (Me = ee.achXp) && void 0 !== Me ? Me : 0,
        level: (0, Ye.h)(null !== (ae = ee.achXp) && void 0 !== ae ? ae : 0),
        unclaimed: [],
        claimable: [],
        showcase: ee.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, le.h)(),
        otherPlayer: {
          secrets: Qe.achSecrets
        }
      }
    }

    function fe(ee, Qe) {
      var je, Me, ae;
      return null !== (je = (0, le.c)(null !== (Me = null === (ae = ee.otherPlayer) || void 0 === ae ? void 0 : ae.secrets) && void 0 !== Me ? Me : {}, Qe)) && void 0 !== je ? je : 0
    }

    function Ne(ee) {
      const Qe = new Map;
      for (const {
          definition: le
        }
        of ee) {
        var je;
        if (le.hint) Qe.set(le.hint, (null !== (je = Qe.get(le.hint)) && void 0 !== je ? je : 0) + 1)
      }
      return [...Qe]
    }

    function Pe(ee, Qe) {
      const je = (0, ae.j)(Qe),
        le = je && ee.shown.getAchievementSet(je.scope);
      return le && Object.hasOwn(le.achievements, je.name) ? Ae(ee, le, je.name) : null
    }

    function me(ee, Qe) {
      return (0, re.d)(Qe) || Object.hasOwn(ee.unlocks, Qe)
    }

    function pe(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(Qe.achievements).map((je => Ae(ee, Qe, je))).filter((Qe => me(ee, Qe.key) && (!(0, Me.gb)(Qe.definition, je) || null !== Qe.unlockedAt)))
    }

    function ce(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        le = 0,
        Re = 0,
        ne = 0;
      const Ye = [];
      for (const re of (0, Me.bb)(Qe, je)) {
        const je = (0, ae.g)(Qe.scope, re);
        if (!me(ee, je)) continue;
        Ye.push(re);
        const oe = (0, Me._)(Qe.achievements[re]);
        ne += oe, Object.hasOwn(ee.unlocks, je) && (le++, Re += Object.hasOwn(ee.claims, je) ? oe : 0)
      }
      return le = Math.min(Ye.length, le + fe(ee, Qe.scope)), {
        scope: Qe.scope,
        unlocked: le,
        total: Ye.length,
        toClaim: ee.unclaimed.filter((ee => {
          const je = (0, ae.j)(ee);
          return (null === je || void 0 === je ? void 0 : je.scope) === Qe.scope && Ye.includes(je.name)
        })).length,
        earnedXp: Re,
        totalXp: ne,
        fraction: 0 === Ye.length ? 0 : le / Ye.length,
        mastered: Ye.length > 0 && le === Ye.length
      }
    }

    function ve(ee) {
      return null === ee.progress ? 0 : ee.progress.value / ee.progress.target
    }

    function Se(ee) {
      return null === ee.unlockedAt && !ee.hidden && !(0, Me.gb)(ee.definition) && null !== ee.progress && ee.progress.value > 0
    }

    function he(ee, Qe) {
      return ve(Qe) - ve(ee) || ee.xp - Qe.xp
    }
    const Ge = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function Fe(ee) {
      let Qe = ee,
        je = "";
      for (const [le, Me] of Ge)
        for (; Qe >= le;) je += Me, Qe -= le;
      return je
    }
  },
  40621: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me,
      h: () => le,
      k: () => ne
    });
    const le = "Plugin|Achievements",
      Me = 8,
      ae = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function Re(ee) {
      return "object" === typeof ee && null !== ee && !Array.isArray(ee)
    }

    function ne(ee) {
      return Re(ee) && ae.includes(ee.achKind) ? ee : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  45444: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);