export const id = 290;
export const ids = [290];
export const modules = {
  45091: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => fb,
      h: () => rb
    });
    var Yb = Qb(39650),
      Vb = Qb(1477),
      Hb = Qb(39669),
      Sb = Qb(1569);

    function rb(bb) {
      return `AchievementDifficulty-${bb}`
    }

    function fb(bb) {
      let {
        difficulty: Lb,
        labelShown: Qb = !0
      } = bb;
      const {
        t: fb
      } = (0, Vb.F)(), mb = Yb.e.indexOf(Lb) + 1;
      return (0, Sb.jsxs)("span", {
        className: `AchievementDifficultyPips ${rb(Lb)}`,
        children: [(0, Sb.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: Yb.e.map(((bb, Lb) => (0, Sb.jsx)("span", {
            className: Lb < mb ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, bb)))
        }), (0, Sb.jsx)("span", {
          className: Qb ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, Hb.n)(fb, Lb)
        })]
      })
    }
  },
  45109: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => rb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1477),
      Sb = Qb(1569);

    function rb(bb) {
      let {
        value: Lb,
        target: Qb,
        compact: Yb = !1
      } = bb;
      const {
        t: rb,
        selectedLanguage: fb
      } = (0, Hb.F)(), mb = rb("achievements:progress", {
        value: Lb.toLocaleString(fb.code),
        target: Qb.toLocaleString(fb.code)
      });
      return (0, Sb.jsxs)("div", {
        className: Vb()("AchievementProgress", {
          Compact: Yb
        }),
        children: [(0, Sb.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Qb,
          "aria-valuenow": Lb,
          "aria-valuetext": mb,
          children: (0, Sb.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*Lb/Qb)}%`
            }
          })
        }), (0, Sb.jsx)("span", {
          className: "AchievementProgressLabel",
          children: mb
        })]
      })
    }
  },
  45114: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => mb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1477),
      Sb = Qb(1729),
      rb = Qb(39669),
      fb = Qb(1569);

    function mb(bb) {
      let {
        rarity: Lb,
        className: Qb
      } = bb;
      const {
        t: Yb,
        selectedLanguage: mb
      } = (0, Hb.F)();
      return (0, fb.jsxs)("span", {
        className: Vb()("AchievementRarityLabel", `AchievementRarity-${Lb.tier}`, Qb),
        children: [(0, fb.jsx)(Sb.b, {
          name: "gem"
        }), (0, rb.s)(Yb, mb.code, Lb)]
      })
    }
  },
  45074: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Xb,
      e: () => Fb,
      f: () => kb,
      g: () => rb,
      h: () => wb,
      k: () => ib,
      m: () => ab,
      n: () => Tb,
      r: () => mb,
      s: () => Gb,
      t: () => Ab
    });
    var Yb = Qb(39650),
      Vb = Qb(45034),
      Hb = Qb(45078);

    function Sb(bb) {
      var Lb, Qb;
      const Yb = bb.filter((bb => null !== bb.unlockedAt)),
        Vb = null !== (Lb = Yb.at(-1)) && void 0 !== Lb ? Lb : bb[0],
        Hb = null !== (Qb = bb.slice(null === Vb.unlockedAt ? 0 : bb.indexOf(Vb) + 1).find((bb => null === bb.unlockedAt))) && void 0 !== Qb ? Qb : null,
        Sb = Yb.filter((bb => bb.toClaim));
      return {
        key: bb[0].key,
        tiers: bb,
        face: Vb,
        next: Hb,
        toClaim: Sb
      }
    }

    function rb(bb) {
      if (0 === bb.toClaim.length) return null;
      const Lb = bb.toClaim.filter((bb => bb.claimableHere)),
        Qb = Lb.length > 0 ? Lb : bb.toClaim;
      let Yb = 0;
      for (const Vb of Qb) Yb += Vb.xp;
      return {
        keys: Lb.map((bb => bb.key)),
        xp: Yb,
        rewards: (0, Vb.g)(Qb.map((bb => bb.reward))),
        here: Lb.length > 0
      }
    }

    function fb(bb) {
      let Lb = null;
      for (const Qb of bb.toClaim) Qb.claimableHere && (null === Lb || Qb.unlockedAt > Lb) && (Lb = Qb.unlockedAt);
      return Lb
    }

    function mb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Fb((0, Hb.m)(bb, Lb, Qb).filter((bb => !(0, Yb.hb)(bb.definition, Qb) || (0, Hb.o)(bb.definition, Lb, Qb))), (0, Yb.W)(Lb))
    }

    function Ab(bb, Lb) {
      return (0, Yb.ab)(bb, Lb).length > 0
    }

    function Fb(bb, Lb) {
      const Qb = new Map(bb.map((bb => [bb.id, bb]))),
        Yb = new Map;
      for (const Hb of Lb) {
        const bb = Hb.ids.flatMap((bb => {
          var Lb;
          return null !== (Lb = Qb.get(bb)) && void 0 !== Lb ? Lb : []
        }));
        for (const Lb of Hb.ids) Yb.set(Lb, bb)
      }
      const Vb = [];
      for (const Hb of bb) {
        const bb = Yb.get(Hb.id);
        bb ? bb[0] === Hb && Vb.push(Sb(bb)) : Vb.push(Sb([Hb]))
      }
      return Vb
    }

    function wb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const Qb = bb.scopes.filter((bb => bb !== Yb.db)),
        Vb = bb => {
          if (bb.scope === Yb.db) return Qb.length;
          const Lb = Qb.indexOf(bb.scope);
          return -1 === Lb ? Qb.length + 1 : Lb
        };
      return bb.shown.sets.filter((bb => Ab(bb, Lb))).sort(((bb, Lb) => Vb(bb) - Vb(Lb)))
    }

    function Xb(bb, Lb) {
      return bb.tiers.some((bb => bb.key === Lb))
    }

    function Gb(bb, Lb) {
      var Qb;
      return null !== (Qb = bb.tiers.find((bb => bb.key === Lb))) && void 0 !== Qb ? Qb : bb.face
    }

    function Tb(bb, Lb) {
      return bb.tiers.filter((bb => bb !== Lb))
    }

    function kb(bb, Lb) {
      var Qb;
      return null !== (Qb = bb.find((bb => Xb(bb, Lb)))) && void 0 !== Qb ? Qb : null
    }

    function ib(bb) {
      var Lb, Qb;
      let Yb = null;
      for (const Sb of bb) {
        var Vb;
        const {
          next: bb
        } = Sb;
        if (!bb || !(0, Hb.q)(bb)) continue;
        const Lb = null === (Vb = Yb) || void 0 === Vb ? void 0 : Vb.next;
        (!Lb || (0, Hb.f)(bb, Lb) < 0) && (Yb = Sb)
      }
      return null !== (Lb = null === (Qb = Yb) || void 0 === Qb ? void 0 : Qb.key) && void 0 !== Lb ? Lb : null
    }

    function ab(bb, Lb) {
      var Qb, Yb, Vb, Sb, rb;
      let mb = null;
      for (const Hb of Lb) {
        const bb = fb(Hb);
        null !== bb && (null === mb || bb > mb.at) && (mb = {
          key: Hb.key,
          at: bb
        })
      }
      if (mb) return mb.key;
      const Ab = null === (Qb = Lb[0]) || void 0 === Qb ? void 0 : Qb.face.scope,
        Fb = void 0 !== Ab && bb.scopes.includes(Ab) ? ib(Lb) : null;
      if (null !== Fb) return Fb;
      const wb = null !== (Yb = null !== (Vb = null !== (Sb = Lb.find((bb => {
        let {
          next: Lb
        } = bb;
        return null !== Lb && (0, Hb.q)(Lb)
      }))) && void 0 !== Sb ? Sb : Lb.find((bb => {
        let {
          next: Lb
        } = bb;
        return null !== Lb && !Lb.hidden
      }))) && void 0 !== Vb ? Vb : Lb.find((bb => {
        let {
          next: Lb
        } = bb;
        return null !== Lb
      }))) && void 0 !== Yb ? Yb : Lb[0];
      return null !== (rb = null === wb || void 0 === wb ? void 0 : wb.key) && void 0 !== rb ? rb : null
    }
  },
  45064: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Fb,
      d: () => mb,
      e: () => Xb
    });
    var Yb = Qb(73),
      Vb = Qb(45032);

    function Hb(bb) {
      let {
        achRarities: Lb
      } = bb;
      return new Map(Object.entries(Lb).map((bb => {
        let [Lb, {
          achPercent: Qb,
          achTier: Yb
        }] = bb;
        return [Lb, {
          percent: Qb,
          tier: Yb
        }]
      })))
    }
    var Sb = Qb(1868),
      rb = Qb(1403),
      fb = Qb(23);

    function mb() {
      const [bb, Lb] = (0, Yb.useState)((() => Vb.achievementClientState.getSnapshot()));
      return (0, Yb.useEffect)((() => (Lb(Vb.achievementClientState.getSnapshot()), Vb.achievementClientState.subscribe((() => {
        Lb(Vb.achievementClientState.getSnapshot())
      })))), []), bb
    }
    const Ab = new class {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = bb, this.now = Lb, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
      load() {
        const bb = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && bb - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = bb, this.fetchRarities().then((bb => {
          this.mocked || this.set(Hb(bb))
        }), (bb => {
          console.error("Failed to load achievement rarities", bb)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(bb) {
        this.mocked = !0, this.set(Hb(bb))
      }
      set(bb) {
        this.rarities = bb;
        for (const Lb of this.listeners) Lb()
      }
    }((async () => Sb.c.makeSocialApiRequest("/social/get-achievement-rarity", await rb.userContextManager.getCurrentUserContext())));

    function Fb() {
      const [bb, Lb] = (0, Yb.useState)((() => Ab.get()));
      return (0, Yb.useEffect)((() => (Ab.load(), Lb(Ab.get()), Ab.subscribe((() => {
        Lb(Ab.get())
      })))), []), bb
    }
    const wb = (0, Yb.createContext)(null);

    function Xb() {
      const bb = (0, Yb.useContext)(wb),
        {
          gameState: Lb
        } = (0, fb.m)(["gameState"]),
        {
          hasRecord: Qb
        } = mb();
      return null !== bb && void 0 !== bb ? bb : "inGame" === Lb && Qb
    }
  },
  45099: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Fb,
      h: () => Tb,
      i: () => Nb,
      j: () => ab,
      m: () => ib,
      o: () => kb,
      p: () => sb
    });
    var Yb = Qb(73),
      Vb = Qb(39650),
      Hb = Qb(45074),
      Sb = Qb(39669),
      rb = Qb(45078);
    const fb = 6e4,
      mb = 60 * fb,
      Ab = 24 * mb;

    function Fb(bb, Lb) {
      const Qb = bb - Lb;
      return Qb <= 0 ? null : Qb >= Ab ? {
        unit: "days",
        count: Math.floor(Qb / Ab)
      } : Qb >= mb ? {
        unit: "hours",
        count: Math.floor(Qb / mb)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(Qb / fb))
      }
    }

    function wb(bb) {
      let {
        retiresAt: Lb
      } = bb;
      return void 0 === Lb ? null : Date.parse(Lb)
    }

    function Xb(bb) {
      return bb.retiresUnannounced ? null : wb(bb)
    }

    function Gb(bb, Lb) {
      return (0, Vb.hb)(bb, Lb) ? null : Xb(bb)
    }

    function Tb(bb, Lb) {
      let Qb = null;
      for (const Yb of bb.tiers) {
        const bb = null === Yb.unlockedAt ? Gb(Yb.definition, Lb) : null;
        null !== bb && (null === Qb || bb < Qb) && (Qb = bb)
      }
      return Qb
    }

    function kb(bb) {
      const Lb = Object.values(bb.achievements).map((bb => {
        var Lb;
        return null !== (Lb = Xb(bb)) && void 0 !== Lb ? Lb : Number.NaN
      }));
      return Lb.length > 0 && !Number.isNaN(Lb[0]) && Lb.every((bb => bb === Lb[0])) ? Lb[0] : null
    }

    function ib(bb) {
      if (void 0 === bb.retiresAt || bb.retiresUnannounced) return null;
      const Lb = void 0 === bb.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(bb.addedAt);
      return Math.max(Lb, Date.parse(bb.retiresAt) - Ab)
    }

    function ab(bb, Lb, Qb, Yb) {
      let {
        definition: Hb,
        unlockedAt: rb
      } = Qb;
      const fb = null === rb ? Gb(Hb, Yb) : null,
        mb = null === fb ? null : Fb(fb, Yb);
      if (null !== mb) return (0, Sb.p)(bb, Lb, mb);
      if (Hb.retiresUnannounced || !(0, Vb.hb)(Hb, Yb)) return null;
      const Ab = ib(Hb);
      return null === Ab ? bb("achievements:limitedTime") : bb("achievements:limitedTimeOn", {
        date: (0, Sb.f)(Lb, Ab)
      })
    }

    function lb(bb, Lb, Qb) {
      const Yb = Object.keys(Lb.achievements).filter((bb => {
          const Yb = Lb.achievements[bb];
          return (0, Vb.hb)(Yb, Qb) && !(0, rb.o)(Yb, Lb, Qb)
        })).map((Qb => (0, rb.i)(bb, Lb, Qb))).filter((bb => null !== bb.unlockedAt)),
        Sb = Object.keys(Lb.counters).map((bb => ({
          counter: bb,
          ids: (0, Vb.N)(Lb, bb)
        })));
      return (0, Hb.e)(Yb, Sb)
    }

    function Nb(bb, Lb) {
      const Qb = [],
        Yb = [];
      for (const Vb of bb.shown.sets) {
        const Sb = lb(bb, Vb, Lb);
        0 !== Sb.length && ((0, Hb.t)(Vb, Lb) ? Qb.push(...Sb) : Yb.push({
          set: Vb,
          badges: Sb
        }))
      }
      return Qb.length > 0 ? [{
        set: null,
        badges: Qb
      }, ...Yb] : Yb
    }

    function sb(bb) {
      const [Lb, Qb] = (0, Yb.useState)(Date.now);
      let Hb = Number.POSITIVE_INFINITY;
      for (const Yb of bb)
        for (const bb of Object.values(Yb.achievements)) {
          const Qb = (0, Vb.hb)(bb, Lb) ? null : wb(bb);
          Hb = Math.min(Hb, null !== Qb && void 0 !== Qb ? Qb : Number.POSITIVE_INFINITY)
        }
      return (0, Yb.useEffect)((() => {
        if (Hb === Number.POSITIVE_INFINITY) return;
        const bb = setTimeout((() => {
          Qb(Date.now())
        }), Math.min(fb, Hb - Lb));
        return () => {
          clearTimeout(bb)
        }
      }), [Lb, Hb]), Lb
    }
  },
  45078: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Xb,
      f: () => xb,
      g: () => kb,
      i: () => wb,
      l: () => Tb,
      m: () => ab,
      n: () => Gb,
      o: () => ib,
      q: () => sb,
      r: () => lb,
      t: () => Pb
    });
    var Yb = Qb(134),
      Vb = Qb(39650),
      Hb = Qb(39660),
      Sb = Qb(39652),
      rb = Qb(45049),
      fb = Qb(39705);
    const mb = new Map;

    function Ab(bb) {
      let Lb = mb.get(bb);
      if (!Lb) {
        Lb = new Map;
        for (const Qb of (0, Vb.W)(bb)) Qb.ids.forEach(((bb, Yb) => {
          Lb.set(bb, {
            index: Yb + 1,
            count: Qb.ids.length
          })
        }));
        mb.set(bb, Lb)
      }
      return Lb
    }

    function Fb(bb, Lb) {
      var Qb;
      const Yb = null === (Qb = Lb.progress) || void 0 === Qb ? void 0 : Qb.counter;
      return bb.scope === Vb.db && void 0 !== Yb && Vb.C.includes(Yb)
    }

    function wb(bb, Lb, Qb) {
      var rb, fb, mb, wb;
      const Xb = Lb.achievements[Qb],
        Gb = (0, Hb.g)(Lb.scope, Qb),
        Tb = Object.hasOwn(bb.unlocks, Gb) ? bb.unlocks[Gb] : null,
        kb = null !== Tb && !Object.hasOwn(bb.claims, Gb),
        ib = null !== (rb = null === (fb = Xb.progress) || void 0 === fb ? void 0 : fb.target) && void 0 !== rb ? rb : 0,
        ab = Xb.progress && (0, Hb.g)(Lb.scope, Xb.progress.counter),
        lb = ab && Object.hasOwn(bb.counters, ab) ? bb.counters[ab] : 0,
        Nb = void 0 !== bb.otherPlayer,
        sb = !Nb && null === Tb && void 0 !== Xb.progress && ib > 1;
      return {
        key: Gb,
        scope: Lb.scope,
        id: Qb,
        definition: Xb,
        difficulty: (0, Vb.K)(Xb),
        xp: (0, Vb._)(Xb),
        unlockedAt: Tb,
        undated: Nb && null !== Tb,
        toClaim: kb,
        claimableHere: kb && Sb.e.isClaimableIn(Gb, bb.rewardScopes),
        reward: Sb.e.getReward(Gb),
        progress: sb ? {
          value: Math.min(lb, ib),
          target: ib
        } : null,
        tier: null !== (mb = Ab(Lb).get(Qb)) && void 0 !== mb ? mb : null,
        hidden: null === Tb && !0 === Xb.secret,
        meta: Fb(Lb, Xb),
        progressLimit: (0, Vb.P)(Lb, Xb),
        companion: null === Tb ? null : null !== (wb = (0, Yb.b)(bb.companions, Gb)) && void 0 !== wb ? wb : null,
        countsIn: (0, Vb.J)(Lb, Qb),
        countsInMaxPerMinute: (0, Vb.R)(Lb, Xb)
      }
    }

    function Xb(bb, Lb, Qb) {
      var Vb, Hb;
      const mb = (0, Yb.j)();
      for (const Yb of Lb.achUnlocked) mb[Yb] = 0;
      return {
        hasRecord: !0,
        releasedScopes: Qb,
        shown: (0, rb.d)(Sb.e, Qb).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: mb,
        claims: mb,
        counters: (0, Yb.j)(),
        xp: null !== (Vb = bb.achXp) && void 0 !== Vb ? Vb : 0,
        level: (0, fb.g)(null !== (Hb = bb.achXp) && void 0 !== Hb ? Hb : 0),
        unclaimed: [],
        claimable: [],
        showcase: bb.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, Yb.j)(),
        otherPlayer: {
          secrets: Lb.achSecrets
        }
      }
    }

    function Gb(bb, Lb) {
      var Qb, Vb, Hb;
      return null !== (Qb = (0, Yb.b)(null !== (Vb = null === (Hb = bb.otherPlayer) || void 0 === Hb ? void 0 : Hb.secrets) && void 0 !== Vb ? Vb : {}, Lb)) && void 0 !== Qb ? Qb : 0
    }

    function Tb(bb) {
      const Lb = new Map;
      for (const {
          definition: Yb
        }
        of bb) {
        var Qb;
        if (Yb.hint) Lb.set(Yb.hint, (null !== (Qb = Lb.get(Yb.hint)) && void 0 !== Qb ? Qb : 0) + 1)
      }
      return [...Lb]
    }

    function kb(bb, Lb) {
      const Qb = (0, Hb.n)(Lb),
        Yb = Qb && bb.shown.getAchievementSet(Qb.scope);
      return Yb && Object.hasOwn(Yb.achievements, Qb.name) ? wb(bb, Yb, Qb.name) : null
    }

    function ib(bb, Lb, Qb) {
      return !0 === bb.retiresUnannounced && (0, Vb.ab)(Lb, Qb).length > 0
    }

    function ab(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(Lb.achievements).map((Qb => wb(bb, Lb, Qb))).filter((bb => !(0, Vb.hb)(bb.definition, Qb) || null !== bb.unlockedAt))
    }

    function lb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        Sb = 0,
        rb = 0,
        fb = 0;
      const mb = (0, Vb.ab)(Lb, Qb);
      for (const Yb of mb) {
        const Qb = (0, Vb._)(Lb.achievements[Yb]);
        fb += Qb;
        const mb = (0, Hb.g)(Lb.scope, Yb);
        Object.hasOwn(bb.unlocks, mb) && (Sb++, rb += Object.hasOwn(bb.claims, mb) ? Qb : 0)
      }
      return Sb = Math.min(mb.length, Sb + Gb(bb, Lb.scope)), {
        scope: Lb.scope,
        unlocked: Sb,
        total: mb.length,
        toClaim: bb.unclaimed.filter((bb => {
          const Vb = (0, Hb.n)(bb);
          if ((null === Vb || void 0 === Vb ? void 0 : Vb.scope) !== Lb.scope) return !1;
          const Sb = (0, Yb.b)(Lb.achievements, Vb.name);
          return mb.includes(Vb.name) || void 0 !== Sb && ib(Sb, Lb, Qb)
        })).length,
        earnedXp: rb,
        totalXp: fb,
        fraction: 0 === mb.length ? 0 : Sb / mb.length,
        mastered: mb.length > 0 && Sb === mb.length
      }
    }

    function Nb(bb) {
      return null === bb.progress ? 0 : bb.progress.value / bb.progress.target
    }

    function sb(bb) {
      return null === bb.unlockedAt && !bb.hidden && !(0, Vb.hb)(bb.definition) && null !== bb.progress && bb.progress.value > 0
    }

    function xb(bb, Lb) {
      return Nb(Lb) - Nb(bb) || bb.xp - Lb.xp
    }
    const zb = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function Pb(bb) {
      let Lb = bb,
        Qb = "";
      for (const [Yb, Vb] of zb)
        for (; Lb >= Yb;) Qb += Vb, Lb -= Yb;
      return Qb
    }
  },
  40351: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      h: () => Yb,
      l: () => rb
    });
    const Yb = "Plugin|Achievements",
      Vb = 8,
      Hb = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function Sb(bb) {
      return "object" === typeof bb && null !== bb && !Array.isArray(bb)
    }

    function rb(bb) {
      return Sb(bb) && Hb.includes(bb.achKind) ? bb : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  45118: () => {}
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);