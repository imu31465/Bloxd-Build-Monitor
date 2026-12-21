export const id = 320;
export const ids = [320];
export const modules = {
  44357: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Tk
    });
    var rk = jk(38647),
      Yk = jk(2627),
      Qk = jk(5119);
    const wk = 1e3;

    function Tk(kk) {
      let Rk;
      const jk = () => {
          clearTimeout(Rk);
          const kk = (0, Qk.s)(),
            jk = (0, rk.j)(kk);
          null !== jk && (Rk = setTimeout(Tk, Math.min(jk - kk + wk, Yk.b)))
        },
        Tk = () => {
          kk(), jk()
        },
        ck = (0, Qk.o)(Tk);
      return jk(), () => {
        clearTimeout(Rk), ck()
      }
    }
  },
  44351: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Qk,
      f: () => wk,
      i: () => Yk
    });
    var rk = jk(41436);

    function Yk(kk) {
      const Rk = new Map;
      for (const rk of kk) {
        var jk;
        if (rk) Rk.set(rk.currency, (null !== (jk = Rk.get(rk.currency)) && void 0 !== jk ? jk : 0) + rk.amount)
      }
      return [...Rk].map((kk => {
        let [Rk, jk] = kk;
        return {
          currency: Rk,
          amount: jk
        }
      }))
    }

    function Qk(kk) {
      let Rk = 0;
      for (const jk of kk.achClaims) Rk += jk.achXp;
      return {
        keys: kk.achClaims.map((kk => {
          let {
            achKey: Rk
          } = kk;
          return Rk
        })),
        xp: Rk,
        rewards: Yk(kk.achClaims.map((kk => {
          let {
            achReward: Rk
          } = kk;
          return Rk && {
            currency: Rk.achCurrency,
            amount: Rk.achAmount
          }
        }))),
        newLevel: rk.e ? kk.achNewLevel : null
      }
    }

    function wk(kk, Rk) {
      const jk = [kk.newLevel, Rk.newLevel].filter((kk => null !== kk));
      return {
        keys: [...kk.keys, ...Rk.keys],
        xp: kk.xp + Rk.xp,
        rewards: Yk([...kk.rewards, ...Rk.rewards]),
        newLevel: 0 === jk.length ? null : Math.max(...jk)
      }
    }
  },
  44318: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Dk
    });
    var rk = jk(4484),
      Yk = jk(4490),
      Qk = jk(38636),
      wk = jk(41835),
      Tk = jk(44326),
      ck = jk(39237),
      yk = jk(38647),
      Uk = jk(41436),
      Ak = jk(44340),
      Ck = jk(4476);
    class Ek {
      constructor(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Tk.b)(Rk, "all");
        this.record = kk, this.qA = Rk, this.isScopeUnlockable = jk, this.releaseNow = rk
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(kk) {
        return Object.hasOwn(this.record.unlocks, kk)
      }
      isClaimed(kk) {
        return Object.hasOwn(this.record.claims, kk)
      }
      isUnclaimed(kk) {
        return this.isUnlocked(kk) && !this.isClaimed(kk) && null !== this.qA.getDefinition(kk) && this.release.isKeyShown(kk)
      }
      isClaimable(kk, Rk) {
        return this.isUnclaimed(kk) && this.qA.givesClaimAt(kk, Rk)
      }
      getUnclaimedKeys() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((Rk => {
          var jk;
          return this.isUnclaimed(Rk) && (null === kk || (null === (jk = (0, rk.i)(Rk)) || void 0 === jk ? void 0 : jk.scope) === kk)
        })).sort(((kk, Rk) => this.record.unlocks[kk] - this.record.unlocks[Rk]))
      }
      getClaimableKeys(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.getUnclaimedKeys(Rk).filter((Rk => this.qA.givesClaimAt(Rk, kk)))
      }
      getCounter(kk, Rk) {
        var jk;
        return kk === Yk.V && Yk.s.includes(Rk) ? this.getDerivedCounters()[Rk] : null !== (jk = this.record.counters[(0, rk.g)(kk, Rk)]) && void 0 !== jk ? jk : 0
      }
      getDerivedCounters() {
        const {
          shown: kk
        } = this.release;
        let Rk = 0;
        for (const rk in this.record.unlocks) !rk.startsWith(`${Yk.V}/`) && kk.getDefinition(rk) && Rk++;
        const jk = kk.sets.filter((Rk => Rk !== kk.globalSet && this.isSetMastered(Rk))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: Rk,
          achievement_xp: this.getAchievementXp(),
          games_mastered: jk
        }
      }
      getShownDerivedCounters() {
        const kk = this.getDerivedCounters(),
          Rk = {};
        for (const jk of Yk.s) {
          const Qk = (0, rk.g)(Yk.V, jk);
          this.release.isCounterShown(Qk) && (Rk[Qk] = kk[jk])
        }
        return Rk
      }
      getAchievementXp() {
        let kk = 0;
        for (const Rk in this.record.claims) {
          const jk = this.qA.getDefinition(Rk);
          jk && this.isUnlocked(Rk) && (kk += (0, Yk.S)(jk))
        }
        return kk
      }
      getPlayXp() {
        var kk;
        return Math.floor(null !== (kk = this.record.counters[rk.d]) && void 0 !== kk ? kk : 0) * ck.e
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, Uk.k)(this.getXp())
      }
      isSetMastered(kk) {
        const Rk = (0, Yk.T)(kk);
        return (0, Yk.T)(kk, Number.POSITIVE_INFINITY).length > 0 && Rk.length > 0 && Rk.every((Rk => this.isUnlocked((0, rk.g)(kk.scope, Rk))))
      }
      applyIncrement(kk, Rk, jk, rk) {
        const Yk = this.addToSum(kk, Rk, jk);
        return Yk ? this.unlockReachedTargets(Yk, Rk, rk) : []
      }
      unlockCounterTargets(kk, Rk, jk) {
        const rk = this.getStoredCounterSet(kk, Rk, "sum");
        return rk ? this.unlockReachedTargets(rk, Rk, jk) : []
      }
      applyMax(kk, Rk, jk, rk) {
        return this.raiseCounter(this.getStoredCounterSet(kk, Rk, "max"), kk, Rk, jk, rk)
      }
      seedCounter(kk, Rk, jk, rk) {
        var Yk;
        return this.raiseCounter(null !== (Yk = this.getStoredCounterSet(kk, Rk, "sum")) && void 0 !== Yk ? Yk : this.getStoredCounterSet(kk, Rk, "max"), kk, Rk, jk, rk)
      }
      raiseCounter(kk, Rk, jk, Yk, Qk) {
        var wk;
        if (!kk || !(Number.isSafeInteger(Yk) && Yk >= 0)) return console.warn(`Ignored achievement counter ${Rk}/${jk} raised to ${Yk}`), [];
        const Tk = (0, rk.g)(Rk, jk);
        return Yk <= (null !== (wk = this.record.counters[Tk]) && void 0 !== wk ? wk : 0) ? [] : (this.record.counters[Tk] = Yk, this.unlockReachedTargets(kk, jk, Qk))
      }
      unlock(kk, Rk, jk) {
        return this.unlockWithoutMeta(kk, Rk, jk) ? [(0, rk.g)(kk, Rk), ...this.evaluateDerivedUnlocks(jk)] : []
      }
      unlockWithoutMeta(kk, Rk, jk) {
        const Qk = (0, rk.g)(kk, Rk),
          wk = this.qA.getDefinition(Qk);
        return !wk || wk.progress || (0, Yk.X)(wk, 1e3 * jk) ? (console.warn(`Ignored direct unlock of achievement ${Qk}`), !1) : !(this.isUnlocked(Qk) || !this.isScopeUnlockable(kk)) && (this.record.unlocks[Qk] = jk, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: kk
        } = this.record, Rk = Ck.c.filter((Rk => this.isUnlocked(Rk) && !kk.includes(Rk)));
        return this.record.announcedOutOfGame = (0, wk.q)([...kk, ...Rk]), Rk
      }
      markModePlayed(kk, Rk) {
        const jk = this.qA.getModeKey(kk);
        return !this.record.modesPlayed.includes(jk) && this.record.modesPlayed.length < wk.e && this.record.modesPlayed.push(jk), this.evaluateDerivedUnlocks(Rk)
      }
      evaluateDerivedUnlocks(kk) {
        const Rk = this.release.shown.globalSet,
          jk = [];
        let rk;
        do {
          rk = jk.length;
          const Qk = this.getDerivedCounters();
          for (const rk of Yk.s) Object.hasOwn(Rk.counters, rk) && jk.push(...this.unlockTargetsAt(Rk, rk, Qk[rk], kk))
        } while (jk.length > rk);
        return jk
      }
      getUnlockSteps(kk) {
        return kk.map((kk => {
          const Rk = this.qA.getDefinition(kk);
          return {
            key: kk,
            unlockedAt: this.record.unlocks[kk],
            xp: Rk ? (0, Yk.S)(Rk) : 0
          }
        }))
      }
      claimWithoutMeta(kk, Rk) {
        const jk = (0, rk.i)(kk);
        return !!(jk && this.isClaimable(kk, 1e3 * Rk) && this.isScopeUnlockable(jk.scope)) && (this.record.claims[kk] = Rk, !0)
      }
      getClaimSteps(kk) {
        const Rk = kk.map((kk => this.qA.getDefinition(kk))),
          jk = Rk.map((kk => kk ? (0, Yk.S)(kk) : 0));
        let rk = this.getXp();
        for (const Yk of jk) rk -= Yk;
        let Qk = (0, Uk.k)(rk).level;
        return kk.map(((kk, Yk) => {
          var wk;
          rk += jk[Yk];
          const Tk = (0, Uk.k)(rk).level,
            ck = Rk[Yk],
            Ak = {
              key: kk,
              xp: ck ? (0, yk.f)(ck, 1e3 * (null !== (wk = this.record.claims[kk]) && void 0 !== wk ? wk : 0)) : 0,
              newLevel: Tk > Qk ? Tk : null
            };
          return Qk = Tk, Ak
        }))
      }
      setShowcase(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const jk = kk.length <= wk.h && new Set(kk).size === kk.length && kk.every((kk => this.isUnlocked(kk) && null !== this.qA.getDefinition(kk) && this.release.isKeyShown(kk)));
        return jk && (this.record.showcase = [...kk], this.record.showcaseChosenAt = Math.max(Rk, this.record.showcaseChosenAt + 1)), jk
      }
      unlockStoredTargets(kk, Rk) {
        const jk = this.qA.getAchievementSet(kk);
        return jk ? Object.keys(jk.counters).flatMap((kk => "derived" === (0, Yk.y)(jk, kk) ? [] : this.unlockReachedTargets(jk, kk, Rk))) : []
      }
      getStoredCounterSet(kk, Rk, jk) {
        const rk = this.qA.getAchievementSet(kk);
        return rk && Object.hasOwn(rk.counters, Rk) && (0, Yk.y)(rk, Rk) === jk ? rk : null
      }
      addToSum(kk, Rk, jk) {
        var Yk;
        const Qk = this.getStoredCounterSet(kk, Rk, "sum");
        if (!Qk || !(Number.isSafeInteger(jk) && jk > 0)) return console.warn(`Ignored achievement increment of ${kk}/${Rk} by ${jk}`), null;
        const wk = (0, rk.g)(kk, Rk);
        return this.record.counters[wk] = (null !== (Yk = this.record.counters[wk]) && void 0 !== Yk ? Yk : 0) + jk, Qk
      }
      unlockReachedTargets(kk, Rk, jk) {
        const Yk = this.unlockTargetsAt(kk, Rk, this.record.counters[(0, rk.g)(kk.scope, Rk)], jk);
        return Yk.length > 0 ? [...Yk, ...this.evaluateDerivedUnlocks(jk)] : []
      }
      unlockTargetsAt(kk, Rk, jk, Qk) {
        const wk = [];
        if (!this.isScopeUnlockable(kk.scope)) return wk;
        for (const Tk of (0, Yk.D)(kk, Rk)) {
          const Rk = (0, rk.g)(kk.scope, Tk),
            ck = kk.achievements[Tk];
          !(0, Yk.X)(ck, 1e3 * Qk) && !this.isUnlocked(Rk) && jk >= ck.progress.target && (this.record.unlocks[Rk] = Qk, this.record.showcase = (0, Ak.d)(this.qA, Rk, this.record.showcase), wk.push(Rk))
        }
        return wk
      }
    }
    var Gk = jk(5119);
    const Lk = (0, rk.g)(Yk.V, "modes_played");

    function Dk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qk.f,
        jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Gk.s)();
      const rk = {
          ...(0, wk.l)(),
          unlocks: {
            ...kk.unlocks
          },
          claims: {
            ...kk.claims
          },
          counters: {
            ...kk.counters
          }
        },
        Yk = (0, Tk.b)(Rk, kk.releasedScopes),
        ck = new Ek(rk, Rk, void 0, Yk),
        yk = {
          ...kk.counters
        };
      for (const [Qk, wk] of Object.entries(ck.getShownDerivedCounters())) Qk !== Lk && (yk[Qk] = wk);
      const Uk = ck.getClaimableKeys(jk);
      return {
        hasRecord: kk.hasRecord,
        releasedScopes: kk.releasedScopes,
        shown: Yk.shown,
        scopes: [...kk.scopes],
        rewardScopes: [...kk.rewardScopes],
        unlocks: kk.unlocks,
        claims: kk.claims,
        counters: yk,
        xp: ck.getXp(),
        level: ck.getLevel(),
        unclaimed: Uk,
        claimable: Uk.filter((jk => Rk.isClaimableIn(jk, kk.rewardScopes))),
        showcase: Yk.shown.getKnownKeys(kk.showcase),
        creatorGames: kk.creatorGames,
        creatorSet: kk.creatorSet,
        companions: kk.companions,
        ...!0 === kk.hidden && {
          hidden: !0
        }
      }
    }
  },
  44349: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      AchievementClientState: () => Bk,
      achievementClientState: () => lk
    });
    var rk = jk(163),
      Yk = jk(29),
      Qk = jk(38636),
      wk = jk(42400),
      Tk = jk(41835),
      ck = jk(4484),
      yk = jk(44340),
      Uk = jk(44335),
      Ak = jk(44351),
      Ck = jk(44357),
      Ek = jk(44318),
      Gk = jk(2604),
      Lk = jk(1802),
      Dk = jk(1811);
    class bk {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(kk) {
        return this.listeners.add(kk), this.held.length > 0 && queueMicrotask((() => {
          const kk = this.held;
          this.held = [];
          for (const Rk of kk) this.tell(Rk)
        })), () => {
          this.listeners.delete(kk)
        }
      }
      emit(kk) {
        0 === this.listeners.size ? this.held.push(kk) : this.tell(kk)
      }
      dropHeld() {
        this.held = []
      }
      tell(kk) {
        for (const Rk of this.listeners) Rk(kk)
      }
    }
    class Bk {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qk.f;
        this.sender = kk, this.qA = Rk, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new bk, this.backfills = new bk, this.claimed = new bk, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(Ik())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(kk) {
        return this.listeners.add(kk), this.stopWatchingClaimXp ??= (0, Ck.c)((() => {
          this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
        })), () => {
          var Rk;
          (this.listeners.delete(kk), 0 === this.listeners.size) && (null === (Rk = this.stopWatchingClaimXp) || void 0 === Rk || Rk.call(this), this.stopWatchingClaimXp = null)
        }
      }
      onUnlock(kk) {
        return this.unlocks.subscribe(kk)
      }
      onBackfill(kk) {
        return this.backfills.subscribe(kk)
      }
      onClaimed(kk) {
        return this.claimed.subscribe(kk)
      }
      setRequestSender(kk) {
        const Rk = this.sender;
        return this.sender = kk, Rk
      }
      applyServerMessage(kk) {
        const Rk = (0, wk.k)(kk);
        Rk && this.apply(Rk)
      }
      setShowcase(kk) {
        return kk.length <= Tk.h && new Set(kk).size === kk.length && kk.every((kk => Object.hasOwn(this.snapshot.unlocks, kk) && null !== this.snapshot.shown.getDefinition(kk))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...kk]
        }, {
          ...this.snapshot,
          showcase: [...kk]
        })
      }
      claim(kk) {
        const Rk = [...new Set(kk)].filter((kk => this.snapshot.claimable.includes(kk)));
        let jk = !1;
        for (let rk = 0; rk < Rk.length; rk += wk.e) {
          const kk = Rk.slice(rk, rk + wk.e);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: kk
            }, this.withClaimed(kk))) break;
          jk = !0
        }
        return jk
      }
      claimAll(kk) {
        const Rk = this.snapshot.claimable.filter((Rk => {
          var jk;
          return null === kk || (null === (jk = (0, ck.i)(Rk)) || void 0 === jk ? void 0 : jk.scope) === kk
        }));
        return Rk.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: kk
        }, this.withClaimed(Rk))
      }
      sendShown(kk, Rk) {
        const jk = this.snapshot;
        return this.snapshot = Rk, this.notify(), !!this.sender.send(kk) || (this.snapshot === Rk && (this.snapshot = jk, this.notify()), !1)
      }
      apply(kk) {
        switch (kk.achKind) {
          case "snapshot":
            return void this.applySnapshot(kk);
          case "unlock":
            return void this.applyUnlock(kk);
          case "claimed": {
            const Rk = (0, Ak.d)(kk);
            return this.markClaimed(Rk.keys), this.claimed.emit(Rk), void Yk.l.EA("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...kk.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const Rk of kk.achKeys) this.announced.add(Rk);
            return void this.backfills.emit({
              scope: kk.achScope,
              keys: kk.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(kk.achShown)
        }
      }
      applyShown(kk) {
        const Rk = !kk;
        if (Rk !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), Rk)
            for (const kk of [this.unlocks, this.backfills, this.claimed]) kk.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...Ik(),
            ...Rk ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(kk) {
        var Rk;
        const jk = kk.achCreatorSet;
        for (const rk of this.announced) Object.hasOwn(kk.achUnlocks, rk) || this.announced.delete(rk);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (Rk = kk.achReleasedScopes) && void 0 !== Rk ? Rk : [],
          scopes: kk.achScopes,
          rewardScopes: kk.achRewardScopes,
          unlocks: dk(kk.achUnlocks),
          claims: dk(kk.achClaims),
          counters: dk(kk.achCounters),
          companions: dk(kk.achCompanions),
          showcase: kk.achShowcase,
          creatorGames: kk.achCreatorGames.map((kk => {
            let {
              achScope: Rk,
              achGameName: jk,
              achPlayedAt: rk
            } = kk;
            return {
              scope: Rk,
              name: jk,
              playedAt: rk
            }
          })),
          creatorSet: jk && {
            game: {
              scope: jk.achScope,
              name: jk.achGameName
            },
            achievements: jk.achAchievements.map((kk => {
              let {
                achId: Rk,
                achTitle: jk,
                achDescription: rk,
                achTarget: Yk
              } = kk;
              return {
                id: Rk,
                title: jk,
                description: rk,
                ...null === Yk ? {} : {
                  target: Yk
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(kk) {
        const {
          achKey: Rk
        } = kk;
        if (this.announced.has(Rk)) return;
        this.announced.add(Rk);
        const jk = {
            ...this.snapshot.unlocks,
            [Rk]: kk.achUnlockedAt
          },
          rk = (0, yk.d)(this.qA, Rk, this.snapshot.showcase),
          Yk = this.withCreatorGameFirst(Rk, kk.achUnlockedAt),
          Qk = kk.achWith,
          wk = null === Qk ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [Rk]: Qk
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: jk,
          showcase: rk,
          creatorGames: Yk,
          companions: wk
        }), this.notify(), this.unlocks.emit({
          key: Rk,
          unlockedAt: kk.achUnlockedAt,
          companion: Qk
        })
      }
      markClaimed(kk) {
        const Rk = this.withClaimed(kk);
        Rk !== this.snapshot && (this.snapshot = Rk, this.notify())
      }
      withClaimed(kk) {
        const Rk = kk.filter((kk => !Object.hasOwn(this.snapshot.claims, kk)));
        if (0 === Rk.length) return this.snapshot;
        const jk = Math.floor(Date.now() / 1e3),
          rk = dk(this.snapshot.claims);
        for (const Yk of Rk) rk[Yk] = jk;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: rk
        })
      }
      withCreatorGameFirst(kk, Rk) {
        var jk;
        const {
          creatorGames: rk,
          creatorSet: Yk
        } = this.snapshot, Qk = null === (jk = (0, ck.i)(kk)) || void 0 === jk ? void 0 : jk.scope;
        if (!Yk || Qk !== Yk.game.scope) return rk;
        const wk = rk.filter((kk => kk.scope !== Qk));
        return [{
          scope: Qk,
          name: Yk.game.name,
          playedAt: Rk
        }, ...wk].slice(0, Tk.n)
      }
      buildSnapshot(kk) {
        return (0, Ek.d)(kk, this.qA)
      }
      notify() {
        for (const kk of this.listeners) kk()
      }
    }

    function Ik() {
      return {
        hasRecord: !1,
        releasedScopes: Uk.e.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, rk.h)(),
        claims: (0, rk.h)(),
        counters: (0, rk.h)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, rk.h)()
      }
    }

    function dk(kk) {
      const Rk = (0, rk.h)();
      for (const jk in kk) Rk[jk] = kk[jk];
      return Rk
    }
    const lk = new Bk(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, Dk.e.subscribe("connectedGameChanged", (() => {
          (0, Lk.e)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(kk) {
        if (null === (0, Lk.e)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, Lk.e)().websocketUrl), this.queued.push(kk);
        try {
          this.flush()
        } catch (Rk) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", Rk), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const kk = Date.now();
        for (; this.sentAtMs.length > 0 && kk - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const Rk = this.queued.shift();
          Gk.gameBridge.send("achievementRequest", Rk), this.sentAtMs.push(kk)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (kk) {
            this.dropQueued(), console.warn("Dropped achievement requests", kk)
          }
        }), this.sentAtMs[0] + 1e4 - kk))
      }
    })
  },
  44335: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Uk,
      f: () => ck,
      g: () => yk
    });
    var rk = jk(38645),
      Yk = jk(4494),
      Qk = jk(4484),
      wk = jk(4490);

    function Tk(kk) {
      return (0, Yk.d)() || rk.g.includes(kk)
    }

    function ck(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, Yk.d)() || (0, rk.e)(kk, Rk, jk)
    }

    function yk(kk, Rk) {
      return Rk === wk.V || (0, Qk.h)(Rk) || ("all" === kk || kk.includes(Rk)) && Tk(Rk)
    }
    const Uk = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, Yk.d)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(Uk)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  41436: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk,
      f: () => Lk,
      j: () => Gk,
      k: () => Ak
    });
    var rk = jk(39237);
    const Yk = !1,
      Qk = 12e3,
      wk = 101,
      Tk = rk.e,
      ck = (() => {
        const kk = (Qk / 1e3) ** (1 / (wk - 2)),
          Rk = 1e3 / Tk,
          jk = [0, 0];
        for (let rk = 2; rk <= wk; rk++) jk.push(jk[rk - 1] + Math.round(Rk * kk ** (rk - 2)) * Tk);
        return jk
      })();

    function yk(kk) {
      return kk < wk ? ck[kk + 1] - ck[kk] : Qk
    }

    function Uk(kk) {
      return kk <= wk ? ck[Math.max(kk, 1)] : ck[wk] + (kk - wk) * Qk
    }

    function Ak(kk) {
      let Rk;
      if (kk >= ck[wk]) Rk = wk + Math.floor((kk - ck[wk]) / Qk);
      else
        for (Rk = 1; ck[Rk + 1] <= kk;) Rk++;
      return {
        level: Rk,
        xpIntoLevel: kk - Uk(Rk),
        xpForNextLevel: yk(Rk)
      }
    }
    const Ck = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Ek = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function Gk(kk) {
      return Ek[function(kk) {
        var Rk;
        return (null !== (Rk = Ck.findLast((Rk => {
          let [, jk] = Rk;
          return kk >= jk
        }))) && void 0 !== Rk ? Rk : Ck[0])[0]
      }(kk)]
    }
    const Lk = "trophy"
  },
  41835: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => ck,
      h: () => Tk,
      l: () => Ck,
      n: () => yk,
      q: () => Ek
    });
    var rk = jk(163),
      Yk = jk(4484),
      Qk = jk(4490),
      wk = jk(4476);
    const Tk = 3,
      ck = 64,
      yk = 20,
      Uk = 64,
      Ak = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function Ck() {
      return {
        unlocks: (0, rk.h)(),
        claims: (0, rk.h)(),
        counters: (0, rk.h)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, rk.h)(),
        companions: (0, rk.h)(),
        announcedOutOfGame: [],
        schema: Ak,
        unknownFields: (0, rk.h)()
      }
    }

    function Ek(kk) {
      const Rk = new Set(kk.filter((kk => {
          var Rk;
          return "string" === typeof kk && (null === (Rk = (0, Yk.i)(kk)) || void 0 === Rk ? void 0 : Rk.scope) === Qk.V
        }))),
        jk = wk.c.filter((kk => Rk.has(kk)));
      return [...new Set([...jk, ...Rk])].slice(0, Uk)
    }
  },
  44326: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Lk
    });
    var rk = jk(163),
      Yk = jk(44335),
      Qk = jk(4484),
      wk = jk(38636),
      Tk = jk(4490);

    function ck(kk) {
      return (0, Tk.T)(kk, Number.POSITIVE_INFINITY)
    }

    function yk(kk) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ck(kk)).reduce(((Rk, jk) => Rk + (0, Tk.S)(kk.achievements[jk])), 0)
    }

    function Uk(kk, Rk, jk) {
      return ck(kk).filter((rk => {
        const Yk = kk.achievements[rk].progress;
        return (null === Yk || void 0 === Yk ? void 0 : Yk.counter) === Rk && Yk.target > jk
      }))
    }

    function Ak(kk) {
      const Rk = Rk => (0, Yk.f)(kk.scope, Rk),
        jk = Rk => (0, Yk.f)(kk.scope, Rk, "counter");
      return Object.keys(kk.achievements).every(Rk) && Object.keys(kk.counters).every(jk) ? kk : {
        ...kk,
        achievements: (0, rk.j)(kk.achievements, Rk),
        counters: (0, rk.j)(kk.counters, jk)
      }
    }
    class Ck {
      constructor(kk, Rk) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = kk => (0, Qk.h)(kk) || null !== this.shown.getAchievementSet(kk), this.isKeyShown = kk => {
          var Rk;
          const jk = null === (Rk = (0, Qk.i)(kk)) || void 0 === Rk ? void 0 : Rk.scope;
          return void 0 !== jk && ((0, Qk.h)(jk) || null !== this.shown.getDefinition(kk))
        }, this.isCounterShown = kk => {
          const Rk = (0, Qk.i)(kk);
          if (!Rk) return !1;
          if ((0, Qk.h)(Rk.scope)) return !0;
          const jk = this.shown.getAchievementSet(Rk.scope);
          return null !== jk && Object.hasOwn(jk.counters, Rk.name)
        };
        const jk = kk.sets.filter((jk => jk !== kk.globalSet && (0, Yk.g)(Rk, jk.scope))).map(Ak),
          rk = function(kk, Rk) {
            const jk = Rk.reduce(((kk, Rk) => kk + ck(Rk).length), 0),
              rk = Rk.filter((kk => ck(kk).length > 0)).length,
              Yk = [...Uk(kk, "achievements_unlocked", jk), ...Uk(kk, "games_mastered", rk)],
              Qk = ck(kk).flatMap((Rk => {
                const jk = kk.achievements[Rk].progress;
                return "achievement_xp" === (null === jk || void 0 === jk ? void 0 : jk.counter) ? [{
                  id: Rk,
                  target: jk.target
                }] : []
              })).sort(((kk, Rk) => kk.target - Rk.target)),
              wk = ck(kk).filter((kk => !Yk.includes(kk) && !Qk.some((Rk => Rk.id === kk))));
            let Ak = yk(kk, wk) + Rk.reduce(((kk, Rk) => kk + yk(Rk)), 0),
              Ck = 0;
            for (; Ck < Qk.length && Qk[Ck].target <= Ak;) Ak += (0, Tk.S)(kk.achievements[Qk[Ck].id]), Ck++;
            if (Yk.push(...Qk.slice(Ck).map((kk => kk.id))), 0 === Yk.length) return kk;
            const Ek = {
              ...kk.achievements
            };
            for (const Tk of Yk) delete Ek[Tk];
            return {
              ...kk,
              achievements: Ek
            }
          }(Ak(kk.globalSet), jk),
          Ck = [rk, ...jk],
          Ek = Ck.length === kk.sets.length && Ck.every((Rk => kk.sets.includes(Rk)));
        this.shown = Ek ? kk : new wk.e(Ck), this.scopes = Ck.map((kk => {
          let {
            scope: Rk
          } = kk;
          return Rk
        }))
      }
    }
    const Ek = new WeakMap,
      Gk = 16;

    function Lk(kk, Rk) {
      const jk = "all" === Rk ? "*" : [...Rk].sort().join(",");
      let rk = Ek.get(kk);
      rk || (rk = new Map, Ek.set(kk, rk));
      let Yk = rk.get(jk);
      return Yk || (rk.size >= Gk && rk.clear(), Yk = new Ck(kk, Rk), rk.set(jk, Yk)), Yk
    }
  },
  44340: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk
    });
    var rk = jk(4484),
      Yk = jk(4490);

    function Qk(kk, Rk) {
      var jk, Qk;
      const wk = (0, rk.i)(Rk),
        Tk = wk && kk.getAchievementSet(wk.scope),
        ck = null === (jk = kk.getDefinition(Rk)) || void 0 === jk || null === (Qk = jk.progress) || void 0 === Qk ? void 0 : Qk.counter;
      return Tk && void 0 !== ck ? (0, Yk.L)(Tk, ck).map((kk => (0, rk.g)(Tk.scope, kk))) : []
    }

    function wk(kk, Rk, jk) {
      const rk = kk.indexOf(Rk);
      return rk >= 0 && rk < kk.indexOf(jk) ? jk : Rk
    }

    function Tk(kk, Rk, jk) {
      const rk = Qk(kk, Rk),
        Yk = jk.map((kk => wk(rk, kk, Rk)));
      return [...new Set(Yk)]
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);