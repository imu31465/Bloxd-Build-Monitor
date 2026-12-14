export const id = 334;
export const ids = [334];
export const modules = {
  43295: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      e: () => Op,
      f: () => Tp
    });
    var Zp = gp(41099);

    function Tp(pp) {
      const op = new Map;
      for (const Zp of pp) {
        var gp;
        if (Zp) op.set(Zp.currency, (null !== (gp = op.get(Zp.currency)) && void 0 !== gp ? gp : 0) + Zp.amount)
      }
      return [...op].map((pp => {
        let [op, gp] = pp;
        return {
          currency: op,
          amount: gp
        }
      }))
    }

    function zp(pp) {
      let op = 0;
      for (const gp of pp.achClaims) op += gp.achXp;
      return {
        keys: pp.achClaims.map((pp => {
          let {
            achKey: op
          } = pp;
          return op
        })),
        xp: op,
        rewards: Tp(pp.achClaims.map((pp => {
          let {
            achReward: op
          } = pp;
          return op && {
            currency: op.achCurrency,
            amount: op.achAmount
          }
        }))),
        newLevel: Zp.c ? pp.achNewLevel : null
      }
    }

    function Op(pp, op) {
      const gp = [pp.newLevel, op.newLevel].filter((pp => null !== pp));
      return {
        keys: [...pp.keys, ...op.keys],
        xp: pp.xp + op.xp,
        rewards: Tp([...pp.rewards, ...op.rewards]),
        newLevel: 0 === gp.length ? null : Math.max(...gp)
      }
    }
  },
  43301: (pp, op, gp) => {
    gp.d(op, {
      c: () => qp
    });
    var Zp = gp(4400),
      Tp = gp(4406),
      zp = gp(41060),
      Op = gp(41080),
      Dp = gp(43309),
      ap = gp(38460),
      Bp = gp(41099),
      Ip = gp(43317),
      lp = gp(4396);
    class bp {
      constructor(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Dp.c)(op, "all");
        this.record = pp, this.ql = op, this.isScopeUnlockable = gp, this.releaseNow = Zp
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(pp) {
        return Object.hasOwn(this.record.unlocks, pp)
      }
      isClaimed(pp) {
        return Object.hasOwn(this.record.claims, pp)
      }
      isClaimable(pp) {
        return this.isUnlocked(pp) && !this.isClaimed(pp) && null !== this.ql.getDefinition(pp) && this.release.isKeyShown(pp)
      }
      getClaimableKeys() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((op => {
          var gp;
          return this.isClaimable(op) && (null === pp || (null === (gp = (0, Zp.o)(op)) || void 0 === gp ? void 0 : gp.scope) === pp)
        })).sort(((pp, op) => this.record.unlocks[pp] - this.record.unlocks[op]))
      }
      getCounter(pp, op) {
        var gp;
        return pp === Tp.kb && Tp.E.includes(op) ? this.getDerivedCounters()[op] : null !== (gp = this.record.counters[(0, Zp.h)(pp, op)]) && void 0 !== gp ? gp : 0
      }
      getDerivedCounters() {
        const {
          shown: pp
        } = this.release;
        let op = 0;
        for (const Zp in this.record.unlocks) !Zp.startsWith(`${Tp.kb}/`) && pp.getDefinition(Zp) && op++;
        const gp = pp.sets.filter((op => op !== pp.globalSet && this.isSetMastered(op))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: op,
          achievement_xp: this.getAchievementXp(),
          games_mastered: gp
        }
      }
      getShownDerivedCounters() {
        const pp = this.getDerivedCounters(),
          op = {};
        for (const gp of Tp.E) {
          const zp = (0, Zp.h)(Tp.kb, gp);
          this.release.isCounterShown(zp) && (op[zp] = pp[gp])
        }
        return op
      }
      getAchievementXp() {
        let pp = 0;
        for (const op in this.record.claims) {
          const gp = this.ql.getDefinition(op);
          gp && this.isUnlocked(op) && (pp += (0, Tp.fb)(gp))
        }
        return pp
      }
      getPlayXp() {
        var pp;
        return Math.floor(null !== (pp = this.record.counters[Zp.d]) && void 0 !== pp ? pp : 0) * ap.c
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, Bp.g)(this.getXp())
      }
      isSetMastered(pp) {
        const op = (0, Tp.ib)(pp);
        return (0, Tp.ib)(pp, Number.POSITIVE_INFINITY).length > 0 && op.length > 0 && op.every((op => this.isUnlocked((0, Zp.h)(pp.scope, op))))
      }
      applyIncrement(pp, op, gp, Zp) {
        const Tp = this.addToSum(pp, op, gp);
        return Tp ? this.unlockReachedTargets(Tp, op, Zp) : []
      }
      unlockCounterTargets(pp, op, gp) {
        const Zp = this.getStoredCounterSet(pp, op, "sum");
        return Zp ? this.unlockReachedTargets(Zp, op, gp) : []
      }
      applyMax(pp, op, gp, Zp) {
        return this.raiseCounter(this.getStoredCounterSet(pp, op, "max"), pp, op, gp, Zp)
      }
      seedCounter(pp, op, gp, Zp) {
        var Tp;
        return this.raiseCounter(null !== (Tp = this.getStoredCounterSet(pp, op, "sum")) && void 0 !== Tp ? Tp : this.getStoredCounterSet(pp, op, "max"), pp, op, gp, Zp)
      }
      raiseCounter(pp, op, gp, Tp, zp) {
        var Op;
        if (!pp || !(Number.isSafeInteger(Tp) && Tp >= 0)) return console.warn(`Ignored achievement counter ${op}/${gp} raised to ${Tp}`), [];
        const Dp = (0, Zp.h)(op, gp);
        return Tp <= (null !== (Op = this.record.counters[Dp]) && void 0 !== Op ? Op : 0) ? [] : (this.record.counters[Dp] = Tp, this.unlockReachedTargets(pp, gp, zp))
      }
      unlock(pp, op, gp) {
        return this.unlockWithoutMeta(pp, op, gp) ? [(0, Zp.h)(pp, op), ...this.evaluateDerivedUnlocks(gp)] : []
      }
      unlockWithoutMeta(pp, op, gp) {
        const zp = (0, Zp.h)(pp, op),
          Op = this.ql.getDefinition(zp);
        return !Op || Op.progress || (0, Tp.mb)(Op, 1e3 * gp) ? (console.warn(`Ignored direct unlock of achievement ${zp}`), !1) : !(this.isUnlocked(zp) || !this.isScopeUnlockable(pp)) && (this.record.unlocks[zp] = gp, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: pp
        } = this.record, op = lp.g.filter((op => this.isUnlocked(op) && !pp.includes(op)));
        return this.record.announcedOutOfGame = (0, Op.m)([...pp, ...op]), op
      }
      markModePlayed(pp, op) {
        const gp = this.ql.getModeKey(pp);
        return !this.record.modesPlayed.includes(gp) && this.record.modesPlayed.length < Op.e && this.record.modesPlayed.push(gp), this.evaluateDerivedUnlocks(op)
      }
      evaluateDerivedUnlocks(pp) {
        const op = this.release.shown.globalSet,
          gp = [];
        let Zp;
        do {
          Zp = gp.length;
          const zp = this.getDerivedCounters();
          for (const Zp of Tp.E) Object.hasOwn(op.counters, Zp) && gp.push(...this.unlockTargetsAt(op, Zp, zp[Zp], pp))
        } while (gp.length > Zp);
        return gp
      }
      getUnlockSteps(pp) {
        return pp.map((pp => {
          const op = this.ql.getDefinition(pp);
          return {
            key: pp,
            unlockedAt: this.record.unlocks[pp],
            xp: op ? (0, Tp.fb)(op) : 0
          }
        }))
      }
      claimWithoutMeta(pp, op) {
        const gp = (0, Zp.o)(pp);
        return !!(gp && this.isClaimable(pp) && this.isScopeUnlockable(gp.scope)) && (this.record.claims[pp] = op, !0)
      }
      getClaimSteps(pp) {
        const op = pp.map((pp => {
          const op = this.ql.getDefinition(pp);
          return op ? (0, Tp.fb)(op) : 0
        }));
        let gp = this.getXp();
        for (const Tp of op) gp -= Tp;
        let Zp = (0, Bp.g)(gp).level;
        return pp.map(((pp, Tp) => {
          gp += op[Tp];
          const zp = (0, Bp.g)(gp).level,
            Op = {
              key: pp,
              xp: op[Tp],
              newLevel: zp > Zp ? zp : null
            };
          return Zp = zp, Op
        }))
      }
      setShowcase(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const gp = pp.length <= Op.h && new Set(pp).size === pp.length && pp.every((pp => this.isUnlocked(pp) && null !== this.ql.getDefinition(pp) && this.release.isKeyShown(pp)));
        return gp && (this.record.showcase = [...pp], this.record.showcaseChosenAt = Math.max(op, this.record.showcaseChosenAt + 1)), gp
      }
      unlockStoredTargets(pp, op) {
        const gp = this.ql.getAchievementSet(pp);
        return gp ? Object.keys(gp.counters).flatMap((pp => "derived" === (0, Tp.I)(gp, pp) ? [] : this.unlockReachedTargets(gp, pp, op))) : []
      }
      getStoredCounterSet(pp, op, gp) {
        const Zp = this.ql.getAchievementSet(pp);
        return Zp && Object.hasOwn(Zp.counters, op) && (0, Tp.I)(Zp, op) === gp ? Zp : null
      }
      addToSum(pp, op, gp) {
        var Tp;
        const zp = this.getStoredCounterSet(pp, op, "sum");
        if (!zp || !(Number.isSafeInteger(gp) && gp > 0)) return console.warn(`Ignored achievement increment of ${pp}/${op} by ${gp}`), null;
        const Op = (0, Zp.h)(pp, op);
        return this.record.counters[Op] = (null !== (Tp = this.record.counters[Op]) && void 0 !== Tp ? Tp : 0) + gp, zp
      }
      unlockReachedTargets(pp, op, gp) {
        const Tp = this.unlockTargetsAt(pp, op, this.record.counters[(0, Zp.h)(pp.scope, op)], gp);
        return Tp.length > 0 ? [...Tp, ...this.evaluateDerivedUnlocks(gp)] : []
      }
      unlockTargetsAt(pp, op, gp, zp) {
        const Op = [];
        if (!this.isScopeUnlockable(pp.scope)) return Op;
        for (const Dp of (0, Tp.P)(pp, op)) {
          const op = (0, Zp.h)(pp.scope, Dp),
            ap = pp.achievements[Dp];
          !(0, Tp.mb)(ap, 1e3 * zp) && !this.isUnlocked(op) && gp >= ap.progress.target && (this.record.unlocks[op] = zp, this.record.showcase = (0, Ip.c)(this.ql, op, this.record.showcase), Op.push(op))
        }
        return Op
      }
    }
    const jp = (0, Zp.h)(Tp.kb, "modes_played");

    function qp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zp.f;
      const gp = {
          ...(0, Op.i)(),
          unlocks: {
            ...pp.unlocks
          },
          claims: {
            ...pp.claims
          },
          counters: {
            ...pp.counters
          }
        },
        Zp = (0, Dp.c)(op, pp.releasedScopes),
        Tp = new bp(gp, op, void 0, Zp),
        ap = {
          ...pp.counters
        };
      for (const [zp, Op] of Object.entries(Tp.getShownDerivedCounters())) zp !== jp && (ap[zp] = Op);
      const Bp = Tp.getClaimableKeys();
      return {
        hasRecord: pp.hasRecord,
        releasedScopes: pp.releasedScopes,
        shown: Zp.shown,
        scopes: [...pp.scopes],
        rewardScopes: [...pp.rewardScopes],
        unlocks: pp.unlocks,
        claims: pp.claims,
        counters: ap,
        xp: Tp.getXp(),
        level: Tp.getLevel(),
        unclaimed: Bp,
        claimable: Bp.filter((gp => op.isClaimableIn(gp, pp.rewardScopes))),
        showcase: Zp.shown.getKnownKeys(pp.showcase),
        creatorGames: pp.creatorGames,
        creatorSet: pp.creatorSet,
        companions: pp.companions,
        ...!0 === pp.hidden && {
          hidden: !0
        }
      }
    }
  },
  43290: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      AchievementClientState: () => Up,
      achievementClientState: () => Vp
    });
    var Zp = gp(133),
      Tp = gp(20),
      zp = gp(41060),
      Op = gp(41660),
      Dp = gp(41080),
      ap = gp(4400),
      Bp = gp(43317),
      Ip = gp(43315),
      lp = gp(43295),
      bp = gp(43301),
      jp = gp(2611),
      qp = gp(1817),
      Cp = gp(1833);
    class ip {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(pp) {
        return this.listeners.add(pp), this.held.length > 0 && queueMicrotask((() => {
          const pp = this.held;
          this.held = [];
          for (const op of pp) this.tell(op)
        })), () => {
          this.listeners.delete(pp)
        }
      }
      emit(pp) {
        0 === this.listeners.size ? this.held.push(pp) : this.tell(pp)
      }
      dropHeld() {
        this.held = []
      }
      tell(pp) {
        for (const op of this.listeners) op(pp)
      }
    }
    class Up {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zp.f;
        this.sender = pp, this.ql = op, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new ip, this.backfills = new ip, this.claimed = new ip, this.announced = new Set, this.snapshot = this.buildSnapshot(rp())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
      onUnlock(pp) {
        return this.unlocks.subscribe(pp)
      }
      onBackfill(pp) {
        return this.backfills.subscribe(pp)
      }
      onClaimed(pp) {
        return this.claimed.subscribe(pp)
      }
      setRequestSender(pp) {
        const op = this.sender;
        return this.sender = pp, op
      }
      applyServerMessage(pp) {
        const op = (0, Op.i)(pp);
        op && this.apply(op)
      }
      setShowcase(pp) {
        return pp.length <= Dp.h && new Set(pp).size === pp.length && pp.every((pp => Object.hasOwn(this.snapshot.unlocks, pp) && null !== this.snapshot.shown.getDefinition(pp))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...pp]
        }, {
          ...this.snapshot,
          showcase: [...pp]
        })
      }
      claim(pp) {
        const op = [...new Set(pp)].filter((pp => this.snapshot.claimable.includes(pp)));
        let gp = !1;
        for (let Zp = 0; Zp < op.length; Zp += Op.e) {
          const pp = op.slice(Zp, Zp + Op.e);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: pp
            }, this.withClaimed(pp))) break;
          gp = !0
        }
        return gp
      }
      claimAll(pp) {
        const op = this.snapshot.claimable.filter((op => {
          var gp;
          return null === pp || (null === (gp = (0, ap.o)(op)) || void 0 === gp ? void 0 : gp.scope) === pp
        }));
        return op.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: pp
        }, this.withClaimed(op))
      }
      sendShown(pp, op) {
        const gp = this.snapshot;
        return this.snapshot = op, this.notify(), !!this.sender.send(pp) || (this.snapshot === op && (this.snapshot = gp, this.notify()), !1)
      }
      apply(pp) {
        switch (pp.achKind) {
          case "snapshot":
            return void this.applySnapshot(pp);
          case "unlock":
            return void this.applyUnlock(pp);
          case "claimed": {
            const op = (0, lp.d)(pp);
            return this.markClaimed(op.keys), this.claimed.emit(op), void Tp.e.Zl("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...pp.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const op of pp.achKeys) this.announced.add(op);
            return void this.backfills.emit({
              scope: pp.achScope,
              keys: pp.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(pp.achShown)
        }
      }
      applyShown(pp) {
        const op = !pp;
        if (op !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), op)
            for (const pp of [this.unlocks, this.backfills, this.claimed]) pp.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...rp(),
            ...op ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(pp) {
        var op;
        const gp = pp.achCreatorSet;
        for (const Zp of this.announced) Object.hasOwn(pp.achUnlocks, Zp) || this.announced.delete(Zp);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (op = pp.achReleasedScopes) && void 0 !== op ? op : [],
          scopes: pp.achScopes,
          rewardScopes: pp.achRewardScopes,
          unlocks: dp(pp.achUnlocks),
          claims: dp(pp.achClaims),
          counters: dp(pp.achCounters),
          companions: dp(pp.achCompanions),
          showcase: pp.achShowcase,
          creatorGames: pp.achCreatorGames.map((pp => {
            let {
              achScope: op,
              achGameName: gp,
              achPlayedAt: Zp
            } = pp;
            return {
              scope: op,
              name: gp,
              playedAt: Zp
            }
          })),
          creatorSet: gp && {
            game: {
              scope: gp.achScope,
              name: gp.achGameName
            },
            achievements: gp.achAchievements.map((pp => {
              let {
                achId: op,
                achTitle: gp,
                achDescription: Zp,
                achTarget: Tp
              } = pp;
              return {
                id: op,
                title: gp,
                description: Zp,
                ...null === Tp ? {} : {
                  target: Tp
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(pp) {
        const {
          achKey: op
        } = pp;
        if (this.announced.has(op)) return;
        this.announced.add(op);
        const gp = {
            ...this.snapshot.unlocks,
            [op]: pp.achUnlockedAt
          },
          Zp = (0, Bp.c)(this.ql, op, this.snapshot.showcase),
          Tp = this.withCreatorGameFirst(op, pp.achUnlockedAt),
          zp = pp.achWith,
          Op = null === zp ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [op]: zp
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: gp,
          showcase: Zp,
          creatorGames: Tp,
          companions: Op
        }), this.notify(), this.unlocks.emit({
          key: op,
          unlockedAt: pp.achUnlockedAt,
          companion: zp
        })
      }
      markClaimed(pp) {
        const op = this.withClaimed(pp);
        op !== this.snapshot && (this.snapshot = op, this.notify())
      }
      withClaimed(pp) {
        const op = pp.filter((pp => !Object.hasOwn(this.snapshot.claims, pp)));
        if (0 === op.length) return this.snapshot;
        const gp = Math.floor(Date.now() / 1e3),
          Zp = dp(this.snapshot.claims);
        for (const Tp of op) Zp[Tp] = gp;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: Zp
        })
      }
      withCreatorGameFirst(pp, op) {
        var gp;
        const {
          creatorGames: Zp,
          creatorSet: Tp
        } = this.snapshot, zp = null === (gp = (0, ap.o)(pp)) || void 0 === gp ? void 0 : gp.scope;
        if (!Tp || zp !== Tp.game.scope) return Zp;
        const Op = Zp.filter((pp => pp.scope !== zp));
        return [{
          scope: zp,
          name: Tp.game.name,
          playedAt: op
        }, ...Op].slice(0, Dp.j)
      }
      buildSnapshot(pp) {
        return (0, bp.c)(pp, this.ql)
      }
      notify() {
        for (const pp of this.listeners) pp()
      }
    }

    function rp() {
      return {
        hasRecord: !1,
        releasedScopes: Ip.e.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, Zp.i)(),
        claims: (0, Zp.i)(),
        counters: (0, Zp.i)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, Zp.i)()
      }
    }

    function dp(pp) {
      const op = (0, Zp.i)();
      for (const gp in pp) op[gp] = pp[gp];
      return op
    }
    const Vp = new Up(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, Cp.c.subscribe("connectedGameChanged", (() => {
          (0, qp.b)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(pp) {
        if (null === (0, qp.b)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, qp.b)().websocketUrl), this.queued.push(pp);
        try {
          this.flush()
        } catch (op) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", op), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const pp = Date.now();
        for (; this.sentAtMs.length > 0 && pp - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const op = this.queued.shift();
          jp.gameBridge.send("achievementRequest", op), this.sentAtMs.push(pp)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (pp) {
            this.dropQueued(), console.warn("Dropped achievement requests", pp)
          }
        }), this.sentAtMs[0] + 1e4 - pp))
      }
    })
  },
  43315: (pp, op, gp) => {
    gp.d(op, {
      e: () => Ip,
      f: () => ap,
      h: () => Bp
    });
    var Zp = gp(41069),
      Tp = gp(4415),
      zp = gp(4400),
      Op = gp(4406);

    function Dp(pp) {
      return (0, Tp.f)() || Zp.i.includes(pp)
    }

    function ap(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, Tp.f)() || (0, Zp.f)(pp, op, gp)
    }

    function Bp(pp, op) {
      return op === Op.kb || (0, zp.k)(op) || ("all" === pp || pp.includes(op)) && Dp(op)
    }
    const Ip = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, Tp.f)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(Ip)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  43309: (pp, op, gp) => {
    gp.d(op, {
      c: () => Cp
    });
    var Zp = gp(133),
      Tp = gp(43315),
      zp = gp(4400),
      Op = gp(41060),
      Dp = gp(4406);

    function ap(pp) {
      return (0, Dp.ib)(pp, Number.POSITIVE_INFINITY)
    }

    function Bp(pp) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ap(pp)).reduce(((op, gp) => op + (0, Dp.fb)(pp.achievements[gp])), 0)
    }

    function Ip(pp, op, gp) {
      return ap(pp).filter((Zp => {
        const Tp = pp.achievements[Zp].progress;
        return (null === Tp || void 0 === Tp ? void 0 : Tp.counter) === op && Tp.target > gp
      }))
    }

    function lp(pp) {
      const op = op => (0, Tp.f)(pp.scope, op),
        gp = op => (0, Tp.f)(pp.scope, op, "counter");
      return Object.keys(pp.achievements).every(op) && Object.keys(pp.counters).every(gp) ? pp : {
        ...pp,
        achievements: (0, Zp.j)(pp.achievements, op),
        counters: (0, Zp.j)(pp.counters, gp)
      }
    }
    class bp {
      constructor(pp, op) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = pp => (0, zp.k)(pp) || null !== this.shown.getAchievementSet(pp), this.isKeyShown = pp => {
          var op;
          const gp = null === (op = (0, zp.o)(pp)) || void 0 === op ? void 0 : op.scope;
          return void 0 !== gp && ((0, zp.k)(gp) || null !== this.shown.getDefinition(pp))
        }, this.isCounterShown = pp => {
          const op = (0, zp.o)(pp);
          if (!op) return !1;
          if ((0, zp.k)(op.scope)) return !0;
          const gp = this.shown.getAchievementSet(op.scope);
          return null !== gp && Object.hasOwn(gp.counters, op.name)
        };
        const gp = pp.sets.filter((gp => gp !== pp.globalSet && (0, Tp.h)(op, gp.scope))).map(lp),
          Zp = function(pp, op) {
            const gp = op.reduce(((pp, op) => pp + ap(op).length), 0),
              Zp = op.filter((pp => ap(pp).length > 0)).length,
              Tp = [...Ip(pp, "achievements_unlocked", gp), ...Ip(pp, "games_mastered", Zp)],
              zp = ap(pp).flatMap((op => {
                const gp = pp.achievements[op].progress;
                return "achievement_xp" === (null === gp || void 0 === gp ? void 0 : gp.counter) ? [{
                  id: op,
                  target: gp.target
                }] : []
              })).sort(((pp, op) => pp.target - op.target)),
              Op = ap(pp).filter((pp => !Tp.includes(pp) && !zp.some((op => op.id === pp))));
            let lp = Bp(pp, Op) + op.reduce(((pp, op) => pp + Bp(op)), 0),
              bp = 0;
            for (; bp < zp.length && zp[bp].target <= lp;) lp += (0, Dp.fb)(pp.achievements[zp[bp].id]), bp++;
            if (Tp.push(...zp.slice(bp).map((pp => pp.id))), 0 === Tp.length) return pp;
            const jp = {
              ...pp.achievements
            };
            for (const Dp of Tp) delete jp[Dp];
            return {
              ...pp,
              achievements: jp
            }
          }(lp(pp.globalSet), gp),
          bp = [Zp, ...gp],
          jp = bp.length === pp.sets.length && bp.every((op => pp.sets.includes(op)));
        this.shown = jp ? pp : new Op.d(bp), this.scopes = bp.map((pp => {
          let {
            scope: op
          } = pp;
          return op
        }))
      }
    }
    const jp = new WeakMap,
      qp = 16;

    function Cp(pp, op) {
      const gp = "all" === op ? "*" : [...op].sort().join(",");
      let Zp = jp.get(pp);
      Zp || (Zp = new Map, jp.set(pp, Zp));
      let Tp = Zp.get(gp);
      return Tp || (Zp.size >= qp && Zp.clear(), Tp = new bp(pp, op), Zp.set(gp, Tp)), Tp
    }
  },
  43317: (pp, op, gp) => {
    gp.d(op, {
      c: () => Dp
    });
    var Zp = gp(4400),
      Tp = gp(4406);

    function zp(pp, op) {
      var gp, zp;
      const Op = (0, Zp.o)(op),
        Dp = Op && pp.getAchievementSet(Op.scope),
        ap = null === (gp = pp.getDefinition(op)) || void 0 === gp || null === (zp = gp.progress) || void 0 === zp ? void 0 : zp.counter;
      return Dp && void 0 !== ap ? (0, Tp.ab)(Dp, ap).map((pp => (0, Zp.h)(Dp.scope, pp))) : []
    }

    function Op(pp, op, gp) {
      const Zp = pp.indexOf(op);
      return Zp >= 0 && Zp < pp.indexOf(gp) ? gp : op
    }

    function Dp(pp, op, gp) {
      const Zp = zp(pp, op),
        Tp = gp.map((pp => Op(Zp, pp, op)));
      return [...new Set(Tp)]
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);