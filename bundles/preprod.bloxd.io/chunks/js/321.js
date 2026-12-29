export const id = 321;
export const ids = [320, 321];
export const modules = {
  45184: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Gk,
      f: () => ik
    });
    var Xk = Ck(4981),
      Sk = Ck(1510),
      Tk = Ck(42769),
      wk = Ck(1402);

    function ik(kk) {
      return `AchievementDifficulty-${kk}`
    }

    function Gk(kk) {
      let {
        difficulty: ek,
        labelShown: Ck = !0
      } = kk;
      const {
        t: Gk
      } = (0, Sk.D)(), Vk = Xk.e.indexOf(ek) + 1;
      return (0, wk.jsxs)("span", {
        className: `AchievementDifficultyPips ${ik(ek)}`,
        children: [(0, wk.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: Xk.e.map(((kk, ek) => (0, wk.jsx)("span", {
            className: ek < Vk ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, kk)))
        }), (0, wk.jsx)("span", {
          className: Ck ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, Tk.o)(Gk, ek)
        })]
      })
    }
  },
  45172: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ik
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(1510),
      wk = Ck(1402);

    function ik(kk) {
      let {
        value: ek,
        target: Ck,
        compact: Xk = !1
      } = kk;
      const {
        t: ik,
        selectedLanguage: Gk
      } = (0, Tk.D)(), Vk = ik("achievements:progress", {
        value: ek.toLocaleString(Gk.code),
        target: Ck.toLocaleString(Gk.code)
      });
      return (0, wk.jsxs)("div", {
        className: Sk()("AchievementProgress", {
          Compact: Xk
        }),
        children: [(0, wk.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Ck,
          "aria-valuenow": ek,
          "aria-valuetext": Vk,
          children: (0, wk.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*ek/Ck)}%`
            }
          })
        }), (0, wk.jsx)("span", {
          className: "AchievementProgressLabel",
          children: Vk
        })]
      })
    }
  },
  45210: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Vk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(1510),
      wk = Ck(1917),
      ik = Ck(42769),
      Gk = Ck(1402);

    function Vk(kk) {
      let {
        rarity: ek,
        className: Ck
      } = kk;
      const {
        t: Xk,
        selectedLanguage: Vk
      } = (0, Tk.D)();
      return (0, Gk.jsxs)("span", {
        className: Sk()("AchievementRarityLabel", `AchievementRarity-${ek.tier}`, Ck),
        children: [(0, Gk.jsx)(wk.c, {
          name: "gem"
        }), (0, ik.t)(Xk, Vk.code, ek)]
      })
    }
  },
  45195: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => Qk,
      C: () => Yk,
      d: () => Kk,
      h: () => dk,
      k: () => Pk,
      o: () => ik,
      s: () => uk,
      u: () => xk,
      v: () => ck,
      y: () => Jk,
      z: () => Vk
    });
    var Xk = Ck(4981),
      Sk = Ck(45159),
      Tk = Ck(45202);

    function wk(kk) {
      var ek, Ck;
      const Xk = kk.filter((kk => null !== kk.unlockedAt)),
        Sk = null !== (ek = Xk.at(-1)) && void 0 !== ek ? ek : kk[0],
        Tk = null !== (Ck = kk.slice(null === Sk.unlockedAt ? 0 : kk.indexOf(Sk) + 1).find((kk => null === kk.unlockedAt))) && void 0 !== Ck ? Ck : null,
        wk = Xk.filter((kk => kk.toClaim));
      return {
        key: kk[0].key,
        tiers: kk,
        face: Sk,
        next: Tk,
        toClaim: wk
      }
    }

    function ik(kk) {
      if (0 === kk.toClaim.length) return null;
      const ek = kk.toClaim.filter((kk => kk.claimableHere)),
        Ck = ek.length > 0 ? ek : kk.toClaim;
      let Xk = 0;
      for (const Sk of Ck) Xk += Sk.xp;
      return {
        keys: ek.map((kk => kk.key)),
        xp: Xk,
        rewards: (0, Sk.k)(Ck.map((kk => kk.reward))),
        here: ek.length > 0
      }
    }

    function Gk(kk) {
      let ek = null;
      for (const Ck of kk.toClaim) Ck.claimableHere && (null === ek || Ck.unlockedAt > ek) && (ek = Ck.unlockedAt);
      return ek
    }

    function Vk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return dk((0, Tk.q)(kk, ek, Ck).filter((kk => !(0, Xk.lb)(kk.definition, Ck))), (0, Xk.ab)(ek))
    }

    function Yk(kk, ek) {
      return (0, Xk.fb)(kk, ek).length > 0
    }

    function dk(kk, ek) {
      const Ck = new Map(kk.map((kk => [kk.id, kk]))),
        Xk = new Map;
      for (const Tk of ek) {
        const kk = Tk.ids.flatMap((kk => {
          var ek;
          return null !== (ek = Ck.get(kk)) && void 0 !== ek ? ek : []
        }));
        for (const ek of Tk.ids) Xk.set(ek, kk)
      }
      const Sk = [];
      for (const Tk of kk) {
        const kk = Xk.get(Tk.id);
        kk ? kk[0] === Tk && Sk.push(wk(kk)) : Sk.push(wk([Tk]))
      }
      return Sk
    }

    function uk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const Ck = kk.scopes.filter((kk => kk !== Xk.ib)),
        Sk = kk => {
          if (kk.scope === Xk.ib) return Ck.length;
          const ek = Ck.indexOf(kk.scope);
          return -1 === ek ? Ck.length + 1 : ek
        };
      return kk.shown.sets.filter((kk => Yk(kk, ek))).sort(((kk, ek) => Sk(kk) - Sk(ek)))
    }

    function Kk(kk, ek) {
      return kk.tiers.some((kk => kk.key === ek))
    }

    function Qk(kk, ek) {
      var Ck;
      return null !== (Ck = kk.tiers.find((kk => kk.key === ek))) && void 0 !== Ck ? Ck : kk.face
    }

    function Jk(kk, ek) {
      return kk.tiers.filter((kk => kk !== ek))
    }

    function Pk(kk, ek) {
      var Ck;
      return null !== (Ck = kk.find((kk => Kk(kk, ek)))) && void 0 !== Ck ? Ck : null
    }

    function xk(kk) {
      var ek, Ck;
      let Xk = null;
      for (const wk of kk) {
        var Sk;
        const {
          next: kk
        } = wk;
        if (!kk || !(0, Tk.t)(kk)) continue;
        const ek = null === (Sk = Xk) || void 0 === Sk ? void 0 : Sk.next;
        (!ek || (0, Tk.f)(kk, ek) < 0) && (Xk = wk)
      }
      return null !== (ek = null === (Ck = Xk) || void 0 === Ck ? void 0 : Ck.key) && void 0 !== ek ? ek : null
    }

    function ck(kk, ek) {
      var Ck, Xk, Sk, wk, ik;
      let Vk = null;
      for (const Tk of ek) {
        const kk = Gk(Tk);
        null !== kk && (null === Vk || kk > Vk.at) && (Vk = {
          key: Tk.key,
          at: kk
        })
      }
      if (Vk) return Vk.key;
      const Yk = null === (Ck = ek[0]) || void 0 === Ck ? void 0 : Ck.face.scope,
        dk = void 0 !== Yk && kk.scopes.includes(Yk) ? xk(ek) : null;
      if (null !== dk) return dk;
      const uk = null !== (Xk = null !== (Sk = null !== (wk = ek.find((kk => {
        let {
          next: ek
        } = kk;
        return null !== ek && (0, Tk.t)(ek)
      }))) && void 0 !== wk ? wk : ek.find((kk => {
        let {
          next: ek
        } = kk;
        return null !== ek && !ek.hidden
      }))) && void 0 !== Sk ? Sk : ek.find((kk => {
        let {
          next: ek
        } = kk;
        return null !== ek
      }))) && void 0 !== Xk ? Xk : ek[0];
      return null !== (ik = null === uk || void 0 === uk ? void 0 : uk.key) && void 0 !== ik ? ik : null
    }
  },
  45151: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => dk,
      f: () => Vk,
      i: () => Kk
    });
    var Xk = Ck(62),
      Sk = Ck(45155);

    function Tk(kk) {
      let {
        achRarities: ek
      } = kk;
      return new Map(Object.entries(ek).map((kk => {
        let [ek, {
          achPercent: Ck,
          achTier: Xk
        }] = kk;
        return [ek, {
          percent: Ck,
          tier: Xk
        }]
      })))
    }
    var wk = Ck(2058),
      ik = Ck(1420),
      Gk = Ck(21);

    function Vk() {
      const [kk, ek] = (0, Xk.useState)((() => Sk.achievementClientState.getSnapshot()));
      return (0, Xk.useEffect)((() => (ek(Sk.achievementClientState.getSnapshot()), Sk.achievementClientState.subscribe((() => {
        ek(Sk.achievementClientState.getSnapshot())
      })))), []), kk
    }
    const Yk = new class {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = kk, this.now = ek, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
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
          this.mocked || this.set(Tk(kk))
        }), (kk => {
          console.error("Failed to load achievement rarities", kk)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(kk) {
        this.mocked = !0, this.set(Tk(kk))
      }
      set(kk) {
        this.rarities = kk;
        for (const ek of this.listeners) ek()
      }
    }((async () => wk.c.makeSocialApiRequest("/social/get-achievement-rarity", await ik.userContextManager.getCurrentUserContext())));

    function dk() {
      const [kk, ek] = (0, Xk.useState)((() => Yk.get()));
      return (0, Xk.useEffect)((() => (Yk.load(), ek(Yk.get()), Yk.subscribe((() => {
        ek(Yk.get())
      })))), []), kk
    }
    const uk = (0, Xk.createContext)(null);

    function Kk() {
      const kk = (0, Xk.useContext)(uk),
        {
          gameState: ek
        } = (0, Gk.r)(["gameState"]),
        {
          hasRecord: Ck
        } = Vk();
      return null !== kk && void 0 !== kk ? kk : "inGame" === ek && Ck
    }
  },
  45188: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => dk,
      h: () => Jk,
      j: () => yk,
      l: () => ck,
      o: () => xk,
      p: () => Pk,
      q: () => Uk
    });
    var Xk = Ck(62),
      Sk = Ck(4981),
      Tk = Ck(45195),
      wk = Ck(42769),
      ik = Ck(45202);
    const Gk = 6e4,
      Vk = 60 * Gk,
      Yk = 24 * Vk;

    function dk(kk, ek) {
      const Ck = kk - ek;
      return Ck <= 0 ? null : Ck >= Yk ? {
        unit: "days",
        count: Math.floor(Ck / Yk)
      } : Ck >= Vk ? {
        unit: "hours",
        count: Math.floor(Ck / Vk)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(Ck / Gk))
      }
    }

    function uk(kk) {
      let {
        retiresAt: ek
      } = kk;
      return void 0 === ek ? null : Date.parse(ek)
    }

    function Kk(kk) {
      return kk.hidesCountdown ? null : uk(kk)
    }

    function Qk(kk, ek) {
      return (0, Sk.lb)(kk, ek) ? null : Kk(kk)
    }

    function Jk(kk, ek) {
      let Ck = null;
      for (const Xk of kk.tiers) {
        const kk = null === Xk.unlockedAt ? Qk(Xk.definition, ek) : null;
        null !== kk && (null === Ck || kk < Ck) && (Ck = kk)
      }
      return Ck
    }

    function Pk(kk) {
      const ek = Object.values(kk.achievements).map((kk => {
        var ek;
        return null !== (ek = Kk(kk)) && void 0 !== ek ? ek : Number.NaN
      }));
      return ek.length > 0 && !Number.isNaN(ek[0]) && ek.every((kk => kk === ek[0])) ? ek[0] : null
    }

    function xk(kk) {
      if (void 0 === kk.retiresAt) return null;
      const ek = void 0 === kk.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(kk.addedAt);
      return Math.max(ek, Date.parse(kk.retiresAt) - Yk)
    }

    function ck(kk, ek, Ck, Xk) {
      let {
        definition: Tk,
        unlockedAt: ik
      } = Ck;
      const Gk = null === ik ? Qk(Tk, Xk) : null,
        Vk = null === Gk ? null : dk(Gk, Xk);
      if (null !== Vk) return (0, wk.p)(kk, ek, Vk);
      if (!(0, Sk.lb)(Tk, Xk)) return null;
      const Yk = xk(Tk);
      return null === Yk ? kk("achievements:limitedTime") : kk("achievements:limitedTimeOn", {
        date: (0, wk.h)(ek, Yk)
      })
    }

    function Ak(kk, ek, Ck) {
      const Xk = Object.keys(ek.achievements).filter((kk => (0, Sk.lb)(ek.achievements[kk], Ck))).map((Ck => (0, ik.l)(kk, ek, Ck))).filter((kk => null !== kk.unlockedAt)),
        wk = Object.keys(ek.counters).map((kk => ({
          counter: kk,
          ids: (0, Sk.P)(ek, kk)
        })));
      return (0, Tk.h)(Xk, wk)
    }

    function yk(kk, ek) {
      const Ck = [],
        Xk = [];
      for (const Sk of kk.shown.sets) {
        const wk = Ak(kk, Sk, ek);
        0 !== wk.length && ((0, Tk.C)(Sk, ek) ? Ck.push(...wk) : Xk.push({
          set: Sk,
          badges: wk
        }))
      }
      return Ck.length > 0 ? [{
        set: null,
        badges: Ck
      }, ...Xk] : Xk
    }

    function Uk(kk) {
      const [ek, Ck] = (0, Xk.useState)(Date.now);
      let Tk = Number.POSITIVE_INFINITY;
      for (const Xk of kk)
        for (const kk of Object.values(Xk.achievements)) {
          const Ck = (0, Sk.lb)(kk, ek) ? null : uk(kk);
          Tk = Math.min(Tk, null !== Ck && void 0 !== Ck ? Ck : Number.POSITIVE_INFINITY)
        }
      return (0, Xk.useEffect)((() => {
        if (Tk === Number.POSITIVE_INFINITY) return;
        const kk = setTimeout((() => {
          Ck(Date.now())
        }), Math.min(Gk, Tk - ek));
        return () => {
          clearTimeout(kk)
        }
      }), [ek, Tk]), ek
    }
  },
  45202: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => nk,
      d: () => Qk,
      f: () => lk,
      i: () => xk,
      l: () => Kk,
      p: () => Pk,
      q: () => Ak,
      s: () => Jk,
      t: () => Rk,
      w: () => yk
    });
    var Xk = Ck(145),
      Sk = Ck(4981),
      Tk = Ck(4974),
      wk = Ck(42752),
      ik = Ck(45130),
      Gk = Ck(42333),
      Vk = Ck(4962);
    const Yk = new Map;

    function dk(kk) {
      let ek = Yk.get(kk);
      if (!ek) {
        ek = new Map;
        for (const Ck of (0, Sk.ab)(kk)) Ck.ids.forEach(((kk, Xk) => {
          ek.set(kk, {
            index: Xk + 1,
            count: Ck.ids.length
          })
        }));
        Yk.set(kk, ek)
      }
      return ek
    }

    function uk(kk, ek) {
      var Ck;
      const Xk = null === (Ck = ek.progress) || void 0 === Ck ? void 0 : Ck.counter;
      return kk.scope === Sk.ib && void 0 !== Xk && Sk.C.includes(Xk)
    }

    function Kk(kk, ek, Ck) {
      var ik, Gk, Vk, Yk;
      const Kk = ek.achievements[Ck],
        Qk = (0, Tk.h)(ek.scope, Ck),
        Jk = Object.hasOwn(kk.unlocks, Qk) ? kk.unlocks[Qk] : null,
        Pk = kk.unclaimed.includes(Qk),
        xk = null !== (ik = null === (Gk = Kk.progress) || void 0 === Gk ? void 0 : Gk.target) && void 0 !== ik ? ik : 0,
        ck = Kk.progress && (0, Tk.h)(ek.scope, Kk.progress.counter),
        Ak = ck && Object.hasOwn(kk.counters, ck) ? kk.counters[ck] : 0,
        yk = void 0 !== kk.otherPlayer,
        Uk = !yk && null === Jk && void 0 !== Kk.progress && xk > 1;
      return {
        key: Qk,
        scope: ek.scope,
        id: Ck,
        definition: Kk,
        difficulty: (0, Sk.L)(Kk),
        xp: (0, Sk.bb)(Kk),
        unlockedAt: Jk,
        undated: yk && null !== Jk,
        toClaim: Pk,
        claimableHere: Pk && wk.g.isClaimableIn(Qk, kk.rewardScopes),
        reward: wk.g.getReward(Qk),
        progress: Uk ? {
          value: Math.min(Ak, xk),
          target: xk
        } : null,
        tier: null !== (Vk = dk(ek).get(Ck)) && void 0 !== Vk ? Vk : null,
        hidden: null === Jk && !0 === Kk.secret,
        meta: uk(ek, Kk),
        progressLimit: (0, Sk.S)(ek, Kk),
        companion: null === Jk ? null : null !== (Yk = (0, Xk.e)(kk.companions, Qk)) && void 0 !== Yk ? Yk : null,
        countsIn: (0, Sk.I)(ek, Ck),
        countsInMaxPerMinute: (0, Sk.V)(ek, Kk)
      }
    }

    function Qk(kk, ek, Ck) {
      var Sk, Tk;
      const Vk = (0, Xk.j)();
      for (const Xk of ek.achUnlocked) Vk[Xk] = 0;
      return {
        hasRecord: !0,
        releasedScopes: Ck,
        shown: (0, ik.c)(wk.g, Ck).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: Vk,
        claims: Vk,
        counters: (0, Xk.j)(),
        xp: null !== (Sk = kk.achXp) && void 0 !== Sk ? Sk : 0,
        level: (0, Gk.o)(null !== (Tk = kk.achXp) && void 0 !== Tk ? Tk : 0),
        unclaimed: [],
        claimable: [],
        showcase: kk.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, Xk.j)(),
        otherPlayer: {
          secrets: ek.achSecrets
        }
      }
    }

    function Jk(kk, ek) {
      var Ck, Sk, Tk;
      return null !== (Ck = (0, Xk.e)(null !== (Sk = null === (Tk = kk.otherPlayer) || void 0 === Tk ? void 0 : Tk.secrets) && void 0 !== Sk ? Sk : {}, ek)) && void 0 !== Ck ? Ck : 0
    }

    function Pk(kk) {
      const ek = new Map;
      for (const {
          definition: Xk
        }
        of kk) {
        var Ck;
        if (Xk.hint) ek.set(Xk.hint, (null !== (Ck = ek.get(Xk.hint)) && void 0 !== Ck ? Ck : 0) + 1)
      }
      return [...ek]
    }

    function xk(kk, ek) {
      const Ck = (0, Tk.m)(ek),
        Xk = Ck && kk.shown.getAchievementSet(Ck.scope);
      return Xk && Object.hasOwn(Xk.achievements, Ck.name) ? Kk(kk, Xk, Ck.name) : null
    }

    function ck(kk, ek) {
      return (0, Vk.e)(ek) || Object.hasOwn(kk.unlocks, ek)
    }

    function Ak(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(ek.achievements).map((Ck => Kk(kk, ek, Ck))).filter((ek => ck(kk, ek.key) && (!(0, Sk.lb)(ek.definition, Ck) || null !== ek.unlockedAt)))
    }

    function yk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        Xk = 0,
        wk = 0,
        ik = 0;
      const Gk = [];
      for (const Vk of (0, Sk.fb)(ek, Ck)) {
        const Ck = (0, Tk.h)(ek.scope, Vk);
        if (!ck(kk, Ck)) continue;
        Gk.push(Vk);
        const Yk = (0, Sk.bb)(ek.achievements[Vk]);
        ik += Yk, Object.hasOwn(kk.unlocks, Ck) && (Xk++, wk += Object.hasOwn(kk.claims, Ck) ? Yk : 0)
      }
      return Xk = Math.min(Gk.length, Xk + Jk(kk, ek.scope)), {
        scope: ek.scope,
        unlocked: Xk,
        total: Gk.length,
        toClaim: kk.unclaimed.filter((kk => {
          const Ck = (0, Tk.m)(kk);
          return (null === Ck || void 0 === Ck ? void 0 : Ck.scope) === ek.scope && Gk.includes(Ck.name)
        })).length,
        earnedXp: wk,
        totalXp: ik,
        fraction: 0 === Gk.length ? 0 : Xk / Gk.length,
        mastered: Gk.length > 0 && Xk === Gk.length
      }
    }

    function Uk(kk) {
      return null === kk.progress ? 0 : kk.progress.value / kk.progress.target
    }

    function Rk(kk) {
      return null === kk.unlockedAt && !kk.hidden && !(0, Sk.lb)(kk.definition) && null !== kk.progress && kk.progress.value > 0
    }

    function lk(kk, ek) {
      return Uk(ek) - Uk(kk) || kk.xp - ek.xp
    }
    const pk = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function nk(kk) {
      let ek = kk,
        Ck = "";
      for (const [Xk, Sk] of pk)
        for (; ek >= Xk;) Ck += Sk, ek -= Xk;
      return Ck
    }
  },
  42782: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      getPlayerAchievementsRequest: () => Uk,
      invalidatePlayerAchievements: () => Jk,
      prefetchPlayerAchievements: () => Rk,
      usePlayerAchievements: () => lk
    });
    var Xk = Ck(62),
      Sk = Ck(2317),
      Tk = Ck.n(Sk),
      wk = Ck(417),
      ik = Ck(435),
      Gk = Ck(2534),
      Vk = Ck(2058),
      Yk = Ck(2341),
      dk = Ck(2334),
      uk = Ck(1414);
    const Kk = new(Tk())({
        ttl: 6e4,
        max: 100
      }),
      Qk = new Set;

    function Jk() {
      Kk.clear();
      for (const kk of Qk) kk()
    }

    function Pk(kk) {
      var ek, Ck, Xk;
      return `${null!==(ek=kk.playerUrlId)&&void 0!==ek?ek:""}|${null!==(Ck=kk.playerLowerCaseName)&&void 0!==Ck?Ck:""}|${null!==(Xk=kk.achScope)&&void 0!==Xk?Xk:""}|${!0===kk.achAll}`
    }
    const xk = new Set([420, 435]),
      ck = new WeakSet;
    const Ak = 1500;

    function yk(kk, ek) {
      const Ck = Pk(ek),
        Xk = Kk.get(Ck);
      if ((null === Xk || void 0 === Xk ? void 0 : Xk.userContext) === kk) return Xk.response;
      const Sk = async function(kk, ek) {
        try {
          return await kk()
        } catch (Xk) {
          var Ck;
          if (!(Xk instanceof wk.b) || 429 !== Xk.httpCode) throw Xk;
          if (await (0, ik.P)((0, Yk.h)(Math.max(Ak, null !== (Ck = Xk.retryAfterMs) && void 0 !== Ck ? Ck : 0))), !ek()) throw ck.add(Xk), Xk;
          return kk()
        }
      }((() => Vk.c.makeSocialApiRequest("/social/get-player-achievements", kk, ek)), (() => {
        var kk;
        return (null === (kk = Kk.get(Ck)) || void 0 === kk ? void 0 : kk.response) === Sk
      })).then((kk => function(kk) {
        var ek, Ck;
        return null === kk.achView ? kk : {
          ...kk,
          achReleasedScopes: null !== (ek = kk.achReleasedScopes) && void 0 !== ek ? ek : [],
          achOwnAll: null !== (Ck = kk.achOwnAll) && void 0 !== Ck ? Ck : null
        }
      }(kk)));
      return Kk.set(Ck, {
        userContext: kk,
        response: Sk
      }), Sk.catch((kk => {
        var ek;
        ! function(kk) {
          kk instanceof wk.b && xk.has(kk.httpCode) || kk instanceof Error && ck.has(kk) || (0, Gk.reportClientError)("uncaught", kk, `achievements_${(0,dk.g)(kk)}`)
        }(kk), (null === (ek = Kk.get(Ck)) || void 0 === ek ? void 0 : ek.response) === Sk && Kk.delete(Ck)
      })), Sk
    }

    function Uk(kk) {
      return kk.urlId ? {
        playerUrlId: kk.urlId
      } : {
        playerLowerCaseName: kk.name.toLowerCase()
      }
    }

    function Rk(kk, ek) {
      yk(kk, Uk(ek))
    }

    function lk(kk) {
      const {
        userContext: ek,
        isUserContextUpdating: Ck
      } = (0, uk.b)(), Sk = null === kk || void 0 === kk ? void 0 : kk.playerUrlId, Tk = null === kk || void 0 === kk ? void 0 : kk.playerLowerCaseName, wk = null === kk || void 0 === kk ? void 0 : kk.achScope, ik = null === kk || void 0 === kk ? void 0 : kk.achAll, Gk = kk && Pk(kk), [Vk, Yk] = (0, Xk.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [dk, Kk] = (0, Xk.useState)(0);
      return (0, Xk.useEffect)((() => {
        const kk = () => {
          Kk((kk => kk + 1))
        };
        return Qk.add(kk), () => {
          Qk.delete(kk)
        }
      }), []), (0, Xk.useEffect)((() => {
        if (null === Gk || Ck) return;
        let kk = !0;
        return Yk((kk => kk.key === Gk && kk.userContext === ek && "loaded" === kk.state.status ? kk : {
          key: Gk,
          userContext: ek,
          state: {
            status: "loading"
          }
        })), yk(ek, {
          playerUrlId: Sk,
          playerLowerCaseName: Tk,
          achScope: wk,
          achAll: ik
        }).then((Ck => {
          kk && Yk({
            key: Gk,
            userContext: ek,
            state: {
              status: "loaded",
              response: Ck
            }
          })
        })).catch((Ck => {
          console.error("Failed to load player achievements", Ck), kk && Yk({
            key: Gk,
            userContext: ek,
            state: {
              status: "failed"
            }
          })
        })), () => {
          kk = !1
        }
      }), [Gk, Ck, ek, dk]), Vk.key === Gk ? Vk.state : {
        status: "loading"
      }
    }
  },
  43201: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Sk,
      d: () => Xk,
      e: () => ik
    });
    const Xk = "Plugin|Achievements",
      Sk = 8,
      Tk = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function wk(kk) {
      return "object" === typeof kk && null !== kk && !Array.isArray(kk)
    }

    function ik(kk) {
      return wk(kk) && Tk.includes(kk.achKind) ? kk : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  45176: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);