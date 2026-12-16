export const id = 315;
export const ids = [315];
export const modules = {
  44976: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI
    });
    var pI = iI(38372),
      rI = iI(2704),
      mI = iI(5231);
    const EI = 1e3;

    function gI(II) {
      let JI;
      const iI = () => {
          clearTimeout(JI);
          const II = (0, mI.r)(),
            iI = (0, pI.g)(II);
          null !== iI && (JI = setTimeout(gI, Math.min(iI - II + EI, rI.c)))
        },
        gI = () => {
          II(), iI()
        },
        wI = (0, mI.i)(gI);
      return iI(), () => {
        clearTimeout(JI), wI()
      }
    }
  },
  44968: (II, JI, iI) => {
    iI.d(JI, {
      c: () => mI,
      f: () => EI,
      i: () => rI
    });
    var pI = iI(41661);

    function rI(II) {
      const JI = new Map;
      for (const pI of II) {
        var iI;
        if (pI) JI.set(pI.currency, (null !== (iI = JI.get(pI.currency)) && void 0 !== iI ? iI : 0) + pI.amount)
      }
      return [...JI].map((II => {
        let [JI, iI] = II;
        return {
          currency: JI,
          amount: iI
        }
      }))
    }

    function mI(II) {
      let JI = 0;
      for (const iI of II.achClaims) JI += iI.achXp;
      return {
        keys: II.achClaims.map((II => {
          let {
            achKey: JI
          } = II;
          return JI
        })),
        xp: JI,
        rewards: rI(II.achClaims.map((II => {
          let {
            achReward: JI
          } = II;
          return JI && {
            currency: JI.achCurrency,
            amount: JI.achAmount
          }
        }))),
        newLevel: pI.b ? II.achNewLevel : null
      }
    }

    function EI(II, JI) {
      const iI = [II.newLevel, JI.newLevel].filter((II => null !== II));
      return {
        keys: [...II.keys, ...JI.keys],
        xp: II.xp + JI.xp,
        rewards: rI([...II.rewards, ...JI.rewards]),
        newLevel: 0 === iI.length ? null : Math.max(...iI)
      }
    }
  },
  44983: (II, JI, iI) => {
    iI.d(JI, {
      b: () => LI
    });
    var pI = iI(4566),
      rI = iI(4572),
      mI = iI(38357),
      EI = iI(42073),
      gI = iI(44991),
      wI = iI(39331),
      MI = iI(38372),
      uI = iI(41661),
      xI = iI(45003),
      kI = iI(4557);
    class eI {
      constructor(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gI.e)(JI, "all");
        this.record = II, this.Zx = JI, this.isScopeUnlockable = iI, this.releaseNow = pI
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(II) {
        return Object.hasOwn(this.record.unlocks, II)
      }
      isClaimed(II) {
        return Object.hasOwn(this.record.claims, II)
      }
      isUnclaimed(II) {
        return this.isUnlocked(II) && !this.isClaimed(II) && null !== this.Zx.getDefinition(II) && this.release.isKeyShown(II)
      }
      isClaimable(II, JI) {
        return this.isUnclaimed(II) && this.Zx.givesClaimAt(II, JI)
      }
      getUnclaimedKeys() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((JI => {
          var iI;
          return this.isUnclaimed(JI) && (null === II || (null === (iI = (0, pI.j)(JI)) || void 0 === iI ? void 0 : iI.scope) === II)
        })).sort(((II, JI) => this.record.unlocks[II] - this.record.unlocks[JI]))
      }
      getClaimableKeys(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.getUnclaimedKeys(JI).filter((JI => this.Zx.givesClaimAt(JI, II)))
      }
      getCounter(II, JI) {
        var iI;
        return II === rI.mb && rI.C.includes(JI) ? this.getDerivedCounters()[JI] : null !== (iI = this.record.counters[(0, pI.e)(II, JI)]) && void 0 !== iI ? iI : 0
      }
      getDerivedCounters() {
        const {
          shown: II
        } = this.release;
        let JI = 0;
        for (const pI in this.record.unlocks) !pI.startsWith(`${rI.mb}/`) && II.getDefinition(pI) && JI++;
        const iI = II.sets.filter((JI => JI !== II.globalSet && this.isSetMastered(JI))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: JI,
          achievement_xp: this.getAchievementXp(),
          games_mastered: iI
        }
      }
      getShownDerivedCounters() {
        const II = this.getDerivedCounters(),
          JI = {};
        for (const iI of rI.C) {
          const mI = (0, pI.e)(rI.mb, iI);
          this.release.isCounterShown(mI) && (JI[mI] = II[iI])
        }
        return JI
      }
      getAchievementXp() {
        let II = 0;
        for (const JI in this.record.claims) {
          const iI = this.Zx.getDefinition(JI);
          iI && this.isUnlocked(JI) && (II += (0, rI.ib)(iI))
        }
        return II
      }
      getPlayXp() {
        var II;
        return Math.floor(null !== (II = this.record.counters[pI.c]) && void 0 !== II ? II : 0) * wI.d
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, uI.g)(this.getXp())
      }
      isSetMastered(II) {
        const JI = (0, rI.lb)(II);
        return (0, rI.lb)(II, Number.POSITIVE_INFINITY).length > 0 && JI.length > 0 && JI.every((JI => this.isUnlocked((0, pI.e)(II.scope, JI))))
      }
      applyIncrement(II, JI, iI, pI) {
        const rI = this.addToSum(II, JI, iI);
        return rI ? this.unlockReachedTargets(rI, JI, pI) : []
      }
      unlockCounterTargets(II, JI, iI) {
        const pI = this.getStoredCounterSet(II, JI, "sum");
        return pI ? this.unlockReachedTargets(pI, JI, iI) : []
      }
      applyMax(II, JI, iI, pI) {
        return this.raiseCounter(this.getStoredCounterSet(II, JI, "max"), II, JI, iI, pI)
      }
      seedCounter(II, JI, iI, pI) {
        var rI;
        return this.raiseCounter(null !== (rI = this.getStoredCounterSet(II, JI, "sum")) && void 0 !== rI ? rI : this.getStoredCounterSet(II, JI, "max"), II, JI, iI, pI)
      }
      raiseCounter(II, JI, iI, rI, mI) {
        var EI;
        if (!II || !(Number.isSafeInteger(rI) && rI >= 0)) return console.warn(`Ignored achievement counter ${JI}/${iI} raised to ${rI}`), [];
        const gI = (0, pI.e)(JI, iI);
        return rI <= (null !== (EI = this.record.counters[gI]) && void 0 !== EI ? EI : 0) ? [] : (this.record.counters[gI] = rI, this.unlockReachedTargets(II, iI, mI))
      }
      unlock(II, JI, iI) {
        return this.unlockWithoutMeta(II, JI, iI) ? [(0, pI.e)(II, JI), ...this.evaluateDerivedUnlocks(iI)] : []
      }
      unlockWithoutMeta(II, JI, iI) {
        const mI = (0, pI.e)(II, JI),
          EI = this.Zx.getDefinition(mI);
        return !EI || EI.progress || (0, rI.nb)(EI, 1e3 * iI) ? (console.warn(`Ignored direct unlock of achievement ${mI}`), !1) : !(this.isUnlocked(mI) || !this.isScopeUnlockable(II)) && (this.record.unlocks[mI] = iI, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: II
        } = this.record, JI = kI.d.filter((JI => this.isUnlocked(JI) && !II.includes(JI)));
        return this.record.announcedOutOfGame = (0, EI.k)([...II, ...JI]), JI
      }
      markModePlayed(II, JI) {
        const iI = this.Zx.getModeKey(II);
        return !this.record.modesPlayed.includes(iI) && this.record.modesPlayed.length < EI.c && this.record.modesPlayed.push(iI), this.evaluateDerivedUnlocks(JI)
      }
      evaluateDerivedUnlocks(II) {
        const JI = this.release.shown.globalSet,
          iI = [];
        let pI;
        do {
          pI = iI.length;
          const mI = this.getDerivedCounters();
          for (const pI of rI.C) Object.hasOwn(JI.counters, pI) && iI.push(...this.unlockTargetsAt(JI, pI, mI[pI], II))
        } while (iI.length > pI);
        return iI
      }
      getUnlockSteps(II) {
        return II.map((II => {
          const JI = this.Zx.getDefinition(II);
          return {
            key: II,
            unlockedAt: this.record.unlocks[II],
            xp: JI ? (0, rI.ib)(JI) : 0
          }
        }))
      }
      claimWithoutMeta(II, JI) {
        const iI = (0, pI.j)(II);
        return !!(iI && this.isClaimable(II, 1e3 * JI) && this.isScopeUnlockable(iI.scope)) && (this.record.claims[II] = JI, !0)
      }
      getClaimSteps(II) {
        const JI = II.map((II => this.Zx.getDefinition(II))),
          iI = JI.map((II => II ? (0, rI.ib)(II) : 0));
        let pI = this.getXp();
        for (const rI of iI) pI -= rI;
        let mI = (0, uI.g)(pI).level;
        return II.map(((II, rI) => {
          var EI;
          pI += iI[rI];
          const gI = (0, uI.g)(pI).level,
            wI = JI[rI],
            xI = {
              key: II,
              xp: wI ? (0, MI.c)(wI, 1e3 * (null !== (EI = this.record.claims[II]) && void 0 !== EI ? EI : 0)) : 0,
              newLevel: gI > mI ? gI : null
            };
          return mI = gI, xI
        }))
      }
      setShowcase(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const iI = II.length <= EI.e && new Set(II).size === II.length && II.every((II => this.isUnlocked(II) && null !== this.Zx.getDefinition(II) && this.release.isKeyShown(II)));
        return iI && (this.record.showcase = [...II], this.record.showcaseChosenAt = Math.max(JI, this.record.showcaseChosenAt + 1)), iI
      }
      unlockStoredTargets(II, JI) {
        const iI = this.Zx.getAchievementSet(II);
        return iI ? Object.keys(iI.counters).flatMap((II => "derived" === (0, rI.J)(iI, II) ? [] : this.unlockReachedTargets(iI, II, JI))) : []
      }
      getStoredCounterSet(II, JI, iI) {
        const pI = this.Zx.getAchievementSet(II);
        return pI && Object.hasOwn(pI.counters, JI) && (0, rI.J)(pI, JI) === iI ? pI : null
      }
      addToSum(II, JI, iI) {
        var rI;
        const mI = this.getStoredCounterSet(II, JI, "sum");
        if (!mI || !(Number.isSafeInteger(iI) && iI > 0)) return console.warn(`Ignored achievement increment of ${II}/${JI} by ${iI}`), null;
        const EI = (0, pI.e)(II, JI);
        return this.record.counters[EI] = (null !== (rI = this.record.counters[EI]) && void 0 !== rI ? rI : 0) + iI, mI
      }
      unlockReachedTargets(II, JI, iI) {
        const rI = this.unlockTargetsAt(II, JI, this.record.counters[(0, pI.e)(II.scope, JI)], iI);
        return rI.length > 0 ? [...rI, ...this.evaluateDerivedUnlocks(iI)] : []
      }
      unlockTargetsAt(II, JI, iI, mI) {
        const EI = [];
        if (!this.isScopeUnlockable(II.scope)) return EI;
        for (const gI of (0, rI.S)(II, JI)) {
          const JI = (0, pI.e)(II.scope, gI),
            wI = II.achievements[gI];
          !(0, rI.nb)(wI, 1e3 * mI) && !this.isUnlocked(JI) && iI >= wI.progress.target && (this.record.unlocks[JI] = mI, this.record.showcase = (0, xI.e)(this.Zx, JI, this.record.showcase), EI.push(JI))
        }
        return EI
      }
    }
    var PI = iI(5231);
    const DI = (0, pI.e)(rI.mb, "modes_played");

    function LI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mI.d,
        iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, PI.r)();
      const pI = {
          ...(0, EI.f)(),
          unlocks: {
            ...II.unlocks
          },
          claims: {
            ...II.claims
          },
          counters: {
            ...II.counters
          }
        },
        rI = (0, gI.e)(JI, II.releasedScopes),
        wI = new eI(pI, JI, void 0, rI),
        MI = {
          ...II.counters
        };
      for (const [mI, EI] of Object.entries(wI.getShownDerivedCounters())) mI !== DI && (MI[mI] = EI);
      const uI = wI.getClaimableKeys(iI);
      return {
        hasRecord: II.hasRecord,
        releasedScopes: II.releasedScopes,
        shown: rI.shown,
        scopes: [...II.scopes],
        rewardScopes: [...II.rewardScopes],
        unlocks: II.unlocks,
        claims: II.claims,
        counters: MI,
        xp: wI.getXp(),
        level: wI.getLevel(),
        unclaimed: uI,
        claimable: uI.filter((iI => JI.isClaimableIn(iI, II.rewardScopes))),
        showcase: rI.shown.getKnownKeys(II.showcase),
        creatorGames: II.creatorGames,
        creatorSet: II.creatorSet,
        companions: II.companions,
        ...!0 === II.hidden && {
          hidden: !0
        }
      }
    }
  },
  44965: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      AchievementClientState: () => HI,
      achievementClientState: () => ZI
    });
    var pI = iI(139),
      rI = iI(19),
      mI = iI(38357),
      EI = iI(42620),
      gI = iI(42073),
      wI = iI(4566),
      MI = iI(45003),
      uI = iI(44995),
      xI = iI(44968),
      kI = iI(44976),
      eI = iI(44983),
      PI = iI(2679),
      DI = iI(1829),
      LI = iI(1841);
    class XI {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(II) {
        return this.listeners.add(II), this.held.length > 0 && queueMicrotask((() => {
          const II = this.held;
          this.held = [];
          for (const JI of II) this.tell(JI)
        })), () => {
          this.listeners.delete(II)
        }
      }
      emit(II) {
        0 === this.listeners.size ? this.held.push(II) : this.tell(II)
      }
      dropHeld() {
        this.held = []
      }
      tell(II) {
        for (const JI of this.listeners) JI(II)
      }
    }
    class HI {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mI.d;
        this.sender = II, this.Zx = JI, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new XI, this.backfills = new XI, this.claimed = new XI, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(qI())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(II) {
        return this.listeners.add(II), this.stopWatchingClaimXp ??= (0, kI.b)((() => {
          this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
        })), () => {
          var JI;
          (this.listeners.delete(II), 0 === this.listeners.size) && (null === (JI = this.stopWatchingClaimXp) || void 0 === JI || JI.call(this), this.stopWatchingClaimXp = null)
        }
      }
      onUnlock(II) {
        return this.unlocks.subscribe(II)
      }
      onBackfill(II) {
        return this.backfills.subscribe(II)
      }
      onClaimed(II) {
        return this.claimed.subscribe(II)
      }
      setRequestSender(II) {
        const JI = this.sender;
        return this.sender = II, JI
      }
      applyServerMessage(II) {
        const JI = (0, EI.k)(II);
        JI && this.apply(JI)
      }
      setShowcase(II) {
        return II.length <= gI.e && new Set(II).size === II.length && II.every((II => Object.hasOwn(this.snapshot.unlocks, II) && null !== this.snapshot.shown.getDefinition(II))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...II]
        }, {
          ...this.snapshot,
          showcase: [...II]
        })
      }
      claim(II) {
        const JI = [...new Set(II)].filter((II => this.snapshot.claimable.includes(II)));
        let iI = !1;
        for (let pI = 0; pI < JI.length; pI += EI.c) {
          const II = JI.slice(pI, pI + EI.c);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: II
            }, this.withClaimed(II))) break;
          iI = !0
        }
        return iI
      }
      claimAll(II) {
        const JI = this.snapshot.claimable.filter((JI => {
          var iI;
          return null === II || (null === (iI = (0, wI.j)(JI)) || void 0 === iI ? void 0 : iI.scope) === II
        }));
        return JI.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: II
        }, this.withClaimed(JI))
      }
      sendShown(II, JI) {
        const iI = this.snapshot;
        return this.snapshot = JI, this.notify(), !!this.sender.send(II) || (this.snapshot === JI && (this.snapshot = iI, this.notify()), !1)
      }
      apply(II) {
        switch (II.achKind) {
          case "snapshot":
            return void this.applySnapshot(II);
          case "unlock":
            return void this.applyUnlock(II);
          case "claimed": {
            const JI = (0, xI.c)(II);
            return this.markClaimed(JI.keys), this.claimed.emit(JI), void rI.p.Mx("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...II.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const JI of II.achKeys) this.announced.add(JI);
            return void this.backfills.emit({
              scope: II.achScope,
              keys: II.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(II.achShown)
        }
      }
      applyShown(II) {
        const JI = !II;
        if (JI !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), JI)
            for (const II of [this.unlocks, this.backfills, this.claimed]) II.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...qI(),
            ...JI ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(II) {
        var JI;
        const iI = II.achCreatorSet;
        for (const pI of this.announced) Object.hasOwn(II.achUnlocks, pI) || this.announced.delete(pI);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (JI = II.achReleasedScopes) && void 0 !== JI ? JI : [],
          scopes: II.achScopes,
          rewardScopes: II.achRewardScopes,
          unlocks: hI(II.achUnlocks),
          claims: hI(II.achClaims),
          counters: hI(II.achCounters),
          companions: hI(II.achCompanions),
          showcase: II.achShowcase,
          creatorGames: II.achCreatorGames.map((II => {
            let {
              achScope: JI,
              achGameName: iI,
              achPlayedAt: pI
            } = II;
            return {
              scope: JI,
              name: iI,
              playedAt: pI
            }
          })),
          creatorSet: iI && {
            game: {
              scope: iI.achScope,
              name: iI.achGameName
            },
            achievements: iI.achAchievements.map((II => {
              let {
                achId: JI,
                achTitle: iI,
                achDescription: pI,
                achTarget: rI
              } = II;
              return {
                id: JI,
                title: iI,
                description: pI,
                ...null === rI ? {} : {
                  target: rI
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(II) {
        const {
          achKey: JI
        } = II;
        if (this.announced.has(JI)) return;
        this.announced.add(JI);
        const iI = {
            ...this.snapshot.unlocks,
            [JI]: II.achUnlockedAt
          },
          pI = (0, MI.e)(this.Zx, JI, this.snapshot.showcase),
          rI = this.withCreatorGameFirst(JI, II.achUnlockedAt),
          mI = II.achWith,
          EI = null === mI ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [JI]: mI
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: iI,
          showcase: pI,
          creatorGames: rI,
          companions: EI
        }), this.notify(), this.unlocks.emit({
          key: JI,
          unlockedAt: II.achUnlockedAt,
          companion: mI
        })
      }
      markClaimed(II) {
        const JI = this.withClaimed(II);
        JI !== this.snapshot && (this.snapshot = JI, this.notify())
      }
      withClaimed(II) {
        const JI = II.filter((II => !Object.hasOwn(this.snapshot.claims, II)));
        if (0 === JI.length) return this.snapshot;
        const iI = Math.floor(Date.now() / 1e3),
          pI = hI(this.snapshot.claims);
        for (const rI of JI) pI[rI] = iI;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: pI
        })
      }
      withCreatorGameFirst(II, JI) {
        var iI;
        const {
          creatorGames: pI,
          creatorSet: rI
        } = this.snapshot, mI = null === (iI = (0, wI.j)(II)) || void 0 === iI ? void 0 : iI.scope;
        if (!rI || mI !== rI.game.scope) return pI;
        const EI = pI.filter((II => II.scope !== mI));
        return [{
          scope: mI,
          name: rI.game.name,
          playedAt: JI
        }, ...EI].slice(0, gI.h)
      }
      buildSnapshot(II) {
        return (0, eI.b)(II, this.Zx)
      }
      notify() {
        for (const II of this.listeners) II()
      }
    }

    function qI() {
      return {
        hasRecord: !1,
        releasedScopes: uI.c.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, pI.j)(),
        claims: (0, pI.j)(),
        counters: (0, pI.j)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, pI.j)()
      }
    }

    function hI(II) {
      const JI = (0, pI.j)();
      for (const iI in II) JI[iI] = II[iI];
      return JI
    }
    const ZI = new HI(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, LI.b.subscribe("connectedGameChanged", (() => {
          (0, DI.c)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(II) {
        if (null === (0, DI.c)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, DI.c)().websocketUrl), this.queued.push(II);
        try {
          this.flush()
        } catch (JI) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", JI), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const II = Date.now();
        for (; this.sentAtMs.length > 0 && II - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const JI = this.queued.shift();
          PI.gameBridge.send("achievementRequest", JI), this.sentAtMs.push(II)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (II) {
            this.dropQueued(), console.warn("Dropped achievement requests", II)
          }
        }), this.sentAtMs[0] + 1e4 - II))
      }
    })
  },
  44995: (II, JI, iI) => {
    iI.d(JI, {
      c: () => uI,
      g: () => wI,
      k: () => MI
    });
    var pI = iI(38364),
      rI = iI(4581),
      mI = iI(4566),
      EI = iI(4572);

    function gI(II) {
      return (0, rI.d)() || pI.j.includes(II)
    }

    function wI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, rI.d)() || (0, pI.h)(II, JI, iI)
    }

    function MI(II, JI) {
      return JI === EI.mb || (0, mI.i)(JI) || ("all" === II || II.includes(JI)) && gI(JI)
    }
    const uI = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, rI.d)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(uI)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  41661: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI,
      c: () => DI,
      d: () => PI,
      g: () => xI
    });
    var pI = iI(39331);
    const rI = !1,
      mI = 12e3,
      EI = 101,
      gI = pI.d,
      wI = (() => {
        const II = (mI / 1e3) ** (1 / (EI - 2)),
          JI = 1e3 / gI,
          iI = [0, 0];
        for (let pI = 2; pI <= EI; pI++) iI.push(iI[pI - 1] + Math.round(JI * II ** (pI - 2)) * gI);
        return iI
      })();

    function MI(II) {
      return II < EI ? wI[II + 1] - wI[II] : mI
    }

    function uI(II) {
      return II <= EI ? wI[Math.max(II, 1)] : wI[EI] + (II - EI) * mI
    }

    function xI(II) {
      let JI;
      if (II >= wI[EI]) JI = EI + Math.floor((II - wI[EI]) / mI);
      else
        for (JI = 1; wI[JI + 1] <= II;) JI++;
      return {
        level: JI,
        xpIntoLevel: II - uI(JI),
        xpForNextLevel: MI(JI)
      }
    }
    const kI = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      eI = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function PI(II) {
      return eI[function(II) {
        var JI;
        return (null !== (JI = kI.findLast((JI => {
          let [, iI] = JI;
          return II >= iI
        }))) && void 0 !== JI ? JI : kI[0])[0]
      }(II)]
    }
    const DI = "trophy"
  },
  42073: (II, JI, iI) => {
    iI.d(JI, {
      c: () => wI,
      e: () => gI,
      f: () => kI,
      h: () => MI,
      k: () => eI
    });
    var pI = iI(139),
      rI = iI(4566),
      mI = iI(4572),
      EI = iI(4557);
    const gI = 3,
      wI = 64,
      MI = 20,
      uI = 64,
      xI = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function kI() {
      return {
        unlocks: (0, pI.j)(),
        claims: (0, pI.j)(),
        counters: (0, pI.j)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, pI.j)(),
        companions: (0, pI.j)(),
        announcedOutOfGame: [],
        schema: xI,
        unknownFields: (0, pI.j)()
      }
    }

    function eI(II) {
      const JI = new Set(II.filter((II => {
          var JI;
          return "string" === typeof II && (null === (JI = (0, rI.j)(II)) || void 0 === JI ? void 0 : JI.scope) === mI.mb
        }))),
        iI = EI.d.filter((II => JI.has(II)));
      return [...new Set([...iI, ...JI])].slice(0, uI)
    }
  },
  44991: (II, JI, iI) => {
    iI.d(JI, {
      e: () => DI
    });
    var pI = iI(139),
      rI = iI(44995),
      mI = iI(4566),
      EI = iI(38357),
      gI = iI(4572);

    function wI(II) {
      return (0, gI.lb)(II, Number.POSITIVE_INFINITY)
    }

    function MI(II) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wI(II)).reduce(((JI, iI) => JI + (0, gI.ib)(II.achievements[iI])), 0)
    }

    function uI(II, JI, iI) {
      return wI(II).filter((pI => {
        const rI = II.achievements[pI].progress;
        return (null === rI || void 0 === rI ? void 0 : rI.counter) === JI && rI.target > iI
      }))
    }

    function xI(II) {
      const JI = JI => (0, rI.g)(II.scope, JI),
        iI = JI => (0, rI.g)(II.scope, JI, "counter");
      return Object.keys(II.achievements).every(JI) && Object.keys(II.counters).every(iI) ? II : {
        ...II,
        achievements: (0, pI.n)(II.achievements, JI),
        counters: (0, pI.n)(II.counters, iI)
      }
    }
    class kI {
      constructor(II, JI) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = II => (0, mI.i)(II) || null !== this.shown.getAchievementSet(II), this.isKeyShown = II => {
          var JI;
          const iI = null === (JI = (0, mI.j)(II)) || void 0 === JI ? void 0 : JI.scope;
          return void 0 !== iI && ((0, mI.i)(iI) || null !== this.shown.getDefinition(II))
        }, this.isCounterShown = II => {
          const JI = (0, mI.j)(II);
          if (!JI) return !1;
          if ((0, mI.i)(JI.scope)) return !0;
          const iI = this.shown.getAchievementSet(JI.scope);
          return null !== iI && Object.hasOwn(iI.counters, JI.name)
        };
        const iI = II.sets.filter((iI => iI !== II.globalSet && (0, rI.k)(JI, iI.scope))).map(xI),
          pI = function(II, JI) {
            const iI = JI.reduce(((II, JI) => II + wI(JI).length), 0),
              pI = JI.filter((II => wI(II).length > 0)).length,
              rI = [...uI(II, "achievements_unlocked", iI), ...uI(II, "games_mastered", pI)],
              mI = wI(II).flatMap((JI => {
                const iI = II.achievements[JI].progress;
                return "achievement_xp" === (null === iI || void 0 === iI ? void 0 : iI.counter) ? [{
                  id: JI,
                  target: iI.target
                }] : []
              })).sort(((II, JI) => II.target - JI.target)),
              EI = wI(II).filter((II => !rI.includes(II) && !mI.some((JI => JI.id === II))));
            let xI = MI(II, EI) + JI.reduce(((II, JI) => II + MI(JI)), 0),
              kI = 0;
            for (; kI < mI.length && mI[kI].target <= xI;) xI += (0, gI.ib)(II.achievements[mI[kI].id]), kI++;
            if (rI.push(...mI.slice(kI).map((II => II.id))), 0 === rI.length) return II;
            const eI = {
              ...II.achievements
            };
            for (const gI of rI) delete eI[gI];
            return {
              ...II,
              achievements: eI
            }
          }(xI(II.globalSet), iI),
          kI = [pI, ...iI],
          eI = kI.length === II.sets.length && kI.every((JI => II.sets.includes(JI)));
        this.shown = eI ? II : new EI.c(kI), this.scopes = kI.map((II => {
          let {
            scope: JI
          } = II;
          return JI
        }))
      }
    }
    const eI = new WeakMap,
      PI = 16;

    function DI(II, JI) {
      const iI = "all" === JI ? "*" : [...JI].sort().join(",");
      let pI = eI.get(II);
      pI || (pI = new Map, eI.set(II, pI));
      let rI = pI.get(iI);
      return rI || (pI.size >= PI && pI.clear(), rI = new kI(II, JI), pI.set(iI, rI)), rI
    }
  },
  45003: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI
    });
    var pI = iI(4566),
      rI = iI(4572);

    function mI(II, JI) {
      var iI, mI;
      const EI = (0, pI.j)(JI),
        gI = EI && II.getAchievementSet(EI.scope),
        wI = null === (iI = II.getDefinition(JI)) || void 0 === iI || null === (mI = iI.progress) || void 0 === mI ? void 0 : mI.counter;
      return gI && void 0 !== wI ? (0, rI.bb)(gI, wI).map((II => (0, pI.e)(gI.scope, II))) : []
    }

    function EI(II, JI, iI) {
      const pI = II.indexOf(JI);
      return pI >= 0 && pI < II.indexOf(iI) ? iI : JI
    }

    function gI(II, JI, iI) {
      const pI = mI(II, JI),
        rI = iI.map((II => EI(pI, II, JI)));
      return [...new Set(rI)]
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);