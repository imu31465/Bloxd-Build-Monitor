export const id = 350;
export const ids = [350];
export const modules = {
  45726: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => At,
      g: () => bt,
      i: () => Rt
    });
    var Lt = ht(40255);

    function Rt(tt) {
      const pt = new Map;
      for (const Lt of tt) {
        var ht;
        if (Lt) pt.set(Lt.currency, (null !== (ht = pt.get(Lt.currency)) && void 0 !== ht ? ht : 0) + Lt.amount)
      }
      return [...pt].map((tt => {
        let [pt, ht] = tt;
        return {
          currency: pt,
          amount: ht
        }
      }))
    }

    function At(tt) {
      let pt = 0;
      for (const ht of tt.achClaims) pt += ht.achXp;
      return {
        keys: tt.achClaims.map((tt => {
          let {
            achKey: pt
          } = tt;
          return pt
        })),
        xp: pt,
        rewards: Rt(tt.achClaims.map((tt => {
          let {
            achReward: pt
          } = tt;
          return pt && {
            currency: pt.achCurrency,
            amount: pt.achAmount
          }
        }))),
        newLevel: Lt.c ? tt.achNewLevel : null
      }
    }

    function bt(tt, pt) {
      const ht = [tt.newLevel, pt.newLevel].filter((tt => null !== tt));
      return {
        keys: [...tt.keys, ...pt.keys],
        xp: tt.xp + pt.xp,
        rewards: Rt([...tt.rewards, ...pt.rewards]),
        newLevel: 0 === ht.length ? null : Math.max(...ht)
      }
    }
  },
  45731: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => rt
    });
    var Lt = ht(4129),
      Rt = ht(4137),
      At = ht(40227),
      bt = ht(40247),
      Ut = ht(45734),
      Gt = ht(37529),
      et = ht(40255),
      kt = ht(45743),
      mt = ht(4120);
    class Tt {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Ut.c)(pt, "all");
        this.record = tt, this.qm = pt, this.isScopeUnlockable = ht, this.releaseNow = Lt
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(tt) {
        return Object.hasOwn(this.record.unlocks, tt)
      }
      isClaimed(tt) {
        return Object.hasOwn(this.record.claims, tt)
      }
      isClaimable(tt) {
        return this.isUnlocked(tt) && !this.isClaimed(tt) && null !== this.qm.getDefinition(tt) && this.release.isKeyShown(tt)
      }
      getClaimableKeys() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((pt => {
          var ht;
          return this.isClaimable(pt) && (null === tt || (null === (ht = (0, Lt.k)(pt)) || void 0 === ht ? void 0 : ht.scope) === tt)
        })).sort(((tt, pt) => this.record.unlocks[tt] - this.record.unlocks[pt]))
      }
      getCounter(tt, pt) {
        var ht;
        return tt === Rt.db && Rt.z.includes(pt) ? this.getDerivedCounters()[pt] : null !== (ht = this.record.counters[(0, Lt.i)(tt, pt)]) && void 0 !== ht ? ht : 0
      }
      getDerivedCounters() {
        const {
          shown: tt
        } = this.release;
        let pt = 0;
        for (const Lt in this.record.unlocks) !Lt.startsWith(`${Rt.db}/`) && tt.getDefinition(Lt) && pt++;
        const ht = tt.sets.filter((pt => pt !== tt.globalSet && this.isSetMastered(pt))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: pt,
          achievement_xp: this.getAchievementXp(),
          games_mastered: ht
        }
      }
      getShownDerivedCounters() {
        const tt = this.getDerivedCounters(),
          pt = {};
        for (const ht of Rt.z) {
          const At = (0, Lt.i)(Rt.db, ht);
          this.release.isCounterShown(At) && (pt[At] = tt[ht])
        }
        return pt
      }
      getAchievementXp() {
        let tt = 0;
        for (const pt in this.record.claims) {
          const ht = this.qm.getDefinition(pt);
          ht && this.isUnlocked(pt) && (tt += (0, Rt.ab)(ht))
        }
        return tt
      }
      getPlayXp() {
        var tt;
        return Math.floor(null !== (tt = this.record.counters[Lt.e]) && void 0 !== tt ? tt : 0) * Gt.d
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, et.g)(this.getXp())
      }
      isSetMastered(tt) {
        const pt = (0, Rt.cb)(tt);
        return (0, Rt.cb)(tt, Number.POSITIVE_INFINITY).length > 0 && pt.length > 0 && pt.every((pt => this.isUnlocked((0, Lt.i)(tt.scope, pt))))
      }
      applyIncrement(tt, pt, ht, Lt) {
        const Rt = this.addToSum(tt, pt, ht);
        return Rt ? this.unlockReachedTargets(Rt, pt, Lt) : []
      }
      unlockCounterTargets(tt, pt, ht) {
        const Lt = this.getStoredCounterSet(tt, pt, "sum");
        return Lt ? this.unlockReachedTargets(Lt, pt, ht) : []
      }
      applyMax(tt, pt, ht, Lt) {
        return this.raiseCounter(this.getStoredCounterSet(tt, pt, "max"), tt, pt, ht, Lt)
      }
      seedCounter(tt, pt, ht, Lt) {
        var Rt;
        return this.raiseCounter(null !== (Rt = this.getStoredCounterSet(tt, pt, "sum")) && void 0 !== Rt ? Rt : this.getStoredCounterSet(tt, pt, "max"), tt, pt, ht, Lt)
      }
      raiseCounter(tt, pt, ht, Rt, At) {
        var bt;
        if (!tt || !(Number.isSafeInteger(Rt) && Rt >= 0)) return console.warn(`Ignored achievement counter ${pt}/${ht} raised to ${Rt}`), [];
        const Ut = (0, Lt.i)(pt, ht);
        return Rt <= (null !== (bt = this.record.counters[Ut]) && void 0 !== bt ? bt : 0) ? [] : (this.record.counters[Ut] = Rt, this.unlockReachedTargets(tt, ht, At))
      }
      unlock(tt, pt, ht) {
        return this.unlockWithoutMeta(tt, pt, ht) ? [(0, Lt.i)(tt, pt), ...this.evaluateDerivedUnlocks(ht)] : []
      }
      unlockWithoutMeta(tt, pt, ht) {
        const At = (0, Lt.i)(tt, pt),
          bt = this.qm.getDefinition(At);
        return !bt || bt.progress || (0, Rt.gb)(bt, 1e3 * ht) ? (console.warn(`Ignored direct unlock of achievement ${At}`), !1) : !(this.isUnlocked(At) || !this.isScopeUnlockable(tt)) && (this.record.unlocks[At] = ht, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: tt
        } = this.record, pt = mt.h.filter((pt => this.isUnlocked(pt) && !tt.includes(pt)));
        return this.record.announcedOutOfGame = (0, bt.j)([...tt, ...pt]), pt
      }
      markModePlayed(tt, pt) {
        const ht = this.qm.getModeKey(tt);
        return !this.record.modesPlayed.includes(ht) && this.record.modesPlayed.length < bt.b && this.record.modesPlayed.push(ht), this.evaluateDerivedUnlocks(pt)
      }
      evaluateDerivedUnlocks(tt) {
        const pt = this.release.shown.globalSet,
          ht = [];
        let Lt;
        do {
          Lt = ht.length;
          const At = this.getDerivedCounters();
          for (const Lt of Rt.z) Object.hasOwn(pt.counters, Lt) && ht.push(...this.unlockTargetsAt(pt, Lt, At[Lt], tt))
        } while (ht.length > Lt);
        return ht
      }
      getUnlockSteps(tt) {
        return tt.map((tt => {
          const pt = this.qm.getDefinition(tt);
          return {
            key: tt,
            unlockedAt: this.record.unlocks[tt],
            xp: pt ? (0, Rt.ab)(pt) : 0
          }
        }))
      }
      claimWithoutMeta(tt, pt) {
        const ht = (0, Lt.k)(tt);
        return !!(ht && this.isClaimable(tt) && this.isScopeUnlockable(ht.scope)) && (this.record.claims[tt] = pt, !0)
      }
      getClaimSteps(tt) {
        const pt = tt.map((tt => {
          const pt = this.qm.getDefinition(tt);
          return pt ? (0, Rt.ab)(pt) : 0
        }));
        let ht = this.getXp();
        for (const Rt of pt) ht -= Rt;
        let Lt = (0, et.g)(ht).level;
        return tt.map(((tt, Rt) => {
          ht += pt[Rt];
          const At = (0, et.g)(ht).level,
            bt = {
              key: tt,
              xp: pt[Rt],
              newLevel: At > Lt ? At : null
            };
          return Lt = At, bt
        }))
      }
      setShowcase(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const ht = tt.length <= bt.e && new Set(tt).size === tt.length && tt.every((tt => this.isUnlocked(tt) && null !== this.qm.getDefinition(tt) && this.release.isKeyShown(tt)));
        return ht && (this.record.showcase = [...tt], this.record.showcaseChosenAt = Math.max(pt, this.record.showcaseChosenAt + 1)), ht
      }
      unlockStoredTargets(tt, pt) {
        const ht = this.qm.getAchievementSet(tt);
        return ht ? Object.keys(ht.counters).flatMap((tt => "derived" === (0, Rt.G)(ht, tt) ? [] : this.unlockReachedTargets(ht, tt, pt))) : []
      }
      getStoredCounterSet(tt, pt, ht) {
        const Lt = this.qm.getAchievementSet(tt);
        return Lt && Object.hasOwn(Lt.counters, pt) && (0, Rt.G)(Lt, pt) === ht ? Lt : null
      }
      addToSum(tt, pt, ht) {
        var Rt;
        const At = this.getStoredCounterSet(tt, pt, "sum");
        if (!At || !(Number.isSafeInteger(ht) && ht > 0)) return console.warn(`Ignored achievement increment of ${tt}/${pt} by ${ht}`), null;
        const bt = (0, Lt.i)(tt, pt);
        return this.record.counters[bt] = (null !== (Rt = this.record.counters[bt]) && void 0 !== Rt ? Rt : 0) + ht, At
      }
      unlockReachedTargets(tt, pt, ht) {
        const Rt = this.unlockTargetsAt(tt, pt, this.record.counters[(0, Lt.i)(tt.scope, pt)], ht);
        return Rt.length > 0 ? [...Rt, ...this.evaluateDerivedUnlocks(ht)] : []
      }
      unlockTargetsAt(tt, pt, ht, At) {
        const bt = [];
        if (!this.isScopeUnlockable(tt.scope)) return bt;
        for (const Ut of (0, Rt.M)(tt, pt)) {
          const pt = (0, Lt.i)(tt.scope, Ut),
            Gt = tt.achievements[Ut];
          !(0, Rt.gb)(Gt, 1e3 * At) && !this.isUnlocked(pt) && ht >= Gt.progress.target && (this.record.unlocks[pt] = At, this.record.showcase = (0, kt.e)(this.qm, pt, this.record.showcase), bt.push(pt))
        }
        return bt
      }
    }
    const Ot = (0, Lt.i)(Rt.db, "modes_played");

    function rt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : At.g;
      const ht = {
          ...(0, bt.f)(),
          unlocks: {
            ...tt.unlocks
          },
          claims: {
            ...tt.claims
          },
          counters: {
            ...tt.counters
          }
        },
        Lt = (0, Ut.c)(pt, tt.releasedScopes),
        Rt = new Tt(ht, pt, void 0, Lt),
        Gt = {
          ...tt.counters
        };
      for (const [At, bt] of Object.entries(Rt.getShownDerivedCounters())) At !== Ot && (Gt[At] = bt);
      const et = Rt.getClaimableKeys();
      return {
        hasRecord: tt.hasRecord,
        releasedScopes: tt.releasedScopes,
        shown: Lt.shown,
        scopes: [...tt.scopes],
        rewardScopes: [...tt.rewardScopes],
        unlocks: tt.unlocks,
        claims: tt.claims,
        counters: Gt,
        xp: Rt.getXp(),
        level: Rt.getLevel(),
        unclaimed: et,
        claimable: et.filter((ht => pt.isClaimableIn(ht, tt.rewardScopes))),
        showcase: Lt.shown.getKnownKeys(tt.showcase),
        creatorGames: tt.creatorGames,
        creatorSet: tt.creatorSet,
        companions: tt.companions,
        ...!0 === tt.hidden && {
          hidden: !0
        }
      }
    }
  },
  45720: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      AchievementClientState: () => it,
      achievementClientState: () => It
    });
    var Lt = ht(131),
      Rt = ht(26),
      At = ht(40227),
      bt = ht(40956),
      Ut = ht(40247),
      Gt = ht(4129),
      et = ht(45743),
      kt = ht(45738),
      mt = ht(45726),
      Tt = ht(45731),
      Ot = ht(2391),
      rt = ht(1613),
      ft = ht(1628);
    class Kt {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(tt) {
        return this.listeners.add(tt), this.held.length > 0 && queueMicrotask((() => {
          const tt = this.held;
          this.held = [];
          for (const pt of tt) this.tell(pt)
        })), () => {
          this.listeners.delete(tt)
        }
      }
      emit(tt) {
        0 === this.listeners.size ? this.held.push(tt) : this.tell(tt)
      }
      dropHeld() {
        this.held = []
      }
      tell(tt) {
        for (const pt of this.listeners) pt(tt)
      }
    }
    class it {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : At.g;
        this.sender = tt, this.qm = pt, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new Kt, this.backfills = new Kt, this.claimed = new Kt, this.announced = new Set, this.snapshot = this.buildSnapshot(qt())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      onUnlock(tt) {
        return this.unlocks.subscribe(tt)
      }
      onBackfill(tt) {
        return this.backfills.subscribe(tt)
      }
      onClaimed(tt) {
        return this.claimed.subscribe(tt)
      }
      setRequestSender(tt) {
        const pt = this.sender;
        return this.sender = tt, pt
      }
      applyServerMessage(tt) {
        const pt = (0, bt.f)(tt);
        pt && this.apply(pt)
      }
      setShowcase(tt) {
        return tt.length <= Ut.e && new Set(tt).size === tt.length && tt.every((tt => Object.hasOwn(this.snapshot.unlocks, tt) && null !== this.snapshot.shown.getDefinition(tt))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...tt]
        }, {
          ...this.snapshot,
          showcase: [...tt]
        })
      }
      claim(tt) {
        const pt = [...new Set(tt)].filter((tt => this.snapshot.claimable.includes(tt)));
        let ht = !1;
        for (let Lt = 0; Lt < pt.length; Lt += bt.c) {
          const tt = pt.slice(Lt, Lt + bt.c);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: tt
            }, this.withClaimed(tt))) break;
          ht = !0
        }
        return ht
      }
      claimAll(tt) {
        const pt = this.snapshot.claimable.filter((pt => {
          var ht;
          return null === tt || (null === (ht = (0, Gt.k)(pt)) || void 0 === ht ? void 0 : ht.scope) === tt
        }));
        return pt.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: tt
        }, this.withClaimed(pt))
      }
      sendShown(tt, pt) {
        const ht = this.snapshot;
        return this.snapshot = pt, this.notify(), !!this.sender.send(tt) || (this.snapshot === pt && (this.snapshot = ht, this.notify()), !1)
      }
      apply(tt) {
        switch (tt.achKind) {
          case "snapshot":
            return void this.applySnapshot(tt);
          case "unlock":
            return void this.applyUnlock(tt);
          case "claimed": {
            const pt = (0, mt.e)(tt);
            return this.markClaimed(pt.keys), this.claimed.emit(pt), void Rt.m.bm("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...tt.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const pt of tt.achKeys) this.announced.add(pt);
            return void this.backfills.emit({
              scope: tt.achScope,
              keys: tt.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(tt.achShown)
        }
      }
      applyShown(tt) {
        const pt = !tt;
        if (pt !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), pt)
            for (const tt of [this.unlocks, this.backfills, this.claimed]) tt.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...qt(),
            ...pt ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(tt) {
        var pt;
        const ht = tt.achCreatorSet;
        for (const Lt of this.announced) Object.hasOwn(tt.achUnlocks, Lt) || this.announced.delete(Lt);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (pt = tt.achReleasedScopes) && void 0 !== pt ? pt : [],
          scopes: tt.achScopes,
          rewardScopes: tt.achRewardScopes,
          unlocks: ot(tt.achUnlocks),
          claims: ot(tt.achClaims),
          counters: ot(tt.achCounters),
          companions: ot(tt.achCompanions),
          showcase: tt.achShowcase,
          creatorGames: tt.achCreatorGames.map((tt => {
            let {
              achScope: pt,
              achGameName: ht,
              achPlayedAt: Lt
            } = tt;
            return {
              scope: pt,
              name: ht,
              playedAt: Lt
            }
          })),
          creatorSet: ht && {
            game: {
              scope: ht.achScope,
              name: ht.achGameName
            },
            achievements: ht.achAchievements.map((tt => {
              let {
                achId: pt,
                achTitle: ht,
                achDescription: Lt,
                achTarget: Rt
              } = tt;
              return {
                id: pt,
                title: ht,
                description: Lt,
                ...null === Rt ? {} : {
                  target: Rt
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(tt) {
        const {
          achKey: pt
        } = tt;
        if (this.announced.has(pt)) return;
        this.announced.add(pt);
        const ht = {
            ...this.snapshot.unlocks,
            [pt]: tt.achUnlockedAt
          },
          Lt = (0, et.e)(this.qm, pt, this.snapshot.showcase),
          Rt = this.withCreatorGameFirst(pt, tt.achUnlockedAt),
          At = tt.achWith,
          bt = null === At ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [pt]: At
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: ht,
          showcase: Lt,
          creatorGames: Rt,
          companions: bt
        }), this.notify(), this.unlocks.emit({
          key: pt,
          unlockedAt: tt.achUnlockedAt,
          companion: At
        })
      }
      markClaimed(tt) {
        const pt = this.withClaimed(tt);
        pt !== this.snapshot && (this.snapshot = pt, this.notify())
      }
      withClaimed(tt) {
        const pt = tt.filter((tt => !Object.hasOwn(this.snapshot.claims, tt)));
        if (0 === pt.length) return this.snapshot;
        const ht = Math.floor(Date.now() / 1e3),
          Lt = ot(this.snapshot.claims);
        for (const Rt of pt) Lt[Rt] = ht;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: Lt
        })
      }
      withCreatorGameFirst(tt, pt) {
        var ht;
        const {
          creatorGames: Lt,
          creatorSet: Rt
        } = this.snapshot, At = null === (ht = (0, Gt.k)(tt)) || void 0 === ht ? void 0 : ht.scope;
        if (!Rt || At !== Rt.game.scope) return Lt;
        const bt = Lt.filter((tt => tt.scope !== At));
        return [{
          scope: At,
          name: Rt.game.name,
          playedAt: pt
        }, ...bt].slice(0, Ut.h)
      }
      buildSnapshot(tt) {
        return (0, Tt.d)(tt, this.qm)
      }
      notify() {
        for (const tt of this.listeners) tt()
      }
    }

    function qt() {
      return {
        hasRecord: !1,
        releasedScopes: kt.e.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, Lt.g)(),
        claims: (0, Lt.g)(),
        counters: (0, Lt.g)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, Lt.g)()
      }
    }

    function ot(tt) {
      const pt = (0, Lt.g)();
      for (const ht in tt) pt[ht] = tt[ht];
      return pt
    }
    const It = new it(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, ft.b.subscribe("connectedGameChanged", (() => {
          (0, rt.d)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(tt) {
        if (null === (0, rt.d)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, rt.d)().websocketUrl), this.queued.push(tt);
        try {
          this.flush()
        } catch (pt) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", pt), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const tt = Date.now();
        for (; this.sentAtMs.length > 0 && tt - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const pt = this.queued.shift();
          Ot.gameBridge.send("achievementRequest", pt), this.sentAtMs.push(tt)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (tt) {
            this.dropQueued(), console.warn("Dropped achievement requests", tt)
          }
        }), this.sentAtMs[0] + 1e4 - tt))
      }
    })
  },
  45738: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => kt,
      h: () => Gt,
      i: () => et
    });
    var Lt = ht(40231),
      Rt = ht(4142),
      At = ht(4129),
      bt = ht(4137);

    function Ut(tt) {
      return (0, Rt.g)() || Lt.i.includes(tt)
    }

    function Gt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, Rt.g)() || (0, Lt.f)(tt, pt, ht)
    }

    function et(tt, pt) {
      return pt === bt.db || (0, At.j)(pt) || ("all" === tt || tt.includes(pt)) && Ut(pt)
    }
    const kt = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, Rt.g)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(kt)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  45734: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => ft
    });
    var Lt = ht(131),
      Rt = ht(45738),
      At = ht(4129),
      bt = ht(40227),
      Ut = ht(4137);

    function Gt(tt) {
      return (0, Ut.cb)(tt, Number.POSITIVE_INFINITY)
    }

    function et(tt) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gt(tt)).reduce(((pt, ht) => pt + (0, Ut.ab)(tt.achievements[ht])), 0)
    }

    function kt(tt, pt, ht) {
      return Gt(tt).filter((Lt => {
        const Rt = tt.achievements[Lt].progress;
        return (null === Rt || void 0 === Rt ? void 0 : Rt.counter) === pt && Rt.target > ht
      }))
    }

    function mt(tt) {
      const pt = pt => (0, Rt.h)(tt.scope, pt),
        ht = pt => (0, Rt.h)(tt.scope, pt, "counter");
      return Object.keys(tt.achievements).every(pt) && Object.keys(tt.counters).every(ht) ? tt : {
        ...tt,
        achievements: (0, Lt.j)(tt.achievements, pt),
        counters: (0, Lt.j)(tt.counters, ht)
      }
    }
    class Tt {
      constructor(tt, pt) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = tt => (0, At.j)(tt) || null !== this.shown.getAchievementSet(tt), this.isKeyShown = tt => {
          var pt;
          const ht = null === (pt = (0, At.k)(tt)) || void 0 === pt ? void 0 : pt.scope;
          return void 0 !== ht && ((0, At.j)(ht) || null !== this.shown.getDefinition(tt))
        }, this.isCounterShown = tt => {
          const pt = (0, At.k)(tt);
          if (!pt) return !1;
          if ((0, At.j)(pt.scope)) return !0;
          const ht = this.shown.getAchievementSet(pt.scope);
          return null !== ht && Object.hasOwn(ht.counters, pt.name)
        };
        const ht = tt.sets.filter((ht => ht !== tt.globalSet && (0, Rt.i)(pt, ht.scope))).map(mt),
          Lt = function(tt, pt) {
            const ht = pt.reduce(((tt, pt) => tt + Gt(pt).length), 0),
              Lt = pt.filter((tt => Gt(tt).length > 0)).length,
              Rt = [...kt(tt, "achievements_unlocked", ht), ...kt(tt, "games_mastered", Lt)],
              At = Gt(tt).flatMap((pt => {
                const ht = tt.achievements[pt].progress;
                return "achievement_xp" === (null === ht || void 0 === ht ? void 0 : ht.counter) ? [{
                  id: pt,
                  target: ht.target
                }] : []
              })).sort(((tt, pt) => tt.target - pt.target)),
              bt = Gt(tt).filter((tt => !Rt.includes(tt) && !At.some((pt => pt.id === tt))));
            let mt = et(tt, bt) + pt.reduce(((tt, pt) => tt + et(pt)), 0),
              Tt = 0;
            for (; Tt < At.length && At[Tt].target <= mt;) mt += (0, Ut.ab)(tt.achievements[At[Tt].id]), Tt++;
            if (Rt.push(...At.slice(Tt).map((tt => tt.id))), 0 === Rt.length) return tt;
            const Ot = {
              ...tt.achievements
            };
            for (const Ut of Rt) delete Ot[Ut];
            return {
              ...tt,
              achievements: Ot
            }
          }(mt(tt.globalSet), ht),
          Tt = [Lt, ...ht],
          Ot = Tt.length === tt.sets.length && Tt.every((pt => tt.sets.includes(pt)));
        this.shown = Ot ? tt : new bt.c(Tt), this.scopes = Tt.map((tt => {
          let {
            scope: pt
          } = tt;
          return pt
        }))
      }
    }
    const Ot = new WeakMap,
      rt = 16;

    function ft(tt, pt) {
      const ht = "all" === pt ? "*" : [...pt].sort().join(",");
      let Lt = Ot.get(tt);
      Lt || (Lt = new Map, Ot.set(tt, Lt));
      let Rt = Lt.get(ht);
      return Rt || (Lt.size >= rt && Lt.clear(), Rt = new Tt(tt, pt), Lt.set(ht, Rt)), Rt
    }
  },
  45743: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ut
    });
    var Lt = ht(4129),
      Rt = ht(4137);

    function At(tt, pt) {
      var ht, At;
      const bt = (0, Lt.k)(pt),
        Ut = bt && tt.getAchievementSet(bt.scope),
        Gt = null === (ht = tt.getDefinition(pt)) || void 0 === ht || null === (At = ht.progress) || void 0 === At ? void 0 : At.counter;
      return Ut && void 0 !== Gt ? (0, Rt.X)(Ut, Gt).map((tt => (0, Lt.i)(Ut.scope, tt))) : []
    }

    function bt(tt, pt, ht) {
      const Lt = tt.indexOf(pt);
      return Lt >= 0 && Lt < tt.indexOf(ht) ? ht : pt
    }

    function Ut(tt, pt, ht) {
      const Lt = At(tt, pt),
        Rt = ht.map((tt => bt(Lt, tt, pt)));
      return [...new Set(Rt)]
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);