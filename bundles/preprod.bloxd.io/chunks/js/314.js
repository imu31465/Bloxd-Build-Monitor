export const id = 314;
export const ids = [314];
export const modules = {
  43356: (pp, op, gp) => {
    gp.d(op, {
      e: () => ap,
      h: () => Dp
    });
    var Zp = gp(4406),
      Tp = gp(1521),
      zp = gp(41077),
      Op = gp(1620);

    function Dp(pp) {
      return `AchievementDifficulty-${pp}`
    }

    function ap(pp) {
      let {
        difficulty: op,
        labelShown: gp = !0
      } = pp;
      const {
        t: ap
      } = (0, Tp.D)(), Bp = Zp.c.indexOf(op) + 1;
      return (0, Op.jsxs)("span", {
        className: `AchievementDifficultyPips ${Dp(op)}`,
        children: [(0, Op.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: Zp.c.map(((pp, op) => (0, Op.jsx)("span", {
            className: op < Bp ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, pp)))
        }), (0, Op.jsx)("span", {
          className: gp ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, zp.o)(ap, op)
        })]
      })
    }
  },
  43388: (pp, op, gp) => {
    gp.d(op, {
      c: () => Dp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(1521),
      Op = gp(1620);

    function Dp(pp) {
      let {
        value: op,
        target: gp,
        compact: Zp = !1
      } = pp;
      const {
        t: Dp,
        selectedLanguage: ap
      } = (0, zp.D)(), Bp = Dp("achievements:progress", {
        value: op.toLocaleString(ap.code),
        target: gp.toLocaleString(ap.code)
      });
      return (0, Op.jsxs)("div", {
        className: Tp()("AchievementProgress", {
          Compact: Zp
        }),
        children: [(0, Op.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": gp,
          "aria-valuenow": op,
          "aria-valuetext": Bp,
          children: (0, Op.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*op/gp)}%`
            }
          })
        }), (0, Op.jsx)("span", {
          className: "AchievementProgressLabel",
          children: Bp
        })]
      })
    }
  },
  43396: (pp, op, gp) => {
    gp.d(op, {
      c: () => Bp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(1521),
      Op = gp(1875),
      Dp = gp(41077),
      ap = gp(1620);

    function Bp(pp) {
      let {
        rarity: op,
        className: gp
      } = pp;
      const {
        t: Zp,
        selectedLanguage: Bp
      } = (0, zp.D)();
      return (0, ap.jsxs)("span", {
        className: Tp()("AchievementRarityLabel", `AchievementRarity-${op.tier}`, gp),
        children: [(0, ap.jsx)(Op.e, {
          name: "gem"
        }), (0, Dp.t)(Zp, Bp.code, op)]
      })
    }
  },
  43339: (pp, op, gp) => {
    gp.d(op, {
      b: () => jp,
      d: () => lp,
      f: () => ip,
      i: () => Dp,
      k: () => bp,
      l: () => Up,
      o: () => rp,
      r: () => Cp,
      s: () => Bp,
      w: () => qp,
      x: () => Ip
    });
    var Zp = gp(4406),
      Tp = gp(43295),
      zp = gp(43343);

    function Op(pp) {
      var op, gp;
      const Zp = pp.filter((pp => null !== pp.unlockedAt)),
        Tp = null !== (op = Zp.at(-1)) && void 0 !== op ? op : pp[0],
        zp = null !== (gp = pp.slice(null === Tp.unlockedAt ? 0 : pp.indexOf(Tp) + 1).find((pp => null === pp.unlockedAt))) && void 0 !== gp ? gp : null,
        Op = Zp.filter((pp => pp.toClaim));
      return {
        key: pp[0].key,
        tiers: pp,
        face: Tp,
        next: zp,
        toClaim: Op
      }
    }

    function Dp(pp) {
      if (0 === pp.toClaim.length) return null;
      const op = pp.toClaim.filter((pp => pp.claimableHere)),
        gp = op.length > 0 ? op : pp.toClaim;
      let Zp = 0;
      for (const Tp of gp) Zp += Tp.xp;
      return {
        keys: op.map((pp => pp.key)),
        xp: Zp,
        rewards: (0, Tp.f)(gp.map((pp => pp.reward))),
        here: op.length > 0
      }
    }

    function ap(pp) {
      let op = null;
      for (const gp of pp.toClaim) gp.claimableHere && (null === op || gp.unlockedAt > op) && (op = gp.unlockedAt);
      return op
    }

    function Bp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return lp((0, zp.r)(pp, op, gp).filter((pp => !(0, Zp.mb)(pp.definition, gp))), (0, Zp.db)(op))
    }

    function Ip(pp, op) {
      return (0, Zp.ib)(pp, op).length > 0
    }

    function lp(pp, op) {
      const gp = new Map(pp.map((pp => [pp.id, pp]))),
        Zp = new Map;
      for (const zp of op) {
        const pp = zp.ids.flatMap((pp => {
          var op;
          return null !== (op = gp.get(pp)) && void 0 !== op ? op : []
        }));
        for (const op of zp.ids) Zp.set(op, pp)
      }
      const Tp = [];
      for (const zp of pp) {
        const pp = Zp.get(zp.id);
        pp ? pp[0] === zp && Tp.push(Op(pp)) : Tp.push(Op([zp]))
      }
      return Tp
    }

    function bp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const gp = pp.scopes.filter((pp => pp !== Zp.kb)),
        Tp = pp => {
          if (pp.scope === Zp.kb) return gp.length;
          const op = gp.indexOf(pp.scope);
          return -1 === op ? gp.length + 1 : op
        };
      return pp.shown.sets.filter((pp => Ip(pp, op))).sort(((pp, op) => Tp(pp) - Tp(op)))
    }

    function jp(pp, op) {
      return pp.tiers.some((pp => pp.key === op))
    }

    function qp(pp, op) {
      var gp;
      return null !== (gp = pp.tiers.find((pp => pp.key === op))) && void 0 !== gp ? gp : pp.face
    }

    function Cp(pp, op) {
      return pp.tiers.filter((pp => pp !== op))
    }

    function ip(pp, op) {
      var gp;
      return null !== (gp = pp.find((pp => jp(pp, op)))) && void 0 !== gp ? gp : null
    }

    function Up(pp) {
      var op, gp;
      let Zp = null;
      for (const Op of pp) {
        var Tp;
        const {
          next: pp
        } = Op;
        if (!pp || !(0, zp.w)(pp)) continue;
        const op = null === (Tp = Zp) || void 0 === Tp ? void 0 : Tp.next;
        (!op || (0, zp.g)(pp, op) < 0) && (Zp = Op)
      }
      return null !== (op = null === (gp = Zp) || void 0 === gp ? void 0 : gp.key) && void 0 !== op ? op : null
    }

    function rp(pp, op) {
      var gp, Zp, Tp, Op, Dp;
      let Bp = null;
      for (const zp of op) {
        const pp = ap(zp);
        null !== pp && (null === Bp || pp > Bp.at) && (Bp = {
          key: zp.key,
          at: pp
        })
      }
      if (Bp) return Bp.key;
      const Ip = null === (gp = op[0]) || void 0 === gp ? void 0 : gp.face.scope,
        lp = void 0 !== Ip && pp.scopes.includes(Ip) ? Up(op) : null;
      if (null !== lp) return lp;
      const bp = null !== (Zp = null !== (Tp = null !== (Op = op.find((pp => {
        let {
          next: op
        } = pp;
        return null !== op && (0, zp.w)(op)
      }))) && void 0 !== Op ? Op : op.find((pp => {
        let {
          next: op
        } = pp;
        return null !== op && !op.hidden
      }))) && void 0 !== Tp ? Tp : op.find((pp => {
        let {
          next: op
        } = pp;
        return null !== op
      }))) && void 0 !== Zp ? Zp : op[0];
      return null !== (Dp = null === bp || void 0 === bp ? void 0 : bp.key) && void 0 !== Dp ? Dp : null
    }
  },
  43322: (pp, op, gp) => {
    gp.d(op, {
      e: () => lp,
      f: () => Bp,
      j: () => jp
    });
    var Zp = gp(64),
      Tp = gp(43290);

    function zp(pp) {
      let {
        achRarities: op
      } = pp;
      return new Map(Object.entries(op).map((pp => {
        let [op, {
          achPercent: gp,
          achTier: Zp
        }] = pp;
        return [op, {
          percent: gp,
          tier: Zp
        }]
      })))
    }
    var Op = gp(2011),
      Dp = gp(1446),
      ap = gp(18);

    function Bp() {
      const [pp, op] = (0, Zp.useState)((() => Tp.achievementClientState.getSnapshot()));
      return (0, Zp.useEffect)((() => (op(Tp.achievementClientState.getSnapshot()), Tp.achievementClientState.subscribe((() => {
        op(Tp.achievementClientState.getSnapshot())
      })))), []), pp
    }
    const Ip = new class {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = pp, this.now = op, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
      load() {
        const pp = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && pp - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = pp, this.fetchRarities().then((pp => {
          this.mocked || this.set(zp(pp))
        }), (pp => {
          console.error("Failed to load achievement rarities", pp)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(pp) {
        this.mocked = !0, this.set(zp(pp))
      }
      set(pp) {
        this.rarities = pp;
        for (const op of this.listeners) op()
      }
    }((async () => Op.d.makeSocialApiRequest("/social/get-achievement-rarity", await Dp.userContextManager.getCurrentUserContext())));

    function lp() {
      const [pp, op] = (0, Zp.useState)((() => Ip.get()));
      return (0, Zp.useEffect)((() => (Ip.load(), op(Ip.get()), Ip.subscribe((() => {
        op(Ip.get())
      })))), []), pp
    }
    const bp = (0, Zp.createContext)(null);

    function jp() {
      const pp = (0, Zp.useContext)(bp),
        {
          gameState: op
        } = (0, ap.m)(["gameState"]),
        {
          hasRecord: gp
        } = Bp();
      return null !== pp && void 0 !== pp ? pp : "inGame" === op && gp
    }
  },
  43374: (pp, op, gp) => {
    gp.d(op, {
      b: () => lp,
      c: () => Cp,
      g: () => Vp,
      h: () => rp,
      i: () => Up,
      l: () => ip,
      n: () => vp
    });
    var Zp = gp(64),
      Tp = gp(4406),
      zp = gp(43339),
      Op = gp(41077),
      Dp = gp(43343);
    const ap = 6e4,
      Bp = 60 * ap,
      Ip = 24 * Bp;

    function lp(pp, op) {
      const gp = pp - op;
      return gp <= 0 ? null : gp >= Ip ? {
        unit: "days",
        count: Math.floor(gp / Ip)
      } : gp >= Bp ? {
        unit: "hours",
        count: Math.floor(gp / Bp)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(gp / ap))
      }
    }

    function bp(pp) {
      let {
        retiresAt: op
      } = pp;
      return void 0 === op ? null : Date.parse(op)
    }

    function jp(pp) {
      return pp.hidesCountdown ? null : bp(pp)
    }

    function qp(pp, op) {
      return (0, Tp.mb)(pp, op) ? null : jp(pp)
    }

    function Cp(pp, op) {
      let gp = null;
      for (const Zp of pp.tiers) {
        const pp = null === Zp.unlockedAt ? qp(Zp.definition, op) : null;
        null !== pp && (null === gp || pp < gp) && (gp = pp)
      }
      return gp
    }

    function ip(pp) {
      const op = Object.values(pp.achievements).map((pp => {
        var op;
        return null !== (op = jp(pp)) && void 0 !== op ? op : Number.NaN
      }));
      return op.length > 0 && !Number.isNaN(op[0]) && op.every((pp => pp === op[0])) ? op[0] : null
    }

    function Up(pp) {
      if (void 0 === pp.retiresAt) return null;
      const op = void 0 === pp.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(pp.addedAt);
      return Math.max(op, Date.parse(pp.retiresAt) - Ip)
    }

    function rp(pp, op, gp, Zp) {
      let {
        definition: zp,
        unlockedAt: Dp
      } = gp;
      const ap = null === Dp ? qp(zp, Zp) : null,
        Bp = null === ap ? null : lp(ap, Zp);
      if (null !== Bp) return (0, Op.p)(pp, op, Bp);
      if (!(0, Tp.mb)(zp, Zp)) return null;
      const Ip = Up(zp);
      return null === Ip ? pp("achievements:limitedTime") : pp("achievements:limitedTimeOn", {
        date: (0, Op.g)(op, Ip)
      })
    }

    function dp(pp, op, gp) {
      const Zp = Object.keys(op.achievements).filter((pp => (0, Tp.mb)(op.achievements[pp], gp))).map((gp => (0, Dp.n)(pp, op, gp))).filter((pp => null !== pp.unlockedAt)),
        Op = Object.keys(op.counters).map((pp => ({
          counter: pp,
          ids: (0, Tp.P)(op, pp)
        })));
      return (0, zp.d)(Zp, Op)
    }

    function Vp(pp, op) {
      const gp = [],
        Zp = [];
      for (const Tp of pp.shown.sets) {
        const Op = dp(pp, Tp, op);
        0 !== Op.length && ((0, zp.x)(Tp, op) ? gp.push(...Op) : Zp.push({
          set: Tp,
          badges: Op
        }))
      }
      return gp.length > 0 ? [{
        set: null,
        badges: gp
      }, ...Zp] : Zp
    }

    function vp(pp) {
      const [op, gp] = (0, Zp.useState)(Date.now);
      let zp = Number.POSITIVE_INFINITY;
      for (const Zp of pp)
        for (const pp of Object.values(Zp.achievements)) {
          const gp = (0, Tp.mb)(pp, op) ? null : bp(pp);
          zp = Math.min(zp, null !== gp && void 0 !== gp ? gp : Number.POSITIVE_INFINITY)
        }
      return (0, Zp.useEffect)((() => {
        if (zp === Number.POSITIVE_INFINITY) return;
        const pp = setTimeout((() => {
          gp(Date.now())
        }), Math.min(ap, zp - op));
        return () => {
          clearTimeout(pp)
        }
      }), [op, zp]), op
    }
  },
  43343: (pp, op, gp) => {
    gp.d(op, {
      e: () => qp,
      g: () => Rp,
      j: () => Up,
      n: () => jp,
      o: () => ip,
      r: () => dp,
      u: () => Cp,
      w: () => Sp,
      y: () => Vp,
      z: () => Ap
    });
    var Zp = gp(133),
      Tp = gp(4406),
      zp = gp(4400),
      Op = gp(41060),
      Dp = gp(43309),
      ap = gp(41099),
      Bp = gp(4390);
    const Ip = new Map;

    function lp(pp) {
      let op = Ip.get(pp);
      if (!op) {
        op = new Map;
        for (const gp of (0, Tp.db)(pp)) gp.ids.forEach(((pp, Zp) => {
          op.set(pp, {
            index: Zp + 1,
            count: gp.ids.length
          })
        }));
        Ip.set(pp, op)
      }
      return op
    }

    function bp(pp, op) {
      var gp;
      const Zp = null === (gp = op.progress) || void 0 === gp ? void 0 : gp.counter;
      return pp.scope === Tp.kb && void 0 !== Zp && Tp.E.includes(Zp)
    }

    function jp(pp, op, gp) {
      var Dp, ap, Bp, Ip;
      const jp = op.achievements[gp],
        qp = (0, zp.h)(op.scope, gp),
        Cp = Object.hasOwn(pp.unlocks, qp) ? pp.unlocks[qp] : null,
        ip = null !== Cp && !Object.hasOwn(pp.claims, qp),
        Up = null !== (Dp = null === (ap = jp.progress) || void 0 === ap ? void 0 : ap.target) && void 0 !== Dp ? Dp : 0,
        rp = jp.progress && (0, zp.h)(op.scope, jp.progress.counter),
        dp = rp && Object.hasOwn(pp.counters, rp) ? pp.counters[rp] : 0,
        Vp = void 0 !== pp.otherPlayer,
        vp = !Vp && null === Cp && void 0 !== jp.progress && Up > 1;
      return {
        key: qp,
        scope: op.scope,
        id: gp,
        definition: jp,
        difficulty: (0, Tp.M)(jp),
        xp: (0, Tp.fb)(jp),
        unlockedAt: Cp,
        undated: Vp && null !== Cp,
        toClaim: ip,
        claimableHere: ip && Op.f.isClaimableIn(qp, pp.rewardScopes),
        reward: Op.f.getReward(qp),
        progress: vp ? {
          value: Math.min(dp, Up),
          target: Up
        } : null,
        tier: null !== (Bp = lp(op).get(gp)) && void 0 !== Bp ? Bp : null,
        hidden: null === Cp && !0 === jp.secret,
        meta: bp(op, jp),
        progressLimit: (0, Tp.T)(op, jp),
        companion: null === Cp ? null : null !== (Ip = (0, Zp.b)(pp.companions, qp)) && void 0 !== Ip ? Ip : null,
        countsIn: (0, Tp.K)(op, gp),
        countsInMaxPerMinute: (0, Tp.U)(op, jp)
      }
    }

    function qp(pp, op, gp) {
      var Tp, zp;
      const Bp = (0, Zp.i)();
      for (const Zp of op.achUnlocked) Bp[Zp] = 0;
      return {
        hasRecord: !0,
        releasedScopes: gp,
        shown: (0, Dp.c)(Op.f, gp).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: Bp,
        claims: Bp,
        counters: (0, Zp.i)(),
        xp: null !== (Tp = pp.achXp) && void 0 !== Tp ? Tp : 0,
        level: (0, ap.g)(null !== (zp = pp.achXp) && void 0 !== zp ? zp : 0),
        unclaimed: [],
        claimable: [],
        showcase: pp.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, Zp.i)(),
        otherPlayer: {
          secrets: op.achSecrets
        }
      }
    }

    function Cp(pp, op) {
      var gp, Tp, zp;
      return null !== (gp = (0, Zp.b)(null !== (Tp = null === (zp = pp.otherPlayer) || void 0 === zp ? void 0 : zp.secrets) && void 0 !== Tp ? Tp : {}, op)) && void 0 !== gp ? gp : 0
    }

    function ip(pp) {
      const op = new Map;
      for (const {
          definition: Zp
        }
        of pp) {
        var gp;
        if (Zp.hint) op.set(Zp.hint, (null !== (gp = op.get(Zp.hint)) && void 0 !== gp ? gp : 0) + 1)
      }
      return [...op]
    }

    function Up(pp, op) {
      const gp = (0, zp.o)(op),
        Zp = gp && pp.shown.getAchievementSet(gp.scope);
      return Zp && Object.hasOwn(Zp.achievements, gp.name) ? jp(pp, Zp, gp.name) : null
    }

    function rp(pp, op) {
      return (0, Bp.h)(op) || Object.hasOwn(pp.unlocks, op)
    }

    function dp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(op.achievements).map((gp => jp(pp, op, gp))).filter((op => rp(pp, op.key) && (!(0, Tp.mb)(op.definition, gp) || null !== op.unlockedAt)))
    }

    function Vp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        Zp = 0,
        Op = 0,
        Dp = 0;
      const ap = [];
      for (const Bp of (0, Tp.ib)(op, gp)) {
        const gp = (0, zp.h)(op.scope, Bp);
        if (!rp(pp, gp)) continue;
        ap.push(Bp);
        const Ip = (0, Tp.fb)(op.achievements[Bp]);
        Dp += Ip, Object.hasOwn(pp.unlocks, gp) && (Zp++, Op += Object.hasOwn(pp.claims, gp) ? Ip : 0)
      }
      return Zp = Math.min(ap.length, Zp + Cp(pp, op.scope)), {
        scope: op.scope,
        unlocked: Zp,
        total: ap.length,
        toClaim: pp.unclaimed.filter((pp => {
          const gp = (0, zp.o)(pp);
          return (null === gp || void 0 === gp ? void 0 : gp.scope) === op.scope && ap.includes(gp.name)
        })).length,
        earnedXp: Op,
        totalXp: Dp,
        fraction: 0 === ap.length ? 0 : Zp / ap.length,
        mastered: ap.length > 0 && Zp === ap.length
      }
    }

    function vp(pp) {
      return null === pp.progress ? 0 : pp.progress.value / pp.progress.target
    }

    function Sp(pp) {
      return null === pp.unlockedAt && !pp.hidden && !(0, Tp.mb)(pp.definition) && null !== pp.progress && pp.progress.value > 0
    }

    function Rp(pp, op) {
      return vp(op) - vp(pp) || pp.xp - op.xp
    }
    const Fp = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function Ap(pp) {
      let op = pp,
        gp = "";
      for (const [Zp, Tp] of Fp)
        for (; op >= Zp;) gp += Tp, op -= Zp;
      return gp
    }
  },
  41660: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp,
      f: () => Zp,
      i: () => Dp
    });
    const Zp = "Plugin|Achievements",
      Tp = 8,
      zp = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function Op(pp) {
      return "object" === typeof pp && null !== pp && !Array.isArray(pp)
    }

    function Dp(pp) {
      return Op(pp) && zp.includes(pp.achKind) ? pp : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  43406: () => {}
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);