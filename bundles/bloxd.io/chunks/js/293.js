export const id = 293;
export const ids = [293];
export const modules = {
  42334: (ff, tf, If) => {
    If.d(tf, {
      e: () => af,
      g: () => Ef
    });
    var bf = If(4147),
      ef = If(1379),
      Lf = If(40035),
      nf = If(1474);

    function Ef(ff) {
      return `AchievementDifficulty-${ff}`
    }

    function af(ff) {
      let {
        difficulty: tf,
        labelShown: If = !0
      } = ff;
      const {
        t: af
      } = (0, ef.B)(), df = bf.h.indexOf(tf) + 1;
      return (0, nf.jsxs)("span", {
        className: `AchievementDifficultyPips ${Ef(tf)}`,
        children: [(0, nf.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: bf.h.map(((ff, tf) => (0, nf.jsx)("span", {
            className: tf < df ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, ff)))
        }), (0, nf.jsx)("span", {
          className: If ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, Lf.j)(af, tf)
        })]
      })
    }
  },
  42354: (ff, tf, If) => {
    If.d(tf, {
      b: () => Ef
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(1379),
      nf = If(1474);

    function Ef(ff) {
      let {
        value: tf,
        target: If,
        compact: bf = !1
      } = ff;
      const {
        t: Ef,
        selectedLanguage: af
      } = (0, Lf.B)(), df = Ef("achievements:progress", {
        value: tf.toLocaleString(af.code),
        target: If.toLocaleString(af.code)
      });
      return (0, nf.jsxs)("div", {
        className: ef()("AchievementProgress", {
          Compact: bf
        }),
        children: [(0, nf.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": If,
          "aria-valuenow": tf,
          "aria-valuetext": df,
          children: (0, nf.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*tf/If)}%`
            }
          })
        }), (0, nf.jsx)("span", {
          className: "AchievementProgressLabel",
          children: df
        })]
      })
    }
  },
  42358: (ff, tf, If) => {
    If.d(tf, {
      d: () => df
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(1379),
      nf = If(1686),
      Ef = If(40035),
      af = If(1474);

    function df(ff) {
      let {
        rarity: tf,
        className: If
      } = ff;
      const {
        t: bf,
        selectedLanguage: df
      } = (0, Lf.B)();
      return (0, af.jsxs)("span", {
        className: ef()("AchievementRarityLabel", `AchievementRarity-${tf.tier}`, If),
        children: [(0, af.jsx)(nf.b, {
          name: "gem"
        }), (0, Ef.s)(bf, df.code, tf)]
      })
    }
  },
  42319: (ff, tf, If) => {
    If.d(tf, {
      C: () => df,
      E: () => Xf,
      I: () => sf,
      e: () => uf,
      h: () => Df,
      k: () => Cf,
      o: () => Ef,
      p: () => zf,
      s: () => wf,
      v: () => Uf,
      z: () => of
    });
    var bf = If(4147),
      ef = If(42282),
      Lf = If(42328);

    function nf(ff) {
      var tf, If;
      const bf = ff.filter((ff => null !== ff.unlockedAt)),
        ef = null !== (tf = bf.at(-1)) && void 0 !== tf ? tf : ff[0],
        Lf = null !== (If = ff.slice(null === ef.unlockedAt ? 0 : ff.indexOf(ef) + 1).find((ff => null === ff.unlockedAt))) && void 0 !== If ? If : null,
        nf = bf.filter((ff => ff.toClaim));
      return {
        key: ff[0].key,
        tiers: ff,
        face: ef,
        next: Lf,
        toClaim: nf
      }
    }

    function Ef(ff) {
      if (0 === ff.toClaim.length) return null;
      const tf = ff.toClaim.filter((ff => ff.claimableHere)),
        If = tf.length > 0 ? tf : ff.toClaim;
      let bf = 0;
      for (const ef of If) bf += ef.xp;
      return {
        keys: tf.map((ff => ff.key)),
        xp: bf,
        rewards: (0, ef.k)(If.map((ff => ff.reward))),
        here: tf.length > 0
      }
    }

    function af(ff) {
      let tf = null;
      for (const If of ff.toClaim) If.claimableHere && (null === tf || If.unlockedAt > tf) && (tf = If.unlockedAt);
      return tf
    }

    function df(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Df((0, Lf.l)(ff, tf, If).filter((ff => !(0, bf.fb)(ff.definition, If))), (0, bf.Z)(tf))
    }

    function sf(ff, tf) {
      return (0, bf.ab)(ff, tf).length > 0
    }

    function Df(ff, tf) {
      const If = new Map(ff.map((ff => [ff.id, ff]))),
        bf = new Map;
      for (const Lf of tf) {
        const ff = Lf.ids.flatMap((ff => {
          var tf;
          return null !== (tf = If.get(ff)) && void 0 !== tf ? tf : []
        }));
        for (const tf of Lf.ids) bf.set(tf, ff)
      }
      const ef = [];
      for (const Lf of ff) {
        const ff = bf.get(Lf.id);
        ff ? ff[0] === Lf && ef.push(nf(ff)) : ef.push(nf([Lf]))
      }
      return ef
    }

    function zf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const If = ff.scopes.filter((ff => ff !== bf.bb)),
        ef = ff => {
          if (ff.scope === bf.bb) return If.length;
          const tf = If.indexOf(ff.scope);
          return -1 === tf ? If.length + 1 : tf
        };
      return ff.shown.sets.filter((ff => sf(ff, tf))).sort(((ff, tf) => ef(ff) - ef(tf)))
    }

    function uf(ff, tf) {
      return ff.tiers.some((ff => ff.key === tf))
    }

    function Xf(ff, tf) {
      var If;
      return null !== (If = ff.tiers.find((ff => ff.key === tf))) && void 0 !== If ? If : ff.face
    }

    function of(ff, tf) {
      return ff.tiers.filter((ff => ff !== tf))
    }

    function Cf(ff, tf) {
      var If;
      return null !== (If = ff.find((ff => uf(ff, tf)))) && void 0 !== If ? If : null
    }

    function wf(ff) {
      var tf, If;
      let bf = null;
      for (const nf of ff) {
        var ef;
        const {
          next: ff
        } = nf;
        if (!ff || !(0, Lf.o)(ff)) continue;
        const tf = null === (ef = bf) || void 0 === ef ? void 0 : ef.next;
        (!tf || (0, Lf.f)(ff, tf) < 0) && (bf = nf)
      }
      return null !== (tf = null === (If = bf) || void 0 === If ? void 0 : If.key) && void 0 !== tf ? tf : null
    }

    function Uf(ff, tf) {
      var If, bf, ef, nf, Ef;
      let df = null;
      for (const Lf of tf) {
        const ff = af(Lf);
        null !== ff && (null === df || ff > df.at) && (df = {
          key: Lf.key,
          at: ff
        })
      }
      if (df) return df.key;
      const sf = null === (If = tf[0]) || void 0 === If ? void 0 : If.face.scope,
        Df = void 0 !== sf && ff.scopes.includes(sf) ? wf(tf) : null;
      if (null !== Df) return Df;
      const zf = null !== (bf = null !== (ef = null !== (nf = tf.find((ff => {
        let {
          next: tf
        } = ff;
        return null !== tf && (0, Lf.o)(tf)
      }))) && void 0 !== nf ? nf : tf.find((ff => {
        let {
          next: tf
        } = ff;
        return null !== tf && !tf.hidden
      }))) && void 0 !== ef ? ef : tf.find((ff => {
        let {
          next: tf
        } = ff;
        return null !== tf
      }))) && void 0 !== bf ? bf : tf[0];
      return null !== (Ef = null === zf || void 0 === zf ? void 0 : zf.key) && void 0 !== Ef ? Ef : null
    }
  },
  42309: (ff, tf, If) => {
    If.d(tf, {
      b: () => Df,
      f: () => df,
      g: () => uf
    });
    var bf = If(77),
      ef = If(42280);

    function Lf(ff) {
      let {
        achRarities: tf
      } = ff;
      return new Map(Object.entries(tf).map((ff => {
        let [tf, {
          achPercent: If,
          achTier: bf
        }] = ff;
        return [tf, {
          percent: If,
          tier: bf
        }]
      })))
    }
    var nf = If(1827),
      Ef = If(1303),
      af = If(22);

    function df() {
      const [ff, tf] = (0, bf.useState)((() => ef.achievementClientState.getSnapshot()));
      return (0, bf.useEffect)((() => (tf(ef.achievementClientState.getSnapshot()), ef.achievementClientState.subscribe((() => {
        tf(ef.achievementClientState.getSnapshot())
      })))), []), ff
    }
    const sf = new class {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = ff, this.now = tf, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
      load() {
        const ff = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && ff - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = ff, this.fetchRarities().then((ff => {
          this.mocked || this.set(Lf(ff))
        }), (ff => {
          console.error("Failed to load achievement rarities", ff)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(ff) {
        this.mocked = !0, this.set(Lf(ff))
      }
      set(ff) {
        this.rarities = ff;
        for (const tf of this.listeners) tf()
      }
    }((async () => nf.d.makeSocialApiRequest("/social/get-achievement-rarity", await Ef.userContextManager.getCurrentUserContext())));

    function Df() {
      const [ff, tf] = (0, bf.useState)((() => sf.get()));
      return (0, bf.useEffect)((() => (sf.load(), tf(sf.get()), sf.subscribe((() => {
        tf(sf.get())
      })))), []), ff
    }
    const zf = (0, bf.createContext)(null);

    function uf() {
      const ff = (0, bf.useContext)(zf),
        {
          gameState: tf
        } = (0, af.m)(["gameState"]),
        {
          hasRecord: If
        } = df();
      return null !== ff && void 0 !== ff ? ff : "inGame" === tf && If
    }
  },
  42346: (ff, tf, If) => {
    If.d(tf, {
      b: () => Df,
      e: () => of,
      f: () => rf,
      j: () => Uf,
      n: () => wf,
      q: () => Cf,
      s: () => Tf
    });
    var bf = If(77),
      ef = If(4147),
      Lf = If(42319),
      nf = If(40035),
      Ef = If(42328);
    const af = 6e4,
      df = 60 * af,
      sf = 24 * df;

    function Df(ff, tf) {
      const If = ff - tf;
      return If <= 0 ? null : If >= sf ? {
        unit: "days",
        count: Math.floor(If / sf)
      } : If >= df ? {
        unit: "hours",
        count: Math.floor(If / df)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(If / af))
      }
    }

    function zf(ff) {
      let {
        retiresAt: tf
      } = ff;
      return void 0 === tf ? null : Date.parse(tf)
    }

    function uf(ff) {
      return ff.hidesCountdown ? null : zf(ff)
    }

    function Xf(ff, tf) {
      return (0, ef.fb)(ff, tf) ? null : uf(ff)
    }

    function of(ff, tf) {
      let If = null;
      for (const bf of ff.tiers) {
        const ff = null === bf.unlockedAt ? Xf(bf.definition, tf) : null;
        null !== ff && (null === If || ff < If) && (If = ff)
      }
      return If
    }

    function Cf(ff) {
      const tf = Object.values(ff.achievements).map((ff => {
        var tf;
        return null !== (tf = uf(ff)) && void 0 !== tf ? tf : Number.NaN
      }));
      return tf.length > 0 && !Number.isNaN(tf[0]) && tf.every((ff => ff === tf[0])) ? tf[0] : null
    }

    function wf(ff) {
      if (void 0 === ff.retiresAt) return null;
      const tf = void 0 === ff.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(ff.addedAt);
      return Math.max(tf, Date.parse(ff.retiresAt) - sf)
    }

    function Uf(ff, tf, If, bf) {
      let {
        definition: Lf,
        unlockedAt: Ef
      } = If;
      const af = null === Ef ? Xf(Lf, bf) : null,
        df = null === af ? null : Df(af, bf);
      if (null !== df) return (0, nf.n)(ff, tf, df);
      if (!(0, ef.fb)(Lf, bf)) return null;
      const sf = wf(Lf);
      return null === sf ? ff("achievements:limitedTime") : ff("achievements:limitedTimeOn", {
        date: (0, nf.d)(tf, sf)
      })
    }

    function Jf(ff, tf, If) {
      const bf = Object.keys(tf.achievements).filter((ff => (0, ef.fb)(tf.achievements[ff], If))).map((If => (0, Ef.i)(ff, tf, If))).filter((ff => null !== ff.unlockedAt)),
        nf = Object.keys(tf.counters).map((ff => ({
          counter: ff,
          ids: (0, ef.Q)(tf, ff)
        })));
      return (0, Lf.h)(bf, nf)
    }

    function rf(ff, tf) {
      const If = [],
        bf = [];
      for (const ef of ff.shown.sets) {
        const nf = Jf(ff, ef, tf);
        0 !== nf.length && ((0, Lf.I)(ef, tf) ? If.push(...nf) : bf.push({
          set: ef,
          badges: nf
        }))
      }
      return If.length > 0 ? [{
        set: null,
        badges: If
      }, ...bf] : bf
    }

    function Tf(ff) {
      const [tf, If] = (0, bf.useState)(Date.now);
      let Lf = Number.POSITIVE_INFINITY;
      for (const bf of ff)
        for (const ff of Object.values(bf.achievements)) {
          const If = (0, ef.fb)(ff, tf) ? null : zf(ff);
          Lf = Math.min(Lf, null !== If && void 0 !== If ? If : Number.POSITIVE_INFINITY)
        }
      return (0, bf.useEffect)((() => {
        if (Lf === Number.POSITIVE_INFINITY) return;
        const ff = setTimeout((() => {
          If(Date.now())
        }), Math.min(af, Lf - tf));
        return () => {
          clearTimeout(ff)
        }
      }), [tf, Lf]), tf
    }
  },
  42328: (ff, tf, If) => {
    If.d(tf, {
      b: () => Xf,
      f: () => kf,
      h: () => wf,
      i: () => uf,
      k: () => Cf,
      l: () => Jf,
      m: () => of,
      o: () => Of,
      s: () => rf,
      u: () => lf
    });
    var bf = If(125),
      ef = If(4147),
      Lf = If(4145),
      nf = If(40019),
      Ef = If(42293),
      af = If(40063),
      df = If(4134);
    const sf = new Map;

    function Df(ff) {
      let tf = sf.get(ff);
      if (!tf) {
        tf = new Map;
        for (const If of (0, ef.Z)(ff)) If.ids.forEach(((ff, bf) => {
          tf.set(ff, {
            index: bf + 1,
            count: If.ids.length
          })
        }));
        sf.set(ff, tf)
      }
      return tf
    }

    function zf(ff, tf) {
      var If;
      const bf = null === (If = tf.progress) || void 0 === If ? void 0 : If.counter;
      return ff.scope === ef.bb && void 0 !== bf && ef.C.includes(bf)
    }

    function uf(ff, tf, If) {
      var Ef, af, df, sf;
      const uf = tf.achievements[If],
        Xf = (0, Lf.i)(tf.scope, If),
        of = Object.hasOwn(ff.unlocks, Xf) ? ff.unlocks[Xf] : null,
        Cf = null !== of && !Object.hasOwn(ff.claims, Xf),
        wf = null !== (Ef = null === (af = uf.progress) || void 0 === af ? void 0 : af.target) && void 0 !== Ef ? Ef : 0,
        Uf = uf.progress && (0, Lf.i)(tf.scope, uf.progress.counter),
        Jf = Uf && Object.hasOwn(ff.counters, Uf) ? ff.counters[Uf] : 0,
        rf = void 0 !== ff.otherPlayer,
        Tf = !rf && null === of && void 0 !== uf.progress && wf > 1;
      return {
        key: Xf,
        scope: tf.scope,
        id: If,
        definition: uf,
        difficulty: (0, ef.M)(uf),
        xp: (0, ef.$)(uf),
        unlockedAt: of,
        undated: rf && null !== of,
        toClaim: Cf,
        claimableHere: Cf && nf.g.isClaimableIn(Xf, ff.rewardScopes),
        reward: nf.g.getReward(Xf),
        progress: Tf ? {
          value: Math.min(Jf, wf),
          target: wf
        } : null,
        tier: null !== (df = Df(tf).get(If)) && void 0 !== df ? df : null,
        hidden: null === of && !0 === uf.secret,
        meta: zf(tf, uf),
        progressLimit: (0, ef.R)(tf, uf),
        companion: null === of ? null : null !== (sf = (0, bf.c)(ff.companions, Xf)) && void 0 !== sf ? sf : null,
        countsIn: (0, ef.I)(tf, If),
        countsInMaxPerMinute: (0, ef.T)(tf, uf)
      }
    }

    function Xf(ff, tf, If) {
      var ef, Lf;
      const df = (0, bf.j)();
      for (const bf of tf.achUnlocked) df[bf] = 0;
      return {
        hasRecord: !0,
        releasedScopes: If,
        shown: (0, Ef.d)(nf.g, If).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: df,
        claims: df,
        counters: (0, bf.j)(),
        xp: null !== (ef = ff.achXp) && void 0 !== ef ? ef : 0,
        level: (0, af.f)(null !== (Lf = ff.achXp) && void 0 !== Lf ? Lf : 0),
        unclaimed: [],
        claimable: [],
        showcase: ff.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, bf.j)(),
        otherPlayer: {
          secrets: tf.achSecrets
        }
      }
    }

    function of(ff, tf) {
      var If, ef, Lf;
      return null !== (If = (0, bf.c)(null !== (ef = null === (Lf = ff.otherPlayer) || void 0 === Lf ? void 0 : Lf.secrets) && void 0 !== ef ? ef : {}, tf)) && void 0 !== If ? If : 0
    }

    function Cf(ff) {
      const tf = new Map;
      for (const {
          definition: bf
        }
        of ff) {
        var If;
        if (bf.hint) tf.set(bf.hint, (null !== (If = tf.get(bf.hint)) && void 0 !== If ? If : 0) + 1)
      }
      return [...tf]
    }

    function wf(ff, tf) {
      const If = (0, Lf.o)(tf),
        bf = If && ff.shown.getAchievementSet(If.scope);
      return bf && Object.hasOwn(bf.achievements, If.name) ? uf(ff, bf, If.name) : null
    }

    function Uf(ff, tf) {
      return (0, df.h)(tf) || Object.hasOwn(ff.unlocks, tf)
    }

    function Jf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(tf.achievements).map((If => uf(ff, tf, If))).filter((tf => Uf(ff, tf.key) && (!(0, ef.fb)(tf.definition, If) || null !== tf.unlockedAt)))
    }

    function rf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        bf = 0,
        nf = 0,
        Ef = 0;
      const af = [];
      for (const df of (0, ef.ab)(tf, If)) {
        const If = (0, Lf.i)(tf.scope, df);
        if (!Uf(ff, If)) continue;
        af.push(df);
        const sf = (0, ef.$)(tf.achievements[df]);
        Ef += sf, Object.hasOwn(ff.unlocks, If) && (bf++, nf += Object.hasOwn(ff.claims, If) ? sf : 0)
      }
      return bf = Math.min(af.length, bf + of(ff, tf.scope)), {
        scope: tf.scope,
        unlocked: bf,
        total: af.length,
        toClaim: ff.unclaimed.filter((ff => {
          const If = (0, Lf.o)(ff);
          return (null === If || void 0 === If ? void 0 : If.scope) === tf.scope && af.includes(If.name)
        })).length,
        earnedXp: nf,
        totalXp: Ef,
        fraction: 0 === af.length ? 0 : bf / af.length,
        mastered: af.length > 0 && bf === af.length
      }
    }

    function Tf(ff) {
      return null === ff.progress ? 0 : ff.progress.value / ff.progress.target
    }

    function Of(ff) {
      return null === ff.unlockedAt && !ff.hidden && !(0, ef.fb)(ff.definition) && null !== ff.progress && ff.progress.value > 0
    }

    function kf(ff, tf) {
      return Tf(tf) - Tf(ff) || ff.xp - tf.xp
    }
    const Kf = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function lf(ff) {
      let tf = ff,
        If = "";
      for (const [bf, ef] of Kf)
        for (; tf >= bf;) If += ef, tf -= bf;
      return If
    }
  },
  40655: (ff, tf, If) => {
    If.d(tf, {
      b: () => ef,
      e: () => bf,
      g: () => Ef
    });
    const bf = "Plugin|Achievements",
      ef = 8,
      Lf = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function nf(ff) {
      return "object" === typeof ff && null !== ff && !Array.isArray(ff)
    }

    function Ef(ff) {
      return nf(ff) && Lf.includes(ff.achKind) ? ff : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  42374: () => {}
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);