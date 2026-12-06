export const id = 278;
export const ids = [278];
export const modules = {
  44543: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => zs
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(1428),
      Ps = ts(39314),
      Os = ts(1516);

    function zs(ss) {
      let {
        view: Cs,
        className: ts
      } = ss;
      const {
        t: ks
      } = (0, Es.F)(), zs = (0, Ps.t)(ks, Cs);
      return null !== zs && (0, Os.jsx)("span", {
        className: os()("AchievementProgressNote", ts),
        title: ks("achievements:progressLimitDetail"),
        children: zs
      })
    }
  },
  44538: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => hs
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(1428),
      Ps = ts(1679),
      Os = ts(39314),
      zs = ts(1516);

    function hs(ss) {
      let {
        rarity: Cs,
        className: ts
      } = ss;
      const {
        t: ks,
        selectedLanguage: hs
      } = (0, Es.F)();
      return (0, zs.jsxs)("span", {
        className: os()("AchievementRarityLabel", `AchievementRarity-${Cs.tier}`, ts),
        children: [(0, zs.jsx)(Ps.c, {
          name: "gem"
        }), (0, Os.w)(ks, hs.code, Cs)]
      })
    }
  },
  44499: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => qs,
      d: () => xs,
      h: () => Ts,
      j: () => Os,
      k: () => Ds,
      l: () => Ms,
      m: () => ws,
      q: () => Hs,
      r: () => hs,
      u: () => fs,
      w: () => ps
    });
    var ks = ts(39294),
      os = ts(44463),
      Es = ts(44505);

    function Ps(ss) {
      var Cs, ts;
      const ks = ss.filter((ss => null !== ss.unlockedAt)),
        os = null !== (Cs = ks.at(-1)) && void 0 !== Cs ? Cs : ss[0],
        Es = null !== (ts = ss.slice(null === os.unlockedAt ? 0 : ss.indexOf(os) + 1).find((ss => null === ss.unlockedAt))) && void 0 !== ts ? ts : null,
        Ps = ks.filter((ss => ss.toClaim));
      return {
        key: ss[0].key,
        tiers: ss,
        face: os,
        next: Es,
        toClaim: Ps
      }
    }

    function Os(ss) {
      if (0 === ss.toClaim.length) return null;
      const Cs = ss.toClaim.filter((ss => ss.claimableHere)),
        ts = Cs.length > 0 ? Cs : ss.toClaim;
      let ks = 0;
      for (const os of ts) ks += os.xp;
      return {
        keys: Cs.map((ss => ss.key)),
        xp: ks,
        rewards: (0, os.f)(ts.map((ss => ss.reward))),
        here: Cs.length > 0
      }
    }

    function zs(ss) {
      let Cs = null;
      for (const ts of ss.toClaim) ts.claimableHere && (null === Cs || ts.unlockedAt > Cs) && (Cs = ts.unlockedAt);
      return Cs
    }

    function hs(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return xs((0, Es.r)(ss, Cs, ts).filter((ss => !(0, ks.fb)(ss.definition, ts))), (0, ks.U)(Cs))
    }

    function ps(ss, Cs) {
      return (0, ks.$)(ss, Cs).length > 0
    }

    function xs(ss, Cs) {
      const ts = new Map(ss.map((ss => [ss.id, ss]))),
        ks = new Map;
      for (const Es of Cs) {
        const ss = Es.ids.flatMap((ss => {
          var Cs;
          return null !== (Cs = ts.get(ss)) && void 0 !== Cs ? Cs : []
        }));
        for (const Cs of Es.ids) ks.set(Cs, ss)
      }
      const os = [];
      for (const Es of ss) {
        const ss = ks.get(Es.id);
        ss ? ss[0] === Es && os.push(Ps(ss)) : os.push(Ps([Es]))
      }
      return os
    }

    function Ds(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const ts = ss.scopes.filter((ss => ss !== ks.cb)),
        os = ss => {
          if (ss.scope === ks.cb) return ts.length;
          const Cs = ts.indexOf(ss.scope);
          return -1 === Cs ? ts.length + 1 : Cs
        };
      return ss.shown.sets.filter((ss => ps(ss, Cs))).sort(((ss, Cs) => os(ss) - os(Cs)))
    }

    function qs(ss, Cs) {
      return ss.tiers.some((ss => ss.key === Cs))
    }

    function fs(ss, Cs) {
      var ts;
      return null !== (ts = ss.tiers.find((ss => ss.key === Cs))) && void 0 !== ts ? ts : ss.face
    }

    function Hs(ss, Cs) {
      return ss.tiers.filter((ss => ss !== Cs))
    }

    function Ts(ss, Cs) {
      var ts;
      return null !== (ts = ss.find((ss => qs(ss, Cs)))) && void 0 !== ts ? ts : null
    }

    function Ms(ss) {
      var Cs, ts;
      let ks = null;
      for (const Ps of ss) {
        var os;
        const {
          next: ss
        } = Ps;
        if (!ss || !(0, Es.w)(ss)) continue;
        const Cs = null === (os = ks) || void 0 === os ? void 0 : os.next;
        (!Cs || (0, Es.g)(ss, Cs) < 0) && (ks = Ps)
      }
      return null !== (Cs = null === (ts = ks) || void 0 === ts ? void 0 : ts.key) && void 0 !== Cs ? Cs : null
    }

    function ws(ss, Cs) {
      var ts, ks, os, Ps, Os;
      let hs = null;
      for (const Es of Cs) {
        const ss = zs(Es);
        null !== ss && (null === hs || ss > hs.at) && (hs = {
          key: Es.key,
          at: ss
        })
      }
      if (hs) return hs.key;
      const ps = null === (ts = Cs[0]) || void 0 === ts ? void 0 : ts.face.scope,
        xs = void 0 !== ps && ss.scopes.includes(ps) ? Ms(Cs) : null;
      if (null !== xs) return xs;
      const Ds = null !== (ks = null !== (os = null !== (Ps = Cs.find((ss => {
        let {
          next: Cs
        } = ss;
        return null !== Cs && (0, Es.w)(Cs)
      }))) && void 0 !== Ps ? Ps : Cs.find((ss => {
        let {
          next: Cs
        } = ss;
        return null !== Cs && !Cs.hidden
      }))) && void 0 !== os ? os : Cs.find((ss => {
        let {
          next: Cs
        } = ss;
        return null !== Cs
      }))) && void 0 !== ks ? ks : Cs[0];
      return null !== (Os = null === Ds || void 0 === Ds ? void 0 : Ds.key) && void 0 !== Os ? Os : null
    }
  },
  44514: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => xs,
      f: () => qs,
      j: () => ws,
      m: () => Ts,
      n: () => Hs,
      q: () => fs,
      s: () => Xs
    });
    var ks = ts(49),
      os = ts(39294),
      Es = ts(44499),
      Ps = ts(39314),
      Os = ts(44505);
    const zs = 6e4,
      hs = 60 * zs,
      ps = 24 * hs;

    function xs(ss, Cs) {
      const ts = ss - Cs;
      return ts <= 0 ? null : ts >= ps ? {
        unit: "days",
        count: Math.floor(ts / ps)
      } : ts >= hs ? {
        unit: "hours",
        count: Math.floor(ts / hs)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(ts / zs))
      }
    }

    function Ds(ss, Cs) {
      return void 0 === ss.retiresAt || (0, os.fb)(ss, Cs) ? null : Date.parse(ss.retiresAt)
    }

    function qs(ss, Cs) {
      let ts = null;
      for (const ks of ss.tiers) {
        const ss = null === ks.unlockedAt ? Ds(ks.definition, Cs) : null;
        null !== ss && (null === ts || ss < ts) && (ts = ss)
      }
      return ts
    }

    function fs(ss) {
      const Cs = Object.values(ss.achievements).map((ss => {
        let {
          retiresAt: Cs
        } = ss;
        return void 0 === Cs ? Number.NaN : Date.parse(Cs)
      }));
      return Cs.length > 0 && !Number.isNaN(Cs[0]) && Cs.every((ss => ss === Cs[0])) ? Cs[0] : null
    }

    function Hs(ss) {
      if (void 0 === ss.retiresAt) return null;
      const Cs = void 0 === ss.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(ss.addedAt);
      return Math.max(Cs, Date.parse(ss.retiresAt) - ps)
    }

    function Ts(ss, Cs, ts, ks) {
      let {
        definition: Es,
        unlockedAt: Os
      } = ts;
      const zs = null === Os ? Ds(Es, ks) : null,
        hs = null === zs ? null : xs(zs, ks);
      if (null !== hs) return (0, Ps.q)(ss, Cs, hs);
      if (!(0, os.fb)(Es, ks)) return null;
      const ps = Hs(Es);
      return null === ps ? ss("achievements:limitedTime") : ss("achievements:limitedTimeOn", {
        date: (0, Ps.g)(Cs, ps)
      })
    }

    function Ms(ss, Cs, ts) {
      const ks = Object.keys(Cs.achievements).filter((ss => (0, os.fb)(Cs.achievements[ss], ts))).map((ts => (0, Os.m)(ss, Cs, ts))).filter((ss => null !== ss.unlockedAt)),
        Ps = Object.keys(Cs.counters).map((ss => ({
          counter: ss,
          ids: (0, os.J)(Cs, ss)
        })));
      return (0, Es.d)(ks, Ps)
    }

    function ws(ss, Cs) {
      const ts = [],
        ks = [];
      for (const os of ss.shown.sets) {
        const Ps = Ms(ss, os, Cs);
        0 !== Ps.length && ((0, Es.w)(os, Cs) ? ts.push(...Ps) : ks.push({
          set: os,
          badges: Ps
        }))
      }
      return ts.length > 0 ? [{
        set: null,
        badges: ts
      }, ...ks] : ks
    }

    function Xs(ss) {
      const [Cs, ts] = (0, ks.useState)(Date.now);
      let os = Number.POSITIVE_INFINITY;
      for (const ks of ss)
        for (const ss of Object.values(ks.achievements)) {
          var Es;
          os = Math.min(os, null !== (Es = Ds(ss, Cs)) && void 0 !== Es ? Es : Number.POSITIVE_INFINITY)
        }
      return (0, ks.useEffect)((() => {
        if (os === Number.POSITIVE_INFINITY) return;
        const ss = setTimeout((() => {
          ts(Date.now())
        }), Math.min(zs, os - Cs));
        return () => {
          clearTimeout(ss)
        }
      }), [Cs, os]), Cs
    }
  },
  44505: (ss, Cs, ts) => {
    ts.d(Cs, {
      A: () => ns,
      e: () => qs,
      g: () => Ss,
      k: () => Ts,
      m: () => Ds,
      p: () => Hs,
      r: () => Ms,
      s: () => fs,
      w: () => As,
      z: () => ws
    });
    var ks = ts(110),
      os = ts(39294),
      Es = ts(39305),
      Ps = ts(39297),
      Os = ts(44476),
      zs = ts(39333);
    const hs = new Map;

    function ps(ss) {
      let Cs = hs.get(ss);
      if (!Cs) {
        Cs = new Map;
        for (const ts of (0, os.U)(ss)) ts.ids.forEach(((ss, ks) => {
          Cs.set(ss, {
            index: ks + 1,
            count: ts.ids.length
          })
        }));
        hs.set(ss, Cs)
      }
      return Cs
    }

    function xs(ss, Cs) {
      var ts;
      const ks = null === (ts = Cs.progress) || void 0 === ts ? void 0 : ts.counter;
      return ss.scope === os.cb && void 0 !== ks && os.y.includes(ks)
    }

    function Ds(ss, Cs, ts) {
      var Os, zs, hs, Ds;
      const qs = Cs.achievements[ts],
        fs = (0, Es.e)(Cs.scope, ts),
        Hs = Object.hasOwn(ss.unlocks, fs) ? ss.unlocks[fs] : null,
        Ts = null !== Hs && !Object.hasOwn(ss.claims, fs),
        Ms = null !== (Os = null === (zs = qs.progress) || void 0 === zs ? void 0 : zs.target) && void 0 !== Os ? Os : 0,
        ws = qs.progress && (0, Es.e)(Cs.scope, qs.progress.counter),
        Xs = ws && Object.hasOwn(ss.counters, ws) ? ss.counters[ws] : 0,
        As = void 0 !== ss.otherPlayer,
        Ss = !As && null === Hs && void 0 !== qs.progress && Ms > 1;
      return {
        key: fs,
        scope: Cs.scope,
        id: ts,
        definition: qs,
        difficulty: (0, os.H)(qs),
        xp: (0, os.Y)(qs),
        unlockedAt: Hs,
        undated: As && null !== Hs,
        toClaim: Ts,
        claimableHere: Ts && Ps.c.isClaimableIn(fs, ss.rewardScopes),
        reward: Ps.c.getReward(fs),
        progress: Ss ? {
          value: Math.min(Xs, Ms),
          target: Ms
        } : null,
        tier: null !== (hs = ps(Cs).get(ts)) && void 0 !== hs ? hs : null,
        hidden: null === Hs && !0 === qs.secret,
        meta: xs(Cs, qs),
        progressLimit: (0, os.N)(Cs, qs),
        companion: null === Hs ? null : null !== (Ds = (0, ks.b)(ss.companions, fs)) && void 0 !== Ds ? Ds : null
      }
    }

    function qs(ss, Cs, ts) {
      var os, Es;
      const hs = (0, ks.g)();
      for (const ks of Cs.achUnlocked) hs[ks] = 0;
      return {
        hasRecord: !0,
        releasedScopes: ts,
        shown: (0, Os.e)(Ps.c, ts).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: hs,
        claims: hs,
        counters: (0, ks.g)(),
        xp: null !== (os = ss.achXp) && void 0 !== os ? os : 0,
        level: (0, zs.k)(null !== (Es = ss.achXp) && void 0 !== Es ? Es : 0),
        unclaimed: [],
        claimable: [],
        showcase: ss.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, ks.g)(),
        otherPlayer: {
          secrets: Cs.achSecrets
        }
      }
    }

    function fs(ss, Cs) {
      var ts, os, Es;
      return null !== (ts = (0, ks.b)(null !== (os = null === (Es = ss.otherPlayer) || void 0 === Es ? void 0 : Es.secrets) && void 0 !== os ? os : {}, Cs)) && void 0 !== ts ? ts : 0
    }

    function Hs(ss) {
      const Cs = new Map;
      for (const {
          definition: ks
        }
        of ss) {
        var ts;
        if (ks.hint) Cs.set(ks.hint, (null !== (ts = Cs.get(ks.hint)) && void 0 !== ts ? ts : 0) + 1)
      }
      return [...Cs]
    }

    function Ts(ss, Cs) {
      const ts = (0, Es.j)(Cs),
        ks = ts && ss.shown.getAchievementSet(ts.scope);
      return ks && Object.hasOwn(ks.achievements, ts.name) ? Ds(ss, ks, ts.name) : null
    }

    function Ms(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(Cs.achievements).map((ts => Ds(ss, Cs, ts))).filter((ss => !(0, os.fb)(ss.definition, ts) || null !== ss.unlockedAt))
    }

    function ws(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        ks = 0,
        Ps = 0,
        Os = 0;
      const zs = (0, os.$)(Cs, ts);
      for (const hs of zs) {
        const ts = (0, os.Y)(Cs.achievements[hs]);
        Os += ts;
        const zs = (0, Es.e)(Cs.scope, hs);
        Object.hasOwn(ss.unlocks, zs) && (ks++, Ps += Object.hasOwn(ss.claims, zs) ? ts : 0)
      }
      return ks = Math.min(zs.length, ks + fs(ss, Cs.scope)), {
        scope: Cs.scope,
        unlocked: ks,
        total: zs.length,
        toClaim: ss.unclaimed.filter((ss => {
          const ts = (0, Es.j)(ss);
          return (null === ts || void 0 === ts ? void 0 : ts.scope) === Cs.scope && zs.includes(ts.name)
        })).length,
        earnedXp: Ps,
        totalXp: Os,
        fraction: 0 === zs.length ? 0 : ks / zs.length,
        mastered: zs.length > 0 && ks === zs.length
      }
    }

    function Xs(ss) {
      return null === ss.progress ? 0 : ss.progress.value / ss.progress.target
    }

    function As(ss) {
      return null === ss.unlockedAt && !ss.hidden && !(0, os.fb)(ss.definition) && null !== ss.progress && ss.progress.value > 0
    }

    function Ss(ss, Cs) {
      return Xs(Cs) - Xs(ss) || ss.xp - Cs.xp
    }
    const us = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function ns(ss) {
      let Cs = ss,
        ts = "";
      for (const [ks, os] of us)
        for (; Cs >= ks;) ts += os, Cs -= ks;
      return ts
    }
  },
  39328: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ms,
      g: () => qs,
      i: () => ws
    });
    var ks = ts(49),
      os = ts(1985),
      Es = ts.n(os),
      Ps = ts(692),
      Os = ts(2126),
      zs = ts(1824),
      hs = ts(1994),
      ps = ts(1343);
    const xs = new(Es())({
        ttl: 6e4,
        max: 100
      }),
      Ds = new Set;

    function qs() {
      xs.clear();
      for (const ss of Ds) ss()
    }

    function fs(ss) {
      var Cs, ts, ks;
      return `${null!==(Cs=ss.playerUrlId)&&void 0!==Cs?Cs:""}|${null!==(ts=ss.playerLowerCaseName)&&void 0!==ts?ts:""}|${null!==(ks=ss.achScope)&&void 0!==ks?ks:""}|${!0===ss.achAll}`
    }
    const Hs = new Set([420, 435]);

    function Ts(ss, Cs) {
      const ts = fs(Cs),
        ks = xs.get(ts);
      if ((null === ks || void 0 === ks ? void 0 : ks.userContext) === ss) return ks.response;
      const os = zs.e.makeSocialApiRequest("/social/get-player-achievements", ss, Cs).then((ss => function(ss) {
        var Cs, ts;
        return null === ss.achView ? ss : {
          ...ss,
          achReleasedScopes: null !== (Cs = ss.achReleasedScopes) && void 0 !== Cs ? Cs : [],
          achOwnAll: null !== (ts = ss.achOwnAll) && void 0 !== ts ? ts : null
        }
      }(ss)));
      return xs.set(ts, {
        userContext: ss,
        response: os
      }), os.catch((ss => {
        var Cs;
        ! function(ss) {
          ss instanceof Ps.b && Hs.has(ss.httpCode) || (0, Os.reportClientError)("uncaught", ss, `achievements_${(0,hs.d)(ss)}`)
        }(ss), (null === (Cs = xs.get(ts)) || void 0 === Cs ? void 0 : Cs.response) === os && xs.delete(ts)
      })), os
    }

    function Ms(ss) {
      return ss.urlId ? {
        playerUrlId: ss.urlId
      } : {
        playerLowerCaseName: ss.name.toLowerCase()
      }
    }

    function ws(ss) {
      const {
        userContext: Cs,
        isUserContextUpdating: ts
      } = (0, ps.b)(), os = null === ss || void 0 === ss ? void 0 : ss.playerUrlId, Es = null === ss || void 0 === ss ? void 0 : ss.playerLowerCaseName, Ps = null === ss || void 0 === ss ? void 0 : ss.achScope, Os = null === ss || void 0 === ss ? void 0 : ss.achAll, zs = ss && fs(ss), [hs, xs] = (0, ks.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [qs, Hs] = (0, ks.useState)(0);
      return (0, ks.useEffect)((() => {
        const ss = () => {
          Hs((ss => ss + 1))
        };
        return Ds.add(ss), () => {
          Ds.delete(ss)
        }
      }), []), (0, ks.useEffect)((() => {
        if (null === zs || ts) return;
        let ss = !0;
        return xs((ss => ss.key === zs && ss.userContext === Cs && "loaded" === ss.state.status ? ss : {
          key: zs,
          userContext: Cs,
          state: {
            status: "loading"
          }
        })), Ts(Cs, {
          playerUrlId: os,
          playerLowerCaseName: Es,
          achScope: Ps,
          achAll: Os
        }).then((ts => {
          ss && xs({
            key: zs,
            userContext: Cs,
            state: {
              status: "loaded",
              response: ts
            }
          })
        })).catch((ts => {
          console.error("Failed to load player achievements", ts), ss && xs({
            key: zs,
            userContext: Cs,
            state: {
              status: "failed"
            }
          })
        })), () => {
          ss = !1
        }
      }), [zs, ts, Cs, qs]), hs.key === zs ? hs.state : {
        status: "loading"
      }
    }
  },
  39912: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os,
      h: () => ks,
      l: () => Os
    });
    const ks = "Plugin|Achievements",
      os = 8,
      Es = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function Ps(ss) {
      return "object" === typeof ss && null !== ss && !Array.isArray(ss)
    }

    function Os(ss) {
      return Ps(ss) && Es.includes(ss.achKind) ? ss : (console.warn("Ignored a malformed achievements message"), null)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);