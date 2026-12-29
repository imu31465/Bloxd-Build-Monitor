export const id = 314;
export const ids = [314];
export const modules = {
  45165: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => ik
    });
    var Xk = Ck(42762),
      Sk = Ck(2787),
      Tk = Ck(5091);
    const wk = 1e3;

    function ik(kk) {
      let ek;
      const Ck = () => {
          clearTimeout(ek);
          const kk = (0, Tk.B)(),
            Ck = (0, Xk.h)(kk);
          null !== Ck && (ek = setTimeout(ik, Math.min(Ck - kk + wk, Sk.c)))
        },
        ik = () => {
          kk(), Ck()
        },
        Gk = (0, Tk.v)(ik);
      return Ck(), () => {
        clearTimeout(ek), Gk()
      }
    }
  },
  45159: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Tk,
      h: () => wk,
      k: () => Sk
    });
    var Xk = Ck(42333);

    function Sk(kk) {
      const ek = new Map;
      for (const Xk of kk) {
        var Ck;
        if (Xk) ek.set(Xk.currency, (null !== (Ck = ek.get(Xk.currency)) && void 0 !== Ck ? Ck : 0) + Xk.amount)
      }
      return [...ek].map((kk => {
        let [ek, Ck] = kk;
        return {
          currency: ek,
          amount: Ck
        }
      }))
    }

    function Tk(kk) {
      let ek = 0;
      for (const Ck of kk.achClaims) ek += Ck.achXp;
      return {
        keys: kk.achClaims.map((kk => {
          let {
            achKey: ek
          } = kk;
          return ek
        })),
        xp: ek,
        rewards: Sk(kk.achClaims.map((kk => {
          let {
            achReward: ek
          } = kk;
          return ek && {
            currency: ek.achCurrency,
            amount: ek.achAmount
          }
        }))),
        newLevel: Xk.e ? kk.achNewLevel : null
      }
    }

    function wk(kk, ek) {
      const Ck = [kk.newLevel, ek.newLevel].filter((kk => null !== kk));
      return {
        keys: [...kk.keys, ...ek.keys],
        xp: kk.xp + ek.xp,
        rewards: Sk([...kk.rewards, ...ek.rewards]),
        newLevel: 0 === Ck.length ? null : Math.max(...Ck)
      }
    }
  },
  45123: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Pk
    });
    var Xk = Ck(4974),
      Sk = Ck(4981),
      Tk = Ck(42752),
      wk = Ck(42773),
      ik = Ck(45130),
      Gk = Ck(40283),
      Vk = Ck(42762),
      Yk = Ck(42333),
      dk = Ck(45144),
      uk = Ck(4971);
    class Kk {
      constructor(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ik.c)(ek, "all");
        this.record = kk, this.Yd = ek, this.isScopeUnlockable = Ck, this.releaseNow = Xk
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
        return this.isUnlocked(kk) && !this.isClaimed(kk) && null !== this.Yd.getDefinition(kk) && this.release.isKeyShown(kk)
      }
      isClaimable(kk, ek) {
        return this.isUnclaimed(kk) && this.Yd.givesClaimAt(kk, ek)
      }
      getUnclaimedKeys() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((ek => {
          var Ck;
          return this.isUnclaimed(ek) && (null === kk || (null === (Ck = (0, Xk.m)(ek)) || void 0 === Ck ? void 0 : Ck.scope) === kk)
        })).sort(((kk, ek) => this.record.unlocks[kk] - this.record.unlocks[ek]))
      }
      getClaimableKeys(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.getUnclaimedKeys(ek).filter((ek => this.Yd.givesClaimAt(ek, kk)))
      }
      getCounter(kk, ek) {
        var Ck;
        return kk === Sk.ib && Sk.C.includes(ek) ? this.getDerivedCounters()[ek] : null !== (Ck = this.record.counters[(0, Xk.h)(kk, ek)]) && void 0 !== Ck ? Ck : 0
      }
      getDerivedCounters() {
        const {
          shown: kk
        } = this.release;
        let ek = 0;
        for (const Xk in this.record.unlocks) !Xk.startsWith(`${Sk.ib}/`) && kk.getDefinition(Xk) && ek++;
        const Ck = kk.sets.filter((ek => ek !== kk.globalSet && this.isSetMastered(ek))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: ek,
          achievement_xp: this.getAchievementXp(),
          games_mastered: Ck
        }
      }
      getShownDerivedCounters() {
        const kk = this.getDerivedCounters(),
          ek = {};
        for (const Ck of Sk.C) {
          const Tk = (0, Xk.h)(Sk.ib, Ck);
          this.release.isCounterShown(Tk) && (ek[Tk] = kk[Ck])
        }
        return ek
      }
      getAchievementXp() {
        let kk = 0;
        for (const ek in this.record.claims) {
          const Ck = this.Yd.getDefinition(ek);
          Ck && this.isUnlocked(ek) && (kk += (0, Sk.bb)(Ck))
        }
        return kk
      }
      getPlayXp() {
        var kk;
        return Math.floor(null !== (kk = this.record.counters[Xk.e]) && void 0 !== kk ? kk : 0) * Gk.c
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, Yk.o)(this.getXp())
      }
      isSetMastered(kk) {
        const ek = (0, Sk.fb)(kk);
        return (0, Sk.fb)(kk, Number.POSITIVE_INFINITY).length > 0 && ek.length > 0 && ek.every((ek => this.isUnlocked((0, Xk.h)(kk.scope, ek))))
      }
      applyIncrement(kk, ek, Ck, Xk) {
        const Sk = this.addToSum(kk, ek, Ck);
        return Sk ? this.unlockReachedTargets(Sk, ek, Xk) : []
      }
      unlockCounterTargets(kk, ek, Ck) {
        const Xk = this.getStoredCounterSet(kk, ek, "sum");
        return Xk ? this.unlockReachedTargets(Xk, ek, Ck) : []
      }
      applyMax(kk, ek, Ck, Xk) {
        return this.raiseCounter(this.getStoredCounterSet(kk, ek, "max"), kk, ek, Ck, Xk)
      }
      seedCounter(kk, ek, Ck, Xk) {
        var Sk;
        return this.raiseCounter(null !== (Sk = this.getStoredCounterSet(kk, ek, "sum")) && void 0 !== Sk ? Sk : this.getStoredCounterSet(kk, ek, "max"), kk, ek, Ck, Xk)
      }
      raiseCounter(kk, ek, Ck, Sk, Tk) {
        var wk;
        if (!kk || !(Number.isSafeInteger(Sk) && Sk >= 0)) return console.warn(`Ignored achievement counter ${ek}/${Ck} raised to ${Sk}`), [];
        const ik = (0, Xk.h)(ek, Ck);
        return Sk <= (null !== (wk = this.record.counters[ik]) && void 0 !== wk ? wk : 0) ? [] : (this.record.counters[ik] = Sk, this.unlockReachedTargets(kk, Ck, Tk))
      }
      unlock(kk, ek, Ck) {
        return this.unlockWithoutMeta(kk, ek, Ck) ? [(0, Xk.h)(kk, ek), ...this.evaluateDerivedUnlocks(Ck)] : []
      }
      unlockWithoutMeta(kk, ek, Ck) {
        const Tk = (0, Xk.h)(kk, ek),
          wk = this.Yd.getDefinition(Tk);
        return !wk || wk.progress || (0, Sk.lb)(wk, 1e3 * Ck) ? (console.warn(`Ignored direct unlock of achievement ${Tk}`), !1) : !(this.isUnlocked(Tk) || !this.isScopeUnlockable(kk)) && (this.record.unlocks[Tk] = Ck, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: kk
        } = this.record, ek = uk.g.filter((ek => this.isUnlocked(ek) && !kk.includes(ek)));
        return this.record.announcedOutOfGame = (0, wk.r)([...kk, ...ek]), ek
      }
      markModePlayed(kk, ek) {
        const Ck = this.Yd.getModeKey(kk);
        return !this.record.modesPlayed.includes(Ck) && this.record.modesPlayed.length < wk.e && this.record.modesPlayed.push(Ck), this.evaluateDerivedUnlocks(ek)
      }
      evaluateDerivedUnlocks(kk) {
        const ek = this.release.shown.globalSet,
          Ck = [];
        let Xk;
        do {
          Xk = Ck.length;
          const Tk = this.getDerivedCounters();
          for (const Xk of Sk.C) Object.hasOwn(ek.counters, Xk) && Ck.push(...this.unlockTargetsAt(ek, Xk, Tk[Xk], kk))
        } while (Ck.length > Xk);
        return Ck
      }
      getUnlockSteps(kk) {
        return kk.map((kk => {
          const ek = this.Yd.getDefinition(kk);
          return {
            key: kk,
            unlockedAt: this.record.unlocks[kk],
            xp: ek ? (0, Sk.bb)(ek) : 0
          }
        }))
      }
      claimWithoutMeta(kk, ek) {
        const Ck = (0, Xk.m)(kk);
        return !!(Ck && this.isClaimable(kk, 1e3 * ek) && this.isScopeUnlockable(Ck.scope)) && (this.record.claims[kk] = ek, !0)
      }
      getClaimSteps(kk) {
        const ek = kk.map((kk => this.Yd.getDefinition(kk))),
          Ck = ek.map((kk => kk ? (0, Sk.bb)(kk) : 0));
        let Xk = this.getXp();
        for (const Sk of Ck) Xk -= Sk;
        let Tk = (0, Yk.o)(Xk).level;
        return kk.map(((kk, Sk) => {
          var wk;
          Xk += Ck[Sk];
          const ik = (0, Yk.o)(Xk).level,
            Gk = ek[Sk],
            dk = {
              key: kk,
              xp: Gk ? (0, Vk.f)(Gk, 1e3 * (null !== (wk = this.record.claims[kk]) && void 0 !== wk ? wk : 0)) : 0,
              newLevel: ik > Tk ? ik : null
            };
          return Tk = ik, dk
        }))
      }
      setShowcase(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Ck = kk.length <= wk.i && new Set(kk).size === kk.length && kk.every((kk => this.isUnlocked(kk) && null !== this.Yd.getDefinition(kk) && this.release.isKeyShown(kk)));
        return Ck && (this.record.showcase = [...kk], this.record.showcaseChosenAt = Math.max(ek, this.record.showcaseChosenAt + 1)), Ck
      }
      unlockStoredTargets(kk, ek) {
        const Ck = this.Yd.getAchievementSet(kk);
        return Ck ? Object.keys(Ck.counters).flatMap((kk => "derived" === (0, Sk.F)(Ck, kk) ? [] : this.unlockReachedTargets(Ck, kk, ek))) : []
      }
      getStoredCounterSet(kk, ek, Ck) {
        const Xk = this.Yd.getAchievementSet(kk);
        return Xk && Object.hasOwn(Xk.counters, ek) && (0, Sk.F)(Xk, ek) === Ck ? Xk : null
      }
      addToSum(kk, ek, Ck) {
        var Sk;
        const Tk = this.getStoredCounterSet(kk, ek, "sum");
        if (!Tk || ! function(kk) {
            return Number.isSafeInteger(kk) && kk > 0
          }(Ck)) return console.warn(`Ignored achievement increment of ${kk}/${ek} by ${Ck}`), null;
        const wk = (0, Xk.h)(kk, ek);
        return this.record.counters[wk] = (null !== (Sk = this.record.counters[wk]) && void 0 !== Sk ? Sk : 0) + Ck, Tk
      }
      unlockReachedTargets(kk, ek, Ck) {
        const Sk = this.unlockTargetsAt(kk, ek, this.record.counters[(0, Xk.h)(kk.scope, ek)], Ck);
        return Sk.length > 0 ? [...Sk, ...this.evaluateDerivedUnlocks(Ck)] : []
      }
      unlockTargetsAt(kk, ek, Ck, Tk) {
        const wk = [];
        if (!this.isScopeUnlockable(kk.scope)) return wk;
        for (const ik of (0, Sk.P)(kk, ek)) {
          const ek = (0, Xk.h)(kk.scope, ik),
            Gk = kk.achievements[ik];
          !(0, Sk.lb)(Gk, 1e3 * Tk) && !this.isUnlocked(ek) && Ck >= Gk.progress.target && (this.record.unlocks[ek] = Tk, this.record.showcase = (0, dk.e)(this.Yd, ek, this.record.showcase), wk.push(ek))
        }
        return wk
      }
    }
    var Qk = Ck(5091);
    const Jk = (0, Xk.h)(Sk.ib, "modes_played");

    function Pk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tk.g,
        Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Qk.B)();
      const Xk = {
          ...(0, wk.m)(),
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
        Sk = (0, ik.c)(ek, kk.releasedScopes),
        Gk = new Kk(Xk, ek, void 0, Sk),
        Vk = {
          ...kk.counters
        };
      for (const [Tk, wk] of Object.entries(Gk.getShownDerivedCounters())) Tk !== Jk && (Vk[Tk] = wk);
      const Yk = Gk.getClaimableKeys(Ck);
      return {
        hasRecord: kk.hasRecord,
        releasedScopes: kk.releasedScopes,
        shown: Sk.shown,
        scopes: [...kk.scopes],
        rewardScopes: [...kk.rewardScopes],
        unlocks: kk.unlocks,
        claims: kk.claims,
        counters: Vk,
        xp: Gk.getXp(),
        level: Gk.getLevel(),
        unclaimed: Yk,
        claimable: Yk.filter((Ck => ek.isClaimableIn(Ck, kk.rewardScopes))),
        showcase: Sk.shown.getKnownKeys(kk.showcase),
        creatorGames: kk.creatorGames,
        creatorSet: kk.creatorSet,
        companions: kk.companions,
        ...!0 === kk.hidden && {
          hidden: !0
        }
      }
    }
  },
  45155: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      AchievementClientState: () => ck,
      achievementClientState: () => Uk
    });
    var Xk = Ck(145),
      Sk = Ck(26),
      Tk = Ck(42752),
      wk = Ck(43201),
      ik = Ck(42773),
      Gk = Ck(4974),
      Vk = Ck(45144),
      Yk = Ck(45135),
      dk = Ck(45159),
      uk = Ck(45165),
      Kk = Ck(45123),
      Qk = Ck(2756),
      Jk = Ck(1808),
      Pk = Ck(1820);
    class xk {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(kk) {
        return this.listeners.add(kk), this.held.length > 0 && queueMicrotask((() => {
          const kk = this.held;
          this.held = [];
          for (const ek of kk) this.tell(ek)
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
        for (const ek of this.listeners) ek(kk)
      }
    }
    class ck {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Tk.g;
        this.sender = kk, this.Yd = ek, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new xk, this.backfills = new xk, this.claimed = new xk, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(Ak())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(kk) {
        return this.listeners.add(kk), this.stopWatchingClaimXp ??= (0, uk.e)((() => {
          this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
        })), () => {
          var ek;
          (this.listeners.delete(kk), 0 === this.listeners.size) && (null === (ek = this.stopWatchingClaimXp) || void 0 === ek || ek.call(this), this.stopWatchingClaimXp = null)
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
        const ek = this.sender;
        return this.sender = kk, ek
      }
      applyServerMessage(kk) {
        const ek = (0, wk.e)(kk);
        ek && this.apply(ek)
      }
      setShowcase(kk) {
        return kk.length <= ik.i && new Set(kk).size === kk.length && kk.every((kk => Object.hasOwn(this.snapshot.unlocks, kk) && null !== this.snapshot.shown.getDefinition(kk))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...kk]
        }, {
          ...this.snapshot,
          showcase: [...kk]
        })
      }
      claim(kk) {
        const ek = [...new Set(kk)].filter((kk => this.snapshot.claimable.includes(kk)));
        let Ck = !1;
        for (let Xk = 0; Xk < ek.length; Xk += wk.b) {
          const kk = ek.slice(Xk, Xk + wk.b);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: kk
            }, this.withClaimed(kk))) break;
          Ck = !0
        }
        return Ck
      }
      claimAll(kk) {
        const ek = this.snapshot.claimable.filter((ek => {
          var Ck;
          return null === kk || (null === (Ck = (0, Gk.m)(ek)) || void 0 === Ck ? void 0 : Ck.scope) === kk
        }));
        return ek.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: kk
        }, this.withClaimed(ek))
      }
      sendShown(kk, ek) {
        const Ck = this.snapshot;
        return this.snapshot = ek, this.notify(), !!this.sender.send(kk) || (this.snapshot === ek && (this.snapshot = Ck, this.notify()), !1)
      }
      apply(kk) {
        switch (kk.achKind) {
          case "snapshot":
            return void this.applySnapshot(kk);
          case "unlock":
            return void this.applyUnlock(kk);
          case "claimed": {
            const ek = (0, dk.d)(kk);
            return this.markClaimed(ek.keys), this.claimed.emit(ek), void Sk.k.Xd("achievementsClaimed")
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
            for (const ek of kk.achKeys) this.announced.add(ek);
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
        const ek = !kk;
        if (ek !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), ek)
            for (const kk of [this.unlocks, this.backfills, this.claimed]) kk.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...Ak(),
            ...ek ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(kk) {
        var ek;
        const Ck = kk.achCreatorSet;
        for (const Xk of this.announced) Object.hasOwn(kk.achUnlocks, Xk) || this.announced.delete(Xk);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (ek = kk.achReleasedScopes) && void 0 !== ek ? ek : [],
          scopes: kk.achScopes,
          rewardScopes: kk.achRewardScopes,
          unlocks: yk(kk.achUnlocks),
          claims: yk(kk.achClaims),
          counters: yk(kk.achCounters),
          companions: yk(kk.achCompanions),
          showcase: kk.achShowcase,
          creatorGames: kk.achCreatorGames.map((kk => {
            let {
              achScope: ek,
              achGameName: Ck,
              achPlayedAt: Xk
            } = kk;
            return {
              scope: ek,
              name: Ck,
              playedAt: Xk
            }
          })),
          creatorSet: Ck && {
            game: {
              scope: Ck.achScope,
              name: Ck.achGameName
            },
            achievements: Ck.achAchievements.map((kk => {
              let {
                achId: ek,
                achTitle: Ck,
                achDescription: Xk,
                achTarget: Sk
              } = kk;
              return {
                id: ek,
                title: Ck,
                description: Xk,
                ...null === Sk ? {} : {
                  target: Sk
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(kk) {
        const {
          achKey: ek
        } = kk;
        if (this.announced.has(ek)) return;
        this.announced.add(ek);
        const Ck = {
            ...this.snapshot.unlocks,
            [ek]: kk.achUnlockedAt
          },
          Xk = (0, Vk.e)(this.Yd, ek, this.snapshot.showcase),
          Sk = this.withCreatorGameFirst(ek, kk.achUnlockedAt),
          Tk = kk.achWith,
          wk = null === Tk ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [ek]: Tk
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: Ck,
          showcase: Xk,
          creatorGames: Sk,
          companions: wk
        }), this.notify(), this.unlocks.emit({
          key: ek,
          unlockedAt: kk.achUnlockedAt,
          companion: Tk
        })
      }
      markClaimed(kk) {
        const ek = this.withClaimed(kk);
        ek !== this.snapshot && (this.snapshot = ek, this.notify())
      }
      withClaimed(kk) {
        const ek = kk.filter((kk => !Object.hasOwn(this.snapshot.claims, kk)));
        if (0 === ek.length) return this.snapshot;
        const Ck = Math.floor(Date.now() / 1e3),
          Xk = yk(this.snapshot.claims);
        for (const Sk of ek) Xk[Sk] = Ck;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: Xk
        })
      }
      withCreatorGameFirst(kk, ek) {
        var Ck;
        const {
          creatorGames: Xk,
          creatorSet: Sk
        } = this.snapshot, Tk = null === (Ck = (0, Gk.m)(kk)) || void 0 === Ck ? void 0 : Ck.scope;
        if (!Sk || Tk !== Sk.game.scope) return Xk;
        const wk = Xk.filter((kk => kk.scope !== Tk));
        return [{
          scope: Tk,
          name: Sk.game.name,
          playedAt: ek
        }, ...wk].slice(0, ik.n)
      }
      buildSnapshot(kk) {
        return (0, Kk.c)(kk, this.Yd)
      }
      notify() {
        for (const kk of this.listeners) kk()
      }
    }

    function Ak() {
      return {
        hasRecord: !1,
        releasedScopes: Yk.b.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, Xk.j)(),
        claims: (0, Xk.j)(),
        counters: (0, Xk.j)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, Xk.j)()
      }
    }

    function yk(kk) {
      const ek = (0, Xk.j)();
      for (const Ck in kk) ek[Ck] = kk[Ck];
      return ek
    }
    const Uk = new ck(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, Pk.d.subscribe("connectedGameChanged", (() => {
          (0, Jk.c)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(kk) {
        if (null === (0, Jk.c)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, Jk.c)().websocketUrl), this.queued.push(kk);
        try {
          this.flush()
        } catch (ek) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", ek), !1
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
          const ek = this.queued.shift();
          Qk.gameBridge.send("achievementRequest", ek), this.sentAtMs.push(kk)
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
  45135: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Yk,
      f: () => Gk,
      h: () => Vk
    });
    var Xk = Ck(42759),
      Sk = Ck(4988),
      Tk = Ck(4974),
      wk = Ck(4981);

    function ik(kk) {
      return (0, Sk.g)() || Xk.h.includes(kk)
    }

    function Gk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, Sk.g)() || (0, Xk.f)(kk, ek, Ck)
    }

    function Vk(kk, ek) {
      return ek === wk.ib || (0, Tk.k)(ek) || ("all" === kk || kk.includes(ek)) && ik(ek)
    }
    const Yk = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, Sk.g)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(Yk)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  42333: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk,
      i: () => Jk,
      k: () => Qk,
      o: () => dk
    });
    var Xk = Ck(40283);
    const Sk = !1,
      Tk = 12e3,
      wk = 101,
      ik = Xk.c,
      Gk = (() => {
        const kk = (Tk / 1e3) ** (1 / (wk - 2)),
          ek = 1e3 / ik,
          Ck = [0, 0];
        for (let Xk = 2; Xk <= wk; Xk++) Ck.push(Ck[Xk - 1] + Math.round(ek * kk ** (Xk - 2)) * ik);
        return Ck
      })();

    function Vk(kk) {
      return kk < wk ? Gk[kk + 1] - Gk[kk] : Tk
    }

    function Yk(kk) {
      return kk <= wk ? Gk[Math.max(kk, 1)] : Gk[wk] + (kk - wk) * Tk
    }

    function dk(kk) {
      let ek;
      if (kk >= Gk[wk]) ek = wk + Math.floor((kk - Gk[wk]) / Tk);
      else
        for (ek = 1; Gk[ek + 1] <= kk;) ek++;
      return {
        level: ek,
        xpIntoLevel: kk - Yk(ek),
        xpForNextLevel: Vk(ek)
      }
    }
    const uk = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Kk = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function Qk(kk) {
      return Kk[function(kk) {
        var ek;
        return (null !== (ek = uk.findLast((ek => {
          let [, Ck] = ek;
          return kk >= Ck
        }))) && void 0 !== ek ? ek : uk[0])[0]
      }(kk)]
    }
    const Jk = "trophy"
  },
  42773: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Gk,
      i: () => ik,
      m: () => uk,
      n: () => Vk,
      r: () => Kk
    });
    var Xk = Ck(145),
      Sk = Ck(4974),
      Tk = Ck(4981),
      wk = Ck(4971);
    const ik = 3,
      Gk = 64,
      Vk = 20,
      Yk = 64,
      dk = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "allowanceFullAt", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function uk() {
      return {
        unlocks: (0, Xk.j)(),
        claims: (0, Xk.j)(),
        counters: (0, Xk.j)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, Xk.j)(),
        companions: (0, Xk.j)(),
        announcedOutOfGame: [],
        allowanceFullAt: (0, Xk.j)(),
        schema: dk,
        unknownFields: (0, Xk.j)()
      }
    }

    function Kk(kk) {
      const ek = new Set(kk.filter((kk => {
          var ek;
          return "string" === typeof kk && (null === (ek = (0, Sk.m)(kk)) || void 0 === ek ? void 0 : ek.scope) === Tk.ib
        }))),
        Ck = wk.g.filter((kk => ek.has(kk)));
      return [...new Set([...Ck, ...ek])].slice(0, Yk)
    }
  },
  45130: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Jk
    });
    var Xk = Ck(145),
      Sk = Ck(45135),
      Tk = Ck(4974),
      wk = Ck(42752),
      ik = Ck(4981);

    function Gk(kk) {
      return (0, ik.fb)(kk, Number.POSITIVE_INFINITY)
    }

    function Vk(kk) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gk(kk)).reduce(((ek, Ck) => ek + (0, ik.bb)(kk.achievements[Ck])), 0)
    }

    function Yk(kk, ek, Ck) {
      return Gk(kk).filter((Xk => {
        const Sk = kk.achievements[Xk].progress;
        return (null === Sk || void 0 === Sk ? void 0 : Sk.counter) === ek && Sk.target > Ck
      }))
    }

    function dk(kk) {
      const ek = ek => (0, Sk.f)(kk.scope, ek),
        Ck = ek => (0, Sk.f)(kk.scope, ek, "counter");
      return Object.keys(kk.achievements).every(ek) && Object.keys(kk.counters).every(Ck) ? kk : {
        ...kk,
        achievements: (0, Xk.l)(kk.achievements, ek),
        counters: (0, Xk.l)(kk.counters, Ck)
      }
    }
    class uk {
      constructor(kk, ek) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = kk => (0, Tk.k)(kk) || null !== this.shown.getAchievementSet(kk), this.isKeyShown = kk => {
          var ek;
          const Ck = null === (ek = (0, Tk.m)(kk)) || void 0 === ek ? void 0 : ek.scope;
          return void 0 !== Ck && ((0, Tk.k)(Ck) || null !== this.shown.getDefinition(kk))
        }, this.isCounterShown = kk => {
          const ek = (0, Tk.m)(kk);
          if (!ek) return !1;
          if ((0, Tk.k)(ek.scope)) return !0;
          const Ck = this.shown.getAchievementSet(ek.scope);
          return null !== Ck && Object.hasOwn(Ck.counters, ek.name)
        };
        const Ck = kk.sets.filter((Ck => Ck !== kk.globalSet && (0, Sk.h)(ek, Ck.scope))).map(dk),
          Xk = function(kk, ek) {
            const Ck = ek.reduce(((kk, ek) => kk + Gk(ek).length), 0),
              Xk = ek.filter((kk => Gk(kk).length > 0)).length,
              Sk = [...Yk(kk, "achievements_unlocked", Ck), ...Yk(kk, "games_mastered", Xk)],
              Tk = Gk(kk).flatMap((ek => {
                const Ck = kk.achievements[ek].progress;
                return "achievement_xp" === (null === Ck || void 0 === Ck ? void 0 : Ck.counter) ? [{
                  id: ek,
                  target: Ck.target
                }] : []
              })).sort(((kk, ek) => kk.target - ek.target)),
              wk = Gk(kk).filter((kk => !Sk.includes(kk) && !Tk.some((ek => ek.id === kk))));
            let dk = Vk(kk, wk) + ek.reduce(((kk, ek) => kk + Vk(ek)), 0),
              uk = 0;
            for (; uk < Tk.length && Tk[uk].target <= dk;) dk += (0, ik.bb)(kk.achievements[Tk[uk].id]), uk++;
            if (Sk.push(...Tk.slice(uk).map((kk => kk.id))), 0 === Sk.length) return kk;
            const Kk = {
              ...kk.achievements
            };
            for (const ik of Sk) delete Kk[ik];
            return {
              ...kk,
              achievements: Kk
            }
          }(dk(kk.globalSet), Ck),
          uk = [Xk, ...Ck],
          Kk = uk.length === kk.sets.length && uk.every((ek => kk.sets.includes(ek)));
        this.shown = Kk ? kk : new wk.d(uk), this.scopes = uk.map((kk => {
          let {
            scope: ek
          } = kk;
          return ek
        }))
      }
    }
    const Kk = new WeakMap,
      Qk = 16;

    function Jk(kk, ek) {
      const Ck = "all" === ek ? "*" : [...ek].sort().join(",");
      let Xk = Kk.get(kk);
      Xk || (Xk = new Map, Kk.set(kk, Xk));
      let Sk = Xk.get(Ck);
      return Sk || (Xk.size >= Qk && Xk.clear(), Sk = new uk(kk, ek), Xk.set(Ck, Sk)), Sk
    }
  },
  45144: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => ik
    });
    var Xk = Ck(4974),
      Sk = Ck(4981);

    function Tk(kk, ek) {
      var Ck, Tk;
      const wk = (0, Xk.m)(ek),
        ik = wk && kk.getAchievementSet(wk.scope),
        Gk = null === (Ck = kk.getDefinition(ek)) || void 0 === Ck || null === (Tk = Ck.progress) || void 0 === Tk ? void 0 : Tk.counter;
      return ik && void 0 !== Gk ? (0, Sk.$)(ik, Gk).map((kk => (0, Xk.h)(ik.scope, kk))) : []
    }

    function wk(kk, ek, Ck) {
      const Xk = kk.indexOf(ek);
      return Xk >= 0 && Xk < kk.indexOf(Ck) ? Ck : ek
    }

    function ik(kk, ek, Ck) {
      const Xk = Tk(kk, ek),
        Sk = Ck.map((kk => wk(Xk, kk, ek)));
      return [...new Set(Sk)]
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);