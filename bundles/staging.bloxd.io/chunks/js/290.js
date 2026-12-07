export const id = 290;
export const ids = [290];
export const modules = {
  45048: (xx, px, gx) => {
    gx.d(px, {
      b: () => fx,
      c: () => Fx
    });
    var Zx = gx(39699),
      Px = gx(1429),
      Ux = gx(39722),
      bx = gx(1526);

    function Fx(xx) {
      return `AchievementDifficulty-${xx}`
    }

    function fx(xx) {
      let {
        difficulty: px,
        labelShown: gx = !0
      } = xx;
      const {
        t: fx
      } = (0, Px.D)(), zx = Zx.g.indexOf(px) + 1;
      return (0, bx.jsxs)("span", {
        className: `AchievementDifficultyPips ${Fx(px)}`,
        children: [(0, bx.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: Zx.g.map(((xx, px) => (0, bx.jsx)("span", {
            className: px < zx ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, xx)))
        }), (0, bx.jsx)("span", {
          className: gx ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, Ux.j)(fx, px)
        })]
      })
    }
  },
  45067: (xx, px, gx) => {
    gx.d(px, {
      b: () => Fx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1429),
      bx = gx(1526);

    function Fx(xx) {
      let {
        value: px,
        target: gx,
        compact: Zx = !1
      } = xx;
      const {
        t: Fx,
        selectedLanguage: fx
      } = (0, Ux.D)(), zx = Fx("achievements:progress", {
        value: px.toLocaleString(fx.code),
        target: gx.toLocaleString(fx.code)
      });
      return (0, bx.jsxs)("div", {
        className: Px()("AchievementProgress", {
          Compact: Zx
        }),
        children: [(0, bx.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": gx,
          "aria-valuenow": px,
          "aria-valuetext": zx,
          children: (0, bx.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*px/gx)}%`
            }
          })
        }), (0, bx.jsx)("span", {
          className: "AchievementProgressLabel",
          children: zx
        })]
      })
    }
  },
  45074: (xx, px, gx) => {
    gx.d(px, {
      d: () => zx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1429),
      bx = gx(1693),
      Fx = gx(39722),
      fx = gx(1526);

    function zx(xx) {
      let {
        rarity: px,
        className: gx
      } = xx;
      const {
        t: Zx,
        selectedLanguage: zx
      } = (0, Ux.D)();
      return (0, fx.jsxs)("span", {
        className: Px()("AchievementRarityLabel", `AchievementRarity-${px.tier}`, gx),
        children: [(0, fx.jsx)(bx.b, {
          name: "gem"
        }), (0, Fx.q)(Zx, zx.code, px)]
      })
    }
  },
  45030: (xx, px, gx) => {
    gx.d(px, {
      e: () => wx,
      f: () => sx,
      i: () => Ix,
      k: () => Fx,
      l: () => ax,
      m: () => cx,
      q: () => vx,
      s: () => lx,
      t: () => zx,
      v: () => Nx,
      w: () => kx
    });
    var Zx = gx(39699),
      Px = gx(44998),
      Ux = gx(45035);

    function bx(xx) {
      var px, gx;
      const Zx = xx.filter((xx => null !== xx.unlockedAt)),
        Px = null !== (px = Zx.at(-1)) && void 0 !== px ? px : xx[0],
        Ux = null !== (gx = xx.slice(null === Px.unlockedAt ? 0 : xx.indexOf(Px) + 1).find((xx => null === xx.unlockedAt))) && void 0 !== gx ? gx : null,
        bx = Zx.filter((xx => xx.toClaim));
      return {
        key: xx[0].key,
        tiers: xx,
        face: Px,
        next: Ux,
        toClaim: bx
      }
    }

    function Fx(xx) {
      if (0 === xx.toClaim.length) return null;
      const px = xx.toClaim.filter((xx => xx.claimableHere)),
        gx = px.length > 0 ? px : xx.toClaim;
      let Zx = 0;
      for (const Px of gx) Zx += Px.xp;
      return {
        keys: px.map((xx => xx.key)),
        xp: Zx,
        rewards: (0, Px.k)(gx.map((xx => xx.reward))),
        here: px.length > 0
      }
    }

    function fx(xx) {
      let px = null;
      for (const gx of xx.toClaim) gx.claimableHere && (null === px || gx.unlockedAt > px) && (px = gx.unlockedAt);
      return px
    }

    function zx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return sx((0, Ux.o)(xx, px, gx).filter((xx => !(0, Zx.kb)(xx.definition, gx) || (0, Ux.u)(xx.definition, px, gx))), (0, Zx.bb)(px))
    }

    function kx(xx, px) {
      return (0, Zx.fb)(xx, px).length > 0
    }

    function sx(xx, px) {
      const gx = new Map(xx.map((xx => [xx.id, xx]))),
        Zx = new Map;
      for (const Ux of px) {
        const xx = Ux.ids.flatMap((xx => {
          var px;
          return null !== (px = gx.get(xx)) && void 0 !== px ? px : []
        }));
        for (const px of Ux.ids) Zx.set(px, xx)
      }
      const Px = [];
      for (const Ux of xx) {
        const xx = Zx.get(Ux.id);
        xx ? xx[0] === Ux && Px.push(bx(xx)) : Px.push(bx([Ux]))
      }
      return Px
    }

    function ax(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const gx = xx.scopes.filter((xx => xx !== Zx.hb)),
        Px = xx => {
          if (xx.scope === Zx.hb) return gx.length;
          const px = gx.indexOf(xx.scope);
          return -1 === px ? gx.length + 1 : px
        };
      return xx.shown.sets.filter((xx => kx(xx, px))).sort(((xx, px) => Px(xx) - Px(px)))
    }

    function wx(xx, px) {
      return xx.tiers.some((xx => xx.key === px))
    }

    function Nx(xx, px) {
      var gx;
      return null !== (gx = xx.tiers.find((xx => xx.key === px))) && void 0 !== gx ? gx : xx.face
    }

    function lx(xx, px) {
      return xx.tiers.filter((xx => xx !== px))
    }

    function Ix(xx, px) {
      var gx;
      return null !== (gx = xx.find((xx => wx(xx, px)))) && void 0 !== gx ? gx : null
    }

    function cx(xx) {
      var px, gx;
      let Zx = null;
      for (const bx of xx) {
        var Px;
        const {
          next: xx
        } = bx;
        if (!xx || !(0, Ux.y)(xx)) continue;
        const px = null === (Px = Zx) || void 0 === Px ? void 0 : Px.next;
        (!px || (0, Ux.f)(xx, px) < 0) && (Zx = bx)
      }
      return null !== (px = null === (gx = Zx) || void 0 === gx ? void 0 : gx.key) && void 0 !== px ? px : null
    }

    function vx(xx, px) {
      var gx, Zx, Px, bx, Fx;
      let zx = null;
      for (const Ux of px) {
        const xx = fx(Ux);
        null !== xx && (null === zx || xx > zx.at) && (zx = {
          key: Ux.key,
          at: xx
        })
      }
      if (zx) return zx.key;
      const kx = null === (gx = px[0]) || void 0 === gx ? void 0 : gx.face.scope,
        sx = void 0 !== kx && xx.scopes.includes(kx) ? cx(px) : null;
      if (null !== sx) return sx;
      const ax = null !== (Zx = null !== (Px = null !== (bx = px.find((xx => {
        let {
          next: px
        } = xx;
        return null !== px && (0, Ux.y)(px)
      }))) && void 0 !== bx ? bx : px.find((xx => {
        let {
          next: px
        } = xx;
        return null !== px && !px.hidden
      }))) && void 0 !== Px ? Px : px.find((xx => {
        let {
          next: px
        } = xx;
        return null !== px
      }))) && void 0 !== Zx ? Zx : px[0];
      return null !== (Fx = null === ax || void 0 === ax ? void 0 : ax.key) && void 0 !== Fx ? Fx : null
    }
  },
  45019: (xx, px, gx) => {
    gx.d(px, {
      c: () => sx,
      g: () => zx,
      i: () => wx
    });
    var Zx = gx(74),
      Px = gx(44991);

    function Ux(xx) {
      let {
        achRarities: px
      } = xx;
      return new Map(Object.entries(px).map((xx => {
        let [px, {
          achPercent: gx,
          achTier: Zx
        }] = xx;
        return [px, {
          percent: gx,
          tier: Zx
        }]
      })))
    }
    var bx = gx(1834),
      Fx = gx(1376),
      fx = gx(24);

    function zx() {
      const [xx, px] = (0, Zx.useState)((() => Px.achievementClientState.getSnapshot()));
      return (0, Zx.useEffect)((() => (px(Px.achievementClientState.getSnapshot()), Px.achievementClientState.subscribe((() => {
        px(Px.achievementClientState.getSnapshot())
      })))), []), xx
    }
    const kx = new class {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = xx, this.now = px, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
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
          this.mocked || this.set(Ux(xx))
        }), (xx => {
          console.error("Failed to load achievement rarities", xx)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(xx) {
        this.mocked = !0, this.set(Ux(xx))
      }
      set(xx) {
        this.rarities = xx;
        for (const px of this.listeners) px()
      }
    }((async () => bx.e.makeSocialApiRequest("/social/get-achievement-rarity", await Fx.userContextManager.getCurrentUserContext())));

    function sx() {
      const [xx, px] = (0, Zx.useState)((() => kx.get()));
      return (0, Zx.useEffect)((() => (kx.load(), px(kx.get()), kx.subscribe((() => {
        px(kx.get())
      })))), []), xx
    }
    const ax = (0, Zx.createContext)(null);

    function wx() {
      const xx = (0, Zx.useContext)(ax),
        {
          gameState: px
        } = (0, fx.p)(["gameState"]),
        {
          hasRecord: gx
        } = zx();
      return null !== xx && void 0 !== xx ? xx : "inGame" === px && gx
    }
  },
  45059: (xx, px, gx) => {
    gx.d(px, {
      c: () => sx,
      g: () => lx,
      i: () => Yx,
      m: () => vx,
      p: () => cx,
      s: () => Ix,
      v: () => qx
    });
    var Zx = gx(74),
      Px = gx(39699),
      Ux = gx(45030),
      bx = gx(39722),
      Fx = gx(45035);
    const fx = 6e4,
      zx = 60 * fx,
      kx = 24 * zx;

    function sx(xx, px) {
      const gx = xx - px;
      return gx <= 0 ? null : gx >= kx ? {
        unit: "days",
        count: Math.floor(gx / kx)
      } : gx >= zx ? {
        unit: "hours",
        count: Math.floor(gx / zx)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(gx / fx))
      }
    }

    function ax(xx) {
      let {
        retiresAt: px
      } = xx;
      return void 0 === px ? null : Date.parse(px)
    }

    function wx(xx) {
      return xx.retiresUnannounced ? null : ax(xx)
    }

    function Nx(xx, px) {
      return (0, Px.kb)(xx, px) ? null : wx(xx)
    }

    function lx(xx, px) {
      let gx = null;
      for (const Zx of xx.tiers) {
        const xx = null === Zx.unlockedAt ? Nx(Zx.definition, px) : null;
        null !== xx && (null === gx || xx < gx) && (gx = xx)
      }
      return gx
    }

    function Ix(xx) {
      const px = Object.values(xx.achievements).map((xx => {
        var px;
        return null !== (px = wx(xx)) && void 0 !== px ? px : Number.NaN
      }));
      return px.length > 0 && !Number.isNaN(px[0]) && px.every((xx => xx === px[0])) ? px[0] : null
    }

    function cx(xx) {
      if (void 0 === xx.retiresAt || xx.retiresUnannounced) return null;
      const px = void 0 === xx.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(xx.addedAt);
      return Math.max(px, Date.parse(xx.retiresAt) - kx)
    }

    function vx(xx, px, gx, Zx) {
      let {
        definition: Ux,
        unlockedAt: Fx
      } = gx;
      const fx = null === Fx ? Nx(Ux, Zx) : null,
        zx = null === fx ? null : sx(fx, Zx);
      if (null !== zx) return (0, bx.k)(xx, px, zx);
      if (Ux.retiresUnannounced || !(0, Px.kb)(Ux, Zx)) return null;
      const kx = cx(Ux);
      return null === kx ? xx("achievements:limitedTime") : xx("achievements:limitedTimeOn", {
        date: (0, bx.e)(px, kx)
      })
    }

    function dx(xx, px, gx) {
      const Zx = Object.keys(px.achievements).filter((xx => {
          const Zx = px.achievements[xx];
          return (0, Px.kb)(Zx, gx) && !(0, Fx.u)(Zx, px, gx)
        })).map((gx => (0, Fx.i)(xx, px, gx))).filter((xx => null !== xx.unlockedAt)),
        bx = Object.keys(px.counters).map((xx => ({
          counter: xx,
          ids: (0, Px.S)(px, xx)
        })));
      return (0, Ux.f)(Zx, bx)
    }

    function Yx(xx, px) {
      const gx = [],
        Zx = [];
      for (const Px of xx.shown.sets) {
        const bx = dx(xx, Px, px);
        0 !== bx.length && ((0, Ux.w)(Px, px) ? gx.push(...bx) : Zx.push({
          set: Px,
          badges: bx
        }))
      }
      return gx.length > 0 ? [{
        set: null,
        badges: gx
      }, ...Zx] : Zx
    }

    function qx(xx) {
      const [px, gx] = (0, Zx.useState)(Date.now);
      let Ux = Number.POSITIVE_INFINITY;
      for (const Zx of xx)
        for (const xx of Object.values(Zx.achievements)) {
          const gx = (0, Px.kb)(xx, px) ? null : ax(xx);
          Ux = Math.min(Ux, null !== gx && void 0 !== gx ? gx : Number.POSITIVE_INFINITY)
        }
      return (0, Zx.useEffect)((() => {
        if (Ux === Number.POSITIVE_INFINITY) return;
        const xx = setTimeout((() => {
          gx(Date.now())
        }), Math.min(fx, Ux - px));
        return () => {
          clearTimeout(xx)
        }
      }), [px, Ux]), px
    }
  },
  45035: (xx, px, gx) => {
    gx.d(px, {
      A: () => dx,
      D: () => ox,
      b: () => wx,
      f: () => hx,
      g: () => Ix,
      i: () => ax,
      m: () => lx,
      o: () => vx,
      r: () => Nx,
      u: () => cx,
      y: () => qx
    });
    var Zx = gx(142),
      Px = gx(39699),
      Ux = gx(39709),
      bx = gx(39707),
      Fx = gx(45002),
      fx = gx(39739);
    const zx = new Map;

    function kx(xx) {
      let px = zx.get(xx);
      if (!px) {
        px = new Map;
        for (const gx of (0, Px.bb)(xx)) gx.ids.forEach(((xx, Zx) => {
          px.set(xx, {
            index: Zx + 1,
            count: gx.ids.length
          })
        }));
        zx.set(xx, px)
      }
      return px
    }

    function sx(xx, px) {
      var gx;
      const Zx = null === (gx = px.progress) || void 0 === gx ? void 0 : gx.counter;
      return xx.scope === Px.hb && void 0 !== Zx && Px.E.includes(Zx)
    }

    function ax(xx, px, gx) {
      var Fx, fx, zx, ax;
      const wx = px.achievements[gx],
        Nx = (0, Ux.f)(px.scope, gx),
        lx = Object.hasOwn(xx.unlocks, Nx) ? xx.unlocks[Nx] : null,
        Ix = null !== lx && !Object.hasOwn(xx.claims, Nx),
        cx = null !== (Fx = null === (fx = wx.progress) || void 0 === fx ? void 0 : fx.target) && void 0 !== Fx ? Fx : 0,
        vx = wx.progress && (0, Ux.f)(px.scope, wx.progress.counter),
        dx = vx && Object.hasOwn(xx.counters, vx) ? xx.counters[vx] : 0,
        Yx = void 0 !== xx.otherPlayer,
        qx = !Yx && null === lx && void 0 !== wx.progress && cx > 1;
      return {
        key: Nx,
        scope: px.scope,
        id: gx,
        definition: wx,
        difficulty: (0, Px.Q)(wx),
        xp: (0, Px.db)(wx),
        unlockedAt: lx,
        undated: Yx && null !== lx,
        toClaim: Ix,
        claimableHere: Ix && bx.f.isClaimableIn(Nx, xx.rewardScopes),
        reward: bx.f.getReward(Nx),
        progress: qx ? {
          value: Math.min(dx, cx),
          target: cx
        } : null,
        tier: null !== (zx = kx(px).get(gx)) && void 0 !== zx ? zx : null,
        hidden: null === lx && !0 === wx.secret,
        meta: sx(px, wx),
        progressLimit: (0, Px.U)(px, wx),
        companion: null === lx ? null : null !== (ax = (0, Zx.d)(xx.companions, Nx)) && void 0 !== ax ? ax : null,
        countsIn: (0, Px.M)(px, gx),
        countsInMaxPerMinute: (0, Px.Y)(px, wx)
      }
    }

    function wx(xx, px, gx) {
      var Px, Ux;
      const zx = (0, Zx.h)();
      for (const Zx of px.achUnlocked) zx[Zx] = 0;
      return {
        hasRecord: !0,
        releasedScopes: gx,
        shown: (0, Fx.e)(bx.f, gx).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: zx,
        claims: zx,
        counters: (0, Zx.h)(),
        xp: null !== (Px = xx.achXp) && void 0 !== Px ? Px : 0,
        level: (0, fx.l)(null !== (Ux = xx.achXp) && void 0 !== Ux ? Ux : 0),
        unclaimed: [],
        claimable: [],
        showcase: xx.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, Zx.h)(),
        otherPlayer: {
          secrets: px.achSecrets
        }
      }
    }

    function Nx(xx, px) {
      var gx, Px, Ux;
      return null !== (gx = (0, Zx.d)(null !== (Px = null === (Ux = xx.otherPlayer) || void 0 === Ux ? void 0 : Ux.secrets) && void 0 !== Px ? Px : {}, px)) && void 0 !== gx ? gx : 0
    }

    function lx(xx) {
      const px = new Map;
      for (const {
          definition: Zx
        }
        of xx) {
        var gx;
        if (Zx.hint) px.set(Zx.hint, (null !== (gx = px.get(Zx.hint)) && void 0 !== gx ? gx : 0) + 1)
      }
      return [...px]
    }

    function Ix(xx, px) {
      const gx = (0, Ux.j)(px),
        Zx = gx && xx.shown.getAchievementSet(gx.scope);
      return Zx && Object.hasOwn(Zx.achievements, gx.name) ? ax(xx, Zx, gx.name) : null
    }

    function cx(xx, px, gx) {
      return !0 === xx.retiresUnannounced && (0, Px.fb)(px, gx).length > 0
    }

    function vx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(px.achievements).map((gx => ax(xx, px, gx))).filter((xx => !(0, Px.kb)(xx.definition, gx) || null !== xx.unlockedAt))
    }

    function dx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        bx = 0,
        Fx = 0,
        fx = 0;
      const zx = (0, Px.fb)(px, gx);
      for (const Zx of zx) {
        const gx = (0, Px.db)(px.achievements[Zx]);
        fx += gx;
        const zx = (0, Ux.f)(px.scope, Zx);
        Object.hasOwn(xx.unlocks, zx) && (bx++, Fx += Object.hasOwn(xx.claims, zx) ? gx : 0)
      }
      return bx = Math.min(zx.length, bx + Nx(xx, px.scope)), {
        scope: px.scope,
        unlocked: bx,
        total: zx.length,
        toClaim: xx.unclaimed.filter((xx => {
          const Px = (0, Ux.j)(xx);
          if ((null === Px || void 0 === Px ? void 0 : Px.scope) !== px.scope) return !1;
          const bx = (0, Zx.d)(px.achievements, Px.name);
          return zx.includes(Px.name) || void 0 !== bx && cx(bx, px, gx)
        })).length,
        earnedXp: Fx,
        totalXp: fx,
        fraction: 0 === zx.length ? 0 : bx / zx.length,
        mastered: zx.length > 0 && bx === zx.length
      }
    }

    function Yx(xx) {
      return null === xx.progress ? 0 : xx.progress.value / xx.progress.target
    }

    function qx(xx) {
      return null === xx.unlockedAt && !xx.hidden && !(0, Px.kb)(xx.definition) && null !== xx.progress && xx.progress.value > 0
    }

    function hx(xx, px) {
      return Yx(px) - Yx(xx) || xx.xp - px.xp
    }
    const nx = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function ox(xx) {
      let px = xx,
        gx = "";
      for (const [Zx, Px] of nx)
        for (; px >= Zx;) gx += Px, px -= Zx;
      return gx
    }
  },
  40375: (xx, px, gx) => {
    gx.d(px, {
      e: () => Px,
      i: () => Zx,
      j: () => Fx
    });
    const Zx = "Plugin|Achievements",
      Px = 8,
      Ux = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function bx(xx) {
      return "object" === typeof xx && null !== xx && !Array.isArray(xx)
    }

    function Fx(xx) {
      return bx(xx) && Ux.includes(xx.achKind) ? xx : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  45081: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);