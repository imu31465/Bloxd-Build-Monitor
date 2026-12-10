export const id = 297;
export const ids = [297];
export const modules = {
  45417: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => bs,
      f: () => Ks
    });
    var us = Gs(4087),
      ns = Gs(1389),
      cs = Gs(40120),
      Es = Gs(1481);

    function Ks(ss) {
      return `AchievementDifficulty-${ss}`
    }

    function bs(ss) {
      let {
        difficulty: ws,
        labelShown: Gs = !0
      } = ss;
      const {
        t: bs
      } = (0, ns.B)(), os = us.g.indexOf(ws) + 1;
      return (0, Es.jsxs)("span", {
        className: `AchievementDifficultyPips ${Ks(ws)}`,
        children: [(0, Es.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: us.g.map(((ss, ws) => (0, Es.jsx)("span", {
            className: ws < os ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, ss)))
        }), (0, Es.jsx)("span", {
          className: Gs ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, cs.q)(bs, ws)
        })]
      })
    }
  },
  45437: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1389),
      Es = Gs(1481);

    function Ks(ss) {
      let {
        value: ws,
        target: Gs,
        compact: us = !1
      } = ss;
      const {
        t: Ks,
        selectedLanguage: bs
      } = (0, cs.B)(), os = Ks("achievements:progress", {
        value: ws.toLocaleString(bs.code),
        target: Gs.toLocaleString(bs.code)
      });
      return (0, Es.jsxs)("div", {
        className: ns()("AchievementProgress", {
          Compact: us
        }),
        children: [(0, Es.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Gs,
          "aria-valuenow": ws,
          "aria-valuetext": os,
          children: (0, Es.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*ws/Gs)}%`
            }
          })
        }), (0, Es.jsx)("span", {
          className: "AchievementProgressLabel",
          children: os
        })]
      })
    }
  },
  45446: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => os
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1389),
      Es = Gs(1656),
      Ks = Gs(40120),
      bs = Gs(1481);

    function os(ss) {
      let {
        rarity: ws,
        className: Gs
      } = ss;
      const {
        t: us,
        selectedLanguage: os
      } = (0, cs.B)();
      return (0, bs.jsxs)("span", {
        className: ns()("AchievementRarityLabel", `AchievementRarity-${ws.tier}`, Gs),
        children: [(0, bs.jsx)(Es.e, {
          name: "gem"
        }), (0, Ks.x)(us, os.code, ws)]
      })
    }
  },
  45395: (ss, ws, Gs) => {
    Gs.d(ws, {
      C: () => qs,
      F: () => Zs,
      d: () => xs,
      h: () => Us,
      j: () => Qs,
      n: () => Ks,
      p: () => Ps,
      t: () => Ms,
      w: () => ls,
      x: () => ks,
      z: () => os
    });
    var us = Gs(4087),
      ns = Gs(45355),
      cs = Gs(45404);

    function Es(ss) {
      var ws, Gs;
      const us = ss.filter((ss => null !== ss.unlockedAt)),
        ns = null !== (ws = us.at(-1)) && void 0 !== ws ? ws : ss[0],
        cs = null !== (Gs = ss.slice(null === ns.unlockedAt ? 0 : ss.indexOf(ns) + 1).find((ss => null === ss.unlockedAt))) && void 0 !== Gs ? Gs : null,
        Es = us.filter((ss => ss.toClaim));
      return {
        key: ss[0].key,
        tiers: ss,
        face: ns,
        next: cs,
        toClaim: Es
      }
    }

    function Ks(ss) {
      if (0 === ss.toClaim.length) return null;
      const ws = ss.toClaim.filter((ss => ss.claimableHere)),
        Gs = ws.length > 0 ? ws : ss.toClaim;
      let us = 0;
      for (const ns of Gs) us += ns.xp;
      return {
        keys: ws.map((ss => ss.key)),
        xp: us,
        rewards: (0, ns.k)(Gs.map((ss => ss.reward))),
        here: ws.length > 0
      }
    }

    function bs(ss) {
      let ws = null;
      for (const Gs of ss.toClaim) Gs.claimableHere && (null === ws || Gs.unlockedAt > ws) && (ws = Gs.unlockedAt);
      return ws
    }

    function os(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Us((0, cs.r)(ss, ws, Gs).filter((ss => !(0, us.fb)(ss.definition, Gs))), (0, us.Y)(ws))
    }

    function Zs(ss, ws) {
      return (0, us.$)(ss, ws).length > 0
    }

    function Us(ss, ws) {
      const Gs = new Map(ss.map((ss => [ss.id, ss]))),
        us = new Map;
      for (const cs of ws) {
        const ss = cs.ids.flatMap((ss => {
          var ws;
          return null !== (ws = Gs.get(ss)) && void 0 !== ws ? ws : []
        }));
        for (const ws of cs.ids) us.set(ws, ss)
      }
      const ns = [];
      for (const cs of ss) {
        const ss = us.get(cs.id);
        ss ? ss[0] === cs && ns.push(Es(ss)) : ns.push(Es([cs]))
      }
      return ns
    }

    function Ps(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const Gs = ss.scopes.filter((ss => ss !== us.db)),
        ns = ss => {
          if (ss.scope === us.db) return Gs.length;
          const ws = Gs.indexOf(ss.scope);
          return -1 === ws ? Gs.length + 1 : ws
        };
      return ss.shown.sets.filter((ss => Zs(ss, ws))).sort(((ss, ws) => ns(ss) - ns(ws)))
    }

    function xs(ss, ws) {
      return ss.tiers.some((ss => ss.key === ws))
    }

    function qs(ss, ws) {
      var Gs;
      return null !== (Gs = ss.tiers.find((ss => ss.key === ws))) && void 0 !== Gs ? Gs : ss.face
    }

    function ks(ss, ws) {
      return ss.tiers.filter((ss => ss !== ws))
    }

    function Qs(ss, ws) {
      var Gs;
      return null !== (Gs = ss.find((ss => xs(ss, ws)))) && void 0 !== Gs ? Gs : null
    }

    function Ms(ss) {
      var ws, Gs;
      let us = null;
      for (const Es of ss) {
        var ns;
        const {
          next: ss
        } = Es;
        if (!ss || !(0, cs.y)(ss)) continue;
        const ws = null === (ns = us) || void 0 === ns ? void 0 : ns.next;
        (!ws || (0, cs.g)(ss, ws) < 0) && (us = Es)
      }
      return null !== (ws = null === (Gs = us) || void 0 === Gs ? void 0 : Gs.key) && void 0 !== ws ? ws : null
    }

    function ls(ss, ws) {
      var Gs, us, ns, Es, Ks;
      let os = null;
      for (const cs of ws) {
        const ss = bs(cs);
        null !== ss && (null === os || ss > os.at) && (os = {
          key: cs.key,
          at: ss
        })
      }
      if (os) return os.key;
      const Zs = null === (Gs = ws[0]) || void 0 === Gs ? void 0 : Gs.face.scope,
        Us = void 0 !== Zs && ss.scopes.includes(Zs) ? Ms(ws) : null;
      if (null !== Us) return Us;
      const Ps = null !== (us = null !== (ns = null !== (Es = ws.find((ss => {
        let {
          next: ws
        } = ss;
        return null !== ws && (0, cs.y)(ws)
      }))) && void 0 !== Es ? Es : ws.find((ss => {
        let {
          next: ws
        } = ss;
        return null !== ws && !ws.hidden
      }))) && void 0 !== ns ? ns : ws.find((ss => {
        let {
          next: ws
        } = ss;
        return null !== ws
      }))) && void 0 !== us ? us : ws[0];
      return null !== (Ks = null === Ps || void 0 === Ps ? void 0 : Ps.key) && void 0 !== Ks ? Ks : null
    }
  },
  45385: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Us,
      g: () => os,
      j: () => xs
    });
    var us = Gs(67),
      ns = Gs(45350);

    function cs(ss) {
      let {
        achRarities: ws
      } = ss;
      return new Map(Object.entries(ws).map((ss => {
        let [ws, {
          achPercent: Gs,
          achTier: us
        }] = ss;
        return [ws, {
          percent: Gs,
          tier: us
        }]
      })))
    }
    var Es = Gs(1798),
      Ks = Gs(1315),
      bs = Gs(22);

    function os() {
      const [ss, ws] = (0, us.useState)((() => ns.achievementClientState.getSnapshot()));
      return (0, us.useEffect)((() => (ws(ns.achievementClientState.getSnapshot()), ns.achievementClientState.subscribe((() => {
        ws(ns.achievementClientState.getSnapshot())
      })))), []), ss
    }
    const Zs = new class {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = ss, this.now = ws, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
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
          this.mocked || this.set(cs(ss))
        }), (ss => {
          console.error("Failed to load achievement rarities", ss)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(ss) {
        this.mocked = !0, this.set(cs(ss))
      }
      set(ss) {
        this.rarities = ss;
        for (const ws of this.listeners) ws()
      }
    }((async () => Es.e.makeSocialApiRequest("/social/get-achievement-rarity", await Ks.userContextManager.getCurrentUserContext())));

    function Us() {
      const [ss, ws] = (0, us.useState)((() => Zs.get()));
      return (0, us.useEffect)((() => (Zs.load(), ws(Zs.get()), Zs.subscribe((() => {
        ws(Zs.get())
      })))), []), ss
    }
    const Ps = (0, us.createContext)(null);

    function xs() {
      const ss = (0, us.useContext)(Ps),
        {
          gameState: ws
        } = (0, bs.t)(["gameState"]),
        {
          hasRecord: Gs
        } = os();
      return null !== ss && void 0 !== ss ? ss : "inGame" === ws && Gs
    }
  },
  45430: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Us,
      d: () => ks,
      f: () => ms,
      j: () => ls,
      n: () => Ms,
      r: () => Qs,
      v: () => gs
    });
    var us = Gs(67),
      ns = Gs(4087),
      cs = Gs(45395),
      Es = Gs(40120),
      Ks = Gs(45404);
    const bs = 6e4,
      os = 60 * bs,
      Zs = 24 * os;

    function Us(ss, ws) {
      const Gs = ss - ws;
      return Gs <= 0 ? null : Gs >= Zs ? {
        unit: "days",
        count: Math.floor(Gs / Zs)
      } : Gs >= os ? {
        unit: "hours",
        count: Math.floor(Gs / os)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(Gs / bs))
      }
    }

    function Ps(ss) {
      let {
        retiresAt: ws
      } = ss;
      return void 0 === ws ? null : Date.parse(ws)
    }

    function xs(ss) {
      return ss.hidesCountdown ? null : Ps(ss)
    }

    function qs(ss, ws) {
      return (0, ns.fb)(ss, ws) ? null : xs(ss)
    }

    function ks(ss, ws) {
      let Gs = null;
      for (const us of ss.tiers) {
        const ss = null === us.unlockedAt ? qs(us.definition, ws) : null;
        null !== ss && (null === Gs || ss < Gs) && (Gs = ss)
      }
      return Gs
    }

    function Qs(ss) {
      const ws = Object.values(ss.achievements).map((ss => {
        var ws;
        return null !== (ws = xs(ss)) && void 0 !== ws ? ws : Number.NaN
      }));
      return ws.length > 0 && !Number.isNaN(ws[0]) && ws.every((ss => ss === ws[0])) ? ws[0] : null
    }

    function Ms(ss) {
      if (void 0 === ss.retiresAt) return null;
      const ws = void 0 === ss.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(ss.addedAt);
      return Math.max(ws, Date.parse(ss.retiresAt) - Zs)
    }

    function ls(ss, ws, Gs, us) {
      let {
        definition: cs,
        unlockedAt: Ks
      } = Gs;
      const bs = null === Ks ? qs(cs, us) : null,
        os = null === bs ? null : Us(bs, us);
      if (null !== os) return (0, Es.s)(ss, ws, os);
      if (!(0, ns.fb)(cs, us)) return null;
      const Zs = Ms(cs);
      return null === Zs ? ss("achievements:limitedTime") : ss("achievements:limitedTimeOn", {
        date: (0, Es.e)(ws, Zs)
      })
    }

    function Cs(ss, ws, Gs) {
      const us = Object.keys(ws.achievements).filter((ss => (0, ns.fb)(ws.achievements[ss], Gs))).map((Gs => (0, Ks.m)(ss, ws, Gs))).filter((ss => null !== ss.unlockedAt)),
        Es = Object.keys(ws.counters).map((ss => ({
          counter: ss,
          ids: (0, ns.K)(ws, ss)
        })));
      return (0, cs.h)(us, Es)
    }

    function ms(ss, ws) {
      const Gs = [],
        us = [];
      for (const ns of ss.shown.sets) {
        const Es = Cs(ss, ns, ws);
        0 !== Es.length && ((0, cs.F)(ns, ws) ? Gs.push(...Es) : us.push({
          set: ns,
          badges: Es
        }))
      }
      return Gs.length > 0 ? [{
        set: null,
        badges: Gs
      }, ...us] : us
    }

    function gs(ss) {
      const [ws, Gs] = (0, us.useState)(Date.now);
      let cs = Number.POSITIVE_INFINITY;
      for (const us of ss)
        for (const ss of Object.values(us.achievements)) {
          const Gs = (0, ns.fb)(ss, ws) ? null : Ps(ss);
          cs = Math.min(cs, null !== Gs && void 0 !== Gs ? Gs : Number.POSITIVE_INFINITY)
        }
      return (0, us.useEffect)((() => {
        if (cs === Number.POSITIVE_INFINITY) return;
        const ss = setTimeout((() => {
          Gs(Date.now())
        }), Math.min(bs, cs - ws));
        return () => {
          clearTimeout(ss)
        }
      }), [ws, cs]), ws
    }
  },
  45404: (ss, ws, Gs) => {
    Gs.d(ws, {
      C: () => Fs,
      c: () => qs,
      g: () => Ds,
      j: () => Ms,
      m: () => xs,
      n: () => Qs,
      r: () => Cs,
      v: () => ks,
      y: () => rs,
      z: () => ms
    });
    var us = Gs(129),
      ns = Gs(4087),
      cs = Gs(4079),
      Es = Gs(40108),
      Ks = Gs(45368),
      bs = Gs(40134),
      os = Gs(4070);
    const Zs = new Map;

    function Us(ss) {
      let ws = Zs.get(ss);
      if (!ws) {
        ws = new Map;
        for (const Gs of (0, ns.Y)(ss)) Gs.ids.forEach(((ss, us) => {
          ws.set(ss, {
            index: us + 1,
            count: Gs.ids.length
          })
        }));
        Zs.set(ss, ws)
      }
      return ws
    }

    function Ps(ss, ws) {
      var Gs;
      const us = null === (Gs = ws.progress) || void 0 === Gs ? void 0 : Gs.counter;
      return ss.scope === ns.db && void 0 !== us && ns.w.includes(us)
    }

    function xs(ss, ws, Gs) {
      var Ks, bs, os, Zs;
      const xs = ws.achievements[Gs],
        qs = (0, cs.h)(ws.scope, Gs),
        ks = Object.hasOwn(ss.unlocks, qs) ? ss.unlocks[qs] : null,
        Qs = null !== ks && !Object.hasOwn(ss.claims, qs),
        Ms = null !== (Ks = null === (bs = xs.progress) || void 0 === bs ? void 0 : bs.target) && void 0 !== Ks ? Ks : 0,
        ls = xs.progress && (0, cs.h)(ws.scope, xs.progress.counter),
        Cs = ls && Object.hasOwn(ss.counters, ls) ? ss.counters[ls] : 0,
        ms = void 0 !== ss.otherPlayer,
        gs = !ms && null === ks && void 0 !== xs.progress && Ms > 1;
      return {
        key: qs,
        scope: ws.scope,
        id: Gs,
        definition: xs,
        difficulty: (0, ns.J)(xs),
        xp: (0, ns.Z)(xs),
        unlockedAt: ks,
        undated: ms && null !== ks,
        toClaim: Qs,
        claimableHere: Qs && Es.g.isClaimableIn(qs, ss.rewardScopes),
        reward: Es.g.getReward(qs),
        progress: gs ? {
          value: Math.min(Cs, Ms),
          target: Ms
        } : null,
        tier: null !== (os = Us(ws).get(Gs)) && void 0 !== os ? os : null,
        hidden: null === ks && !0 === xs.secret,
        meta: Ps(ws, xs),
        progressLimit: (0, ns.O)(ws, xs),
        companion: null === ks ? null : null !== (Zs = (0, us.b)(ss.companions, qs)) && void 0 !== Zs ? Zs : null,
        countsIn: (0, ns.F)(ws, Gs),
        countsInMaxPerMinute: (0, ns.S)(ws, xs)
      }
    }

    function qs(ss, ws, Gs) {
      var ns, cs;
      const os = (0, us.h)();
      for (const us of ws.achUnlocked) os[us] = 0;
      return {
        hasRecord: !0,
        releasedScopes: Gs,
        shown: (0, Ks.b)(Es.g, Gs).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: os,
        claims: os,
        counters: (0, us.h)(),
        xp: null !== (ns = ss.achXp) && void 0 !== ns ? ns : 0,
        level: (0, bs.e)(null !== (cs = ss.achXp) && void 0 !== cs ? cs : 0),
        unclaimed: [],
        claimable: [],
        showcase: ss.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, us.h)(),
        otherPlayer: {
          secrets: ws.achSecrets
        }
      }
    }

    function ks(ss, ws) {
      var Gs, ns, cs;
      return null !== (Gs = (0, us.b)(null !== (ns = null === (cs = ss.otherPlayer) || void 0 === cs ? void 0 : cs.secrets) && void 0 !== ns ? ns : {}, ws)) && void 0 !== Gs ? Gs : 0
    }

    function Qs(ss) {
      const ws = new Map;
      for (const {
          definition: us
        }
        of ss) {
        var Gs;
        if (us.hint) ws.set(us.hint, (null !== (Gs = ws.get(us.hint)) && void 0 !== Gs ? Gs : 0) + 1)
      }
      return [...ws]
    }

    function Ms(ss, ws) {
      const Gs = (0, cs.n)(ws),
        us = Gs && ss.shown.getAchievementSet(Gs.scope);
      return us && Object.hasOwn(us.achievements, Gs.name) ? xs(ss, us, Gs.name) : null
    }

    function ls(ss, ws) {
      return (0, os.h)(ws) || Object.hasOwn(ss.unlocks, ws)
    }

    function Cs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(ws.achievements).map((Gs => xs(ss, ws, Gs))).filter((ws => ls(ss, ws.key) && (!(0, ns.fb)(ws.definition, Gs) || null !== ws.unlockedAt)))
    }

    function ms(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        us = 0,
        Es = 0,
        Ks = 0;
      const bs = [];
      for (const os of (0, ns.$)(ws, Gs)) {
        const Gs = (0, cs.h)(ws.scope, os);
        if (!ls(ss, Gs)) continue;
        bs.push(os);
        const Zs = (0, ns.Z)(ws.achievements[os]);
        Ks += Zs, Object.hasOwn(ss.unlocks, Gs) && (us++, Es += Object.hasOwn(ss.claims, Gs) ? Zs : 0)
      }
      return us = Math.min(bs.length, us + ks(ss, ws.scope)), {
        scope: ws.scope,
        unlocked: us,
        total: bs.length,
        toClaim: ss.unclaimed.filter((ss => {
          const Gs = (0, cs.n)(ss);
          return (null === Gs || void 0 === Gs ? void 0 : Gs.scope) === ws.scope && bs.includes(Gs.name)
        })).length,
        earnedXp: Es,
        totalXp: Ks,
        fraction: 0 === bs.length ? 0 : us / bs.length,
        mastered: bs.length > 0 && us === bs.length
      }
    }

    function gs(ss) {
      return null === ss.progress ? 0 : ss.progress.value / ss.progress.target
    }

    function rs(ss) {
      return null === ss.unlockedAt && !ss.hidden && !(0, ns.fb)(ss.definition) && null !== ss.progress && ss.progress.value > 0
    }

    function Ds(ss, ws) {
      return gs(ws) - gs(ss) || ss.xp - ws.xp
    }
    const ys = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function Fs(ss) {
      let ws = ss,
        Gs = "";
      for (const [us, ns] of ys)
        for (; ws >= us;) Gs += ns, ws -= us;
      return Gs
    }
  },
  40820: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      h: () => us,
      j: () => Ks
    });
    const us = "Plugin|Achievements",
      ns = 8,
      cs = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function Es(ss) {
      return "object" === typeof ss && null !== ss && !Array.isArray(ss)
    }

    function Ks(ss) {
      return Es(ss) && cs.includes(ss.achKind) ? ss : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  45457: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);