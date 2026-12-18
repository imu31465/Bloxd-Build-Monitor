export const id = 320;
export const ids = [320];
export const modules = {
  44148: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => te
    });
    var Me = Ne(38452),
      qe = Ne(2670),
      ye = Ne(5129);
    const Ye = 1e3;

    function te(ee) {
      let Pe;
      const Ne = () => {
          clearTimeout(Pe);
          const ee = (0, ye.u)(),
            Ne = (0, Me.l)(ee);
          null !== Ne && (Pe = setTimeout(te, Math.min(Ne - ee + Ye, qe.e)))
        },
        te = () => {
          ee(), Ne()
        },
        le = (0, ye.m)(te);
      return Ne(), () => {
        clearTimeout(Pe), le()
      }
    }
  },
  44139: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => ye,
      g: () => Ye,
      j: () => qe
    });
    var Me = Ne(41202);

    function qe(ee) {
      const Pe = new Map;
      for (const Me of ee) {
        var Ne;
        if (Me) Pe.set(Me.currency, (null !== (Ne = Pe.get(Me.currency)) && void 0 !== Ne ? Ne : 0) + Me.amount)
      }
      return [...Pe].map((ee => {
        let [Pe, Ne] = ee;
        return {
          currency: Pe,
          amount: Ne
        }
      }))
    }

    function ye(ee) {
      let Pe = 0;
      for (const Ne of ee.achClaims) Pe += Ne.achXp;
      return {
        keys: ee.achClaims.map((ee => {
          let {
            achKey: Pe
          } = ee;
          return Pe
        })),
        xp: Pe,
        rewards: qe(ee.achClaims.map((ee => {
          let {
            achReward: Pe
          } = ee;
          return Pe && {
            currency: Pe.achCurrency,
            amount: Pe.achAmount
          }
        }))),
        newLevel: Me.d ? ee.achNewLevel : null
      }
    }

    function Ye(ee, Pe) {
      const Ne = [ee.newLevel, Pe.newLevel].filter((ee => null !== ee));
      return {
        keys: [...ee.keys, ...Pe.keys],
        xp: ee.xp + Pe.xp,
        rewards: qe([...ee.rewards, ...Pe.rewards]),
        newLevel: 0 === Ne.length ? null : Math.max(...Ne)
      }
    }
  },
  44114: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ue
    });
    var Me = Ne(4450),
      qe = Ne(4456),
      ye = Ne(38434),
      Ye = Ne(41616),
      te = Ne(44118),
      le = Ne(39051),
      se = Ne(38452),
      Qe = Ne(41202),
      xe = Ne(44128),
      Re = Ne(4442);
    class Le {
      constructor(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, te.e)(Pe, "all");
        this.record = ee, this.gx = Pe, this.isScopeUnlockable = Ne, this.releaseNow = Me
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(ee) {
        return Object.hasOwn(this.record.unlocks, ee)
      }
      isClaimed(ee) {
        return Object.hasOwn(this.record.claims, ee)
      }
      isUnclaimed(ee) {
        return this.isUnlocked(ee) && !this.isClaimed(ee) && null !== this.gx.getDefinition(ee) && this.release.isKeyShown(ee)
      }
      isClaimable(ee, Pe) {
        return this.isUnclaimed(ee) && this.gx.givesClaimAt(ee, Pe)
      }
      getUnclaimedKeys() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((Pe => {
          var Ne;
          return this.isUnclaimed(Pe) && (null === ee || (null === (Ne = (0, Me.j)(Pe)) || void 0 === Ne ? void 0 : Ne.scope) === ee)
        })).sort(((ee, Pe) => this.record.unlocks[ee] - this.record.unlocks[Pe]))
      }
      getClaimableKeys(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.getUnclaimedKeys(Pe).filter((Pe => this.gx.givesClaimAt(Pe, ee)))
      }
      getCounter(ee, Pe) {
        var Ne;
        return ee === qe.ob && qe.E.includes(Pe) ? this.getDerivedCounters()[Pe] : null !== (Ne = this.record.counters[(0, Me.h)(ee, Pe)]) && void 0 !== Ne ? Ne : 0
      }
      getDerivedCounters() {
        const {
          shown: ee
        } = this.release;
        let Pe = 0;
        for (const Me in this.record.unlocks) !Me.startsWith(`${qe.ob}/`) && ee.getDefinition(Me) && Pe++;
        const Ne = ee.sets.filter((Pe => Pe !== ee.globalSet && this.isSetMastered(Pe))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: Pe,
          achievement_xp: this.getAchievementXp(),
          games_mastered: Ne
        }
      }
      getShownDerivedCounters() {
        const ee = this.getDerivedCounters(),
          Pe = {};
        for (const Ne of qe.E) {
          const ye = (0, Me.h)(qe.ob, Ne);
          this.release.isCounterShown(ye) && (Pe[ye] = ee[Ne])
        }
        return Pe
      }
      getAchievementXp() {
        let ee = 0;
        for (const Pe in this.record.claims) {
          const Ne = this.gx.getDefinition(Pe);
          Ne && this.isUnlocked(Pe) && (ee += (0, qe.jb)(Ne))
        }
        return ee
      }
      getPlayXp() {
        var ee;
        return Math.floor(null !== (ee = this.record.counters[Me.e]) && void 0 !== ee ? ee : 0) * le.c
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, Qe.n)(this.getXp())
      }
      isSetMastered(ee) {
        const Pe = (0, qe.lb)(ee);
        return (0, qe.lb)(ee, Number.POSITIVE_INFINITY).length > 0 && Pe.length > 0 && Pe.every((Pe => this.isUnlocked((0, Me.h)(ee.scope, Pe))))
      }
      applyIncrement(ee, Pe, Ne, Me) {
        const qe = this.addToSum(ee, Pe, Ne);
        return qe ? this.unlockReachedTargets(qe, Pe, Me) : []
      }
      unlockCounterTargets(ee, Pe, Ne) {
        const Me = this.getStoredCounterSet(ee, Pe, "sum");
        return Me ? this.unlockReachedTargets(Me, Pe, Ne) : []
      }
      applyMax(ee, Pe, Ne, Me) {
        return this.raiseCounter(this.getStoredCounterSet(ee, Pe, "max"), ee, Pe, Ne, Me)
      }
      seedCounter(ee, Pe, Ne, Me) {
        var qe;
        return this.raiseCounter(null !== (qe = this.getStoredCounterSet(ee, Pe, "sum")) && void 0 !== qe ? qe : this.getStoredCounterSet(ee, Pe, "max"), ee, Pe, Ne, Me)
      }
      raiseCounter(ee, Pe, Ne, qe, ye) {
        var Ye;
        if (!ee || !(Number.isSafeInteger(qe) && qe >= 0)) return console.warn(`Ignored achievement counter ${Pe}/${Ne} raised to ${qe}`), [];
        const te = (0, Me.h)(Pe, Ne);
        return qe <= (null !== (Ye = this.record.counters[te]) && void 0 !== Ye ? Ye : 0) ? [] : (this.record.counters[te] = qe, this.unlockReachedTargets(ee, Ne, ye))
      }
      unlock(ee, Pe, Ne) {
        return this.unlockWithoutMeta(ee, Pe, Ne) ? [(0, Me.h)(ee, Pe), ...this.evaluateDerivedUnlocks(Ne)] : []
      }
      unlockWithoutMeta(ee, Pe, Ne) {
        const ye = (0, Me.h)(ee, Pe),
          Ye = this.gx.getDefinition(ye);
        return !Ye || Ye.progress || (0, qe.rb)(Ye, 1e3 * Ne) ? (console.warn(`Ignored direct unlock of achievement ${ye}`), !1) : !(this.isUnlocked(ye) || !this.isScopeUnlockable(ee)) && (this.record.unlocks[ye] = Ne, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: ee
        } = this.record, Pe = Re.g.filter((Pe => this.isUnlocked(Pe) && !ee.includes(Pe)));
        return this.record.announcedOutOfGame = (0, Ye.m)([...ee, ...Pe]), Pe
      }
      markModePlayed(ee, Pe) {
        const Ne = this.gx.getModeKey(ee);
        return !this.record.modesPlayed.includes(Ne) && this.record.modesPlayed.length < Ye.b && this.record.modesPlayed.push(Ne), this.evaluateDerivedUnlocks(Pe)
      }
      evaluateDerivedUnlocks(ee) {
        const Pe = this.release.shown.globalSet,
          Ne = [];
        let Me;
        do {
          Me = Ne.length;
          const ye = this.getDerivedCounters();
          for (const Me of qe.E) Object.hasOwn(Pe.counters, Me) && Ne.push(...this.unlockTargetsAt(Pe, Me, ye[Me], ee))
        } while (Ne.length > Me);
        return Ne
      }
      getUnlockSteps(ee) {
        return ee.map((ee => {
          const Pe = this.gx.getDefinition(ee);
          return {
            key: ee,
            unlockedAt: this.record.unlocks[ee],
            xp: Pe ? (0, qe.jb)(Pe) : 0
          }
        }))
      }
      claimWithoutMeta(ee, Pe) {
        const Ne = (0, Me.j)(ee);
        return !!(Ne && this.isClaimable(ee, 1e3 * Pe) && this.isScopeUnlockable(Ne.scope)) && (this.record.claims[ee] = Pe, !0)
      }
      getClaimSteps(ee) {
        const Pe = ee.map((ee => this.gx.getDefinition(ee))),
          Ne = Pe.map((ee => ee ? (0, qe.jb)(ee) : 0));
        let Me = this.getXp();
        for (const qe of Ne) Me -= qe;
        let ye = (0, Qe.n)(Me).level;
        return ee.map(((ee, qe) => {
          var Ye;
          Me += Ne[qe];
          const te = (0, Qe.n)(Me).level,
            le = Pe[qe],
            xe = {
              key: ee,
              xp: le ? (0, se.h)(le, 1e3 * (null !== (Ye = this.record.claims[ee]) && void 0 !== Ye ? Ye : 0)) : 0,
              newLevel: te > ye ? te : null
            };
          return ye = te, xe
        }))
      }
      setShowcase(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Ne = ee.length <= Ye.d && new Set(ee).size === ee.length && ee.every((ee => this.isUnlocked(ee) && null !== this.gx.getDefinition(ee) && this.release.isKeyShown(ee)));
        return Ne && (this.record.showcase = [...ee], this.record.showcaseChosenAt = Math.max(Pe, this.record.showcaseChosenAt + 1)), Ne
      }
      unlockStoredTargets(ee, Pe) {
        const Ne = this.gx.getAchievementSet(ee);
        return Ne ? Object.keys(Ne.counters).flatMap((ee => "derived" === (0, qe.K)(Ne, ee) ? [] : this.unlockReachedTargets(Ne, ee, Pe))) : []
      }
      getStoredCounterSet(ee, Pe, Ne) {
        const Me = this.gx.getAchievementSet(ee);
        return Me && Object.hasOwn(Me.counters, Pe) && (0, qe.K)(Me, Pe) === Ne ? Me : null
      }
      addToSum(ee, Pe, Ne) {
        var qe;
        const ye = this.getStoredCounterSet(ee, Pe, "sum");
        if (!ye || !(Number.isSafeInteger(Ne) && Ne > 0)) return console.warn(`Ignored achievement increment of ${ee}/${Pe} by ${Ne}`), null;
        const Ye = (0, Me.h)(ee, Pe);
        return this.record.counters[Ye] = (null !== (qe = this.record.counters[Ye]) && void 0 !== qe ? qe : 0) + Ne, ye
      }
      unlockReachedTargets(ee, Pe, Ne) {
        const qe = this.unlockTargetsAt(ee, Pe, this.record.counters[(0, Me.h)(ee.scope, Pe)], Ne);
        return qe.length > 0 ? [...qe, ...this.evaluateDerivedUnlocks(Ne)] : []
      }
      unlockTargetsAt(ee, Pe, Ne, ye) {
        const Ye = [];
        if (!this.isScopeUnlockable(ee.scope)) return Ye;
        for (const te of (0, qe.T)(ee, Pe)) {
          const Pe = (0, Me.h)(ee.scope, te),
            le = ee.achievements[te];
          !(0, qe.rb)(le, 1e3 * ye) && !this.isUnlocked(Pe) && Ne >= le.progress.target && (this.record.unlocks[Pe] = ye, this.record.showcase = (0, xe.c)(this.gx, Pe, this.record.showcase), Ye.push(Pe))
        }
        return Ye
      }
    }
    var me = Ne(5129);
    const he = (0, Me.h)(qe.ob, "modes_played");

    function ue(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ye.c,
        Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, me.u)();
      const Me = {
          ...(0, Ye.f)(),
          unlocks: {
            ...ee.unlocks
          },
          claims: {
            ...ee.claims
          },
          counters: {
            ...ee.counters
          }
        },
        qe = (0, te.e)(Pe, ee.releasedScopes),
        le = new Le(Me, Pe, void 0, qe),
        se = {
          ...ee.counters
        };
      for (const [ye, Ye] of Object.entries(le.getShownDerivedCounters())) ye !== he && (se[ye] = Ye);
      const Qe = le.getClaimableKeys(Ne);
      return {
        hasRecord: ee.hasRecord,
        releasedScopes: ee.releasedScopes,
        shown: qe.shown,
        scopes: [...ee.scopes],
        rewardScopes: [...ee.rewardScopes],
        unlocks: ee.unlocks,
        claims: ee.claims,
        counters: se,
        xp: le.getXp(),
        level: le.getLevel(),
        unclaimed: Qe,
        claimable: Qe.filter((Ne => Pe.isClaimableIn(Ne, ee.rewardScopes))),
        showcase: qe.shown.getKnownKeys(ee.showcase),
        creatorGames: ee.creatorGames,
        creatorSet: ee.creatorSet,
        companions: ee.companions,
        ...!0 === ee.hidden && {
          hidden: !0
        }
      }
    }
  },
  44136: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      AchievementClientState: () => Xe,
      achievementClientState: () => Fe
    });
    var Me = Ne(141),
      qe = Ne(29),
      ye = Ne(38434),
      Ye = Ne(42179),
      te = Ne(41616),
      le = Ne(4450),
      se = Ne(44128),
      Qe = Ne(44120),
      xe = Ne(44139),
      Re = Ne(44148),
      Le = Ne(44114),
      me = Ne(2640),
      he = Ne(1818),
      ue = Ne(1826);
    class He {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(ee) {
        return this.listeners.add(ee), this.held.length > 0 && queueMicrotask((() => {
          const ee = this.held;
          this.held = [];
          for (const Pe of ee) this.tell(Pe)
        })), () => {
          this.listeners.delete(ee)
        }
      }
      emit(ee) {
        0 === this.listeners.size ? this.held.push(ee) : this.tell(ee)
      }
      dropHeld() {
        this.held = []
      }
      tell(ee) {
        for (const Pe of this.listeners) Pe(ee)
      }
    }
    class Xe {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ye.c;
        this.sender = ee, this.gx = Pe, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new He, this.backfills = new He, this.claimed = new He, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(de())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(ee) {
        return this.listeners.add(ee), this.stopWatchingClaimXp ??= (0, Re.d)((() => {
          this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
        })), () => {
          var Pe;
          (this.listeners.delete(ee), 0 === this.listeners.size) && (null === (Pe = this.stopWatchingClaimXp) || void 0 === Pe || Pe.call(this), this.stopWatchingClaimXp = null)
        }
      }
      onUnlock(ee) {
        return this.unlocks.subscribe(ee)
      }
      onBackfill(ee) {
        return this.backfills.subscribe(ee)
      }
      onClaimed(ee) {
        return this.claimed.subscribe(ee)
      }
      setRequestSender(ee) {
        const Pe = this.sender;
        return this.sender = ee, Pe
      }
      applyServerMessage(ee) {
        const Pe = (0, Ye.j)(ee);
        Pe && this.apply(Pe)
      }
      setShowcase(ee) {
        return ee.length <= te.d && new Set(ee).size === ee.length && ee.every((ee => Object.hasOwn(this.snapshot.unlocks, ee) && null !== this.snapshot.shown.getDefinition(ee))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...ee]
        }, {
          ...this.snapshot,
          showcase: [...ee]
        })
      }
      claim(ee) {
        const Pe = [...new Set(ee)].filter((ee => this.snapshot.claimable.includes(ee)));
        let Ne = !1;
        for (let Me = 0; Me < Pe.length; Me += Ye.b) {
          const ee = Pe.slice(Me, Me + Ye.b);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: ee
            }, this.withClaimed(ee))) break;
          Ne = !0
        }
        return Ne
      }
      claimAll(ee) {
        const Pe = this.snapshot.claimable.filter((Pe => {
          var Ne;
          return null === ee || (null === (Ne = (0, le.j)(Pe)) || void 0 === Ne ? void 0 : Ne.scope) === ee
        }));
        return Pe.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: ee
        }, this.withClaimed(Pe))
      }
      sendShown(ee, Pe) {
        const Ne = this.snapshot;
        return this.snapshot = Pe, this.notify(), !!this.sender.send(ee) || (this.snapshot === Pe && (this.snapshot = Ne, this.notify()), !1)
      }
      apply(ee) {
        switch (ee.achKind) {
          case "snapshot":
            return void this.applySnapshot(ee);
          case "unlock":
            return void this.applyUnlock(ee);
          case "claimed": {
            const Pe = (0, xe.e)(ee);
            return this.markClaimed(Pe.keys), this.claimed.emit(Pe), void qe.l.Dx("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...ee.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const Pe of ee.achKeys) this.announced.add(Pe);
            return void this.backfills.emit({
              scope: ee.achScope,
              keys: ee.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(ee.achShown)
        }
      }
      applyShown(ee) {
        const Pe = !ee;
        if (Pe !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), Pe)
            for (const ee of [this.unlocks, this.backfills, this.claimed]) ee.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...de(),
            ...Pe ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(ee) {
        var Pe;
        const Ne = ee.achCreatorSet;
        for (const Me of this.announced) Object.hasOwn(ee.achUnlocks, Me) || this.announced.delete(Me);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (Pe = ee.achReleasedScopes) && void 0 !== Pe ? Pe : [],
          scopes: ee.achScopes,
          rewardScopes: ee.achRewardScopes,
          unlocks: Ve(ee.achUnlocks),
          claims: Ve(ee.achClaims),
          counters: Ve(ee.achCounters),
          companions: Ve(ee.achCompanions),
          showcase: ee.achShowcase,
          creatorGames: ee.achCreatorGames.map((ee => {
            let {
              achScope: Pe,
              achGameName: Ne,
              achPlayedAt: Me
            } = ee;
            return {
              scope: Pe,
              name: Ne,
              playedAt: Me
            }
          })),
          creatorSet: Ne && {
            game: {
              scope: Ne.achScope,
              name: Ne.achGameName
            },
            achievements: Ne.achAchievements.map((ee => {
              let {
                achId: Pe,
                achTitle: Ne,
                achDescription: Me,
                achTarget: qe
              } = ee;
              return {
                id: Pe,
                title: Ne,
                description: Me,
                ...null === qe ? {} : {
                  target: qe
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(ee) {
        const {
          achKey: Pe
        } = ee;
        if (this.announced.has(Pe)) return;
        this.announced.add(Pe);
        const Ne = {
            ...this.snapshot.unlocks,
            [Pe]: ee.achUnlockedAt
          },
          Me = (0, se.c)(this.gx, Pe, this.snapshot.showcase),
          qe = this.withCreatorGameFirst(Pe, ee.achUnlockedAt),
          ye = ee.achWith,
          Ye = null === ye ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [Pe]: ye
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: Ne,
          showcase: Me,
          creatorGames: qe,
          companions: Ye
        }), this.notify(), this.unlocks.emit({
          key: Pe,
          unlockedAt: ee.achUnlockedAt,
          companion: ye
        })
      }
      markClaimed(ee) {
        const Pe = this.withClaimed(ee);
        Pe !== this.snapshot && (this.snapshot = Pe, this.notify())
      }
      withClaimed(ee) {
        const Pe = ee.filter((ee => !Object.hasOwn(this.snapshot.claims, ee)));
        if (0 === Pe.length) return this.snapshot;
        const Ne = Math.floor(Date.now() / 1e3),
          Me = Ve(this.snapshot.claims);
        for (const qe of Pe) Me[qe] = Ne;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: Me
        })
      }
      withCreatorGameFirst(ee, Pe) {
        var Ne;
        const {
          creatorGames: Me,
          creatorSet: qe
        } = this.snapshot, ye = null === (Ne = (0, le.j)(ee)) || void 0 === Ne ? void 0 : Ne.scope;
        if (!qe || ye !== qe.game.scope) return Me;
        const Ye = Me.filter((ee => ee.scope !== ye));
        return [{
          scope: ye,
          name: qe.game.name,
          playedAt: Pe
        }, ...Ye].slice(0, te.i)
      }
      buildSnapshot(ee) {
        return (0, Le.c)(ee, this.gx)
      }
      notify() {
        for (const ee of this.listeners) ee()
      }
    }

    function de() {
      return {
        hasRecord: !1,
        releasedScopes: Qe.e.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, Me.k)(),
        claims: (0, Me.k)(),
        counters: (0, Me.k)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, Me.k)()
      }
    }

    function Ve(ee) {
      const Pe = (0, Me.k)();
      for (const Ne in ee) Pe[Ne] = ee[Ne];
      return Pe
    }
    const Fe = new Xe(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, ue.c.subscribe("connectedGameChanged", (() => {
          (0, he.e)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(ee) {
        if (null === (0, he.e)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, he.e)().websocketUrl), this.queued.push(ee);
        try {
          this.flush()
        } catch (Pe) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", Pe), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const ee = Date.now();
        for (; this.sentAtMs.length > 0 && ee - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const Pe = this.queued.shift();
          me.gameBridge.send("achievementRequest", Pe), this.sentAtMs.push(ee)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (ee) {
            this.dropQueued(), console.warn("Dropped achievement requests", ee)
          }
        }), this.sentAtMs[0] + 1e4 - ee))
      }
    })
  },
  44120: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Qe,
      g: () => le,
      k: () => se
    });
    var Me = Ne(38443),
      qe = Ne(4464),
      ye = Ne(4450),
      Ye = Ne(4456);

    function te(ee) {
      return (0, qe.d)() || Me.k.includes(ee)
    }

    function le(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, qe.d)() || (0, Me.i)(ee, Pe, Ne)
    }

    function se(ee, Pe) {
      return Pe === Ye.ob || (0, ye.i)(Pe) || ("all" === ee || ee.includes(Pe)) && te(Pe)
    }
    const Qe = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, qe.d)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(Qe)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  41202: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => qe,
      g: () => he,
      k: () => me,
      n: () => xe
    });
    var Me = Ne(39051);
    const qe = !1,
      ye = 12e3,
      Ye = 101,
      te = Me.c,
      le = (() => {
        const ee = (ye / 1e3) ** (1 / (Ye - 2)),
          Pe = 1e3 / te,
          Ne = [0, 0];
        for (let Me = 2; Me <= Ye; Me++) Ne.push(Ne[Me - 1] + Math.round(Pe * ee ** (Me - 2)) * te);
        return Ne
      })();

    function se(ee) {
      return ee < Ye ? le[ee + 1] - le[ee] : ye
    }

    function Qe(ee) {
      return ee <= Ye ? le[Math.max(ee, 1)] : le[Ye] + (ee - Ye) * ye
    }

    function xe(ee) {
      let Pe;
      if (ee >= le[Ye]) Pe = Ye + Math.floor((ee - le[Ye]) / ye);
      else
        for (Pe = 1; le[Pe + 1] <= ee;) Pe++;
      return {
        level: Pe,
        xpIntoLevel: ee - Qe(Pe),
        xpForNextLevel: se(Pe)
      }
    }
    const Re = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Le = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function me(ee) {
      return Le[function(ee) {
        var Pe;
        return (null !== (Pe = Re.findLast((Pe => {
          let [, Ne] = Pe;
          return ee >= Ne
        }))) && void 0 !== Pe ? Pe : Re[0])[0]
      }(ee)]
    }
    const he = "trophy"
  },
  41616: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => le,
      d: () => te,
      f: () => Re,
      i: () => se,
      m: () => Le
    });
    var Me = Ne(141),
      qe = Ne(4450),
      ye = Ne(4456),
      Ye = Ne(4442);
    const te = 3,
      le = 64,
      se = 20,
      Qe = 64,
      xe = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function Re() {
      return {
        unlocks: (0, Me.k)(),
        claims: (0, Me.k)(),
        counters: (0, Me.k)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, Me.k)(),
        companions: (0, Me.k)(),
        announcedOutOfGame: [],
        schema: xe,
        unknownFields: (0, Me.k)()
      }
    }

    function Le(ee) {
      const Pe = new Set(ee.filter((ee => {
          var Pe;
          return "string" === typeof ee && (null === (Pe = (0, qe.j)(ee)) || void 0 === Pe ? void 0 : Pe.scope) === ye.ob
        }))),
        Ne = Ye.g.filter((ee => Pe.has(ee)));
      return [...new Set([...Ne, ...Pe])].slice(0, Qe)
    }
  },
  44118: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => he
    });
    var Me = Ne(141),
      qe = Ne(44120),
      ye = Ne(4450),
      Ye = Ne(38434),
      te = Ne(4456);

    function le(ee) {
      return (0, te.lb)(ee, Number.POSITIVE_INFINITY)
    }

    function se(ee) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : le(ee)).reduce(((Pe, Ne) => Pe + (0, te.jb)(ee.achievements[Ne])), 0)
    }

    function Qe(ee, Pe, Ne) {
      return le(ee).filter((Me => {
        const qe = ee.achievements[Me].progress;
        return (null === qe || void 0 === qe ? void 0 : qe.counter) === Pe && qe.target > Ne
      }))
    }

    function xe(ee) {
      const Pe = Pe => (0, qe.g)(ee.scope, Pe),
        Ne = Pe => (0, qe.g)(ee.scope, Pe, "counter");
      return Object.keys(ee.achievements).every(Pe) && Object.keys(ee.counters).every(Ne) ? ee : {
        ...ee,
        achievements: (0, Me.l)(ee.achievements, Pe),
        counters: (0, Me.l)(ee.counters, Ne)
      }
    }
    class Re {
      constructor(ee, Pe) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = ee => (0, ye.i)(ee) || null !== this.shown.getAchievementSet(ee), this.isKeyShown = ee => {
          var Pe;
          const Ne = null === (Pe = (0, ye.j)(ee)) || void 0 === Pe ? void 0 : Pe.scope;
          return void 0 !== Ne && ((0, ye.i)(Ne) || null !== this.shown.getDefinition(ee))
        }, this.isCounterShown = ee => {
          const Pe = (0, ye.j)(ee);
          if (!Pe) return !1;
          if ((0, ye.i)(Pe.scope)) return !0;
          const Ne = this.shown.getAchievementSet(Pe.scope);
          return null !== Ne && Object.hasOwn(Ne.counters, Pe.name)
        };
        const Ne = ee.sets.filter((Ne => Ne !== ee.globalSet && (0, qe.k)(Pe, Ne.scope))).map(xe),
          Me = function(ee, Pe) {
            const Ne = Pe.reduce(((ee, Pe) => ee + le(Pe).length), 0),
              Me = Pe.filter((ee => le(ee).length > 0)).length,
              qe = [...Qe(ee, "achievements_unlocked", Ne), ...Qe(ee, "games_mastered", Me)],
              ye = le(ee).flatMap((Pe => {
                const Ne = ee.achievements[Pe].progress;
                return "achievement_xp" === (null === Ne || void 0 === Ne ? void 0 : Ne.counter) ? [{
                  id: Pe,
                  target: Ne.target
                }] : []
              })).sort(((ee, Pe) => ee.target - Pe.target)),
              Ye = le(ee).filter((ee => !qe.includes(ee) && !ye.some((Pe => Pe.id === ee))));
            let xe = se(ee, Ye) + Pe.reduce(((ee, Pe) => ee + se(Pe)), 0),
              Re = 0;
            for (; Re < ye.length && ye[Re].target <= xe;) xe += (0, te.jb)(ee.achievements[ye[Re].id]), Re++;
            if (qe.push(...ye.slice(Re).map((ee => ee.id))), 0 === qe.length) return ee;
            const Le = {
              ...ee.achievements
            };
            for (const te of qe) delete Le[te];
            return {
              ...ee,
              achievements: Le
            }
          }(xe(ee.globalSet), Ne),
          Re = [Me, ...Ne],
          Le = Re.length === ee.sets.length && Re.every((Pe => ee.sets.includes(Pe)));
        this.shown = Le ? ee : new Ye.b(Re), this.scopes = Re.map((ee => {
          let {
            scope: Pe
          } = ee;
          return Pe
        }))
      }
    }
    const Le = new WeakMap,
      me = 16;

    function he(ee, Pe) {
      const Ne = "all" === Pe ? "*" : [...Pe].sort().join(",");
      let Me = Le.get(ee);
      Me || (Me = new Map, Le.set(ee, Me));
      let qe = Me.get(Ne);
      return qe || (Me.size >= me && Me.clear(), qe = new Re(ee, Pe), Me.set(Ne, qe)), qe
    }
  },
  44128: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => te
    });
    var Me = Ne(4450),
      qe = Ne(4456);

    function ye(ee, Pe) {
      var Ne, ye;
      const Ye = (0, Me.j)(Pe),
        te = Ye && ee.getAchievementSet(Ye.scope),
        le = null === (Ne = ee.getDefinition(Pe)) || void 0 === Ne || null === (ye = Ne.progress) || void 0 === ye ? void 0 : ye.counter;
      return te && void 0 !== le ? (0, qe.db)(te, le).map((ee => (0, Me.h)(te.scope, ee))) : []
    }

    function Ye(ee, Pe, Ne) {
      const Me = ee.indexOf(Pe);
      return Me >= 0 && Me < ee.indexOf(Ne) ? Ne : Pe
    }

    function te(ee, Pe, Ne) {
      const Me = ye(ee, Pe),
        qe = Ne.map((ee => Ye(Me, ee, Pe)));
      return [...new Set(qe)]
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);