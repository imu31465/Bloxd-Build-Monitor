export const id = 337;
export const ids = [337];
export const modules = {
  44650: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      f: () => Ys,
      h: () => Bs
    });
    var fs = xs(39431);

    function Bs(ss) {
      const ds = new Map;
      for (const fs of ss) {
        var xs;
        if (fs) ds.set(fs.currency, (null !== (xs = ds.get(fs.currency)) && void 0 !== xs ? xs : 0) + fs.amount)
      }
      return [...ds].map((ss => {
        let [ds, xs] = ss;
        return {
          currency: ds,
          amount: xs
        }
      }))
    }

    function Gs(ss) {
      let ds = 0;
      for (const xs of ss.achClaims) ds += xs.achXp;
      return {
        keys: ss.achClaims.map((ss => {
          let {
            achKey: ds
          } = ss;
          return ds
        })),
        xp: ds,
        rewards: Bs(ss.achClaims.map((ss => {
          let {
            achReward: ds
          } = ss;
          return ds && {
            currency: ds.achCurrency,
            amount: ds.achAmount
          }
        }))),
        newLevel: fs.c ? ss.achNewLevel : null
      }
    }

    function Ys(ss, ds) {
      const xs = [ss.newLevel, ds.newLevel].filter((ss => null !== ss));
      return {
        keys: [...ss.keys, ...ds.keys],
        xp: ss.xp + ds.xp,
        rewards: Bs([...ss.rewards, ...ds.rewards]),
        newLevel: 0 === xs.length ? null : Math.max(...xs)
      }
    }
  },
  44657: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ls
    });
    var fs = xs(39395),
      Bs = xs(39369),
      Gs = xs(39389),
      Ys = xs(39407),
      Xs = xs(44661),
      rs = xs(36778),
      Es = xs(39431),
      qs = xs(44672),
      Ns = xs(39416);
    class Ks {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Xs.c)(ds, "all");
        this.record = ss, this.pE = ds, this.isScopeUnlockable = xs, this.releaseNow = fs
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(ss) {
        return Object.hasOwn(this.record.unlocks, ss)
      }
      isClaimed(ss) {
        return Object.hasOwn(this.record.claims, ss)
      }
      isClaimable(ss) {
        return this.isUnlocked(ss) && !this.isClaimed(ss) && null !== this.pE.getDefinition(ss) && this.release.isKeyShown(ss)
      }
      getClaimableKeys() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((ds => {
          var xs;
          return this.isClaimable(ds) && (null === ss || (null === (xs = (0, fs.k)(ds)) || void 0 === xs ? void 0 : xs.scope) === ss)
        })).sort(((ss, ds) => this.record.unlocks[ss] - this.record.unlocks[ds]))
      }
      getCounter(ss, ds) {
        var xs;
        return ss === Bs._ && Bs.A.includes(ds) ? this.getDerivedCounters()[ds] : null !== (xs = this.record.counters[(0, fs.c)(ss, ds)]) && void 0 !== xs ? xs : 0
      }
      getDerivedCounters() {
        const {
          shown: ss
        } = this.release;
        let ds = 0;
        for (const fs in this.record.unlocks) !fs.startsWith(`${Bs._}/`) && ss.getDefinition(fs) && ds++;
        const xs = ss.sets.filter((ds => ds !== ss.globalSet && this.isSetMastered(ds))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: ds,
          achievement_xp: this.getAchievementXp(),
          games_mastered: xs
        }
      }
      getShownDerivedCounters() {
        const ss = this.getDerivedCounters(),
          ds = {};
        for (const xs of Bs.A) {
          const Gs = (0, fs.c)(Bs._, xs);
          this.release.isCounterShown(Gs) && (ds[Gs] = ss[xs])
        }
        return ds
      }
      getAchievementXp() {
        let ss = 0;
        for (const ds in this.record.claims) {
          const xs = this.pE.getDefinition(ds);
          xs && this.isUnlocked(ds) && (ss += (0, Bs.V)(xs))
        }
        return ss
      }
      getPlayXp() {
        var ss;
        return Math.floor(null !== (ss = this.record.counters[fs.b]) && void 0 !== ss ? ss : 0) * rs.e
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, Es.i)(this.getXp())
      }
      isSetMastered(ss) {
        const ds = (0, Bs.W)(ss);
        return (0, Bs.W)(ss, Number.POSITIVE_INFINITY).length > 0 && ds.length > 0 && ds.every((ds => this.isUnlocked((0, fs.c)(ss.scope, ds))))
      }
      applyIncrement(ss, ds, xs, fs) {
        const Bs = this.addToSum(ss, ds, xs);
        return Bs ? this.unlockReachedTargets(Bs, ds, fs) : []
      }
      unlockCounterTargets(ss, ds, xs) {
        const fs = this.getStoredCounterSet(ss, ds, "sum");
        return fs ? this.unlockReachedTargets(fs, ds, xs) : []
      }
      applyMax(ss, ds, xs, fs) {
        return this.raiseCounter(this.getStoredCounterSet(ss, ds, "max"), ss, ds, xs, fs)
      }
      seedCounter(ss, ds, xs, fs) {
        var Bs;
        return this.raiseCounter(null !== (Bs = this.getStoredCounterSet(ss, ds, "sum")) && void 0 !== Bs ? Bs : this.getStoredCounterSet(ss, ds, "max"), ss, ds, xs, fs)
      }
      raiseCounter(ss, ds, xs, Bs, Gs) {
        var Ys;
        if (!ss || !(Number.isSafeInteger(Bs) && Bs >= 0)) return console.warn(`Ignored achievement counter ${ds}/${xs} raised to ${Bs}`), [];
        const Xs = (0, fs.c)(ds, xs);
        return Bs <= (null !== (Ys = this.record.counters[Xs]) && void 0 !== Ys ? Ys : 0) ? [] : (this.record.counters[Xs] = Bs, this.unlockReachedTargets(ss, xs, Gs))
      }
      unlock(ss, ds, xs) {
        return this.unlockWithoutMeta(ss, ds, xs) ? [(0, fs.c)(ss, ds), ...this.evaluateDerivedUnlocks(xs)] : []
      }
      unlockWithoutMeta(ss, ds, xs) {
        const Gs = (0, fs.c)(ss, ds),
          Ys = this.pE.getDefinition(Gs);
        return !Ys || Ys.progress || (0, Bs.bb)(Ys, 1e3 * xs) ? (console.warn(`Ignored direct unlock of achievement ${Gs}`), !1) : !(this.isUnlocked(Gs) || !this.isScopeUnlockable(ss)) && (this.record.unlocks[Gs] = xs, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: ss
        } = this.record, ds = Ns.b.filter((ds => this.isUnlocked(ds) && !ss.includes(ds)));
        return this.record.announcedOutOfGame = (0, Ys.o)([...ss, ...ds]), ds
      }
      markModePlayed(ss, ds) {
        const xs = this.pE.getModeKey(ss);
        return !this.record.modesPlayed.includes(xs) && this.record.modesPlayed.length < Ys.c && this.record.modesPlayed.push(xs), this.evaluateDerivedUnlocks(ds)
      }
      evaluateDerivedUnlocks(ss) {
        const ds = this.release.shown.globalSet,
          xs = [];
        let fs;
        do {
          fs = xs.length;
          const Gs = this.getDerivedCounters();
          for (const fs of Bs.A) Object.hasOwn(ds.counters, fs) && xs.push(...this.unlockTargetsAt(ds, fs, Gs[fs], ss))
        } while (xs.length > fs);
        return xs
      }
      getUnlockSteps(ss) {
        return ss.map((ss => {
          const ds = this.pE.getDefinition(ss);
          return {
            key: ss,
            unlockedAt: this.record.unlocks[ss],
            xp: ds ? (0, Bs.V)(ds) : 0
          }
        }))
      }
      claimWithoutMeta(ss, ds) {
        const xs = (0, fs.k)(ss);
        return !!(xs && this.isClaimable(ss) && this.isScopeUnlockable(xs.scope)) && (this.record.claims[ss] = ds, !0)
      }
      getClaimSteps(ss) {
        const ds = ss.map((ss => {
          const ds = this.pE.getDefinition(ss);
          return ds ? (0, Bs.V)(ds) : 0
        }));
        let xs = this.getXp();
        for (const Bs of ds) xs -= Bs;
        let fs = (0, Es.i)(xs).level;
        return ss.map(((ss, Bs) => {
          xs += ds[Bs];
          const Gs = (0, Es.i)(xs).level,
            Ys = {
              key: ss,
              xp: ds[Bs],
              newLevel: Gs > fs ? Gs : null
            };
          return fs = Gs, Ys
        }))
      }
      setShowcase(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const xs = ss.length <= Ys.g && new Set(ss).size === ss.length && ss.every((ss => this.isUnlocked(ss) && null !== this.pE.getDefinition(ss) && this.release.isKeyShown(ss)));
        return xs && (this.record.showcase = [...ss], this.record.showcaseChosenAt = Math.max(ds, this.record.showcaseChosenAt + 1)), xs
      }
      unlockStoredTargets(ss, ds) {
        const xs = this.pE.getAchievementSet(ss);
        return xs ? Object.keys(xs.counters).flatMap((ss => "derived" === (0, Bs.E)(xs, ss) ? [] : this.unlockReachedTargets(xs, ss, ds))) : []
      }
      getStoredCounterSet(ss, ds, xs) {
        const fs = this.pE.getAchievementSet(ss);
        return fs && Object.hasOwn(fs.counters, ds) && (0, Bs.E)(fs, ds) === xs ? fs : null
      }
      addToSum(ss, ds, xs) {
        var Bs;
        const Gs = this.getStoredCounterSet(ss, ds, "sum");
        if (!Gs || !(Number.isSafeInteger(xs) && xs > 0)) return console.warn(`Ignored achievement increment of ${ss}/${ds} by ${xs}`), null;
        const Ys = (0, fs.c)(ss, ds);
        return this.record.counters[Ys] = (null !== (Bs = this.record.counters[Ys]) && void 0 !== Bs ? Bs : 0) + xs, Gs
      }
      unlockReachedTargets(ss, ds, xs) {
        const Bs = this.unlockTargetsAt(ss, ds, this.record.counters[(0, fs.c)(ss.scope, ds)], xs);
        return Bs.length > 0 ? [...Bs, ...this.evaluateDerivedUnlocks(xs)] : []
      }
      unlockTargetsAt(ss, ds, xs, Gs) {
        const Ys = [];
        if (!this.isScopeUnlockable(ss.scope)) return Ys;
        for (const Xs of (0, Bs.J)(ss, ds)) {
          const ds = (0, fs.c)(ss.scope, Xs),
            rs = ss.achievements[Xs];
          !(0, Bs.bb)(rs, 1e3 * Gs) && !this.isUnlocked(ds) && xs >= rs.progress.target && (this.record.unlocks[ds] = Gs, this.record.showcase = (0, qs.d)(this.pE, ds, this.record.showcase), Ys.push(ds))
        }
        return Ys
      }
    }
    const ws = (0, fs.c)(Bs._, "modes_played");

    function Ls(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gs.f;
      const xs = {
          ...(0, Ys.k)(),
          unlocks: {
            ...ss.unlocks
          },
          claims: {
            ...ss.claims
          },
          counters: {
            ...ss.counters
          }
        },
        fs = (0, Xs.c)(ds, ss.releasedScopes),
        Bs = new Ks(xs, ds, void 0, fs),
        rs = {
          ...ss.counters
        };
      for (const [Gs, Ys] of Object.entries(Bs.getShownDerivedCounters())) Gs !== ws && (rs[Gs] = Ys);
      const Es = Bs.getClaimableKeys();
      return {
        hasRecord: ss.hasRecord,
        releasedScopes: ss.releasedScopes,
        shown: fs.shown,
        scopes: [...ss.scopes],
        rewardScopes: [...ss.rewardScopes],
        unlocks: ss.unlocks,
        claims: ss.claims,
        counters: rs,
        xp: Bs.getXp(),
        level: Bs.getLevel(),
        unclaimed: Es,
        claimable: Es.filter((xs => ds.isClaimableIn(xs, ss.rewardScopes))),
        showcase: fs.shown.getKnownKeys(ss.showcase),
        creatorGames: ss.creatorGames,
        creatorSet: ss.creatorSet,
        companions: ss.companions,
        ...!0 === ss.hidden && {
          hidden: !0
        }
      }
    }
  },
  44646: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      AchievementClientState: () => is,
      achievementClientState: () => us
    });
    var fs = xs(139),
      Bs = xs(19),
      Gs = xs(39389),
      Ys = xs(40001),
      Xs = xs(39407),
      rs = xs(39395),
      Es = xs(44672),
      qs = xs(44669),
      Ns = xs(44650),
      Ks = xs(44657),
      ws = xs(2367),
      Ls = xs(1621),
      Vs = xs(1630);
    class Fs {
      constructor() {
        this.listeners = new Set, this.er = []
      }
      subscribe(ss) {
        return this.listeners.add(ss), this.er.length > 0 && queueMicrotask((() => {
          const ss = this.er;
          this.er = [];
          for (const ds of ss) this.tell(ds)
        })), () => {
          this.listeners.delete(ss)
        }
      }
      emit(ss) {
        0 === this.listeners.size ? this.er.push(ss) : this.tell(ss)
      }
      dropHeld() {
        this.er = []
      }
      tell(ss) {
        for (const ds of this.listeners) ds(ss)
      }
    }
    class is {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gs.f;
        this.sender = ss, this.pE = ds, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new Fs, this.backfills = new Fs, this.claimed = new Fs, this.announced = new Set, this.snapshot = this.buildSnapshot(Os())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      onUnlock(ss) {
        return this.unlocks.subscribe(ss)
      }
      onBackfill(ss) {
        return this.backfills.subscribe(ss)
      }
      onClaimed(ss) {
        return this.claimed.subscribe(ss)
      }
      setRequestSender(ss) {
        const ds = this.sender;
        return this.sender = ss, ds
      }
      applyServerMessage(ss) {
        const ds = (0, Ys.h)(ss);
        ds && this.apply(ds)
      }
      setShowcase(ss) {
        return ss.length <= Xs.g && new Set(ss).size === ss.length && ss.every((ss => Object.hasOwn(this.snapshot.unlocks, ss) && null !== this.snapshot.shown.getDefinition(ss))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...ss]
        }, {
          ...this.snapshot,
          showcase: [...ss]
        })
      }
      claim(ss) {
        const ds = [...new Set(ss)].filter((ss => this.snapshot.claimable.includes(ss)));
        let xs = !1;
        for (let fs = 0; fs < ds.length; fs += Ys.e) {
          const ss = ds.slice(fs, fs + Ys.e);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: ss
            }, this.withClaimed(ss))) break;
          xs = !0
        }
        return xs
      }
      claimAll(ss) {
        const ds = this.snapshot.claimable.filter((ds => {
          var xs;
          return null === ss || (null === (xs = (0, rs.k)(ds)) || void 0 === xs ? void 0 : xs.scope) === ss
        }));
        return ds.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: ss
        }, this.withClaimed(ds))
      }
      sendShown(ss, ds) {
        const xs = this.snapshot;
        return this.snapshot = ds, this.notify(), !!this.sender.send(ss) || (this.snapshot === ds && (this.snapshot = xs, this.notify()), !1)
      }
      apply(ss) {
        switch (ss.achKind) {
          case "snapshot":
            return void this.applySnapshot(ss);
          case "unlock":
            return void this.applyUnlock(ss);
          case "claimed": {
            const ds = (0, Ns.b)(ss);
            return this.markClaimed(ds.keys), this.claimed.emit(ds), void Bs.k.EE("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...ss.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const ds of ss.achKeys) this.announced.add(ds);
            return void this.backfills.emit({
              scope: ss.achScope,
              keys: ss.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(ss.achShown)
        }
      }
      applyShown(ss) {
        const ds = !ss;
        if (ds !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), ds)
            for (const ss of [this.unlocks, this.backfills, this.claimed]) ss.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...Os(),
            ...ds ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(ss) {
        var ds;
        const xs = ss.achCreatorSet;
        for (const fs of this.announced) Object.hasOwn(ss.achUnlocks, fs) || this.announced.delete(fs);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (ds = ss.achReleasedScopes) && void 0 !== ds ? ds : [],
          scopes: ss.achScopes,
          rewardScopes: ss.achRewardScopes,
          unlocks: ps(ss.achUnlocks),
          claims: ps(ss.achClaims),
          counters: ps(ss.achCounters),
          companions: ps(ss.achCompanions),
          showcase: ss.achShowcase,
          creatorGames: ss.achCreatorGames.map((ss => {
            let {
              achScope: ds,
              achGameName: xs,
              achPlayedAt: fs
            } = ss;
            return {
              scope: ds,
              name: xs,
              playedAt: fs
            }
          })),
          creatorSet: xs && {
            game: {
              scope: xs.achScope,
              name: xs.achGameName
            },
            achievements: xs.achAchievements.map((ss => {
              let {
                achId: ds,
                achTitle: xs,
                achDescription: fs,
                achTarget: Bs
              } = ss;
              return {
                id: ds,
                title: xs,
                description: fs,
                ...null === Bs ? {} : {
                  target: Bs
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(ss) {
        const {
          achKey: ds
        } = ss;
        if (this.announced.has(ds)) return;
        this.announced.add(ds);
        const xs = {
            ...this.snapshot.unlocks,
            [ds]: ss.achUnlockedAt
          },
          fs = (0, Es.d)(this.pE, ds, this.snapshot.showcase),
          Bs = this.withCreatorGameFirst(ds, ss.achUnlockedAt),
          Gs = ss.achWith,
          Ys = null === Gs ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [ds]: Gs
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: xs,
          showcase: fs,
          creatorGames: Bs,
          companions: Ys
        }), this.notify(), this.unlocks.emit({
          key: ds,
          unlockedAt: ss.achUnlockedAt,
          companion: Gs
        })
      }
      markClaimed(ss) {
        const ds = this.withClaimed(ss);
        ds !== this.snapshot && (this.snapshot = ds, this.notify())
      }
      withClaimed(ss) {
        const ds = ss.filter((ss => !Object.hasOwn(this.snapshot.claims, ss)));
        if (0 === ds.length) return this.snapshot;
        const xs = Math.floor(Date.now() / 1e3),
          fs = ps(this.snapshot.claims);
        for (const Bs of ds) fs[Bs] = xs;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: fs
        })
      }
      withCreatorGameFirst(ss, ds) {
        var xs;
        const {
          creatorGames: fs,
          creatorSet: Bs
        } = this.snapshot, Gs = null === (xs = (0, rs.k)(ss)) || void 0 === xs ? void 0 : xs.scope;
        if (!Bs || Gs !== Bs.game.scope) return fs;
        const Ys = fs.filter((ss => ss.scope !== Gs));
        return [{
          scope: Gs,
          name: Bs.game.name,
          playedAt: ds
        }, ...Ys].slice(0, Xs.m)
      }
      buildSnapshot(ss) {
        return (0, Ks.b)(ss, this.pE)
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
    }

    function Os() {
      return {
        hasRecord: !1,
        releasedScopes: qs.d.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, fs.f)(),
        claims: (0, fs.f)(),
        counters: (0, fs.f)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, fs.f)()
      }
    }

    function ps(ss) {
      const ds = (0, fs.f)();
      for (const xs in ss) ds[xs] = ss[xs];
      return ds
    }
    const us = new is(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, Vs.e.subscribe("connectedGameChanged", (() => {
          (0, Ls.d)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(ss) {
        if (null === (0, Ls.d)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, Ls.d)().websocketUrl), this.queued.push(ss);
        try {
          this.flush()
        } catch (ds) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", ds), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const ss = Date.now();
        for (; this.sentAtMs.length > 0 && ss - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const ds = this.queued.shift();
          ws.gameBridge.send("achievementRequest", ds), this.sentAtMs.push(ss)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (ss) {
            this.dropQueued(), console.warn("Dropped achievement requests", ss)
          }
        }), this.sentAtMs[0] + 1e4 - ss))
      }
    })
  },
  44669: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => qs,
      h: () => rs,
      l: () => Es
    });
    var fs = xs(39387),
      Bs = xs(3976),
      Gs = xs(39395),
      Ys = xs(39369);

    function Xs(ss) {
      return (0, Bs.f)() || fs.l.includes(ss)
    }

    function rs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, Bs.f)() || (0, fs.h)(ss, ds, xs)
    }

    function Es(ss, ds) {
      return ds === Ys._ || (0, Gs.g)(ds) || ("all" === ss || ss.includes(ds)) && Xs(ds)
    }
    const qs = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, Bs.f)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(qs)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  44661: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Vs
    });
    var fs = xs(139),
      Bs = xs(44669),
      Gs = xs(39395),
      Ys = xs(39389),
      Xs = xs(39369);

    function rs(ss) {
      return (0, Xs.W)(ss, Number.POSITIVE_INFINITY)
    }

    function Es(ss) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rs(ss)).reduce(((ds, xs) => ds + (0, Xs.V)(ss.achievements[xs])), 0)
    }

    function qs(ss, ds, xs) {
      return rs(ss).filter((fs => {
        const Bs = ss.achievements[fs].progress;
        return (null === Bs || void 0 === Bs ? void 0 : Bs.counter) === ds && Bs.target > xs
      }))
    }

    function Ns(ss) {
      const ds = ds => (0, Bs.h)(ss.scope, ds),
        xs = ds => (0, Bs.h)(ss.scope, ds, "counter");
      return Object.keys(ss.achievements).every(ds) && Object.keys(ss.counters).every(xs) ? ss : {
        ...ss,
        achievements: (0, fs.i)(ss.achievements, ds),
        counters: (0, fs.i)(ss.counters, xs)
      }
    }
    class Ks {
      constructor(ss, ds) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = ss => (0, Gs.g)(ss) || null !== this.shown.getAchievementSet(ss), this.isKeyShown = ss => {
          var ds;
          const xs = null === (ds = (0, Gs.k)(ss)) || void 0 === ds ? void 0 : ds.scope;
          return void 0 !== xs && ((0, Gs.g)(xs) || null !== this.shown.getDefinition(ss))
        }, this.isCounterShown = ss => {
          const ds = (0, Gs.k)(ss);
          if (!ds) return !1;
          if ((0, Gs.g)(ds.scope)) return !0;
          const xs = this.shown.getAchievementSet(ds.scope);
          return null !== xs && Object.hasOwn(xs.counters, ds.name)
        };
        const xs = ss.sets.filter((xs => xs !== ss.globalSet && (0, Bs.l)(ds, xs.scope))).map(Ns),
          fs = function(ss, ds) {
            const xs = ds.reduce(((ss, ds) => ss + rs(ds).length), 0),
              fs = ds.filter((ss => rs(ss).length > 0)).length,
              Bs = [...qs(ss, "achievements_unlocked", xs), ...qs(ss, "games_mastered", fs)],
              Gs = rs(ss).flatMap((ds => {
                const xs = ss.achievements[ds].progress;
                return "achievement_xp" === (null === xs || void 0 === xs ? void 0 : xs.counter) ? [{
                  id: ds,
                  target: xs.target
                }] : []
              })).sort(((ss, ds) => ss.target - ds.target)),
              Ys = rs(ss).filter((ss => !Bs.includes(ss) && !Gs.some((ds => ds.id === ss))));
            let Ns = Es(ss, Ys) + ds.reduce(((ss, ds) => ss + Es(ds)), 0),
              Ks = 0;
            for (; Ks < Gs.length && Gs[Ks].target <= Ns;) Ns += (0, Xs.V)(ss.achievements[Gs[Ks].id]), Ks++;
            if (Bs.push(...Gs.slice(Ks).map((ss => ss.id))), 0 === Bs.length) return ss;
            const ws = {
              ...ss.achievements
            };
            for (const Xs of Bs) delete ws[Xs];
            return {
              ...ss,
              achievements: ws
            }
          }(Ns(ss.globalSet), xs),
          Ks = [fs, ...xs],
          ws = Ks.length === ss.sets.length && Ks.every((ds => ss.sets.includes(ds)));
        this.shown = ws ? ss : new Ys.c(Ks), this.scopes = Ks.map((ss => {
          let {
            scope: ds
          } = ss;
          return ds
        }))
      }
    }
    const ws = new WeakMap,
      Ls = 16;

    function Vs(ss, ds) {
      const xs = "all" === ds ? "*" : [...ds].sort().join(",");
      let fs = ws.get(ss);
      fs || (fs = new Map, ws.set(ss, fs));
      let Bs = fs.get(xs);
      return Bs || (fs.size >= Ls && fs.clear(), Bs = new Ks(ss, ds), fs.set(xs, Bs)), Bs
    }
  },
  44672: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs
    });
    var fs = xs(39395),
      Bs = xs(39369);

    function Gs(ss, ds) {
      var xs, Gs;
      const Ys = (0, fs.k)(ds),
        Xs = Ys && ss.getAchievementSet(Ys.scope),
        rs = null === (xs = ss.getDefinition(ds)) || void 0 === xs || null === (Gs = xs.progress) || void 0 === Gs ? void 0 : Gs.counter;
      return Xs && void 0 !== rs ? (0, Bs.O)(Xs, rs).map((ss => (0, fs.c)(Xs.scope, ss))) : []
    }

    function Ys(ss, ds, xs) {
      const fs = ss.indexOf(ds);
      return fs >= 0 && fs < ss.indexOf(xs) ? xs : ds
    }

    function Xs(ss, ds, xs) {
      const fs = Gs(ss, ds),
        Bs = xs.map((ss => Ys(fs, ss, ds)));
      return [...new Set(Bs)]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);