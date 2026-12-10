export const id = 313;
export const ids = [313];
export const modules = {
  42282: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf,
      h: () => nf,
      k: () => ef
    });
    var bf = If(40063);

    function ef(ff) {
      const tf = new Map;
      for (const bf of ff) {
        var If;
        if (bf) tf.set(bf.currency, (null !== (If = tf.get(bf.currency)) && void 0 !== If ? If : 0) + bf.amount)
      }
      return [...tf].map((ff => {
        let [tf, If] = ff;
        return {
          currency: tf,
          amount: If
        }
      }))
    }

    function Lf(ff) {
      let tf = 0;
      for (const If of ff.achClaims) tf += If.achXp;
      return {
        keys: ff.achClaims.map((ff => {
          let {
            achKey: tf
          } = ff;
          return tf
        })),
        xp: tf,
        rewards: ef(ff.achClaims.map((ff => {
          let {
            achReward: tf
          } = ff;
          return tf && {
            currency: tf.achCurrency,
            amount: tf.achAmount
          }
        }))),
        newLevel: bf.d ? ff.achNewLevel : null
      }
    }

    function nf(ff, tf) {
      const If = [ff.newLevel, tf.newLevel].filter((ff => null !== ff));
      return {
        keys: [...ff.keys, ...tf.keys],
        xp: ff.xp + tf.xp,
        rewards: ef([...ff.rewards, ...tf.rewards]),
        newLevel: 0 === If.length ? null : Math.max(...If)
      }
    }
  },
  42284: (ff, tf, If) => {
    If.d(tf, {
      e: () => Xf
    });
    var bf = If(4145),
      ef = If(4147),
      Lf = If(40019),
      nf = If(40044),
      Ef = If(42293),
      af = If(37492),
      df = If(40063),
      sf = If(42305),
      Df = If(4136);
    class zf {
      constructor(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Ef.d)(tf, "all");
        this.record = ff, this.Ps = tf, this.isScopeUnlockable = If, this.releaseNow = bf
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(ff) {
        return Object.hasOwn(this.record.unlocks, ff)
      }
      isClaimed(ff) {
        return Object.hasOwn(this.record.claims, ff)
      }
      isClaimable(ff) {
        return this.isUnlocked(ff) && !this.isClaimed(ff) && null !== this.Ps.getDefinition(ff) && this.release.isKeyShown(ff)
      }
      getClaimableKeys() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((tf => {
          var If;
          return this.isClaimable(tf) && (null === ff || (null === (If = (0, bf.o)(tf)) || void 0 === If ? void 0 : If.scope) === ff)
        })).sort(((ff, tf) => this.record.unlocks[ff] - this.record.unlocks[tf]))
      }
      getCounter(ff, tf) {
        var If;
        return ff === ef.bb && ef.C.includes(tf) ? this.getDerivedCounters()[tf] : null !== (If = this.record.counters[(0, bf.i)(ff, tf)]) && void 0 !== If ? If : 0
      }
      getDerivedCounters() {
        const {
          shown: ff
        } = this.release;
        let tf = 0;
        for (const bf in this.record.unlocks) !bf.startsWith(`${ef.bb}/`) && ff.getDefinition(bf) && tf++;
        const If = ff.sets.filter((tf => tf !== ff.globalSet && this.isSetMastered(tf))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: tf,
          achievement_xp: this.getAchievementXp(),
          games_mastered: If
        }
      }
      getShownDerivedCounters() {
        const ff = this.getDerivedCounters(),
          tf = {};
        for (const If of ef.C) {
          const Lf = (0, bf.i)(ef.bb, If);
          this.release.isCounterShown(Lf) && (tf[Lf] = ff[If])
        }
        return tf
      }
      getAchievementXp() {
        let ff = 0;
        for (const tf in this.record.claims) {
          const If = this.Ps.getDefinition(tf);
          If && this.isUnlocked(tf) && (ff += (0, ef.$)(If))
        }
        return ff
      }
      getPlayXp() {
        var ff;
        return Math.floor(null !== (ff = this.record.counters[bf.e]) && void 0 !== ff ? ff : 0) * af.e
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, df.f)(this.getXp())
      }
      isSetMastered(ff) {
        const tf = (0, ef.ab)(ff);
        return (0, ef.ab)(ff, Number.POSITIVE_INFINITY).length > 0 && tf.length > 0 && tf.every((tf => this.isUnlocked((0, bf.i)(ff.scope, tf))))
      }
      applyIncrement(ff, tf, If, bf) {
        const ef = this.addToSum(ff, tf, If);
        return ef ? this.unlockReachedTargets(ef, tf, bf) : []
      }
      unlockCounterTargets(ff, tf, If) {
        const bf = this.getStoredCounterSet(ff, tf, "sum");
        return bf ? this.unlockReachedTargets(bf, tf, If) : []
      }
      applyMax(ff, tf, If, bf) {
        return this.raiseCounter(this.getStoredCounterSet(ff, tf, "max"), ff, tf, If, bf)
      }
      seedCounter(ff, tf, If, bf) {
        var ef;
        return this.raiseCounter(null !== (ef = this.getStoredCounterSet(ff, tf, "sum")) && void 0 !== ef ? ef : this.getStoredCounterSet(ff, tf, "max"), ff, tf, If, bf)
      }
      raiseCounter(ff, tf, If, ef, Lf) {
        var nf;
        if (!ff || !(Number.isSafeInteger(ef) && ef >= 0)) return console.warn(`Ignored achievement counter ${tf}/${If} raised to ${ef}`), [];
        const Ef = (0, bf.i)(tf, If);
        return ef <= (null !== (nf = this.record.counters[Ef]) && void 0 !== nf ? nf : 0) ? [] : (this.record.counters[Ef] = ef, this.unlockReachedTargets(ff, If, Lf))
      }
      unlock(ff, tf, If) {
        return this.unlockWithoutMeta(ff, tf, If) ? [(0, bf.i)(ff, tf), ...this.evaluateDerivedUnlocks(If)] : []
      }
      unlockWithoutMeta(ff, tf, If) {
        const Lf = (0, bf.i)(ff, tf),
          nf = this.Ps.getDefinition(Lf);
        return !nf || nf.progress || (0, ef.fb)(nf, 1e3 * If) ? (console.warn(`Ignored direct unlock of achievement ${Lf}`), !1) : !(this.isUnlocked(Lf) || !this.isScopeUnlockable(ff)) && (this.record.unlocks[Lf] = If, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: ff
        } = this.record, tf = Df.e.filter((tf => this.isUnlocked(tf) && !ff.includes(tf)));
        return this.record.announcedOutOfGame = (0, nf.p)([...ff, ...tf]), tf
      }
      markModePlayed(ff, tf) {
        const If = this.Ps.getModeKey(ff);
        return !this.record.modesPlayed.includes(If) && this.record.modesPlayed.length < nf.b && this.record.modesPlayed.push(If), this.evaluateDerivedUnlocks(tf)
      }
      evaluateDerivedUnlocks(ff) {
        const tf = this.release.shown.globalSet,
          If = [];
        let bf;
        do {
          bf = If.length;
          const Lf = this.getDerivedCounters();
          for (const bf of ef.C) Object.hasOwn(tf.counters, bf) && If.push(...this.unlockTargetsAt(tf, bf, Lf[bf], ff))
        } while (If.length > bf);
        return If
      }
      getUnlockSteps(ff) {
        return ff.map((ff => {
          const tf = this.Ps.getDefinition(ff);
          return {
            key: ff,
            unlockedAt: this.record.unlocks[ff],
            xp: tf ? (0, ef.$)(tf) : 0
          }
        }))
      }
      claimWithoutMeta(ff, tf) {
        const If = (0, bf.o)(ff);
        return !!(If && this.isClaimable(ff) && this.isScopeUnlockable(If.scope)) && (this.record.claims[ff] = tf, !0)
      }
      getClaimSteps(ff) {
        const tf = ff.map((ff => {
          const tf = this.Ps.getDefinition(ff);
          return tf ? (0, ef.$)(tf) : 0
        }));
        let If = this.getXp();
        for (const ef of tf) If -= ef;
        let bf = (0, df.f)(If).level;
        return ff.map(((ff, ef) => {
          If += tf[ef];
          const Lf = (0, df.f)(If).level,
            nf = {
              key: ff,
              xp: tf[ef],
              newLevel: Lf > bf ? Lf : null
            };
          return bf = Lf, nf
        }))
      }
      setShowcase(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const If = ff.length <= nf.e && new Set(ff).size === ff.length && ff.every((ff => this.isUnlocked(ff) && null !== this.Ps.getDefinition(ff) && this.release.isKeyShown(ff)));
        return If && (this.record.showcase = [...ff], this.record.showcaseChosenAt = Math.max(tf, this.record.showcaseChosenAt + 1)), If
      }
      unlockStoredTargets(ff, tf) {
        const If = this.Ps.getAchievementSet(ff);
        return If ? Object.keys(If.counters).flatMap((ff => "derived" === (0, ef.G)(If, ff) ? [] : this.unlockReachedTargets(If, ff, tf))) : []
      }
      getStoredCounterSet(ff, tf, If) {
        const bf = this.Ps.getAchievementSet(ff);
        return bf && Object.hasOwn(bf.counters, tf) && (0, ef.G)(bf, tf) === If ? bf : null
      }
      addToSum(ff, tf, If) {
        var ef;
        const Lf = this.getStoredCounterSet(ff, tf, "sum");
        if (!Lf || !(Number.isSafeInteger(If) && If > 0)) return console.warn(`Ignored achievement increment of ${ff}/${tf} by ${If}`), null;
        const nf = (0, bf.i)(ff, tf);
        return this.record.counters[nf] = (null !== (ef = this.record.counters[nf]) && void 0 !== ef ? ef : 0) + If, Lf
      }
      unlockReachedTargets(ff, tf, If) {
        const ef = this.unlockTargetsAt(ff, tf, this.record.counters[(0, bf.i)(ff.scope, tf)], If);
        return ef.length > 0 ? [...ef, ...this.evaluateDerivedUnlocks(If)] : []
      }
      unlockTargetsAt(ff, tf, If, Lf) {
        const nf = [];
        if (!this.isScopeUnlockable(ff.scope)) return nf;
        for (const Ef of (0, ef.Q)(ff, tf)) {
          const tf = (0, bf.i)(ff.scope, Ef),
            af = ff.achievements[Ef];
          !(0, ef.fb)(af, 1e3 * Lf) && !this.isUnlocked(tf) && If >= af.progress.target && (this.record.unlocks[tf] = Lf, this.record.showcase = (0, sf.e)(this.Ps, tf, this.record.showcase), nf.push(tf))
        }
        return nf
      }
    }
    const uf = (0, bf.i)(ef.bb, "modes_played");

    function Xf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lf.g;
      const If = {
          ...(0, nf.i)(),
          unlocks: {
            ...ff.unlocks
          },
          claims: {
            ...ff.claims
          },
          counters: {
            ...ff.counters
          }
        },
        bf = (0, Ef.d)(tf, ff.releasedScopes),
        ef = new zf(If, tf, void 0, bf),
        af = {
          ...ff.counters
        };
      for (const [Lf, nf] of Object.entries(ef.getShownDerivedCounters())) Lf !== uf && (af[Lf] = nf);
      const df = ef.getClaimableKeys();
      return {
        hasRecord: ff.hasRecord,
        releasedScopes: ff.releasedScopes,
        shown: bf.shown,
        scopes: [...ff.scopes],
        rewardScopes: [...ff.rewardScopes],
        unlocks: ff.unlocks,
        claims: ff.claims,
        counters: af,
        xp: ef.getXp(),
        level: ef.getLevel(),
        unclaimed: df,
        claimable: df.filter((If => tf.isClaimableIn(If, ff.rewardScopes))),
        showcase: bf.shown.getKnownKeys(ff.showcase),
        creatorGames: ff.creatorGames,
        creatorSet: ff.creatorSet,
        companions: ff.companions,
        ...!0 === ff.hidden && {
          hidden: !0
        }
      }
    }
  },
  42280: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      AchievementClientState: () => wf,
      achievementClientState: () => rf
    });
    var bf = If(125),
      ef = If(28),
      Lf = If(40019),
      nf = If(40655),
      Ef = If(40044),
      af = If(4145),
      df = If(42305),
      sf = If(42297),
      Df = If(42282),
      zf = If(42284),
      uf = If(2412),
      Xf = If(1628),
      of = If(1637);
    class Cf {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(ff) {
        return this.listeners.add(ff), this.held.length > 0 && queueMicrotask((() => {
          const ff = this.held;
          this.held = [];
          for (const tf of ff) this.tell(tf)
        })), () => {
          this.listeners.delete(ff)
        }
      }
      emit(ff) {
        0 === this.listeners.size ? this.held.push(ff) : this.tell(ff)
      }
      dropHeld() {
        this.held = []
      }
      tell(ff) {
        for (const tf of this.listeners) tf(ff)
      }
    }
    class wf {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lf.g;
        this.sender = ff, this.Ps = tf, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new Cf, this.backfills = new Cf, this.claimed = new Cf, this.announced = new Set, this.snapshot = this.buildSnapshot(Uf())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
      onUnlock(ff) {
        return this.unlocks.subscribe(ff)
      }
      onBackfill(ff) {
        return this.backfills.subscribe(ff)
      }
      onClaimed(ff) {
        return this.claimed.subscribe(ff)
      }
      setRequestSender(ff) {
        const tf = this.sender;
        return this.sender = ff, tf
      }
      applyServerMessage(ff) {
        const tf = (0, nf.g)(ff);
        tf && this.apply(tf)
      }
      setShowcase(ff) {
        return ff.length <= Ef.e && new Set(ff).size === ff.length && ff.every((ff => Object.hasOwn(this.snapshot.unlocks, ff) && null !== this.snapshot.shown.getDefinition(ff))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...ff]
        }, {
          ...this.snapshot,
          showcase: [...ff]
        })
      }
      claim(ff) {
        const tf = [...new Set(ff)].filter((ff => this.snapshot.claimable.includes(ff)));
        let If = !1;
        for (let bf = 0; bf < tf.length; bf += nf.b) {
          const ff = tf.slice(bf, bf + nf.b);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: ff
            }, this.withClaimed(ff))) break;
          If = !0
        }
        return If
      }
      claimAll(ff) {
        const tf = this.snapshot.claimable.filter((tf => {
          var If;
          return null === ff || (null === (If = (0, af.o)(tf)) || void 0 === If ? void 0 : If.scope) === ff
        }));
        return tf.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: ff
        }, this.withClaimed(tf))
      }
      sendShown(ff, tf) {
        const If = this.snapshot;
        return this.snapshot = tf, this.notify(), !!this.sender.send(ff) || (this.snapshot === tf && (this.snapshot = If, this.notify()), !1)
      }
      apply(ff) {
        switch (ff.achKind) {
          case "snapshot":
            return void this.applySnapshot(ff);
          case "unlock":
            return void this.applyUnlock(ff);
          case "claimed": {
            const tf = (0, Df.d)(ff);
            return this.markClaimed(tf.keys), this.claimed.emit(tf), void ef.f.Os("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...ff.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const tf of ff.achKeys) this.announced.add(tf);
            return void this.backfills.emit({
              scope: ff.achScope,
              keys: ff.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(ff.achShown)
        }
      }
      applyShown(ff) {
        const tf = !ff;
        if (tf !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), tf)
            for (const ff of [this.unlocks, this.backfills, this.claimed]) ff.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...Uf(),
            ...tf ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(ff) {
        var tf;
        const If = ff.achCreatorSet;
        for (const bf of this.announced) Object.hasOwn(ff.achUnlocks, bf) || this.announced.delete(bf);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (tf = ff.achReleasedScopes) && void 0 !== tf ? tf : [],
          scopes: ff.achScopes,
          rewardScopes: ff.achRewardScopes,
          unlocks: Jf(ff.achUnlocks),
          claims: Jf(ff.achClaims),
          counters: Jf(ff.achCounters),
          companions: Jf(ff.achCompanions),
          showcase: ff.achShowcase,
          creatorGames: ff.achCreatorGames.map((ff => {
            let {
              achScope: tf,
              achGameName: If,
              achPlayedAt: bf
            } = ff;
            return {
              scope: tf,
              name: If,
              playedAt: bf
            }
          })),
          creatorSet: If && {
            game: {
              scope: If.achScope,
              name: If.achGameName
            },
            achievements: If.achAchievements.map((ff => {
              let {
                achId: tf,
                achTitle: If,
                achDescription: bf,
                achTarget: ef
              } = ff;
              return {
                id: tf,
                title: If,
                description: bf,
                ...null === ef ? {} : {
                  target: ef
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(ff) {
        const {
          achKey: tf
        } = ff;
        if (this.announced.has(tf)) return;
        this.announced.add(tf);
        const If = {
            ...this.snapshot.unlocks,
            [tf]: ff.achUnlockedAt
          },
          bf = (0, df.e)(this.Ps, tf, this.snapshot.showcase),
          ef = this.withCreatorGameFirst(tf, ff.achUnlockedAt),
          Lf = ff.achWith,
          nf = null === Lf ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [tf]: Lf
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: If,
          showcase: bf,
          creatorGames: ef,
          companions: nf
        }), this.notify(), this.unlocks.emit({
          key: tf,
          unlockedAt: ff.achUnlockedAt,
          companion: Lf
        })
      }
      markClaimed(ff) {
        const tf = this.withClaimed(ff);
        tf !== this.snapshot && (this.snapshot = tf, this.notify())
      }
      withClaimed(ff) {
        const tf = ff.filter((ff => !Object.hasOwn(this.snapshot.claims, ff)));
        if (0 === tf.length) return this.snapshot;
        const If = Math.floor(Date.now() / 1e3),
          bf = Jf(this.snapshot.claims);
        for (const ef of tf) bf[ef] = If;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: bf
        })
      }
      withCreatorGameFirst(ff, tf) {
        var If;
        const {
          creatorGames: bf,
          creatorSet: ef
        } = this.snapshot, Lf = null === (If = (0, af.o)(ff)) || void 0 === If ? void 0 : If.scope;
        if (!ef || Lf !== ef.game.scope) return bf;
        const nf = bf.filter((ff => ff.scope !== Lf));
        return [{
          scope: Lf,
          name: ef.game.name,
          playedAt: tf
        }, ...nf].slice(0, Ef.m)
      }
      buildSnapshot(ff) {
        return (0, zf.e)(ff, this.Ps)
      }
      notify() {
        for (const ff of this.listeners) ff()
      }
    }

    function Uf() {
      return {
        hasRecord: !1,
        releasedScopes: sf.c.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, bf.j)(),
        claims: (0, bf.j)(),
        counters: (0, bf.j)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, bf.j)()
      }
    }

    function Jf(ff) {
      const tf = (0, bf.j)();
      for (const If in ff) tf[If] = ff[If];
      return tf
    }
    const rf = new wf(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, of.e.subscribe("connectedGameChanged", (() => {
          (0, Xf.c)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(ff) {
        if (null === (0, Xf.c)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, Xf.c)().websocketUrl), this.queued.push(ff);
        try {
          this.flush()
        } catch (tf) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", tf), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const ff = Date.now();
        for (; this.sentAtMs.length > 0 && ff - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const tf = this.queued.shift();
          uf.gameBridge.send("achievementRequest", tf), this.sentAtMs.push(ff)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (ff) {
            this.dropQueued(), console.warn("Dropped achievement requests", ff)
          }
        }), this.sentAtMs[0] + 1e4 - ff))
      }
    })
  },
  42297: (ff, tf, If) => {
    If.d(tf, {
      c: () => sf,
      f: () => af,
      h: () => df
    });
    var bf = If(40028),
      ef = If(4153),
      Lf = If(4145),
      nf = If(4147);

    function Ef(ff) {
      return (0, ef.g)() || bf.e.includes(ff)
    }

    function af(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, ef.g)() || (0, bf.c)(ff, tf, If)
    }

    function df(ff, tf) {
      return tf === nf.bb || (0, Lf.m)(tf) || ("all" === ff || ff.includes(tf)) && Ef(tf)
    }
    const sf = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, ef.g)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(sf)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  42293: (ff, tf, If) => {
    If.d(tf, {
      d: () => of
    });
    var bf = If(125),
      ef = If(42297),
      Lf = If(4145),
      nf = If(40019),
      Ef = If(4147);

    function af(ff) {
      return (0, Ef.ab)(ff, Number.POSITIVE_INFINITY)
    }

    function df(ff) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : af(ff)).reduce(((tf, If) => tf + (0, Ef.$)(ff.achievements[If])), 0)
    }

    function sf(ff, tf, If) {
      return af(ff).filter((bf => {
        const ef = ff.achievements[bf].progress;
        return (null === ef || void 0 === ef ? void 0 : ef.counter) === tf && ef.target > If
      }))
    }

    function Df(ff) {
      const tf = tf => (0, ef.f)(ff.scope, tf),
        If = tf => (0, ef.f)(ff.scope, tf, "counter");
      return Object.keys(ff.achievements).every(tf) && Object.keys(ff.counters).every(If) ? ff : {
        ...ff,
        achievements: (0, bf.n)(ff.achievements, tf),
        counters: (0, bf.n)(ff.counters, If)
      }
    }
    class zf {
      constructor(ff, tf) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = ff => (0, Lf.m)(ff) || null !== this.shown.getAchievementSet(ff), this.isKeyShown = ff => {
          var tf;
          const If = null === (tf = (0, Lf.o)(ff)) || void 0 === tf ? void 0 : tf.scope;
          return void 0 !== If && ((0, Lf.m)(If) || null !== this.shown.getDefinition(ff))
        }, this.isCounterShown = ff => {
          const tf = (0, Lf.o)(ff);
          if (!tf) return !1;
          if ((0, Lf.m)(tf.scope)) return !0;
          const If = this.shown.getAchievementSet(tf.scope);
          return null !== If && Object.hasOwn(If.counters, tf.name)
        };
        const If = ff.sets.filter((If => If !== ff.globalSet && (0, ef.h)(tf, If.scope))).map(Df),
          bf = function(ff, tf) {
            const If = tf.reduce(((ff, tf) => ff + af(tf).length), 0),
              bf = tf.filter((ff => af(ff).length > 0)).length,
              ef = [...sf(ff, "achievements_unlocked", If), ...sf(ff, "games_mastered", bf)],
              Lf = af(ff).flatMap((tf => {
                const If = ff.achievements[tf].progress;
                return "achievement_xp" === (null === If || void 0 === If ? void 0 : If.counter) ? [{
                  id: tf,
                  target: If.target
                }] : []
              })).sort(((ff, tf) => ff.target - tf.target)),
              nf = af(ff).filter((ff => !ef.includes(ff) && !Lf.some((tf => tf.id === ff))));
            let Df = df(ff, nf) + tf.reduce(((ff, tf) => ff + df(tf)), 0),
              zf = 0;
            for (; zf < Lf.length && Lf[zf].target <= Df;) Df += (0, Ef.$)(ff.achievements[Lf[zf].id]), zf++;
            if (ef.push(...Lf.slice(zf).map((ff => ff.id))), 0 === ef.length) return ff;
            const uf = {
              ...ff.achievements
            };
            for (const Ef of ef) delete uf[Ef];
            return {
              ...ff,
              achievements: uf
            }
          }(Df(ff.globalSet), If),
          zf = [bf, ...If],
          uf = zf.length === ff.sets.length && zf.every((tf => ff.sets.includes(tf)));
        this.shown = uf ? ff : new nf.e(zf), this.scopes = zf.map((ff => {
          let {
            scope: tf
          } = ff;
          return tf
        }))
      }
    }
    const uf = new WeakMap,
      Xf = 16;

    function of(ff, tf) {
      const If = "all" === tf ? "*" : [...tf].sort().join(",");
      let bf = uf.get(ff);
      bf || (bf = new Map, uf.set(ff, bf));
      let ef = bf.get(If);
      return ef || (bf.size >= Xf && bf.clear(), ef = new zf(ff, tf), bf.set(If, ef)), ef
    }
  },
  42305: (ff, tf, If) => {
    If.d(tf, {
      e: () => Ef
    });
    var bf = If(4145),
      ef = If(4147);

    function Lf(ff, tf) {
      var If, Lf;
      const nf = (0, bf.o)(tf),
        Ef = nf && ff.getAchievementSet(nf.scope),
        af = null === (If = ff.getDefinition(tf)) || void 0 === If || null === (Lf = If.progress) || void 0 === Lf ? void 0 : Lf.counter;
      return Ef && void 0 !== af ? (0, ef.Y)(Ef, af).map((ff => (0, bf.i)(Ef.scope, ff))) : []
    }

    function nf(ff, tf, If) {
      const bf = ff.indexOf(tf);
      return bf >= 0 && bf < ff.indexOf(If) ? If : tf
    }

    function Ef(ff, tf, If) {
      const bf = Lf(ff, tf),
        ef = If.map((ff => nf(bf, ff, tf)));
      return [...new Set(ef)]
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);