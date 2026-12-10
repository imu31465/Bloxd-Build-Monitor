export const id = 293;
export const ids = [293];
export const modules = {
  42374: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Rr,
      d: () => dr
    });
    var mr = or(4129),
      xr = or(1329),
      Vr = or(40026),
      Zr = or(1425);

    function dr(rr) {
      return `AchievementDifficulty-${rr}`
    }

    function Rr(rr) {
      let {
        difficulty: Wr,
        labelShown: or = !0
      } = rr;
      const {
        t: Rr
      } = (0, xr.v)(), gr = mr.e.indexOf(Wr) + 1;
      return (0, Zr.jsxs)("span", {
        className: `AchievementDifficultyPips ${dr(Wr)}`,
        children: [(0, Zr.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: mr.e.map(((rr, Wr) => (0, Zr.jsx)("span", {
            className: Wr < gr ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, rr)))
        }), (0, Zr.jsx)("span", {
          className: or ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, Vr.j)(Rr, Wr)
        })]
      })
    }
  },
  42388: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => dr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(1329),
      Zr = or(1425);

    function dr(rr) {
      let {
        value: Wr,
        target: or,
        compact: mr = !1
      } = rr;
      const {
        t: dr,
        selectedLanguage: Rr
      } = (0, Vr.v)(), gr = dr("achievements:progress", {
        value: Wr.toLocaleString(Rr.code),
        target: or.toLocaleString(Rr.code)
      });
      return (0, Zr.jsxs)("div", {
        className: xr()("AchievementProgress", {
          Compact: mr
        }),
        children: [(0, Zr.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": or,
          "aria-valuenow": Wr,
          "aria-valuetext": gr,
          children: (0, Zr.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*Wr/or)}%`
            }
          })
        }), (0, Zr.jsx)("span", {
          className: "AchievementProgressLabel",
          children: gr
        })]
      })
    }
  },
  42397: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => gr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(1329),
      Zr = or(1644),
      dr = or(40026),
      Rr = or(1425);

    function gr(rr) {
      let {
        rarity: Wr,
        className: or
      } = rr;
      const {
        t: mr,
        selectedLanguage: gr
      } = (0, Vr.v)();
      return (0, Rr.jsxs)("span", {
        className: xr()("AchievementRarityLabel", `AchievementRarity-${Wr.tier}`, or),
        children: [(0, Rr.jsx)(Zr.e, {
          name: "gem"
        }), (0, dr.n)(mr, gr.code, Wr)]
      })
    }
  },
  42358: (rr, Wr, or) => {
    or.d(Wr, {
      B: () => Br,
      E: () => Xr,
      c: () => Er,
      g: () => nr,
      k: () => Ur,
      m: () => dr,
      n: () => Sr,
      q: () => zr,
      u: () => Dr,
      v: () => Nr,
      z: () => gr
    });
    var mr = or(4129),
      xr = or(42317),
      Vr = or(42362);

    function Zr(rr) {
      var Wr, or;
      const mr = rr.filter((rr => null !== rr.unlockedAt)),
        xr = null !== (Wr = mr.at(-1)) && void 0 !== Wr ? Wr : rr[0],
        Vr = null !== (or = rr.slice(null === xr.unlockedAt ? 0 : rr.indexOf(xr) + 1).find((rr => null === rr.unlockedAt))) && void 0 !== or ? or : null,
        Zr = mr.filter((rr => rr.toClaim));
      return {
        key: rr[0].key,
        tiers: rr,
        face: xr,
        next: Vr,
        toClaim: Zr
      }
    }

    function dr(rr) {
      if (0 === rr.toClaim.length) return null;
      const Wr = rr.toClaim.filter((rr => rr.claimableHere)),
        or = Wr.length > 0 ? Wr : rr.toClaim;
      let mr = 0;
      for (const xr of or) mr += xr.xp;
      return {
        keys: Wr.map((rr => rr.key)),
        xp: mr,
        rewards: (0, xr.h)(or.map((rr => rr.reward))),
        here: Wr.length > 0
      }
    }

    function Rr(rr) {
      let Wr = null;
      for (const or of rr.toClaim) or.claimableHere && (null === Wr || or.unlockedAt > Wr) && (Wr = or.unlockedAt);
      return Wr
    }

    function gr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return nr((0, Vr.t)(rr, Wr, or).filter((rr => !(0, mr.ob)(rr.definition, or))), (0, mr.eb)(Wr))
    }

    function Xr(rr, Wr) {
      return (0, mr.jb)(rr, Wr).length > 0
    }

    function nr(rr, Wr) {
      const or = new Map(rr.map((rr => [rr.id, rr]))),
        mr = new Map;
      for (const Vr of Wr) {
        const rr = Vr.ids.flatMap((rr => {
          var Wr;
          return null !== (Wr = or.get(rr)) && void 0 !== Wr ? Wr : []
        }));
        for (const Wr of Vr.ids) mr.set(Wr, rr)
      }
      const xr = [];
      for (const Vr of rr) {
        const rr = mr.get(Vr.id);
        rr ? rr[0] === Vr && xr.push(Zr(rr)) : xr.push(Zr([Vr]))
      }
      return xr
    }

    function Sr(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const or = rr.scopes.filter((rr => rr !== mr.lb)),
        xr = rr => {
          if (rr.scope === mr.lb) return or.length;
          const Wr = or.indexOf(rr.scope);
          return -1 === Wr ? or.length + 1 : Wr
        };
      return rr.shown.sets.filter((rr => Xr(rr, Wr))).sort(((rr, Wr) => xr(rr) - xr(Wr)))
    }

    function Er(rr, Wr) {
      return rr.tiers.some((rr => rr.key === Wr))
    }

    function Br(rr, Wr) {
      var or;
      return null !== (or = rr.tiers.find((rr => rr.key === Wr))) && void 0 !== or ? or : rr.face
    }

    function Nr(rr, Wr) {
      return rr.tiers.filter((rr => rr !== Wr))
    }

    function Ur(rr, Wr) {
      var or;
      return null !== (or = rr.find((rr => Er(rr, Wr)))) && void 0 !== or ? or : null
    }

    function zr(rr) {
      var Wr, or;
      let mr = null;
      for (const Zr of rr) {
        var xr;
        const {
          next: rr
        } = Zr;
        if (!rr || !(0, Vr.v)(rr)) continue;
        const Wr = null === (xr = mr) || void 0 === xr ? void 0 : xr.next;
        (!Wr || (0, Vr.h)(rr, Wr) < 0) && (mr = Zr)
      }
      return null !== (Wr = null === (or = mr) || void 0 === or ? void 0 : or.key) && void 0 !== Wr ? Wr : null
    }

    function Dr(rr, Wr) {
      var or, mr, xr, Zr, dr;
      let gr = null;
      for (const Vr of Wr) {
        const rr = Rr(Vr);
        null !== rr && (null === gr || rr > gr.at) && (gr = {
          key: Vr.key,
          at: rr
        })
      }
      if (gr) return gr.key;
      const Xr = null === (or = Wr[0]) || void 0 === or ? void 0 : or.face.scope,
        nr = void 0 !== Xr && rr.scopes.includes(Xr) ? zr(Wr) : null;
      if (null !== nr) return nr;
      const Sr = null !== (mr = null !== (xr = null !== (Zr = Wr.find((rr => {
        let {
          next: Wr
        } = rr;
        return null !== Wr && (0, Vr.v)(Wr)
      }))) && void 0 !== Zr ? Zr : Wr.find((rr => {
        let {
          next: Wr
        } = rr;
        return null !== Wr && !Wr.hidden
      }))) && void 0 !== xr ? xr : Wr.find((rr => {
        let {
          next: Wr
        } = rr;
        return null !== Wr
      }))) && void 0 !== mr ? mr : Wr[0];
      return null !== (dr = null === Sr || void 0 === Sr ? void 0 : Sr.key) && void 0 !== dr ? dr : null
    }
  },
  42345: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => nr,
      f: () => gr,
      g: () => Er
    });
    var mr = or(68),
      xr = or(42313);

    function Vr(rr) {
      let {
        achRarities: Wr
      } = rr;
      return new Map(Object.entries(Wr).map((rr => {
        let [Wr, {
          achPercent: or,
          achTier: mr
        }] = rr;
        return [Wr, {
          percent: or,
          tier: mr
        }]
      })))
    }
    var Zr = or(1793),
      dr = or(1270),
      Rr = or(20);

    function gr() {
      const [rr, Wr] = (0, mr.useState)((() => xr.achievementClientState.getSnapshot()));
      return (0, mr.useEffect)((() => (Wr(xr.achievementClientState.getSnapshot()), xr.achievementClientState.subscribe((() => {
        Wr(xr.achievementClientState.getSnapshot())
      })))), []), rr
    }
    const Xr = new class {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = rr, this.now = Wr, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      load() {
        const rr = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && rr - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = rr, this.fetchRarities().then((rr => {
          this.mocked || this.set(Vr(rr))
        }), (rr => {
          console.error("Failed to load achievement rarities", rr)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(rr) {
        this.mocked = !0, this.set(Vr(rr))
      }
      set(rr) {
        this.rarities = rr;
        for (const Wr of this.listeners) Wr()
      }
    }((async () => Zr.e.makeSocialApiRequest("/social/get-achievement-rarity", await dr.userContextManager.getCurrentUserContext())));

    function nr() {
      const [rr, Wr] = (0, mr.useState)((() => Xr.get()));
      return (0, mr.useEffect)((() => (Xr.load(), Wr(Xr.get()), Xr.subscribe((() => {
        Wr(Xr.get())
      })))), []), rr
    }
    const Sr = (0, mr.createContext)(null);

    function Er() {
      const rr = (0, mr.useContext)(Sr),
        {
          gameState: Wr
        } = (0, Rr.s)(["gameState"]),
        {
          hasRecord: or
        } = gr();
      return null !== rr && void 0 !== rr ? rr : "inGame" === Wr && or
    }
  },
  42381: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => nr,
      c: () => Nr,
      f: () => Kr,
      j: () => Dr,
      l: () => zr,
      o: () => Ur,
      s: () => Lr
    });
    var mr = or(68),
      xr = or(4129),
      Vr = or(42358),
      Zr = or(40026),
      dr = or(42362);
    const Rr = 6e4,
      gr = 60 * Rr,
      Xr = 24 * gr;

    function nr(rr, Wr) {
      const or = rr - Wr;
      return or <= 0 ? null : or >= Xr ? {
        unit: "days",
        count: Math.floor(or / Xr)
      } : or >= gr ? {
        unit: "hours",
        count: Math.floor(or / gr)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(or / Rr))
      }
    }

    function Sr(rr) {
      let {
        retiresAt: Wr
      } = rr;
      return void 0 === Wr ? null : Date.parse(Wr)
    }

    function Er(rr) {
      return rr.hidesCountdown ? null : Sr(rr)
    }

    function Br(rr, Wr) {
      return (0, xr.ob)(rr, Wr) ? null : Er(rr)
    }

    function Nr(rr, Wr) {
      let or = null;
      for (const mr of rr.tiers) {
        const rr = null === mr.unlockedAt ? Br(mr.definition, Wr) : null;
        null !== rr && (null === or || rr < or) && (or = rr)
      }
      return or
    }

    function Ur(rr) {
      const Wr = Object.values(rr.achievements).map((rr => {
        var Wr;
        return null !== (Wr = Er(rr)) && void 0 !== Wr ? Wr : Number.NaN
      }));
      return Wr.length > 0 && !Number.isNaN(Wr[0]) && Wr.every((rr => rr === Wr[0])) ? Wr[0] : null
    }

    function zr(rr) {
      if (void 0 === rr.retiresAt) return null;
      const Wr = void 0 === rr.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(rr.addedAt);
      return Math.max(Wr, Date.parse(rr.retiresAt) - Xr)
    }

    function Dr(rr, Wr, or, mr) {
      let {
        definition: Vr,
        unlockedAt: dr
      } = or;
      const Rr = null === dr ? Br(Vr, mr) : null,
        gr = null === Rr ? null : nr(Rr, mr);
      if (null !== gr) return (0, Zr.l)(rr, Wr, gr);
      if (!(0, xr.ob)(Vr, mr)) return null;
      const Xr = zr(Vr);
      return null === Xr ? rr("achievements:limitedTime") : rr("achievements:limitedTimeOn", {
        date: (0, Zr.e)(Wr, Xr)
      })
    }

    function pr(rr, Wr, or) {
      const mr = Object.keys(Wr.achievements).filter((rr => (0, xr.ob)(Wr.achievements[rr], or))).map((or => (0, dr.p)(rr, Wr, or))).filter((rr => null !== rr.unlockedAt)),
        Zr = Object.keys(Wr.counters).map((rr => ({
          counter: rr,
          ids: (0, xr.T)(Wr, rr)
        })));
      return (0, Vr.g)(mr, Zr)
    }

    function Kr(rr, Wr) {
      const or = [],
        mr = [];
      for (const xr of rr.shown.sets) {
        const Zr = pr(rr, xr, Wr);
        0 !== Zr.length && ((0, Vr.E)(xr, Wr) ? or.push(...Zr) : mr.push({
          set: xr,
          badges: Zr
        }))
      }
      return or.length > 0 ? [{
        set: null,
        badges: or
      }, ...mr] : mr
    }

    function Lr(rr) {
      const [Wr, or] = (0, mr.useState)(Date.now);
      let Vr = Number.POSITIVE_INFINITY;
      for (const mr of rr)
        for (const rr of Object.values(mr.achievements)) {
          const or = (0, xr.ob)(rr, Wr) ? null : Sr(rr);
          Vr = Math.min(Vr, null !== or && void 0 !== or ? or : Number.POSITIVE_INFINITY)
        }
      return (0, mr.useEffect)((() => {
        if (Vr === Number.POSITIVE_INFINITY) return;
        const rr = setTimeout((() => {
          or(Date.now())
        }), Math.min(Rr, Vr - Wr));
        return () => {
          clearTimeout(rr)
        }
      }), [Wr, Vr]), Wr
    }
  },
  42362: (rr, Wr, or) => {
    or.d(Wr, {
      D: () => ar,
      d: () => Br,
      h: () => Qr,
      l: () => zr,
      p: () => Er,
      q: () => Ur,
      t: () => pr,
      u: () => Nr,
      v: () => lr,
      z: () => Kr
    });
    var mr = or(128),
      xr = or(4129),
      Vr = or(4122),
      Zr = or(40019),
      dr = or(42324),
      Rr = or(40043),
      gr = or(4115);
    const Xr = new Map;

    function nr(rr) {
      let Wr = Xr.get(rr);
      if (!Wr) {
        Wr = new Map;
        for (const or of (0, xr.eb)(rr)) or.ids.forEach(((rr, mr) => {
          Wr.set(rr, {
            index: mr + 1,
            count: or.ids.length
          })
        }));
        Xr.set(rr, Wr)
      }
      return Wr
    }

    function Sr(rr, Wr) {
      var or;
      const mr = null === (or = Wr.progress) || void 0 === or ? void 0 : or.counter;
      return rr.scope === xr.lb && void 0 !== mr && xr.B.includes(mr)
    }

    function Er(rr, Wr, or) {
      var dr, Rr, gr, Xr;
      const Er = Wr.achievements[or],
        Br = (0, Vr.f)(Wr.scope, or),
        Nr = Object.hasOwn(rr.unlocks, Br) ? rr.unlocks[Br] : null,
        Ur = null !== Nr && !Object.hasOwn(rr.claims, Br),
        zr = null !== (dr = null === (Rr = Er.progress) || void 0 === Rr ? void 0 : Rr.target) && void 0 !== dr ? dr : 0,
        Dr = Er.progress && (0, Vr.f)(Wr.scope, Er.progress.counter),
        pr = Dr && Object.hasOwn(rr.counters, Dr) ? rr.counters[Dr] : 0,
        Kr = void 0 !== rr.otherPlayer,
        Lr = !Kr && null === Nr && void 0 !== Er.progress && zr > 1;
      return {
        key: Br,
        scope: Wr.scope,
        id: or,
        definition: Er,
        difficulty: (0, xr.P)(Er),
        xp: (0, xr.ib)(Er),
        unlockedAt: Nr,
        undated: Kr && null !== Nr,
        toClaim: Ur,
        claimableHere: Ur && Zr.h.isClaimableIn(Br, rr.rewardScopes),
        reward: Zr.h.getReward(Br),
        progress: Lr ? {
          value: Math.min(pr, zr),
          target: zr
        } : null,
        tier: null !== (gr = nr(Wr).get(or)) && void 0 !== gr ? gr : null,
        hidden: null === Nr && !0 === Er.secret,
        meta: Sr(Wr, Er),
        progressLimit: (0, xr.X)(Wr, Er),
        companion: null === Nr ? null : null !== (Xr = (0, mr.d)(rr.companions, Br)) && void 0 !== Xr ? Xr : null,
        countsIn: (0, xr.L)(Wr, or),
        countsInMaxPerMinute: (0, xr.Z)(Wr, Er)
      }
    }

    function Br(rr, Wr, or) {
      var xr, Vr;
      const gr = (0, mr.j)();
      for (const mr of Wr.achUnlocked) gr[mr] = 0;
      return {
        hasRecord: !0,
        releasedScopes: or,
        shown: (0, dr.c)(Zr.h, or).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: gr,
        claims: gr,
        counters: (0, mr.j)(),
        xp: null !== (xr = rr.achXp) && void 0 !== xr ? xr : 0,
        level: (0, Rr.g)(null !== (Vr = rr.achXp) && void 0 !== Vr ? Vr : 0),
        unclaimed: [],
        claimable: [],
        showcase: rr.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, mr.j)(),
        otherPlayer: {
          secrets: Wr.achSecrets
        }
      }
    }

    function Nr(rr, Wr) {
      var or, xr, Vr;
      return null !== (or = (0, mr.d)(null !== (xr = null === (Vr = rr.otherPlayer) || void 0 === Vr ? void 0 : Vr.secrets) && void 0 !== xr ? xr : {}, Wr)) && void 0 !== or ? or : 0
    }

    function Ur(rr) {
      const Wr = new Map;
      for (const {
          definition: mr
        }
        of rr) {
        var or;
        if (mr.hint) Wr.set(mr.hint, (null !== (or = Wr.get(mr.hint)) && void 0 !== or ? or : 0) + 1)
      }
      return [...Wr]
    }

    function zr(rr, Wr) {
      const or = (0, Vr.k)(Wr),
        mr = or && rr.shown.getAchievementSet(or.scope);
      return mr && Object.hasOwn(mr.achievements, or.name) ? Er(rr, mr, or.name) : null
    }

    function Dr(rr, Wr) {
      return (0, gr.i)(Wr) || Object.hasOwn(rr.unlocks, Wr)
    }

    function pr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(Wr.achievements).map((or => Er(rr, Wr, or))).filter((Wr => Dr(rr, Wr.key) && (!(0, xr.ob)(Wr.definition, or) || null !== Wr.unlockedAt)))
    }

    function Kr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        mr = 0,
        Zr = 0,
        dr = 0;
      const Rr = [];
      for (const gr of (0, xr.jb)(Wr, or)) {
        const or = (0, Vr.f)(Wr.scope, gr);
        if (!Dr(rr, or)) continue;
        Rr.push(gr);
        const Xr = (0, xr.ib)(Wr.achievements[gr]);
        dr += Xr, Object.hasOwn(rr.unlocks, or) && (mr++, Zr += Object.hasOwn(rr.claims, or) ? Xr : 0)
      }
      return mr = Math.min(Rr.length, mr + Nr(rr, Wr.scope)), {
        scope: Wr.scope,
        unlocked: mr,
        total: Rr.length,
        toClaim: rr.unclaimed.filter((rr => {
          const or = (0, Vr.k)(rr);
          return (null === or || void 0 === or ? void 0 : or.scope) === Wr.scope && Rr.includes(or.name)
        })).length,
        earnedXp: Zr,
        totalXp: dr,
        fraction: 0 === Rr.length ? 0 : mr / Rr.length,
        mastered: Rr.length > 0 && mr === Rr.length
      }
    }

    function Lr(rr) {
      return null === rr.progress ? 0 : rr.progress.value / rr.progress.target
    }

    function lr(rr) {
      return null === rr.unlockedAt && !rr.hidden && !(0, xr.ob)(rr.definition) && null !== rr.progress && rr.progress.value > 0
    }

    function Qr(rr, Wr) {
      return Lr(Wr) - Lr(rr) || rr.xp - Wr.xp
    }
    const Fr = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function ar(rr) {
      let Wr = rr,
        or = "";
      for (const [mr, xr] of Fr)
        for (; Wr >= mr;) or += xr, Wr -= mr;
      return or
    }
  },
  40646: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => xr,
      i: () => mr,
      k: () => dr
    });
    const mr = "Plugin|Achievements",
      xr = 8,
      Vr = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function Zr(rr) {
      return "object" === typeof rr && null !== rr && !Array.isArray(rr)
    }

    function dr(rr) {
      return Zr(rr) && Vr.includes(rr.achKind) ? rr : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  42408: () => {}
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);