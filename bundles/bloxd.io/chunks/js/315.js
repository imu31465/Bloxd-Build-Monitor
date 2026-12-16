export const id = 315;
export const ids = [315];
export const modules = {
  44437: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => pw
    });
    var Fw = Uw(38047),
      Dw = Uw(2652),
      uw = Uw(5144);
    const jw = 1e3;

    function pw(ww) {
      let Pw;
      const Uw = () => {
          clearTimeout(Pw);
          const ww = (0, uw.A)(),
            Uw = (0, Fw.i)(ww);
          null !== Uw && (Pw = setTimeout(pw, Math.min(Uw - ww + jw, Dw.d)))
        },
        pw = () => {
          ww(), Uw()
        },
        ow = (0, uw.r)(pw);
      return Uw(), () => {
        clearTimeout(Pw), ow()
      }
    }
  },
  44431: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw,
      d: () => jw,
      g: () => Dw
    });
    var Fw = Uw(41190);

    function Dw(ww) {
      const Pw = new Map;
      for (const Fw of ww) {
        var Uw;
        if (Fw) Pw.set(Fw.currency, (null !== (Uw = Pw.get(Fw.currency)) && void 0 !== Uw ? Uw : 0) + Fw.amount)
      }
      return [...Pw].map((ww => {
        let [Pw, Uw] = ww;
        return {
          currency: Pw,
          amount: Uw
        }
      }))
    }

    function uw(ww) {
      let Pw = 0;
      for (const Uw of ww.achClaims) Pw += Uw.achXp;
      return {
        keys: ww.achClaims.map((ww => {
          let {
            achKey: Pw
          } = ww;
          return Pw
        })),
        xp: Pw,
        rewards: Dw(ww.achClaims.map((ww => {
          let {
            achReward: Pw
          } = ww;
          return Pw && {
            currency: Pw.achCurrency,
            amount: Pw.achAmount
          }
        }))),
        newLevel: Fw.d ? ww.achNewLevel : null
      }
    }

    function jw(ww, Pw) {
      const Uw = [ww.newLevel, Pw.newLevel].filter((ww => null !== ww));
      return {
        keys: [...ww.keys, ...Pw.keys],
        xp: ww.xp + Pw.xp,
        rewards: Dw([...ww.rewards, ...Pw.rewards]),
        newLevel: 0 === Uw.length ? null : Math.max(...Uw)
      }
    }
  },
  44444: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Zw
    });
    var Fw = Uw(4498),
      Dw = Uw(4506),
      uw = Uw(38034),
      jw = Uw(41611),
      pw = Uw(44447),
      ow = Uw(38945),
      Lw = Uw(38047),
      Kw = Uw(41190),
      tw = Uw(44464),
      ew = Uw(4489);
    class Qw {
      constructor(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, pw.e)(Pw, "all");
        this.record = ww, this.st = Pw, this.isScopeUnlockable = Uw, this.releaseNow = Fw
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(ww) {
        return Object.hasOwn(this.record.unlocks, ww)
      }
      isClaimed(ww) {
        return Object.hasOwn(this.record.claims, ww)
      }
      isUnclaimed(ww) {
        return this.isUnlocked(ww) && !this.isClaimed(ww) && null !== this.st.getDefinition(ww) && this.release.isKeyShown(ww)
      }
      isClaimable(ww, Pw) {
        return this.isUnclaimed(ww) && this.st.givesClaimAt(ww, Pw)
      }
      getUnclaimedKeys() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((Pw => {
          var Uw;
          return this.isUnclaimed(Pw) && (null === ww || (null === (Uw = (0, Fw.l)(Pw)) || void 0 === Uw ? void 0 : Uw.scope) === ww)
        })).sort(((ww, Pw) => this.record.unlocks[ww] - this.record.unlocks[Pw]))
      }
      getClaimableKeys(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.getUnclaimedKeys(Pw).filter((Pw => this.st.givesClaimAt(Pw, ww)))
      }
      getCounter(ww, Pw) {
        var Uw;
        return ww === Dw.cb && Dw.z.includes(Pw) ? this.getDerivedCounters()[Pw] : null !== (Uw = this.record.counters[(0, Fw.f)(ww, Pw)]) && void 0 !== Uw ? Uw : 0
      }
      getDerivedCounters() {
        const {
          shown: ww
        } = this.release;
        let Pw = 0;
        for (const Fw in this.record.unlocks) !Fw.startsWith(`${Dw.cb}/`) && ww.getDefinition(Fw) && Pw++;
        const Uw = ww.sets.filter((Pw => Pw !== ww.globalSet && this.isSetMastered(Pw))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: Pw,
          achievement_xp: this.getAchievementXp(),
          games_mastered: Uw
        }
      }
      getShownDerivedCounters() {
        const ww = this.getDerivedCounters(),
          Pw = {};
        for (const Uw of Dw.z) {
          const uw = (0, Fw.f)(Dw.cb, Uw);
          this.release.isCounterShown(uw) && (Pw[uw] = ww[Uw])
        }
        return Pw
      }
      getAchievementXp() {
        let ww = 0;
        for (const Pw in this.record.claims) {
          const Uw = this.st.getDefinition(Pw);
          Uw && this.isUnlocked(Pw) && (ww += (0, Dw.$)(Uw))
        }
        return ww
      }
      getPlayXp() {
        var ww;
        return Math.floor(null !== (ww = this.record.counters[Fw.c]) && void 0 !== ww ? ww : 0) * ow.b
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, Kw.h)(this.getXp())
      }
      isSetMastered(ww) {
        const Pw = (0, Dw.bb)(ww);
        return (0, Dw.bb)(ww, Number.POSITIVE_INFINITY).length > 0 && Pw.length > 0 && Pw.every((Pw => this.isUnlocked((0, Fw.f)(ww.scope, Pw))))
      }
      applyIncrement(ww, Pw, Uw, Fw) {
        const Dw = this.addToSum(ww, Pw, Uw);
        return Dw ? this.unlockReachedTargets(Dw, Pw, Fw) : []
      }
      unlockCounterTargets(ww, Pw, Uw) {
        const Fw = this.getStoredCounterSet(ww, Pw, "sum");
        return Fw ? this.unlockReachedTargets(Fw, Pw, Uw) : []
      }
      applyMax(ww, Pw, Uw, Fw) {
        return this.raiseCounter(this.getStoredCounterSet(ww, Pw, "max"), ww, Pw, Uw, Fw)
      }
      seedCounter(ww, Pw, Uw, Fw) {
        var Dw;
        return this.raiseCounter(null !== (Dw = this.getStoredCounterSet(ww, Pw, "sum")) && void 0 !== Dw ? Dw : this.getStoredCounterSet(ww, Pw, "max"), ww, Pw, Uw, Fw)
      }
      raiseCounter(ww, Pw, Uw, Dw, uw) {
        var jw;
        if (!ww || !(Number.isSafeInteger(Dw) && Dw >= 0)) return console.warn(`Ignored achievement counter ${Pw}/${Uw} raised to ${Dw}`), [];
        const pw = (0, Fw.f)(Pw, Uw);
        return Dw <= (null !== (jw = this.record.counters[pw]) && void 0 !== jw ? jw : 0) ? [] : (this.record.counters[pw] = Dw, this.unlockReachedTargets(ww, Uw, uw))
      }
      unlock(ww, Pw, Uw) {
        return this.unlockWithoutMeta(ww, Pw, Uw) ? [(0, Fw.f)(ww, Pw), ...this.evaluateDerivedUnlocks(Uw)] : []
      }
      unlockWithoutMeta(ww, Pw, Uw) {
        const uw = (0, Fw.f)(ww, Pw),
          jw = this.st.getDefinition(uw);
        return !jw || jw.progress || (0, Dw.fb)(jw, 1e3 * Uw) ? (console.warn(`Ignored direct unlock of achievement ${uw}`), !1) : !(this.isUnlocked(uw) || !this.isScopeUnlockable(ww)) && (this.record.unlocks[uw] = Uw, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: ww
        } = this.record, Pw = ew.g.filter((Pw => this.isUnlocked(Pw) && !ww.includes(Pw)));
        return this.record.announcedOutOfGame = (0, jw.j)([...ww, ...Pw]), Pw
      }
      markModePlayed(ww, Pw) {
        const Uw = this.st.getModeKey(ww);
        return !this.record.modesPlayed.includes(Uw) && this.record.modesPlayed.length < jw.c && this.record.modesPlayed.push(Uw), this.evaluateDerivedUnlocks(Pw)
      }
      evaluateDerivedUnlocks(ww) {
        const Pw = this.release.shown.globalSet,
          Uw = [];
        let Fw;
        do {
          Fw = Uw.length;
          const uw = this.getDerivedCounters();
          for (const Fw of Dw.z) Object.hasOwn(Pw.counters, Fw) && Uw.push(...this.unlockTargetsAt(Pw, Fw, uw[Fw], ww))
        } while (Uw.length > Fw);
        return Uw
      }
      getUnlockSteps(ww) {
        return ww.map((ww => {
          const Pw = this.st.getDefinition(ww);
          return {
            key: ww,
            unlockedAt: this.record.unlocks[ww],
            xp: Pw ? (0, Dw.$)(Pw) : 0
          }
        }))
      }
      claimWithoutMeta(ww, Pw) {
        const Uw = (0, Fw.l)(ww);
        return !!(Uw && this.isClaimable(ww, 1e3 * Pw) && this.isScopeUnlockable(Uw.scope)) && (this.record.claims[ww] = Pw, !0)
      }
      getClaimSteps(ww) {
        const Pw = ww.map((ww => this.st.getDefinition(ww))),
          Uw = Pw.map((ww => ww ? (0, Dw.$)(ww) : 0));
        let Fw = this.getXp();
        for (const Dw of Uw) Fw -= Dw;
        let uw = (0, Kw.h)(Fw).level;
        return ww.map(((ww, Dw) => {
          var jw;
          Fw += Uw[Dw];
          const pw = (0, Kw.h)(Fw).level,
            ow = Pw[Dw],
            tw = {
              key: ww,
              xp: ow ? (0, Lw.f)(ow, 1e3 * (null !== (jw = this.record.claims[ww]) && void 0 !== jw ? jw : 0)) : 0,
              newLevel: pw > uw ? pw : null
            };
          return uw = pw, tw
        }))
      }
      setShowcase(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Uw = ww.length <= jw.d && new Set(ww).size === ww.length && ww.every((ww => this.isUnlocked(ww) && null !== this.st.getDefinition(ww) && this.release.isKeyShown(ww)));
        return Uw && (this.record.showcase = [...ww], this.record.showcaseChosenAt = Math.max(Pw, this.record.showcaseChosenAt + 1)), Uw
      }
      unlockStoredTargets(ww, Pw) {
        const Uw = this.st.getAchievementSet(ww);
        return Uw ? Object.keys(Uw.counters).flatMap((ww => "derived" === (0, Dw.D)(Uw, ww) ? [] : this.unlockReachedTargets(Uw, ww, Pw))) : []
      }
      getStoredCounterSet(ww, Pw, Uw) {
        const Fw = this.st.getAchievementSet(ww);
        return Fw && Object.hasOwn(Fw.counters, Pw) && (0, Dw.D)(Fw, Pw) === Uw ? Fw : null
      }
      addToSum(ww, Pw, Uw) {
        var Dw;
        const uw = this.getStoredCounterSet(ww, Pw, "sum");
        if (!uw || !(Number.isSafeInteger(Uw) && Uw > 0)) return console.warn(`Ignored achievement increment of ${ww}/${Pw} by ${Uw}`), null;
        const jw = (0, Fw.f)(ww, Pw);
        return this.record.counters[jw] = (null !== (Dw = this.record.counters[jw]) && void 0 !== Dw ? Dw : 0) + Uw, uw
      }
      unlockReachedTargets(ww, Pw, Uw) {
        const Dw = this.unlockTargetsAt(ww, Pw, this.record.counters[(0, Fw.f)(ww.scope, Pw)], Uw);
        return Dw.length > 0 ? [...Dw, ...this.evaluateDerivedUnlocks(Uw)] : []
      }
      unlockTargetsAt(ww, Pw, Uw, uw) {
        const jw = [];
        if (!this.isScopeUnlockable(ww.scope)) return jw;
        for (const pw of (0, Dw.L)(ww, Pw)) {
          const Pw = (0, Fw.f)(ww.scope, pw),
            ow = ww.achievements[pw];
          !(0, Dw.fb)(ow, 1e3 * uw) && !this.isUnlocked(Pw) && Uw >= ow.progress.target && (this.record.unlocks[Pw] = uw, this.record.showcase = (0, tw.e)(this.st, Pw, this.record.showcase), jw.push(Pw))
        }
        return jw
      }
    }
    var hw = Uw(5144);
    const Ew = (0, Fw.f)(Dw.cb, "modes_played");

    function Zw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uw.f,
        Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, hw.A)();
      const Fw = {
          ...(0, jw.e)(),
          unlocks: {
            ...ww.unlocks
          },
          claims: {
            ...ww.claims
          },
          counters: {
            ...ww.counters
          }
        },
        Dw = (0, pw.e)(Pw, ww.releasedScopes),
        ow = new Qw(Fw, Pw, void 0, Dw),
        Lw = {
          ...ww.counters
        };
      for (const [uw, jw] of Object.entries(ow.getShownDerivedCounters())) uw !== Ew && (Lw[uw] = jw);
      const Kw = ow.getClaimableKeys(Uw);
      return {
        hasRecord: ww.hasRecord,
        releasedScopes: ww.releasedScopes,
        shown: Dw.shown,
        scopes: [...ww.scopes],
        rewardScopes: [...ww.rewardScopes],
        unlocks: ww.unlocks,
        claims: ww.claims,
        counters: Lw,
        xp: ow.getXp(),
        level: ow.getLevel(),
        unclaimed: Kw,
        claimable: Kw.filter((Uw => Pw.isClaimableIn(Uw, ww.rewardScopes))),
        showcase: Dw.shown.getKnownKeys(ww.showcase),
        creatorGames: ww.creatorGames,
        creatorSet: ww.creatorSet,
        companions: ww.companions,
        ...!0 === ww.hidden && {
          hidden: !0
        }
      }
    }
  },
  44422: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      AchievementClientState: () => Ww,
      achievementClientState: () => aw
    });
    var Fw = Uw(166),
      Dw = Uw(25),
      uw = Uw(38034),
      jw = Uw(42150),
      pw = Uw(41611),
      ow = Uw(4498),
      Lw = Uw(44464),
      Kw = Uw(44455),
      tw = Uw(44431),
      ew = Uw(44437),
      Qw = Uw(44444),
      hw = Uw(2629),
      Ew = Uw(1784),
      Zw = Uw(1793);
    class gw {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(ww) {
        return this.listeners.add(ww), this.held.length > 0 && queueMicrotask((() => {
          const ww = this.held;
          this.held = [];
          for (const Pw of ww) this.tell(Pw)
        })), () => {
          this.listeners.delete(ww)
        }
      }
      emit(ww) {
        0 === this.listeners.size ? this.held.push(ww) : this.tell(ww)
      }
      dropHeld() {
        this.held = []
      }
      tell(ww) {
        for (const Pw of this.listeners) Pw(ww)
      }
    }
    class Ww {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uw.f;
        this.sender = ww, this.st = Pw, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new gw, this.backfills = new gw, this.claimed = new gw, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(nw())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(ww) {
        return this.listeners.add(ww), this.stopWatchingClaimXp ??= (0, ew.c)((() => {
          this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
        })), () => {
          var Pw;
          (this.listeners.delete(ww), 0 === this.listeners.size) && (null === (Pw = this.stopWatchingClaimXp) || void 0 === Pw || Pw.call(this), this.stopWatchingClaimXp = null)
        }
      }
      onUnlock(ww) {
        return this.unlocks.subscribe(ww)
      }
      onBackfill(ww) {
        return this.backfills.subscribe(ww)
      }
      onClaimed(ww) {
        return this.claimed.subscribe(ww)
      }
      setRequestSender(ww) {
        const Pw = this.sender;
        return this.sender = ww, Pw
      }
      applyServerMessage(ww) {
        const Pw = (0, jw.m)(ww);
        Pw && this.apply(Pw)
      }
      setShowcase(ww) {
        return ww.length <= pw.d && new Set(ww).size === ww.length && ww.every((ww => Object.hasOwn(this.snapshot.unlocks, ww) && null !== this.snapshot.shown.getDefinition(ww))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...ww]
        }, {
          ...this.snapshot,
          showcase: [...ww]
        })
      }
      claim(ww) {
        const Pw = [...new Set(ww)].filter((ww => this.snapshot.claimable.includes(ww)));
        let Uw = !1;
        for (let Fw = 0; Fw < Pw.length; Fw += jw.e) {
          const ww = Pw.slice(Fw, Fw + jw.e);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: ww
            }, this.withClaimed(ww))) break;
          Uw = !0
        }
        return Uw
      }
      claimAll(ww) {
        const Pw = this.snapshot.claimable.filter((Pw => {
          var Uw;
          return null === ww || (null === (Uw = (0, ow.l)(Pw)) || void 0 === Uw ? void 0 : Uw.scope) === ww
        }));
        return Pw.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: ww
        }, this.withClaimed(Pw))
      }
      sendShown(ww, Pw) {
        const Uw = this.snapshot;
        return this.snapshot = Pw, this.notify(), !!this.sender.send(ww) || (this.snapshot === Pw && (this.snapshot = Uw, this.notify()), !1)
      }
      apply(ww) {
        switch (ww.achKind) {
          case "snapshot":
            return void this.applySnapshot(ww);
          case "unlock":
            return void this.applyUnlock(ww);
          case "claimed": {
            const Pw = (0, tw.b)(ww);
            return this.markClaimed(Pw.keys), this.claimed.emit(Pw), void Dw.l.Kt("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...ww.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const Pw of ww.achKeys) this.announced.add(Pw);
            return void this.backfills.emit({
              scope: ww.achScope,
              keys: ww.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(ww.achShown)
        }
      }
      applyShown(ww) {
        const Pw = !ww;
        if (Pw !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), Pw)
            for (const ww of [this.unlocks, this.backfills, this.claimed]) ww.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...nw(),
            ...Pw ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(ww) {
        var Pw;
        const Uw = ww.achCreatorSet;
        for (const Fw of this.announced) Object.hasOwn(ww.achUnlocks, Fw) || this.announced.delete(Fw);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (Pw = ww.achReleasedScopes) && void 0 !== Pw ? Pw : [],
          scopes: ww.achScopes,
          rewardScopes: ww.achRewardScopes,
          unlocks: sw(ww.achUnlocks),
          claims: sw(ww.achClaims),
          counters: sw(ww.achCounters),
          companions: sw(ww.achCompanions),
          showcase: ww.achShowcase,
          creatorGames: ww.achCreatorGames.map((ww => {
            let {
              achScope: Pw,
              achGameName: Uw,
              achPlayedAt: Fw
            } = ww;
            return {
              scope: Pw,
              name: Uw,
              playedAt: Fw
            }
          })),
          creatorSet: Uw && {
            game: {
              scope: Uw.achScope,
              name: Uw.achGameName
            },
            achievements: Uw.achAchievements.map((ww => {
              let {
                achId: Pw,
                achTitle: Uw,
                achDescription: Fw,
                achTarget: Dw
              } = ww;
              return {
                id: Pw,
                title: Uw,
                description: Fw,
                ...null === Dw ? {} : {
                  target: Dw
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(ww) {
        const {
          achKey: Pw
        } = ww;
        if (this.announced.has(Pw)) return;
        this.announced.add(Pw);
        const Uw = {
            ...this.snapshot.unlocks,
            [Pw]: ww.achUnlockedAt
          },
          Fw = (0, Lw.e)(this.st, Pw, this.snapshot.showcase),
          Dw = this.withCreatorGameFirst(Pw, ww.achUnlockedAt),
          uw = ww.achWith,
          jw = null === uw ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [Pw]: uw
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: Uw,
          showcase: Fw,
          creatorGames: Dw,
          companions: jw
        }), this.notify(), this.unlocks.emit({
          key: Pw,
          unlockedAt: ww.achUnlockedAt,
          companion: uw
        })
      }
      markClaimed(ww) {
        const Pw = this.withClaimed(ww);
        Pw !== this.snapshot && (this.snapshot = Pw, this.notify())
      }
      withClaimed(ww) {
        const Pw = ww.filter((ww => !Object.hasOwn(this.snapshot.claims, ww)));
        if (0 === Pw.length) return this.snapshot;
        const Uw = Math.floor(Date.now() / 1e3),
          Fw = sw(this.snapshot.claims);
        for (const Dw of Pw) Fw[Dw] = Uw;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: Fw
        })
      }
      withCreatorGameFirst(ww, Pw) {
        var Uw;
        const {
          creatorGames: Fw,
          creatorSet: Dw
        } = this.snapshot, uw = null === (Uw = (0, ow.l)(ww)) || void 0 === Uw ? void 0 : Uw.scope;
        if (!Dw || uw !== Dw.game.scope) return Fw;
        const jw = Fw.filter((ww => ww.scope !== uw));
        return [{
          scope: uw,
          name: Dw.game.name,
          playedAt: Pw
        }, ...jw].slice(0, pw.f)
      }
      buildSnapshot(ww) {
        return (0, Qw.b)(ww, this.st)
      }
      notify() {
        for (const ww of this.listeners) ww()
      }
    }

    function nw() {
      return {
        hasRecord: !1,
        releasedScopes: Kw.e.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, Fw.m)(),
        claims: (0, Fw.m)(),
        counters: (0, Fw.m)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, Fw.m)()
      }
    }

    function sw(ww) {
      const Pw = (0, Fw.m)();
      for (const Uw in ww) Pw[Uw] = ww[Uw];
      return Pw
    }
    const aw = new Ww(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, Zw.b.subscribe("connectedGameChanged", (() => {
          (0, Ew.e)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(ww) {
        if (null === (0, Ew.e)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, Ew.e)().websocketUrl), this.queued.push(ww);
        try {
          this.flush()
        } catch (Pw) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", Pw), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const ww = Date.now();
        for (; this.sentAtMs.length > 0 && ww - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const Pw = this.queued.shift();
          hw.gameBridge.send("achievementRequest", Pw), this.sentAtMs.push(ww)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (ww) {
            this.dropQueued(), console.warn("Dropped achievement requests", ww)
          }
        }), this.sentAtMs[0] + 1e4 - ww))
      }
    })
  },
  44455: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw,
      g: () => ow,
      k: () => Lw
    });
    var Fw = Uw(38042),
      Dw = Uw(4508),
      uw = Uw(4498),
      jw = Uw(4506);

    function pw(ww) {
      return (0, Dw.d)() || Fw.j.includes(ww)
    }

    function ow(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, Dw.d)() || (0, Fw.h)(ww, Pw, Uw)
    }

    function Lw(ww, Pw) {
      return Pw === jw.cb || (0, uw.j)(Pw) || ("all" === ww || ww.includes(Pw)) && pw(Pw)
    }
    const Kw = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, Dw.d)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(Kw)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  41190: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Dw,
      e: () => Ew,
      g: () => hw,
      h: () => tw
    });
    var Fw = Uw(38945);
    const Dw = !1,
      uw = 12e3,
      jw = 101,
      pw = Fw.b,
      ow = (() => {
        const ww = (uw / 1e3) ** (1 / (jw - 2)),
          Pw = 1e3 / pw,
          Uw = [0, 0];
        for (let Fw = 2; Fw <= jw; Fw++) Uw.push(Uw[Fw - 1] + Math.round(Pw * ww ** (Fw - 2)) * pw);
        return Uw
      })();

    function Lw(ww) {
      return ww < jw ? ow[ww + 1] - ow[ww] : uw
    }

    function Kw(ww) {
      return ww <= jw ? ow[Math.max(ww, 1)] : ow[jw] + (ww - jw) * uw
    }

    function tw(ww) {
      let Pw;
      if (ww >= ow[jw]) Pw = jw + Math.floor((ww - ow[jw]) / uw);
      else
        for (Pw = 1; ow[Pw + 1] <= ww;) Pw++;
      return {
        level: Pw,
        xpIntoLevel: ww - Kw(Pw),
        xpForNextLevel: Lw(Pw)
      }
    }
    const ew = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Qw = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function hw(ww) {
      return Qw[function(ww) {
        var Pw;
        return (null !== (Pw = ew.findLast((Pw => {
          let [, Uw] = Pw;
          return ww >= Uw
        }))) && void 0 !== Pw ? Pw : ew[0])[0]
      }(ww)]
    }
    const Ew = "trophy"
  },
  41611: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => ow,
      d: () => pw,
      e: () => ew,
      f: () => Lw,
      j: () => Qw
    });
    var Fw = Uw(166),
      Dw = Uw(4498),
      uw = Uw(4506),
      jw = Uw(4489);
    const pw = 3,
      ow = 64,
      Lw = 20,
      Kw = 64,
      tw = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function ew() {
      return {
        unlocks: (0, Fw.m)(),
        claims: (0, Fw.m)(),
        counters: (0, Fw.m)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, Fw.m)(),
        companions: (0, Fw.m)(),
        announcedOutOfGame: [],
        schema: tw,
        unknownFields: (0, Fw.m)()
      }
    }

    function Qw(ww) {
      const Pw = new Set(ww.filter((ww => {
          var Pw;
          return "string" === typeof ww && (null === (Pw = (0, Dw.l)(ww)) || void 0 === Pw ? void 0 : Pw.scope) === uw.cb
        }))),
        Uw = jw.g.filter((ww => Pw.has(ww)));
      return [...new Set([...Uw, ...Pw])].slice(0, Kw)
    }
  },
  44447: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Ew
    });
    var Fw = Uw(166),
      Dw = Uw(44455),
      uw = Uw(4498),
      jw = Uw(38034),
      pw = Uw(4506);

    function ow(ww) {
      return (0, pw.bb)(ww, Number.POSITIVE_INFINITY)
    }

    function Lw(ww) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ow(ww)).reduce(((Pw, Uw) => Pw + (0, pw.$)(ww.achievements[Uw])), 0)
    }

    function Kw(ww, Pw, Uw) {
      return ow(ww).filter((Fw => {
        const Dw = ww.achievements[Fw].progress;
        return (null === Dw || void 0 === Dw ? void 0 : Dw.counter) === Pw && Dw.target > Uw
      }))
    }

    function tw(ww) {
      const Pw = Pw => (0, Dw.g)(ww.scope, Pw),
        Uw = Pw => (0, Dw.g)(ww.scope, Pw, "counter");
      return Object.keys(ww.achievements).every(Pw) && Object.keys(ww.counters).every(Uw) ? ww : {
        ...ww,
        achievements: (0, Fw.n)(ww.achievements, Pw),
        counters: (0, Fw.n)(ww.counters, Uw)
      }
    }
    class ew {
      constructor(ww, Pw) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = ww => (0, uw.j)(ww) || null !== this.shown.getAchievementSet(ww), this.isKeyShown = ww => {
          var Pw;
          const Uw = null === (Pw = (0, uw.l)(ww)) || void 0 === Pw ? void 0 : Pw.scope;
          return void 0 !== Uw && ((0, uw.j)(Uw) || null !== this.shown.getDefinition(ww))
        }, this.isCounterShown = ww => {
          const Pw = (0, uw.l)(ww);
          if (!Pw) return !1;
          if ((0, uw.j)(Pw.scope)) return !0;
          const Uw = this.shown.getAchievementSet(Pw.scope);
          return null !== Uw && Object.hasOwn(Uw.counters, Pw.name)
        };
        const Uw = ww.sets.filter((Uw => Uw !== ww.globalSet && (0, Dw.k)(Pw, Uw.scope))).map(tw),
          Fw = function(ww, Pw) {
            const Uw = Pw.reduce(((ww, Pw) => ww + ow(Pw).length), 0),
              Fw = Pw.filter((ww => ow(ww).length > 0)).length,
              Dw = [...Kw(ww, "achievements_unlocked", Uw), ...Kw(ww, "games_mastered", Fw)],
              uw = ow(ww).flatMap((Pw => {
                const Uw = ww.achievements[Pw].progress;
                return "achievement_xp" === (null === Uw || void 0 === Uw ? void 0 : Uw.counter) ? [{
                  id: Pw,
                  target: Uw.target
                }] : []
              })).sort(((ww, Pw) => ww.target - Pw.target)),
              jw = ow(ww).filter((ww => !Dw.includes(ww) && !uw.some((Pw => Pw.id === ww))));
            let tw = Lw(ww, jw) + Pw.reduce(((ww, Pw) => ww + Lw(Pw)), 0),
              ew = 0;
            for (; ew < uw.length && uw[ew].target <= tw;) tw += (0, pw.$)(ww.achievements[uw[ew].id]), ew++;
            if (Dw.push(...uw.slice(ew).map((ww => ww.id))), 0 === Dw.length) return ww;
            const Qw = {
              ...ww.achievements
            };
            for (const pw of Dw) delete Qw[pw];
            return {
              ...ww,
              achievements: Qw
            }
          }(tw(ww.globalSet), Uw),
          ew = [Fw, ...Uw],
          Qw = ew.length === ww.sets.length && ew.every((Pw => ww.sets.includes(Pw)));
        this.shown = Qw ? ww : new jw.d(ew), this.scopes = ew.map((ww => {
          let {
            scope: Pw
          } = ww;
          return Pw
        }))
      }
    }
    const Qw = new WeakMap,
      hw = 16;

    function Ew(ww, Pw) {
      const Uw = "all" === Pw ? "*" : [...Pw].sort().join(",");
      let Fw = Qw.get(ww);
      Fw || (Fw = new Map, Qw.set(ww, Fw));
      let Dw = Fw.get(Uw);
      return Dw || (Fw.size >= hw && Fw.clear(), Dw = new ew(ww, Pw), Fw.set(Uw, Dw)), Dw
    }
  },
  44464: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw
    });
    var Fw = Uw(4498),
      Dw = Uw(4506);

    function uw(ww, Pw) {
      var Uw, uw;
      const jw = (0, Fw.l)(Pw),
        pw = jw && ww.getAchievementSet(jw.scope),
        ow = null === (Uw = ww.getDefinition(Pw)) || void 0 === Uw || null === (uw = Uw.progress) || void 0 === uw ? void 0 : uw.counter;
      return pw && void 0 !== ow ? (0, Dw.Y)(pw, ow).map((ww => (0, Fw.f)(pw.scope, ww))) : []
    }

    function jw(ww, Pw, Uw) {
      const Fw = ww.indexOf(Pw);
      return Fw >= 0 && Fw < ww.indexOf(Uw) ? Uw : Pw
    }

    function pw(ww, Pw, Uw) {
      const Fw = uw(ww, Pw),
        Dw = Uw.map((ww => jw(Fw, ww, Pw)));
      return [...new Set(Dw)]
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);