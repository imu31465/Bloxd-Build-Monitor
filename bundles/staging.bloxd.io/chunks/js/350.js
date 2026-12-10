export const id = 350;
export const ids = [350];
export const modules = {
  45641: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      d: () => uN,
      g: () => ON
    });
    var tN = eN(40266);

    function ON(NN) {
      const nN = new Map;
      for (const tN of NN) {
        var eN;
        if (tN) nN.set(tN.currency, (null !== (eN = nN.get(tN.currency)) && void 0 !== eN ? eN : 0) + tN.amount)
      }
      return [...nN].map((NN => {
        let [nN, eN] = NN;
        return {
          currency: nN,
          amount: eN
        }
      }))
    }

    function VN(NN) {
      let nN = 0;
      for (const eN of NN.achClaims) nN += eN.achXp;
      return {
        keys: NN.achClaims.map((NN => {
          let {
            achKey: nN
          } = NN;
          return nN
        })),
        xp: nN,
        rewards: ON(NN.achClaims.map((NN => {
          let {
            achReward: nN
          } = NN;
          return nN && {
            currency: nN.achCurrency,
            amount: nN.achAmount
          }
        }))),
        newLevel: tN.e ? NN.achNewLevel : null
      }
    }

    function uN(NN, nN) {
      const eN = [NN.newLevel, nN.newLevel].filter((NN => null !== NN));
      return {
        keys: [...NN.keys, ...nN.keys],
        xp: NN.xp + nN.xp,
        rewards: ON([...NN.rewards, ...nN.rewards]),
        newLevel: 0 === eN.length ? null : Math.max(...eN)
      }
    }
  },
  45649: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => BN
    });
    var tN = eN(4177),
      ON = eN(4183),
      VN = eN(40229),
      uN = eN(40249),
      KN = eN(45656),
      HN = eN(37522),
      FN = eN(40266),
      fN = eN(45668),
      rN = eN(4175);
    class dN {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KN.d)(nN, "all");
        this.record = NN, this.Jr = nN, this.isScopeUnlockable = eN, this.releaseNow = tN
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(NN) {
        return Object.hasOwn(this.record.unlocks, NN)
      }
      isClaimed(NN) {
        return Object.hasOwn(this.record.claims, NN)
      }
      isClaimable(NN) {
        return this.isUnlocked(NN) && !this.isClaimed(NN) && null !== this.Jr.getDefinition(NN) && this.release.isKeyShown(NN)
      }
      getClaimableKeys() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((nN => {
          var eN;
          return this.isClaimable(nN) && (null === NN || (null === (eN = (0, tN.l)(nN)) || void 0 === eN ? void 0 : eN.scope) === NN)
        })).sort(((NN, nN) => this.record.unlocks[NN] - this.record.unlocks[nN]))
      }
      getCounter(NN, nN) {
        var eN;
        return NN === ON.bb && ON.x.includes(nN) ? this.getDerivedCounters()[nN] : null !== (eN = this.record.counters[(0, tN.h)(NN, nN)]) && void 0 !== eN ? eN : 0
      }
      getDerivedCounters() {
        const {
          shown: NN
        } = this.release;
        let nN = 0;
        for (const tN in this.record.unlocks) !tN.startsWith(`${ON.bb}/`) && NN.getDefinition(tN) && nN++;
        const eN = NN.sets.filter((nN => nN !== NN.globalSet && this.isSetMastered(nN))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: nN,
          achievement_xp: this.getAchievementXp(),
          games_mastered: eN
        }
      }
      getShownDerivedCounters() {
        const NN = this.getDerivedCounters(),
          nN = {};
        for (const eN of ON.x) {
          const VN = (0, tN.h)(ON.bb, eN);
          this.release.isCounterShown(VN) && (nN[VN] = NN[eN])
        }
        return nN
      }
      getAchievementXp() {
        let NN = 0;
        for (const nN in this.record.claims) {
          const eN = this.Jr.getDefinition(nN);
          eN && this.isUnlocked(nN) && (NN += (0, ON.$)(eN))
        }
        return NN
      }
      getPlayXp() {
        var NN;
        return Math.floor(null !== (NN = this.record.counters[tN.d]) && void 0 !== NN ? NN : 0) * HN.d
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, FN.j)(this.getXp())
      }
      isSetMastered(NN) {
        const nN = (0, ON.ab)(NN);
        return (0, ON.ab)(NN, Number.POSITIVE_INFINITY).length > 0 && nN.length > 0 && nN.every((nN => this.isUnlocked((0, tN.h)(NN.scope, nN))))
      }
      applyIncrement(NN, nN, eN, tN) {
        const ON = this.addToSum(NN, nN, eN);
        return ON ? this.unlockReachedTargets(ON, nN, tN) : []
      }
      unlockCounterTargets(NN, nN, eN) {
        const tN = this.getStoredCounterSet(NN, nN, "sum");
        return tN ? this.unlockReachedTargets(tN, nN, eN) : []
      }
      applyMax(NN, nN, eN, tN) {
        return this.raiseCounter(this.getStoredCounterSet(NN, nN, "max"), NN, nN, eN, tN)
      }
      seedCounter(NN, nN, eN, tN) {
        var ON;
        return this.raiseCounter(null !== (ON = this.getStoredCounterSet(NN, nN, "sum")) && void 0 !== ON ? ON : this.getStoredCounterSet(NN, nN, "max"), NN, nN, eN, tN)
      }
      raiseCounter(NN, nN, eN, ON, VN) {
        var uN;
        if (!NN || !(Number.isSafeInteger(ON) && ON >= 0)) return console.warn(`Ignored achievement counter ${nN}/${eN} raised to ${ON}`), [];
        const KN = (0, tN.h)(nN, eN);
        return ON <= (null !== (uN = this.record.counters[KN]) && void 0 !== uN ? uN : 0) ? [] : (this.record.counters[KN] = ON, this.unlockReachedTargets(NN, eN, VN))
      }
      unlock(NN, nN, eN) {
        return this.unlockWithoutMeta(NN, nN, eN) ? [(0, tN.h)(NN, nN), ...this.evaluateDerivedUnlocks(eN)] : []
      }
      unlockWithoutMeta(NN, nN, eN) {
        const VN = (0, tN.h)(NN, nN),
          uN = this.Jr.getDefinition(VN);
        return !uN || uN.progress || (0, ON.cb)(uN, 1e3 * eN) ? (console.warn(`Ignored direct unlock of achievement ${VN}`), !1) : !(this.isUnlocked(VN) || !this.isScopeUnlockable(NN)) && (this.record.unlocks[VN] = eN, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: NN
        } = this.record, nN = rN.f.filter((nN => this.isUnlocked(nN) && !NN.includes(nN)));
        return this.record.announcedOutOfGame = (0, uN.q)([...NN, ...nN]), nN
      }
      markModePlayed(NN, nN) {
        const eN = this.Jr.getModeKey(NN);
        return !this.record.modesPlayed.includes(eN) && this.record.modesPlayed.length < uN.e && this.record.modesPlayed.push(eN), this.evaluateDerivedUnlocks(nN)
      }
      evaluateDerivedUnlocks(NN) {
        const nN = this.release.shown.globalSet,
          eN = [];
        let tN;
        do {
          tN = eN.length;
          const VN = this.getDerivedCounters();
          for (const tN of ON.x) Object.hasOwn(nN.counters, tN) && eN.push(...this.unlockTargetsAt(nN, tN, VN[tN], NN))
        } while (eN.length > tN);
        return eN
      }
      getUnlockSteps(NN) {
        return NN.map((NN => {
          const nN = this.Jr.getDefinition(NN);
          return {
            key: NN,
            unlockedAt: this.record.unlocks[NN],
            xp: nN ? (0, ON.$)(nN) : 0
          }
        }))
      }
      claimWithoutMeta(NN, nN) {
        const eN = (0, tN.l)(NN);
        return !!(eN && this.isClaimable(NN) && this.isScopeUnlockable(eN.scope)) && (this.record.claims[NN] = nN, !0)
      }
      getClaimSteps(NN) {
        const nN = NN.map((NN => {
          const nN = this.Jr.getDefinition(NN);
          return nN ? (0, ON.$)(nN) : 0
        }));
        let eN = this.getXp();
        for (const ON of nN) eN -= ON;
        let tN = (0, FN.j)(eN).level;
        return NN.map(((NN, ON) => {
          eN += nN[ON];
          const VN = (0, FN.j)(eN).level,
            uN = {
              key: NN,
              xp: nN[ON],
              newLevel: VN > tN ? VN : null
            };
          return tN = VN, uN
        }))
      }
      setShowcase(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const eN = NN.length <= uN.h && new Set(NN).size === NN.length && NN.every((NN => this.isUnlocked(NN) && null !== this.Jr.getDefinition(NN) && this.release.isKeyShown(NN)));
        return eN && (this.record.showcase = [...NN], this.record.showcaseChosenAt = Math.max(nN, this.record.showcaseChosenAt + 1)), eN
      }
      unlockStoredTargets(NN, nN) {
        const eN = this.Jr.getAchievementSet(NN);
        return eN ? Object.keys(eN.counters).flatMap((NN => "derived" === (0, ON.F)(eN, NN) ? [] : this.unlockReachedTargets(eN, NN, nN))) : []
      }
      getStoredCounterSet(NN, nN, eN) {
        const tN = this.Jr.getAchievementSet(NN);
        return tN && Object.hasOwn(tN.counters, nN) && (0, ON.F)(tN, nN) === eN ? tN : null
      }
      addToSum(NN, nN, eN) {
        var ON;
        const VN = this.getStoredCounterSet(NN, nN, "sum");
        if (!VN || !(Number.isSafeInteger(eN) && eN > 0)) return console.warn(`Ignored achievement increment of ${NN}/${nN} by ${eN}`), null;
        const uN = (0, tN.h)(NN, nN);
        return this.record.counters[uN] = (null !== (ON = this.record.counters[uN]) && void 0 !== ON ? ON : 0) + eN, VN
      }
      unlockReachedTargets(NN, nN, eN) {
        const ON = this.unlockTargetsAt(NN, nN, this.record.counters[(0, tN.h)(NN.scope, nN)], eN);
        return ON.length > 0 ? [...ON, ...this.evaluateDerivedUnlocks(eN)] : []
      }
      unlockTargetsAt(NN, nN, eN, VN) {
        const uN = [];
        if (!this.isScopeUnlockable(NN.scope)) return uN;
        for (const KN of (0, ON.M)(NN, nN)) {
          const nN = (0, tN.h)(NN.scope, KN),
            HN = NN.achievements[KN];
          !(0, ON.cb)(HN, 1e3 * VN) && !this.isUnlocked(nN) && eN >= HN.progress.target && (this.record.unlocks[nN] = VN, this.record.showcase = (0, fN.e)(this.Jr, nN, this.record.showcase), uN.push(nN))
        }
        return uN
      }
    }
    const LN = (0, tN.h)(ON.bb, "modes_played");

    function BN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VN.c;
      const eN = {
          ...(0, uN.l)(),
          unlocks: {
            ...NN.unlocks
          },
          claims: {
            ...NN.claims
          },
          counters: {
            ...NN.counters
          }
        },
        tN = (0, KN.d)(nN, NN.releasedScopes),
        ON = new dN(eN, nN, void 0, tN),
        HN = {
          ...NN.counters
        };
      for (const [VN, uN] of Object.entries(ON.getShownDerivedCounters())) VN !== LN && (HN[VN] = uN);
      const FN = ON.getClaimableKeys();
      return {
        hasRecord: NN.hasRecord,
        releasedScopes: NN.releasedScopes,
        shown: tN.shown,
        scopes: [...NN.scopes],
        rewardScopes: [...NN.rewardScopes],
        unlocks: NN.unlocks,
        claims: NN.claims,
        counters: HN,
        xp: ON.getXp(),
        level: ON.getLevel(),
        unclaimed: FN,
        claimable: FN.filter((eN => nN.isClaimableIn(eN, NN.rewardScopes))),
        showcase: tN.shown.getKnownKeys(NN.showcase),
        creatorGames: NN.creatorGames,
        creatorSet: NN.creatorSet,
        companions: NN.companions,
        ...!0 === NN.hidden && {
          hidden: !0
        }
      }
    }
  },
  45633: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      AchievementClientState: () => hN,
      achievementClientState: () => YN
    });
    var tN = eN(145),
      ON = eN(27),
      VN = eN(40229),
      uN = eN(40990),
      KN = eN(40249),
      HN = eN(4177),
      FN = eN(45668),
      fN = eN(45665),
      rN = eN(45641),
      dN = eN(45649),
      LN = eN(2428),
      BN = eN(1650),
      jN = eN(1662);
    class TN {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(NN) {
        return this.listeners.add(NN), this.held.length > 0 && queueMicrotask((() => {
          const NN = this.held;
          this.held = [];
          for (const nN of NN) this.tell(nN)
        })), () => {
          this.listeners.delete(NN)
        }
      }
      emit(NN) {
        0 === this.listeners.size ? this.held.push(NN) : this.tell(NN)
      }
      dropHeld() {
        this.held = []
      }
      tell(NN) {
        for (const nN of this.listeners) nN(NN)
      }
    }
    class hN {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VN.c;
        this.sender = NN, this.Jr = nN, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new TN, this.backfills = new TN, this.claimed = new TN, this.announced = new Set, this.snapshot = this.buildSnapshot(RN())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
      onUnlock(NN) {
        return this.unlocks.subscribe(NN)
      }
      onBackfill(NN) {
        return this.backfills.subscribe(NN)
      }
      onClaimed(NN) {
        return this.claimed.subscribe(NN)
      }
      setRequestSender(NN) {
        const nN = this.sender;
        return this.sender = NN, nN
      }
      applyServerMessage(NN) {
        const nN = (0, uN.g)(NN);
        nN && this.apply(nN)
      }
      setShowcase(NN) {
        return NN.length <= KN.h && new Set(NN).size === NN.length && NN.every((NN => Object.hasOwn(this.snapshot.unlocks, NN) && null !== this.snapshot.shown.getDefinition(NN))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...NN]
        }, {
          ...this.snapshot,
          showcase: [...NN]
        })
      }
      claim(NN) {
        const nN = [...new Set(NN)].filter((NN => this.snapshot.claimable.includes(NN)));
        let eN = !1;
        for (let tN = 0; tN < nN.length; tN += uN.c) {
          const NN = nN.slice(tN, tN + uN.c);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: NN
            }, this.withClaimed(NN))) break;
          eN = !0
        }
        return eN
      }
      claimAll(NN) {
        const nN = this.snapshot.claimable.filter((nN => {
          var eN;
          return null === NN || (null === (eN = (0, HN.l)(nN)) || void 0 === eN ? void 0 : eN.scope) === NN
        }));
        return nN.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: NN
        }, this.withClaimed(nN))
      }
      sendShown(NN, nN) {
        const eN = this.snapshot;
        return this.snapshot = nN, this.notify(), !!this.sender.send(NN) || (this.snapshot === nN && (this.snapshot = eN, this.notify()), !1)
      }
      apply(NN) {
        switch (NN.achKind) {
          case "snapshot":
            return void this.applySnapshot(NN);
          case "unlock":
            return void this.applyUnlock(NN);
          case "claimed": {
            const nN = (0, rN.c)(NN);
            return this.markClaimed(nN.keys), this.claimed.emit(nN), void ON.k.dr("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...NN.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const nN of NN.achKeys) this.announced.add(nN);
            return void this.backfills.emit({
              scope: NN.achScope,
              keys: NN.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(NN.achShown)
        }
      }
      applyShown(NN) {
        const nN = !NN;
        if (nN !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), nN)
            for (const NN of [this.unlocks, this.backfills, this.claimed]) NN.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...RN(),
            ...nN ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(NN) {
        var nN;
        const eN = NN.achCreatorSet;
        for (const tN of this.announced) Object.hasOwn(NN.achUnlocks, tN) || this.announced.delete(tN);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (nN = NN.achReleasedScopes) && void 0 !== nN ? nN : [],
          scopes: NN.achScopes,
          rewardScopes: NN.achRewardScopes,
          unlocks: XN(NN.achUnlocks),
          claims: XN(NN.achClaims),
          counters: XN(NN.achCounters),
          companions: XN(NN.achCompanions),
          showcase: NN.achShowcase,
          creatorGames: NN.achCreatorGames.map((NN => {
            let {
              achScope: nN,
              achGameName: eN,
              achPlayedAt: tN
            } = NN;
            return {
              scope: nN,
              name: eN,
              playedAt: tN
            }
          })),
          creatorSet: eN && {
            game: {
              scope: eN.achScope,
              name: eN.achGameName
            },
            achievements: eN.achAchievements.map((NN => {
              let {
                achId: nN,
                achTitle: eN,
                achDescription: tN,
                achTarget: ON
              } = NN;
              return {
                id: nN,
                title: eN,
                description: tN,
                ...null === ON ? {} : {
                  target: ON
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(NN) {
        const {
          achKey: nN
        } = NN;
        if (this.announced.has(nN)) return;
        this.announced.add(nN);
        const eN = {
            ...this.snapshot.unlocks,
            [nN]: NN.achUnlockedAt
          },
          tN = (0, FN.e)(this.Jr, nN, this.snapshot.showcase),
          ON = this.withCreatorGameFirst(nN, NN.achUnlockedAt),
          VN = NN.achWith,
          uN = null === VN ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [nN]: VN
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: eN,
          showcase: tN,
          creatorGames: ON,
          companions: uN
        }), this.notify(), this.unlocks.emit({
          key: nN,
          unlockedAt: NN.achUnlockedAt,
          companion: VN
        })
      }
      markClaimed(NN) {
        const nN = this.withClaimed(NN);
        nN !== this.snapshot && (this.snapshot = nN, this.notify())
      }
      withClaimed(NN) {
        const nN = NN.filter((NN => !Object.hasOwn(this.snapshot.claims, NN)));
        if (0 === nN.length) return this.snapshot;
        const eN = Math.floor(Date.now() / 1e3),
          tN = XN(this.snapshot.claims);
        for (const ON of nN) tN[ON] = eN;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: tN
        })
      }
      withCreatorGameFirst(NN, nN) {
        var eN;
        const {
          creatorGames: tN,
          creatorSet: ON
        } = this.snapshot, VN = null === (eN = (0, HN.l)(NN)) || void 0 === eN ? void 0 : eN.scope;
        if (!ON || VN !== ON.game.scope) return tN;
        const uN = tN.filter((NN => NN.scope !== VN));
        return [{
          scope: VN,
          name: ON.game.name,
          playedAt: nN
        }, ...uN].slice(0, KN.o)
      }
      buildSnapshot(NN) {
        return (0, dN.e)(NN, this.Jr)
      }
      notify() {
        for (const NN of this.listeners) NN()
      }
    }

    function RN() {
      return {
        hasRecord: !1,
        releasedScopes: fN.e.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, tN.g)(),
        claims: (0, tN.g)(),
        counters: (0, tN.g)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, tN.g)()
      }
    }

    function XN(NN) {
      const nN = (0, tN.g)();
      for (const eN in NN) nN[eN] = NN[eN];
      return nN
    }
    const YN = new hN(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, jN.b.subscribe("connectedGameChanged", (() => {
          (0, BN.b)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(NN) {
        if (null === (0, BN.b)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, BN.b)().websocketUrl), this.queued.push(NN);
        try {
          this.flush()
        } catch (nN) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", nN), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const NN = Date.now();
        for (; this.sentAtMs.length > 0 && NN - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const nN = this.queued.shift();
          LN.gameBridge.send("achievementRequest", nN), this.sentAtMs.push(NN)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (NN) {
            this.dropQueued(), console.warn("Dropped achievement requests", NN)
          }
        }), this.sentAtMs[0] + 1e4 - NN))
      }
    })
  },
  45665: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => fN,
      h: () => HN,
      i: () => FN
    });
    var tN = eN(40235),
      ON = eN(4192),
      VN = eN(4177),
      uN = eN(4183);

    function KN(NN) {
      return (0, ON.d)() || tN.k.includes(NN)
    }

    function HN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, ON.d)() || (0, tN.g)(NN, nN, eN)
    }

    function FN(NN, nN) {
      return nN === uN.bb || (0, VN.j)(nN) || ("all" === NN || NN.includes(nN)) && KN(nN)
    }
    const fN = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, ON.d)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(fN)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  45656: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => jN
    });
    var tN = eN(145),
      ON = eN(45665),
      VN = eN(4177),
      uN = eN(40229),
      KN = eN(4183);

    function HN(NN) {
      return (0, KN.ab)(NN, Number.POSITIVE_INFINITY)
    }

    function FN(NN) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HN(NN)).reduce(((nN, eN) => nN + (0, KN.$)(NN.achievements[eN])), 0)
    }

    function fN(NN, nN, eN) {
      return HN(NN).filter((tN => {
        const ON = NN.achievements[tN].progress;
        return (null === ON || void 0 === ON ? void 0 : ON.counter) === nN && ON.target > eN
      }))
    }

    function rN(NN) {
      const nN = nN => (0, ON.h)(NN.scope, nN),
        eN = nN => (0, ON.h)(NN.scope, nN, "counter");
      return Object.keys(NN.achievements).every(nN) && Object.keys(NN.counters).every(eN) ? NN : {
        ...NN,
        achievements: (0, tN.k)(NN.achievements, nN),
        counters: (0, tN.k)(NN.counters, eN)
      }
    }
    class dN {
      constructor(NN, nN) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = NN => (0, VN.j)(NN) || null !== this.shown.getAchievementSet(NN), this.isKeyShown = NN => {
          var nN;
          const eN = null === (nN = (0, VN.l)(NN)) || void 0 === nN ? void 0 : nN.scope;
          return void 0 !== eN && ((0, VN.j)(eN) || null !== this.shown.getDefinition(NN))
        }, this.isCounterShown = NN => {
          const nN = (0, VN.l)(NN);
          if (!nN) return !1;
          if ((0, VN.j)(nN.scope)) return !0;
          const eN = this.shown.getAchievementSet(nN.scope);
          return null !== eN && Object.hasOwn(eN.counters, nN.name)
        };
        const eN = NN.sets.filter((eN => eN !== NN.globalSet && (0, ON.i)(nN, eN.scope))).map(rN),
          tN = function(NN, nN) {
            const eN = nN.reduce(((NN, nN) => NN + HN(nN).length), 0),
              tN = nN.filter((NN => HN(NN).length > 0)).length,
              ON = [...fN(NN, "achievements_unlocked", eN), ...fN(NN, "games_mastered", tN)],
              VN = HN(NN).flatMap((nN => {
                const eN = NN.achievements[nN].progress;
                return "achievement_xp" === (null === eN || void 0 === eN ? void 0 : eN.counter) ? [{
                  id: nN,
                  target: eN.target
                }] : []
              })).sort(((NN, nN) => NN.target - nN.target)),
              uN = HN(NN).filter((NN => !ON.includes(NN) && !VN.some((nN => nN.id === NN))));
            let rN = FN(NN, uN) + nN.reduce(((NN, nN) => NN + FN(nN)), 0),
              dN = 0;
            for (; dN < VN.length && VN[dN].target <= rN;) rN += (0, KN.$)(NN.achievements[VN[dN].id]), dN++;
            if (ON.push(...VN.slice(dN).map((NN => NN.id))), 0 === ON.length) return NN;
            const LN = {
              ...NN.achievements
            };
            for (const KN of ON) delete LN[KN];
            return {
              ...NN,
              achievements: LN
            }
          }(rN(NN.globalSet), eN),
          dN = [tN, ...eN],
          LN = dN.length === NN.sets.length && dN.every((nN => NN.sets.includes(nN)));
        this.shown = LN ? NN : new uN.b(dN), this.scopes = dN.map((NN => {
          let {
            scope: nN
          } = NN;
          return nN
        }))
      }
    }
    const LN = new WeakMap,
      BN = 16;

    function jN(NN, nN) {
      const eN = "all" === nN ? "*" : [...nN].sort().join(",");
      let tN = LN.get(NN);
      tN || (tN = new Map, LN.set(NN, tN));
      let ON = tN.get(eN);
      return ON || (tN.size >= BN && tN.clear(), ON = new dN(NN, nN), tN.set(eN, ON)), ON
    }
  },
  45668: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN
    });
    var tN = eN(4177),
      ON = eN(4183);

    function VN(NN, nN) {
      var eN, VN;
      const uN = (0, tN.l)(nN),
        KN = uN && NN.getAchievementSet(uN.scope),
        HN = null === (eN = NN.getDefinition(nN)) || void 0 === eN || null === (VN = eN.progress) || void 0 === VN ? void 0 : VN.counter;
      return KN && void 0 !== HN ? (0, ON.W)(KN, HN).map((NN => (0, tN.h)(KN.scope, NN))) : []
    }

    function uN(NN, nN, eN) {
      const tN = NN.indexOf(nN);
      return tN >= 0 && tN < NN.indexOf(eN) ? eN : nN
    }

    function KN(NN, nN, eN) {
      const tN = VN(NN, nN),
        ON = eN.map((NN => uN(tN, NN, nN)));
      return [...new Set(ON)]
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);