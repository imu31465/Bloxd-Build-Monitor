export const id = 336;
export const ids = [336];
export const modules = {
  44303: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => AF,
      d: () => uF,
      g: () => sF
    });
    var KF = IF(39293);

    function sF(FF) {
      const cF = new Map;
      for (const KF of FF) {
        var IF;
        if (KF) cF.set(KF.currency, (null !== (IF = cF.get(KF.currency)) && void 0 !== IF ? IF : 0) + KF.amount)
      }
      return [...cF].map((FF => {
        let [cF, IF] = FF;
        return {
          currency: cF,
          amount: IF
        }
      }))
    }

    function AF(FF) {
      let cF = 0;
      for (const IF of FF.achClaims) cF += IF.achXp;
      return {
        keys: FF.achClaims.map((FF => {
          let {
            achKey: cF
          } = FF;
          return cF
        })),
        xp: cF,
        rewards: sF(FF.achClaims.map((FF => {
          let {
            achReward: cF
          } = FF;
          return cF && {
            currency: cF.achCurrency,
            amount: cF.achAmount
          }
        }))),
        newLevel: KF.e ? FF.achNewLevel : null
      }
    }

    function uF(FF, cF) {
      const IF = [FF.newLevel, cF.newLevel].filter((FF => null !== FF));
      return {
        keys: [...FF.keys, ...cF.keys],
        xp: FF.xp + cF.xp,
        rewards: sF([...FF.rewards, ...cF.rewards]),
        newLevel: 0 === IF.length ? null : Math.max(...IF)
      }
    }
  },
  44305: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => YF
    });
    var KF = IF(39251),
      sF = IF(39241),
      AF = IF(39247),
      uF = IF(39266),
      iF = IF(44314),
      bF = IF(36578),
      oF = IF(39293),
      rF = IF(44321),
      GF = IF(39269);
    class kF {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, iF.d)(cF, "all");
        this.record = FF, this.DG = cF, this.isScopeUnlockable = IF, this.releaseNow = KF
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(FF) {
        return Object.hasOwn(this.record.unlocks, FF)
      }
      isClaimed(FF) {
        return Object.hasOwn(this.record.claims, FF)
      }
      isClaimable(FF) {
        return this.isUnlocked(FF) && !this.isClaimed(FF) && null !== this.DG.getDefinition(FF) && this.release.isKeyShown(FF)
      }
      getClaimableKeys() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((cF => {
          var IF;
          return this.isClaimable(cF) && (null === FF || (null === (IF = (0, KF.l)(cF)) || void 0 === IF ? void 0 : IF.scope) === FF)
        })).sort(((FF, cF) => this.record.unlocks[FF] - this.record.unlocks[cF]))
      }
      getCounter(FF, cF) {
        var IF;
        return FF === sF.ab && sF.C.includes(cF) ? this.getDerivedCounters()[cF] : null !== (IF = this.record.counters[(0, KF.d)(FF, cF)]) && void 0 !== IF ? IF : 0
      }
      getDerivedCounters() {
        const {
          shown: FF
        } = this.release;
        let cF = 0;
        for (const KF in this.record.unlocks) !KF.startsWith(`${sF.ab}/`) && FF.getDefinition(KF) && cF++;
        const IF = FF.sets.filter((cF => cF !== FF.globalSet && this.isSetMastered(cF))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: cF,
          achievement_xp: this.getAchievementXp(),
          games_mastered: IF
        }
      }
      getShownDerivedCounters() {
        const FF = this.getDerivedCounters(),
          cF = {};
        for (const IF of sF.C) {
          const AF = (0, KF.d)(sF.ab, IF);
          this.release.isCounterShown(AF) && (cF[AF] = FF[IF])
        }
        return cF
      }
      getAchievementXp() {
        let FF = 0;
        for (const cF in this.record.claims) {
          const IF = this.DG.getDefinition(cF);
          IF && this.isUnlocked(cF) && (FF += (0, sF.Z)(IF))
        }
        return FF
      }
      getPlayXp() {
        var FF;
        return Math.floor(null !== (FF = this.record.counters[KF.b]) && void 0 !== FF ? FF : 0) * bF.b
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, oF.l)(this.getXp())
      }
      isSetMastered(FF) {
        const cF = (0, sF._)(FF);
        return (0, sF._)(FF, Number.POSITIVE_INFINITY).length > 0 && cF.length > 0 && cF.every((cF => this.isUnlocked((0, KF.d)(FF.scope, cF))))
      }
      applyIncrement(FF, cF, IF, KF) {
        const sF = this.addToSum(FF, cF, IF);
        return sF ? this.unlockReachedTargets(sF, cF, KF) : []
      }
      unlockCounterTargets(FF, cF, IF) {
        const KF = this.getStoredCounterSet(FF, cF, "sum");
        return KF ? this.unlockReachedTargets(KF, cF, IF) : []
      }
      applyMax(FF, cF, IF, KF) {
        return this.raiseCounter(this.getStoredCounterSet(FF, cF, "max"), FF, cF, IF, KF)
      }
      seedCounter(FF, cF, IF, KF) {
        var sF;
        return this.raiseCounter(null !== (sF = this.getStoredCounterSet(FF, cF, "sum")) && void 0 !== sF ? sF : this.getStoredCounterSet(FF, cF, "max"), FF, cF, IF, KF)
      }
      raiseCounter(FF, cF, IF, sF, AF) {
        var uF;
        if (!FF || !(Number.isSafeInteger(sF) && sF >= 0)) return console.warn(`Ignored achievement counter ${cF}/${IF} raised to ${sF}`), [];
        const iF = (0, KF.d)(cF, IF);
        return sF <= (null !== (uF = this.record.counters[iF]) && void 0 !== uF ? uF : 0) ? [] : (this.record.counters[iF] = sF, this.unlockReachedTargets(FF, IF, AF))
      }
      unlock(FF, cF, IF) {
        return this.unlockWithoutMeta(FF, cF, IF) ? [(0, KF.d)(FF, cF), ...this.evaluateDerivedUnlocks(IF)] : []
      }
      unlockWithoutMeta(FF, cF, IF) {
        const AF = (0, KF.d)(FF, cF),
          uF = this.DG.getDefinition(AF);
        return !uF || uF.progress || (0, sF.cb)(uF, 1e3 * IF) ? (console.warn(`Ignored direct unlock of achievement ${AF}`), !1) : !(this.isUnlocked(AF) || !this.isScopeUnlockable(FF)) && (this.record.unlocks[AF] = IF, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: FF
        } = this.record, cF = GF.b.filter((cF => this.isUnlocked(cF) && !FF.includes(cF)));
        return this.record.announcedOutOfGame = (0, uF.q)([...FF, ...cF]), cF
      }
      markModePlayed(FF, cF) {
        const IF = this.DG.getModeKey(FF);
        return !this.record.modesPlayed.includes(IF) && this.record.modesPlayed.length < uF.e && this.record.modesPlayed.push(IF), this.evaluateDerivedUnlocks(cF)
      }
      evaluateDerivedUnlocks(FF) {
        const cF = this.release.shown.globalSet,
          IF = [];
        let KF;
        do {
          KF = IF.length;
          const AF = this.getDerivedCounters();
          for (const KF of sF.C) Object.hasOwn(cF.counters, KF) && IF.push(...this.unlockTargetsAt(cF, KF, AF[KF], FF))
        } while (IF.length > KF);
        return IF
      }
      getUnlockSteps(FF) {
        return FF.map((FF => {
          const cF = this.DG.getDefinition(FF);
          return {
            key: FF,
            unlockedAt: this.record.unlocks[FF],
            xp: cF ? (0, sF.Z)(cF) : 0
          }
        }))
      }
      claimWithoutMeta(FF, cF) {
        const IF = (0, KF.l)(FF);
        return !!(IF && this.isClaimable(FF) && this.isScopeUnlockable(IF.scope)) && (this.record.claims[FF] = cF, !0)
      }
      getClaimSteps(FF) {
        const cF = FF.map((FF => {
          const cF = this.DG.getDefinition(FF);
          return cF ? (0, sF.Z)(cF) : 0
        }));
        let IF = this.getXp();
        for (const sF of cF) IF -= sF;
        let KF = (0, oF.l)(IF).level;
        return FF.map(((FF, sF) => {
          IF += cF[sF];
          const AF = (0, oF.l)(IF).level,
            uF = {
              key: FF,
              xp: cF[sF],
              newLevel: AF > KF ? AF : null
            };
          return KF = AF, uF
        }))
      }
      setShowcase(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const IF = FF.length <= uF.g && new Set(FF).size === FF.length && FF.every((FF => this.isUnlocked(FF) && null !== this.DG.getDefinition(FF) && this.release.isKeyShown(FF)));
        return IF && (this.record.showcase = [...FF], this.record.showcaseChosenAt = Math.max(cF, this.record.showcaseChosenAt + 1)), IF
      }
      unlockStoredTargets(FF, cF) {
        const IF = this.DG.getAchievementSet(FF);
        return IF ? Object.keys(IF.counters).flatMap((FF => "derived" === (0, sF.I)(IF, FF) ? [] : this.unlockReachedTargets(IF, FF, cF))) : []
      }
      getStoredCounterSet(FF, cF, IF) {
        const KF = this.DG.getAchievementSet(FF);
        return KF && Object.hasOwn(KF.counters, cF) && (0, sF.I)(KF, cF) === IF ? KF : null
      }
      addToSum(FF, cF, IF) {
        var sF;
        const AF = this.getStoredCounterSet(FF, cF, "sum");
        if (!AF || !(Number.isSafeInteger(IF) && IF > 0)) return console.warn(`Ignored achievement increment of ${FF}/${cF} by ${IF}`), null;
        const uF = (0, KF.d)(FF, cF);
        return this.record.counters[uF] = (null !== (sF = this.record.counters[uF]) && void 0 !== sF ? sF : 0) + IF, AF
      }
      unlockReachedTargets(FF, cF, IF) {
        const sF = this.unlockTargetsAt(FF, cF, this.record.counters[(0, KF.d)(FF.scope, cF)], IF);
        return sF.length > 0 ? [...sF, ...this.evaluateDerivedUnlocks(IF)] : []
      }
      unlockTargetsAt(FF, cF, IF, AF) {
        const uF = [];
        if (!this.isScopeUnlockable(FF.scope)) return uF;
        for (const iF of (0, sF.M)(FF, cF)) {
          const cF = (0, KF.d)(FF.scope, iF),
            bF = FF.achievements[iF];
          !(0, sF.cb)(bF, 1e3 * AF) && !this.isUnlocked(cF) && IF >= bF.progress.target && (this.record.unlocks[cF] = AF, this.record.showcase = (0, rF.e)(this.DG, cF, this.record.showcase), uF.push(cF))
        }
        return uF
      }
    }
    const QF = (0, KF.d)(sF.ab, "modes_played");

    function YF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AF.e;
      const IF = {
          ...(0, uF.k)(),
          unlocks: {
            ...FF.unlocks
          },
          claims: {
            ...FF.claims
          },
          counters: {
            ...FF.counters
          }
        },
        KF = (0, iF.d)(cF, FF.releasedScopes),
        sF = new kF(IF, cF, void 0, KF),
        bF = {
          ...FF.counters
        };
      for (const [AF, uF] of Object.entries(sF.getShownDerivedCounters())) AF !== QF && (bF[AF] = uF);
      const oF = sF.getClaimableKeys();
      return {
        hasRecord: FF.hasRecord,
        releasedScopes: FF.releasedScopes,
        shown: KF.shown,
        scopes: [...FF.scopes],
        rewardScopes: [...FF.rewardScopes],
        unlocks: FF.unlocks,
        claims: FF.claims,
        counters: bF,
        xp: sF.getXp(),
        level: sF.getLevel(),
        unclaimed: oF,
        claimable: oF.filter((IF => cF.isClaimableIn(IF, FF.rewardScopes))),
        showcase: KF.shown.getKnownKeys(FF.showcase),
        creatorGames: FF.creatorGames,
        creatorSet: FF.creatorSet,
        companions: FF.companions,
        ...!0 === FF.hidden && {
          hidden: !0
        }
      }
    }
  },
  44299: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      AchievementClientState: () => JF,
      achievementClientState: () => tF
    });
    var KF = IF(147),
      sF = IF(34),
      AF = IF(39247),
      uF = IF(39840),
      iF = IF(39266),
      bF = IF(39251),
      oF = IF(44321),
      rF = IF(44316),
      GF = IF(44303),
      kF = IF(44305),
      QF = IF(2300),
      YF = IF(1582),
      zF = IF(1587);
    class BF {
      constructor() {
        this.listeners = new Set, this.nu = []
      }
      subscribe(FF) {
        return this.listeners.add(FF), this.nu.length > 0 && queueMicrotask((() => {
          const FF = this.nu;
          this.nu = [];
          for (const cF of FF) this.tell(cF)
        })), () => {
          this.listeners.delete(FF)
        }
      }
      emit(FF) {
        0 === this.listeners.size ? this.nu.push(FF) : this.tell(FF)
      }
      dropHeld() {
        this.nu = []
      }
      tell(FF) {
        for (const cF of this.listeners) cF(FF)
      }
    }
    class JF {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AF.e;
        this.sender = FF, this.DG = cF, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new BF, this.backfills = new BF, this.claimed = new BF, this.announced = new Set, this.snapshot = this.buildSnapshot(SF())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      onUnlock(FF) {
        return this.unlocks.subscribe(FF)
      }
      onBackfill(FF) {
        return this.backfills.subscribe(FF)
      }
      onClaimed(FF) {
        return this.claimed.subscribe(FF)
      }
      setRequestSender(FF) {
        const cF = this.sender;
        return this.sender = FF, cF
      }
      applyServerMessage(FF) {
        const cF = (0, uF.f)(FF);
        cF && this.apply(cF)
      }
      setShowcase(FF) {
        return FF.length <= iF.g && new Set(FF).size === FF.length && FF.every((FF => Object.hasOwn(this.snapshot.unlocks, FF) && null !== this.snapshot.shown.getDefinition(FF))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...FF]
        }, {
          ...this.snapshot,
          showcase: [...FF]
        })
      }
      claim(FF) {
        const cF = [...new Set(FF)].filter((FF => this.snapshot.claimable.includes(FF)));
        let IF = !1;
        for (let KF = 0; KF < cF.length; KF += uF.b) {
          const FF = cF.slice(KF, KF + uF.b);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: FF
            }, this.withClaimed(FF))) break;
          IF = !0
        }
        return IF
      }
      claimAll(FF) {
        const cF = this.snapshot.claimable.filter((cF => {
          var IF;
          return null === FF || (null === (IF = (0, bF.l)(cF)) || void 0 === IF ? void 0 : IF.scope) === FF
        }));
        return cF.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: FF
        }, this.withClaimed(cF))
      }
      sendShown(FF, cF) {
        const IF = this.snapshot;
        return this.snapshot = cF, this.notify(), !!this.sender.send(FF) || (this.snapshot === cF && (this.snapshot = IF, this.notify()), !1)
      }
      apply(FF) {
        switch (FF.achKind) {
          case "snapshot":
            return void this.applySnapshot(FF);
          case "unlock":
            return void this.applyUnlock(FF);
          case "claimed": {
            const cF = (0, GF.c)(FF);
            return this.markClaimed(cF.keys), this.claimed.emit(cF), void sF.k.YG("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...FF.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const cF of FF.achKeys) this.announced.add(cF);
            return void this.backfills.emit({
              scope: FF.achScope,
              keys: FF.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(FF.achShown)
        }
      }
      applyShown(FF) {
        const cF = !FF;
        if (cF !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), cF)
            for (const FF of [this.unlocks, this.backfills, this.claimed]) FF.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...SF(),
            ...cF ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(FF) {
        var cF;
        const IF = FF.achCreatorSet;
        for (const KF of this.announced) Object.hasOwn(FF.achUnlocks, KF) || this.announced.delete(KF);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (cF = FF.achReleasedScopes) && void 0 !== cF ? cF : [],
          scopes: FF.achScopes,
          rewardScopes: FF.achRewardScopes,
          unlocks: VF(FF.achUnlocks),
          claims: VF(FF.achClaims),
          counters: VF(FF.achCounters),
          companions: VF(FF.achCompanions),
          showcase: FF.achShowcase,
          creatorGames: FF.achCreatorGames.map((FF => {
            let {
              achScope: cF,
              achGameName: IF,
              achPlayedAt: KF
            } = FF;
            return {
              scope: cF,
              name: IF,
              playedAt: KF
            }
          })),
          creatorSet: IF && {
            game: {
              scope: IF.achScope,
              name: IF.achGameName
            },
            achievements: IF.achAchievements.map((FF => {
              let {
                achId: cF,
                achTitle: IF,
                achDescription: KF,
                achTarget: sF
              } = FF;
              return {
                id: cF,
                title: IF,
                description: KF,
                ...null === sF ? {} : {
                  target: sF
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(FF) {
        const {
          achKey: cF
        } = FF;
        if (this.announced.has(cF)) return;
        this.announced.add(cF);
        const IF = {
            ...this.snapshot.unlocks,
            [cF]: FF.achUnlockedAt
          },
          KF = (0, oF.e)(this.DG, cF, this.snapshot.showcase),
          sF = this.withCreatorGameFirst(cF, FF.achUnlockedAt),
          AF = FF.achWith,
          uF = null === AF ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [cF]: AF
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: IF,
          showcase: KF,
          creatorGames: sF,
          companions: uF
        }), this.notify(), this.unlocks.emit({
          key: cF,
          unlockedAt: FF.achUnlockedAt,
          companion: AF
        })
      }
      markClaimed(FF) {
        const cF = this.withClaimed(FF);
        cF !== this.snapshot && (this.snapshot = cF, this.notify())
      }
      withClaimed(FF) {
        const cF = FF.filter((FF => !Object.hasOwn(this.snapshot.claims, FF)));
        if (0 === cF.length) return this.snapshot;
        const IF = Math.floor(Date.now() / 1e3),
          KF = VF(this.snapshot.claims);
        for (const sF of cF) KF[sF] = IF;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: KF
        })
      }
      withCreatorGameFirst(FF, cF) {
        var IF;
        const {
          creatorGames: KF,
          creatorSet: sF
        } = this.snapshot, AF = null === (IF = (0, bF.l)(FF)) || void 0 === IF ? void 0 : IF.scope;
        if (!sF || AF !== sF.game.scope) return KF;
        const uF = KF.filter((FF => FF.scope !== AF));
        return [{
          scope: AF,
          name: sF.game.name,
          playedAt: cF
        }, ...uF].slice(0, iF.m)
      }
      buildSnapshot(FF) {
        return (0, kF.b)(FF, this.DG)
      }
      notify() {
        for (const FF of this.listeners) FF()
      }
    }

    function SF() {
      return {
        hasRecord: !1,
        releasedScopes: rF.e.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, KF.i)(),
        claims: (0, KF.i)(),
        counters: (0, KF.i)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, KF.i)()
      }
    }

    function VF(FF) {
      const cF = (0, KF.i)();
      for (const IF in FF) cF[IF] = FF[IF];
      return cF
    }
    const tF = new JF(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, zF.e.subscribe("connectedGameChanged", (() => {
          (0, YF.e)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(FF) {
        if (null === (0, YF.e)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, YF.e)().websocketUrl), this.queued.push(FF);
        try {
          this.flush()
        } catch (cF) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", cF), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const FF = Date.now();
        for (; this.sentAtMs.length > 0 && FF - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const cF = this.queued.shift();
          QF.gameBridge.send("achievementRequest", cF), this.sentAtMs.push(FF)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (FF) {
            this.dropQueued(), console.warn("Dropped achievement requests", FF)
          }
        }), this.sentAtMs[0] + 1e4 - FF))
      }
    })
  },
  44316: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => rF,
      i: () => bF,
      m: () => oF
    });
    var KF = IF(39253),
      sF = IF(3895),
      AF = IF(39251),
      uF = IF(39241);

    function iF(FF) {
      return (0, sF.d)() || KF.e.includes(FF)
    }

    function bF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, sF.d)() || (0, KF.c)(FF, cF, IF)
    }

    function oF(FF, cF) {
      return cF === uF.ab || (0, AF.h)(cF) || ("all" === FF || FF.includes(cF)) && iF(cF)
    }
    const rF = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, sF.d)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(rF)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  44314: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => zF
    });
    var KF = IF(147),
      sF = IF(44316),
      AF = IF(39251),
      uF = IF(39247),
      iF = IF(39241);

    function bF(FF) {
      return (0, iF._)(FF, Number.POSITIVE_INFINITY)
    }

    function oF(FF) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bF(FF)).reduce(((cF, IF) => cF + (0, iF.Z)(FF.achievements[IF])), 0)
    }

    function rF(FF, cF, IF) {
      return bF(FF).filter((KF => {
        const sF = FF.achievements[KF].progress;
        return (null === sF || void 0 === sF ? void 0 : sF.counter) === cF && sF.target > IF
      }))
    }

    function GF(FF) {
      const cF = cF => (0, sF.i)(FF.scope, cF),
        IF = cF => (0, sF.i)(FF.scope, cF, "counter");
      return Object.keys(FF.achievements).every(cF) && Object.keys(FF.counters).every(IF) ? FF : {
        ...FF,
        achievements: (0, KF.k)(FF.achievements, cF),
        counters: (0, KF.k)(FF.counters, IF)
      }
    }
    class kF {
      constructor(FF, cF) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = FF => (0, AF.h)(FF) || null !== this.shown.getAchievementSet(FF), this.isKeyShown = FF => {
          var cF;
          const IF = null === (cF = (0, AF.l)(FF)) || void 0 === cF ? void 0 : cF.scope;
          return void 0 !== IF && ((0, AF.h)(IF) || null !== this.shown.getDefinition(FF))
        }, this.isCounterShown = FF => {
          const cF = (0, AF.l)(FF);
          if (!cF) return !1;
          if ((0, AF.h)(cF.scope)) return !0;
          const IF = this.shown.getAchievementSet(cF.scope);
          return null !== IF && Object.hasOwn(IF.counters, cF.name)
        };
        const IF = FF.sets.filter((IF => IF !== FF.globalSet && (0, sF.m)(cF, IF.scope))).map(GF),
          KF = function(FF, cF) {
            const IF = cF.reduce(((FF, cF) => FF + bF(cF).length), 0),
              KF = cF.filter((FF => bF(FF).length > 0)).length,
              sF = [...rF(FF, "achievements_unlocked", IF), ...rF(FF, "games_mastered", KF)],
              AF = bF(FF).flatMap((cF => {
                const IF = FF.achievements[cF].progress;
                return "achievement_xp" === (null === IF || void 0 === IF ? void 0 : IF.counter) ? [{
                  id: cF,
                  target: IF.target
                }] : []
              })).sort(((FF, cF) => FF.target - cF.target)),
              uF = bF(FF).filter((FF => !sF.includes(FF) && !AF.some((cF => cF.id === FF))));
            let GF = oF(FF, uF) + cF.reduce(((FF, cF) => FF + oF(cF)), 0),
              kF = 0;
            for (; kF < AF.length && AF[kF].target <= GF;) GF += (0, iF.Z)(FF.achievements[AF[kF].id]), kF++;
            if (sF.push(...AF.slice(kF).map((FF => FF.id))), 0 === sF.length) return FF;
            const QF = {
              ...FF.achievements
            };
            for (const iF of sF) delete QF[iF];
            return {
              ...FF,
              achievements: QF
            }
          }(GF(FF.globalSet), IF),
          kF = [KF, ...IF],
          QF = kF.length === FF.sets.length && kF.every((cF => FF.sets.includes(cF)));
        this.shown = QF ? FF : new uF.b(kF), this.scopes = kF.map((FF => {
          let {
            scope: cF
          } = FF;
          return cF
        }))
      }
    }
    const QF = new WeakMap,
      YF = 16;

    function zF(FF, cF) {
      const IF = "all" === cF ? "*" : [...cF].sort().join(",");
      let KF = QF.get(FF);
      KF || (KF = new Map, QF.set(FF, KF));
      let sF = KF.get(IF);
      return sF || (KF.size >= YF && KF.clear(), sF = new kF(FF, cF), KF.set(IF, sF)), sF
    }
  },
  44321: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => iF
    });
    var KF = IF(39251),
      sF = IF(39241);

    function AF(FF, cF) {
      var IF, AF;
      const uF = (0, KF.l)(cF),
        iF = uF && FF.getAchievementSet(uF.scope),
        bF = null === (IF = FF.getDefinition(cF)) || void 0 === IF || null === (AF = IF.progress) || void 0 === AF ? void 0 : AF.counter;
      return iF && void 0 !== bF ? (0, sF.S)(iF, bF).map((FF => (0, KF.d)(iF.scope, FF))) : []
    }

    function uF(FF, cF, IF) {
      const KF = FF.indexOf(cF);
      return KF >= 0 && KF < FF.indexOf(IF) ? IF : cF
    }

    function iF(FF, cF, IF) {
      const KF = AF(FF, cF),
        sF = IF.map((FF => uF(KF, FF, cF)));
      return [...new Set(sF)]
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);