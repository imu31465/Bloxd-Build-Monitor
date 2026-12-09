export const id = 297;
export const ids = [297];
export const modules = {
  45770: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Gt,
      e: () => Ut
    });
    var Lt = ht(4137),
      Rt = ht(1418),
      At = ht(40239),
      bt = ht(1504);

    function Ut(tt) {
      return `AchievementDifficulty-${tt}`
    }

    function Gt(tt) {
      let {
        difficulty: pt,
        labelShown: ht = !0
      } = tt;
      const {
        t: Gt
      } = (0, Rt.A)(), et = Lt.g.indexOf(pt) + 1;
      return (0, bt.jsxs)("span", {
        className: `AchievementDifficultyPips ${Ut(pt)}`,
        children: [(0, bt.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: Lt.g.map(((tt, pt) => (0, bt.jsx)("span", {
            className: pt < et ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, tt)))
        }), (0, bt.jsx)("span", {
          className: ht ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, At.k)(Gt, pt)
        })]
      })
    }
  },
  45788: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1418),
      bt = ht(1504);

    function Ut(tt) {
      let {
        value: pt,
        target: ht,
        compact: Lt = !1
      } = tt;
      const {
        t: Ut,
        selectedLanguage: Gt
      } = (0, At.A)(), et = Ut("achievements:progress", {
        value: pt.toLocaleString(Gt.code),
        target: ht.toLocaleString(Gt.code)
      });
      return (0, bt.jsxs)("div", {
        className: Rt()("AchievementProgress", {
          Compact: Lt
        }),
        children: [(0, bt.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": ht,
          "aria-valuenow": pt,
          "aria-valuetext": et,
          children: (0, bt.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*pt/ht)}%`
            }
          })
        }), (0, bt.jsx)("span", {
          className: "AchievementProgressLabel",
          children: et
        })]
      })
    }
  },
  45796: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => et
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1418),
      bt = ht(1679),
      Ut = ht(40239),
      Gt = ht(1504);

    function et(tt) {
      let {
        rarity: pt,
        className: ht
      } = tt;
      const {
        t: Lt,
        selectedLanguage: et
      } = (0, At.A)();
      return (0, Gt.jsxs)("span", {
        className: Rt()("AchievementRarityLabel", `AchievementRarity-${pt.tier}`, ht),
        children: [(0, Gt.jsx)(bt.e, {
          name: "gem"
        }), (0, Ut.q)(Lt, et.code, pt)]
      })
    }
  },
  45752: (tt, pt, ht) => {
    ht.d(pt, {
      C: () => kt,
      d: () => Ot,
      e: () => mt,
      h: () => Kt,
      j: () => Ut,
      k: () => Tt,
      o: () => it,
      p: () => qt,
      t: () => ft,
      v: () => et,
      z: () => rt
    });
    var Lt = ht(4137),
      Rt = ht(45726),
      At = ht(45756);

    function bt(tt) {
      var pt, ht;
      const Lt = tt.filter((tt => null !== tt.unlockedAt)),
        Rt = null !== (pt = Lt.at(-1)) && void 0 !== pt ? pt : tt[0],
        At = null !== (ht = tt.slice(null === Rt.unlockedAt ? 0 : tt.indexOf(Rt) + 1).find((tt => null === tt.unlockedAt))) && void 0 !== ht ? ht : null,
        bt = Lt.filter((tt => tt.toClaim));
      return {
        key: tt[0].key,
        tiers: tt,
        face: Rt,
        next: At,
        toClaim: bt
      }
    }

    function Ut(tt) {
      if (0 === tt.toClaim.length) return null;
      const pt = tt.toClaim.filter((tt => tt.claimableHere)),
        ht = pt.length > 0 ? pt : tt.toClaim;
      let Lt = 0;
      for (const Rt of ht) Lt += Rt.xp;
      return {
        keys: pt.map((tt => tt.key)),
        xp: Lt,
        rewards: (0, Rt.i)(ht.map((tt => tt.reward))),
        here: pt.length > 0
      }
    }

    function Gt(tt) {
      let pt = null;
      for (const ht of tt.toClaim) ht.claimableHere && (null === pt || ht.unlockedAt > pt) && (pt = ht.unlockedAt);
      return pt
    }

    function et(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return mt((0, At.n)(tt, pt, ht).filter((tt => !(0, Lt.gb)(tt.definition, ht))), (0, Lt.$)(pt))
    }

    function kt(tt, pt) {
      return (0, Lt.cb)(tt, pt).length > 0
    }

    function mt(tt, pt) {
      const ht = new Map(tt.map((tt => [tt.id, tt]))),
        Lt = new Map;
      for (const At of pt) {
        const tt = At.ids.flatMap((tt => {
          var pt;
          return null !== (pt = ht.get(tt)) && void 0 !== pt ? pt : []
        }));
        for (const pt of At.ids) Lt.set(pt, tt)
      }
      const Rt = [];
      for (const At of tt) {
        const tt = Lt.get(At.id);
        tt ? tt[0] === At && Rt.push(bt(tt)) : Rt.push(bt([At]))
      }
      return Rt
    }

    function Tt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const ht = tt.scopes.filter((tt => tt !== Lt.db)),
        Rt = tt => {
          if (tt.scope === Lt.db) return ht.length;
          const pt = ht.indexOf(tt.scope);
          return -1 === pt ? ht.length + 1 : pt
        };
      return tt.shown.sets.filter((tt => kt(tt, pt))).sort(((tt, pt) => Rt(tt) - Rt(pt)))
    }

    function Ot(tt, pt) {
      return tt.tiers.some((tt => tt.key === pt))
    }

    function rt(tt, pt) {
      var ht;
      return null !== (ht = tt.tiers.find((tt => tt.key === pt))) && void 0 !== ht ? ht : tt.face
    }

    function ft(tt, pt) {
      return tt.tiers.filter((tt => tt !== pt))
    }

    function Kt(tt, pt) {
      var ht;
      return null !== (ht = tt.find((tt => Ot(tt, pt)))) && void 0 !== ht ? ht : null
    }

    function it(tt) {
      var pt, ht;
      let Lt = null;
      for (const bt of tt) {
        var Rt;
        const {
          next: tt
        } = bt;
        if (!tt || !(0, At.s)(tt)) continue;
        const pt = null === (Rt = Lt) || void 0 === Rt ? void 0 : Rt.next;
        (!pt || (0, At.f)(tt, pt) < 0) && (Lt = bt)
      }
      return null !== (pt = null === (ht = Lt) || void 0 === ht ? void 0 : ht.key) && void 0 !== pt ? pt : null
    }

    function qt(tt, pt) {
      var ht, Lt, Rt, bt, Ut;
      let et = null;
      for (const At of pt) {
        const tt = Gt(At);
        null !== tt && (null === et || tt > et.at) && (et = {
          key: At.key,
          at: tt
        })
      }
      if (et) return et.key;
      const kt = null === (ht = pt[0]) || void 0 === ht ? void 0 : ht.face.scope,
        mt = void 0 !== kt && tt.scopes.includes(kt) ? it(pt) : null;
      if (null !== mt) return mt;
      const Tt = null !== (Lt = null !== (Rt = null !== (bt = pt.find((tt => {
        let {
          next: pt
        } = tt;
        return null !== pt && (0, At.s)(pt)
      }))) && void 0 !== bt ? bt : pt.find((tt => {
        let {
          next: pt
        } = tt;
        return null !== pt && !pt.hidden
      }))) && void 0 !== Rt ? Rt : pt.find((tt => {
        let {
          next: pt
        } = tt;
        return null !== pt
      }))) && void 0 !== Lt ? Lt : pt[0];
      return null !== (Ut = null === Tt || void 0 === Tt ? void 0 : Tt.key) && void 0 !== Ut ? Ut : null
    }
  },
  45745: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => mt,
      h: () => et,
      i: () => Ot
    });
    var Lt = ht(64),
      Rt = ht(45720);

    function At(tt) {
      let {
        achRarities: pt
      } = tt;
      return new Map(Object.entries(pt).map((tt => {
        let [pt, {
          achPercent: ht,
          achTier: Lt
        }] = tt;
        return [pt, {
          percent: ht,
          tier: Lt
        }]
      })))
    }
    var bt = ht(1823),
      Ut = ht(1348),
      Gt = ht(22);

    function et() {
      const [tt, pt] = (0, Lt.useState)((() => Rt.achievementClientState.getSnapshot()));
      return (0, Lt.useEffect)((() => (pt(Rt.achievementClientState.getSnapshot()), Rt.achievementClientState.subscribe((() => {
        pt(Rt.achievementClientState.getSnapshot())
      })))), []), tt
    }
    const kt = new class {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = tt, this.now = pt, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      load() {
        const tt = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && tt - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = tt, this.fetchRarities().then((tt => {
          this.mocked || this.set(At(tt))
        }), (tt => {
          console.error("Failed to load achievement rarities", tt)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(tt) {
        this.mocked = !0, this.set(At(tt))
      }
      set(tt) {
        this.rarities = tt;
        for (const pt of this.listeners) pt()
      }
    }((async () => bt.d.makeSocialApiRequest("/social/get-achievement-rarity", await Ut.userContextManager.getCurrentUserContext())));

    function mt() {
      const [tt, pt] = (0, Lt.useState)((() => kt.get()));
      return (0, Lt.useEffect)((() => (kt.load(), pt(kt.get()), kt.subscribe((() => {
        pt(kt.get())
      })))), []), tt
    }
    const Tt = (0, Lt.createContext)(null);

    function Ot() {
      const tt = (0, Lt.useContext)(Tt),
        {
          gameState: pt
        } = (0, Gt.l)(["gameState"]),
        {
          hasRecord: ht
        } = et();
      return null !== tt && void 0 !== tt ? tt : "inGame" === pt && ht
    }
  },
  45781: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => mt,
      f: () => ft,
      g: () => It,
      j: () => qt,
      k: () => it,
      o: () => Kt,
      r: () => Qt
    });
    var Lt = ht(64),
      Rt = ht(4137),
      At = ht(45752),
      bt = ht(40239),
      Ut = ht(45756);
    const Gt = 6e4,
      et = 60 * Gt,
      kt = 24 * et;

    function mt(tt, pt) {
      const ht = tt - pt;
      return ht <= 0 ? null : ht >= kt ? {
        unit: "days",
        count: Math.floor(ht / kt)
      } : ht >= et ? {
        unit: "hours",
        count: Math.floor(ht / et)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(ht / Gt))
      }
    }

    function Tt(tt) {
      let {
        retiresAt: pt
      } = tt;
      return void 0 === pt ? null : Date.parse(pt)
    }

    function Ot(tt) {
      return tt.hidesCountdown ? null : Tt(tt)
    }

    function rt(tt, pt) {
      return (0, Rt.gb)(tt, pt) ? null : Ot(tt)
    }

    function ft(tt, pt) {
      let ht = null;
      for (const Lt of tt.tiers) {
        const tt = null === Lt.unlockedAt ? rt(Lt.definition, pt) : null;
        null !== tt && (null === ht || tt < ht) && (ht = tt)
      }
      return ht
    }

    function Kt(tt) {
      const pt = Object.values(tt.achievements).map((tt => {
        var pt;
        return null !== (pt = Ot(tt)) && void 0 !== pt ? pt : Number.NaN
      }));
      return pt.length > 0 && !Number.isNaN(pt[0]) && pt.every((tt => tt === pt[0])) ? pt[0] : null
    }

    function it(tt) {
      if (void 0 === tt.retiresAt) return null;
      const pt = void 0 === tt.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(tt.addedAt);
      return Math.max(pt, Date.parse(tt.retiresAt) - kt)
    }

    function qt(tt, pt, ht, Lt) {
      let {
        definition: At,
        unlockedAt: Ut
      } = ht;
      const Gt = null === Ut ? rt(At, Lt) : null,
        et = null === Gt ? null : mt(Gt, Lt);
      if (null !== et) return (0, bt.m)(tt, pt, et);
      if (!(0, Rt.gb)(At, Lt)) return null;
      const kt = it(At);
      return null === kt ? tt("achievements:limitedTime") : tt("achievements:limitedTimeOn", {
        date: (0, bt.g)(pt, kt)
      })
    }

    function ot(tt, pt, ht) {
      const Lt = Object.keys(pt.achievements).filter((tt => (0, Rt.gb)(pt.achievements[tt], ht))).map((ht => (0, Ut.j)(tt, pt, ht))).filter((tt => null !== tt.unlockedAt)),
        bt = Object.keys(pt.counters).map((tt => ({
          counter: tt,
          ids: (0, Rt.M)(pt, tt)
        })));
      return (0, At.e)(Lt, bt)
    }

    function It(tt, pt) {
      const ht = [],
        Lt = [];
      for (const Rt of tt.shown.sets) {
        const bt = ot(tt, Rt, pt);
        0 !== bt.length && ((0, At.C)(Rt, pt) ? ht.push(...bt) : Lt.push({
          set: Rt,
          badges: bt
        }))
      }
      return ht.length > 0 ? [{
        set: null,
        badges: ht
      }, ...Lt] : Lt
    }

    function Qt(tt) {
      const [pt, ht] = (0, Lt.useState)(Date.now);
      let At = Number.POSITIVE_INFINITY;
      for (const Lt of tt)
        for (const tt of Object.values(Lt.achievements)) {
          const ht = (0, Rt.gb)(tt, pt) ? null : Tt(tt);
          At = Math.min(At, null !== ht && void 0 !== ht ? ht : Number.POSITIVE_INFINITY)
        }
      return (0, Lt.useEffect)((() => {
        if (At === Number.POSITIVE_INFINITY) return;
        const tt = setTimeout((() => {
          ht(Date.now())
        }), Math.min(Gt, At - pt));
        return () => {
          clearTimeout(tt)
        }
      }), [pt, At]), pt
    }
  },
  45756: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => rt,
      f: () => Bt,
      g: () => it,
      j: () => Ot,
      k: () => Kt,
      n: () => ot,
      p: () => ft,
      s: () => Yt,
      w: () => It,
      y: () => Mt
    });
    var Lt = ht(131),
      Rt = ht(4137),
      At = ht(4129),
      bt = ht(40227),
      Ut = ht(45734),
      Gt = ht(40255),
      et = ht(4112);
    const kt = new Map;

    function mt(tt) {
      let pt = kt.get(tt);
      if (!pt) {
        pt = new Map;
        for (const ht of (0, Rt.$)(tt)) ht.ids.forEach(((tt, Lt) => {
          pt.set(tt, {
            index: Lt + 1,
            count: ht.ids.length
          })
        }));
        kt.set(tt, pt)
      }
      return pt
    }

    function Tt(tt, pt) {
      var ht;
      const Lt = null === (ht = pt.progress) || void 0 === ht ? void 0 : ht.counter;
      return tt.scope === Rt.db && void 0 !== Lt && Rt.z.includes(Lt)
    }

    function Ot(tt, pt, ht) {
      var Ut, Gt, et, kt;
      const Ot = pt.achievements[ht],
        rt = (0, At.i)(pt.scope, ht),
        ft = Object.hasOwn(tt.unlocks, rt) ? tt.unlocks[rt] : null,
        Kt = null !== ft && !Object.hasOwn(tt.claims, rt),
        it = null !== (Ut = null === (Gt = Ot.progress) || void 0 === Gt ? void 0 : Gt.target) && void 0 !== Ut ? Ut : 0,
        qt = Ot.progress && (0, At.i)(pt.scope, Ot.progress.counter),
        ot = qt && Object.hasOwn(tt.counters, qt) ? tt.counters[qt] : 0,
        It = void 0 !== tt.otherPlayer,
        Qt = !It && null === ft && void 0 !== Ot.progress && it > 1;
      return {
        key: rt,
        scope: pt.scope,
        id: ht,
        definition: Ot,
        difficulty: (0, Rt.L)(Ot),
        xp: (0, Rt.ab)(Ot),
        unlockedAt: ft,
        undated: It && null !== ft,
        toClaim: Kt,
        claimableHere: Kt && bt.g.isClaimableIn(rt, tt.rewardScopes),
        reward: bt.g.getReward(rt),
        progress: Qt ? {
          value: Math.min(ot, it),
          target: it
        } : null,
        tier: null !== (et = mt(pt).get(ht)) && void 0 !== et ? et : null,
        hidden: null === ft && !0 === Ot.secret,
        meta: Tt(pt, Ot),
        progressLimit: (0, Rt.O)(pt, Ot),
        companion: null === ft ? null : null !== (kt = (0, Lt.b)(tt.companions, rt)) && void 0 !== kt ? kt : null,
        countsIn: (0, Rt.H)(pt, ht),
        countsInMaxPerMinute: (0, Rt.S)(pt, Ot)
      }
    }

    function rt(tt, pt, ht) {
      var Rt, At;
      const et = (0, Lt.g)();
      for (const Lt of pt.achUnlocked) et[Lt] = 0;
      return {
        hasRecord: !0,
        releasedScopes: ht,
        shown: (0, Ut.c)(bt.g, ht).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: et,
        claims: et,
        counters: (0, Lt.g)(),
        xp: null !== (Rt = tt.achXp) && void 0 !== Rt ? Rt : 0,
        level: (0, Gt.g)(null !== (At = tt.achXp) && void 0 !== At ? At : 0),
        unclaimed: [],
        claimable: [],
        showcase: tt.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, Lt.g)(),
        otherPlayer: {
          secrets: pt.achSecrets
        }
      }
    }

    function ft(tt, pt) {
      var ht, Rt, At;
      return null !== (ht = (0, Lt.b)(null !== (Rt = null === (At = tt.otherPlayer) || void 0 === At ? void 0 : At.secrets) && void 0 !== Rt ? Rt : {}, pt)) && void 0 !== ht ? ht : 0
    }

    function Kt(tt) {
      const pt = new Map;
      for (const {
          definition: Lt
        }
        of tt) {
        var ht;
        if (Lt.hint) pt.set(Lt.hint, (null !== (ht = pt.get(Lt.hint)) && void 0 !== ht ? ht : 0) + 1)
      }
      return [...pt]
    }

    function it(tt, pt) {
      const ht = (0, At.k)(pt),
        Lt = ht && tt.shown.getAchievementSet(ht.scope);
      return Lt && Object.hasOwn(Lt.achievements, ht.name) ? Ot(tt, Lt, ht.name) : null
    }

    function qt(tt, pt) {
      return (0, et.f)(pt) || Object.hasOwn(tt.unlocks, pt)
    }

    function ot(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(pt.achievements).map((ht => Ot(tt, pt, ht))).filter((pt => qt(tt, pt.key) && (!(0, Rt.gb)(pt.definition, ht) || null !== pt.unlockedAt)))
    }

    function It(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        Lt = 0,
        bt = 0,
        Ut = 0;
      const Gt = [];
      for (const et of (0, Rt.cb)(pt, ht)) {
        const ht = (0, At.i)(pt.scope, et);
        if (!qt(tt, ht)) continue;
        Gt.push(et);
        const kt = (0, Rt.ab)(pt.achievements[et]);
        Ut += kt, Object.hasOwn(tt.unlocks, ht) && (Lt++, bt += Object.hasOwn(tt.claims, ht) ? kt : 0)
      }
      return Lt = Math.min(Gt.length, Lt + ft(tt, pt.scope)), {
        scope: pt.scope,
        unlocked: Lt,
        total: Gt.length,
        toClaim: tt.unclaimed.filter((tt => {
          const ht = (0, At.k)(tt);
          return (null === ht || void 0 === ht ? void 0 : ht.scope) === pt.scope && Gt.includes(ht.name)
        })).length,
        earnedXp: bt,
        totalXp: Ut,
        fraction: 0 === Gt.length ? 0 : Lt / Gt.length,
        mastered: Gt.length > 0 && Lt === Gt.length
      }
    }

    function Qt(tt) {
      return null === tt.progress ? 0 : tt.progress.value / tt.progress.target
    }

    function Yt(tt) {
      return null === tt.unlockedAt && !tt.hidden && !(0, Rt.gb)(tt.definition) && null !== tt.progress && tt.progress.value > 0
    }

    function Bt(tt, pt) {
      return Qt(pt) - Qt(tt) || tt.xp - pt.xp
    }
    const Dt = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function Mt(tt) {
      let pt = tt,
        ht = "";
      for (const [Lt, Rt] of Dt)
        for (; pt >= Lt;) ht += Rt, pt -= Lt;
      return ht
    }
  },
  40956: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt,
      e: () => Lt,
      f: () => Ut
    });
    const Lt = "Plugin|Achievements",
      Rt = 8,
      At = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function bt(tt) {
      return "object" === typeof tt && null !== tt && !Array.isArray(tt)
    }

    function Ut(tt) {
      return bt(tt) && At.includes(tt.achKind) ? tt : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  45809: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);