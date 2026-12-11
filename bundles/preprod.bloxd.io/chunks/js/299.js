export const id = 299;
export const ids = [299];
export const modules = {
  42529: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => fx,
      f: () => ox
    });
    var Kx = Hx(4202),
      rx = Hx(1391),
      vx = Hx(40225),
      Bx = Hx(1482);

    function ox(xx) {
      return `AchievementDifficulty-${xx}`
    }

    function fx(xx) {
      let {
        difficulty: Ex,
        labelShown: Hx = !0
      } = xx;
      const {
        t: fx
      } = (0, rx.J)(), cx = Kx.d.indexOf(Ex) + 1;
      return (0, Bx.jsxs)("span", {
        className: `AchievementDifficultyPips ${ox(Ex)}`,
        children: [(0, Bx.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: Kx.d.map(((xx, Ex) => (0, Bx.jsx)("span", {
            className: Ex < cx ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, xx)))
        }), (0, Bx.jsx)("span", {
          className: Hx ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, vx.i)(fx, Ex)
        })]
      })
    }
  },
  42558: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ox
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(1391),
      Bx = Hx(1482);

    function ox(xx) {
      let {
        value: Ex,
        target: Hx,
        compact: Kx = !1
      } = xx;
      const {
        t: ox,
        selectedLanguage: fx
      } = (0, vx.J)(), cx = ox("achievements:progress", {
        value: Ex.toLocaleString(fx.code),
        target: Hx.toLocaleString(fx.code)
      });
      return (0, Bx.jsxs)("div", {
        className: rx()("AchievementProgress", {
          Compact: Kx
        }),
        children: [(0, Bx.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Hx,
          "aria-valuenow": Ex,
          "aria-valuetext": cx,
          children: (0, Bx.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*Ex/Hx)}%`
            }
          })
        }), (0, Bx.jsx)("span", {
          className: "AchievementProgressLabel",
          children: cx
        })]
      })
    }
  },
  42560: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => cx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(1391),
      Bx = Hx(1700),
      ox = Hx(40225),
      fx = Hx(1482);

    function cx(xx) {
      let {
        rarity: Ex,
        className: Hx
      } = xx;
      const {
        t: Kx,
        selectedLanguage: cx
      } = (0, vx.J)();
      return (0, fx.jsxs)("span", {
        className: rx()("AchievementRarityLabel", `AchievementRarity-${Ex.tier}`, Hx),
        children: [(0, fx.jsx)(Bx.c, {
          name: "gem"
        }), (0, ox.p)(Kx, cx.code, Ex)]
      })
    }
  },
  42513: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      C: () => Tx,
      e: () => Px,
      h: () => px,
      j: () => Yx,
      k: () => ox,
      m: () => hx,
      p: () => Sx,
      s: () => dx,
      u: () => jx,
      w: () => cx,
      y: () => Zx
    });
    var Kx = Hx(4202),
      rx = Hx(42471),
      vx = Hx(42517);

    function Bx(xx) {
      var Ex, Hx;
      const Kx = xx.filter((xx => null !== xx.unlockedAt)),
        rx = null !== (Ex = Kx.at(-1)) && void 0 !== Ex ? Ex : xx[0],
        vx = null !== (Hx = xx.slice(null === rx.unlockedAt ? 0 : xx.indexOf(rx) + 1).find((xx => null === xx.unlockedAt))) && void 0 !== Hx ? Hx : null,
        Bx = Kx.filter((xx => xx.toClaim));
      return {
        key: xx[0].key,
        tiers: xx,
        face: rx,
        next: vx,
        toClaim: Bx
      }
    }

    function ox(xx) {
      if (0 === xx.toClaim.length) return null;
      const Ex = xx.toClaim.filter((xx => xx.claimableHere)),
        Hx = Ex.length > 0 ? Ex : xx.toClaim;
      let Kx = 0;
      for (const rx of Hx) Kx += rx.xp;
      return {
        keys: Ex.map((xx => xx.key)),
        xp: Kx,
        rewards: (0, rx.h)(Hx.map((xx => xx.reward))),
        here: Ex.length > 0
      }
    }

    function fx(xx) {
      let Ex = null;
      for (const Hx of xx.toClaim) Hx.claimableHere && (null === Ex || Hx.unlockedAt > Ex) && (Ex = Hx.unlockedAt);
      return Ex
    }

    function cx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return px((0, vx.o)(xx, Ex, Hx).filter((xx => !(0, Kx.gb)(xx.definition, Hx))), (0, Kx.X)(Ex))
    }

    function Tx(xx, Ex) {
      return (0, Kx.bb)(xx, Ex).length > 0
    }

    function px(xx, Ex) {
      const Hx = new Map(xx.map((xx => [xx.id, xx]))),
        Kx = new Map;
      for (const vx of Ex) {
        const xx = vx.ids.flatMap((xx => {
          var Ex;
          return null !== (Ex = Hx.get(xx)) && void 0 !== Ex ? Ex : []
        }));
        for (const Ex of vx.ids) Kx.set(Ex, xx)
      }
      const rx = [];
      for (const vx of xx) {
        const xx = Kx.get(vx.id);
        xx ? xx[0] === vx && rx.push(Bx(xx)) : rx.push(Bx([vx]))
      }
      return rx
    }

    function hx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const Hx = xx.scopes.filter((xx => xx !== Kx.eb)),
        rx = xx => {
          if (xx.scope === Kx.eb) return Hx.length;
          const Ex = Hx.indexOf(xx.scope);
          return -1 === Ex ? Hx.length + 1 : Ex
        };
      return xx.shown.sets.filter((xx => Tx(xx, Ex))).sort(((xx, Ex) => rx(xx) - rx(Ex)))
    }

    function Px(xx, Ex) {
      return xx.tiers.some((xx => xx.key === Ex))
    }

    function Zx(xx, Ex) {
      var Hx;
      return null !== (Hx = xx.tiers.find((xx => xx.key === Ex))) && void 0 !== Hx ? Hx : xx.face
    }

    function jx(xx, Ex) {
      return xx.tiers.filter((xx => xx !== Ex))
    }

    function Yx(xx, Ex) {
      var Hx;
      return null !== (Hx = xx.find((xx => Px(xx, Ex)))) && void 0 !== Hx ? Hx : null
    }

    function Sx(xx) {
      var Ex, Hx;
      let Kx = null;
      for (const Bx of xx) {
        var rx;
        const {
          next: xx
        } = Bx;
        if (!xx || !(0, vx.v)(xx)) continue;
        const Ex = null === (rx = Kx) || void 0 === rx ? void 0 : rx.next;
        (!Ex || (0, vx.d)(xx, Ex) < 0) && (Kx = Bx)
      }
      return null !== (Ex = null === (Hx = Kx) || void 0 === Hx ? void 0 : Hx.key) && void 0 !== Ex ? Ex : null
    }

    function dx(xx, Ex) {
      var Hx, Kx, rx, Bx, ox;
      let cx = null;
      for (const vx of Ex) {
        const xx = fx(vx);
        null !== xx && (null === cx || xx > cx.at) && (cx = {
          key: vx.key,
          at: xx
        })
      }
      if (cx) return cx.key;
      const Tx = null === (Hx = Ex[0]) || void 0 === Hx ? void 0 : Hx.face.scope,
        px = void 0 !== Tx && xx.scopes.includes(Tx) ? Sx(Ex) : null;
      if (null !== px) return px;
      const hx = null !== (Kx = null !== (rx = null !== (Bx = Ex.find((xx => {
        let {
          next: Ex
        } = xx;
        return null !== Ex && (0, vx.v)(Ex)
      }))) && void 0 !== Bx ? Bx : Ex.find((xx => {
        let {
          next: Ex
        } = xx;
        return null !== Ex && !Ex.hidden
      }))) && void 0 !== rx ? rx : Ex.find((xx => {
        let {
          next: Ex
        } = xx;
        return null !== Ex
      }))) && void 0 !== Kx ? Kx : Ex[0];
      return null !== (ox = null === hx || void 0 === hx ? void 0 : hx.key) && void 0 !== ox ? ox : null
    }
  },
  42499: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => px,
      f: () => cx,
      j: () => Px
    });
    var Kx = Hx(76),
      rx = Hx(42469);

    function vx(xx) {
      let {
        achRarities: Ex
      } = xx;
      return new Map(Object.entries(Ex).map((xx => {
        let [Ex, {
          achPercent: Hx,
          achTier: Kx
        }] = xx;
        return [Ex, {
          percent: Hx,
          tier: Kx
        }]
      })))
    }
    var Bx = Hx(1834),
      ox = Hx(1331),
      fx = Hx(25);

    function cx() {
      const [xx, Ex] = (0, Kx.useState)((() => rx.achievementClientState.getSnapshot()));
      return (0, Kx.useEffect)((() => (Ex(rx.achievementClientState.getSnapshot()), rx.achievementClientState.subscribe((() => {
        Ex(rx.achievementClientState.getSnapshot())
      })))), []), xx
    }
    const Tx = new class {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = xx, this.now = Ex, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      load() {
        const xx = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && xx - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = xx, this.fetchRarities().then((xx => {
          this.mocked || this.set(vx(xx))
        }), (xx => {
          console.error("Failed to load achievement rarities", xx)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(xx) {
        this.mocked = !0, this.set(vx(xx))
      }
      set(xx) {
        this.rarities = xx;
        for (const Ex of this.listeners) Ex()
      }
    }((async () => Bx.d.makeSocialApiRequest("/social/get-achievement-rarity", await ox.userContextManager.getCurrentUserContext())));

    function px() {
      const [xx, Ex] = (0, Kx.useState)((() => Tx.get()));
      return (0, Kx.useEffect)((() => (Tx.load(), Ex(Tx.get()), Tx.subscribe((() => {
        Ex(Tx.get())
      })))), []), xx
    }
    const hx = (0, Kx.createContext)(null);

    function Px() {
      const xx = (0, Kx.useContext)(hx),
        {
          gameState: Ex
        } = (0, fx.j)(["gameState"]),
        {
          hasRecord: Hx
        } = cx();
      return null !== xx && void 0 !== xx ? xx : "inGame" === Ex && Hx
    }
  },
  42541: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => px,
      c: () => jx,
      g: () => ux,
      k: () => dx,
      m: () => Sx,
      q: () => Yx,
      r: () => ax
    });
    var Kx = Hx(76),
      rx = Hx(4202),
      vx = Hx(42513),
      Bx = Hx(40225),
      ox = Hx(42517);
    const fx = 6e4,
      cx = 60 * fx,
      Tx = 24 * cx;

    function px(xx, Ex) {
      const Hx = xx - Ex;
      return Hx <= 0 ? null : Hx >= Tx ? {
        unit: "days",
        count: Math.floor(Hx / Tx)
      } : Hx >= cx ? {
        unit: "hours",
        count: Math.floor(Hx / cx)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(Hx / fx))
      }
    }

    function hx(xx) {
      let {
        retiresAt: Ex
      } = xx;
      return void 0 === Ex ? null : Date.parse(Ex)
    }

    function Px(xx) {
      return xx.hidesCountdown ? null : hx(xx)
    }

    function Zx(xx, Ex) {
      return (0, rx.gb)(xx, Ex) ? null : Px(xx)
    }

    function jx(xx, Ex) {
      let Hx = null;
      for (const Kx of xx.tiers) {
        const xx = null === Kx.unlockedAt ? Zx(Kx.definition, Ex) : null;
        null !== xx && (null === Hx || xx < Hx) && (Hx = xx)
      }
      return Hx
    }

    function Yx(xx) {
      const Ex = Object.values(xx.achievements).map((xx => {
        var Ex;
        return null !== (Ex = Px(xx)) && void 0 !== Ex ? Ex : Number.NaN
      }));
      return Ex.length > 0 && !Number.isNaN(Ex[0]) && Ex.every((xx => xx === Ex[0])) ? Ex[0] : null
    }

    function Sx(xx) {
      if (void 0 === xx.retiresAt) return null;
      const Ex = void 0 === xx.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(xx.addedAt);
      return Math.max(Ex, Date.parse(xx.retiresAt) - Tx)
    }

    function dx(xx, Ex, Hx, Kx) {
      let {
        definition: vx,
        unlockedAt: ox
      } = Hx;
      const fx = null === ox ? Zx(vx, Kx) : null,
        cx = null === fx ? null : px(fx, Kx);
      if (null !== cx) return (0, Bx.m)(xx, Ex, cx);
      if (!(0, rx.gb)(vx, Kx)) return null;
      const Tx = Sx(vx);
      return null === Tx ? xx("achievements:limitedTime") : xx("achievements:limitedTimeOn", {
        date: (0, Bx.d)(Ex, Tx)
      })
    }

    function Gx(xx, Ex, Hx) {
      const Kx = Object.keys(Ex.achievements).filter((xx => (0, rx.gb)(Ex.achievements[xx], Hx))).map((Hx => (0, ox.h)(xx, Ex, Hx))).filter((xx => null !== xx.unlockedAt)),
        Bx = Object.keys(Ex.counters).map((xx => ({
          counter: xx,
          ids: (0, rx.M)(Ex, xx)
        })));
      return (0, vx.h)(Kx, Bx)
    }

    function ux(xx, Ex) {
      const Hx = [],
        Kx = [];
      for (const rx of xx.shown.sets) {
        const Bx = Gx(xx, rx, Ex);
        0 !== Bx.length && ((0, vx.C)(rx, Ex) ? Hx.push(...Bx) : Kx.push({
          set: rx,
          badges: Bx
        }))
      }
      return Hx.length > 0 ? [{
        set: null,
        badges: Hx
      }, ...Kx] : Kx
    }

    function ax(xx) {
      const [Ex, Hx] = (0, Kx.useState)(Date.now);
      let vx = Number.POSITIVE_INFINITY;
      for (const Kx of xx)
        for (const xx of Object.values(Kx.achievements)) {
          const Hx = (0, rx.gb)(xx, Ex) ? null : hx(xx);
          vx = Math.min(vx, null !== Hx && void 0 !== Hx ? Hx : Number.POSITIVE_INFINITY)
        }
      return (0, Kx.useEffect)((() => {
        if (vx === Number.POSITIVE_INFINITY) return;
        const xx = setTimeout((() => {
          Hx(Date.now())
        }), Math.min(fx, vx - Ex));
        return () => {
          clearTimeout(xx)
        }
      }), [Ex, vx]), Ex
    }
  },
  42517: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Zx,
      d: () => tx,
      g: () => Sx,
      h: () => Px,
      k: () => Yx,
      o: () => Gx,
      r: () => jx,
      v: () => Rx,
      x: () => ux,
      z: () => bx
    });
    var Kx = Hx(142),
      rx = Hx(4202),
      vx = Hx(4199),
      Bx = Hx(40217),
      ox = Hx(42480),
      fx = Hx(40244),
      cx = Hx(4190);
    const Tx = new Map;

    function px(xx) {
      let Ex = Tx.get(xx);
      if (!Ex) {
        Ex = new Map;
        for (const Hx of (0, rx.X)(xx)) Hx.ids.forEach(((xx, Kx) => {
          Ex.set(xx, {
            index: Kx + 1,
            count: Hx.ids.length
          })
        }));
        Tx.set(xx, Ex)
      }
      return Ex
    }

    function hx(xx, Ex) {
      var Hx;
      const Kx = null === (Hx = Ex.progress) || void 0 === Hx ? void 0 : Hx.counter;
      return xx.scope === rx.eb && void 0 !== Kx && rx.z.includes(Kx)
    }

    function Px(xx, Ex, Hx) {
      var ox, fx, cx, Tx;
      const Px = Ex.achievements[Hx],
        Zx = (0, vx.f)(Ex.scope, Hx),
        jx = Object.hasOwn(xx.unlocks, Zx) ? xx.unlocks[Zx] : null,
        Yx = null !== jx && !Object.hasOwn(xx.claims, Zx),
        Sx = null !== (ox = null === (fx = Px.progress) || void 0 === fx ? void 0 : fx.target) && void 0 !== ox ? ox : 0,
        dx = Px.progress && (0, vx.f)(Ex.scope, Px.progress.counter),
        Gx = dx && Object.hasOwn(xx.counters, dx) ? xx.counters[dx] : 0,
        ux = void 0 !== xx.otherPlayer,
        ax = !ux && null === jx && void 0 !== Px.progress && Sx > 1;
      return {
        key: Zx,
        scope: Ex.scope,
        id: Hx,
        definition: Px,
        difficulty: (0, rx.K)(Px),
        xp: (0, rx._)(Px),
        unlockedAt: jx,
        undated: ux && null !== jx,
        toClaim: Yx,
        claimableHere: Yx && Bx.c.isClaimableIn(Zx, xx.rewardScopes),
        reward: Bx.c.getReward(Zx),
        progress: ax ? {
          value: Math.min(Gx, Sx),
          target: Sx
        } : null,
        tier: null !== (cx = px(Ex).get(Hx)) && void 0 !== cx ? cx : null,
        hidden: null === jx && !0 === Px.secret,
        meta: hx(Ex, Px),
        progressLimit: (0, rx.P)(Ex, Px),
        companion: null === jx ? null : null !== (Tx = (0, Kx.b)(xx.companions, Zx)) && void 0 !== Tx ? Tx : null,
        countsIn: (0, rx.H)(Ex, Hx),
        countsInMaxPerMinute: (0, rx.S)(Ex, Px)
      }
    }

    function Zx(xx, Ex, Hx) {
      var rx, vx;
      const cx = (0, Kx.f)();
      for (const Kx of Ex.achUnlocked) cx[Kx] = 0;
      return {
        hasRecord: !0,
        releasedScopes: Hx,
        shown: (0, ox.e)(Bx.c, Hx).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: cx,
        claims: cx,
        counters: (0, Kx.f)(),
        xp: null !== (rx = xx.achXp) && void 0 !== rx ? rx : 0,
        level: (0, fx.i)(null !== (vx = xx.achXp) && void 0 !== vx ? vx : 0),
        unclaimed: [],
        claimable: [],
        showcase: xx.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, Kx.f)(),
        otherPlayer: {
          secrets: Ex.achSecrets
        }
      }
    }

    function jx(xx, Ex) {
      var Hx, rx, vx;
      return null !== (Hx = (0, Kx.b)(null !== (rx = null === (vx = xx.otherPlayer) || void 0 === vx ? void 0 : vx.secrets) && void 0 !== rx ? rx : {}, Ex)) && void 0 !== Hx ? Hx : 0
    }

    function Yx(xx) {
      const Ex = new Map;
      for (const {
          definition: Kx
        }
        of xx) {
        var Hx;
        if (Kx.hint) Ex.set(Kx.hint, (null !== (Hx = Ex.get(Kx.hint)) && void 0 !== Hx ? Hx : 0) + 1)
      }
      return [...Ex]
    }

    function Sx(xx, Ex) {
      const Hx = (0, vx.i)(Ex),
        Kx = Hx && xx.shown.getAchievementSet(Hx.scope);
      return Kx && Object.hasOwn(Kx.achievements, Hx.name) ? Px(xx, Kx, Hx.name) : null
    }

    function dx(xx, Ex) {
      return (0, cx.e)(Ex) || Object.hasOwn(xx.unlocks, Ex)
    }

    function Gx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(Ex.achievements).map((Hx => Px(xx, Ex, Hx))).filter((Ex => dx(xx, Ex.key) && (!(0, rx.gb)(Ex.definition, Hx) || null !== Ex.unlockedAt)))
    }

    function ux(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        Kx = 0,
        Bx = 0,
        ox = 0;
      const fx = [];
      for (const cx of (0, rx.bb)(Ex, Hx)) {
        const Hx = (0, vx.f)(Ex.scope, cx);
        if (!dx(xx, Hx)) continue;
        fx.push(cx);
        const Tx = (0, rx._)(Ex.achievements[cx]);
        ox += Tx, Object.hasOwn(xx.unlocks, Hx) && (Kx++, Bx += Object.hasOwn(xx.claims, Hx) ? Tx : 0)
      }
      return Kx = Math.min(fx.length, Kx + jx(xx, Ex.scope)), {
        scope: Ex.scope,
        unlocked: Kx,
        total: fx.length,
        toClaim: xx.unclaimed.filter((xx => {
          const Hx = (0, vx.i)(xx);
          return (null === Hx || void 0 === Hx ? void 0 : Hx.scope) === Ex.scope && fx.includes(Hx.name)
        })).length,
        earnedXp: Bx,
        totalXp: ox,
        fraction: 0 === fx.length ? 0 : Kx / fx.length,
        mastered: fx.length > 0 && Kx === fx.length
      }
    }

    function ax(xx) {
      return null === xx.progress ? 0 : xx.progress.value / xx.progress.target
    }

    function Rx(xx) {
      return null === xx.unlockedAt && !xx.hidden && !(0, rx.gb)(xx.definition) && null !== xx.progress && xx.progress.value > 0
    }

    function tx(xx, Ex) {
      return ax(Ex) - ax(xx) || xx.xp - Ex.xp
    }
    const Ax = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function bx(xx) {
      let Ex = xx,
        Hx = "";
      for (const [Kx, rx] of Ax)
        for (; Ex >= Kx;) Hx += rx, Ex -= Kx;
      return Hx
    }
  },
  40840: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => rx,
      g: () => Kx,
      h: () => ox
    });
    const Kx = "Plugin|Achievements",
      rx = 8,
      vx = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function Bx(xx) {
      return "object" === typeof xx && null !== xx && !Array.isArray(xx)
    }

    function ox(xx) {
      return Bx(xx) && vx.includes(xx.achKind) ? xx : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  42570: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);