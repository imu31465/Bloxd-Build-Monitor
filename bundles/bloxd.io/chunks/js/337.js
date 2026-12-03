export const id = 337;
export const ids = [337];
export const modules = {
  44705: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      f: () => pU,
      g: () => aU
    });
    var tU = FU(39610);

    function aU(UU) {
      const uU = new Map;
      for (const tU of UU) {
        var FU;
        if (tU) uU.set(tU.currency, (null !== (FU = uU.get(tU.currency)) && void 0 !== FU ? FU : 0) + tU.amount)
      }
      return [...uU].map((UU => {
        let [uU, FU] = UU;
        return {
          currency: uU,
          amount: FU
        }
      }))
    }

    function gU(UU) {
      let uU = 0;
      for (const FU of UU.achClaims) uU += FU.achXp;
      return {
        keys: UU.achClaims.map((UU => {
          let {
            achKey: uU
          } = UU;
          return uU
        })),
        xp: uU,
        rewards: aU(UU.achClaims.map((UU => {
          let {
            achReward: uU
          } = UU;
          return uU && {
            currency: uU.achCurrency,
            amount: uU.achAmount
          }
        }))),
        newLevel: tU.b ? UU.achNewLevel : null
      }
    }

    function pU(UU, uU) {
      const FU = [UU.newLevel, uU.newLevel].filter((UU => null !== UU));
      return {
        keys: [...UU.keys, ...uU.keys],
        xp: UU.xp + uU.xp,
        rewards: aU([...UU.rewards, ...uU.rewards]),
        newLevel: 0 === FU.length ? null : Math.max(...FU)
      }
    }
  },
  44710: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => xU
    });
    var tU = FU(39566),
      aU = FU(39540),
      gU = FU(39564),
      pU = FU(39582),
      nU = FU(44714),
      NU = FU(36838),
      dU = FU(39610),
      AU = FU(44725),
      oU = FU(39591);
    class WU {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, nU.b)(uU, "all");
        this.record = UU, this.Co = uU, this.isScopeUnlockable = FU, this.releaseNow = tU
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(UU) {
        return Object.hasOwn(this.record.unlocks, UU)
      }
      isClaimed(UU) {
        return Object.hasOwn(this.record.claims, UU)
      }
      isClaimable(UU) {
        return this.isUnlocked(UU) && !this.isClaimed(UU) && null !== this.Co.getDefinition(UU) && this.release.isKeyShown(UU)
      }
      getClaimableKeys() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((uU => {
          var FU;
          return this.isClaimable(uU) && (null === UU || (null === (FU = (0, tU.i)(uU)) || void 0 === FU ? void 0 : FU.scope) === UU)
        })).sort(((UU, uU) => this.record.unlocks[UU] - this.record.unlocks[uU]))
      }
      getCounter(UU, uU) {
        var FU;
        return UU === aU.ab && aU.A.includes(uU) ? this.getDerivedCounters()[uU] : null !== (FU = this.record.counters[(0, tU.f)(UU, uU)]) && void 0 !== FU ? FU : 0
      }
      getDerivedCounters() {
        const {
          shown: UU
        } = this.release;
        let uU = 0;
        for (const tU in this.record.unlocks) !tU.startsWith(`${aU.ab}/`) && UU.getDefinition(tU) && uU++;
        const FU = UU.sets.filter((uU => uU !== UU.globalSet && this.isSetMastered(uU))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: uU,
          achievement_xp: this.getAchievementXp(),
          games_mastered: FU
        }
      }
      getShownDerivedCounters() {
        const UU = this.getDerivedCounters(),
          uU = {};
        for (const FU of aU.A) {
          const gU = (0, tU.f)(aU.ab, FU);
          this.release.isCounterShown(gU) && (uU[gU] = UU[FU])
        }
        return uU
      }
      getAchievementXp() {
        let UU = 0;
        for (const uU in this.record.claims) {
          const FU = this.Co.getDefinition(uU);
          FU && this.isUnlocked(uU) && (UU += (0, aU.U)(FU))
        }
        return UU
      }
      getPlayXp() {
        var UU;
        return Math.floor(null !== (UU = this.record.counters[tU.b]) && void 0 !== UU ? UU : 0) * NU.c
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, dU.e)(this.getXp())
      }
      isSetMastered(UU) {
        const uU = (0, aU.Y)(UU);
        return uU.length > 0 && uU.every((uU => this.isUnlocked((0, tU.f)(UU.scope, uU))))
      }
      applyIncrement(UU, uU, FU, tU) {
        const aU = this.addToSum(UU, uU, FU);
        return aU ? this.unlockReachedTargets(aU, uU, tU) : []
      }
      addWithoutUnlocking(UU, uU, FU) {
        this.addToSum(UU, uU, FU)
      }
      applyMax(UU, uU, FU, tU) {
        return this.raiseCounter(this.getStoredCounterSet(UU, uU, "max"), UU, uU, FU, tU)
      }
      seedCounter(UU, uU, FU, tU) {
        var aU;
        return this.raiseCounter(null !== (aU = this.getStoredCounterSet(UU, uU, "sum")) && void 0 !== aU ? aU : this.getStoredCounterSet(UU, uU, "max"), UU, uU, FU, tU)
      }
      raiseCounter(UU, uU, FU, aU, gU) {
        var pU;
        if (!UU || !(Number.isSafeInteger(aU) && aU >= 0)) return console.warn(`Ignored achievement counter ${uU}/${FU} raised to ${aU}`), [];
        const nU = (0, tU.f)(uU, FU);
        return aU <= (null !== (pU = this.record.counters[nU]) && void 0 !== pU ? pU : 0) ? [] : (this.record.counters[nU] = aU, this.unlockReachedTargets(UU, FU, gU))
      }
      unlock(UU, uU, FU) {
        return this.unlockWithoutMeta(UU, uU, FU) ? [(0, tU.f)(UU, uU), ...this.evaluateDerivedUnlocks(FU)] : []
      }
      unlockWithoutMeta(UU, uU, FU) {
        const aU = (0, tU.f)(UU, uU),
          gU = this.Co.getDefinition(aU);
        return !gU || gU.progress || gU.retired ? (console.warn(`Ignored direct unlock of achievement ${aU}`), !1) : !(this.isUnlocked(aU) || !this.isScopeUnlockable(UU)) && (this.record.unlocks[aU] = FU, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: UU
        } = this.record, uU = oU.b.filter((uU => this.isUnlocked(uU) && !UU.includes(uU)));
        return this.record.announcedOutOfGame = (0, pU.m)([...UU, ...uU]), uU
      }
      markModePlayed(UU, uU) {
        const FU = this.Co.getModeKey(UU);
        return !this.record.modesPlayed.includes(FU) && this.record.modesPlayed.length < pU.d && this.record.modesPlayed.push(FU), this.evaluateDerivedUnlocks(uU)
      }
      evaluateDerivedUnlocks(UU) {
        const uU = this.release.shown.globalSet,
          FU = [];
        let tU;
        do {
          tU = FU.length;
          const gU = this.getDerivedCounters();
          for (const tU of aU.A) Object.hasOwn(uU.counters, tU) && FU.push(...this.unlockTargetsAt(uU, tU, gU[tU], UU))
        } while (FU.length > tU);
        return FU
      }
      getUnlockSteps(UU) {
        return UU.map((UU => {
          const uU = this.Co.getDefinition(UU);
          return {
            key: UU,
            unlockedAt: this.record.unlocks[UU],
            xp: uU ? (0, aU.U)(uU) : 0
          }
        }))
      }
      claimWithoutMeta(UU, uU) {
        const FU = (0, tU.i)(UU);
        return !!(FU && this.isClaimable(UU) && this.isScopeUnlockable(FU.scope)) && (this.record.claims[UU] = uU, !0)
      }
      getClaimSteps(UU) {
        const uU = UU.map((UU => {
          const uU = this.Co.getDefinition(UU);
          return uU ? (0, aU.U)(uU) : 0
        }));
        let FU = this.getXp();
        for (const aU of uU) FU -= aU;
        let tU = (0, dU.e)(FU).level;
        return UU.map(((UU, aU) => {
          FU += uU[aU];
          const gU = (0, dU.e)(FU).level,
            pU = {
              key: UU,
              xp: uU[aU],
              newLevel: gU > tU ? gU : null
            };
          return tU = gU, pU
        }))
      }
      setShowcase(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const FU = UU.length <= pU.e && new Set(UU).size === UU.length && UU.every((UU => this.isUnlocked(UU) && null !== this.Co.getDefinition(UU) && this.release.isKeyShown(UU)));
        return FU && (this.record.showcase = [...UU], this.record.showcaseChosenAt = Math.max(uU, this.record.showcaseChosenAt + 1)), FU
      }
      unlockStoredTargets(UU, uU) {
        const FU = this.Co.getAchievementSet(UU);
        return FU ? Object.keys(FU.counters).flatMap((UU => "derived" === (0, aU.F)(FU, UU) ? [] : this.unlockReachedTargets(FU, UU, uU))) : []
      }
      getStoredCounterSet(UU, uU, FU) {
        const tU = this.Co.getAchievementSet(UU);
        return tU && Object.hasOwn(tU.counters, uU) && (0, aU.F)(tU, uU) === FU ? tU : null
      }
      addToSum(UU, uU, FU) {
        var aU;
        const gU = this.getStoredCounterSet(UU, uU, "sum");
        if (!gU || !(Number.isSafeInteger(FU) && FU > 0)) return console.warn(`Ignored achievement increment of ${UU}/${uU} by ${FU}`), null;
        const pU = (0, tU.f)(UU, uU);
        return this.record.counters[pU] = (null !== (aU = this.record.counters[pU]) && void 0 !== aU ? aU : 0) + FU, gU
      }
      unlockReachedTargets(UU, uU, FU) {
        const aU = this.unlockTargetsAt(UU, uU, this.record.counters[(0, tU.f)(UU.scope, uU)], FU);
        return aU.length > 0 ? [...aU, ...this.evaluateDerivedUnlocks(FU)] : []
      }
      unlockTargetsAt(UU, uU, FU, gU) {
        const pU = [];
        if (!this.isScopeUnlockable(UU.scope)) return pU;
        for (const nU of (0, aU.K)(UU, uU)) {
          const uU = (0, tU.f)(UU.scope, nU),
            aU = UU.achievements[nU];
          !aU.retired && !this.isUnlocked(uU) && FU >= aU.progress.target && (this.record.unlocks[uU] = gU, this.record.showcase = (0, AU.b)(this.Co, uU, this.record.showcase), pU.push(uU))
        }
        return pU
      }
    }
    const KU = (0, tU.f)(aU.ab, "modes_played");

    function xU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gU.h;
      const FU = {
          ...(0, pU.g)(),
          unlocks: {
            ...UU.unlocks
          },
          claims: {
            ...UU.claims
          },
          counters: {
            ...UU.counters
          }
        },
        tU = (0, nU.b)(uU, UU.releasedScopes),
        aU = new WU(FU, uU, void 0, tU),
        NU = {
          ...UU.counters
        };
      for (const [gU, pU] of Object.entries(aU.getShownDerivedCounters())) gU !== KU && (NU[gU] = pU);
      const dU = aU.getClaimableKeys();
      return {
        hasRecord: UU.hasRecord,
        releasedScopes: UU.releasedScopes,
        shown: tU.shown,
        scopes: [...UU.scopes],
        rewardScopes: [...UU.rewardScopes],
        unlocks: UU.unlocks,
        claims: UU.claims,
        counters: NU,
        xp: aU.getXp(),
        level: aU.getLevel(),
        unclaimed: dU,
        claimable: dU.filter((FU => uU.isClaimableIn(FU, UU.rewardScopes))),
        showcase: tU.shown.getKnownKeys(UU.showcase),
        creatorGames: UU.creatorGames,
        creatorSet: UU.creatorSet,
        companions: UU.companions,
        ...!0 === UU.hidden && {
          hidden: !0
        }
      }
    }
  },
  44698: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      AchievementClientState: () => bU,
      achievementClientState: () => vU
    });
    var tU = FU(229),
      aU = FU(25),
      gU = FU(39564),
      pU = FU(40134),
      nU = FU(39582),
      NU = FU(39566),
      dU = FU(44725),
      AU = FU(44718),
      oU = FU(44705),
      WU = FU(44710),
      KU = FU(2400),
      xU = FU(1646),
      LU = FU(1656);
    class eU {
      constructor() {
        this.listeners = new Set, this.ld = []
      }
      subscribe(UU) {
        return this.listeners.add(UU), this.ld.length > 0 && queueMicrotask((() => {
          const UU = this.ld;
          this.ld = [];
          for (const uU of UU) this.tell(uU)
        })), () => {
          this.listeners.delete(UU)
        }
      }
      emit(UU) {
        0 === this.listeners.size ? this.ld.push(UU) : this.tell(UU)
      }
      dropHeld() {
        this.ld = []
      }
      tell(UU) {
        for (const uU of this.listeners) uU(UU)
      }
    }
    class bU {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gU.h;
        this.sender = UU, this.Co = uU, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new eU, this.backfills = new eU, this.claimed = new eU, this.announced = new Set, this.snapshot = this.buildSnapshot(qU())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      onUnlock(UU) {
        return this.unlocks.subscribe(UU)
      }
      onBackfill(UU) {
        return this.backfills.subscribe(UU)
      }
      onClaimed(UU) {
        return this.claimed.subscribe(UU)
      }
      setRequestSender(UU) {
        const uU = this.sender;
        return this.sender = UU, uU
      }
      applyServerMessage(UU) {
        const uU = (0, pU.h)(UU);
        uU && this.apply(uU)
      }
      setShowcase(UU) {
        return UU.length <= nU.e && new Set(UU).size === UU.length && UU.every((UU => Object.hasOwn(this.snapshot.unlocks, UU) && null !== this.snapshot.shown.getDefinition(UU))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...UU]
        }, {
          ...this.snapshot,
          showcase: [...UU]
        })
      }
      claim(UU) {
        const uU = [...new Set(UU)].filter((UU => this.snapshot.claimable.includes(UU)));
        let FU = !1;
        for (let tU = 0; tU < uU.length; tU += pU.e) {
          const UU = uU.slice(tU, tU + pU.e);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: UU
            }, this.withClaimed(UU))) break;
          FU = !0
        }
        return FU
      }
      claimAll(UU) {
        const uU = this.snapshot.claimable.filter((uU => {
          var FU;
          return null === UU || (null === (FU = (0, NU.i)(uU)) || void 0 === FU ? void 0 : FU.scope) === UU
        }));
        return uU.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: UU
        }, this.withClaimed(uU))
      }
      sendShown(UU, uU) {
        const FU = this.snapshot;
        return this.snapshot = uU, this.notify(), !!this.sender.send(UU) || (this.snapshot === uU && (this.snapshot = FU, this.notify()), !1)
      }
      apply(UU) {
        switch (UU.achKind) {
          case "snapshot":
            return void this.applySnapshot(UU);
          case "unlock":
            return void this.applyUnlock(UU);
          case "claimed": {
            const uU = (0, oU.d)(UU);
            return this.markClaimed(uU.keys), this.claimed.emit(uU), void aU.h.ao("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...UU.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const uU of UU.achKeys) this.announced.add(uU);
            return void this.backfills.emit({
              scope: UU.achScope,
              keys: UU.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(UU.achShown)
        }
      }
      applyShown(UU) {
        const uU = !UU;
        if (uU !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), uU)
            for (const UU of [this.unlocks, this.backfills, this.claimed]) UU.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...qU(),
            ...uU ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(UU) {
        var uU;
        const FU = UU.achCreatorSet;
        for (const tU of this.announced) Object.hasOwn(UU.achUnlocks, tU) || this.announced.delete(tU);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (uU = UU.achReleasedScopes) && void 0 !== uU ? uU : [],
          scopes: UU.achScopes,
          rewardScopes: UU.achRewardScopes,
          unlocks: CU(UU.achUnlocks),
          claims: CU(UU.achClaims),
          counters: CU(UU.achCounters),
          companions: CU(UU.achCompanions),
          showcase: UU.achShowcase,
          creatorGames: UU.achCreatorGames.map((UU => {
            let {
              achScope: uU,
              achGameName: FU,
              achPlayedAt: tU
            } = UU;
            return {
              scope: uU,
              name: FU,
              playedAt: tU
            }
          })),
          creatorSet: FU && {
            game: {
              scope: FU.achScope,
              name: FU.achGameName
            },
            achievements: FU.achAchievements.map((UU => {
              let {
                achId: uU,
                achTitle: FU,
                achDescription: tU,
                achTarget: aU
              } = UU;
              return {
                id: uU,
                title: FU,
                description: tU,
                ...null === aU ? {} : {
                  target: aU
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(UU) {
        const {
          achKey: uU
        } = UU;
        if (this.announced.has(uU)) return;
        this.announced.add(uU);
        const FU = {
            ...this.snapshot.unlocks,
            [uU]: UU.achUnlockedAt
          },
          tU = (0, dU.b)(this.Co, uU, this.snapshot.showcase),
          aU = this.withCreatorGameFirst(uU, UU.achUnlockedAt),
          gU = UU.achWith,
          pU = null === gU ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [uU]: gU
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: FU,
          showcase: tU,
          creatorGames: aU,
          companions: pU
        }), this.notify(), this.unlocks.emit({
          key: uU,
          unlockedAt: UU.achUnlockedAt,
          companion: gU
        })
      }
      markClaimed(UU) {
        const uU = this.withClaimed(UU);
        uU !== this.snapshot && (this.snapshot = uU, this.notify())
      }
      withClaimed(UU) {
        const uU = UU.filter((UU => !Object.hasOwn(this.snapshot.claims, UU)));
        if (0 === uU.length) return this.snapshot;
        const FU = Math.floor(Date.now() / 1e3),
          tU = CU(this.snapshot.claims);
        for (const aU of uU) tU[aU] = FU;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: tU
        })
      }
      withCreatorGameFirst(UU, uU) {
        var FU;
        const {
          creatorGames: tU,
          creatorSet: aU
        } = this.snapshot, gU = null === (FU = (0, NU.i)(UU)) || void 0 === FU ? void 0 : FU.scope;
        if (!aU || gU !== aU.game.scope) return tU;
        const pU = tU.filter((UU => UU.scope !== gU));
        return [{
          scope: gU,
          name: aU.game.name,
          playedAt: uU
        }, ...pU].slice(0, nU.k)
      }
      buildSnapshot(UU) {
        return (0, WU.d)(UU, this.Co)
      }
      notify() {
        for (const UU of this.listeners) UU()
      }
    }

    function qU() {
      return {
        hasRecord: !1,
        releasedScopes: AU.b.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, tU.f)(),
        claims: (0, tU.f)(),
        counters: (0, tU.f)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, tU.f)()
      }
    }

    function CU(UU) {
      const uU = (0, tU.f)();
      for (const FU in UU) uU[FU] = UU[FU];
      return uU
    }
    const vU = new bU(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, LU.d.subscribe("connectedGameChanged", (() => {
          (0, xU.c)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(UU) {
        if (null === (0, xU.c)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, xU.c)().websocketUrl), this.queued.push(UU);
        try {
          this.flush()
        } catch (uU) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", uU), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const UU = Date.now();
        for (; this.sentAtMs.length > 0 && UU - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const uU = this.queued.shift();
          KU.gameBridge.send("achievementRequest", uU), this.sentAtMs.push(UU)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (UU) {
            this.dropQueued(), console.warn("Dropped achievement requests", UU)
          }
        }), this.sentAtMs[0] + 1e4 - UU))
      }
    })
  },
  44718: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => AU,
      f: () => NU,
      j: () => dU
    });
    var tU = FU(39557),
      aU = FU(4036),
      gU = FU(39566),
      pU = FU(39540);

    function nU(UU) {
      return (0, aU.e)() || tU.e.includes(UU)
    }

    function NU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, aU.e)() || (0, tU.c)(UU, uU, FU)
    }

    function dU(UU, uU) {
      return uU === pU.ab || (0, gU.h)(uU) || ("all" === UU || UU.includes(uU)) && nU(uU)
    }
    const AU = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, aU.e)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(AU)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  44714: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => xU
    });
    var tU = FU(229),
      aU = FU(44718),
      gU = FU(39566),
      pU = FU(39564),
      nU = FU(39540);

    function NU(UU) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, nU.Y)(UU)).reduce(((uU, FU) => uU + (0, nU.U)(UU.achievements[FU])), 0)
    }

    function dU(UU, uU, FU) {
      return (0, nU.Y)(UU).filter((tU => {
        const aU = UU.achievements[tU].progress;
        return (null === aU || void 0 === aU ? void 0 : aU.counter) === uU && aU.target > FU
      }))
    }

    function AU(UU) {
      const uU = uU => (0, aU.f)(UU.scope, uU),
        FU = uU => (0, aU.f)(UU.scope, uU, "counter");
      return Object.keys(UU.achievements).every(uU) && Object.keys(UU.counters).every(FU) ? UU : {
        ...UU,
        achievements: (0, tU.j)(UU.achievements, uU),
        counters: (0, tU.j)(UU.counters, FU)
      }
    }
    class oU {
      constructor(UU, uU) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = UU => (0, gU.h)(UU) || null !== this.shown.getAchievementSet(UU), this.isKeyShown = UU => {
          var uU;
          const FU = null === (uU = (0, gU.i)(UU)) || void 0 === uU ? void 0 : uU.scope;
          return void 0 !== FU && ((0, gU.h)(FU) || null !== this.shown.getDefinition(UU))
        }, this.isCounterShown = UU => {
          const uU = (0, gU.i)(UU);
          if (!uU) return !1;
          if ((0, gU.h)(uU.scope)) return !0;
          const FU = this.shown.getAchievementSet(uU.scope);
          return null !== FU && Object.hasOwn(FU.counters, uU.name)
        };
        const FU = UU.sets.filter((FU => FU !== UU.globalSet && (0, aU.j)(uU, FU.scope))).map(AU),
          tU = function(UU, uU) {
            const FU = uU.reduce(((UU, uU) => UU + (0, nU.Y)(uU).length), 0),
              tU = [...dU(UU, "achievements_unlocked", FU), ...dU(UU, "games_mastered", uU.length)],
              aU = (0, nU.Y)(UU).flatMap((uU => {
                const FU = UU.achievements[uU].progress;
                return "achievement_xp" === (null === FU || void 0 === FU ? void 0 : FU.counter) ? [{
                  id: uU,
                  target: FU.target
                }] : []
              })).sort(((UU, uU) => UU.target - uU.target)),
              gU = (0, nU.Y)(UU).filter((UU => !tU.includes(UU) && !aU.some((uU => uU.id === UU))));
            let pU = NU(UU, gU) + uU.reduce(((UU, uU) => UU + NU(uU)), 0),
              AU = 0;
            for (; AU < aU.length && aU[AU].target <= pU;) pU += (0, nU.U)(UU.achievements[aU[AU].id]), AU++;
            if (tU.push(...aU.slice(AU).map((UU => UU.id))), 0 === tU.length) return UU;
            const oU = {
              ...UU.achievements
            };
            for (const nU of tU) delete oU[nU];
            return {
              ...UU,
              achievements: oU
            }
          }(AU(UU.globalSet), FU),
          oU = [tU, ...FU],
          WU = oU.length === UU.sets.length && oU.every((uU => UU.sets.includes(uU)));
        this.shown = WU ? UU : new pU.e(oU), this.scopes = oU.map((UU => {
          let {
            scope: uU
          } = UU;
          return uU
        }))
      }
    }
    const WU = new WeakMap,
      KU = 16;

    function xU(UU, uU) {
      const FU = "all" === uU ? "*" : [...uU].sort().join(",");
      let tU = WU.get(UU);
      tU || (tU = new Map, WU.set(UU, tU));
      let aU = tU.get(FU);
      return aU || (tU.size >= KU && tU.clear(), aU = new oU(UU, uU), tU.set(FU, aU)), aU
    }
  },
  44725: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => nU
    });
    var tU = FU(39566),
      aU = FU(39540);

    function gU(UU, uU) {
      var FU, gU;
      const pU = (0, tU.i)(uU),
        nU = pU && UU.getAchievementSet(pU.scope),
        NU = null === (FU = UU.getDefinition(uU)) || void 0 === FU || null === (gU = FU.progress) || void 0 === gU ? void 0 : gU.counter;
      return nU && void 0 !== NU ? (0, aU.P)(nU, NU).map((UU => (0, tU.f)(nU.scope, UU))) : []
    }

    function pU(UU, uU, FU) {
      const tU = UU.indexOf(uU);
      return tU >= 0 && tU < UU.indexOf(FU) ? FU : uU
    }

    function nU(UU, uU, FU) {
      const tU = gU(UU, uU),
        aU = FU.map((UU => pU(tU, UU, uU)));
      return [...new Set(aU)]
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);