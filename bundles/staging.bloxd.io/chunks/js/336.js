export const id = 336;
export const ids = [336];
export const modules = {
  44405: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys,
      g: () => bs,
      k: () => as
    });
    var Ps = qs(39195);

    function as(ss) {
      const Ms = new Map;
      for (const Ps of ss) {
        var qs;
        if (Ps) Ms.set(Ps.currency, (null !== (qs = Ms.get(Ps.currency)) && void 0 !== qs ? qs : 0) + Ps.amount)
      }
      return [...Ms].map((ss => {
        let [Ms, qs] = ss;
        return {
          currency: Ms,
          amount: qs
        }
      }))
    }

    function Ys(ss) {
      let Ms = 0;
      for (const qs of ss.achClaims) Ms += qs.achXp;
      return {
        keys: ss.achClaims.map((ss => {
          let {
            achKey: Ms
          } = ss;
          return Ms
        })),
        xp: Ms,
        rewards: as(ss.achClaims.map((ss => {
          let {
            achReward: Ms
          } = ss;
          return Ms && {
            currency: Ms.achCurrency,
            amount: Ms.achAmount
          }
        }))),
        newLevel: Ps.e ? ss.achNewLevel : null
      }
    }

    function bs(ss, Ms) {
      const qs = [ss.newLevel, Ms.newLevel].filter((ss => null !== ss));
      return {
        keys: [...ss.keys, ...Ms.keys],
        xp: ss.xp + Ms.xp,
        rewards: as([...ss.rewards, ...Ms.rewards]),
        newLevel: 0 === qs.length ? null : Math.max(...qs)
      }
    }
  },
  44408: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Bs
    });
    var Ps = qs(39154),
      as = qs(39141),
      Ys = qs(39149),
      bs = qs(39172),
      gs = qs(44416),
      vs = qs(36531),
      Fs = qs(39195),
      zs = qs(44433),
      Xs = qs(39181);
    class ds {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gs.e)(Ms, "all");
        this.record = ss, this.MX = Ms, this.isScopeUnlockable = qs, this.releaseNow = Ps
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
        return this.isUnlocked(ss) && !this.isClaimed(ss) && null !== this.MX.getDefinition(ss) && this.release.isKeyShown(ss)
      }
      getClaimableKeys() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((Ms => {
          var qs;
          return this.isClaimable(Ms) && (null === ss || (null === (qs = (0, Ps.k)(Ms)) || void 0 === qs ? void 0 : qs.scope) === ss)
        })).sort(((ss, Ms) => this.record.unlocks[ss] - this.record.unlocks[Ms]))
      }
      getCounter(ss, Ms) {
        var qs;
        return ss === as.V && as.w.includes(Ms) ? this.getDerivedCounters()[Ms] : null !== (qs = this.record.counters[(0, Ps.h)(ss, Ms)]) && void 0 !== qs ? qs : 0
      }
      getDerivedCounters() {
        const {
          shown: ss
        } = this.release;
        let Ms = 0;
        for (const Ps in this.record.unlocks) !Ps.startsWith(`${as.V}/`) && ss.getDefinition(Ps) && Ms++;
        const qs = ss.sets.filter((Ms => Ms !== ss.globalSet && this.isSetMastered(Ms))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: Ms,
          achievement_xp: this.getAchievementXp(),
          games_mastered: qs
        }
      }
      getShownDerivedCounters() {
        const ss = this.getDerivedCounters(),
          Ms = {};
        for (const qs of as.w) {
          const Ys = (0, Ps.h)(as.V, qs);
          this.release.isCounterShown(Ys) && (Ms[Ys] = ss[qs])
        }
        return Ms
      }
      getAchievementXp() {
        let ss = 0;
        for (const Ms in this.record.claims) {
          const qs = this.MX.getDefinition(Ms);
          qs && this.isUnlocked(Ms) && (ss += (0, as.P)(qs))
        }
        return ss
      }
      getPlayXp() {
        var ss;
        return Math.floor(null !== (ss = this.record.counters[Ps.e]) && void 0 !== ss ? ss : 0) * vs.d
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, Fs.j)(this.getXp())
      }
      isSetMastered(ss) {
        const Ms = (0, as.T)(ss);
        return (0, as.T)(ss, Number.POSITIVE_INFINITY).length > 0 && Ms.length > 0 && Ms.every((Ms => this.isUnlocked((0, Ps.h)(ss.scope, Ms))))
      }
      applyIncrement(ss, Ms, qs, Ps) {
        const as = this.addToSum(ss, Ms, qs);
        return as ? this.unlockReachedTargets(as, Ms, Ps) : []
      }
      unlockCounterTargets(ss, Ms, qs) {
        const Ps = this.getStoredCounterSet(ss, Ms, "sum");
        return Ps ? this.unlockReachedTargets(Ps, Ms, qs) : []
      }
      applyMax(ss, Ms, qs, Ps) {
        return this.raiseCounter(this.getStoredCounterSet(ss, Ms, "max"), ss, Ms, qs, Ps)
      }
      seedCounter(ss, Ms, qs, Ps) {
        var as;
        return this.raiseCounter(null !== (as = this.getStoredCounterSet(ss, Ms, "sum")) && void 0 !== as ? as : this.getStoredCounterSet(ss, Ms, "max"), ss, Ms, qs, Ps)
      }
      raiseCounter(ss, Ms, qs, as, Ys) {
        var bs;
        if (!ss || !(Number.isSafeInteger(as) && as >= 0)) return console.warn(`Ignored achievement counter ${Ms}/${qs} raised to ${as}`), [];
        const gs = (0, Ps.h)(Ms, qs);
        return as <= (null !== (bs = this.record.counters[gs]) && void 0 !== bs ? bs : 0) ? [] : (this.record.counters[gs] = as, this.unlockReachedTargets(ss, qs, Ys))
      }
      unlock(ss, Ms, qs) {
        return this.unlockWithoutMeta(ss, Ms, qs) ? [(0, Ps.h)(ss, Ms), ...this.evaluateDerivedUnlocks(qs)] : []
      }
      unlockWithoutMeta(ss, Ms, qs) {
        const Ys = (0, Ps.h)(ss, Ms),
          bs = this.MX.getDefinition(Ys);
        return !bs || bs.progress || (0, as.X)(bs, 1e3 * qs) ? (console.warn(`Ignored direct unlock of achievement ${Ys}`), !1) : !(this.isUnlocked(Ys) || !this.isScopeUnlockable(ss)) && (this.record.unlocks[Ys] = qs, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: ss
        } = this.record, Ms = Xs.e.filter((Ms => this.isUnlocked(Ms) && !ss.includes(Ms)));
        return this.record.announcedOutOfGame = (0, bs.q)([...ss, ...Ms]), Ms
      }
      markModePlayed(ss, Ms) {
        const qs = this.MX.getModeKey(ss);
        return !this.record.modesPlayed.includes(qs) && this.record.modesPlayed.length < bs.e && this.record.modesPlayed.push(qs), this.evaluateDerivedUnlocks(Ms)
      }
      evaluateDerivedUnlocks(ss) {
        const Ms = this.release.shown.globalSet,
          qs = [];
        let Ps;
        do {
          Ps = qs.length;
          const Ys = this.getDerivedCounters();
          for (const Ps of as.w) Object.hasOwn(Ms.counters, Ps) && qs.push(...this.unlockTargetsAt(Ms, Ps, Ys[Ps], ss))
        } while (qs.length > Ps);
        return qs
      }
      getUnlockSteps(ss) {
        return ss.map((ss => {
          const Ms = this.MX.getDefinition(ss);
          return {
            key: ss,
            unlockedAt: this.record.unlocks[ss],
            xp: Ms ? (0, as.P)(Ms) : 0
          }
        }))
      }
      claimWithoutMeta(ss, Ms) {
        const qs = (0, Ps.k)(ss);
        return !!(qs && this.isClaimable(ss) && this.isScopeUnlockable(qs.scope)) && (this.record.claims[ss] = Ms, !0)
      }
      getClaimSteps(ss) {
        const Ms = ss.map((ss => {
          const Ms = this.MX.getDefinition(ss);
          return Ms ? (0, as.P)(Ms) : 0
        }));
        let qs = this.getXp();
        for (const as of Ms) qs -= as;
        let Ps = (0, Fs.j)(qs).level;
        return ss.map(((ss, as) => {
          qs += Ms[as];
          const Ys = (0, Fs.j)(qs).level,
            bs = {
              key: ss,
              xp: Ms[as],
              newLevel: Ys > Ps ? Ys : null
            };
          return Ps = Ys, bs
        }))
      }
      setShowcase(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const qs = ss.length <= bs.i && new Set(ss).size === ss.length && ss.every((ss => this.isUnlocked(ss) && null !== this.MX.getDefinition(ss) && this.release.isKeyShown(ss)));
        return qs && (this.record.showcase = [...ss], this.record.showcaseChosenAt = Math.max(Ms, this.record.showcaseChosenAt + 1)), qs
      }
      unlockStoredTargets(ss, Ms) {
        const qs = this.MX.getAchievementSet(ss);
        return qs ? Object.keys(qs.counters).flatMap((ss => "derived" === (0, as.B)(qs, ss) ? [] : this.unlockReachedTargets(qs, ss, Ms))) : []
      }
      getStoredCounterSet(ss, Ms, qs) {
        const Ps = this.MX.getAchievementSet(ss);
        return Ps && Object.hasOwn(Ps.counters, Ms) && (0, as.B)(Ps, Ms) === qs ? Ps : null
      }
      addToSum(ss, Ms, qs) {
        var as;
        const Ys = this.getStoredCounterSet(ss, Ms, "sum");
        if (!Ys || !(Number.isSafeInteger(qs) && qs > 0)) return console.warn(`Ignored achievement increment of ${ss}/${Ms} by ${qs}`), null;
        const bs = (0, Ps.h)(ss, Ms);
        return this.record.counters[bs] = (null !== (as = this.record.counters[bs]) && void 0 !== as ? as : 0) + qs, Ys
      }
      unlockReachedTargets(ss, Ms, qs) {
        const as = this.unlockTargetsAt(ss, Ms, this.record.counters[(0, Ps.h)(ss.scope, Ms)], qs);
        return as.length > 0 ? [...as, ...this.evaluateDerivedUnlocks(qs)] : []
      }
      unlockTargetsAt(ss, Ms, qs, Ys) {
        const bs = [];
        if (!this.isScopeUnlockable(ss.scope)) return bs;
        for (const gs of (0, as.E)(ss, Ms)) {
          const Ms = (0, Ps.h)(ss.scope, gs),
            vs = ss.achievements[gs];
          !(0, as.X)(vs, 1e3 * Ys) && !this.isUnlocked(Ms) && qs >= vs.progress.target && (this.record.unlocks[Ms] = Ys, this.record.showcase = (0, zs.b)(this.MX, Ms, this.record.showcase), bs.push(Ms))
        }
        return bs
      }
    }
    const os = (0, Ps.h)(as.V, "modes_played");

    function Bs(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ys.g;
      const qs = {
          ...(0, bs.l)(),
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
        Ps = (0, gs.e)(Ms, ss.releasedScopes),
        as = new ds(qs, Ms, void 0, Ps),
        vs = {
          ...ss.counters
        };
      for (const [Ys, bs] of Object.entries(as.getShownDerivedCounters())) Ys !== os && (vs[Ys] = bs);
      const Fs = as.getClaimableKeys();
      return {
        hasRecord: ss.hasRecord,
        releasedScopes: ss.releasedScopes,
        shown: Ps.shown,
        scopes: [...ss.scopes],
        rewardScopes: [...ss.rewardScopes],
        unlocks: ss.unlocks,
        claims: ss.claims,
        counters: vs,
        xp: as.getXp(),
        level: as.getLevel(),
        unclaimed: Fs,
        claimable: Fs.filter((qs => Ms.isClaimableIn(qs, ss.rewardScopes))),
        showcase: Ps.shown.getKnownKeys(ss.showcase),
        creatorGames: ss.creatorGames,
        creatorSet: ss.creatorSet,
        companions: ss.companions,
        ...!0 === ss.hidden && {
          hidden: !0
        }
      }
    }
  },
  44400: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      AchievementClientState: () => Ds,
      achievementClientState: () => Zs
    });
    var Ps = qs(110),
      as = qs(28),
      Ys = qs(39149),
      bs = qs(39797),
      gs = qs(39172),
      vs = qs(39154),
      Fs = qs(44433),
      zs = qs(44425),
      Xs = qs(44405),
      ds = qs(44408),
      os = qs(2375),
      Bs = qs(1654),
      Os = qs(1662);
    class is {
      constructor() {
        this.listeners = new Set, this.fb = []
      }
      subscribe(ss) {
        return this.listeners.add(ss), this.fb.length > 0 && queueMicrotask((() => {
          const ss = this.fb;
          this.fb = [];
          for (const Ms of ss) this.tell(Ms)
        })), () => {
          this.listeners.delete(ss)
        }
      }
      emit(ss) {
        0 === this.listeners.size ? this.fb.push(ss) : this.tell(ss)
      }
      dropHeld() {
        this.fb = []
      }
      tell(ss) {
        for (const Ms of this.listeners) Ms(ss)
      }
    }
    class Ds {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ys.g;
        this.sender = ss, this.MX = Ms, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new is, this.backfills = new is, this.claimed = new is, this.announced = new Set, this.snapshot = this.buildSnapshot(ts())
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
        const Ms = this.sender;
        return this.sender = ss, Ms
      }
      applyServerMessage(ss) {
        const Ms = (0, bs.h)(ss);
        Ms && this.apply(Ms)
      }
      setShowcase(ss) {
        return ss.length <= gs.i && new Set(ss).size === ss.length && ss.every((ss => Object.hasOwn(this.snapshot.unlocks, ss) && null !== this.snapshot.shown.getDefinition(ss))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...ss]
        }, {
          ...this.snapshot,
          showcase: [...ss]
        })
      }
      claim(ss) {
        const Ms = [...new Set(ss)].filter((ss => this.snapshot.claimable.includes(ss)));
        let qs = !1;
        for (let Ps = 0; Ps < Ms.length; Ps += bs.c) {
          const ss = Ms.slice(Ps, Ps + bs.c);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: ss
            }, this.withClaimed(ss))) break;
          qs = !0
        }
        return qs
      }
      claimAll(ss) {
        const Ms = this.snapshot.claimable.filter((Ms => {
          var qs;
          return null === ss || (null === (qs = (0, vs.k)(Ms)) || void 0 === qs ? void 0 : qs.scope) === ss
        }));
        return Ms.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: ss
        }, this.withClaimed(Ms))
      }
      sendShown(ss, Ms) {
        const qs = this.snapshot;
        return this.snapshot = Ms, this.notify(), !!this.sender.send(ss) || (this.snapshot === Ms && (this.snapshot = qs, this.notify()), !1)
      }
      apply(ss) {
        switch (ss.achKind) {
          case "snapshot":
            return void this.applySnapshot(ss);
          case "unlock":
            return void this.applyUnlock(ss);
          case "claimed": {
            const Ms = (0, Xs.d)(ss);
            return this.markClaimed(Ms.keys), this.claimed.emit(Ms), void as.l.ez("achievementsClaimed")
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
            for (const Ms of ss.achKeys) this.announced.add(Ms);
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
        const Ms = !ss;
        if (Ms !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), Ms)
            for (const ss of [this.unlocks, this.backfills, this.claimed]) ss.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...ts(),
            ...Ms ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(ss) {
        var Ms;
        const qs = ss.achCreatorSet;
        for (const Ps of this.announced) Object.hasOwn(ss.achUnlocks, Ps) || this.announced.delete(Ps);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (Ms = ss.achReleasedScopes) && void 0 !== Ms ? Ms : [],
          scopes: ss.achScopes,
          rewardScopes: ss.achRewardScopes,
          unlocks: Gs(ss.achUnlocks),
          claims: Gs(ss.achClaims),
          counters: Gs(ss.achCounters),
          companions: Gs(ss.achCompanions),
          showcase: ss.achShowcase,
          creatorGames: ss.achCreatorGames.map((ss => {
            let {
              achScope: Ms,
              achGameName: qs,
              achPlayedAt: Ps
            } = ss;
            return {
              scope: Ms,
              name: qs,
              playedAt: Ps
            }
          })),
          creatorSet: qs && {
            game: {
              scope: qs.achScope,
              name: qs.achGameName
            },
            achievements: qs.achAchievements.map((ss => {
              let {
                achId: Ms,
                achTitle: qs,
                achDescription: Ps,
                achTarget: as
              } = ss;
              return {
                id: Ms,
                title: qs,
                description: Ps,
                ...null === as ? {} : {
                  target: as
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(ss) {
        const {
          achKey: Ms
        } = ss;
        if (this.announced.has(Ms)) return;
        this.announced.add(Ms);
        const qs = {
            ...this.snapshot.unlocks,
            [Ms]: ss.achUnlockedAt
          },
          Ps = (0, Fs.b)(this.MX, Ms, this.snapshot.showcase),
          as = this.withCreatorGameFirst(Ms, ss.achUnlockedAt),
          Ys = ss.achWith,
          bs = null === Ys ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [Ms]: Ys
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: qs,
          showcase: Ps,
          creatorGames: as,
          companions: bs
        }), this.notify(), this.unlocks.emit({
          key: Ms,
          unlockedAt: ss.achUnlockedAt,
          companion: Ys
        })
      }
      markClaimed(ss) {
        const Ms = this.withClaimed(ss);
        Ms !== this.snapshot && (this.snapshot = Ms, this.notify())
      }
      withClaimed(ss) {
        const Ms = ss.filter((ss => !Object.hasOwn(this.snapshot.claims, ss)));
        if (0 === Ms.length) return this.snapshot;
        const qs = Math.floor(Date.now() / 1e3),
          Ps = Gs(this.snapshot.claims);
        for (const as of Ms) Ps[as] = qs;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: Ps
        })
      }
      withCreatorGameFirst(ss, Ms) {
        var qs;
        const {
          creatorGames: Ps,
          creatorSet: as
        } = this.snapshot, Ys = null === (qs = (0, vs.k)(ss)) || void 0 === qs ? void 0 : qs.scope;
        if (!as || Ys !== as.game.scope) return Ps;
        const bs = Ps.filter((ss => ss.scope !== Ys));
        return [{
          scope: Ys,
          name: as.game.name,
          playedAt: Ms
        }, ...bs].slice(0, gs.o)
      }
      buildSnapshot(ss) {
        return (0, ds.d)(ss, this.MX)
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
    }

    function ts() {
      return {
        hasRecord: !1,
        releasedScopes: zs.b.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, Ps.i)(),
        claims: (0, Ps.i)(),
        counters: (0, Ps.i)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, Ps.i)()
      }
    }

    function Gs(ss) {
      const Ms = (0, Ps.i)();
      for (const qs in ss) Ms[qs] = ss[qs];
      return Ms
    }
    const Zs = new Ds(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, Os.c.subscribe("connectedGameChanged", (() => {
          (0, Bs.e)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(ss) {
        if (null === (0, Bs.e)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, Bs.e)().websocketUrl), this.queued.push(ss);
        try {
          this.flush()
        } catch (Ms) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", Ms), !1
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
          const Ms = this.queued.shift();
          os.gameBridge.send("achievementRequest", Ms), this.sentAtMs.push(ss)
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
  44425: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => zs,
      c: () => vs,
      g: () => Fs
    });
    var Ps = qs(39160),
      as = qs(3968),
      Ys = qs(39154),
      bs = qs(39141);

    function gs(ss) {
      return (0, as.e)() || Ps.h.includes(ss)
    }

    function vs(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, as.e)() || (0, Ps.e)(ss, Ms, qs)
    }

    function Fs(ss, Ms) {
      return Ms === bs.V || (0, Ys.j)(Ms) || ("all" === ss || ss.includes(Ms)) && gs(Ms)
    }
    const zs = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, as.e)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(zs)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  44416: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Os
    });
    var Ps = qs(110),
      as = qs(44425),
      Ys = qs(39154),
      bs = qs(39149),
      gs = qs(39141);

    function vs(ss) {
      return (0, gs.T)(ss, Number.POSITIVE_INFINITY)
    }

    function Fs(ss) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vs(ss)).reduce(((Ms, qs) => Ms + (0, gs.P)(ss.achievements[qs])), 0)
    }

    function zs(ss, Ms, qs) {
      return vs(ss).filter((Ps => {
        const as = ss.achievements[Ps].progress;
        return (null === as || void 0 === as ? void 0 : as.counter) === Ms && as.target > qs
      }))
    }

    function Xs(ss) {
      const Ms = Ms => (0, as.c)(ss.scope, Ms),
        qs = Ms => (0, as.c)(ss.scope, Ms, "counter");
      return Object.keys(ss.achievements).every(Ms) && Object.keys(ss.counters).every(qs) ? ss : {
        ...ss,
        achievements: (0, Ps.j)(ss.achievements, Ms),
        counters: (0, Ps.j)(ss.counters, qs)
      }
    }
    class ds {
      constructor(ss, Ms) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = ss => (0, Ys.j)(ss) || null !== this.shown.getAchievementSet(ss), this.isKeyShown = ss => {
          var Ms;
          const qs = null === (Ms = (0, Ys.k)(ss)) || void 0 === Ms ? void 0 : Ms.scope;
          return void 0 !== qs && ((0, Ys.j)(qs) || null !== this.shown.getDefinition(ss))
        }, this.isCounterShown = ss => {
          const Ms = (0, Ys.k)(ss);
          if (!Ms) return !1;
          if ((0, Ys.j)(Ms.scope)) return !0;
          const qs = this.shown.getAchievementSet(Ms.scope);
          return null !== qs && Object.hasOwn(qs.counters, Ms.name)
        };
        const qs = ss.sets.filter((qs => qs !== ss.globalSet && (0, as.g)(Ms, qs.scope))).map(Xs),
          Ps = function(ss, Ms) {
            const qs = Ms.reduce(((ss, Ms) => ss + vs(Ms).length), 0),
              Ps = Ms.filter((ss => vs(ss).length > 0)).length,
              as = [...zs(ss, "achievements_unlocked", qs), ...zs(ss, "games_mastered", Ps)],
              Ys = vs(ss).flatMap((Ms => {
                const qs = ss.achievements[Ms].progress;
                return "achievement_xp" === (null === qs || void 0 === qs ? void 0 : qs.counter) ? [{
                  id: Ms,
                  target: qs.target
                }] : []
              })).sort(((ss, Ms) => ss.target - Ms.target)),
              bs = vs(ss).filter((ss => !as.includes(ss) && !Ys.some((Ms => Ms.id === ss))));
            let Xs = Fs(ss, bs) + Ms.reduce(((ss, Ms) => ss + Fs(Ms)), 0),
              ds = 0;
            for (; ds < Ys.length && Ys[ds].target <= Xs;) Xs += (0, gs.P)(ss.achievements[Ys[ds].id]), ds++;
            if (as.push(...Ys.slice(ds).map((ss => ss.id))), 0 === as.length) return ss;
            const os = {
              ...ss.achievements
            };
            for (const gs of as) delete os[gs];
            return {
              ...ss,
              achievements: os
            }
          }(Xs(ss.globalSet), qs),
          ds = [Ps, ...qs],
          os = ds.length === ss.sets.length && ds.every((Ms => ss.sets.includes(Ms)));
        this.shown = os ? ss : new bs.e(ds), this.scopes = ds.map((ss => {
          let {
            scope: Ms
          } = ss;
          return Ms
        }))
      }
    }
    const os = new WeakMap,
      Bs = 16;

    function Os(ss, Ms) {
      const qs = "all" === Ms ? "*" : [...Ms].sort().join(",");
      let Ps = os.get(ss);
      Ps || (Ps = new Map, os.set(ss, Ps));
      let as = Ps.get(qs);
      return as || (Ps.size >= Bs && Ps.clear(), as = new ds(ss, Ms), Ps.set(qs, as)), as
    }
  },
  44433: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => gs
    });
    var Ps = qs(39154),
      as = qs(39141);

    function Ys(ss, Ms) {
      var qs, Ys;
      const bs = (0, Ps.k)(Ms),
        gs = bs && ss.getAchievementSet(bs.scope),
        vs = null === (qs = ss.getDefinition(Ms)) || void 0 === qs || null === (Ys = qs.progress) || void 0 === Ys ? void 0 : Ys.counter;
      return gs && void 0 !== vs ? (0, as.K)(gs, vs).map((ss => (0, Ps.h)(gs.scope, ss))) : []
    }

    function bs(ss, Ms, qs) {
      const Ps = ss.indexOf(Ms);
      return Ps >= 0 && Ps < ss.indexOf(qs) ? qs : Ms
    }

    function gs(ss, Ms, qs) {
      const Ps = Ys(ss, Ms),
        as = qs.map((ss => bs(Ps, ss, Ms)));
      return [...new Set(as)]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);