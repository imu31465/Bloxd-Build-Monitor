export const id = 324;
export const ids = [324];
export const modules = {
  44372: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ck,
      g: () => Tk
    });
    var rk = jk(4490),
      Yk = jk(1528),
      Qk = jk(41826),
      wk = jk(1413);

    function Tk(kk) {
      return `AchievementDifficulty-${kk}`
    }

    function ck(kk) {
      let {
        difficulty: Rk,
        labelShown: jk = !0
      } = kk;
      const {
        t: ck
      } = (0, Yk.D)(), yk = rk.f.indexOf(Rk) + 1;
      return (0, wk.jsxs)("span", {
        className: `AchievementDifficultyPips ${Tk(Rk)}`,
        children: [(0, wk.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: rk.f.map(((kk, Rk) => (0, wk.jsx)("span", {
            className: Rk < yk ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, kk)))
        }), (0, wk.jsx)("span", {
          className: jk ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, Qk.o)(ck, Rk)
        })]
      })
    }
  },
  44364: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Tk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(1528),
      wk = jk(1413);

    function Tk(kk) {
      let {
        value: Rk,
        target: jk,
        compact: rk = !1
      } = kk;
      const {
        t: Tk,
        selectedLanguage: ck
      } = (0, Qk.D)(), yk = Tk("achievements:progress", {
        value: Rk.toLocaleString(ck.code),
        target: jk.toLocaleString(ck.code)
      });
      return (0, wk.jsxs)("div", {
        className: Yk()("AchievementProgress", {
          Compact: rk
        }),
        children: [(0, wk.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": jk,
          "aria-valuenow": Rk,
          "aria-valuetext": yk,
          children: (0, wk.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*Rk/jk)}%`
            }
          })
        }), (0, wk.jsx)("span", {
          className: "AchievementProgressLabel",
          children: yk
        })]
      })
    }
  },
  44392: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => yk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(1528),
      wk = jk(1867),
      Tk = jk(41826),
      ck = jk(1413);

    function yk(kk) {
      let {
        rarity: Rk,
        className: jk
      } = kk;
      const {
        t: rk,
        selectedLanguage: yk
      } = (0, Qk.D)();
      return (0, ck.jsxs)("span", {
        className: Yk()("AchievementRarityLabel", `AchievementRarity-${Rk.tier}`, jk),
        children: [(0, ck.jsx)(wk.e, {
          name: "gem"
        }), (0, Tk.u)(rk, yk.code, Rk)]
      })
    }
  },
  44382: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ek,
      f: () => Ak,
      g: () => Dk,
      j: () => Tk,
      l: () => Ck,
      o: () => bk,
      q: () => Bk,
      r: () => Lk,
      s: () => yk,
      t: () => Gk,
      u: () => Uk
    });
    var rk = jk(4490),
      Yk = jk(44351),
      Qk = jk(44390);

    function wk(kk) {
      var Rk, jk;
      const rk = kk.filter((kk => null !== kk.unlockedAt)),
        Yk = null !== (Rk = rk.at(-1)) && void 0 !== Rk ? Rk : kk[0],
        Qk = null !== (jk = kk.slice(null === Yk.unlockedAt ? 0 : kk.indexOf(Yk) + 1).find((kk => null === kk.unlockedAt))) && void 0 !== jk ? jk : null,
        wk = rk.filter((kk => kk.toClaim));
      return {
        key: kk[0].key,
        tiers: kk,
        face: Yk,
        next: Qk,
        toClaim: wk
      }
    }

    function Tk(kk) {
      if (0 === kk.toClaim.length) return null;
      const Rk = kk.toClaim.filter((kk => kk.claimableHere)),
        jk = Rk.length > 0 ? Rk : kk.toClaim;
      let rk = 0;
      for (const Yk of jk) rk += Yk.xp;
      return {
        keys: Rk.map((kk => kk.key)),
        xp: rk,
        rewards: (0, Yk.i)(jk.map((kk => kk.reward))),
        here: Rk.length > 0
      }
    }

    function ck(kk) {
      let Rk = null;
      for (const jk of kk.toClaim) jk.claimableHere && (null === Rk || jk.unlockedAt > Rk) && (Rk = jk.unlockedAt);
      return Rk
    }

    function yk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Ak((0, Qk.o)(kk, Rk, jk).filter((kk => !(0, rk.X)(kk.definition, jk))), (0, rk.O)(Rk))
    }

    function Uk(kk, Rk) {
      return (0, rk.T)(kk, Rk).length > 0
    }

    function Ak(kk, Rk) {
      const jk = new Map(kk.map((kk => [kk.id, kk]))),
        rk = new Map;
      for (const Qk of Rk) {
        const kk = Qk.ids.flatMap((kk => {
          var Rk;
          return null !== (Rk = jk.get(kk)) && void 0 !== Rk ? Rk : []
        }));
        for (const Rk of Qk.ids) rk.set(Rk, kk)
      }
      const Yk = [];
      for (const Qk of kk) {
        const kk = rk.get(Qk.id);
        kk ? kk[0] === Qk && Yk.push(wk(kk)) : Yk.push(wk([Qk]))
      }
      return Yk
    }

    function Ck(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const jk = kk.scopes.filter((kk => kk !== rk.V)),
        Yk = kk => {
          if (kk.scope === rk.V) return jk.length;
          const Rk = jk.indexOf(kk.scope);
          return -1 === Rk ? jk.length + 1 : Rk
        };
      return kk.shown.sets.filter((kk => Uk(kk, Rk))).sort(((kk, Rk) => Yk(kk) - Yk(Rk)))
    }

    function Ek(kk, Rk) {
      return kk.tiers.some((kk => kk.key === Rk))
    }

    function Gk(kk, Rk) {
      var jk;
      return null !== (jk = kk.tiers.find((kk => kk.key === Rk))) && void 0 !== jk ? jk : kk.face
    }

    function Lk(kk, Rk) {
      return kk.tiers.filter((kk => kk !== Rk))
    }

    function Dk(kk, Rk) {
      var jk;
      return null !== (jk = kk.find((kk => Ek(kk, Rk)))) && void 0 !== jk ? jk : null
    }

    function bk(kk) {
      var Rk, jk;
      let rk = null;
      for (const wk of kk) {
        var Yk;
        const {
          next: kk
        } = wk;
        if (!kk || !(0, Qk.t)(kk)) continue;
        const Rk = null === (Yk = rk) || void 0 === Yk ? void 0 : Yk.next;
        (!Rk || (0, Qk.e)(kk, Rk) < 0) && (rk = wk)
      }
      return null !== (Rk = null === (jk = rk) || void 0 === jk ? void 0 : jk.key) && void 0 !== Rk ? Rk : null
    }

    function Bk(kk, Rk) {
      var jk, rk, Yk, wk, Tk;
      let yk = null;
      for (const Qk of Rk) {
        const kk = ck(Qk);
        null !== kk && (null === yk || kk > yk.at) && (yk = {
          key: Qk.key,
          at: kk
        })
      }
      if (yk) return yk.key;
      const Uk = null === (jk = Rk[0]) || void 0 === jk ? void 0 : jk.face.scope,
        Ak = void 0 !== Uk && kk.scopes.includes(Uk) ? bk(Rk) : null;
      if (null !== Ak) return Ak;
      const Ck = null !== (rk = null !== (Yk = null !== (wk = Rk.find((kk => {
        let {
          next: Rk
        } = kk;
        return null !== Rk && (0, Qk.t)(Rk)
      }))) && void 0 !== wk ? wk : Rk.find((kk => {
        let {
          next: Rk
        } = kk;
        return null !== Rk && !Rk.hidden
      }))) && void 0 !== Yk ? Yk : Rk.find((kk => {
        let {
          next: Rk
        } = kk;
        return null !== Rk
      }))) && void 0 !== rk ? rk : Rk[0];
      return null !== (Tk = null === Ck || void 0 === Ck ? void 0 : Ck.key) && void 0 !== Tk ? Tk : null
    }
  },
  44342: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ak,
      h: () => yk,
      l: () => Ek
    });
    var rk = jk(76),
      Yk = jk(44349);

    function Qk(kk) {
      let {
        achRarities: Rk
      } = kk;
      return new Map(Object.entries(Rk).map((kk => {
        let [Rk, {
          achPercent: jk,
          achTier: rk
        }] = kk;
        return [Rk, {
          percent: jk,
          tier: rk
        }]
      })))
    }
    var wk = jk(2015),
      Tk = jk(1463),
      ck = jk(21);

    function yk() {
      const [kk, Rk] = (0, rk.useState)((() => Yk.achievementClientState.getSnapshot()));
      return (0, rk.useEffect)((() => (Rk(Yk.achievementClientState.getSnapshot()), Yk.achievementClientState.subscribe((() => {
        Rk(Yk.achievementClientState.getSnapshot())
      })))), []), kk
    }
    const Uk = new class {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = kk, this.now = Rk, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      load() {
        const kk = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && kk - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = kk, this.fetchRarities().then((kk => {
          this.mocked || this.set(Qk(kk))
        }), (kk => {
          console.error("Failed to load achievement rarities", kk)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(kk) {
        this.mocked = !0, this.set(Qk(kk))
      }
      set(kk) {
        this.rarities = kk;
        for (const Rk of this.listeners) Rk()
      }
    }((async () => wk.d.makeSocialApiRequest("/social/get-achievement-rarity", await Tk.userContextManager.getCurrentUserContext())));

    function Ak() {
      const [kk, Rk] = (0, rk.useState)((() => Uk.get()));
      return (0, rk.useEffect)((() => (Uk.load(), Rk(Uk.get()), Uk.subscribe((() => {
        Rk(Uk.get())
      })))), []), kk
    }
    const Ck = (0, rk.createContext)(null);

    function Ek() {
      const kk = (0, rk.useContext)(Ck),
        {
          gameState: Rk
        } = (0, ck.p)(["gameState"]),
        {
          hasRecord: jk
        } = yk();
      return null !== kk && void 0 !== kk ? kk : "inGame" === Rk && jk
    }
  },
  44375: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ak,
      h: () => Lk,
      j: () => dk,
      l: () => Bk,
      p: () => bk,
      r: () => Dk,
      t: () => lk
    });
    var rk = jk(76),
      Yk = jk(4490),
      Qk = jk(44382),
      wk = jk(41826),
      Tk = jk(44390);
    const ck = 6e4,
      yk = 60 * ck,
      Uk = 24 * yk;

    function Ak(kk, Rk) {
      const jk = kk - Rk;
      return jk <= 0 ? null : jk >= Uk ? {
        unit: "days",
        count: Math.floor(jk / Uk)
      } : jk >= yk ? {
        unit: "hours",
        count: Math.floor(jk / yk)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(jk / ck))
      }
    }

    function Ck(kk) {
      let {
        retiresAt: Rk
      } = kk;
      return void 0 === Rk ? null : Date.parse(Rk)
    }

    function Ek(kk) {
      return kk.hidesCountdown ? null : Ck(kk)
    }

    function Gk(kk, Rk) {
      return (0, Yk.X)(kk, Rk) ? null : Ek(kk)
    }

    function Lk(kk, Rk) {
      let jk = null;
      for (const rk of kk.tiers) {
        const kk = null === rk.unlockedAt ? Gk(rk.definition, Rk) : null;
        null !== kk && (null === jk || kk < jk) && (jk = kk)
      }
      return jk
    }

    function Dk(kk) {
      const Rk = Object.values(kk.achievements).map((kk => {
        var Rk;
        return null !== (Rk = Ek(kk)) && void 0 !== Rk ? Rk : Number.NaN
      }));
      return Rk.length > 0 && !Number.isNaN(Rk[0]) && Rk.every((kk => kk === Rk[0])) ? Rk[0] : null
    }

    function bk(kk) {
      if (void 0 === kk.retiresAt) return null;
      const Rk = void 0 === kk.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(kk.addedAt);
      return Math.max(Rk, Date.parse(kk.retiresAt) - Uk)
    }

    function Bk(kk, Rk, jk, rk) {
      let {
        definition: Qk,
        unlockedAt: Tk
      } = jk;
      const ck = null === Tk ? Gk(Qk, rk) : null,
        yk = null === ck ? null : Ak(ck, rk);
      if (null !== yk) return (0, wk.q)(kk, Rk, yk);
      if (!(0, Yk.X)(Qk, rk)) return null;
      const Uk = bk(Qk);
      return null === Uk ? kk("achievements:limitedTime") : kk("achievements:limitedTimeOn", {
        date: (0, wk.h)(Rk, Uk)
      })
    }

    function Ik(kk, Rk, jk) {
      const rk = Object.keys(Rk.achievements).filter((kk => (0, Yk.X)(Rk.achievements[kk], jk))).map((jk => (0, Tk.h)(kk, Rk, jk))).filter((kk => null !== kk.unlockedAt)),
        wk = Object.keys(Rk.counters).map((kk => ({
          counter: kk,
          ids: (0, Yk.D)(Rk, kk)
        })));
      return (0, Qk.f)(rk, wk)
    }

    function dk(kk, Rk) {
      const jk = [],
        rk = [];
      for (const Yk of kk.shown.sets) {
        const wk = Ik(kk, Yk, Rk);
        0 !== wk.length && ((0, Qk.u)(Yk, Rk) ? jk.push(...wk) : rk.push({
          set: Yk,
          badges: wk
        }))
      }
      return jk.length > 0 ? [{
        set: null,
        badges: jk
      }, ...rk] : rk
    }

    function lk(kk) {
      const [Rk, jk] = (0, rk.useState)(Date.now);
      let Qk = Number.POSITIVE_INFINITY;
      for (const rk of kk)
        for (const kk of Object.values(rk.achievements)) {
          const jk = (0, Yk.X)(kk, Rk) ? null : Ck(kk);
          Qk = Math.min(Qk, null !== jk && void 0 !== jk ? jk : Number.POSITIVE_INFINITY)
        }
      return (0, rk.useEffect)((() => {
        if (Qk === Number.POSITIVE_INFINITY) return;
        const kk = setTimeout((() => {
          jk(Date.now())
        }), Math.min(ck, Qk - Rk));
        return () => {
          clearTimeout(kk)
        }
      }), [Rk, Qk]), Rk
    }
  },
  44390: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Gk,
      e: () => qk,
      g: () => bk,
      h: () => Ek,
      l: () => Dk,
      o: () => Ik,
      p: () => Lk,
      t: () => Sk,
      u: () => dk,
      w: () => Kk
    });
    var rk = jk(163),
      Yk = jk(4490),
      Qk = jk(4484),
      wk = jk(38636),
      Tk = jk(44326),
      ck = jk(41436),
      yk = jk(4470);
    const Uk = new Map;

    function Ak(kk) {
      let Rk = Uk.get(kk);
      if (!Rk) {
        Rk = new Map;
        for (const jk of (0, Yk.O)(kk)) jk.ids.forEach(((kk, rk) => {
          Rk.set(kk, {
            index: rk + 1,
            count: jk.ids.length
          })
        }));
        Uk.set(kk, Rk)
      }
      return Rk
    }

    function Ck(kk, Rk) {
      var jk;
      const rk = null === (jk = Rk.progress) || void 0 === jk ? void 0 : jk.counter;
      return kk.scope === Yk.V && void 0 !== rk && Yk.s.includes(rk)
    }

    function Ek(kk, Rk, jk) {
      var Tk, ck, yk, Uk;
      const Ek = Rk.achievements[jk],
        Gk = (0, Qk.g)(Rk.scope, jk),
        Lk = Object.hasOwn(kk.unlocks, Gk) ? kk.unlocks[Gk] : null,
        Dk = kk.unclaimed.includes(Gk),
        bk = null !== (Tk = null === (ck = Ek.progress) || void 0 === ck ? void 0 : ck.target) && void 0 !== Tk ? Tk : 0,
        Bk = Ek.progress && (0, Qk.g)(Rk.scope, Ek.progress.counter),
        Ik = Bk && Object.hasOwn(kk.counters, Bk) ? kk.counters[Bk] : 0,
        dk = void 0 !== kk.otherPlayer,
        lk = !dk && null === Lk && void 0 !== Ek.progress && bk > 1;
      return {
        key: Gk,
        scope: Rk.scope,
        id: jk,
        definition: Ek,
        difficulty: (0, Yk.C)(Ek),
        xp: (0, Yk.S)(Ek),
        unlockedAt: Lk,
        undated: dk && null !== Lk,
        toClaim: Dk,
        claimableHere: Dk && wk.f.isClaimableIn(Gk, kk.rewardScopes),
        reward: wk.f.getReward(Gk),
        progress: lk ? {
          value: Math.min(Ik, bk),
          target: bk
        } : null,
        tier: null !== (yk = Ak(Rk).get(jk)) && void 0 !== yk ? yk : null,
        hidden: null === Lk && !0 === Ek.secret,
        meta: Ck(Rk, Ek),
        progressLimit: (0, Yk.E)(Rk, Ek),
        companion: null === Lk ? null : null !== (Uk = (0, rk.b)(kk.companions, Gk)) && void 0 !== Uk ? Uk : null,
        countsIn: (0, Yk.B)(Rk, jk),
        countsInMaxPerMinute: (0, Yk.H)(Rk, Ek)
      }
    }

    function Gk(kk, Rk, jk) {
      var Yk, Qk;
      const yk = (0, rk.h)();
      for (const rk of Rk.achUnlocked) yk[rk] = 0;
      return {
        hasRecord: !0,
        releasedScopes: jk,
        shown: (0, Tk.b)(wk.f, jk).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: yk,
        claims: yk,
        counters: (0, rk.h)(),
        xp: null !== (Yk = kk.achXp) && void 0 !== Yk ? Yk : 0,
        level: (0, ck.k)(null !== (Qk = kk.achXp) && void 0 !== Qk ? Qk : 0),
        unclaimed: [],
        claimable: [],
        showcase: kk.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, rk.h)(),
        otherPlayer: {
          secrets: Rk.achSecrets
        }
      }
    }

    function Lk(kk, Rk) {
      var jk, Yk, Qk;
      return null !== (jk = (0, rk.b)(null !== (Yk = null === (Qk = kk.otherPlayer) || void 0 === Qk ? void 0 : Qk.secrets) && void 0 !== Yk ? Yk : {}, Rk)) && void 0 !== jk ? jk : 0
    }

    function Dk(kk) {
      const Rk = new Map;
      for (const {
          definition: rk
        }
        of kk) {
        var jk;
        if (rk.hint) Rk.set(rk.hint, (null !== (jk = Rk.get(rk.hint)) && void 0 !== jk ? jk : 0) + 1)
      }
      return [...Rk]
    }

    function bk(kk, Rk) {
      const jk = (0, Qk.i)(Rk),
        rk = jk && kk.shown.getAchievementSet(jk.scope);
      return rk && Object.hasOwn(rk.achievements, jk.name) ? Ek(kk, rk, jk.name) : null
    }

    function Bk(kk, Rk) {
      return (0, yk.d)(Rk) || Object.hasOwn(kk.unlocks, Rk)
    }

    function Ik(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(Rk.achievements).map((jk => Ek(kk, Rk, jk))).filter((Rk => Bk(kk, Rk.key) && (!(0, Yk.X)(Rk.definition, jk) || null !== Rk.unlockedAt)))
    }

    function dk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        rk = 0,
        wk = 0,
        Tk = 0;
      const ck = [];
      for (const yk of (0, Yk.T)(Rk, jk)) {
        const jk = (0, Qk.g)(Rk.scope, yk);
        if (!Bk(kk, jk)) continue;
        ck.push(yk);
        const Uk = (0, Yk.S)(Rk.achievements[yk]);
        Tk += Uk, Object.hasOwn(kk.unlocks, jk) && (rk++, wk += Object.hasOwn(kk.claims, jk) ? Uk : 0)
      }
      return rk = Math.min(ck.length, rk + Lk(kk, Rk.scope)), {
        scope: Rk.scope,
        unlocked: rk,
        total: ck.length,
        toClaim: kk.unclaimed.filter((kk => {
          const jk = (0, Qk.i)(kk);
          return (null === jk || void 0 === jk ? void 0 : jk.scope) === Rk.scope && ck.includes(jk.name)
        })).length,
        earnedXp: wk,
        totalXp: Tk,
        fraction: 0 === ck.length ? 0 : rk / ck.length,
        mastered: ck.length > 0 && rk === ck.length
      }
    }

    function lk(kk) {
      return null === kk.progress ? 0 : kk.progress.value / kk.progress.target
    }

    function Sk(kk) {
      return null === kk.unlockedAt && !kk.hidden && !(0, Yk.X)(kk.definition) && null !== kk.progress && kk.progress.value > 0
    }

    function qk(kk, Rk) {
      return lk(Rk) - lk(kk) || kk.xp - Rk.xp
    }
    const nk = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function Kk(kk) {
      let Rk = kk,
        jk = "";
      for (const [rk, Yk] of nk)
        for (; Rk >= rk;) jk += Yk, Rk -= rk;
      return jk
    }
  },
  41837: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => lk,
      c: () => Lk,
      e: () => Sk
    });
    var rk = jk(76),
      Yk = jk(2241),
      Qk = jk.n(Yk),
      wk = jk(761),
      Tk = jk(776),
      ck = jk(2421),
      yk = jk(2015),
      Uk = jk(2260),
      Ak = jk(2253),
      Ck = jk(1454);
    const Ek = new(Qk())({
        ttl: 6e4,
        max: 100
      }),
      Gk = new Set;

    function Lk() {
      Ek.clear();
      for (const kk of Gk) kk()
    }

    function Dk(kk) {
      var Rk, jk, rk;
      return `${null!==(Rk=kk.playerUrlId)&&void 0!==Rk?Rk:""}|${null!==(jk=kk.playerLowerCaseName)&&void 0!==jk?jk:""}|${null!==(rk=kk.achScope)&&void 0!==rk?rk:""}|${!0===kk.achAll}`
    }
    const bk = new Set([420, 435]),
      Bk = new WeakSet;
    const Ik = 1500;

    function dk(kk, Rk) {
      const jk = Dk(Rk),
        rk = Ek.get(jk);
      if ((null === rk || void 0 === rk ? void 0 : rk.userContext) === kk) return rk.response;
      const Yk = async function(kk, Rk) {
        try {
          return await kk()
        } catch (rk) {
          var jk;
          if (!(rk instanceof wk.d) || 429 !== rk.httpCode) throw rk;
          if (await (0, Tk.F)((0, Uk.j)(Math.max(Ik, null !== (jk = rk.retryAfterMs) && void 0 !== jk ? jk : 0))), !Rk()) throw Bk.add(rk), rk;
          return kk()
        }
      }((() => yk.d.makeSocialApiRequest("/social/get-player-achievements", kk, Rk)), (() => {
        var kk;
        return (null === (kk = Ek.get(jk)) || void 0 === kk ? void 0 : kk.response) === Yk
      })).then((kk => function(kk) {
        var Rk, jk;
        return null === kk.achView ? kk : {
          ...kk,
          achReleasedScopes: null !== (Rk = kk.achReleasedScopes) && void 0 !== Rk ? Rk : [],
          achOwnAll: null !== (jk = kk.achOwnAll) && void 0 !== jk ? jk : null
        }
      }(kk)));
      return Ek.set(jk, {
        userContext: kk,
        response: Yk
      }), Yk.catch((kk => {
        var Rk;
        ! function(kk) {
          kk instanceof wk.d && bk.has(kk.httpCode) || kk instanceof Error && Bk.has(kk) || (0, ck.reportClientError)("uncaught", kk, `achievements_${(0,Ak.l)(kk)}`)
        }(kk), (null === (Rk = Ek.get(jk)) || void 0 === Rk ? void 0 : Rk.response) === Yk && Ek.delete(jk)
      })), Yk
    }

    function lk(kk) {
      return kk.urlId ? {
        playerUrlId: kk.urlId
      } : {
        playerLowerCaseName: kk.name.toLowerCase()
      }
    }

    function Sk(kk) {
      const {
        userContext: Rk,
        isUserContextUpdating: jk
      } = (0, Ck.d)(), Yk = null === kk || void 0 === kk ? void 0 : kk.playerUrlId, Qk = null === kk || void 0 === kk ? void 0 : kk.playerLowerCaseName, wk = null === kk || void 0 === kk ? void 0 : kk.achScope, Tk = null === kk || void 0 === kk ? void 0 : kk.achAll, ck = kk && Dk(kk), [yk, Uk] = (0, rk.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [Ak, Ek] = (0, rk.useState)(0);
      return (0, rk.useEffect)((() => {
        const kk = () => {
          Ek((kk => kk + 1))
        };
        return Gk.add(kk), () => {
          Gk.delete(kk)
        }
      }), []), (0, rk.useEffect)((() => {
        if (null === ck || jk) return;
        let kk = !0;
        return Uk((kk => kk.key === ck && kk.userContext === Rk && "loaded" === kk.state.status ? kk : {
          key: ck,
          userContext: Rk,
          state: {
            status: "loading"
          }
        })), dk(Rk, {
          playerUrlId: Yk,
          playerLowerCaseName: Qk,
          achScope: wk,
          achAll: Tk
        }).then((jk => {
          kk && Uk({
            key: ck,
            userContext: Rk,
            state: {
              status: "loaded",
              response: jk
            }
          })
        })).catch((jk => {
          console.error("Failed to load player achievements", jk), kk && Uk({
            key: ck,
            userContext: Rk,
            state: {
              status: "failed"
            }
          })
        })), () => {
          kk = !1
        }
      }), [ck, jk, Rk, Ak]), yk.key === ck ? yk.state : {
        status: "loading"
      }
    }
  },
  42400: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk,
      g: () => rk,
      k: () => Tk
    });
    const rk = "Plugin|Achievements",
      Yk = 8,
      Qk = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function wk(kk) {
      return "object" === typeof kk && null !== kk && !Array.isArray(kk)
    }

    function Tk(kk) {
      return wk(kk) && Qk.includes(kk.achKind) ? kk : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  44370: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);