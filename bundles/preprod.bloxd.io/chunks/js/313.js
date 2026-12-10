export const id = 313;
export const ids = [313];
export const modules = {
  42317: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr,
      g: () => Zr,
      h: () => xr
    });
    var mr = or(40043);

    function xr(rr) {
      const Wr = new Map;
      for (const mr of rr) {
        var or;
        if (mr) Wr.set(mr.currency, (null !== (or = Wr.get(mr.currency)) && void 0 !== or ? or : 0) + mr.amount)
      }
      return [...Wr].map((rr => {
        let [Wr, or] = rr;
        return {
          currency: Wr,
          amount: or
        }
      }))
    }

    function Vr(rr) {
      let Wr = 0;
      for (const or of rr.achClaims) Wr += or.achXp;
      return {
        keys: rr.achClaims.map((rr => {
          let {
            achKey: Wr
          } = rr;
          return Wr
        })),
        xp: Wr,
        rewards: xr(rr.achClaims.map((rr => {
          let {
            achReward: Wr
          } = rr;
          return Wr && {
            currency: Wr.achCurrency,
            amount: Wr.achAmount
          }
        }))),
        newLevel: mr.d ? rr.achNewLevel : null
      }
    }

    function Zr(rr, Wr) {
      const or = [rr.newLevel, Wr.newLevel].filter((rr => null !== rr));
      return {
        keys: [...rr.keys, ...Wr.keys],
        xp: rr.xp + Wr.xp,
        rewards: xr([...rr.rewards, ...Wr.rewards]),
        newLevel: 0 === or.length ? null : Math.max(...or)
      }
    }
  },
  42320: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Br
    });
    var mr = or(4122),
      xr = or(4129),
      Vr = or(40019),
      Zr = or(40032),
      dr = or(42324),
      Rr = or(37512),
      gr = or(40043),
      Xr = or(42338),
      nr = or(4119);
    class Sr {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dr.c)(Wr, "all");
        this.record = rr, this.wn = Wr, this.isScopeUnlockable = or, this.releaseNow = mr
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(rr) {
        return Object.hasOwn(this.record.unlocks, rr)
      }
      isClaimed(rr) {
        return Object.hasOwn(this.record.claims, rr)
      }
      isClaimable(rr) {
        return this.isUnlocked(rr) && !this.isClaimed(rr) && null !== this.wn.getDefinition(rr) && this.release.isKeyShown(rr)
      }
      getClaimableKeys() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((Wr => {
          var or;
          return this.isClaimable(Wr) && (null === rr || (null === (or = (0, mr.k)(Wr)) || void 0 === or ? void 0 : or.scope) === rr)
        })).sort(((rr, Wr) => this.record.unlocks[rr] - this.record.unlocks[Wr]))
      }
      getCounter(rr, Wr) {
        var or;
        return rr === xr.lb && xr.B.includes(Wr) ? this.getDerivedCounters()[Wr] : null !== (or = this.record.counters[(0, mr.f)(rr, Wr)]) && void 0 !== or ? or : 0
      }
      getDerivedCounters() {
        const {
          shown: rr
        } = this.release;
        let Wr = 0;
        for (const mr in this.record.unlocks) !mr.startsWith(`${xr.lb}/`) && rr.getDefinition(mr) && Wr++;
        const or = rr.sets.filter((Wr => Wr !== rr.globalSet && this.isSetMastered(Wr))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: Wr,
          achievement_xp: this.getAchievementXp(),
          games_mastered: or
        }
      }
      getShownDerivedCounters() {
        const rr = this.getDerivedCounters(),
          Wr = {};
        for (const or of xr.B) {
          const Vr = (0, mr.f)(xr.lb, or);
          this.release.isCounterShown(Vr) && (Wr[Vr] = rr[or])
        }
        return Wr
      }
      getAchievementXp() {
        let rr = 0;
        for (const Wr in this.record.claims) {
          const or = this.wn.getDefinition(Wr);
          or && this.isUnlocked(Wr) && (rr += (0, xr.ib)(or))
        }
        return rr
      }
      getPlayXp() {
        var rr;
        return Math.floor(null !== (rr = this.record.counters[mr.c]) && void 0 !== rr ? rr : 0) * Rr.d
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, gr.g)(this.getXp())
      }
      isSetMastered(rr) {
        const Wr = (0, xr.jb)(rr);
        return (0, xr.jb)(rr, Number.POSITIVE_INFINITY).length > 0 && Wr.length > 0 && Wr.every((Wr => this.isUnlocked((0, mr.f)(rr.scope, Wr))))
      }
      applyIncrement(rr, Wr, or, mr) {
        const xr = this.addToSum(rr, Wr, or);
        return xr ? this.unlockReachedTargets(xr, Wr, mr) : []
      }
      unlockCounterTargets(rr, Wr, or) {
        const mr = this.getStoredCounterSet(rr, Wr, "sum");
        return mr ? this.unlockReachedTargets(mr, Wr, or) : []
      }
      applyMax(rr, Wr, or, mr) {
        return this.raiseCounter(this.getStoredCounterSet(rr, Wr, "max"), rr, Wr, or, mr)
      }
      seedCounter(rr, Wr, or, mr) {
        var xr;
        return this.raiseCounter(null !== (xr = this.getStoredCounterSet(rr, Wr, "sum")) && void 0 !== xr ? xr : this.getStoredCounterSet(rr, Wr, "max"), rr, Wr, or, mr)
      }
      raiseCounter(rr, Wr, or, xr, Vr) {
        var Zr;
        if (!rr || !(Number.isSafeInteger(xr) && xr >= 0)) return console.warn(`Ignored achievement counter ${Wr}/${or} raised to ${xr}`), [];
        const dr = (0, mr.f)(Wr, or);
        return xr <= (null !== (Zr = this.record.counters[dr]) && void 0 !== Zr ? Zr : 0) ? [] : (this.record.counters[dr] = xr, this.unlockReachedTargets(rr, or, Vr))
      }
      unlock(rr, Wr, or) {
        return this.unlockWithoutMeta(rr, Wr, or) ? [(0, mr.f)(rr, Wr), ...this.evaluateDerivedUnlocks(or)] : []
      }
      unlockWithoutMeta(rr, Wr, or) {
        const Vr = (0, mr.f)(rr, Wr),
          Zr = this.wn.getDefinition(Vr);
        return !Zr || Zr.progress || (0, xr.ob)(Zr, 1e3 * or) ? (console.warn(`Ignored direct unlock of achievement ${Vr}`), !1) : !(this.isUnlocked(Vr) || !this.isScopeUnlockable(rr)) && (this.record.unlocks[Vr] = or, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: rr
        } = this.record, Wr = nr.i.filter((Wr => this.isUnlocked(Wr) && !rr.includes(Wr)));
        return this.record.announcedOutOfGame = (0, Zr.o)([...rr, ...Wr]), Wr
      }
      markModePlayed(rr, Wr) {
        const or = this.wn.getModeKey(rr);
        return !this.record.modesPlayed.includes(or) && this.record.modesPlayed.length < Zr.b && this.record.modesPlayed.push(or), this.evaluateDerivedUnlocks(Wr)
      }
      evaluateDerivedUnlocks(rr) {
        const Wr = this.release.shown.globalSet,
          or = [];
        let mr;
        do {
          mr = or.length;
          const Vr = this.getDerivedCounters();
          for (const mr of xr.B) Object.hasOwn(Wr.counters, mr) && or.push(...this.unlockTargetsAt(Wr, mr, Vr[mr], rr))
        } while (or.length > mr);
        return or
      }
      getUnlockSteps(rr) {
        return rr.map((rr => {
          const Wr = this.wn.getDefinition(rr);
          return {
            key: rr,
            unlockedAt: this.record.unlocks[rr],
            xp: Wr ? (0, xr.ib)(Wr) : 0
          }
        }))
      }
      claimWithoutMeta(rr, Wr) {
        const or = (0, mr.k)(rr);
        return !!(or && this.isClaimable(rr) && this.isScopeUnlockable(or.scope)) && (this.record.claims[rr] = Wr, !0)
      }
      getClaimSteps(rr) {
        const Wr = rr.map((rr => {
          const Wr = this.wn.getDefinition(rr);
          return Wr ? (0, xr.ib)(Wr) : 0
        }));
        let or = this.getXp();
        for (const xr of Wr) or -= xr;
        let mr = (0, gr.g)(or).level;
        return rr.map(((rr, xr) => {
          or += Wr[xr];
          const Vr = (0, gr.g)(or).level,
            Zr = {
              key: rr,
              xp: Wr[xr],
              newLevel: Vr > mr ? Vr : null
            };
          return mr = Vr, Zr
        }))
      }
      setShowcase(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const or = rr.length <= Zr.f && new Set(rr).size === rr.length && rr.every((rr => this.isUnlocked(rr) && null !== this.wn.getDefinition(rr) && this.release.isKeyShown(rr)));
        return or && (this.record.showcase = [...rr], this.record.showcaseChosenAt = Math.max(Wr, this.record.showcaseChosenAt + 1)), or
      }
      unlockStoredTargets(rr, Wr) {
        const or = this.wn.getAchievementSet(rr);
        return or ? Object.keys(or.counters).flatMap((rr => "derived" === (0, xr.H)(or, rr) ? [] : this.unlockReachedTargets(or, rr, Wr))) : []
      }
      getStoredCounterSet(rr, Wr, or) {
        const mr = this.wn.getAchievementSet(rr);
        return mr && Object.hasOwn(mr.counters, Wr) && (0, xr.H)(mr, Wr) === or ? mr : null
      }
      addToSum(rr, Wr, or) {
        var xr;
        const Vr = this.getStoredCounterSet(rr, Wr, "sum");
        if (!Vr || !(Number.isSafeInteger(or) && or > 0)) return console.warn(`Ignored achievement increment of ${rr}/${Wr} by ${or}`), null;
        const Zr = (0, mr.f)(rr, Wr);
        return this.record.counters[Zr] = (null !== (xr = this.record.counters[Zr]) && void 0 !== xr ? xr : 0) + or, Vr
      }
      unlockReachedTargets(rr, Wr, or) {
        const xr = this.unlockTargetsAt(rr, Wr, this.record.counters[(0, mr.f)(rr.scope, Wr)], or);
        return xr.length > 0 ? [...xr, ...this.evaluateDerivedUnlocks(or)] : []
      }
      unlockTargetsAt(rr, Wr, or, Vr) {
        const Zr = [];
        if (!this.isScopeUnlockable(rr.scope)) return Zr;
        for (const dr of (0, xr.T)(rr, Wr)) {
          const Wr = (0, mr.f)(rr.scope, dr),
            Rr = rr.achievements[dr];
          !(0, xr.ob)(Rr, 1e3 * Vr) && !this.isUnlocked(Wr) && or >= Rr.progress.target && (this.record.unlocks[Wr] = Vr, this.record.showcase = (0, Xr.e)(this.wn, Wr, this.record.showcase), Zr.push(Wr))
        }
        return Zr
      }
    }
    const Er = (0, mr.f)(xr.lb, "modes_played");

    function Br(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vr.h;
      const or = {
          ...(0, Zr.i)(),
          unlocks: {
            ...rr.unlocks
          },
          claims: {
            ...rr.claims
          },
          counters: {
            ...rr.counters
          }
        },
        mr = (0, dr.c)(Wr, rr.releasedScopes),
        xr = new Sr(or, Wr, void 0, mr),
        Rr = {
          ...rr.counters
        };
      for (const [Vr, Zr] of Object.entries(xr.getShownDerivedCounters())) Vr !== Er && (Rr[Vr] = Zr);
      const gr = xr.getClaimableKeys();
      return {
        hasRecord: rr.hasRecord,
        releasedScopes: rr.releasedScopes,
        shown: mr.shown,
        scopes: [...rr.scopes],
        rewardScopes: [...rr.rewardScopes],
        unlocks: rr.unlocks,
        claims: rr.claims,
        counters: Rr,
        xp: xr.getXp(),
        level: xr.getLevel(),
        unclaimed: gr,
        claimable: gr.filter((or => Wr.isClaimableIn(or, rr.rewardScopes))),
        showcase: mr.shown.getKnownKeys(rr.showcase),
        creatorGames: rr.creatorGames,
        creatorSet: rr.creatorSet,
        companions: rr.companions,
        ...!0 === rr.hidden && {
          hidden: !0
        }
      }
    }
  },
  42313: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      AchievementClientState: () => zr,
      achievementClientState: () => Kr
    });
    var mr = or(128),
      xr = or(25),
      Vr = or(40019),
      Zr = or(40646),
      dr = or(40032),
      Rr = or(4122),
      gr = or(42338),
      Xr = or(42329),
      nr = or(42317),
      Sr = or(42320),
      Er = or(2321),
      Br = or(1587),
      Nr = or(1597);
    class Ur {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(rr) {
        return this.listeners.add(rr), this.held.length > 0 && queueMicrotask((() => {
          const rr = this.held;
          this.held = [];
          for (const Wr of rr) this.tell(Wr)
        })), () => {
          this.listeners.delete(rr)
        }
      }
      emit(rr) {
        0 === this.listeners.size ? this.held.push(rr) : this.tell(rr)
      }
      dropHeld() {
        this.held = []
      }
      tell(rr) {
        for (const Wr of this.listeners) Wr(rr)
      }
    }
    class zr {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vr.h;
        this.sender = rr, this.wn = Wr, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new Ur, this.backfills = new Ur, this.claimed = new Ur, this.announced = new Set, this.snapshot = this.buildSnapshot(Dr())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      onUnlock(rr) {
        return this.unlocks.subscribe(rr)
      }
      onBackfill(rr) {
        return this.backfills.subscribe(rr)
      }
      onClaimed(rr) {
        return this.claimed.subscribe(rr)
      }
      setRequestSender(rr) {
        const Wr = this.sender;
        return this.sender = rr, Wr
      }
      applyServerMessage(rr) {
        const Wr = (0, Zr.k)(rr);
        Wr && this.apply(Wr)
      }
      setShowcase(rr) {
        return rr.length <= dr.f && new Set(rr).size === rr.length && rr.every((rr => Object.hasOwn(this.snapshot.unlocks, rr) && null !== this.snapshot.shown.getDefinition(rr))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...rr]
        }, {
          ...this.snapshot,
          showcase: [...rr]
        })
      }
      claim(rr) {
        const Wr = [...new Set(rr)].filter((rr => this.snapshot.claimable.includes(rr)));
        let or = !1;
        for (let mr = 0; mr < Wr.length; mr += Zr.e) {
          const rr = Wr.slice(mr, mr + Zr.e);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: rr
            }, this.withClaimed(rr))) break;
          or = !0
        }
        return or
      }
      claimAll(rr) {
        const Wr = this.snapshot.claimable.filter((Wr => {
          var or;
          return null === rr || (null === (or = (0, Rr.k)(Wr)) || void 0 === or ? void 0 : or.scope) === rr
        }));
        return Wr.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: rr
        }, this.withClaimed(Wr))
      }
      sendShown(rr, Wr) {
        const or = this.snapshot;
        return this.snapshot = Wr, this.notify(), !!this.sender.send(rr) || (this.snapshot === Wr && (this.snapshot = or, this.notify()), !1)
      }
      apply(rr) {
        switch (rr.achKind) {
          case "snapshot":
            return void this.applySnapshot(rr);
          case "unlock":
            return void this.applyUnlock(rr);
          case "claimed": {
            const Wr = (0, nr.d)(rr);
            return this.markClaimed(Wr.keys), this.claimed.emit(Wr), void xr.l.Un("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...rr.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const Wr of rr.achKeys) this.announced.add(Wr);
            return void this.backfills.emit({
              scope: rr.achScope,
              keys: rr.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(rr.achShown)
        }
      }
      applyShown(rr) {
        const Wr = !rr;
        if (Wr !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), Wr)
            for (const rr of [this.unlocks, this.backfills, this.claimed]) rr.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...Dr(),
            ...Wr ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(rr) {
        var Wr;
        const or = rr.achCreatorSet;
        for (const mr of this.announced) Object.hasOwn(rr.achUnlocks, mr) || this.announced.delete(mr);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (Wr = rr.achReleasedScopes) && void 0 !== Wr ? Wr : [],
          scopes: rr.achScopes,
          rewardScopes: rr.achRewardScopes,
          unlocks: pr(rr.achUnlocks),
          claims: pr(rr.achClaims),
          counters: pr(rr.achCounters),
          companions: pr(rr.achCompanions),
          showcase: rr.achShowcase,
          creatorGames: rr.achCreatorGames.map((rr => {
            let {
              achScope: Wr,
              achGameName: or,
              achPlayedAt: mr
            } = rr;
            return {
              scope: Wr,
              name: or,
              playedAt: mr
            }
          })),
          creatorSet: or && {
            game: {
              scope: or.achScope,
              name: or.achGameName
            },
            achievements: or.achAchievements.map((rr => {
              let {
                achId: Wr,
                achTitle: or,
                achDescription: mr,
                achTarget: xr
              } = rr;
              return {
                id: Wr,
                title: or,
                description: mr,
                ...null === xr ? {} : {
                  target: xr
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(rr) {
        const {
          achKey: Wr
        } = rr;
        if (this.announced.has(Wr)) return;
        this.announced.add(Wr);
        const or = {
            ...this.snapshot.unlocks,
            [Wr]: rr.achUnlockedAt
          },
          mr = (0, gr.e)(this.wn, Wr, this.snapshot.showcase),
          xr = this.withCreatorGameFirst(Wr, rr.achUnlockedAt),
          Vr = rr.achWith,
          Zr = null === Vr ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [Wr]: Vr
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: or,
          showcase: mr,
          creatorGames: xr,
          companions: Zr
        }), this.notify(), this.unlocks.emit({
          key: Wr,
          unlockedAt: rr.achUnlockedAt,
          companion: Vr
        })
      }
      markClaimed(rr) {
        const Wr = this.withClaimed(rr);
        Wr !== this.snapshot && (this.snapshot = Wr, this.notify())
      }
      withClaimed(rr) {
        const Wr = rr.filter((rr => !Object.hasOwn(this.snapshot.claims, rr)));
        if (0 === Wr.length) return this.snapshot;
        const or = Math.floor(Date.now() / 1e3),
          mr = pr(this.snapshot.claims);
        for (const xr of Wr) mr[xr] = or;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: mr
        })
      }
      withCreatorGameFirst(rr, Wr) {
        var or;
        const {
          creatorGames: mr,
          creatorSet: xr
        } = this.snapshot, Vr = null === (or = (0, Rr.k)(rr)) || void 0 === or ? void 0 : or.scope;
        if (!xr || Vr !== xr.game.scope) return mr;
        const Zr = mr.filter((rr => rr.scope !== Vr));
        return [{
          scope: Vr,
          name: xr.game.name,
          playedAt: Wr
        }, ...Zr].slice(0, dr.l)
      }
      buildSnapshot(rr) {
        return (0, Sr.e)(rr, this.wn)
      }
      notify() {
        for (const rr of this.listeners) rr()
      }
    }

    function Dr() {
      return {
        hasRecord: !1,
        releasedScopes: Xr.c.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, mr.j)(),
        claims: (0, mr.j)(),
        counters: (0, mr.j)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, mr.j)()
      }
    }

    function pr(rr) {
      const Wr = (0, mr.j)();
      for (const or in rr) Wr[or] = rr[or];
      return Wr
    }
    const Kr = new zr(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, Nr.e.subscribe("connectedGameChanged", (() => {
          (0, Br.c)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(rr) {
        if (null === (0, Br.c)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, Br.c)().websocketUrl), this.queued.push(rr);
        try {
          this.flush()
        } catch (Wr) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", Wr), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const rr = Date.now();
        for (; this.sentAtMs.length > 0 && rr - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const Wr = this.queued.shift();
          Er.gameBridge.send("achievementRequest", Wr), this.sentAtMs.push(rr)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (rr) {
            this.dropQueued(), console.warn("Dropped achievement requests", rr)
          }
        }), this.sentAtMs[0] + 1e4 - rr))
      }
    })
  },
  42329: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Xr,
      d: () => Rr,
      f: () => gr
    });
    var mr = or(40021),
      xr = or(4133),
      Vr = or(4122),
      Zr = or(4129);

    function dr(rr) {
      return (0, xr.g)() || mr.f.includes(rr)
    }

    function Rr(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, xr.g)() || (0, mr.c)(rr, Wr, or)
    }

    function gr(rr, Wr) {
      return Wr === Zr.lb || (0, Vr.j)(Wr) || ("all" === rr || rr.includes(Wr)) && dr(Wr)
    }
    const Xr = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, xr.g)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(Xr)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  42324: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Nr
    });
    var mr = or(128),
      xr = or(42329),
      Vr = or(4122),
      Zr = or(40019),
      dr = or(4129);

    function Rr(rr) {
      return (0, dr.jb)(rr, Number.POSITIVE_INFINITY)
    }

    function gr(rr) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rr(rr)).reduce(((Wr, or) => Wr + (0, dr.ib)(rr.achievements[or])), 0)
    }

    function Xr(rr, Wr, or) {
      return Rr(rr).filter((mr => {
        const xr = rr.achievements[mr].progress;
        return (null === xr || void 0 === xr ? void 0 : xr.counter) === Wr && xr.target > or
      }))
    }

    function nr(rr) {
      const Wr = Wr => (0, xr.d)(rr.scope, Wr),
        or = Wr => (0, xr.d)(rr.scope, Wr, "counter");
      return Object.keys(rr.achievements).every(Wr) && Object.keys(rr.counters).every(or) ? rr : {
        ...rr,
        achievements: (0, mr.k)(rr.achievements, Wr),
        counters: (0, mr.k)(rr.counters, or)
      }
    }
    class Sr {
      constructor(rr, Wr) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = rr => (0, Vr.j)(rr) || null !== this.shown.getAchievementSet(rr), this.isKeyShown = rr => {
          var Wr;
          const or = null === (Wr = (0, Vr.k)(rr)) || void 0 === Wr ? void 0 : Wr.scope;
          return void 0 !== or && ((0, Vr.j)(or) || null !== this.shown.getDefinition(rr))
        }, this.isCounterShown = rr => {
          const Wr = (0, Vr.k)(rr);
          if (!Wr) return !1;
          if ((0, Vr.j)(Wr.scope)) return !0;
          const or = this.shown.getAchievementSet(Wr.scope);
          return null !== or && Object.hasOwn(or.counters, Wr.name)
        };
        const or = rr.sets.filter((or => or !== rr.globalSet && (0, xr.f)(Wr, or.scope))).map(nr),
          mr = function(rr, Wr) {
            const or = Wr.reduce(((rr, Wr) => rr + Rr(Wr).length), 0),
              mr = Wr.filter((rr => Rr(rr).length > 0)).length,
              xr = [...Xr(rr, "achievements_unlocked", or), ...Xr(rr, "games_mastered", mr)],
              Vr = Rr(rr).flatMap((Wr => {
                const or = rr.achievements[Wr].progress;
                return "achievement_xp" === (null === or || void 0 === or ? void 0 : or.counter) ? [{
                  id: Wr,
                  target: or.target
                }] : []
              })).sort(((rr, Wr) => rr.target - Wr.target)),
              Zr = Rr(rr).filter((rr => !xr.includes(rr) && !Vr.some((Wr => Wr.id === rr))));
            let nr = gr(rr, Zr) + Wr.reduce(((rr, Wr) => rr + gr(Wr)), 0),
              Sr = 0;
            for (; Sr < Vr.length && Vr[Sr].target <= nr;) nr += (0, dr.ib)(rr.achievements[Vr[Sr].id]), Sr++;
            if (xr.push(...Vr.slice(Sr).map((rr => rr.id))), 0 === xr.length) return rr;
            const Er = {
              ...rr.achievements
            };
            for (const dr of xr) delete Er[dr];
            return {
              ...rr,
              achievements: Er
            }
          }(nr(rr.globalSet), or),
          Sr = [mr, ...or],
          Er = Sr.length === rr.sets.length && Sr.every((Wr => rr.sets.includes(Wr)));
        this.shown = Er ? rr : new Zr.d(Sr), this.scopes = Sr.map((rr => {
          let {
            scope: Wr
          } = rr;
          return Wr
        }))
      }
    }
    const Er = new WeakMap,
      Br = 16;

    function Nr(rr, Wr) {
      const or = "all" === Wr ? "*" : [...Wr].sort().join(",");
      let mr = Er.get(rr);
      mr || (mr = new Map, Er.set(rr, mr));
      let xr = mr.get(or);
      return xr || (mr.size >= Br && mr.clear(), xr = new Sr(rr, Wr), mr.set(or, xr)), xr
    }
  },
  42338: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => dr
    });
    var mr = or(4122),
      xr = or(4129);

    function Vr(rr, Wr) {
      var or, Vr;
      const Zr = (0, mr.k)(Wr),
        dr = Zr && rr.getAchievementSet(Zr.scope),
        Rr = null === (or = rr.getDefinition(Wr)) || void 0 === or || null === (Vr = or.progress) || void 0 === Vr ? void 0 : Vr.counter;
      return dr && void 0 !== Rr ? (0, xr.bb)(dr, Rr).map((rr => (0, mr.f)(dr.scope, rr))) : []
    }

    function Zr(rr, Wr, or) {
      const mr = rr.indexOf(Wr);
      return mr >= 0 && mr < rr.indexOf(or) ? or : Wr
    }

    function dr(rr, Wr, or) {
      const mr = Vr(rr, Wr),
        xr = or.map((rr => Zr(mr, rr, Wr)));
      return [...new Set(xr)]
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);