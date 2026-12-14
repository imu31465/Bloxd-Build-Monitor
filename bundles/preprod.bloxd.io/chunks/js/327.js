export const id = 327;
export const ids = [327];
export const modules = {
  42255: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => rT,
      e: () => xT,
      g: () => yT
    });
    var dT = NT(40076);

    function yT(TT) {
      const wT = new Map;
      for (const dT of TT) {
        var NT;
        if (dT) wT.set(dT.currency, (null !== (NT = wT.get(dT.currency)) && void 0 !== NT ? NT : 0) + dT.amount)
      }
      return [...wT].map((TT => {
        let [wT, NT] = TT;
        return {
          currency: wT,
          amount: NT
        }
      }))
    }

    function rT(TT) {
      let wT = 0;
      for (const NT of TT.achClaims) wT += NT.achXp;
      return {
        keys: TT.achClaims.map((TT => {
          let {
            achKey: wT
          } = TT;
          return wT
        })),
        xp: wT,
        rewards: yT(TT.achClaims.map((TT => {
          let {
            achReward: wT
          } = TT;
          return wT && {
            currency: wT.achCurrency,
            amount: wT.achAmount
          }
        }))),
        newLevel: dT.b ? TT.achNewLevel : null
      }
    }

    function xT(TT, wT) {
      const NT = [TT.newLevel, wT.newLevel].filter((TT => null !== TT));
      return {
        keys: [...TT.keys, ...wT.keys],
        xp: TT.xp + wT.xp,
        rewards: yT([...TT.rewards, ...wT.rewards]),
        newLevel: 0 === NT.length ? null : Math.max(...NT)
      }
    }
  },
  42263: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => BT
    });
    var dT = NT(4253),
      yT = NT(4260),
      rT = NT(40043),
      xT = NT(40062),
      YT = NT(42266),
      GT = NT(37467),
      oT = NT(40076),
      VT = NT(42276),
      hT = NT(4244);
    class mT {
      constructor(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, YT.e)(wT, "all");
        this.record = TT, this.Ph = wT, this.isScopeUnlockable = NT, this.releaseNow = dT
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(TT) {
        return Object.hasOwn(this.record.unlocks, TT)
      }
      isClaimed(TT) {
        return Object.hasOwn(this.record.claims, TT)
      }
      isClaimable(TT) {
        return this.isUnlocked(TT) && !this.isClaimed(TT) && null !== this.Ph.getDefinition(TT) && this.release.isKeyShown(TT)
      }
      getClaimableKeys() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((wT => {
          var NT;
          return this.isClaimable(wT) && (null === TT || (null === (NT = (0, dT.l)(wT)) || void 0 === NT ? void 0 : NT.scope) === TT)
        })).sort(((TT, wT) => this.record.unlocks[TT] - this.record.unlocks[wT]))
      }
      getCounter(TT, wT) {
        var NT;
        return TT === yT.cb && yT.A.includes(wT) ? this.getDerivedCounters()[wT] : null !== (NT = this.record.counters[(0, dT.f)(TT, wT)]) && void 0 !== NT ? NT : 0
      }
      getDerivedCounters() {
        const {
          shown: TT
        } = this.release;
        let wT = 0;
        for (const dT in this.record.unlocks) !dT.startsWith(`${yT.cb}/`) && TT.getDefinition(dT) && wT++;
        const NT = TT.sets.filter((wT => wT !== TT.globalSet && this.isSetMastered(wT))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: wT,
          achievement_xp: this.getAchievementXp(),
          games_mastered: NT
        }
      }
      getShownDerivedCounters() {
        const TT = this.getDerivedCounters(),
          wT = {};
        for (const NT of yT.A) {
          const rT = (0, dT.f)(yT.cb, NT);
          this.release.isCounterShown(rT) && (wT[rT] = TT[NT])
        }
        return wT
      }
      getAchievementXp() {
        let TT = 0;
        for (const wT in this.record.claims) {
          const NT = this.Ph.getDefinition(wT);
          NT && this.isUnlocked(wT) && (TT += (0, yT.Y)(NT))
        }
        return TT
      }
      getPlayXp() {
        var TT;
        return Math.floor(null !== (TT = this.record.counters[dT.e]) && void 0 !== TT ? TT : 0) * GT.d
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, oT.h)(this.getXp())
      }
      isSetMastered(TT) {
        const wT = (0, yT.ab)(TT);
        return (0, yT.ab)(TT, Number.POSITIVE_INFINITY).length > 0 && wT.length > 0 && wT.every((wT => this.isUnlocked((0, dT.f)(TT.scope, wT))))
      }
      applyIncrement(TT, wT, NT, dT) {
        const yT = this.addToSum(TT, wT, NT);
        return yT ? this.unlockReachedTargets(yT, wT, dT) : []
      }
      unlockCounterTargets(TT, wT, NT) {
        const dT = this.getStoredCounterSet(TT, wT, "sum");
        return dT ? this.unlockReachedTargets(dT, wT, NT) : []
      }
      applyMax(TT, wT, NT, dT) {
        return this.raiseCounter(this.getStoredCounterSet(TT, wT, "max"), TT, wT, NT, dT)
      }
      seedCounter(TT, wT, NT, dT) {
        var yT;
        return this.raiseCounter(null !== (yT = this.getStoredCounterSet(TT, wT, "sum")) && void 0 !== yT ? yT : this.getStoredCounterSet(TT, wT, "max"), TT, wT, NT, dT)
      }
      raiseCounter(TT, wT, NT, yT, rT) {
        var xT;
        if (!TT || !(Number.isSafeInteger(yT) && yT >= 0)) return console.warn(`Ignored achievement counter ${wT}/${NT} raised to ${yT}`), [];
        const YT = (0, dT.f)(wT, NT);
        return yT <= (null !== (xT = this.record.counters[YT]) && void 0 !== xT ? xT : 0) ? [] : (this.record.counters[YT] = yT, this.unlockReachedTargets(TT, NT, rT))
      }
      unlock(TT, wT, NT) {
        return this.unlockWithoutMeta(TT, wT, NT) ? [(0, dT.f)(TT, wT), ...this.evaluateDerivedUnlocks(NT)] : []
      }
      unlockWithoutMeta(TT, wT, NT) {
        const rT = (0, dT.f)(TT, wT),
          xT = this.Ph.getDefinition(rT);
        return !xT || xT.progress || (0, yT.fb)(xT, 1e3 * NT) ? (console.warn(`Ignored direct unlock of achievement ${rT}`), !1) : !(this.isUnlocked(rT) || !this.isScopeUnlockable(TT)) && (this.record.unlocks[rT] = NT, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: TT
        } = this.record, wT = hT.c.filter((wT => this.isUnlocked(wT) && !TT.includes(wT)));
        return this.record.announcedOutOfGame = (0, xT.n)([...TT, ...wT]), wT
      }
      markModePlayed(TT, wT) {
        const NT = this.Ph.getModeKey(TT);
        return !this.record.modesPlayed.includes(NT) && this.record.modesPlayed.length < xT.d && this.record.modesPlayed.push(NT), this.evaluateDerivedUnlocks(wT)
      }
      evaluateDerivedUnlocks(TT) {
        const wT = this.release.shown.globalSet,
          NT = [];
        let dT;
        do {
          dT = NT.length;
          const rT = this.getDerivedCounters();
          for (const dT of yT.A) Object.hasOwn(wT.counters, dT) && NT.push(...this.unlockTargetsAt(wT, dT, rT[dT], TT))
        } while (NT.length > dT);
        return NT
      }
      getUnlockSteps(TT) {
        return TT.map((TT => {
          const wT = this.Ph.getDefinition(TT);
          return {
            key: TT,
            unlockedAt: this.record.unlocks[TT],
            xp: wT ? (0, yT.Y)(wT) : 0
          }
        }))
      }
      claimWithoutMeta(TT, wT) {
        const NT = (0, dT.l)(TT);
        return !!(NT && this.isClaimable(TT) && this.isScopeUnlockable(NT.scope)) && (this.record.claims[TT] = wT, !0)
      }
      getClaimSteps(TT) {
        const wT = TT.map((TT => {
          const wT = this.Ph.getDefinition(TT);
          return wT ? (0, yT.Y)(wT) : 0
        }));
        let NT = this.getXp();
        for (const yT of wT) NT -= yT;
        let dT = (0, oT.h)(NT).level;
        return TT.map(((TT, yT) => {
          NT += wT[yT];
          const rT = (0, oT.h)(NT).level,
            xT = {
              key: TT,
              xp: wT[yT],
              newLevel: rT > dT ? rT : null
            };
          return dT = rT, xT
        }))
      }
      setShowcase(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const NT = TT.length <= xT.f && new Set(TT).size === TT.length && TT.every((TT => this.isUnlocked(TT) && null !== this.Ph.getDefinition(TT) && this.release.isKeyShown(TT)));
        return NT && (this.record.showcase = [...TT], this.record.showcaseChosenAt = Math.max(wT, this.record.showcaseChosenAt + 1)), NT
      }
      unlockStoredTargets(TT, wT) {
        const NT = this.Ph.getAchievementSet(TT);
        return NT ? Object.keys(NT.counters).flatMap((TT => "derived" === (0, yT.E)(NT, TT) ? [] : this.unlockReachedTargets(NT, TT, wT))) : []
      }
      getStoredCounterSet(TT, wT, NT) {
        const dT = this.Ph.getAchievementSet(TT);
        return dT && Object.hasOwn(dT.counters, wT) && (0, yT.E)(dT, wT) === NT ? dT : null
      }
      addToSum(TT, wT, NT) {
        var yT;
        const rT = this.getStoredCounterSet(TT, wT, "sum");
        if (!rT || !(Number.isSafeInteger(NT) && NT > 0)) return console.warn(`Ignored achievement increment of ${TT}/${wT} by ${NT}`), null;
        const xT = (0, dT.f)(TT, wT);
        return this.record.counters[xT] = (null !== (yT = this.record.counters[xT]) && void 0 !== yT ? yT : 0) + NT, rT
      }
      unlockReachedTargets(TT, wT, NT) {
        const yT = this.unlockTargetsAt(TT, wT, this.record.counters[(0, dT.f)(TT.scope, wT)], NT);
        return yT.length > 0 ? [...yT, ...this.evaluateDerivedUnlocks(NT)] : []
      }
      unlockTargetsAt(TT, wT, NT, rT) {
        const xT = [];
        if (!this.isScopeUnlockable(TT.scope)) return xT;
        for (const YT of (0, yT.J)(TT, wT)) {
          const wT = (0, dT.f)(TT.scope, YT),
            GT = TT.achievements[YT];
          !(0, yT.fb)(GT, 1e3 * rT) && !this.isUnlocked(wT) && NT >= GT.progress.target && (this.record.unlocks[wT] = rT, this.record.showcase = (0, VT.e)(this.Ph, wT, this.record.showcase), xT.push(wT))
        }
        return xT
      }
    }
    const WT = (0, dT.f)(yT.cb, "modes_played");

    function BT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rT.f;
      const NT = {
          ...(0, xT.h)(),
          unlocks: {
            ...TT.unlocks
          },
          claims: {
            ...TT.claims
          },
          counters: {
            ...TT.counters
          }
        },
        dT = (0, YT.e)(wT, TT.releasedScopes),
        yT = new mT(NT, wT, void 0, dT),
        GT = {
          ...TT.counters
        };
      for (const [rT, xT] of Object.entries(yT.getShownDerivedCounters())) rT !== WT && (GT[rT] = xT);
      const oT = yT.getClaimableKeys();
      return {
        hasRecord: TT.hasRecord,
        releasedScopes: TT.releasedScopes,
        shown: dT.shown,
        scopes: [...TT.scopes],
        rewardScopes: [...TT.rewardScopes],
        unlocks: TT.unlocks,
        claims: TT.claims,
        counters: GT,
        xp: yT.getXp(),
        level: yT.getLevel(),
        unclaimed: oT,
        claimable: oT.filter((NT => wT.isClaimableIn(NT, TT.rewardScopes))),
        showcase: dT.shown.getKnownKeys(TT.showcase),
        creatorGames: TT.creatorGames,
        creatorSet: TT.creatorSet,
        companions: TT.companions,
        ...!0 === TT.hidden && {
          hidden: !0
        }
      }
    }
  },
  42247: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      AchievementClientState: () => ST,
      achievementClientState: () => MT
    });
    var dT = NT(147),
      yT = NT(32),
      rT = NT(40043),
      xT = NT(40623),
      YT = NT(40062),
      GT = NT(4253),
      oT = NT(42276),
      VT = NT(42268),
      hT = NT(42255),
      mT = NT(42263),
      WT = NT(2496),
      BT = NT(1706),
      FT = NT(1715);
    class RT {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(TT) {
        return this.listeners.add(TT), this.held.length > 0 && queueMicrotask((() => {
          const TT = this.held;
          this.held = [];
          for (const wT of TT) this.tell(wT)
        })), () => {
          this.listeners.delete(TT)
        }
      }
      emit(TT) {
        0 === this.listeners.size ? this.held.push(TT) : this.tell(TT)
      }
      dropHeld() {
        this.held = []
      }
      tell(TT) {
        for (const wT of this.listeners) wT(TT)
      }
    }
    class ST {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rT.f;
        this.sender = TT, this.Ph = wT, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new RT, this.backfills = new RT, this.claimed = new RT, this.announced = new Set, this.snapshot = this.buildSnapshot(AT())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
      onUnlock(TT) {
        return this.unlocks.subscribe(TT)
      }
      onBackfill(TT) {
        return this.backfills.subscribe(TT)
      }
      onClaimed(TT) {
        return this.claimed.subscribe(TT)
      }
      setRequestSender(TT) {
        const wT = this.sender;
        return this.sender = TT, wT
      }
      applyServerMessage(TT) {
        const wT = (0, xT.m)(TT);
        wT && this.apply(wT)
      }
      setShowcase(TT) {
        return TT.length <= YT.f && new Set(TT).size === TT.length && TT.every((TT => Object.hasOwn(this.snapshot.unlocks, TT) && null !== this.snapshot.shown.getDefinition(TT))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...TT]
        }, {
          ...this.snapshot,
          showcase: [...TT]
        })
      }
      claim(TT) {
        const wT = [...new Set(TT)].filter((TT => this.snapshot.claimable.includes(TT)));
        let NT = !1;
        for (let dT = 0; dT < wT.length; dT += xT.e) {
          const TT = wT.slice(dT, dT + xT.e);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: TT
            }, this.withClaimed(TT))) break;
          NT = !0
        }
        return NT
      }
      claimAll(TT) {
        const wT = this.snapshot.claimable.filter((wT => {
          var NT;
          return null === TT || (null === (NT = (0, GT.l)(wT)) || void 0 === NT ? void 0 : NT.scope) === TT
        }));
        return wT.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: TT
        }, this.withClaimed(wT))
      }
      sendShown(TT, wT) {
        const NT = this.snapshot;
        return this.snapshot = wT, this.notify(), !!this.sender.send(TT) || (this.snapshot === wT && (this.snapshot = NT, this.notify()), !1)
      }
      apply(TT) {
        switch (TT.achKind) {
          case "snapshot":
            return void this.applySnapshot(TT);
          case "unlock":
            return void this.applyUnlock(TT);
          case "claimed": {
            const wT = (0, hT.d)(TT);
            return this.markClaimed(wT.keys), this.claimed.emit(wT), void yT.h.Xh("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...TT.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const wT of TT.achKeys) this.announced.add(wT);
            return void this.backfills.emit({
              scope: TT.achScope,
              keys: TT.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(TT.achShown)
        }
      }
      applyShown(TT) {
        const wT = !TT;
        if (wT !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), wT)
            for (const TT of [this.unlocks, this.backfills, this.claimed]) TT.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...AT(),
            ...wT ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(TT) {
        var wT;
        const NT = TT.achCreatorSet;
        for (const dT of this.announced) Object.hasOwn(TT.achUnlocks, dT) || this.announced.delete(dT);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (wT = TT.achReleasedScopes) && void 0 !== wT ? wT : [],
          scopes: TT.achScopes,
          rewardScopes: TT.achRewardScopes,
          unlocks: DT(TT.achUnlocks),
          claims: DT(TT.achClaims),
          counters: DT(TT.achCounters),
          companions: DT(TT.achCompanions),
          showcase: TT.achShowcase,
          creatorGames: TT.achCreatorGames.map((TT => {
            let {
              achScope: wT,
              achGameName: NT,
              achPlayedAt: dT
            } = TT;
            return {
              scope: wT,
              name: NT,
              playedAt: dT
            }
          })),
          creatorSet: NT && {
            game: {
              scope: NT.achScope,
              name: NT.achGameName
            },
            achievements: NT.achAchievements.map((TT => {
              let {
                achId: wT,
                achTitle: NT,
                achDescription: dT,
                achTarget: yT
              } = TT;
              return {
                id: wT,
                title: NT,
                description: dT,
                ...null === yT ? {} : {
                  target: yT
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(TT) {
        const {
          achKey: wT
        } = TT;
        if (this.announced.has(wT)) return;
        this.announced.add(wT);
        const NT = {
            ...this.snapshot.unlocks,
            [wT]: TT.achUnlockedAt
          },
          dT = (0, oT.e)(this.Ph, wT, this.snapshot.showcase),
          yT = this.withCreatorGameFirst(wT, TT.achUnlockedAt),
          rT = TT.achWith,
          xT = null === rT ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [wT]: rT
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: NT,
          showcase: dT,
          creatorGames: yT,
          companions: xT
        }), this.notify(), this.unlocks.emit({
          key: wT,
          unlockedAt: TT.achUnlockedAt,
          companion: rT
        })
      }
      markClaimed(TT) {
        const wT = this.withClaimed(TT);
        wT !== this.snapshot && (this.snapshot = wT, this.notify())
      }
      withClaimed(TT) {
        const wT = TT.filter((TT => !Object.hasOwn(this.snapshot.claims, TT)));
        if (0 === wT.length) return this.snapshot;
        const NT = Math.floor(Date.now() / 1e3),
          dT = DT(this.snapshot.claims);
        for (const yT of wT) dT[yT] = NT;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: dT
        })
      }
      withCreatorGameFirst(TT, wT) {
        var NT;
        const {
          creatorGames: dT,
          creatorSet: yT
        } = this.snapshot, rT = null === (NT = (0, GT.l)(TT)) || void 0 === NT ? void 0 : NT.scope;
        if (!yT || rT !== yT.game.scope) return dT;
        const xT = dT.filter((TT => TT.scope !== rT));
        return [{
          scope: rT,
          name: yT.game.name,
          playedAt: wT
        }, ...xT].slice(0, YT.k)
      }
      buildSnapshot(TT) {
        return (0, mT.c)(TT, this.Ph)
      }
      notify() {
        for (const TT of this.listeners) TT()
      }
    }

    function AT() {
      return {
        hasRecord: !1,
        releasedScopes: VT.d.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, dT.g)(),
        claims: (0, dT.g)(),
        counters: (0, dT.g)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, dT.g)()
      }
    }

    function DT(TT) {
      const wT = (0, dT.g)();
      for (const NT in TT) wT[NT] = TT[NT];
      return wT
    }
    const MT = new ST(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, FT.c.subscribe("connectedGameChanged", (() => {
          (0, BT.e)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(TT) {
        if (null === (0, BT.e)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, BT.e)().websocketUrl), this.queued.push(TT);
        try {
          this.flush()
        } catch (wT) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", wT), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const TT = Date.now();
        for (; this.sentAtMs.length > 0 && TT - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const wT = this.queued.shift();
          WT.gameBridge.send("achievementRequest", wT), this.sentAtMs.push(TT)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (TT) {
            this.dropQueued(), console.warn("Dropped achievement requests", TT)
          }
        }), this.sentAtMs[0] + 1e4 - TT))
      }
    })
  },
  42268: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => VT,
      h: () => GT,
      j: () => oT
    });
    var dT = NT(40051),
      yT = NT(4262),
      rT = NT(4253),
      xT = NT(4260);

    function YT(TT) {
      return (0, yT.g)() || dT.f.includes(TT)
    }

    function GT(TT, wT) {
      let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, yT.g)() || (0, dT.e)(TT, wT, NT)
    }

    function oT(TT, wT) {
      return wT === xT.cb || (0, rT.h)(wT) || ("all" === TT || TT.includes(wT)) && YT(wT)
    }
    const VT = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, yT.g)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(VT)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  42266: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => FT
    });
    var dT = NT(147),
      yT = NT(42268),
      rT = NT(4253),
      xT = NT(40043),
      YT = NT(4260);

    function GT(TT) {
      return (0, YT.ab)(TT, Number.POSITIVE_INFINITY)
    }

    function oT(TT) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GT(TT)).reduce(((wT, NT) => wT + (0, YT.Y)(TT.achievements[NT])), 0)
    }

    function VT(TT, wT, NT) {
      return GT(TT).filter((dT => {
        const yT = TT.achievements[dT].progress;
        return (null === yT || void 0 === yT ? void 0 : yT.counter) === wT && yT.target > NT
      }))
    }

    function hT(TT) {
      const wT = wT => (0, yT.h)(TT.scope, wT),
        NT = wT => (0, yT.h)(TT.scope, wT, "counter");
      return Object.keys(TT.achievements).every(wT) && Object.keys(TT.counters).every(NT) ? TT : {
        ...TT,
        achievements: (0, dT.k)(TT.achievements, wT),
        counters: (0, dT.k)(TT.counters, NT)
      }
    }
    class mT {
      constructor(TT, wT) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = TT => (0, rT.h)(TT) || null !== this.shown.getAchievementSet(TT), this.isKeyShown = TT => {
          var wT;
          const NT = null === (wT = (0, rT.l)(TT)) || void 0 === wT ? void 0 : wT.scope;
          return void 0 !== NT && ((0, rT.h)(NT) || null !== this.shown.getDefinition(TT))
        }, this.isCounterShown = TT => {
          const wT = (0, rT.l)(TT);
          if (!wT) return !1;
          if ((0, rT.h)(wT.scope)) return !0;
          const NT = this.shown.getAchievementSet(wT.scope);
          return null !== NT && Object.hasOwn(NT.counters, wT.name)
        };
        const NT = TT.sets.filter((NT => NT !== TT.globalSet && (0, yT.j)(wT, NT.scope))).map(hT),
          dT = function(TT, wT) {
            const NT = wT.reduce(((TT, wT) => TT + GT(wT).length), 0),
              dT = wT.filter((TT => GT(TT).length > 0)).length,
              yT = [...VT(TT, "achievements_unlocked", NT), ...VT(TT, "games_mastered", dT)],
              rT = GT(TT).flatMap((wT => {
                const NT = TT.achievements[wT].progress;
                return "achievement_xp" === (null === NT || void 0 === NT ? void 0 : NT.counter) ? [{
                  id: wT,
                  target: NT.target
                }] : []
              })).sort(((TT, wT) => TT.target - wT.target)),
              xT = GT(TT).filter((TT => !yT.includes(TT) && !rT.some((wT => wT.id === TT))));
            let hT = oT(TT, xT) + wT.reduce(((TT, wT) => TT + oT(wT)), 0),
              mT = 0;
            for (; mT < rT.length && rT[mT].target <= hT;) hT += (0, YT.Y)(TT.achievements[rT[mT].id]), mT++;
            if (yT.push(...rT.slice(mT).map((TT => TT.id))), 0 === yT.length) return TT;
            const WT = {
              ...TT.achievements
            };
            for (const YT of yT) delete WT[YT];
            return {
              ...TT,
              achievements: WT
            }
          }(hT(TT.globalSet), NT),
          mT = [dT, ...NT],
          WT = mT.length === TT.sets.length && mT.every((wT => TT.sets.includes(wT)));
        this.shown = WT ? TT : new xT.d(mT), this.scopes = mT.map((TT => {
          let {
            scope: wT
          } = TT;
          return wT
        }))
      }
    }
    const WT = new WeakMap,
      BT = 16;

    function FT(TT, wT) {
      const NT = "all" === wT ? "*" : [...wT].sort().join(",");
      let dT = WT.get(TT);
      dT || (dT = new Map, WT.set(TT, dT));
      let yT = dT.get(NT);
      return yT || (dT.size >= BT && dT.clear(), yT = new mT(TT, wT), dT.set(NT, yT)), yT
    }
  },
  42276: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT
    });
    var dT = NT(4253),
      yT = NT(4260);

    function rT(TT, wT) {
      var NT, rT;
      const xT = (0, dT.l)(wT),
        YT = xT && TT.getAchievementSet(xT.scope),
        GT = null === (NT = TT.getDefinition(wT)) || void 0 === NT || null === (rT = NT.progress) || void 0 === rT ? void 0 : rT.counter;
      return YT && void 0 !== GT ? (0, yT.T)(YT, GT).map((TT => (0, dT.f)(YT.scope, TT))) : []
    }

    function xT(TT, wT, NT) {
      const dT = TT.indexOf(wT);
      return dT >= 0 && dT < TT.indexOf(NT) ? NT : wT
    }

    function YT(TT, wT, NT) {
      const dT = rT(TT, wT),
        yT = NT.map((TT => xT(dT, TT, wT)));
      return [...new Set(yT)]
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);