export const id = 279;
export const ids = [279];
export const modules = {
  44706: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => rs,
      g: () => Xs
    });
    var fs = xs(39369),
      Bs = xs(1418),
      Gs = xs(39398),
      Ys = xs(1518);

    function Xs(ss) {
      return `AchievementDifficulty-${ss}`
    }

    function rs(ss) {
      let {
        difficulty: ds,
        labelShown: xs = !0
      } = ss;
      const {
        t: rs
      } = (0, Bs.I)(), Es = fs.d.indexOf(ds) + 1;
      return (0, Ys.jsxs)("span", {
        className: `AchievementDifficultyPips ${Xs(ds)}`,
        children: [(0, Ys.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: fs.d.map(((ss, ds) => (0, Ys.jsx)("span", {
            className: ds < Es ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, ss)))
        }), (0, Ys.jsx)("span", {
          className: xs ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, Gs.j)(rs, ds)
        })]
      })
    }
  },
  44725: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(1418),
      Ys = xs(1518);

    function Xs(ss) {
      let {
        value: ds,
        target: xs,
        compact: fs = !1
      } = ss;
      const {
        t: Xs,
        selectedLanguage: rs
      } = (0, Gs.I)(), Es = Xs("achievements:progress", {
        value: ds.toLocaleString(rs.code),
        target: xs.toLocaleString(rs.code)
      });
      return (0, Ys.jsxs)("div", {
        className: Bs()("AchievementProgress", {
          Compact: fs
        }),
        children: [(0, Ys.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": xs,
          "aria-valuenow": ds,
          "aria-valuetext": Es,
          children: (0, Ys.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*ds/xs)}%`
            }
          })
        }), (0, Ys.jsx)("span", {
          className: "AchievementProgressLabel",
          children: Es
        })]
      })
    }
  },
  44735: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => rs
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(1418),
      Ys = xs(39398),
      Xs = xs(1518);

    function rs(ss) {
      let {
        view: ds,
        className: xs
      } = ss;
      const {
        t: fs
      } = (0, Gs.I)(), rs = (0, Ys.p)(fs, ds);
      return null !== rs && (0, Xs.jsx)("span", {
        className: Bs()("AchievementProgressNote", xs),
        title: fs("achievements:progressLimitDetail"),
        children: rs
      })
    }
  },
  44727: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Es
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(1418),
      Ys = xs(1676),
      Xs = xs(39398),
      rs = xs(1518);

    function Es(ss) {
      let {
        rarity: ds,
        className: xs
      } = ss;
      const {
        t: fs,
        selectedLanguage: Es
      } = (0, Gs.I)();
      return (0, rs.jsxs)("span", {
        className: Bs()("AchievementRarityLabel", `AchievementRarity-${ds.tier}`, xs),
        children: [(0, rs.jsx)(Ys.e, {
          name: "gem"
        }), (0, Xs.s)(fs, Es.code, ds)]
      })
    }
  },
  44686: (ss, ds, xs) => {
    xs.d(ds, {
      A: () => Ls,
      C: () => qs,
      c: () => ws,
      g: () => Ns,
      j: () => Fs,
      l: () => Xs,
      p: () => Ks,
      q: () => is,
      s: () => Os,
      v: () => Vs,
      z: () => Es
    });
    var fs = xs(39369),
      Bs = xs(44650),
      Gs = xs(44691);

    function Ys(ss) {
      var ds, xs;
      const fs = ss.filter((ss => null !== ss.unlockedAt)),
        Bs = null !== (ds = fs.at(-1)) && void 0 !== ds ? ds : ss[0],
        Gs = null !== (xs = ss.slice(null === Bs.unlockedAt ? 0 : ss.indexOf(Bs) + 1).find((ss => null === ss.unlockedAt))) && void 0 !== xs ? xs : null,
        Ys = fs.filter((ss => ss.toClaim));
      return {
        key: ss[0].key,
        tiers: ss,
        face: Bs,
        next: Gs,
        toClaim: Ys
      }
    }

    function Xs(ss) {
      if (0 === ss.toClaim.length) return null;
      const ds = ss.toClaim.filter((ss => ss.claimableHere)),
        xs = ds.length > 0 ? ds : ss.toClaim;
      let fs = 0;
      for (const Bs of xs) fs += Bs.xp;
      return {
        keys: ds.map((ss => ss.key)),
        xp: fs,
        rewards: (0, Bs.h)(xs.map((ss => ss.reward))),
        here: ds.length > 0
      }
    }

    function rs(ss) {
      let ds = null;
      for (const xs of ss.toClaim) xs.claimableHere && (null === ds || xs.unlockedAt > ds) && (ds = xs.unlockedAt);
      return ds
    }

    function Es(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Ns((0, Gs.s)(ss, ds, xs).filter((ss => !(0, fs.bb)(ss.definition, xs))), (0, fs.S)(ds))
    }

    function qs(ss, ds) {
      return (0, fs.W)(ss, ds).length > 0
    }

    function Ns(ss, ds) {
      const xs = new Map(ss.map((ss => [ss.id, ss]))),
        fs = new Map;
      for (const Gs of ds) {
        const ss = Gs.ids.flatMap((ss => {
          var ds;
          return null !== (ds = xs.get(ss)) && void 0 !== ds ? ds : []
        }));
        for (const ds of Gs.ids) fs.set(ds, ss)
      }
      const Bs = [];
      for (const Gs of ss) {
        const ss = fs.get(Gs.id);
        ss ? ss[0] === Gs && Bs.push(Ys(ss)) : Bs.push(Ys([Gs]))
      }
      return Bs
    }

    function Ks(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const xs = ss.scopes.filter((ss => ss !== fs._)),
        Bs = ss => {
          if (ss.scope === fs._) return xs.length;
          const ds = xs.indexOf(ss.scope);
          return -1 === ds ? xs.length + 1 : ds
        };
      return ss.shown.sets.filter((ss => qs(ss, ds))).sort(((ss, ds) => Bs(ss) - Bs(ds)))
    }

    function ws(ss, ds) {
      return ss.tiers.some((ss => ss.key === ds))
    }

    function Ls(ss, ds) {
      var xs;
      return null !== (xs = ss.tiers.find((ss => ss.key === ds))) && void 0 !== xs ? xs : ss.face
    }

    function Vs(ss, ds) {
      return ss.tiers.filter((ss => ss !== ds))
    }

    function Fs(ss, ds) {
      var xs;
      return null !== (xs = ss.find((ss => ws(ss, ds)))) && void 0 !== xs ? xs : null
    }

    function is(ss) {
      var ds, xs;
      let fs = null;
      for (const Ys of ss) {
        var Bs;
        const {
          next: ss
        } = Ys;
        if (!ss || !(0, Gs.x)(ss)) continue;
        const ds = null === (Bs = fs) || void 0 === Bs ? void 0 : Bs.next;
        (!ds || (0, Gs.h)(ss, ds) < 0) && (fs = Ys)
      }
      return null !== (ds = null === (xs = fs) || void 0 === xs ? void 0 : xs.key) && void 0 !== ds ? ds : null
    }

    function Os(ss, ds) {
      var xs, fs, Bs, Ys, Xs;
      let Es = null;
      for (const Gs of ds) {
        const ss = rs(Gs);
        null !== ss && (null === Es || ss > Es.at) && (Es = {
          key: Gs.key,
          at: ss
        })
      }
      if (Es) return Es.key;
      const qs = null === (xs = ds[0]) || void 0 === xs ? void 0 : xs.face.scope,
        Ns = void 0 !== qs && ss.scopes.includes(qs) ? is(ds) : null;
      if (null !== Ns) return Ns;
      const Ks = null !== (fs = null !== (Bs = null !== (Ys = ds.find((ss => {
        let {
          next: ds
        } = ss;
        return null !== ds && (0, Gs.x)(ds)
      }))) && void 0 !== Ys ? Ys : ds.find((ss => {
        let {
          next: ds
        } = ss;
        return null !== ds && !ds.hidden
      }))) && void 0 !== Bs ? Bs : ds.find((ss => {
        let {
          next: ds
        } = ss;
        return null !== ds
      }))) && void 0 !== fs ? fs : ds[0];
      return null !== (Xs = null === Ks || void 0 === Ks ? void 0 : Ks.key) && void 0 !== Xs ? Xs : null
    }
  },
  44677: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ns,
      g: () => Es,
      k: () => ws
    });
    var fs = xs(66),
      Bs = xs(44646);

    function Gs(ss) {
      let {
        achRarities: ds
      } = ss;
      return new Map(Object.entries(ds).map((ss => {
        let [ds, {
          achPercent: xs,
          achTier: fs
        }] = ss;
        return [ds, {
          percent: xs,
          tier: fs
        }]
      })))
    }
    var Ys = xs(1831),
      Xs = xs(1339),
      rs = xs(16);

    function Es() {
      const [ss, ds] = (0, fs.useState)((() => Bs.achievementClientState.getSnapshot()));
      return (0, fs.useEffect)((() => (ds(Bs.achievementClientState.getSnapshot()), Bs.achievementClientState.subscribe((() => {
        ds(Bs.achievementClientState.getSnapshot())
      })))), []), ss
    }
    const qs = new class {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = ss, this.now = ds, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      load() {
        const ss = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && ss - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = ss, this.fetchRarities().then((ss => {
          this.mocked || this.set(Gs(ss))
        }), (ss => {
          console.error("Failed to load achievement rarities", ss)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(ss) {
        this.mocked = !0, this.set(Gs(ss))
      }
      set(ss) {
        this.rarities = ss;
        for (const ds of this.listeners) ds()
      }
    }((async () => Ys.b.makeSocialApiRequest("/social/get-achievement-rarity", await Xs.userContextManager.getCurrentUserContext())));

    function Ns() {
      const [ss, ds] = (0, fs.useState)((() => qs.get()));
      return (0, fs.useEffect)((() => (qs.load(), ds(qs.get()), qs.subscribe((() => {
        ds(qs.get())
      })))), []), ss
    }
    const Ks = (0, fs.createContext)(null);

    function ws() {
      const ss = (0, fs.useContext)(Ks),
        {
          gameState: ds
        } = (0, rs.o)(["gameState"]),
        {
          hasRecord: xs
        } = Es();
      return null !== ss && void 0 !== ss ? ss : "inGame" === ds && xs
    }
  },
  44710: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ns,
      h: () => ws,
      k: () => Os,
      m: () => Fs,
      q: () => Vs,
      t: () => Ls,
      w: () => ps
    });
    var fs = xs(66),
      Bs = xs(39369),
      Gs = xs(44686),
      Ys = xs(39398),
      Xs = xs(44691);
    const rs = 6e4,
      Es = 60 * rs,
      qs = 24 * Es;

    function Ns(ss, ds) {
      const xs = ss - ds;
      return xs <= 0 ? null : xs >= qs ? {
        unit: "days",
        count: Math.floor(xs / qs)
      } : xs >= Es ? {
        unit: "hours",
        count: Math.floor(xs / Es)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(xs / rs))
      }
    }

    function Ks(ss, ds) {
      return void 0 === ss.retiresAt || (0, Bs.bb)(ss, ds) ? null : Date.parse(ss.retiresAt)
    }

    function ws(ss, ds) {
      let xs = null;
      for (const fs of ss.tiers) {
        const ss = null === fs.unlockedAt ? Ks(fs.definition, ds) : null;
        null !== ss && (null === xs || ss < xs) && (xs = ss)
      }
      return xs
    }

    function Ls(ss) {
      const ds = Object.values(ss.achievements).map((ss => {
        let {
          retiresAt: ds
        } = ss;
        return void 0 === ds ? Number.NaN : Date.parse(ds)
      }));
      return ds.length > 0 && !Number.isNaN(ds[0]) && ds.every((ss => ss === ds[0])) ? ds[0] : null
    }

    function Vs(ss) {
      if (void 0 === ss.retiresAt) return null;
      const ds = void 0 === ss.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(ss.addedAt);
      return Math.max(ds, Date.parse(ss.retiresAt) - qs)
    }

    function Fs(ss, ds, xs, fs) {
      let {
        definition: Gs,
        unlockedAt: Xs
      } = xs;
      const rs = null === Xs ? Ks(Gs, fs) : null,
        Es = null === rs ? null : Ns(rs, fs);
      if (null !== Es) return (0, Ys.n)(ss, ds, Es);
      if (!(0, Bs.bb)(Gs, fs)) return null;
      const qs = Vs(Gs);
      return null === qs ? ss("achievements:limitedTime") : ss("achievements:limitedTimeOn", {
        date: (0, Ys.c)(ds, qs)
      })
    }

    function is(ss, ds, xs) {
      const fs = Object.keys(ds.achievements).filter((ss => (0, Bs.bb)(ds.achievements[ss], xs))).map((xs => (0, Xs.n)(ss, ds, xs))).filter((ss => null !== ss.unlockedAt)),
        Ys = Object.keys(ds.counters).map((ss => ({
          counter: ss,
          ids: (0, Bs.J)(ds, ss)
        })));
      return (0, Gs.g)(fs, Ys)
    }

    function Os(ss, ds) {
      const xs = [],
        fs = [];
      for (const Bs of ss.shown.sets) {
        const Ys = is(ss, Bs, ds);
        0 !== Ys.length && ((0, Gs.C)(Bs, ds) ? xs.push(...Ys) : fs.push({
          set: Bs,
          badges: Ys
        }))
      }
      return xs.length > 0 ? [{
        set: null,
        badges: xs
      }, ...fs] : fs
    }

    function ps(ss) {
      const [ds, xs] = (0, fs.useState)(Date.now);
      let Bs = Number.POSITIVE_INFINITY;
      for (const fs of ss)
        for (const ss of Object.values(fs.achievements)) {
          var Gs;
          Bs = Math.min(Bs, null !== (Gs = Ks(ss, ds)) && void 0 !== Gs ? Gs : Number.POSITIVE_INFINITY)
        }
      return (0, fs.useEffect)((() => {
        if (Bs === Number.POSITIVE_INFINITY) return;
        const ss = setTimeout((() => {
          xs(Date.now())
        }), Math.min(rs, Bs - ds));
        return () => {
          clearTimeout(ss)
        }
      }), [ds, Bs]), ds
    }
  },
  44691: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => ws,
      h: () => gs,
      k: () => Fs,
      n: () => Ks,
      o: () => Vs,
      s: () => is,
      t: () => Ls,
      x: () => us,
      y: () => Os,
      z: () => Rs
    });
    var fs = xs(139),
      Bs = xs(39369),
      Gs = xs(39395),
      Ys = xs(39389),
      Xs = xs(44661),
      rs = xs(39431);
    const Es = new Map;

    function qs(ss) {
      let ds = Es.get(ss);
      if (!ds) {
        ds = new Map;
        for (const xs of (0, Bs.S)(ss)) xs.ids.forEach(((ss, fs) => {
          ds.set(ss, {
            index: fs + 1,
            count: xs.ids.length
          })
        }));
        Es.set(ss, ds)
      }
      return ds
    }

    function Ns(ss, ds) {
      var xs;
      const fs = null === (xs = ds.progress) || void 0 === xs ? void 0 : xs.counter;
      return ss.scope === Bs._ && void 0 !== fs && Bs.A.includes(fs)
    }

    function Ks(ss, ds, xs) {
      var Xs, rs, Es, Ks;
      const ws = ds.achievements[xs],
        Ls = (0, Gs.c)(ds.scope, xs),
        Vs = Object.hasOwn(ss.unlocks, Ls) ? ss.unlocks[Ls] : null,
        Fs = null !== Vs && !Object.hasOwn(ss.claims, Ls),
        is = null !== (Xs = null === (rs = ws.progress) || void 0 === rs ? void 0 : rs.target) && void 0 !== Xs ? Xs : 0,
        Os = ws.progress && (0, Gs.c)(ds.scope, ws.progress.counter),
        ps = Os && Object.hasOwn(ss.counters, Os) ? ss.counters[Os] : 0,
        us = void 0 !== ss.otherPlayer,
        gs = !us && null === Vs && void 0 !== ws.progress && is > 1;
      return {
        key: Ls,
        scope: ds.scope,
        id: xs,
        definition: ws,
        difficulty: (0, Bs.F)(ws),
        xp: (0, Bs.V)(ws),
        unlockedAt: Vs,
        undated: us && null !== Vs,
        toClaim: Fs,
        claimableHere: Fs && Ys.f.isClaimableIn(Ls, ss.rewardScopes),
        reward: Ys.f.getReward(Ls),
        progress: gs ? {
          value: Math.min(ps, is),
          target: is
        } : null,
        tier: null !== (Es = qs(ds).get(xs)) && void 0 !== Es ? Es : null,
        hidden: null === Vs && !0 === ws.secret,
        meta: Ns(ds, ws),
        progressLimit: (0, Bs.L)(ds, ws),
        companion: null === Vs ? null : null !== (Ks = (0, fs.b)(ss.companions, Ls)) && void 0 !== Ks ? Ks : null
      }
    }

    function ws(ss, ds, xs) {
      var Bs, Gs;
      const Es = (0, fs.f)();
      for (const fs of ds.achUnlocked) Es[fs] = 0;
      return {
        hasRecord: !0,
        releasedScopes: xs,
        shown: (0, Xs.c)(Ys.f, xs).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: Es,
        claims: Es,
        counters: (0, fs.f)(),
        xp: null !== (Bs = ss.achXp) && void 0 !== Bs ? Bs : 0,
        level: (0, rs.i)(null !== (Gs = ss.achXp) && void 0 !== Gs ? Gs : 0),
        unclaimed: [],
        claimable: [],
        showcase: ss.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, fs.f)(),
        otherPlayer: {
          secrets: ds.achSecrets
        }
      }
    }

    function Ls(ss, ds) {
      var xs, Bs, Gs;
      return null !== (xs = (0, fs.b)(null !== (Bs = null === (Gs = ss.otherPlayer) || void 0 === Gs ? void 0 : Gs.secrets) && void 0 !== Bs ? Bs : {}, ds)) && void 0 !== xs ? xs : 0
    }

    function Vs(ss) {
      const ds = new Map;
      for (const {
          definition: fs
        }
        of ss) {
        var xs;
        if (fs.hint) ds.set(fs.hint, (null !== (xs = ds.get(fs.hint)) && void 0 !== xs ? xs : 0) + 1)
      }
      return [...ds]
    }

    function Fs(ss, ds) {
      const xs = (0, Gs.k)(ds),
        fs = xs && ss.shown.getAchievementSet(xs.scope);
      return fs && Object.hasOwn(fs.achievements, xs.name) ? Ks(ss, fs, xs.name) : null
    }

    function is(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(ds.achievements).map((xs => Ks(ss, ds, xs))).filter((ss => !(0, Bs.bb)(ss.definition, xs) || null !== ss.unlockedAt))
    }

    function Os(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        fs = 0,
        Ys = 0,
        Xs = 0;
      const rs = (0, Bs.W)(ds, xs);
      for (const Es of rs) {
        const xs = (0, Bs.V)(ds.achievements[Es]);
        Xs += xs;
        const rs = (0, Gs.c)(ds.scope, Es);
        Object.hasOwn(ss.unlocks, rs) && (fs++, Ys += Object.hasOwn(ss.claims, rs) ? xs : 0)
      }
      return fs = Math.min(rs.length, fs + Ls(ss, ds.scope)), {
        scope: ds.scope,
        unlocked: fs,
        total: rs.length,
        toClaim: ss.unclaimed.filter((ss => {
          const xs = (0, Gs.k)(ss);
          return (null === xs || void 0 === xs ? void 0 : xs.scope) === ds.scope && rs.includes(xs.name)
        })).length,
        earnedXp: Ys,
        totalXp: Xs,
        fraction: 0 === rs.length ? 0 : fs / rs.length,
        mastered: rs.length > 0 && fs === rs.length
      }
    }

    function ps(ss) {
      return null === ss.progress ? 0 : ss.progress.value / ss.progress.target
    }

    function us(ss) {
      return null === ss.unlockedAt && !ss.hidden && !(0, Bs.bb)(ss.definition) && null !== ss.progress && ss.progress.value > 0
    }

    function gs(ss, ds) {
      return ps(ds) - ps(ss) || ss.xp - ds.xp
    }
    const es = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function Rs(ss) {
      let ds = ss,
        xs = "";
      for (const [fs, Bs] of es)
        for (; ds >= fs;) xs += Bs, ds -= fs;
      return xs
    }
  },
  39424: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => is,
      g: () => ws,
      i: () => Os
    });
    var fs = xs(66),
      Bs = xs(1971),
      Gs = xs.n(Bs),
      Ys = xs(724),
      Xs = xs(2156),
      rs = xs(1831),
      Es = xs(1981),
      qs = xs(1331);
    const Ns = new(Gs())({
        ttl: 6e4,
        max: 100
      }),
      Ks = new Set;

    function ws() {
      Ns.clear();
      for (const ss of Ks) ss()
    }

    function Ls(ss) {
      var ds, xs, fs;
      return `${null!==(ds=ss.playerUrlId)&&void 0!==ds?ds:""}|${null!==(xs=ss.playerLowerCaseName)&&void 0!==xs?xs:""}|${null!==(fs=ss.achScope)&&void 0!==fs?fs:""}|${!0===ss.achAll}`
    }
    const Vs = new Set([420, 435]);

    function Fs(ss, ds) {
      const xs = Ls(ds),
        fs = Ns.get(xs);
      if ((null === fs || void 0 === fs ? void 0 : fs.userContext) === ss) return fs.response;
      const Bs = rs.b.makeSocialApiRequest("/social/get-player-achievements", ss, ds).then((ss => function(ss) {
        var ds, xs;
        return null === ss.achView ? ss : {
          ...ss,
          achReleasedScopes: null !== (ds = ss.achReleasedScopes) && void 0 !== ds ? ds : [],
          achOwnAll: null !== (xs = ss.achOwnAll) && void 0 !== xs ? xs : null
        }
      }(ss)));
      return Ns.set(xs, {
        userContext: ss,
        response: Bs
      }), Bs.catch((ss => {
        var ds;
        ! function(ss) {
          ss instanceof Ys.e && Vs.has(ss.httpCode) || (0, Xs.reportClientError)("uncaught", ss, `achievements_${(0,Es.f)(ss)}`)
        }(ss), (null === (ds = Ns.get(xs)) || void 0 === ds ? void 0 : ds.response) === Bs && Ns.delete(xs)
      })), Bs
    }

    function is(ss) {
      return ss.urlId ? {
        playerUrlId: ss.urlId
      } : {
        playerLowerCaseName: ss.name.toLowerCase()
      }
    }

    function Os(ss) {
      const {
        userContext: ds,
        isUserContextUpdating: xs
      } = (0, qs.d)(), Bs = null === ss || void 0 === ss ? void 0 : ss.playerUrlId, Gs = null === ss || void 0 === ss ? void 0 : ss.playerLowerCaseName, Ys = null === ss || void 0 === ss ? void 0 : ss.achScope, Xs = null === ss || void 0 === ss ? void 0 : ss.achAll, rs = ss && Ls(ss), [Es, Ns] = (0, fs.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [ws, Vs] = (0, fs.useState)(0);
      return (0, fs.useEffect)((() => {
        const ss = () => {
          Vs((ss => ss + 1))
        };
        return Ks.add(ss), () => {
          Ks.delete(ss)
        }
      }), []), (0, fs.useEffect)((() => {
        if (null === rs || xs) return;
        let ss = !0;
        return Ns((ss => ss.key === rs && ss.userContext === ds && "loaded" === ss.state.status ? ss : {
          key: rs,
          userContext: ds,
          state: {
            status: "loading"
          }
        })), Fs(ds, {
          playerUrlId: Bs,
          playerLowerCaseName: Gs,
          achScope: Ys,
          achAll: Xs
        }).then((xs => {
          ss && Ns({
            key: rs,
            userContext: ds,
            state: {
              status: "loaded",
              response: xs
            }
          })
        })).catch((xs => {
          console.error("Failed to load player achievements", xs), ss && Ns({
            key: rs,
            userContext: ds,
            state: {
              status: "failed"
            }
          })
        })), () => {
          ss = !1
        }
      }), [rs, xs, ds, ws]), Es.key === rs ? Es.state : {
        status: "loading"
      }
    }
  },
  40001: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Bs,
      f: () => fs,
      h: () => Xs
    });
    const fs = "Plugin|Achievements",
      Bs = 8,
      Gs = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function Ys(ss) {
      return "object" === typeof ss && null !== ss && !Array.isArray(ss)
    }

    function Xs(ss) {
      return Ys(ss) && Gs.includes(ss.achKind) ? ss : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  44745: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);