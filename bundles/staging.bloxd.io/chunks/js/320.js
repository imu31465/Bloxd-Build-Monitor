export const id = 320;
export const ids = [320];
export const modules = {
  44578: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => KU
    });
    var nU = eU(38905),
      FU = eU(2711),
      OU = eU(5249);
    const pU = 1e3;

    function KU(UU) {
      let jU;
      const eU = () => {
          clearTimeout(jU);
          const UU = (0, OU.A)(),
            eU = (0, nU.j)(UU);
          null !== eU && (jU = setTimeout(KU, Math.min(eU - UU + pU, FU.e)))
        },
        KU = () => {
          UU(), eU()
        },
        TU = (0, OU.r)(KU);
      return eU(), () => {
        clearTimeout(jU), TU()
      }
    }
  },
  44569: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      f: () => pU,
      h: () => FU
    });
    var nU = eU(41697);

    function FU(UU) {
      const jU = new Map;
      for (const nU of UU) {
        var eU;
        if (nU) jU.set(nU.currency, (null !== (eU = jU.get(nU.currency)) && void 0 !== eU ? eU : 0) + nU.amount)
      }
      return [...jU].map((UU => {
        let [jU, eU] = UU;
        return {
          currency: jU,
          amount: eU
        }
      }))
    }

    function OU(UU) {
      let jU = 0;
      for (const eU of UU.achClaims) jU += eU.achXp;
      return {
        keys: UU.achClaims.map((UU => {
          let {
            achKey: jU
          } = UU;
          return jU
        })),
        xp: jU,
        rewards: FU(UU.achClaims.map((UU => {
          let {
            achReward: jU
          } = UU;
          return jU && {
            currency: jU.achCurrency,
            amount: jU.achAmount
          }
        }))),
        newLevel: nU.c ? UU.achNewLevel : null
      }
    }

    function pU(UU, jU) {
      const eU = [UU.newLevel, jU.newLevel].filter((UU => null !== UU));
      return {
        keys: [...UU.keys, ...jU.keys],
        xp: UU.xp + jU.xp,
        rewards: FU([...UU.rewards, ...jU.rewards]),
        newLevel: 0 === eU.length ? null : Math.max(...eU)
      }
    }
  },
  44533: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => aU
    });
    var nU = eU(4534),
      FU = eU(4538),
      OU = eU(38894),
      pU = eU(42054),
      KU = eU(44538),
      TU = eU(39538),
      wU = eU(38905),
      qU = eU(41697),
      uU = eU(44550),
      AU = eU(4526);
    class lU {
      constructor(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KU.c)(jU, "all");
        this.record = UU, this.Ru = jU, this.isScopeUnlockable = eU, this.releaseNow = nU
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
      isUnclaimed(UU) {
        return this.isUnlocked(UU) && !this.isClaimed(UU) && null !== this.Ru.getDefinition(UU) && this.release.isKeyShown(UU)
      }
      isClaimable(UU, jU) {
        return this.isUnclaimed(UU) && this.Ru.givesClaimAt(UU, jU)
      }
      getUnclaimedKeys() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((jU => {
          var eU;
          return this.isUnclaimed(jU) && (null === UU || (null === (eU = (0, nU.h)(jU)) || void 0 === eU ? void 0 : eU.scope) === UU)
        })).sort(((UU, jU) => this.record.unlocks[UU] - this.record.unlocks[jU]))
      }
      getClaimableKeys(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.getUnclaimedKeys(jU).filter((jU => this.Ru.givesClaimAt(jU, UU)))
      }
      getCounter(UU, jU) {
        var eU;
        return UU === FU.nb && FU.E.includes(jU) ? this.getDerivedCounters()[jU] : null !== (eU = this.record.counters[(0, nU.f)(UU, jU)]) && void 0 !== eU ? eU : 0
      }
      getDerivedCounters() {
        const {
          shown: UU
        } = this.release;
        let jU = 0;
        for (const nU in this.record.unlocks) !nU.startsWith(`${FU.nb}/`) && UU.getDefinition(nU) && jU++;
        const eU = UU.sets.filter((jU => jU !== UU.globalSet && this.isSetMastered(jU))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: jU,
          achievement_xp: this.getAchievementXp(),
          games_mastered: eU
        }
      }
      getShownDerivedCounters() {
        const UU = this.getDerivedCounters(),
          jU = {};
        for (const eU of FU.E) {
          const OU = (0, nU.f)(FU.nb, eU);
          this.release.isCounterShown(OU) && (jU[OU] = UU[eU])
        }
        return jU
      }
      getAchievementXp() {
        let UU = 0;
        for (const jU in this.record.claims) {
          const eU = this.Ru.getDefinition(jU);
          eU && this.isUnlocked(jU) && (UU += (0, FU.gb)(eU))
        }
        return UU
      }
      getPlayXp() {
        var UU;
        return Math.floor(null !== (UU = this.record.counters[nU.d]) && void 0 !== UU ? UU : 0) * TU.d
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, qU.j)(this.getXp())
      }
      isSetMastered(UU) {
        const jU = (0, FU.jb)(UU);
        return (0, FU.jb)(UU, Number.POSITIVE_INFINITY).length > 0 && jU.length > 0 && jU.every((jU => this.isUnlocked((0, nU.f)(UU.scope, jU))))
      }
      applyIncrement(UU, jU, eU, nU) {
        const FU = this.addToSum(UU, jU, eU);
        return FU ? this.unlockReachedTargets(FU, jU, nU) : []
      }
      unlockCounterTargets(UU, jU, eU) {
        const nU = this.getStoredCounterSet(UU, jU, "sum");
        return nU ? this.unlockReachedTargets(nU, jU, eU) : []
      }
      applyMax(UU, jU, eU, nU) {
        return this.raiseCounter(this.getStoredCounterSet(UU, jU, "max"), UU, jU, eU, nU)
      }
      seedCounter(UU, jU, eU, nU) {
        var FU;
        return this.raiseCounter(null !== (FU = this.getStoredCounterSet(UU, jU, "sum")) && void 0 !== FU ? FU : this.getStoredCounterSet(UU, jU, "max"), UU, jU, eU, nU)
      }
      raiseCounter(UU, jU, eU, FU, OU) {
        var pU;
        if (!UU || !(Number.isSafeInteger(FU) && FU >= 0)) return console.warn(`Ignored achievement counter ${jU}/${eU} raised to ${FU}`), [];
        const KU = (0, nU.f)(jU, eU);
        return FU <= (null !== (pU = this.record.counters[KU]) && void 0 !== pU ? pU : 0) ? [] : (this.record.counters[KU] = FU, this.unlockReachedTargets(UU, eU, OU))
      }
      unlock(UU, jU, eU) {
        return this.unlockWithoutMeta(UU, jU, eU) ? [(0, nU.f)(UU, jU), ...this.evaluateDerivedUnlocks(eU)] : []
      }
      unlockWithoutMeta(UU, jU, eU) {
        const OU = (0, nU.f)(UU, jU),
          pU = this.Ru.getDefinition(OU);
        return !pU || pU.progress || (0, FU.rb)(pU, 1e3 * eU) ? (console.warn(`Ignored direct unlock of achievement ${OU}`), !1) : !(this.isUnlocked(OU) || !this.isScopeUnlockable(UU)) && (this.record.unlocks[OU] = eU, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: UU
        } = this.record, jU = AU.g.filter((jU => this.isUnlocked(jU) && !UU.includes(jU)));
        return this.record.announcedOutOfGame = (0, pU.n)([...UU, ...jU]), jU
      }
      markModePlayed(UU, jU) {
        const eU = this.Ru.getModeKey(UU);
        return !this.record.modesPlayed.includes(eU) && this.record.modesPlayed.length < pU.c && this.record.modesPlayed.push(eU), this.evaluateDerivedUnlocks(jU)
      }
      evaluateDerivedUnlocks(UU) {
        const jU = this.release.shown.globalSet,
          eU = [];
        let nU;
        do {
          nU = eU.length;
          const OU = this.getDerivedCounters();
          for (const nU of FU.E) Object.hasOwn(jU.counters, nU) && eU.push(...this.unlockTargetsAt(jU, nU, OU[nU], UU))
        } while (eU.length > nU);
        return eU
      }
      getUnlockSteps(UU) {
        return UU.map((UU => {
          const jU = this.Ru.getDefinition(UU);
          return {
            key: UU,
            unlockedAt: this.record.unlocks[UU],
            xp: jU ? (0, FU.gb)(jU) : 0
          }
        }))
      }
      claimWithoutMeta(UU, jU) {
        const eU = (0, nU.h)(UU);
        return !!(eU && this.isClaimable(UU, 1e3 * jU) && this.isScopeUnlockable(eU.scope)) && (this.record.claims[UU] = jU, !0)
      }
      getClaimSteps(UU) {
        const jU = UU.map((UU => this.Ru.getDefinition(UU))),
          eU = jU.map((UU => UU ? (0, FU.gb)(UU) : 0));
        let nU = this.getXp();
        for (const FU of eU) nU -= FU;
        let OU = (0, qU.j)(nU).level;
        return UU.map(((UU, FU) => {
          var pU;
          nU += eU[FU];
          const KU = (0, qU.j)(nU).level,
            TU = jU[FU],
            uU = {
              key: UU,
              xp: TU ? (0, wU.f)(TU, 1e3 * (null !== (pU = this.record.claims[UU]) && void 0 !== pU ? pU : 0)) : 0,
              newLevel: KU > OU ? KU : null
            };
          return OU = KU, uU
        }))
      }
      setShowcase(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const eU = UU.length <= pU.f && new Set(UU).size === UU.length && UU.every((UU => this.isUnlocked(UU) && null !== this.Ru.getDefinition(UU) && this.release.isKeyShown(UU)));
        return eU && (this.record.showcase = [...UU], this.record.showcaseChosenAt = Math.max(jU, this.record.showcaseChosenAt + 1)), eU
      }
      unlockStoredTargets(UU, jU) {
        const eU = this.Ru.getAchievementSet(UU);
        return eU ? Object.keys(eU.counters).flatMap((UU => "derived" === (0, FU.L)(eU, UU) ? [] : this.unlockReachedTargets(eU, UU, jU))) : []
      }
      getStoredCounterSet(UU, jU, eU) {
        const nU = this.Ru.getAchievementSet(UU);
        return nU && Object.hasOwn(nU.counters, jU) && (0, FU.L)(nU, jU) === eU ? nU : null
      }
      addToSum(UU, jU, eU) {
        var FU;
        const OU = this.getStoredCounterSet(UU, jU, "sum");
        if (!OU || !(Number.isSafeInteger(eU) && eU > 0)) return console.warn(`Ignored achievement increment of ${UU}/${jU} by ${eU}`), null;
        const pU = (0, nU.f)(UU, jU);
        return this.record.counters[pU] = (null !== (FU = this.record.counters[pU]) && void 0 !== FU ? FU : 0) + eU, OU
      }
      unlockReachedTargets(UU, jU, eU) {
        const FU = this.unlockTargetsAt(UU, jU, this.record.counters[(0, nU.f)(UU.scope, jU)], eU);
        return FU.length > 0 ? [...FU, ...this.evaluateDerivedUnlocks(eU)] : []
      }
      unlockTargetsAt(UU, jU, eU, OU) {
        const pU = [];
        if (!this.isScopeUnlockable(UU.scope)) return pU;
        for (const KU of (0, FU.T)(UU, jU)) {
          const jU = (0, nU.f)(UU.scope, KU),
            TU = UU.achievements[KU];
          !(0, FU.rb)(TU, 1e3 * OU) && !this.isUnlocked(jU) && eU >= TU.progress.target && (this.record.unlocks[jU] = OU, this.record.showcase = (0, uU.e)(this.Ru, jU, this.record.showcase), pU.push(jU))
        }
        return pU
      }
    }
    var JU = eU(5249);
    const WU = (0, nU.f)(FU.nb, "modes_played");

    function aU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OU.h,
        eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, JU.A)();
      const nU = {
          ...(0, pU.j)(),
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
        FU = (0, KU.c)(jU, UU.releasedScopes),
        TU = new lU(nU, jU, void 0, FU),
        wU = {
          ...UU.counters
        };
      for (const [OU, pU] of Object.entries(TU.getShownDerivedCounters())) OU !== WU && (wU[OU] = pU);
      const qU = TU.getClaimableKeys(eU);
      return {
        hasRecord: UU.hasRecord,
        releasedScopes: UU.releasedScopes,
        shown: FU.shown,
        scopes: [...UU.scopes],
        rewardScopes: [...UU.rewardScopes],
        unlocks: UU.unlocks,
        claims: UU.claims,
        counters: wU,
        xp: TU.getXp(),
        level: TU.getLevel(),
        unclaimed: qU,
        claimable: qU.filter((eU => jU.isClaimableIn(eU, UU.rewardScopes))),
        showcase: FU.shown.getKnownKeys(UU.showcase),
        creatorGames: UU.creatorGames,
        creatorSet: UU.creatorSet,
        companions: UU.companions,
        ...!0 === UU.hidden && {
          hidden: !0
        }
      }
    }
  },
  44560: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      AchievementClientState: () => fU,
      achievementClientState: () => DU
    });
    var nU = eU(144),
      FU = eU(22),
      OU = eU(38894),
      pU = eU(42592),
      KU = eU(42054),
      TU = eU(4534),
      wU = eU(44550),
      qU = eU(44545),
      uU = eU(44569),
      AU = eU(44578),
      lU = eU(44533),
      JU = eU(2690),
      WU = eU(1827),
      aU = eU(1841);
    class zU {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(UU) {
        return this.listeners.add(UU), this.held.length > 0 && queueMicrotask((() => {
          const UU = this.held;
          this.held = [];
          for (const jU of UU) this.tell(jU)
        })), () => {
          this.listeners.delete(UU)
        }
      }
      emit(UU) {
        0 === this.listeners.size ? this.held.push(UU) : this.tell(UU)
      }
      dropHeld() {
        this.held = []
      }
      tell(UU) {
        for (const jU of this.listeners) jU(UU)
      }
    }
    class fU {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OU.h;
        this.sender = UU, this.Ru = jU, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new zU, this.backfills = new zU, this.claimed = new zU, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(tU())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(UU) {
        return this.listeners.add(UU), this.stopWatchingClaimXp ??= (0, AU.d)((() => {
          this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
        })), () => {
          var jU;
          (this.listeners.delete(UU), 0 === this.listeners.size) && (null === (jU = this.stopWatchingClaimXp) || void 0 === jU || jU.call(this), this.stopWatchingClaimXp = null)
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
        const jU = this.sender;
        return this.sender = UU, jU
      }
      applyServerMessage(UU) {
        const jU = (0, pU.h)(UU);
        jU && this.apply(jU)
      }
      setShowcase(UU) {
        return UU.length <= KU.f && new Set(UU).size === UU.length && UU.every((UU => Object.hasOwn(this.snapshot.unlocks, UU) && null !== this.snapshot.shown.getDefinition(UU))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...UU]
        }, {
          ...this.snapshot,
          showcase: [...UU]
        })
      }
      claim(UU) {
        const jU = [...new Set(UU)].filter((UU => this.snapshot.claimable.includes(UU)));
        let eU = !1;
        for (let nU = 0; nU < jU.length; nU += pU.b) {
          const UU = jU.slice(nU, nU + pU.b);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: UU
            }, this.withClaimed(UU))) break;
          eU = !0
        }
        return eU
      }
      claimAll(UU) {
        const jU = this.snapshot.claimable.filter((jU => {
          var eU;
          return null === UU || (null === (eU = (0, TU.h)(jU)) || void 0 === eU ? void 0 : eU.scope) === UU
        }));
        return jU.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: UU
        }, this.withClaimed(jU))
      }
      sendShown(UU, jU) {
        const eU = this.snapshot;
        return this.snapshot = jU, this.notify(), !!this.sender.send(UU) || (this.snapshot === jU && (this.snapshot = eU, this.notify()), !1)
      }
      apply(UU) {
        switch (UU.achKind) {
          case "snapshot":
            return void this.applySnapshot(UU);
          case "unlock":
            return void this.applyUnlock(UU);
          case "claimed": {
            const jU = (0, uU.b)(UU);
            return this.markClaimed(jU.keys), this.claimed.emit(jU), void FU.m.Au("achievementsClaimed")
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
            for (const jU of UU.achKeys) this.announced.add(jU);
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
        const jU = !UU;
        if (jU !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), jU)
            for (const UU of [this.unlocks, this.backfills, this.claimed]) UU.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...tU(),
            ...jU ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(UU) {
        var jU;
        const eU = UU.achCreatorSet;
        for (const nU of this.announced) Object.hasOwn(UU.achUnlocks, nU) || this.announced.delete(nU);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (jU = UU.achReleasedScopes) && void 0 !== jU ? jU : [],
          scopes: UU.achScopes,
          rewardScopes: UU.achRewardScopes,
          unlocks: HU(UU.achUnlocks),
          claims: HU(UU.achClaims),
          counters: HU(UU.achCounters),
          companions: HU(UU.achCompanions),
          showcase: UU.achShowcase,
          creatorGames: UU.achCreatorGames.map((UU => {
            let {
              achScope: jU,
              achGameName: eU,
              achPlayedAt: nU
            } = UU;
            return {
              scope: jU,
              name: eU,
              playedAt: nU
            }
          })),
          creatorSet: eU && {
            game: {
              scope: eU.achScope,
              name: eU.achGameName
            },
            achievements: eU.achAchievements.map((UU => {
              let {
                achId: jU,
                achTitle: eU,
                achDescription: nU,
                achTarget: FU
              } = UU;
              return {
                id: jU,
                title: eU,
                description: nU,
                ...null === FU ? {} : {
                  target: FU
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(UU) {
        const {
          achKey: jU
        } = UU;
        if (this.announced.has(jU)) return;
        this.announced.add(jU);
        const eU = {
            ...this.snapshot.unlocks,
            [jU]: UU.achUnlockedAt
          },
          nU = (0, wU.e)(this.Ru, jU, this.snapshot.showcase),
          FU = this.withCreatorGameFirst(jU, UU.achUnlockedAt),
          OU = UU.achWith,
          pU = null === OU ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [jU]: OU
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: eU,
          showcase: nU,
          creatorGames: FU,
          companions: pU
        }), this.notify(), this.unlocks.emit({
          key: jU,
          unlockedAt: UU.achUnlockedAt,
          companion: OU
        })
      }
      markClaimed(UU) {
        const jU = this.withClaimed(UU);
        jU !== this.snapshot && (this.snapshot = jU, this.notify())
      }
      withClaimed(UU) {
        const jU = UU.filter((UU => !Object.hasOwn(this.snapshot.claims, UU)));
        if (0 === jU.length) return this.snapshot;
        const eU = Math.floor(Date.now() / 1e3),
          nU = HU(this.snapshot.claims);
        for (const FU of jU) nU[FU] = eU;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: nU
        })
      }
      withCreatorGameFirst(UU, jU) {
        var eU;
        const {
          creatorGames: nU,
          creatorSet: FU
        } = this.snapshot, OU = null === (eU = (0, TU.h)(UU)) || void 0 === eU ? void 0 : eU.scope;
        if (!FU || OU !== FU.game.scope) return nU;
        const pU = nU.filter((UU => UU.scope !== OU));
        return [{
          scope: OU,
          name: FU.game.name,
          playedAt: jU
        }, ...pU].slice(0, KU.l)
      }
      buildSnapshot(UU) {
        return (0, lU.e)(UU, this.Ru)
      }
      notify() {
        for (const UU of this.listeners) UU()
      }
    }

    function tU() {
      return {
        hasRecord: !1,
        releasedScopes: qU.c.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, nU.h)(),
        claims: (0, nU.h)(),
        counters: (0, nU.h)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, nU.h)()
      }
    }

    function HU(UU) {
      const jU = (0, nU.h)();
      for (const eU in UU) jU[eU] = UU[eU];
      return jU
    }
    const DU = new fU(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, aU.c.subscribe("connectedGameChanged", (() => {
          (0, WU.d)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(UU) {
        if (null === (0, WU.d)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, WU.d)().websocketUrl), this.queued.push(UU);
        try {
          this.flush()
        } catch (jU) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", jU), !1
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
          const jU = this.queued.shift();
          JU.gameBridge.send("achievementRequest", jU), this.sentAtMs.push(UU)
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
  44545: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => qU,
      g: () => TU,
      k: () => wU
    });
    var nU = eU(38899),
      FU = eU(4542),
      OU = eU(4534),
      pU = eU(4538);

    function KU(UU) {
      return (0, FU.e)() || nU.h.includes(UU)
    }

    function TU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, FU.e)() || (0, nU.e)(UU, jU, eU)
    }

    function wU(UU, jU) {
      return jU === pU.nb || (0, OU.g)(jU) || ("all" === UU || UU.includes(jU)) && KU(jU)
    }
    const qU = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, FU.e)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(qU)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  41697: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => FU,
      e: () => WU,
      i: () => JU,
      j: () => uU
    });
    var nU = eU(39538);
    const FU = !1,
      OU = 12e3,
      pU = 101,
      KU = nU.d,
      TU = (() => {
        const UU = (OU / 1e3) ** (1 / (pU - 2)),
          jU = 1e3 / KU,
          eU = [0, 0];
        for (let nU = 2; nU <= pU; nU++) eU.push(eU[nU - 1] + Math.round(jU * UU ** (nU - 2)) * KU);
        return eU
      })();

    function wU(UU) {
      return UU < pU ? TU[UU + 1] - TU[UU] : OU
    }

    function qU(UU) {
      return UU <= pU ? TU[Math.max(UU, 1)] : TU[pU] + (UU - pU) * OU
    }

    function uU(UU) {
      let jU;
      if (UU >= TU[pU]) jU = pU + Math.floor((UU - TU[pU]) / OU);
      else
        for (jU = 1; TU[jU + 1] <= UU;) jU++;
      return {
        level: jU,
        xpIntoLevel: UU - qU(jU),
        xpForNextLevel: wU(jU)
      }
    }
    const AU = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      lU = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function JU(UU) {
      return lU[function(UU) {
        var jU;
        return (null !== (jU = AU.findLast((jU => {
          let [, eU] = jU;
          return UU >= eU
        }))) && void 0 !== jU ? jU : AU[0])[0]
      }(UU)]
    }
    const WU = "trophy"
  },
  42054: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => TU,
      f: () => KU,
      j: () => AU,
      l: () => wU,
      n: () => lU
    });
    var nU = eU(144),
      FU = eU(4534),
      OU = eU(4538),
      pU = eU(4526);
    const KU = 3,
      TU = 64,
      wU = 20,
      qU = 64,
      uU = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function AU() {
      return {
        unlocks: (0, nU.h)(),
        claims: (0, nU.h)(),
        counters: (0, nU.h)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, nU.h)(),
        companions: (0, nU.h)(),
        announcedOutOfGame: [],
        schema: uU,
        unknownFields: (0, nU.h)()
      }
    }

    function lU(UU) {
      const jU = new Set(UU.filter((UU => {
          var jU;
          return "string" === typeof UU && (null === (jU = (0, FU.h)(UU)) || void 0 === jU ? void 0 : jU.scope) === OU.nb
        }))),
        eU = pU.g.filter((UU => jU.has(UU)));
      return [...new Set([...eU, ...jU])].slice(0, qU)
    }
  },
  44538: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => WU
    });
    var nU = eU(144),
      FU = eU(44545),
      OU = eU(4534),
      pU = eU(38894),
      KU = eU(4538);

    function TU(UU) {
      return (0, KU.jb)(UU, Number.POSITIVE_INFINITY)
    }

    function wU(UU) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TU(UU)).reduce(((jU, eU) => jU + (0, KU.gb)(UU.achievements[eU])), 0)
    }

    function qU(UU, jU, eU) {
      return TU(UU).filter((nU => {
        const FU = UU.achievements[nU].progress;
        return (null === FU || void 0 === FU ? void 0 : FU.counter) === jU && FU.target > eU
      }))
    }

    function uU(UU) {
      const jU = jU => (0, FU.g)(UU.scope, jU),
        eU = jU => (0, FU.g)(UU.scope, jU, "counter");
      return Object.keys(UU.achievements).every(jU) && Object.keys(UU.counters).every(eU) ? UU : {
        ...UU,
        achievements: (0, nU.k)(UU.achievements, jU),
        counters: (0, nU.k)(UU.counters, eU)
      }
    }
    class AU {
      constructor(UU, jU) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = UU => (0, OU.g)(UU) || null !== this.shown.getAchievementSet(UU), this.isKeyShown = UU => {
          var jU;
          const eU = null === (jU = (0, OU.h)(UU)) || void 0 === jU ? void 0 : jU.scope;
          return void 0 !== eU && ((0, OU.g)(eU) || null !== this.shown.getDefinition(UU))
        }, this.isCounterShown = UU => {
          const jU = (0, OU.h)(UU);
          if (!jU) return !1;
          if ((0, OU.g)(jU.scope)) return !0;
          const eU = this.shown.getAchievementSet(jU.scope);
          return null !== eU && Object.hasOwn(eU.counters, jU.name)
        };
        const eU = UU.sets.filter((eU => eU !== UU.globalSet && (0, FU.k)(jU, eU.scope))).map(uU),
          nU = function(UU, jU) {
            const eU = jU.reduce(((UU, jU) => UU + TU(jU).length), 0),
              nU = jU.filter((UU => TU(UU).length > 0)).length,
              FU = [...qU(UU, "achievements_unlocked", eU), ...qU(UU, "games_mastered", nU)],
              OU = TU(UU).flatMap((jU => {
                const eU = UU.achievements[jU].progress;
                return "achievement_xp" === (null === eU || void 0 === eU ? void 0 : eU.counter) ? [{
                  id: jU,
                  target: eU.target
                }] : []
              })).sort(((UU, jU) => UU.target - jU.target)),
              pU = TU(UU).filter((UU => !FU.includes(UU) && !OU.some((jU => jU.id === UU))));
            let uU = wU(UU, pU) + jU.reduce(((UU, jU) => UU + wU(jU)), 0),
              AU = 0;
            for (; AU < OU.length && OU[AU].target <= uU;) uU += (0, KU.gb)(UU.achievements[OU[AU].id]), AU++;
            if (FU.push(...OU.slice(AU).map((UU => UU.id))), 0 === FU.length) return UU;
            const lU = {
              ...UU.achievements
            };
            for (const KU of FU) delete lU[KU];
            return {
              ...UU,
              achievements: lU
            }
          }(uU(UU.globalSet), eU),
          AU = [nU, ...eU],
          lU = AU.length === UU.sets.length && AU.every((jU => UU.sets.includes(jU)));
        this.shown = lU ? UU : new pU.e(AU), this.scopes = AU.map((UU => {
          let {
            scope: jU
          } = UU;
          return jU
        }))
      }
    }
    const lU = new WeakMap,
      JU = 16;

    function WU(UU, jU) {
      const eU = "all" === jU ? "*" : [...jU].sort().join(",");
      let nU = lU.get(UU);
      nU || (nU = new Map, lU.set(UU, nU));
      let FU = nU.get(eU);
      return FU || (nU.size >= JU && nU.clear(), FU = new AU(UU, jU), nU.set(eU, FU)), FU
    }
  },
  44550: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU
    });
    var nU = eU(4534),
      FU = eU(4538);

    function OU(UU, jU) {
      var eU, OU;
      const pU = (0, nU.h)(jU),
        KU = pU && UU.getAchievementSet(pU.scope),
        TU = null === (eU = UU.getDefinition(jU)) || void 0 === eU || null === (OU = eU.progress) || void 0 === OU ? void 0 : OU.counter;
      return KU && void 0 !== TU ? (0, FU.cb)(KU, TU).map((UU => (0, nU.f)(KU.scope, UU))) : []
    }

    function pU(UU, jU, eU) {
      const nU = UU.indexOf(jU);
      return nU >= 0 && nU < UU.indexOf(eU) ? eU : jU
    }

    function KU(UU, jU, eU) {
      const nU = OU(UU, jU),
        FU = eU.map((UU => pU(nU, UU, jU)));
      return [...new Set(FU)]
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);