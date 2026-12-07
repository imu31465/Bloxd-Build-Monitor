export const id = 344;
export const ids = [344];
export const modules = {
  45034: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      f: () => Sb,
      g: () => Vb
    });
    var Yb = Qb(39705);

    function Vb(bb) {
      const Lb = new Map;
      for (const Yb of bb) {
        var Qb;
        if (Yb) Lb.set(Yb.currency, (null !== (Qb = Lb.get(Yb.currency)) && void 0 !== Qb ? Qb : 0) + Yb.amount)
      }
      return [...Lb].map((bb => {
        let [Lb, Qb] = bb;
        return {
          currency: Lb,
          amount: Qb
        }
      }))
    }

    function Hb(bb) {
      let Lb = 0;
      for (const Qb of bb.achClaims) Lb += Qb.achXp;
      return {
        keys: bb.achClaims.map((bb => {
          let {
            achKey: Lb
          } = bb;
          return Lb
        })),
        xp: Lb,
        rewards: Vb(bb.achClaims.map((bb => {
          let {
            achReward: Lb
          } = bb;
          return Lb && {
            currency: Lb.achCurrency,
            amount: Lb.achAmount
          }
        }))),
        newLevel: Yb.b ? bb.achNewLevel : null
      }
    }

    function Sb(bb, Lb) {
      const Qb = [bb.newLevel, Lb.newLevel].filter((bb => null !== bb));
      return {
        keys: [...bb.keys, ...Lb.keys],
        xp: bb.xp + Lb.xp,
        rewards: Vb([...bb.rewards, ...Lb.rewards]),
        newLevel: 0 === Qb.length ? null : Math.max(...Qb)
      }
    }
  },
  45042: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Gb
    });
    var Yb = Qb(39660),
      Vb = Qb(39650),
      Hb = Qb(39652),
      Sb = Qb(39673),
      rb = Qb(45049),
      fb = Qb(36931),
      mb = Qb(39705),
      Ab = Qb(45062),
      Fb = Qb(39681);
    class wb {
      constructor(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, rb.d)(Lb, "all");
        this.record = bb, this.XF = Lb, this.isScopeUnlockable = Qb, this.releaseNow = Yb
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(bb) {
        return Object.hasOwn(this.record.unlocks, bb)
      }
      isClaimed(bb) {
        return Object.hasOwn(this.record.claims, bb)
      }
      isClaimable(bb) {
        return this.isUnlocked(bb) && !this.isClaimed(bb) && null !== this.XF.getDefinition(bb) && this.release.isKeyShown(bb)
      }
      getClaimableKeys() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((Lb => {
          var Qb;
          return this.isClaimable(Lb) && (null === bb || (null === (Qb = (0, Yb.n)(Lb)) || void 0 === Qb ? void 0 : Qb.scope) === bb)
        })).sort(((bb, Lb) => this.record.unlocks[bb] - this.record.unlocks[Lb]))
      }
      getCounter(bb, Lb) {
        var Qb;
        return bb === Vb.db && Vb.C.includes(Lb) ? this.getDerivedCounters()[Lb] : null !== (Qb = this.record.counters[(0, Yb.g)(bb, Lb)]) && void 0 !== Qb ? Qb : 0
      }
      getDerivedCounters() {
        const {
          shown: bb
        } = this.release;
        let Lb = 0;
        for (const Yb in this.record.unlocks) !Yb.startsWith(`${Vb.db}/`) && bb.getDefinition(Yb) && Lb++;
        const Qb = bb.sets.filter((Lb => Lb !== bb.globalSet && this.isSetMastered(Lb))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: Lb,
          achievement_xp: this.getAchievementXp(),
          games_mastered: Qb
        }
      }
      getShownDerivedCounters() {
        const bb = this.getDerivedCounters(),
          Lb = {};
        for (const Qb of Vb.C) {
          const Hb = (0, Yb.g)(Vb.db, Qb);
          this.release.isCounterShown(Hb) && (Lb[Hb] = bb[Qb])
        }
        return Lb
      }
      getAchievementXp() {
        let bb = 0;
        for (const Lb in this.record.claims) {
          const Qb = this.XF.getDefinition(Lb);
          Qb && this.isUnlocked(Lb) && (bb += (0, Vb._)(Qb))
        }
        return bb
      }
      getPlayXp() {
        var bb;
        return Math.floor(null !== (bb = this.record.counters[Yb.c]) && void 0 !== bb ? bb : 0) * fb.d
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, mb.g)(this.getXp())
      }
      isSetMastered(bb) {
        const Lb = (0, Vb.ab)(bb);
        return (0, Vb.ab)(bb, Number.POSITIVE_INFINITY).length > 0 && Lb.length > 0 && Lb.every((Lb => this.isUnlocked((0, Yb.g)(bb.scope, Lb))))
      }
      applyIncrement(bb, Lb, Qb, Yb) {
        const Vb = this.addToSum(bb, Lb, Qb);
        return Vb ? this.unlockReachedTargets(Vb, Lb, Yb) : []
      }
      unlockCounterTargets(bb, Lb, Qb) {
        const Yb = this.getStoredCounterSet(bb, Lb, "sum");
        return Yb ? this.unlockReachedTargets(Yb, Lb, Qb) : []
      }
      applyMax(bb, Lb, Qb, Yb) {
        return this.raiseCounter(this.getStoredCounterSet(bb, Lb, "max"), bb, Lb, Qb, Yb)
      }
      seedCounter(bb, Lb, Qb, Yb) {
        var Vb;
        return this.raiseCounter(null !== (Vb = this.getStoredCounterSet(bb, Lb, "sum")) && void 0 !== Vb ? Vb : this.getStoredCounterSet(bb, Lb, "max"), bb, Lb, Qb, Yb)
      }
      raiseCounter(bb, Lb, Qb, Vb, Hb) {
        var Sb;
        if (!bb || !(Number.isSafeInteger(Vb) && Vb >= 0)) return console.warn(`Ignored achievement counter ${Lb}/${Qb} raised to ${Vb}`), [];
        const rb = (0, Yb.g)(Lb, Qb);
        return Vb <= (null !== (Sb = this.record.counters[rb]) && void 0 !== Sb ? Sb : 0) ? [] : (this.record.counters[rb] = Vb, this.unlockReachedTargets(bb, Qb, Hb))
      }
      unlock(bb, Lb, Qb) {
        return this.unlockWithoutMeta(bb, Lb, Qb) ? [(0, Yb.g)(bb, Lb), ...this.evaluateDerivedUnlocks(Qb)] : []
      }
      unlockWithoutMeta(bb, Lb, Qb) {
        const Hb = (0, Yb.g)(bb, Lb),
          Sb = this.XF.getDefinition(Hb);
        return !Sb || Sb.progress || (0, Vb.hb)(Sb, 1e3 * Qb) ? (console.warn(`Ignored direct unlock of achievement ${Hb}`), !1) : !(this.isUnlocked(Hb) || !this.isScopeUnlockable(bb)) && (this.record.unlocks[Hb] = Qb, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: bb
        } = this.record, Lb = Fb.b.filter((Lb => this.isUnlocked(Lb) && !bb.includes(Lb)));
        return this.record.announcedOutOfGame = (0, Sb.o)([...bb, ...Lb]), Lb
      }
      markModePlayed(bb, Lb) {
        const Qb = this.XF.getModeKey(bb);
        return !this.record.modesPlayed.includes(Qb) && this.record.modesPlayed.length < Sb.e && this.record.modesPlayed.push(Qb), this.evaluateDerivedUnlocks(Lb)
      }
      evaluateDerivedUnlocks(bb) {
        const Lb = this.release.shown.globalSet,
          Qb = [];
        let Yb;
        do {
          Yb = Qb.length;
          const Hb = this.getDerivedCounters();
          for (const Yb of Vb.C) Object.hasOwn(Lb.counters, Yb) && Qb.push(...this.unlockTargetsAt(Lb, Yb, Hb[Yb], bb))
        } while (Qb.length > Yb);
        return Qb
      }
      getUnlockSteps(bb) {
        return bb.map((bb => {
          const Lb = this.XF.getDefinition(bb);
          return {
            key: bb,
            unlockedAt: this.record.unlocks[bb],
            xp: Lb ? (0, Vb._)(Lb) : 0
          }
        }))
      }
      claimWithoutMeta(bb, Lb) {
        const Qb = (0, Yb.n)(bb);
        return !!(Qb && this.isClaimable(bb) && this.isScopeUnlockable(Qb.scope)) && (this.record.claims[bb] = Lb, !0)
      }
      getClaimSteps(bb) {
        const Lb = bb.map((bb => {
          const Lb = this.XF.getDefinition(bb);
          return Lb ? (0, Vb._)(Lb) : 0
        }));
        let Qb = this.getXp();
        for (const Vb of Lb) Qb -= Vb;
        let Yb = (0, mb.g)(Qb).level;
        return bb.map(((bb, Vb) => {
          Qb += Lb[Vb];
          const Hb = (0, mb.g)(Qb).level,
            Sb = {
              key: bb,
              xp: Lb[Vb],
              newLevel: Hb > Yb ? Hb : null
            };
          return Yb = Hb, Sb
        }))
      }
      setShowcase(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Qb = bb.length <= Sb.f && new Set(bb).size === bb.length && bb.every((bb => this.isUnlocked(bb) && null !== this.XF.getDefinition(bb) && this.release.isKeyShown(bb)));
        return Qb && (this.record.showcase = [...bb], this.record.showcaseChosenAt = Math.max(Lb, this.record.showcaseChosenAt + 1)), Qb
      }
      unlockStoredTargets(bb, Lb) {
        const Qb = this.XF.getAchievementSet(bb);
        return Qb ? Object.keys(Qb.counters).flatMap((bb => "derived" === (0, Vb.F)(Qb, bb) ? [] : this.unlockReachedTargets(Qb, bb, Lb))) : []
      }
      getStoredCounterSet(bb, Lb, Qb) {
        const Yb = this.XF.getAchievementSet(bb);
        return Yb && Object.hasOwn(Yb.counters, Lb) && (0, Vb.F)(Yb, Lb) === Qb ? Yb : null
      }
      addToSum(bb, Lb, Qb) {
        var Vb;
        const Hb = this.getStoredCounterSet(bb, Lb, "sum");
        if (!Hb || !(Number.isSafeInteger(Qb) && Qb > 0)) return console.warn(`Ignored achievement increment of ${bb}/${Lb} by ${Qb}`), null;
        const Sb = (0, Yb.g)(bb, Lb);
        return this.record.counters[Sb] = (null !== (Vb = this.record.counters[Sb]) && void 0 !== Vb ? Vb : 0) + Qb, Hb
      }
      unlockReachedTargets(bb, Lb, Qb) {
        const Vb = this.unlockTargetsAt(bb, Lb, this.record.counters[(0, Yb.g)(bb.scope, Lb)], Qb);
        return Vb.length > 0 ? [...Vb, ...this.evaluateDerivedUnlocks(Qb)] : []
      }
      unlockTargetsAt(bb, Lb, Qb, Hb) {
        const Sb = [];
        if (!this.isScopeUnlockable(bb.scope)) return Sb;
        for (const rb of (0, Vb.N)(bb, Lb)) {
          const Lb = (0, Yb.g)(bb.scope, rb),
            fb = bb.achievements[rb];
          !(0, Vb.hb)(fb, 1e3 * Hb) && !this.isUnlocked(Lb) && Qb >= fb.progress.target && (this.record.unlocks[Lb] = Hb, this.record.showcase = (0, Ab.c)(this.XF, Lb, this.record.showcase), Sb.push(Lb))
        }
        return Sb
      }
    }
    const Xb = (0, Yb.g)(Vb.db, "modes_played");

    function Gb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hb.e;
      const Qb = {
          ...(0, Sb.i)(),
          unlocks: {
            ...bb.unlocks
          },
          claims: {
            ...bb.claims
          },
          counters: {
            ...bb.counters
          }
        },
        Yb = (0, rb.d)(Lb, bb.releasedScopes),
        Vb = new wb(Qb, Lb, void 0, Yb),
        fb = {
          ...bb.counters
        };
      for (const [Hb, Sb] of Object.entries(Vb.getShownDerivedCounters())) Hb !== Xb && (fb[Hb] = Sb);
      const mb = Vb.getClaimableKeys();
      return {
        hasRecord: bb.hasRecord,
        releasedScopes: bb.releasedScopes,
        shown: Yb.shown,
        scopes: [...bb.scopes],
        rewardScopes: [...bb.rewardScopes],
        unlocks: bb.unlocks,
        claims: bb.claims,
        counters: fb,
        xp: Vb.getXp(),
        level: Vb.getLevel(),
        unclaimed: mb,
        claimable: mb.filter((Qb => Lb.isClaimableIn(Qb, bb.rewardScopes))),
        showcase: Yb.shown.getKnownKeys(bb.showcase),
        creatorGames: bb.creatorGames,
        creatorSet: bb.creatorSet,
        companions: bb.companions,
        ...!0 === bb.hidden && {
          hidden: !0
        }
      }
    }
  },
  45032: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      AchievementClientState: () => ib,
      achievementClientState: () => Nb
    });
    var Yb = Qb(134),
      Vb = Qb(30),
      Hb = Qb(39652),
      Sb = Qb(40351),
      rb = Qb(39673),
      fb = Qb(39660),
      mb = Qb(45062),
      Ab = Qb(45054),
      Fb = Qb(45034),
      wb = Qb(45042),
      Xb = Qb(2415),
      Gb = Qb(1676),
      Tb = Qb(1687);
    class kb {
      constructor() {
        this.listeners = new Set, this.zA = []
      }
      subscribe(bb) {
        return this.listeners.add(bb), this.zA.length > 0 && queueMicrotask((() => {
          const bb = this.zA;
          this.zA = [];
          for (const Lb of bb) this.tell(Lb)
        })), () => {
          this.listeners.delete(bb)
        }
      }
      emit(bb) {
        0 === this.listeners.size ? this.zA.push(bb) : this.tell(bb)
      }
      dropHeld() {
        this.zA = []
      }
      tell(bb) {
        for (const Lb of this.listeners) Lb(bb)
      }
    }
    class ib {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Hb.e;
        this.sender = bb, this.XF = Lb, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new kb, this.backfills = new kb, this.claimed = new kb, this.announced = new Set, this.snapshot = this.buildSnapshot(ab())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
      onUnlock(bb) {
        return this.unlocks.subscribe(bb)
      }
      onBackfill(bb) {
        return this.backfills.subscribe(bb)
      }
      onClaimed(bb) {
        return this.claimed.subscribe(bb)
      }
      setRequestSender(bb) {
        const Lb = this.sender;
        return this.sender = bb, Lb
      }
      applyServerMessage(bb) {
        const Lb = (0, Sb.l)(bb);
        Lb && this.apply(Lb)
      }
      setShowcase(bb) {
        return bb.length <= rb.f && new Set(bb).size === bb.length && bb.every((bb => Object.hasOwn(this.snapshot.unlocks, bb) && null !== this.snapshot.shown.getDefinition(bb))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...bb]
        }, {
          ...this.snapshot,
          showcase: [...bb]
        })
      }
      claim(bb) {
        const Lb = [...new Set(bb)].filter((bb => this.snapshot.claimable.includes(bb)));
        let Qb = !1;
        for (let Yb = 0; Yb < Lb.length; Yb += Sb.d) {
          const bb = Lb.slice(Yb, Yb + Sb.d);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: bb
            }, this.withClaimed(bb))) break;
          Qb = !0
        }
        return Qb
      }
      claimAll(bb) {
        const Lb = this.snapshot.claimable.filter((Lb => {
          var Qb;
          return null === bb || (null === (Qb = (0, fb.n)(Lb)) || void 0 === Qb ? void 0 : Qb.scope) === bb
        }));
        return Lb.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: bb
        }, this.withClaimed(Lb))
      }
      sendShown(bb, Lb) {
        const Qb = this.snapshot;
        return this.snapshot = Lb, this.notify(), !!this.sender.send(bb) || (this.snapshot === Lb && (this.snapshot = Qb, this.notify()), !1)
      }
      apply(bb) {
        switch (bb.achKind) {
          case "snapshot":
            return void this.applySnapshot(bb);
          case "unlock":
            return void this.applyUnlock(bb);
          case "claimed": {
            const Lb = (0, Fb.c)(bb);
            return this.markClaimed(Lb.keys), this.claimed.emit(Lb), void Vb.i.YF("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...bb.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const Lb of bb.achKeys) this.announced.add(Lb);
            return void this.backfills.emit({
              scope: bb.achScope,
              keys: bb.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(bb.achShown)
        }
      }
      applyShown(bb) {
        const Lb = !bb;
        if (Lb !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), Lb)
            for (const bb of [this.unlocks, this.backfills, this.claimed]) bb.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...ab(),
            ...Lb ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(bb) {
        var Lb;
        const Qb = bb.achCreatorSet;
        for (const Yb of this.announced) Object.hasOwn(bb.achUnlocks, Yb) || this.announced.delete(Yb);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (Lb = bb.achReleasedScopes) && void 0 !== Lb ? Lb : [],
          scopes: bb.achScopes,
          rewardScopes: bb.achRewardScopes,
          unlocks: lb(bb.achUnlocks),
          claims: lb(bb.achClaims),
          counters: lb(bb.achCounters),
          companions: lb(bb.achCompanions),
          showcase: bb.achShowcase,
          creatorGames: bb.achCreatorGames.map((bb => {
            let {
              achScope: Lb,
              achGameName: Qb,
              achPlayedAt: Yb
            } = bb;
            return {
              scope: Lb,
              name: Qb,
              playedAt: Yb
            }
          })),
          creatorSet: Qb && {
            game: {
              scope: Qb.achScope,
              name: Qb.achGameName
            },
            achievements: Qb.achAchievements.map((bb => {
              let {
                achId: Lb,
                achTitle: Qb,
                achDescription: Yb,
                achTarget: Vb
              } = bb;
              return {
                id: Lb,
                title: Qb,
                description: Yb,
                ...null === Vb ? {} : {
                  target: Vb
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(bb) {
        const {
          achKey: Lb
        } = bb;
        if (this.announced.has(Lb)) return;
        this.announced.add(Lb);
        const Qb = {
            ...this.snapshot.unlocks,
            [Lb]: bb.achUnlockedAt
          },
          Yb = (0, mb.c)(this.XF, Lb, this.snapshot.showcase),
          Vb = this.withCreatorGameFirst(Lb, bb.achUnlockedAt),
          Hb = bb.achWith,
          Sb = null === Hb ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [Lb]: Hb
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: Qb,
          showcase: Yb,
          creatorGames: Vb,
          companions: Sb
        }), this.notify(), this.unlocks.emit({
          key: Lb,
          unlockedAt: bb.achUnlockedAt,
          companion: Hb
        })
      }
      markClaimed(bb) {
        const Lb = this.withClaimed(bb);
        Lb !== this.snapshot && (this.snapshot = Lb, this.notify())
      }
      withClaimed(bb) {
        const Lb = bb.filter((bb => !Object.hasOwn(this.snapshot.claims, bb)));
        if (0 === Lb.length) return this.snapshot;
        const Qb = Math.floor(Date.now() / 1e3),
          Yb = lb(this.snapshot.claims);
        for (const Vb of Lb) Yb[Vb] = Qb;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: Yb
        })
      }
      withCreatorGameFirst(bb, Lb) {
        var Qb;
        const {
          creatorGames: Yb,
          creatorSet: Vb
        } = this.snapshot, Hb = null === (Qb = (0, fb.n)(bb)) || void 0 === Qb ? void 0 : Qb.scope;
        if (!Vb || Hb !== Vb.game.scope) return Yb;
        const Sb = Yb.filter((bb => bb.scope !== Hb));
        return [{
          scope: Hb,
          name: Vb.game.name,
          playedAt: Lb
        }, ...Sb].slice(0, rb.l)
      }
      buildSnapshot(bb) {
        return (0, wb.d)(bb, this.XF)
      }
      notify() {
        for (const bb of this.listeners) bb()
      }
    }

    function ab() {
      return {
        hasRecord: !1,
        releasedScopes: Ab.e.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, Yb.j)(),
        claims: (0, Yb.j)(),
        counters: (0, Yb.j)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, Yb.j)()
      }
    }

    function lb(bb) {
      const Lb = (0, Yb.j)();
      for (const Qb in bb) Lb[Qb] = bb[Qb];
      return Lb
    }
    const Nb = new ib(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, Tb.c.subscribe("connectedGameChanged", (() => {
          (0, Gb.e)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(bb) {
        if (null === (0, Gb.e)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, Gb.e)().websocketUrl), this.queued.push(bb);
        try {
          this.flush()
        } catch (Lb) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", Lb), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const bb = Date.now();
        for (; this.sentAtMs.length > 0 && bb - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const Lb = this.queued.shift();
          Xb.gameBridge.send("achievementRequest", Lb), this.sentAtMs.push(bb)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (bb) {
            this.dropQueued(), console.warn("Dropped achievement requests", bb)
          }
        }), this.sentAtMs[0] + 1e4 - bb))
      }
    })
  },
  45054: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Ab,
      f: () => fb,
      g: () => mb
    });
    var Yb = Qb(39667),
      Vb = Qb(4e3),
      Hb = Qb(39660),
      Sb = Qb(39650);

    function rb(bb) {
      return (0, Vb.f)() || Yb.g.includes(bb)
    }

    function fb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, Vb.f)() || (0, Yb.e)(bb, Lb, Qb)
    }

    function mb(bb, Lb) {
      return Lb === Sb.db || (0, Hb.j)(Lb) || ("all" === bb || bb.includes(Lb)) && rb(Lb)
    }
    const Ab = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, Vb.f)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(Ab)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  45049: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Tb
    });
    var Yb = Qb(134),
      Vb = Qb(45054),
      Hb = Qb(39660),
      Sb = Qb(39652),
      rb = Qb(39650);

    function fb(bb) {
      return (0, rb.ab)(bb, Number.POSITIVE_INFINITY)
    }

    function mb(bb) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fb(bb)).reduce(((Lb, Qb) => Lb + (0, rb._)(bb.achievements[Qb])), 0)
    }

    function Ab(bb, Lb, Qb) {
      return fb(bb).filter((Yb => {
        const Vb = bb.achievements[Yb].progress;
        return (null === Vb || void 0 === Vb ? void 0 : Vb.counter) === Lb && Vb.target > Qb
      }))
    }

    function Fb(bb) {
      const Lb = Lb => (0, Vb.f)(bb.scope, Lb),
        Qb = Lb => (0, Vb.f)(bb.scope, Lb, "counter");
      return Object.keys(bb.achievements).every(Lb) && Object.keys(bb.counters).every(Qb) ? bb : {
        ...bb,
        achievements: (0, Yb.l)(bb.achievements, Lb),
        counters: (0, Yb.l)(bb.counters, Qb)
      }
    }
    class wb {
      constructor(bb, Lb) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = bb => (0, Hb.j)(bb) || null !== this.shown.getAchievementSet(bb), this.isKeyShown = bb => {
          var Lb;
          const Qb = null === (Lb = (0, Hb.n)(bb)) || void 0 === Lb ? void 0 : Lb.scope;
          return void 0 !== Qb && ((0, Hb.j)(Qb) || null !== this.shown.getDefinition(bb))
        }, this.isCounterShown = bb => {
          const Lb = (0, Hb.n)(bb);
          if (!Lb) return !1;
          if ((0, Hb.j)(Lb.scope)) return !0;
          const Qb = this.shown.getAchievementSet(Lb.scope);
          return null !== Qb && Object.hasOwn(Qb.counters, Lb.name)
        };
        const Qb = bb.sets.filter((Qb => Qb !== bb.globalSet && (0, Vb.g)(Lb, Qb.scope))).map(Fb),
          Yb = function(bb, Lb) {
            const Qb = Lb.reduce(((bb, Lb) => bb + fb(Lb).length), 0),
              Yb = Lb.filter((bb => fb(bb).length > 0)).length,
              Vb = [...Ab(bb, "achievements_unlocked", Qb), ...Ab(bb, "games_mastered", Yb)],
              Hb = fb(bb).flatMap((Lb => {
                const Qb = bb.achievements[Lb].progress;
                return "achievement_xp" === (null === Qb || void 0 === Qb ? void 0 : Qb.counter) ? [{
                  id: Lb,
                  target: Qb.target
                }] : []
              })).sort(((bb, Lb) => bb.target - Lb.target)),
              Sb = fb(bb).filter((bb => !Vb.includes(bb) && !Hb.some((Lb => Lb.id === bb))));
            let Fb = mb(bb, Sb) + Lb.reduce(((bb, Lb) => bb + mb(Lb)), 0),
              wb = 0;
            for (; wb < Hb.length && Hb[wb].target <= Fb;) Fb += (0, rb._)(bb.achievements[Hb[wb].id]), wb++;
            if (Vb.push(...Hb.slice(wb).map((bb => bb.id))), 0 === Vb.length) return bb;
            const Xb = {
              ...bb.achievements
            };
            for (const rb of Vb) delete Xb[rb];
            return {
              ...bb,
              achievements: Xb
            }
          }(Fb(bb.globalSet), Qb),
          wb = [Yb, ...Qb],
          Xb = wb.length === bb.sets.length && wb.every((Lb => bb.sets.includes(Lb)));
        this.shown = Xb ? bb : new Sb.c(wb), this.scopes = wb.map((bb => {
          let {
            scope: Lb
          } = bb;
          return Lb
        }))
      }
    }
    const Xb = new WeakMap,
      Gb = 16;

    function Tb(bb, Lb) {
      const Qb = "all" === Lb ? "*" : [...Lb].sort().join(",");
      let Yb = Xb.get(bb);
      Yb || (Yb = new Map, Xb.set(bb, Yb));
      let Vb = Yb.get(Qb);
      return Vb || (Yb.size >= Gb && Yb.clear(), Vb = new wb(bb, Lb), Yb.set(Qb, Vb)), Vb
    }
  },
  45062: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => rb
    });
    var Yb = Qb(39660),
      Vb = Qb(39650);

    function Hb(bb, Lb) {
      var Qb, Hb;
      const Sb = (0, Yb.n)(Lb),
        rb = Sb && bb.getAchievementSet(Sb.scope),
        fb = null === (Qb = bb.getDefinition(Lb)) || void 0 === Qb || null === (Hb = Qb.progress) || void 0 === Hb ? void 0 : Hb.counter;
      return rb && void 0 !== fb ? (0, Vb.U)(rb, fb).map((bb => (0, Yb.g)(rb.scope, bb))) : []
    }

    function Sb(bb, Lb, Qb) {
      const Yb = bb.indexOf(Lb);
      return Yb >= 0 && Yb < bb.indexOf(Qb) ? Qb : Lb
    }

    function rb(bb, Lb, Qb) {
      const Yb = Hb(bb, Lb),
        Vb = Qb.map((bb => Sb(Yb, bb, Lb)));
      return [...new Set(Vb)]
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);