export const id = 278;
export const ids = [278];
export const modules = {
  44492: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => vs
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(1467),
      bs = qs(39166),
      gs = qs(1552);

    function vs(ss) {
      let {
        view: Ms,
        className: qs
      } = ss;
      const {
        t: Ps
      } = (0, Ys.H)(), vs = (0, bs.p)(Ps, Ms);
      return null !== vs && (0, gs.jsx)("span", {
        className: as()("AchievementProgressNote", qs),
        title: Ps("achievements:progressLimitDetail"),
        children: vs
      })
    }
  },
  44485: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Fs
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(1467),
      bs = qs(1713),
      gs = qs(39166),
      vs = qs(1552);

    function Fs(ss) {
      let {
        rarity: Ms,
        className: qs
      } = ss;
      const {
        t: Ps,
        selectedLanguage: Fs
      } = (0, Ys.H)();
      return (0, vs.jsxs)("span", {
        className: as()("AchievementRarityLabel", `AchievementRarity-${Ms.tier}`, qs),
        children: [(0, vs.jsx)(bs.c, {
          name: "gem"
        }), (0, gs.r)(Ps, Fs.code, Ms)]
      })
    }
  },
  44448: (ss, Ms, qs) => {
    qs.d(Ms, {
      A: () => Bs,
      D: () => zs,
      d: () => os,
      h: () => Xs,
      j: () => is,
      l: () => gs,
      p: () => ds,
      q: () => Ds,
      t: () => ts,
      w: () => Os,
      y: () => Fs
    });
    var Ps = qs(39141),
      as = qs(44405),
      Ys = qs(44457);

    function bs(ss) {
      var Ms, qs;
      const Ps = ss.filter((ss => null !== ss.unlockedAt)),
        as = null !== (Ms = Ps.at(-1)) && void 0 !== Ms ? Ms : ss[0],
        Ys = null !== (qs = ss.slice(null === as.unlockedAt ? 0 : ss.indexOf(as) + 1).find((ss => null === ss.unlockedAt))) && void 0 !== qs ? qs : null,
        bs = Ps.filter((ss => ss.toClaim));
      return {
        key: ss[0].key,
        tiers: ss,
        face: as,
        next: Ys,
        toClaim: bs
      }
    }

    function gs(ss) {
      if (0 === ss.toClaim.length) return null;
      const Ms = ss.toClaim.filter((ss => ss.claimableHere)),
        qs = Ms.length > 0 ? Ms : ss.toClaim;
      let Ps = 0;
      for (const as of qs) Ps += as.xp;
      return {
        keys: Ms.map((ss => ss.key)),
        xp: Ps,
        rewards: (0, as.k)(qs.map((ss => ss.reward))),
        here: Ms.length > 0
      }
    }

    function vs(ss) {
      let Ms = null;
      for (const qs of ss.toClaim) qs.claimableHere && (null === Ms || qs.unlockedAt > Ms) && (Ms = qs.unlockedAt);
      return Ms
    }

    function Fs(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Xs((0, Ys.r)(ss, Ms, qs).filter((ss => !(0, Ps.X)(ss.definition, qs))), (0, Ps.M)(Ms))
    }

    function zs(ss, Ms) {
      return (0, Ps.T)(ss, Ms).length > 0
    }

    function Xs(ss, Ms) {
      const qs = new Map(ss.map((ss => [ss.id, ss]))),
        Ps = new Map;
      for (const Ys of Ms) {
        const ss = Ys.ids.flatMap((ss => {
          var Ms;
          return null !== (Ms = qs.get(ss)) && void 0 !== Ms ? Ms : []
        }));
        for (const Ms of Ys.ids) Ps.set(Ms, ss)
      }
      const as = [];
      for (const Ys of ss) {
        const ss = Ps.get(Ys.id);
        ss ? ss[0] === Ys && as.push(bs(ss)) : as.push(bs([Ys]))
      }
      return as
    }

    function ds(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const qs = ss.scopes.filter((ss => ss !== Ps.V)),
        as = ss => {
          if (ss.scope === Ps.V) return qs.length;
          const Ms = qs.indexOf(ss.scope);
          return -1 === Ms ? qs.length + 1 : Ms
        };
      return ss.shown.sets.filter((ss => zs(ss, Ms))).sort(((ss, Ms) => as(ss) - as(Ms)))
    }

    function os(ss, Ms) {
      return ss.tiers.some((ss => ss.key === Ms))
    }

    function Bs(ss, Ms) {
      var qs;
      return null !== (qs = ss.tiers.find((ss => ss.key === Ms))) && void 0 !== qs ? qs : ss.face
    }

    function Os(ss, Ms) {
      return ss.tiers.filter((ss => ss !== Ms))
    }

    function is(ss, Ms) {
      var qs;
      return null !== (qs = ss.find((ss => os(ss, Ms)))) && void 0 !== qs ? qs : null
    }

    function Ds(ss) {
      var Ms, qs;
      let Ps = null;
      for (const bs of ss) {
        var as;
        const {
          next: ss
        } = bs;
        if (!ss || !(0, Ys.w)(ss)) continue;
        const Ms = null === (as = Ps) || void 0 === as ? void 0 : as.next;
        (!Ms || (0, Ys.i)(ss, Ms) < 0) && (Ps = bs)
      }
      return null !== (Ms = null === (qs = Ps) || void 0 === qs ? void 0 : qs.key) && void 0 !== Ms ? Ms : null
    }

    function ts(ss, Ms) {
      var qs, Ps, as, bs, gs;
      let Fs = null;
      for (const Ys of Ms) {
        const ss = vs(Ys);
        null !== ss && (null === Fs || ss > Fs.at) && (Fs = {
          key: Ys.key,
          at: ss
        })
      }
      if (Fs) return Fs.key;
      const zs = null === (qs = Ms[0]) || void 0 === qs ? void 0 : qs.face.scope,
        Xs = void 0 !== zs && ss.scopes.includes(zs) ? Ds(Ms) : null;
      if (null !== Xs) return Xs;
      const ds = null !== (Ps = null !== (as = null !== (bs = Ms.find((ss => {
        let {
          next: Ms
        } = ss;
        return null !== Ms && (0, Ys.w)(Ms)
      }))) && void 0 !== bs ? bs : Ms.find((ss => {
        let {
          next: Ms
        } = ss;
        return null !== Ms && !Ms.hidden
      }))) && void 0 !== as ? as : Ms.find((ss => {
        let {
          next: Ms
        } = ss;
        return null !== Ms
      }))) && void 0 !== Ps ? Ps : Ms[0];
      return null !== (gs = null === ds || void 0 === ds ? void 0 : ds.key) && void 0 !== gs ? gs : null
    }
  },
  44470: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Xs,
      h: () => os,
      j: () => ts,
      m: () => is,
      p: () => Os,
      r: () => Bs,
      s: () => Gs
    });
    var Ps = qs(60),
      as = qs(39141),
      Ys = qs(44448),
      bs = qs(39166),
      gs = qs(44457);
    const vs = 6e4,
      Fs = 60 * vs,
      zs = 24 * Fs;

    function Xs(ss, Ms) {
      const qs = ss - Ms;
      return qs <= 0 ? null : qs >= zs ? {
        unit: "days",
        count: Math.floor(qs / zs)
      } : qs >= Fs ? {
        unit: "hours",
        count: Math.floor(qs / Fs)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(qs / vs))
      }
    }

    function ds(ss, Ms) {
      return void 0 === ss.retiresAt || (0, as.X)(ss, Ms) ? null : Date.parse(ss.retiresAt)
    }

    function os(ss, Ms) {
      let qs = null;
      for (const Ps of ss.tiers) {
        const ss = null === Ps.unlockedAt ? ds(Ps.definition, Ms) : null;
        null !== ss && (null === qs || ss < qs) && (qs = ss)
      }
      return qs
    }

    function Bs(ss) {
      const Ms = Object.values(ss.achievements).map((ss => {
        let {
          retiresAt: Ms
        } = ss;
        return void 0 === Ms ? Number.NaN : Date.parse(Ms)
      }));
      return Ms.length > 0 && !Number.isNaN(Ms[0]) && Ms.every((ss => ss === Ms[0])) ? Ms[0] : null
    }

    function Os(ss) {
      if (void 0 === ss.retiresAt) return null;
      const Ms = void 0 === ss.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(ss.addedAt);
      return Math.max(Ms, Date.parse(ss.retiresAt) - zs)
    }

    function is(ss, Ms, qs, Ps) {
      let {
        definition: Ys,
        unlockedAt: gs
      } = qs;
      const vs = null === gs ? ds(Ys, Ps) : null,
        Fs = null === vs ? null : Xs(vs, Ps);
      if (null !== Fs) return (0, bs.l)(ss, Ms, Fs);
      if (!(0, as.X)(Ys, Ps)) return null;
      const zs = Os(Ys);
      return null === zs ? ss("achievements:limitedTime") : ss("achievements:limitedTimeOn", {
        date: (0, bs.f)(Ms, zs)
      })
    }

    function Ds(ss, Ms, qs) {
      const Ps = Object.keys(Ms.achievements).filter((ss => (0, as.X)(Ms.achievements[ss], qs))).map((qs => (0, gs.n)(ss, Ms, qs))).filter((ss => null !== ss.unlockedAt)),
        bs = Object.keys(Ms.counters).map((ss => ({
          counter: ss,
          ids: (0, as.E)(Ms, ss)
        })));
      return (0, Ys.h)(Ps, bs)
    }

    function ts(ss, Ms) {
      const qs = [],
        Ps = [];
      for (const as of ss.shown.sets) {
        const bs = Ds(ss, as, Ms);
        0 !== bs.length && ((0, Ys.D)(as, Ms) ? qs.push(...bs) : Ps.push({
          set: as,
          badges: bs
        }))
      }
      return qs.length > 0 ? [{
        set: null,
        badges: qs
      }, ...Ps] : Ps
    }

    function Gs(ss) {
      const [Ms, qs] = (0, Ps.useState)(Date.now);
      let as = Number.POSITIVE_INFINITY;
      for (const Ps of ss)
        for (const ss of Object.values(Ps.achievements)) {
          var Ys;
          as = Math.min(as, null !== (Ys = ds(ss, Ms)) && void 0 !== Ys ? Ys : Number.POSITIVE_INFINITY)
        }
      return (0, Ps.useEffect)((() => {
        if (as === Number.POSITIVE_INFINITY) return;
        const ss = setTimeout((() => {
          qs(Date.now())
        }), Math.min(vs, as - Ms));
        return () => {
          clearTimeout(ss)
        }
      }), [Ms, as]), Ms
    }
  },
  44457: (ss, Ms, qs) => {
    qs.d(Ms, {
      A: () => Ws,
      e: () => os,
      i: () => Us,
      j: () => is,
      n: () => ds,
      q: () => Os,
      r: () => Ds,
      t: () => Bs,
      w: () => Zs,
      y: () => ts
    });
    var Ps = qs(110),
      as = qs(39141),
      Ys = qs(39154),
      bs = qs(39149),
      gs = qs(44416),
      vs = qs(39195);
    const Fs = new Map;

    function zs(ss) {
      let Ms = Fs.get(ss);
      if (!Ms) {
        Ms = new Map;
        for (const qs of (0, as.M)(ss)) qs.ids.forEach(((ss, Ps) => {
          Ms.set(ss, {
            index: Ps + 1,
            count: qs.ids.length
          })
        }));
        Fs.set(ss, Ms)
      }
      return Ms
    }

    function Xs(ss, Ms) {
      var qs;
      const Ps = null === (qs = Ms.progress) || void 0 === qs ? void 0 : qs.counter;
      return ss.scope === as.V && void 0 !== Ps && as.w.includes(Ps)
    }

    function ds(ss, Ms, qs) {
      var gs, vs, Fs, ds;
      const os = Ms.achievements[qs],
        Bs = (0, Ys.h)(Ms.scope, qs),
        Os = Object.hasOwn(ss.unlocks, Bs) ? ss.unlocks[Bs] : null,
        is = null !== Os && !Object.hasOwn(ss.claims, Bs),
        Ds = null !== (gs = null === (vs = os.progress) || void 0 === vs ? void 0 : vs.target) && void 0 !== gs ? gs : 0,
        ts = os.progress && (0, Ys.h)(Ms.scope, os.progress.counter),
        Gs = ts && Object.hasOwn(ss.counters, ts) ? ss.counters[ts] : 0,
        Zs = void 0 !== ss.otherPlayer,
        Us = !Zs && null === Os && void 0 !== os.progress && Ds > 1;
      return {
        key: Bs,
        scope: Ms.scope,
        id: qs,
        definition: os,
        difficulty: (0, as.C)(os),
        xp: (0, as.P)(os),
        unlockedAt: Os,
        undated: Zs && null !== Os,
        toClaim: is,
        claimableHere: is && bs.g.isClaimableIn(Bs, ss.rewardScopes),
        reward: bs.g.getReward(Bs),
        progress: Us ? {
          value: Math.min(Gs, Ds),
          target: Ds
        } : null,
        tier: null !== (Fs = zs(Ms).get(qs)) && void 0 !== Fs ? Fs : null,
        hidden: null === Os && !0 === os.secret,
        meta: Xs(Ms, os),
        progressLimit: (0, as.H)(Ms, os),
        companion: null === Os ? null : null !== (ds = (0, Ps.b)(ss.companions, Bs)) && void 0 !== ds ? ds : null
      }
    }

    function os(ss, Ms, qs) {
      var as, Ys;
      const Fs = (0, Ps.i)();
      for (const Ps of Ms.achUnlocked) Fs[Ps] = 0;
      return {
        hasRecord: !0,
        releasedScopes: qs,
        shown: (0, gs.e)(bs.g, qs).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: Fs,
        claims: Fs,
        counters: (0, Ps.i)(),
        xp: null !== (as = ss.achXp) && void 0 !== as ? as : 0,
        level: (0, vs.j)(null !== (Ys = ss.achXp) && void 0 !== Ys ? Ys : 0),
        unclaimed: [],
        claimable: [],
        showcase: ss.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, Ps.i)(),
        otherPlayer: {
          secrets: Ms.achSecrets
        }
      }
    }

    function Bs(ss, Ms) {
      var qs, as, Ys;
      return null !== (qs = (0, Ps.b)(null !== (as = null === (Ys = ss.otherPlayer) || void 0 === Ys ? void 0 : Ys.secrets) && void 0 !== as ? as : {}, Ms)) && void 0 !== qs ? qs : 0
    }

    function Os(ss) {
      const Ms = new Map;
      for (const {
          definition: Ps
        }
        of ss) {
        var qs;
        if (Ps.hint) Ms.set(Ps.hint, (null !== (qs = Ms.get(Ps.hint)) && void 0 !== qs ? qs : 0) + 1)
      }
      return [...Ms]
    }

    function is(ss, Ms) {
      const qs = (0, Ys.k)(Ms),
        Ps = qs && ss.shown.getAchievementSet(qs.scope);
      return Ps && Object.hasOwn(Ps.achievements, qs.name) ? ds(ss, Ps, qs.name) : null
    }

    function Ds(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(Ms.achievements).map((qs => ds(ss, Ms, qs))).filter((ss => !(0, as.X)(ss.definition, qs) || null !== ss.unlockedAt))
    }

    function ts(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        Ps = 0,
        bs = 0,
        gs = 0;
      const vs = (0, as.T)(Ms, qs);
      for (const Fs of vs) {
        const qs = (0, as.P)(Ms.achievements[Fs]);
        gs += qs;
        const vs = (0, Ys.h)(Ms.scope, Fs);
        Object.hasOwn(ss.unlocks, vs) && (Ps++, bs += Object.hasOwn(ss.claims, vs) ? qs : 0)
      }
      return Ps = Math.min(vs.length, Ps + Bs(ss, Ms.scope)), {
        scope: Ms.scope,
        unlocked: Ps,
        total: vs.length,
        toClaim: ss.unclaimed.filter((ss => {
          const qs = (0, Ys.k)(ss);
          return (null === qs || void 0 === qs ? void 0 : qs.scope) === Ms.scope && vs.includes(qs.name)
        })).length,
        earnedXp: bs,
        totalXp: gs,
        fraction: 0 === vs.length ? 0 : Ps / vs.length,
        mastered: vs.length > 0 && Ps === vs.length
      }
    }

    function Gs(ss) {
      return null === ss.progress ? 0 : ss.progress.value / ss.progress.target
    }

    function Zs(ss) {
      return null === ss.unlockedAt && !ss.hidden && !(0, as.X)(ss.definition) && null !== ss.progress && ss.progress.value > 0
    }

    function Us(ss, Ms) {
      return Gs(Ms) - Gs(ss) || ss.xp - Ms.xp
    }
    const Qs = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function Ws(ss) {
      let Ms = ss,
        qs = "";
      for (const [Ps, as] of Qs)
        for (; Ms >= Ps;) qs += as, Ms -= Ps;
      return qs
    }
  },
  39184: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ds,
      e: () => os,
      g: () => ts
    });
    var Ps = qs(60),
      as = qs(1998),
      Ys = qs.n(as),
      bs = qs(753),
      gs = qs(2168),
      vs = qs(1831),
      Fs = qs(2002),
      zs = qs(1368);
    const Xs = new(Ys())({
        ttl: 6e4,
        max: 100
      }),
      ds = new Set;

    function os() {
      Xs.clear();
      for (const ss of ds) ss()
    }

    function Bs(ss) {
      var Ms, qs, Ps;
      return `${null!==(Ms=ss.playerUrlId)&&void 0!==Ms?Ms:""}|${null!==(qs=ss.playerLowerCaseName)&&void 0!==qs?qs:""}|${null!==(Ps=ss.achScope)&&void 0!==Ps?Ps:""}|${!0===ss.achAll}`
    }
    const Os = new Set([420, 435]);

    function is(ss, Ms) {
      const qs = Bs(Ms),
        Ps = Xs.get(qs);
      if ((null === Ps || void 0 === Ps ? void 0 : Ps.userContext) === ss) return Ps.response;
      const as = vs.e.makeSocialApiRequest("/social/get-player-achievements", ss, Ms).then((ss => function(ss) {
        var Ms, qs;
        return null === ss.achView ? ss : {
          ...ss,
          achReleasedScopes: null !== (Ms = ss.achReleasedScopes) && void 0 !== Ms ? Ms : [],
          achOwnAll: null !== (qs = ss.achOwnAll) && void 0 !== qs ? qs : null
        }
      }(ss)));
      return Xs.set(qs, {
        userContext: ss,
        response: as
      }), as.catch((ss => {
        var Ms;
        ! function(ss) {
          ss instanceof bs.b && Os.has(ss.httpCode) || (0, gs.reportClientError)("uncaught", ss, `achievements_${(0,Fs.d)(ss)}`)
        }(ss), (null === (Ms = Xs.get(qs)) || void 0 === Ms ? void 0 : Ms.response) === as && Xs.delete(qs)
      })), as
    }

    function Ds(ss) {
      return ss.urlId ? {
        playerUrlId: ss.urlId
      } : {
        playerLowerCaseName: ss.name.toLowerCase()
      }
    }

    function ts(ss) {
      const {
        userContext: Ms,
        isUserContextUpdating: qs
      } = (0, zs.b)(), as = null === ss || void 0 === ss ? void 0 : ss.playerUrlId, Ys = null === ss || void 0 === ss ? void 0 : ss.playerLowerCaseName, bs = null === ss || void 0 === ss ? void 0 : ss.achScope, gs = null === ss || void 0 === ss ? void 0 : ss.achAll, vs = ss && Bs(ss), [Fs, Xs] = (0, Ps.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [os, Os] = (0, Ps.useState)(0);
      return (0, Ps.useEffect)((() => {
        const ss = () => {
          Os((ss => ss + 1))
        };
        return ds.add(ss), () => {
          ds.delete(ss)
        }
      }), []), (0, Ps.useEffect)((() => {
        if (null === vs || qs) return;
        let ss = !0;
        return Xs((ss => ss.key === vs && ss.userContext === Ms && "loaded" === ss.state.status ? ss : {
          key: vs,
          userContext: Ms,
          state: {
            status: "loading"
          }
        })), is(Ms, {
          playerUrlId: as,
          playerLowerCaseName: Ys,
          achScope: bs,
          achAll: gs
        }).then((qs => {
          ss && Xs({
            key: vs,
            userContext: Ms,
            state: {
              status: "loaded",
              response: qs
            }
          })
        })).catch((qs => {
          console.error("Failed to load player achievements", qs), ss && Xs({
            key: vs,
            userContext: Ms,
            state: {
              status: "failed"
            }
          })
        })), () => {
          ss = !1
        }
      }), [vs, qs, Ms, os]), Fs.key === vs ? Fs.state : {
        status: "loading"
      }
    }
  },
  39797: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      g: () => Ps,
      h: () => gs
    });
    const Ps = "Plugin|Achievements",
      as = 8,
      Ys = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function bs(ss) {
      return "object" === typeof ss && null !== ss && !Array.isArray(ss)
    }

    function gs(ss) {
      return bs(ss) && Ys.includes(ss.achKind) ? ss : (console.warn("Ignored a malformed achievements message"), null)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);