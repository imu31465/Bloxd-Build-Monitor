export const id = 336;
export const ids = [336];
export const modules = {
  44463: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es,
      e: () => Ps,
      f: () => os
    });
    var ks = ts(39333);

    function os(ss) {
      const Cs = new Map;
      for (const ks of ss) {
        var ts;
        if (ks) Cs.set(ks.currency, (null !== (ts = Cs.get(ks.currency)) && void 0 !== ts ? ts : 0) + ks.amount)
      }
      return [...Cs].map((ss => {
        let [Cs, ts] = ss;
        return {
          currency: Cs,
          amount: ts
        }
      }))
    }

    function Es(ss) {
      let Cs = 0;
      for (const ts of ss.achClaims) Cs += ts.achXp;
      return {
        keys: ss.achClaims.map((ss => {
          let {
            achKey: Cs
          } = ss;
          return Cs
        })),
        xp: Cs,
        rewards: os(ss.achClaims.map((ss => {
          let {
            achReward: Cs
          } = ss;
          return Cs && {
            currency: Cs.achCurrency,
            amount: Cs.achAmount
          }
        }))),
        newLevel: ks.e ? ss.achNewLevel : null
      }
    }

    function Ps(ss, Cs) {
      const ts = [ss.newLevel, Cs.newLevel].filter((ss => null !== ss));
      return {
        keys: [...ss.keys, ...Cs.keys],
        xp: ss.xp + Cs.xp,
        rewards: os([...ss.rewards, ...Cs.rewards]),
        newLevel: 0 === ts.length ? null : Math.max(...ts)
      }
    }
  },
  44472: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => fs
    });
    var ks = ts(39305),
      os = ts(39294),
      Es = ts(39297),
      Ps = ts(39316),
      Os = ts(44476),
      zs = ts(36629),
      hs = ts(39333),
      ps = ts(44482),
      xs = ts(39324);
    class Ds {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Os.e)(Cs, "all");
        this.record = ss, this.gx = Cs, this.isScopeUnlockable = ts, this.releaseNow = ks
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
        return this.isUnlocked(ss) && !this.isClaimed(ss) && null !== this.gx.getDefinition(ss) && this.release.isKeyShown(ss)
      }
      getClaimableKeys() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((Cs => {
          var ts;
          return this.isClaimable(Cs) && (null === ss || (null === (ts = (0, ks.j)(Cs)) || void 0 === ts ? void 0 : ts.scope) === ss)
        })).sort(((ss, Cs) => this.record.unlocks[ss] - this.record.unlocks[Cs]))
      }
      getCounter(ss, Cs) {
        var ts;
        return ss === os.cb && os.y.includes(Cs) ? this.getDerivedCounters()[Cs] : null !== (ts = this.record.counters[(0, ks.e)(ss, Cs)]) && void 0 !== ts ? ts : 0
      }
      getDerivedCounters() {
        const {
          shown: ss
        } = this.release;
        let Cs = 0;
        for (const ks in this.record.unlocks) !ks.startsWith(`${os.cb}/`) && ss.getDefinition(ks) && Cs++;
        const ts = ss.sets.filter((Cs => Cs !== ss.globalSet && this.isSetMastered(Cs))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: Cs,
          achievement_xp: this.getAchievementXp(),
          games_mastered: ts
        }
      }
      getShownDerivedCounters() {
        const ss = this.getDerivedCounters(),
          Cs = {};
        for (const ts of os.y) {
          const Es = (0, ks.e)(os.cb, ts);
          this.release.isCounterShown(Es) && (Cs[Es] = ss[ts])
        }
        return Cs
      }
      getAchievementXp() {
        let ss = 0;
        for (const Cs in this.record.claims) {
          const ts = this.gx.getDefinition(Cs);
          ts && this.isUnlocked(Cs) && (ss += (0, os.Y)(ts))
        }
        return ss
      }
      getPlayXp() {
        var ss;
        return Math.floor(null !== (ss = this.record.counters[ks.d]) && void 0 !== ss ? ss : 0) * zs.e
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, hs.k)(this.getXp())
      }
      isSetMastered(ss) {
        const Cs = (0, os.$)(ss);
        return (0, os.$)(ss, Number.POSITIVE_INFINITY).length > 0 && Cs.length > 0 && Cs.every((Cs => this.isUnlocked((0, ks.e)(ss.scope, Cs))))
      }
      applyIncrement(ss, Cs, ts, ks) {
        const os = this.addToSum(ss, Cs, ts);
        return os ? this.unlockReachedTargets(os, Cs, ks) : []
      }
      unlockCounterTargets(ss, Cs, ts) {
        const ks = this.getStoredCounterSet(ss, Cs, "sum");
        return ks ? this.unlockReachedTargets(ks, Cs, ts) : []
      }
      applyMax(ss, Cs, ts, ks) {
        return this.raiseCounter(this.getStoredCounterSet(ss, Cs, "max"), ss, Cs, ts, ks)
      }
      seedCounter(ss, Cs, ts, ks) {
        var os;
        return this.raiseCounter(null !== (os = this.getStoredCounterSet(ss, Cs, "sum")) && void 0 !== os ? os : this.getStoredCounterSet(ss, Cs, "max"), ss, Cs, ts, ks)
      }
      raiseCounter(ss, Cs, ts, os, Es) {
        var Ps;
        if (!ss || !(Number.isSafeInteger(os) && os >= 0)) return console.warn(`Ignored achievement counter ${Cs}/${ts} raised to ${os}`), [];
        const Os = (0, ks.e)(Cs, ts);
        return os <= (null !== (Ps = this.record.counters[Os]) && void 0 !== Ps ? Ps : 0) ? [] : (this.record.counters[Os] = os, this.unlockReachedTargets(ss, ts, Es))
      }
      unlock(ss, Cs, ts) {
        return this.unlockWithoutMeta(ss, Cs, ts) ? [(0, ks.e)(ss, Cs), ...this.evaluateDerivedUnlocks(ts)] : []
      }
      unlockWithoutMeta(ss, Cs, ts) {
        const Es = (0, ks.e)(ss, Cs),
          Ps = this.gx.getDefinition(Es);
        return !Ps || Ps.progress || (0, os.fb)(Ps, 1e3 * ts) ? (console.warn(`Ignored direct unlock of achievement ${Es}`), !1) : !(this.isUnlocked(Es) || !this.isScopeUnlockable(ss)) && (this.record.unlocks[Es] = ts, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: ss
        } = this.record, Cs = xs.c.filter((Cs => this.isUnlocked(Cs) && !ss.includes(Cs)));
        return this.record.announcedOutOfGame = (0, Ps.o)([...ss, ...Cs]), Cs
      }
      markModePlayed(ss, Cs) {
        const ts = this.gx.getModeKey(ss);
        return !this.record.modesPlayed.includes(ts) && this.record.modesPlayed.length < Ps.e && this.record.modesPlayed.push(ts), this.evaluateDerivedUnlocks(Cs)
      }
      evaluateDerivedUnlocks(ss) {
        const Cs = this.release.shown.globalSet,
          ts = [];
        let ks;
        do {
          ks = ts.length;
          const Es = this.getDerivedCounters();
          for (const ks of os.y) Object.hasOwn(Cs.counters, ks) && ts.push(...this.unlockTargetsAt(Cs, ks, Es[ks], ss))
        } while (ts.length > ks);
        return ts
      }
      getUnlockSteps(ss) {
        return ss.map((ss => {
          const Cs = this.gx.getDefinition(ss);
          return {
            key: ss,
            unlockedAt: this.record.unlocks[ss],
            xp: Cs ? (0, os.Y)(Cs) : 0
          }
        }))
      }
      claimWithoutMeta(ss, Cs) {
        const ts = (0, ks.j)(ss);
        return !!(ts && this.isClaimable(ss) && this.isScopeUnlockable(ts.scope)) && (this.record.claims[ss] = Cs, !0)
      }
      getClaimSteps(ss) {
        const Cs = ss.map((ss => {
          const Cs = this.gx.getDefinition(ss);
          return Cs ? (0, os.Y)(Cs) : 0
        }));
        let ts = this.getXp();
        for (const os of Cs) ts -= os;
        let ks = (0, hs.k)(ts).level;
        return ss.map(((ss, os) => {
          ts += Cs[os];
          const Es = (0, hs.k)(ts).level,
            Ps = {
              key: ss,
              xp: Cs[os],
              newLevel: Es > ks ? Es : null
            };
          return ks = Es, Ps
        }))
      }
      setShowcase(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const ts = ss.length <= Ps.h && new Set(ss).size === ss.length && ss.every((ss => this.isUnlocked(ss) && null !== this.gx.getDefinition(ss) && this.release.isKeyShown(ss)));
        return ts && (this.record.showcase = [...ss], this.record.showcaseChosenAt = Math.max(Cs, this.record.showcaseChosenAt + 1)), ts
      }
      unlockStoredTargets(ss, Cs) {
        const ts = this.gx.getAchievementSet(ss);
        return ts ? Object.keys(ts.counters).flatMap((ss => "derived" === (0, os.F)(ts, ss) ? [] : this.unlockReachedTargets(ts, ss, Cs))) : []
      }
      getStoredCounterSet(ss, Cs, ts) {
        const ks = this.gx.getAchievementSet(ss);
        return ks && Object.hasOwn(ks.counters, Cs) && (0, os.F)(ks, Cs) === ts ? ks : null
      }
      addToSum(ss, Cs, ts) {
        var os;
        const Es = this.getStoredCounterSet(ss, Cs, "sum");
        if (!Es || !(Number.isSafeInteger(ts) && ts > 0)) return console.warn(`Ignored achievement increment of ${ss}/${Cs} by ${ts}`), null;
        const Ps = (0, ks.e)(ss, Cs);
        return this.record.counters[Ps] = (null !== (os = this.record.counters[Ps]) && void 0 !== os ? os : 0) + ts, Es
      }
      unlockReachedTargets(ss, Cs, ts) {
        const os = this.unlockTargetsAt(ss, Cs, this.record.counters[(0, ks.e)(ss.scope, Cs)], ts);
        return os.length > 0 ? [...os, ...this.evaluateDerivedUnlocks(ts)] : []
      }
      unlockTargetsAt(ss, Cs, ts, Es) {
        const Ps = [];
        if (!this.isScopeUnlockable(ss.scope)) return Ps;
        for (const Os of (0, os.J)(ss, Cs)) {
          const Cs = (0, ks.e)(ss.scope, Os),
            zs = ss.achievements[Os];
          !(0, os.fb)(zs, 1e3 * Es) && !this.isUnlocked(Cs) && ts >= zs.progress.target && (this.record.unlocks[Cs] = Es, this.record.showcase = (0, ps.e)(this.gx, Cs, this.record.showcase), Ps.push(Cs))
        }
        return Ps
      }
    }
    const qs = (0, ks.e)(os.cb, "modes_played");

    function fs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Es.c;
      const ts = {
          ...(0, Ps.i)(),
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
        ks = (0, Os.e)(Cs, ss.releasedScopes),
        os = new Ds(ts, Cs, void 0, ks),
        zs = {
          ...ss.counters
        };
      for (const [Es, Ps] of Object.entries(os.getShownDerivedCounters())) Es !== qs && (zs[Es] = Ps);
      const hs = os.getClaimableKeys();
      return {
        hasRecord: ss.hasRecord,
        releasedScopes: ss.releasedScopes,
        shown: ks.shown,
        scopes: [...ss.scopes],
        rewardScopes: [...ss.rewardScopes],
        unlocks: ss.unlocks,
        claims: ss.claims,
        counters: zs,
        xp: os.getXp(),
        level: os.getLevel(),
        unclaimed: hs,
        claimable: hs.filter((ts => Cs.isClaimableIn(ts, ss.rewardScopes))),
        showcase: ks.shown.getKnownKeys(ss.showcase),
        creatorGames: ss.creatorGames,
        creatorSet: ss.creatorSet,
        companions: ss.companions,
        ...!0 === ss.hidden && {
          hidden: !0
        }
      }
    }
  },
  44456: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      AchievementClientState: () => Ms,
      achievementClientState: () => As
    });
    var ks = ts(110),
      os = ts(14),
      Es = ts(39297),
      Ps = ts(39912),
      Os = ts(39316),
      zs = ts(39305),
      hs = ts(44482),
      ps = ts(44479),
      xs = ts(44463),
      Ds = ts(44472),
      qs = ts(2347),
      fs = ts(1619),
      Hs = ts(1629);
    class Ts {
      constructor() {
        this.listeners = new Set, this.hO = []
      }
      subscribe(ss) {
        return this.listeners.add(ss), this.hO.length > 0 && queueMicrotask((() => {
          const ss = this.hO;
          this.hO = [];
          for (const Cs of ss) this.tell(Cs)
        })), () => {
          this.listeners.delete(ss)
        }
      }
      emit(ss) {
        0 === this.listeners.size ? this.hO.push(ss) : this.tell(ss)
      }
      dropHeld() {
        this.hO = []
      }
      tell(ss) {
        for (const Cs of this.listeners) Cs(ss)
      }
    }
    class Ms {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Es.c;
        this.sender = ss, this.gx = Cs, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new Ts, this.backfills = new Ts, this.claimed = new Ts, this.announced = new Set, this.snapshot = this.buildSnapshot(ws())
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
        const Cs = this.sender;
        return this.sender = ss, Cs
      }
      applyServerMessage(ss) {
        const Cs = (0, Ps.l)(ss);
        Cs && this.apply(Cs)
      }
      setShowcase(ss) {
        return ss.length <= Os.h && new Set(ss).size === ss.length && ss.every((ss => Object.hasOwn(this.snapshot.unlocks, ss) && null !== this.snapshot.shown.getDefinition(ss))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...ss]
        }, {
          ...this.snapshot,
          showcase: [...ss]
        })
      }
      claim(ss) {
        const Cs = [...new Set(ss)].filter((ss => this.snapshot.claimable.includes(ss)));
        let ts = !1;
        for (let ks = 0; ks < Cs.length; ks += Ps.e) {
          const ss = Cs.slice(ks, ks + Ps.e);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: ss
            }, this.withClaimed(ss))) break;
          ts = !0
        }
        return ts
      }
      claimAll(ss) {
        const Cs = this.snapshot.claimable.filter((Cs => {
          var ts;
          return null === ss || (null === (ts = (0, zs.j)(Cs)) || void 0 === ts ? void 0 : ts.scope) === ss
        }));
        return Cs.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: ss
        }, this.withClaimed(Cs))
      }
      sendShown(ss, Cs) {
        const ts = this.snapshot;
        return this.snapshot = Cs, this.notify(), !!this.sender.send(ss) || (this.snapshot === Cs && (this.snapshot = ts, this.notify()), !1)
      }
      apply(ss) {
        switch (ss.achKind) {
          case "snapshot":
            return void this.applySnapshot(ss);
          case "unlock":
            return void this.applyUnlock(ss);
          case "claimed": {
            const Cs = (0, xs.b)(ss);
            return this.markClaimed(Cs.keys), this.claimed.emit(Cs), void os.j.vx("achievementsClaimed")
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
            for (const Cs of ss.achKeys) this.announced.add(Cs);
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
        const Cs = !ss;
        if (Cs !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), Cs)
            for (const ss of [this.unlocks, this.backfills, this.claimed]) ss.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...ws(),
            ...Cs ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(ss) {
        var Cs;
        const ts = ss.achCreatorSet;
        for (const ks of this.announced) Object.hasOwn(ss.achUnlocks, ks) || this.announced.delete(ks);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (Cs = ss.achReleasedScopes) && void 0 !== Cs ? Cs : [],
          scopes: ss.achScopes,
          rewardScopes: ss.achRewardScopes,
          unlocks: Xs(ss.achUnlocks),
          claims: Xs(ss.achClaims),
          counters: Xs(ss.achCounters),
          companions: Xs(ss.achCompanions),
          showcase: ss.achShowcase,
          creatorGames: ss.achCreatorGames.map((ss => {
            let {
              achScope: Cs,
              achGameName: ts,
              achPlayedAt: ks
            } = ss;
            return {
              scope: Cs,
              name: ts,
              playedAt: ks
            }
          })),
          creatorSet: ts && {
            game: {
              scope: ts.achScope,
              name: ts.achGameName
            },
            achievements: ts.achAchievements.map((ss => {
              let {
                achId: Cs,
                achTitle: ts,
                achDescription: ks,
                achTarget: os
              } = ss;
              return {
                id: Cs,
                title: ts,
                description: ks,
                ...null === os ? {} : {
                  target: os
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(ss) {
        const {
          achKey: Cs
        } = ss;
        if (this.announced.has(Cs)) return;
        this.announced.add(Cs);
        const ts = {
            ...this.snapshot.unlocks,
            [Cs]: ss.achUnlockedAt
          },
          ks = (0, hs.e)(this.gx, Cs, this.snapshot.showcase),
          os = this.withCreatorGameFirst(Cs, ss.achUnlockedAt),
          Es = ss.achWith,
          Ps = null === Es ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [Cs]: Es
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: ts,
          showcase: ks,
          creatorGames: os,
          companions: Ps
        }), this.notify(), this.unlocks.emit({
          key: Cs,
          unlockedAt: ss.achUnlockedAt,
          companion: Es
        })
      }
      markClaimed(ss) {
        const Cs = this.withClaimed(ss);
        Cs !== this.snapshot && (this.snapshot = Cs, this.notify())
      }
      withClaimed(ss) {
        const Cs = ss.filter((ss => !Object.hasOwn(this.snapshot.claims, ss)));
        if (0 === Cs.length) return this.snapshot;
        const ts = Math.floor(Date.now() / 1e3),
          ks = Xs(this.snapshot.claims);
        for (const os of Cs) ks[os] = ts;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: ks
        })
      }
      withCreatorGameFirst(ss, Cs) {
        var ts;
        const {
          creatorGames: ks,
          creatorSet: os
        } = this.snapshot, Es = null === (ts = (0, zs.j)(ss)) || void 0 === ts ? void 0 : ts.scope;
        if (!os || Es !== os.game.scope) return ks;
        const Ps = ks.filter((ss => ss.scope !== Es));
        return [{
          scope: Es,
          name: os.game.name,
          playedAt: Cs
        }, ...Ps].slice(0, Os.m)
      }
      buildSnapshot(ss) {
        return (0, Ds.d)(ss, this.gx)
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
    }

    function ws() {
      return {
        hasRecord: !1,
        releasedScopes: ps.e.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, ks.g)(),
        claims: (0, ks.g)(),
        counters: (0, ks.g)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, ks.g)()
      }
    }

    function Xs(ss) {
      const Cs = (0, ks.g)();
      for (const ts in ss) Cs[ts] = ss[ts];
      return Cs
    }
    const As = new Ms(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, Hs.c.subscribe("connectedGameChanged", (() => {
          (0, fs.b)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(ss) {
        if (null === (0, fs.b)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, fs.b)().websocketUrl), this.queued.push(ss);
        try {
          this.flush()
        } catch (Cs) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", Cs), !1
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
          const Cs = this.queued.shift();
          qs.gameBridge.send("achievementRequest", Cs), this.sentAtMs.push(ss)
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
  44479: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ps,
      h: () => zs,
      j: () => hs
    });
    var ks = ts(39309),
      os = ts(3995),
      Es = ts(39305),
      Ps = ts(39294);

    function Os(ss) {
      return (0, os.g)() || ks.g.includes(ss)
    }

    function zs(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, os.g)() || (0, ks.d)(ss, Cs, ts)
    }

    function hs(ss, Cs) {
      return Cs === Ps.cb || (0, Es.h)(Cs) || ("all" === ss || ss.includes(Cs)) && Os(Cs)
    }
    const ps = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, os.g)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(ps)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  44476: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Hs
    });
    var ks = ts(110),
      os = ts(44479),
      Es = ts(39305),
      Ps = ts(39297),
      Os = ts(39294);

    function zs(ss) {
      return (0, Os.$)(ss, Number.POSITIVE_INFINITY)
    }

    function hs(ss) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zs(ss)).reduce(((Cs, ts) => Cs + (0, Os.Y)(ss.achievements[ts])), 0)
    }

    function ps(ss, Cs, ts) {
      return zs(ss).filter((ks => {
        const os = ss.achievements[ks].progress;
        return (null === os || void 0 === os ? void 0 : os.counter) === Cs && os.target > ts
      }))
    }

    function xs(ss) {
      const Cs = Cs => (0, os.h)(ss.scope, Cs),
        ts = Cs => (0, os.h)(ss.scope, Cs, "counter");
      return Object.keys(ss.achievements).every(Cs) && Object.keys(ss.counters).every(ts) ? ss : {
        ...ss,
        achievements: (0, ks.k)(ss.achievements, Cs),
        counters: (0, ks.k)(ss.counters, ts)
      }
    }
    class Ds {
      constructor(ss, Cs) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = ss => (0, Es.h)(ss) || null !== this.shown.getAchievementSet(ss), this.isKeyShown = ss => {
          var Cs;
          const ts = null === (Cs = (0, Es.j)(ss)) || void 0 === Cs ? void 0 : Cs.scope;
          return void 0 !== ts && ((0, Es.h)(ts) || null !== this.shown.getDefinition(ss))
        }, this.isCounterShown = ss => {
          const Cs = (0, Es.j)(ss);
          if (!Cs) return !1;
          if ((0, Es.h)(Cs.scope)) return !0;
          const ts = this.shown.getAchievementSet(Cs.scope);
          return null !== ts && Object.hasOwn(ts.counters, Cs.name)
        };
        const ts = ss.sets.filter((ts => ts !== ss.globalSet && (0, os.j)(Cs, ts.scope))).map(xs),
          ks = function(ss, Cs) {
            const ts = Cs.reduce(((ss, Cs) => ss + zs(Cs).length), 0),
              ks = Cs.filter((ss => zs(ss).length > 0)).length,
              os = [...ps(ss, "achievements_unlocked", ts), ...ps(ss, "games_mastered", ks)],
              Es = zs(ss).flatMap((Cs => {
                const ts = ss.achievements[Cs].progress;
                return "achievement_xp" === (null === ts || void 0 === ts ? void 0 : ts.counter) ? [{
                  id: Cs,
                  target: ts.target
                }] : []
              })).sort(((ss, Cs) => ss.target - Cs.target)),
              Ps = zs(ss).filter((ss => !os.includes(ss) && !Es.some((Cs => Cs.id === ss))));
            let xs = hs(ss, Ps) + Cs.reduce(((ss, Cs) => ss + hs(Cs)), 0),
              Ds = 0;
            for (; Ds < Es.length && Es[Ds].target <= xs;) xs += (0, Os.Y)(ss.achievements[Es[Ds].id]), Ds++;
            if (os.push(...Es.slice(Ds).map((ss => ss.id))), 0 === os.length) return ss;
            const qs = {
              ...ss.achievements
            };
            for (const Os of os) delete qs[Os];
            return {
              ...ss,
              achievements: qs
            }
          }(xs(ss.globalSet), ts),
          Ds = [ks, ...ts],
          qs = Ds.length === ss.sets.length && Ds.every((Cs => ss.sets.includes(Cs)));
        this.shown = qs ? ss : new Ps.b(Ds), this.scopes = Ds.map((ss => {
          let {
            scope: Cs
          } = ss;
          return Cs
        }))
      }
    }
    const qs = new WeakMap,
      fs = 16;

    function Hs(ss, Cs) {
      const ts = "all" === Cs ? "*" : [...Cs].sort().join(",");
      let ks = qs.get(ss);
      ks || (ks = new Map, qs.set(ss, ks));
      let os = ks.get(ts);
      return os || (ks.size >= fs && ks.clear(), os = new Ds(ss, Cs), ks.set(ts, os)), os
    }
  },
  44482: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Os
    });
    var ks = ts(39305),
      os = ts(39294);

    function Es(ss, Cs) {
      var ts, Es;
      const Ps = (0, ks.j)(Cs),
        Os = Ps && ss.getAchievementSet(Ps.scope),
        zs = null === (ts = ss.getDefinition(Cs)) || void 0 === ts || null === (Es = ts.progress) || void 0 === Es ? void 0 : Es.counter;
      return Os && void 0 !== zs ? (0, os.R)(Os, zs).map((ss => (0, ks.e)(Os.scope, ss))) : []
    }

    function Ps(ss, Cs, ts) {
      const ks = ss.indexOf(Cs);
      return ks >= 0 && ks < ss.indexOf(ts) ? ts : Cs
    }

    function Os(ss, Cs, ts) {
      const ks = Es(ss, Cs),
        os = ts.map((ss => Ps(ks, ss, Cs)));
      return [...new Set(os)]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);