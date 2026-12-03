export const id = 337;
export const ids = [337];
export const modules = {
  44513: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      g: () => eI,
      j: () => QI
    });
    var WI = sI(39407);

    function QI(II) {
      const RI = new Map;
      for (const WI of II) {
        var sI;
        if (WI) RI.set(WI.currency, (null !== (sI = RI.get(WI.currency)) && void 0 !== sI ? sI : 0) + WI.amount)
      }
      return [...RI].map((II => {
        let [RI, sI] = II;
        return {
          currency: RI,
          amount: sI
        }
      }))
    }

    function TI(II) {
      let RI = 0;
      for (const sI of II.achClaims) RI += sI.achXp;
      return {
        keys: II.achClaims.map((II => {
          let {
            achKey: RI
          } = II;
          return RI
        })),
        xp: RI,
        rewards: QI(II.achClaims.map((II => {
          let {
            achReward: RI
          } = II;
          return RI && {
            currency: RI.achCurrency,
            amount: RI.achAmount
          }
        }))),
        newLevel: WI.d ? II.achNewLevel : null
      }
    }

    function eI(II, RI) {
      const sI = [II.newLevel, RI.newLevel].filter((II => null !== II));
      return {
        keys: [...II.keys, ...RI.keys],
        xp: II.xp + RI.xp,
        rewards: QI([...II.rewards, ...RI.rewards]),
        newLevel: 0 === sI.length ? null : Math.max(...sI)
      }
    }
  },
  44521: (II, RI, sI) => {
    sI.d(RI, {
      b: () => JI
    });
    var WI = sI(39371),
      QI = sI(39360),
      TI = sI(39369),
      eI = sI(39382),
      gI = sI(44526),
      MI = sI(36703),
      OI = sI(39407),
      lI = sI(44543),
      AI = sI(39390);
    class cI {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gI.b)(RI, "all");
        this.record = II, this.JA = RI, this.isScopeUnlockable = sI, this.releaseNow = WI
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
      isClaimable(II) {
        return this.isUnlocked(II) && !this.isClaimed(II) && null !== this.JA.getDefinition(II) && this.release.isKeyShown(II)
      }
      getClaimableKeys() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((RI => {
          var sI;
          return this.isClaimable(RI) && (null === II || (null === (sI = (0, WI.m)(RI)) || void 0 === sI ? void 0 : sI.scope) === II)
        })).sort(((II, RI) => this.record.unlocks[II] - this.record.unlocks[RI]))
      }
      getCounter(II, RI) {
        var sI;
        return II === QI.ab && QI.A.includes(RI) ? this.getDerivedCounters()[RI] : null !== (sI = this.record.counters[(0, WI.g)(II, RI)]) && void 0 !== sI ? sI : 0
      }
      getDerivedCounters() {
        const {
          shown: II
        } = this.release;
        let RI = 0;
        for (const WI in this.record.unlocks) !WI.startsWith(`${QI.ab}/`) && II.getDefinition(WI) && RI++;
        const sI = II.sets.filter((RI => RI !== II.globalSet && this.isSetMastered(RI))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: RI,
          achievement_xp: this.getAchievementXp(),
          games_mastered: sI
        }
      }
      getShownDerivedCounters() {
        const II = this.getDerivedCounters(),
          RI = {};
        for (const sI of QI.A) {
          const TI = (0, WI.g)(QI.ab, sI);
          this.release.isCounterShown(TI) && (RI[TI] = II[sI])
        }
        return RI
      }
      getAchievementXp() {
        let II = 0;
        for (const RI in this.record.claims) {
          const sI = this.JA.getDefinition(RI);
          sI && this.isUnlocked(RI) && (II += (0, QI.Z)(sI))
        }
        return II
      }
      getPlayXp() {
        var II;
        return Math.floor(null !== (II = this.record.counters[WI.d]) && void 0 !== II ? II : 0) * MI.c
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, OI.k)(this.getXp())
      }
      isSetMastered(II) {
        const RI = (0, QI.$)(II);
        return RI.length > 0 && RI.every((RI => this.isUnlocked((0, WI.g)(II.scope, RI))))
      }
      applyIncrement(II, RI, sI, WI) {
        const QI = this.addToSum(II, RI, sI);
        return QI ? this.unlockReachedTargets(QI, RI, WI) : []
      }
      addWithoutUnlocking(II, RI, sI) {
        this.addToSum(II, RI, sI)
      }
      applyMax(II, RI, sI, WI) {
        return this.raiseCounter(this.getStoredCounterSet(II, RI, "max"), II, RI, sI, WI)
      }
      seedCounter(II, RI, sI, WI) {
        var QI;
        return this.raiseCounter(null !== (QI = this.getStoredCounterSet(II, RI, "sum")) && void 0 !== QI ? QI : this.getStoredCounterSet(II, RI, "max"), II, RI, sI, WI)
      }
      raiseCounter(II, RI, sI, QI, TI) {
        var eI;
        if (!II || !(Number.isSafeInteger(QI) && QI >= 0)) return console.warn(`Ignored achievement counter ${RI}/${sI} raised to ${QI}`), [];
        const gI = (0, WI.g)(RI, sI);
        return QI <= (null !== (eI = this.record.counters[gI]) && void 0 !== eI ? eI : 0) ? [] : (this.record.counters[gI] = QI, this.unlockReachedTargets(II, sI, TI))
      }
      unlock(II, RI, sI) {
        return this.unlockWithoutMeta(II, RI, sI) ? [(0, WI.g)(II, RI), ...this.evaluateDerivedUnlocks(sI)] : []
      }
      unlockWithoutMeta(II, RI, sI) {
        const QI = (0, WI.g)(II, RI),
          TI = this.JA.getDefinition(QI);
        return !TI || TI.progress || TI.retired ? (console.warn(`Ignored direct unlock of achievement ${QI}`), !1) : !(this.isUnlocked(QI) || !this.isScopeUnlockable(II)) && (this.record.unlocks[QI] = sI, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: II
        } = this.record, RI = AI.b.filter((RI => this.isUnlocked(RI) && !II.includes(RI)));
        return this.record.announcedOutOfGame = (0, eI.i)([...II, ...RI]), RI
      }
      markModePlayed(II, RI) {
        const sI = this.JA.getModeKey(II);
        return !this.record.modesPlayed.includes(sI) && this.record.modesPlayed.length < eI.d && this.record.modesPlayed.push(sI), this.evaluateDerivedUnlocks(RI)
      }
      evaluateDerivedUnlocks(II) {
        const RI = this.release.shown.globalSet,
          sI = [];
        let WI;
        do {
          WI = sI.length;
          const TI = this.getDerivedCounters();
          for (const WI of QI.A) Object.hasOwn(RI.counters, WI) && sI.push(...this.unlockTargetsAt(RI, WI, TI[WI], II))
        } while (sI.length > WI);
        return sI
      }
      getUnlockSteps(II) {
        return II.map((II => {
          const RI = this.JA.getDefinition(II);
          return {
            key: II,
            unlockedAt: this.record.unlocks[II],
            xp: RI ? (0, QI.Z)(RI) : 0
          }
        }))
      }
      claimWithoutMeta(II, RI) {
        const sI = (0, WI.m)(II);
        return !!(sI && this.isClaimable(II) && this.isScopeUnlockable(sI.scope)) && (this.record.claims[II] = RI, !0)
      }
      getClaimSteps(II) {
        const RI = II.map((II => {
          const RI = this.JA.getDefinition(II);
          return RI ? (0, QI.Z)(RI) : 0
        }));
        let sI = this.getXp();
        for (const QI of RI) sI -= QI;
        let WI = (0, OI.k)(sI).level;
        return II.map(((II, QI) => {
          sI += RI[QI];
          const TI = (0, OI.k)(sI).level,
            eI = {
              key: II,
              xp: RI[QI],
              newLevel: TI > WI ? TI : null
            };
          return WI = TI, eI
        }))
      }
      setShowcase(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const sI = II.length <= eI.e && new Set(II).size === II.length && II.every((II => this.isUnlocked(II) && null !== this.JA.getDefinition(II) && this.release.isKeyShown(II)));
        return sI && (this.record.showcase = [...II], this.record.showcaseChosenAt = Math.max(RI, this.record.showcaseChosenAt + 1)), sI
      }
      unlockStoredTargets(II, RI) {
        const sI = this.JA.getAchievementSet(II);
        return sI ? Object.keys(sI.counters).flatMap((II => "derived" === (0, QI.H)(sI, II) ? [] : this.unlockReachedTargets(sI, II, RI))) : []
      }
      getStoredCounterSet(II, RI, sI) {
        const WI = this.JA.getAchievementSet(II);
        return WI && Object.hasOwn(WI.counters, RI) && (0, QI.H)(WI, RI) === sI ? WI : null
      }
      addToSum(II, RI, sI) {
        var QI;
        const TI = this.getStoredCounterSet(II, RI, "sum");
        if (!TI || !(Number.isSafeInteger(sI) && sI > 0)) return console.warn(`Ignored achievement increment of ${II}/${RI} by ${sI}`), null;
        const eI = (0, WI.g)(II, RI);
        return this.record.counters[eI] = (null !== (QI = this.record.counters[eI]) && void 0 !== QI ? QI : 0) + sI, TI
      }
      unlockReachedTargets(II, RI, sI) {
        const QI = this.unlockTargetsAt(II, RI, this.record.counters[(0, WI.g)(II.scope, RI)], sI);
        return QI.length > 0 ? [...QI, ...this.evaluateDerivedUnlocks(sI)] : []
      }
      unlockTargetsAt(II, RI, sI, TI) {
        const eI = [];
        if (!this.isScopeUnlockable(II.scope)) return eI;
        for (const gI of (0, QI.O)(II, RI)) {
          const RI = (0, WI.g)(II.scope, gI),
            QI = II.achievements[gI];
          !QI.retired && !this.isUnlocked(RI) && sI >= QI.progress.target && (this.record.unlocks[RI] = TI, this.record.showcase = (0, lI.d)(this.JA, RI, this.record.showcase), eI.push(RI))
        }
        return eI
      }
    }
    const zI = (0, WI.g)(QI.ab, "modes_played");

    function JI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TI.i;
      const sI = {
          ...(0, eI.f)(),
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
        WI = (0, gI.b)(RI, II.releasedScopes),
        QI = new cI(sI, RI, void 0, WI),
        MI = {
          ...II.counters
        };
      for (const [TI, eI] of Object.entries(QI.getShownDerivedCounters())) TI !== zI && (MI[TI] = eI);
      const OI = QI.getClaimableKeys();
      return {
        hasRecord: II.hasRecord,
        releasedScopes: II.releasedScopes,
        shown: WI.shown,
        scopes: [...II.scopes],
        rewardScopes: [...II.rewardScopes],
        unlocks: II.unlocks,
        claims: II.claims,
        counters: MI,
        xp: QI.getXp(),
        level: QI.getLevel(),
        unclaimed: OI,
        claimable: OI.filter((sI => RI.isClaimableIn(sI, II.rewardScopes))),
        showcase: WI.shown.getKnownKeys(II.showcase),
        creatorGames: II.creatorGames,
        creatorSet: II.creatorSet,
        companions: II.companions,
        ...!0 === II.hidden && {
          hidden: !0
        }
      }
    }
  },
  44506: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      AchievementClientState: () => wI,
      achievementClientState: () => bI
    });
    var WI = sI(252),
      QI = sI(35),
      TI = sI(39369),
      eI = sI(39967),
      gI = sI(39382),
      MI = sI(39371),
      OI = sI(44543),
      lI = sI(44534),
      AI = sI(44513),
      cI = sI(44521),
      zI = sI(2452),
      JI = sI(1686),
      qI = sI(1692);
    class XI {
      constructor() {
        this.listeners = new Set, this.GO = []
      }
      subscribe(II) {
        return this.listeners.add(II), this.GO.length > 0 && queueMicrotask((() => {
          const II = this.GO;
          this.GO = [];
          for (const RI of II) this.tell(RI)
        })), () => {
          this.listeners.delete(II)
        }
      }
      emit(II) {
        0 === this.listeners.size ? this.GO.push(II) : this.tell(II)
      }
      dropHeld() {
        this.GO = []
      }
      tell(II) {
        for (const RI of this.listeners) RI(II)
      }
    }
    class wI {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TI.i;
        this.sender = II, this.JA = RI, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new XI, this.backfills = new XI, this.claimed = new XI, this.announced = new Set, this.snapshot = this.buildSnapshot(EI())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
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
        const RI = this.sender;
        return this.sender = II, RI
      }
      applyServerMessage(II) {
        const RI = (0, eI.j)(II);
        RI && this.apply(RI)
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
        const RI = [...new Set(II)].filter((II => this.snapshot.claimable.includes(II)));
        let sI = !1;
        for (let WI = 0; WI < RI.length; WI += eI.e) {
          const II = RI.slice(WI, WI + eI.e);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: II
            }, this.withClaimed(II))) break;
          sI = !0
        }
        return sI
      }
      claimAll(II) {
        const RI = this.snapshot.claimable.filter((RI => {
          var sI;
          return null === II || (null === (sI = (0, MI.m)(RI)) || void 0 === sI ? void 0 : sI.scope) === II
        }));
        return RI.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: II
        }, this.withClaimed(RI))
      }
      sendShown(II, RI) {
        const sI = this.snapshot;
        return this.snapshot = RI, this.notify(), !!this.sender.send(II) || (this.snapshot === RI && (this.snapshot = sI, this.notify()), !1)
      }
      apply(II) {
        switch (II.achKind) {
          case "snapshot":
            return void this.applySnapshot(II);
          case "unlock":
            return void this.applyUnlock(II);
          case "claimed": {
            const RI = (0, AI.d)(II);
            return this.markClaimed(RI.keys), this.claimed.emit(RI), void QI.m.QA("achievementsClaimed")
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
            for (const RI of II.achKeys) this.announced.add(RI);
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
        const RI = !II;
        if (RI !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), RI)
            for (const II of [this.unlocks, this.backfills, this.claimed]) II.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...EI(),
            ...RI ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(II) {
        var RI;
        const sI = II.achCreatorSet;
        for (const WI of this.announced) Object.hasOwn(II.achUnlocks, WI) || this.announced.delete(WI);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (RI = II.achReleasedScopes) && void 0 !== RI ? RI : [],
          scopes: II.achScopes,
          rewardScopes: II.achRewardScopes,
          unlocks: kI(II.achUnlocks),
          claims: kI(II.achClaims),
          counters: kI(II.achCounters),
          companions: kI(II.achCompanions),
          showcase: II.achShowcase,
          creatorGames: II.achCreatorGames.map((II => {
            let {
              achScope: RI,
              achGameName: sI,
              achPlayedAt: WI
            } = II;
            return {
              scope: RI,
              name: sI,
              playedAt: WI
            }
          })),
          creatorSet: sI && {
            game: {
              scope: sI.achScope,
              name: sI.achGameName
            },
            achievements: sI.achAchievements.map((II => {
              let {
                achId: RI,
                achTitle: sI,
                achDescription: WI,
                achTarget: QI
              } = II;
              return {
                id: RI,
                title: sI,
                description: WI,
                ...null === QI ? {} : {
                  target: QI
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(II) {
        const {
          achKey: RI
        } = II;
        if (this.announced.has(RI)) return;
        this.announced.add(RI);
        const sI = {
            ...this.snapshot.unlocks,
            [RI]: II.achUnlockedAt
          },
          WI = (0, OI.d)(this.JA, RI, this.snapshot.showcase),
          QI = this.withCreatorGameFirst(RI, II.achUnlockedAt),
          TI = II.achWith,
          eI = null === TI ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [RI]: TI
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: sI,
          showcase: WI,
          creatorGames: QI,
          companions: eI
        }), this.notify(), this.unlocks.emit({
          key: RI,
          unlockedAt: II.achUnlockedAt,
          companion: TI
        })
      }
      markClaimed(II) {
        const RI = this.withClaimed(II);
        RI !== this.snapshot && (this.snapshot = RI, this.notify())
      }
      withClaimed(II) {
        const RI = II.filter((II => !Object.hasOwn(this.snapshot.claims, II)));
        if (0 === RI.length) return this.snapshot;
        const sI = Math.floor(Date.now() / 1e3),
          WI = kI(this.snapshot.claims);
        for (const QI of RI) WI[QI] = sI;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: WI
        })
      }
      withCreatorGameFirst(II, RI) {
        var sI;
        const {
          creatorGames: WI,
          creatorSet: QI
        } = this.snapshot, TI = null === (sI = (0, MI.m)(II)) || void 0 === sI ? void 0 : sI.scope;
        if (!QI || TI !== QI.game.scope) return WI;
        const eI = WI.filter((II => II.scope !== TI));
        return [{
          scope: TI,
          name: QI.game.name,
          playedAt: RI
        }, ...eI].slice(0, gI.h)
      }
      buildSnapshot(II) {
        return (0, cI.b)(II, this.JA)
      }
      notify() {
        for (const II of this.listeners) II()
      }
    }

    function EI() {
      return {
        hasRecord: !1,
        releasedScopes: lI.c.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, WI.f)(),
        claims: (0, WI.f)(),
        counters: (0, WI.f)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, WI.f)()
      }
    }

    function kI(II) {
      const RI = (0, WI.f)();
      for (const sI in II) RI[sI] = II[sI];
      return RI
    }
    const bI = new wI(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, qI.b.subscribe("connectedGameChanged", (() => {
          (0, JI.b)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(II) {
        if (null === (0, JI.b)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, JI.b)().websocketUrl), this.queued.push(II);
        try {
          this.flush()
        } catch (RI) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", RI), !1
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
          const RI = this.queued.shift();
          zI.gameBridge.send("achievementRequest", RI), this.sentAtMs.push(II)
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
  44534: (II, RI, sI) => {
    sI.d(RI, {
      c: () => lI,
      d: () => MI,
      h: () => OI
    });
    var WI = sI(39367),
      QI = sI(3999),
      TI = sI(39371),
      eI = sI(39360);

    function gI(II) {
      return (0, QI.g)() || WI.k.includes(II)
    }

    function MI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, QI.g)() || (0, WI.g)(II, RI, sI)
    }

    function OI(II, RI) {
      return RI === eI.ab || (0, TI.i)(RI) || ("all" === II || II.includes(RI)) && gI(RI)
    }
    const lI = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, QI.g)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(lI)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  44526: (II, RI, sI) => {
    sI.d(RI, {
      b: () => JI
    });
    var WI = sI(252),
      QI = sI(44534),
      TI = sI(39371),
      eI = sI(39369),
      gI = sI(39360);

    function MI(II) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, gI.$)(II)).reduce(((RI, sI) => RI + (0, gI.Z)(II.achievements[sI])), 0)
    }

    function OI(II, RI, sI) {
      return (0, gI.$)(II).filter((WI => {
        const QI = II.achievements[WI].progress;
        return (null === QI || void 0 === QI ? void 0 : QI.counter) === RI && QI.target > sI
      }))
    }

    function lI(II) {
      const RI = RI => (0, QI.d)(II.scope, RI),
        sI = RI => (0, QI.d)(II.scope, RI, "counter");
      return Object.keys(II.achievements).every(RI) && Object.keys(II.counters).every(sI) ? II : {
        ...II,
        achievements: (0, WI.i)(II.achievements, RI),
        counters: (0, WI.i)(II.counters, sI)
      }
    }
    class AI {
      constructor(II, RI) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = II => (0, TI.i)(II) || null !== this.shown.getAchievementSet(II), this.isKeyShown = II => {
          var RI;
          const sI = null === (RI = (0, TI.m)(II)) || void 0 === RI ? void 0 : RI.scope;
          return void 0 !== sI && ((0, TI.i)(sI) || null !== this.shown.getDefinition(II))
        }, this.isCounterShown = II => {
          const RI = (0, TI.m)(II);
          if (!RI) return !1;
          if ((0, TI.i)(RI.scope)) return !0;
          const sI = this.shown.getAchievementSet(RI.scope);
          return null !== sI && Object.hasOwn(sI.counters, RI.name)
        };
        const sI = II.sets.filter((sI => sI !== II.globalSet && (0, QI.h)(RI, sI.scope))).map(lI),
          WI = function(II, RI) {
            const sI = RI.reduce(((II, RI) => II + (0, gI.$)(RI).length), 0),
              WI = [...OI(II, "achievements_unlocked", sI), ...OI(II, "games_mastered", RI.length)],
              QI = (0, gI.$)(II).flatMap((RI => {
                const sI = II.achievements[RI].progress;
                return "achievement_xp" === (null === sI || void 0 === sI ? void 0 : sI.counter) ? [{
                  id: RI,
                  target: sI.target
                }] : []
              })).sort(((II, RI) => II.target - RI.target)),
              TI = (0, gI.$)(II).filter((II => !WI.includes(II) && !QI.some((RI => RI.id === II))));
            let eI = MI(II, TI) + RI.reduce(((II, RI) => II + MI(RI)), 0),
              lI = 0;
            for (; lI < QI.length && QI[lI].target <= eI;) eI += (0, gI.Z)(II.achievements[QI[lI].id]), lI++;
            if (WI.push(...QI.slice(lI).map((II => II.id))), 0 === WI.length) return II;
            const AI = {
              ...II.achievements
            };
            for (const gI of WI) delete AI[gI];
            return {
              ...II,
              achievements: AI
            }
          }(lI(II.globalSet), sI),
          AI = [WI, ...sI],
          cI = AI.length === II.sets.length && AI.every((RI => II.sets.includes(RI)));
        this.shown = cI ? II : new eI.e(AI), this.scopes = AI.map((II => {
          let {
            scope: RI
          } = II;
          return RI
        }))
      }
    }
    const cI = new WeakMap,
      zI = 16;

    function JI(II, RI) {
      const sI = "all" === RI ? "*" : [...RI].sort().join(",");
      let WI = cI.get(II);
      WI || (WI = new Map, cI.set(II, WI));
      let QI = WI.get(sI);
      return QI || (WI.size >= zI && WI.clear(), QI = new AI(II, RI), WI.set(sI, QI)), QI
    }
  },
  44543: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI
    });
    var WI = sI(39371),
      QI = sI(39360);

    function TI(II, RI) {
      var sI, TI;
      const eI = (0, WI.m)(RI),
        gI = eI && II.getAchievementSet(eI.scope),
        MI = null === (sI = II.getDefinition(RI)) || void 0 === sI || null === (TI = sI.progress) || void 0 === TI ? void 0 : TI.counter;
      return gI && void 0 !== MI ? (0, QI.W)(gI, MI).map((II => (0, WI.g)(gI.scope, II))) : []
    }

    function eI(II, RI, sI) {
      const WI = II.indexOf(RI);
      return WI >= 0 && WI < II.indexOf(sI) ? sI : RI
    }

    function gI(II, RI, sI) {
      const WI = TI(II, RI),
        QI = sI.map((II => eI(WI, II, RI)));
      return [...new Set(QI)]
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);