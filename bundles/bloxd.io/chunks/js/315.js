export const id = 315;
export const ids = [315];
export const modules = {
  44567: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD,
      f: () => xD,
      j: () => sD
    });
    var kD = FD(41696);

    function sD(DD) {
      const JD = new Map;
      for (const kD of DD) {
        var FD;
        if (kD) JD.set(kD.currency, (null !== (FD = JD.get(kD.currency)) && void 0 !== FD ? FD : 0) + kD.amount)
      }
      return [...JD].map((DD => {
        let [JD, FD] = DD;
        return {
          currency: JD,
          amount: FD
        }
      }))
    }

    function UD(DD) {
      let JD = 0;
      for (const FD of DD.achClaims) JD += FD.achXp;
      return {
        keys: DD.achClaims.map((DD => {
          let {
            achKey: JD
          } = DD;
          return JD
        })),
        xp: JD,
        rewards: sD(DD.achClaims.map((DD => {
          let {
            achReward: JD
          } = DD;
          return JD && {
            currency: JD.achCurrency,
            amount: JD.achAmount
          }
        }))),
        newLevel: kD.c ? DD.achNewLevel : null
      }
    }

    function xD(DD, JD) {
      const FD = [DD.newLevel, JD.newLevel].filter((DD => null !== DD));
      return {
        keys: [...DD.keys, ...JD.keys],
        xp: DD.xp + JD.xp,
        rewards: sD([...DD.rewards, ...JD.rewards]),
        newLevel: 0 === FD.length ? null : Math.max(...FD)
      }
    }
  },
  44573: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => yD
    });
    var kD = FD(4316),
      sD = FD(4323),
      UD = FD(12639),
      xD = FD(41676),
      dD = FD(44582),
      uD = FD(38950),
      pD = FD(41696),
      zD = FD(44594),
      jD = FD(4307);
    class tD {
      constructor(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dD.d)(JD, "all");
        this.record = DD, this.Sj = JD, this.isScopeUnlockable = FD, this.releaseNow = kD
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(DD) {
        return Object.hasOwn(this.record.unlocks, DD)
      }
      isClaimed(DD) {
        return Object.hasOwn(this.record.claims, DD)
      }
      isClaimable(DD) {
        return this.isUnlocked(DD) && !this.isClaimed(DD) && null !== this.Sj.getDefinition(DD) && this.release.isKeyShown(DD)
      }
      getClaimableKeys() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((JD => {
          var FD;
          return this.isClaimable(JD) && (null === DD || (null === (FD = (0, kD.j)(JD)) || void 0 === FD ? void 0 : FD.scope) === DD)
        })).sort(((DD, JD) => this.record.unlocks[DD] - this.record.unlocks[JD]))
      }
      getCounter(DD, JD) {
        var FD;
        return DD === sD.W && sD.A.includes(JD) ? this.getDerivedCounters()[JD] : null !== (FD = this.record.counters[(0, kD.f)(DD, JD)]) && void 0 !== FD ? FD : 0
      }
      getDerivedCounters() {
        const {
          shown: DD
        } = this.release;
        let JD = 0;
        for (const kD in this.record.unlocks) !kD.startsWith(`${sD.W}/`) && DD.getDefinition(kD) && JD++;
        const FD = DD.sets.filter((JD => JD !== DD.globalSet && this.isSetMastered(JD))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: JD,
          achievement_xp: this.getAchievementXp(),
          games_mastered: FD
        }
      }
      getShownDerivedCounters() {
        const DD = this.getDerivedCounters(),
          JD = {};
        for (const FD of sD.A) {
          const UD = (0, kD.f)(sD.W, FD);
          this.release.isCounterShown(UD) && (JD[UD] = DD[FD])
        }
        return JD
      }
      getAchievementXp() {
        let DD = 0;
        for (const JD in this.record.claims) {
          const FD = this.Sj.getDefinition(JD);
          FD && this.isUnlocked(JD) && (DD += (0, sD.Q)(FD))
        }
        return DD
      }
      getPlayXp() {
        var DD;
        return Math.floor(null !== (DD = this.record.counters[kD.b]) && void 0 !== DD ? DD : 0) * uD.e
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, pD.j)(this.getXp())
      }
      isSetMastered(DD) {
        const JD = (0, sD.S)(DD);
        return (0, sD.S)(DD, Number.POSITIVE_INFINITY).length > 0 && JD.length > 0 && JD.every((JD => this.isUnlocked((0, kD.f)(DD.scope, JD))))
      }
      applyIncrement(DD, JD, FD, kD) {
        const sD = this.addToSum(DD, JD, FD);
        return sD ? this.unlockReachedTargets(sD, JD, kD) : []
      }
      unlockCounterTargets(DD, JD, FD) {
        const kD = this.getStoredCounterSet(DD, JD, "sum");
        return kD ? this.unlockReachedTargets(kD, JD, FD) : []
      }
      applyMax(DD, JD, FD, kD) {
        return this.raiseCounter(this.getStoredCounterSet(DD, JD, "max"), DD, JD, FD, kD)
      }
      seedCounter(DD, JD, FD, kD) {
        var sD;
        return this.raiseCounter(null !== (sD = this.getStoredCounterSet(DD, JD, "sum")) && void 0 !== sD ? sD : this.getStoredCounterSet(DD, JD, "max"), DD, JD, FD, kD)
      }
      raiseCounter(DD, JD, FD, sD, UD) {
        var xD;
        if (!DD || !(Number.isSafeInteger(sD) && sD >= 0)) return console.warn(`Ignored achievement counter ${JD}/${FD} raised to ${sD}`), [];
        const dD = (0, kD.f)(JD, FD);
        return sD <= (null !== (xD = this.record.counters[dD]) && void 0 !== xD ? xD : 0) ? [] : (this.record.counters[dD] = sD, this.unlockReachedTargets(DD, FD, UD))
      }
      unlock(DD, JD, FD) {
        return this.unlockWithoutMeta(DD, JD, FD) ? [(0, kD.f)(DD, JD), ...this.evaluateDerivedUnlocks(FD)] : []
      }
      unlockWithoutMeta(DD, JD, FD) {
        const UD = (0, kD.f)(DD, JD),
          xD = this.Sj.getDefinition(UD);
        return !xD || xD.progress || (0, sD.Z)(xD, 1e3 * FD) ? (console.warn(`Ignored direct unlock of achievement ${UD}`), !1) : !(this.isUnlocked(UD) || !this.isScopeUnlockable(DD)) && (this.record.unlocks[UD] = FD, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: DD
        } = this.record, JD = jD.g.filter((JD => this.isUnlocked(JD) && !DD.includes(JD)));
        return this.record.announcedOutOfGame = (0, xD.o)([...DD, ...JD]), JD
      }
      markModePlayed(DD, JD) {
        const FD = this.Sj.getModeKey(DD);
        return !this.record.modesPlayed.includes(FD) && this.record.modesPlayed.length < xD.d && this.record.modesPlayed.push(FD), this.evaluateDerivedUnlocks(JD)
      }
      evaluateDerivedUnlocks(DD) {
        const JD = this.release.shown.globalSet,
          FD = [];
        let kD;
        do {
          kD = FD.length;
          const UD = this.getDerivedCounters();
          for (const kD of sD.A) Object.hasOwn(JD.counters, kD) && FD.push(...this.unlockTargetsAt(JD, kD, UD[kD], DD))
        } while (FD.length > kD);
        return FD
      }
      getUnlockSteps(DD) {
        return DD.map((DD => {
          const JD = this.Sj.getDefinition(DD);
          return {
            key: DD,
            unlockedAt: this.record.unlocks[DD],
            xp: JD ? (0, sD.Q)(JD) : 0
          }
        }))
      }
      claimWithoutMeta(DD, JD) {
        const FD = (0, kD.j)(DD);
        return !!(FD && this.isClaimable(DD) && this.isScopeUnlockable(FD.scope)) && (this.record.claims[DD] = JD, !0)
      }
      getClaimSteps(DD) {
        const JD = DD.map((DD => {
          const JD = this.Sj.getDefinition(DD);
          return JD ? (0, sD.Q)(JD) : 0
        }));
        let FD = this.getXp();
        for (const sD of JD) FD -= sD;
        let kD = (0, pD.j)(FD).level;
        return DD.map(((DD, sD) => {
          FD += JD[sD];
          const UD = (0, pD.j)(FD).level,
            xD = {
              key: DD,
              xp: JD[sD],
              newLevel: UD > kD ? UD : null
            };
          return kD = UD, xD
        }))
      }
      setShowcase(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const FD = DD.length <= xD.h && new Set(DD).size === DD.length && DD.every((DD => this.isUnlocked(DD) && null !== this.Sj.getDefinition(DD) && this.release.isKeyShown(DD)));
        return FD && (this.record.showcase = [...DD], this.record.showcaseChosenAt = Math.max(JD, this.record.showcaseChosenAt + 1)), FD
      }
      unlockStoredTargets(DD, JD) {
        const FD = this.Sj.getAchievementSet(DD);
        return FD ? Object.keys(FD.counters).flatMap((DD => "derived" === (0, sD.E)(FD, DD) ? [] : this.unlockReachedTargets(FD, DD, JD))) : []
      }
      getStoredCounterSet(DD, JD, FD) {
        const kD = this.Sj.getAchievementSet(DD);
        return kD && Object.hasOwn(kD.counters, JD) && (0, sD.E)(kD, JD) === FD ? kD : null
      }
      addToSum(DD, JD, FD) {
        var sD;
        const UD = this.getStoredCounterSet(DD, JD, "sum");
        if (!UD || !(Number.isSafeInteger(FD) && FD > 0)) return console.warn(`Ignored achievement increment of ${DD}/${JD} by ${FD}`), null;
        const xD = (0, kD.f)(DD, JD);
        return this.record.counters[xD] = (null !== (sD = this.record.counters[xD]) && void 0 !== sD ? sD : 0) + FD, UD
      }
      unlockReachedTargets(DD, JD, FD) {
        const sD = this.unlockTargetsAt(DD, JD, this.record.counters[(0, kD.f)(DD.scope, JD)], FD);
        return sD.length > 0 ? [...sD, ...this.evaluateDerivedUnlocks(FD)] : []
      }
      unlockTargetsAt(DD, JD, FD, UD) {
        const xD = [];
        if (!this.isScopeUnlockable(DD.scope)) return xD;
        for (const dD of (0, sD.J)(DD, JD)) {
          const JD = (0, kD.f)(DD.scope, dD),
            uD = DD.achievements[dD];
          !(0, sD.Z)(uD, 1e3 * UD) && !this.isUnlocked(JD) && FD >= uD.progress.target && (this.record.unlocks[JD] = UD, this.record.showcase = (0, zD.b)(this.Sj, JD, this.record.showcase), xD.push(JD))
        }
        return xD
      }
    }
    const eD = (0, kD.f)(sD.W, "modes_played");

    function yD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UD.f;
      const FD = {
          ...(0, xD.i)(),
          unlocks: {
            ...DD.unlocks
          },
          claims: {
            ...DD.claims
          },
          counters: {
            ...DD.counters
          }
        },
        kD = (0, dD.d)(JD, DD.releasedScopes),
        sD = new tD(FD, JD, void 0, kD),
        uD = {
          ...DD.counters
        };
      for (const [UD, xD] of Object.entries(sD.getShownDerivedCounters())) UD !== eD && (uD[UD] = xD);
      const pD = sD.getClaimableKeys();
      return {
        hasRecord: DD.hasRecord,
        releasedScopes: DD.releasedScopes,
        shown: kD.shown,
        scopes: [...DD.scopes],
        rewardScopes: [...DD.rewardScopes],
        unlocks: DD.unlocks,
        claims: DD.claims,
        counters: uD,
        xp: sD.getXp(),
        level: sD.getLevel(),
        unclaimed: pD,
        claimable: pD.filter((FD => JD.isClaimableIn(FD, DD.rewardScopes))),
        showcase: kD.shown.getKnownKeys(DD.showcase),
        creatorGames: DD.creatorGames,
        creatorSet: DD.creatorSet,
        companions: DD.companions,
        ...!0 === DD.hidden && {
          hidden: !0
        }
      }
    }
  },
  44559: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      AchievementClientState: () => GD,
      achievementClientState: () => SD
    });
    var kD = FD(132),
      sD = FD(22),
      UD = FD(12639),
      xD = FD(42271),
      dD = FD(41676),
      uD = FD(4316),
      pD = FD(44594),
      zD = FD(44587),
      jD = FD(44567),
      tD = FD(44573),
      eD = FD(2711),
      yD = FD(1725),
      hD = FD(1739);
    class rD {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(DD) {
        return this.listeners.add(DD), this.held.length > 0 && queueMicrotask((() => {
          const DD = this.held;
          this.held = [];
          for (const JD of DD) this.tell(JD)
        })), () => {
          this.listeners.delete(DD)
        }
      }
      emit(DD) {
        0 === this.listeners.size ? this.held.push(DD) : this.tell(DD)
      }
      dropHeld() {
        this.held = []
      }
      tell(DD) {
        for (const JD of this.listeners) JD(DD)
      }
    }
    class GD {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UD.f;
        this.sender = DD, this.Sj = JD, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new rD, this.backfills = new rD, this.claimed = new rD, this.announced = new Set, this.snapshot = this.buildSnapshot(BD())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      onUnlock(DD) {
        return this.unlocks.subscribe(DD)
      }
      onBackfill(DD) {
        return this.backfills.subscribe(DD)
      }
      onClaimed(DD) {
        return this.claimed.subscribe(DD)
      }
      setRequestSender(DD) {
        const JD = this.sender;
        return this.sender = DD, JD
      }
      applyServerMessage(DD) {
        const JD = (0, xD.h)(DD);
        JD && this.apply(JD)
      }
      setShowcase(DD) {
        return DD.length <= dD.h && new Set(DD).size === DD.length && DD.every((DD => Object.hasOwn(this.snapshot.unlocks, DD) && null !== this.snapshot.shown.getDefinition(DD))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...DD]
        }, {
          ...this.snapshot,
          showcase: [...DD]
        })
      }
      claim(DD) {
        const JD = [...new Set(DD)].filter((DD => this.snapshot.claimable.includes(DD)));
        let FD = !1;
        for (let kD = 0; kD < JD.length; kD += xD.b) {
          const DD = JD.slice(kD, kD + xD.b);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: DD
            }, this.withClaimed(DD))) break;
          FD = !0
        }
        return FD
      }
      claimAll(DD) {
        const JD = this.snapshot.claimable.filter((JD => {
          var FD;
          return null === DD || (null === (FD = (0, uD.j)(JD)) || void 0 === FD ? void 0 : FD.scope) === DD
        }));
        return JD.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: DD
        }, this.withClaimed(JD))
      }
      sendShown(DD, JD) {
        const FD = this.snapshot;
        return this.snapshot = JD, this.notify(), !!this.sender.send(DD) || (this.snapshot === JD && (this.snapshot = FD, this.notify()), !1)
      }
      apply(DD) {
        switch (DD.achKind) {
          case "snapshot":
            return void this.applySnapshot(DD);
          case "unlock":
            return void this.applyUnlock(DD);
          case "claimed": {
            const JD = (0, jD.e)(DD);
            return this.markClaimed(JD.keys), this.claimed.emit(JD), void sD.h.zj("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...DD.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const JD of DD.achKeys) this.announced.add(JD);
            return void this.backfills.emit({
              scope: DD.achScope,
              keys: DD.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(DD.achShown)
        }
      }
      applyShown(DD) {
        const JD = !DD;
        if (JD !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), JD)
            for (const DD of [this.unlocks, this.backfills, this.claimed]) DD.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...BD(),
            ...JD ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(DD) {
        var JD;
        const FD = DD.achCreatorSet;
        for (const kD of this.announced) Object.hasOwn(DD.achUnlocks, kD) || this.announced.delete(kD);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (JD = DD.achReleasedScopes) && void 0 !== JD ? JD : [],
          scopes: DD.achScopes,
          rewardScopes: DD.achRewardScopes,
          unlocks: LD(DD.achUnlocks),
          claims: LD(DD.achClaims),
          counters: LD(DD.achCounters),
          companions: LD(DD.achCompanions),
          showcase: DD.achShowcase,
          creatorGames: DD.achCreatorGames.map((DD => {
            let {
              achScope: JD,
              achGameName: FD,
              achPlayedAt: kD
            } = DD;
            return {
              scope: JD,
              name: FD,
              playedAt: kD
            }
          })),
          creatorSet: FD && {
            game: {
              scope: FD.achScope,
              name: FD.achGameName
            },
            achievements: FD.achAchievements.map((DD => {
              let {
                achId: JD,
                achTitle: FD,
                achDescription: kD,
                achTarget: sD
              } = DD;
              return {
                id: JD,
                title: FD,
                description: kD,
                ...null === sD ? {} : {
                  target: sD
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(DD) {
        const {
          achKey: JD
        } = DD;
        if (this.announced.has(JD)) return;
        this.announced.add(JD);
        const FD = {
            ...this.snapshot.unlocks,
            [JD]: DD.achUnlockedAt
          },
          kD = (0, pD.b)(this.Sj, JD, this.snapshot.showcase),
          sD = this.withCreatorGameFirst(JD, DD.achUnlockedAt),
          UD = DD.achWith,
          xD = null === UD ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [JD]: UD
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: FD,
          showcase: kD,
          creatorGames: sD,
          companions: xD
        }), this.notify(), this.unlocks.emit({
          key: JD,
          unlockedAt: DD.achUnlockedAt,
          companion: UD
        })
      }
      markClaimed(DD) {
        const JD = this.withClaimed(DD);
        JD !== this.snapshot && (this.snapshot = JD, this.notify())
      }
      withClaimed(DD) {
        const JD = DD.filter((DD => !Object.hasOwn(this.snapshot.claims, DD)));
        if (0 === JD.length) return this.snapshot;
        const FD = Math.floor(Date.now() / 1e3),
          kD = LD(this.snapshot.claims);
        for (const sD of JD) kD[sD] = FD;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: kD
        })
      }
      withCreatorGameFirst(DD, JD) {
        var FD;
        const {
          creatorGames: kD,
          creatorSet: sD
        } = this.snapshot, UD = null === (FD = (0, uD.j)(DD)) || void 0 === FD ? void 0 : FD.scope;
        if (!sD || UD !== sD.game.scope) return kD;
        const xD = kD.filter((DD => DD.scope !== UD));
        return [{
          scope: UD,
          name: sD.game.name,
          playedAt: JD
        }, ...xD].slice(0, dD.m)
      }
      buildSnapshot(DD) {
        return (0, tD.c)(DD, this.Sj)
      }
      notify() {
        for (const DD of this.listeners) DD()
      }
    }

    function BD() {
      return {
        hasRecord: !1,
        releasedScopes: zD.e.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, kD.e)(),
        claims: (0, kD.e)(),
        counters: (0, kD.e)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, kD.e)()
      }
    }

    function LD(DD) {
      const JD = (0, kD.e)();
      for (const FD in DD) JD[FD] = DD[FD];
      return JD
    }
    const SD = new GD(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, hD.e.subscribe("connectedGameChanged", (() => {
          (0, yD.d)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(DD) {
        if (null === (0, yD.d)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, yD.d)().websocketUrl), this.queued.push(DD);
        try {
          this.flush()
        } catch (JD) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", JD), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const DD = Date.now();
        for (; this.sentAtMs.length > 0 && DD - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const JD = this.queued.shift();
          eD.gameBridge.send("achievementRequest", JD), this.sentAtMs.push(DD)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (DD) {
            this.dropQueued(), console.warn("Dropped achievement requests", DD)
          }
        }), this.sentAtMs[0] + 1e4 - DD))
      }
    })
  },
  44587: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => zD,
      h: () => uD,
      k: () => pD
    });
    var kD = FD(12642),
      sD = FD(4325),
      UD = FD(4316),
      xD = FD(4323);

    function dD(DD) {
      return (0, sD.e)() || kD.i.includes(DD)
    }

    function uD(DD, JD) {
      let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, sD.e)() || (0, kD.e)(DD, JD, FD)
    }

    function pD(DD, JD) {
      return JD === xD.W || (0, UD.g)(JD) || ("all" === DD || DD.includes(JD)) && dD(JD)
    }
    const zD = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, sD.e)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(zD)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  41696: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD,
      f: () => yD,
      j: () => jD
    });
    var kD = FD(38950);
    const sD = !1,
      UD = 12e3,
      xD = 101,
      dD = kD.e,
      uD = (() => {
        const DD = (UD / 1e3) ** (1 / (xD - 2)),
          JD = 1e3 / dD,
          FD = [0, 0];
        for (let kD = 2; kD <= xD; kD++) FD.push(FD[kD - 1] + Math.round(JD * DD ** (kD - 2)) * dD);
        return FD
      })();

    function pD(DD) {
      return DD < xD ? uD[DD + 1] - uD[DD] : UD
    }

    function zD(DD) {
      return DD <= xD ? uD[Math.max(DD, 1)] : uD[xD] + (DD - xD) * UD
    }

    function jD(DD) {
      let JD;
      if (DD >= uD[xD]) JD = xD + Math.floor((DD - uD[xD]) / UD);
      else
        for (JD = 1; uD[JD + 1] <= DD;) JD++;
      return {
        level: JD,
        xpIntoLevel: DD - zD(JD),
        xpForNextLevel: pD(JD)
      }
    }
    const tD = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      eD = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function yD(DD) {
      return eD[function(DD) {
        var JD;
        return (null !== (JD = tD.findLast((JD => {
          let [, FD] = JD;
          return DD >= FD
        }))) && void 0 !== JD ? JD : tD[0])[0]
      }(DD)]
    }
  },
  41676: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => uD,
      h: () => dD,
      i: () => tD,
      m: () => pD,
      o: () => eD
    });
    var kD = FD(132),
      sD = FD(4316),
      UD = FD(4323),
      xD = FD(4307);
    const dD = 3,
      uD = 64,
      pD = 20,
      zD = 64,
      jD = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function tD() {
      return {
        unlocks: (0, kD.e)(),
        claims: (0, kD.e)(),
        counters: (0, kD.e)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, kD.e)(),
        companions: (0, kD.e)(),
        announcedOutOfGame: [],
        schema: jD,
        unknownFields: (0, kD.e)()
      }
    }

    function eD(DD) {
      const JD = new Set(DD.filter((DD => {
          var JD;
          return "string" === typeof DD && (null === (JD = (0, sD.j)(DD)) || void 0 === JD ? void 0 : JD.scope) === UD.W
        }))),
        FD = xD.g.filter((DD => JD.has(DD)));
      return [...new Set([...FD, ...JD])].slice(0, zD)
    }
  },
  44582: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => hD
    });
    var kD = FD(132),
      sD = FD(44587),
      UD = FD(4316),
      xD = FD(12639),
      dD = FD(4323);

    function uD(DD) {
      return (0, dD.S)(DD, Number.POSITIVE_INFINITY)
    }

    function pD(DD) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uD(DD)).reduce(((JD, FD) => JD + (0, dD.Q)(DD.achievements[FD])), 0)
    }

    function zD(DD, JD, FD) {
      return uD(DD).filter((kD => {
        const sD = DD.achievements[kD].progress;
        return (null === sD || void 0 === sD ? void 0 : sD.counter) === JD && sD.target > FD
      }))
    }

    function jD(DD) {
      const JD = JD => (0, sD.h)(DD.scope, JD),
        FD = JD => (0, sD.h)(DD.scope, JD, "counter");
      return Object.keys(DD.achievements).every(JD) && Object.keys(DD.counters).every(FD) ? DD : {
        ...DD,
        achievements: (0, kD.h)(DD.achievements, JD),
        counters: (0, kD.h)(DD.counters, FD)
      }
    }
    class tD {
      constructor(DD, JD) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = DD => (0, UD.g)(DD) || null !== this.shown.getAchievementSet(DD), this.isKeyShown = DD => {
          var JD;
          const FD = null === (JD = (0, UD.j)(DD)) || void 0 === JD ? void 0 : JD.scope;
          return void 0 !== FD && ((0, UD.g)(FD) || null !== this.shown.getDefinition(DD))
        }, this.isCounterShown = DD => {
          const JD = (0, UD.j)(DD);
          if (!JD) return !1;
          if ((0, UD.g)(JD.scope)) return !0;
          const FD = this.shown.getAchievementSet(JD.scope);
          return null !== FD && Object.hasOwn(FD.counters, JD.name)
        };
        const FD = DD.sets.filter((FD => FD !== DD.globalSet && (0, sD.k)(JD, FD.scope))).map(jD),
          kD = function(DD, JD) {
            const FD = JD.reduce(((DD, JD) => DD + uD(JD).length), 0),
              kD = JD.filter((DD => uD(DD).length > 0)).length,
              sD = [...zD(DD, "achievements_unlocked", FD), ...zD(DD, "games_mastered", kD)],
              UD = uD(DD).flatMap((JD => {
                const FD = DD.achievements[JD].progress;
                return "achievement_xp" === (null === FD || void 0 === FD ? void 0 : FD.counter) ? [{
                  id: JD,
                  target: FD.target
                }] : []
              })).sort(((DD, JD) => DD.target - JD.target)),
              xD = uD(DD).filter((DD => !sD.includes(DD) && !UD.some((JD => JD.id === DD))));
            let jD = pD(DD, xD) + JD.reduce(((DD, JD) => DD + pD(JD)), 0),
              tD = 0;
            for (; tD < UD.length && UD[tD].target <= jD;) jD += (0, dD.Q)(DD.achievements[UD[tD].id]), tD++;
            if (sD.push(...UD.slice(tD).map((DD => DD.id))), 0 === sD.length) return DD;
            const eD = {
              ...DD.achievements
            };
            for (const dD of sD) delete eD[dD];
            return {
              ...DD,
              achievements: eD
            }
          }(jD(DD.globalSet), FD),
          tD = [kD, ...FD],
          eD = tD.length === DD.sets.length && tD.every((JD => DD.sets.includes(JD)));
        this.shown = eD ? DD : new xD.b(tD), this.scopes = tD.map((DD => {
          let {
            scope: JD
          } = DD;
          return JD
        }))
      }
    }
    const eD = new WeakMap,
      yD = 16;

    function hD(DD, JD) {
      const FD = "all" === JD ? "*" : [...JD].sort().join(",");
      let kD = eD.get(DD);
      kD || (kD = new Map, eD.set(DD, kD));
      let sD = kD.get(FD);
      return sD || (kD.size >= yD && kD.clear(), sD = new tD(DD, JD), kD.set(FD, sD)), sD
    }
  },
  44594: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => dD
    });
    var kD = FD(4316),
      sD = FD(4323);

    function UD(DD, JD) {
      var FD, UD;
      const xD = (0, kD.j)(JD),
        dD = xD && DD.getAchievementSet(xD.scope),
        uD = null === (FD = DD.getDefinition(JD)) || void 0 === FD || null === (UD = FD.progress) || void 0 === UD ? void 0 : UD.counter;
      return dD && void 0 !== uD ? (0, sD.O)(dD, uD).map((DD => (0, kD.f)(dD.scope, DD))) : []
    }

    function xD(DD, JD, FD) {
      const kD = DD.indexOf(JD);
      return kD >= 0 && kD < DD.indexOf(FD) ? FD : JD
    }

    function dD(DD, JD, FD) {
      const kD = UD(DD, JD),
        sD = FD.map((DD => xD(kD, DD, JD)));
      return [...new Set(sD)]
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);