export const id = 350;
export const ids = [350];
export const modules = {
  45355: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => cs,
      g: () => Es,
      k: () => ns
    });
    var us = Gs(40134);

    function ns(ss) {
      const ws = new Map;
      for (const us of ss) {
        var Gs;
        if (us) ws.set(us.currency, (null !== (Gs = ws.get(us.currency)) && void 0 !== Gs ? Gs : 0) + us.amount)
      }
      return [...ws].map((ss => {
        let [ws, Gs] = ss;
        return {
          currency: ws,
          amount: Gs
        }
      }))
    }

    function cs(ss) {
      let ws = 0;
      for (const Gs of ss.achClaims) ws += Gs.achXp;
      return {
        keys: ss.achClaims.map((ss => {
          let {
            achKey: ws
          } = ss;
          return ws
        })),
        xp: ws,
        rewards: ns(ss.achClaims.map((ss => {
          let {
            achReward: ws
          } = ss;
          return ws && {
            currency: ws.achCurrency,
            amount: ws.achAmount
          }
        }))),
        newLevel: us.c ? ss.achNewLevel : null
      }
    }

    function Es(ss, ws) {
      const Gs = [ss.newLevel, ws.newLevel].filter((ss => null !== ss));
      return {
        keys: [...ss.keys, ...ws.keys],
        xp: ss.xp + ws.xp,
        rewards: ns([...ss.rewards, ...ws.rewards]),
        newLevel: 0 === Gs.length ? null : Math.max(...Gs)
      }
    }
  },
  45360: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => qs
    });
    var us = Gs(4079),
      ns = Gs(4087),
      cs = Gs(40108),
      Es = Gs(40124),
      Ks = Gs(45368),
      bs = Gs(37437),
      os = Gs(40134),
      Zs = Gs(45382),
      Us = Gs(4077);
    class Ps {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Ks.b)(ws, "all");
        this.record = ss, this.Co = ws, this.isScopeUnlockable = Gs, this.releaseNow = us
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(ss) {
        return Object.hasOwn(this.record.unlocks, ss)
      }
      isClaimed(ss) {
        return Object.hasOwn(this.record.claims, ss)
      }
      isClaimable(ss) {
        return this.isUnlocked(ss) && !this.isClaimed(ss) && null !== this.Co.getDefinition(ss) && this.release.isKeyShown(ss)
      }
      getClaimableKeys() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((ws => {
          var Gs;
          return this.isClaimable(ws) && (null === ss || (null === (Gs = (0, us.n)(ws)) || void 0 === Gs ? void 0 : Gs.scope) === ss)
        })).sort(((ss, ws) => this.record.unlocks[ss] - this.record.unlocks[ws]))
      }
      getCounter(ss, ws) {
        var Gs;
        return ss === ns.db && ns.w.includes(ws) ? this.getDerivedCounters()[ws] : null !== (Gs = this.record.counters[(0, us.h)(ss, ws)]) && void 0 !== Gs ? Gs : 0
      }
      getDerivedCounters() {
        const {
          shown: ss
        } = this.release;
        let ws = 0;
        for (const us in this.record.unlocks) !us.startsWith(`${ns.db}/`) && ss.getDefinition(us) && ws++;
        const Gs = ss.sets.filter((ws => ws !== ss.globalSet && this.isSetMastered(ws))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: ws,
          achievement_xp: this.getAchievementXp(),
          games_mastered: Gs
        }
      }
      getShownDerivedCounters() {
        const ss = this.getDerivedCounters(),
          ws = {};
        for (const Gs of ns.w) {
          const cs = (0, us.h)(ns.db, Gs);
          this.release.isCounterShown(cs) && (ws[cs] = ss[Gs])
        }
        return ws
      }
      getAchievementXp() {
        let ss = 0;
        for (const ws in this.record.claims) {
          const Gs = this.Co.getDefinition(ws);
          Gs && this.isUnlocked(ws) && (ss += (0, ns.Z)(Gs))
        }
        return ss
      }
      getPlayXp() {
        var ss;
        return Math.floor(null !== (ss = this.record.counters[us.e]) && void 0 !== ss ? ss : 0) * bs.d
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, os.e)(this.getXp())
      }
      isSetMastered(ss) {
        const ws = (0, ns.$)(ss);
        return (0, ns.$)(ss, Number.POSITIVE_INFINITY).length > 0 && ws.length > 0 && ws.every((ws => this.isUnlocked((0, us.h)(ss.scope, ws))))
      }
      applyIncrement(ss, ws, Gs, us) {
        const ns = this.addToSum(ss, ws, Gs);
        return ns ? this.unlockReachedTargets(ns, ws, us) : []
      }
      unlockCounterTargets(ss, ws, Gs) {
        const us = this.getStoredCounterSet(ss, ws, "sum");
        return us ? this.unlockReachedTargets(us, ws, Gs) : []
      }
      applyMax(ss, ws, Gs, us) {
        return this.raiseCounter(this.getStoredCounterSet(ss, ws, "max"), ss, ws, Gs, us)
      }
      seedCounter(ss, ws, Gs, us) {
        var ns;
        return this.raiseCounter(null !== (ns = this.getStoredCounterSet(ss, ws, "sum")) && void 0 !== ns ? ns : this.getStoredCounterSet(ss, ws, "max"), ss, ws, Gs, us)
      }
      raiseCounter(ss, ws, Gs, ns, cs) {
        var Es;
        if (!ss || !(Number.isSafeInteger(ns) && ns >= 0)) return console.warn(`Ignored achievement counter ${ws}/${Gs} raised to ${ns}`), [];
        const Ks = (0, us.h)(ws, Gs);
        return ns <= (null !== (Es = this.record.counters[Ks]) && void 0 !== Es ? Es : 0) ? [] : (this.record.counters[Ks] = ns, this.unlockReachedTargets(ss, Gs, cs))
      }
      unlock(ss, ws, Gs) {
        return this.unlockWithoutMeta(ss, ws, Gs) ? [(0, us.h)(ss, ws), ...this.evaluateDerivedUnlocks(Gs)] : []
      }
      unlockWithoutMeta(ss, ws, Gs) {
        const cs = (0, us.h)(ss, ws),
          Es = this.Co.getDefinition(cs);
        return !Es || Es.progress || (0, ns.fb)(Es, 1e3 * Gs) ? (console.warn(`Ignored direct unlock of achievement ${cs}`), !1) : !(this.isUnlocked(cs) || !this.isScopeUnlockable(ss)) && (this.record.unlocks[cs] = Gs, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: ss
        } = this.record, ws = Us.f.filter((ws => this.isUnlocked(ws) && !ss.includes(ws)));
        return this.record.announcedOutOfGame = (0, Es.m)([...ss, ...ws]), ws
      }
      markModePlayed(ss, ws) {
        const Gs = this.Co.getModeKey(ss);
        return !this.record.modesPlayed.includes(Gs) && this.record.modesPlayed.length < Es.d && this.record.modesPlayed.push(Gs), this.evaluateDerivedUnlocks(ws)
      }
      evaluateDerivedUnlocks(ss) {
        const ws = this.release.shown.globalSet,
          Gs = [];
        let us;
        do {
          us = Gs.length;
          const cs = this.getDerivedCounters();
          for (const us of ns.w) Object.hasOwn(ws.counters, us) && Gs.push(...this.unlockTargetsAt(ws, us, cs[us], ss))
        } while (Gs.length > us);
        return Gs
      }
      getUnlockSteps(ss) {
        return ss.map((ss => {
          const ws = this.Co.getDefinition(ss);
          return {
            key: ss,
            unlockedAt: this.record.unlocks[ss],
            xp: ws ? (0, ns.Z)(ws) : 0
          }
        }))
      }
      claimWithoutMeta(ss, ws) {
        const Gs = (0, us.n)(ss);
        return !!(Gs && this.isClaimable(ss) && this.isScopeUnlockable(Gs.scope)) && (this.record.claims[ss] = ws, !0)
      }
      getClaimSteps(ss) {
        const ws = ss.map((ss => {
          const ws = this.Co.getDefinition(ss);
          return ws ? (0, ns.Z)(ws) : 0
        }));
        let Gs = this.getXp();
        for (const ns of ws) Gs -= ns;
        let us = (0, os.e)(Gs).level;
        return ss.map(((ss, ns) => {
          Gs += ws[ns];
          const cs = (0, os.e)(Gs).level,
            Es = {
              key: ss,
              xp: ws[ns],
              newLevel: cs > us ? cs : null
            };
          return us = cs, Es
        }))
      }
      setShowcase(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Gs = ss.length <= Es.g && new Set(ss).size === ss.length && ss.every((ss => this.isUnlocked(ss) && null !== this.Co.getDefinition(ss) && this.release.isKeyShown(ss)));
        return Gs && (this.record.showcase = [...ss], this.record.showcaseChosenAt = Math.max(ws, this.record.showcaseChosenAt + 1)), Gs
      }
      unlockStoredTargets(ss, ws) {
        const Gs = this.Co.getAchievementSet(ss);
        return Gs ? Object.keys(Gs.counters).flatMap((ss => "derived" === (0, ns.D)(Gs, ss) ? [] : this.unlockReachedTargets(Gs, ss, ws))) : []
      }
      getStoredCounterSet(ss, ws, Gs) {
        const us = this.Co.getAchievementSet(ss);
        return us && Object.hasOwn(us.counters, ws) && (0, ns.D)(us, ws) === Gs ? us : null
      }
      addToSum(ss, ws, Gs) {
        var ns;
        const cs = this.getStoredCounterSet(ss, ws, "sum");
        if (!cs || !(Number.isSafeInteger(Gs) && Gs > 0)) return console.warn(`Ignored achievement increment of ${ss}/${ws} by ${Gs}`), null;
        const Es = (0, us.h)(ss, ws);
        return this.record.counters[Es] = (null !== (ns = this.record.counters[Es]) && void 0 !== ns ? ns : 0) + Gs, cs
      }
      unlockReachedTargets(ss, ws, Gs) {
        const ns = this.unlockTargetsAt(ss, ws, this.record.counters[(0, us.h)(ss.scope, ws)], Gs);
        return ns.length > 0 ? [...ns, ...this.evaluateDerivedUnlocks(Gs)] : []
      }
      unlockTargetsAt(ss, ws, Gs, cs) {
        const Es = [];
        if (!this.isScopeUnlockable(ss.scope)) return Es;
        for (const Ks of (0, ns.K)(ss, ws)) {
          const ws = (0, us.h)(ss.scope, Ks),
            bs = ss.achievements[Ks];
          !(0, ns.fb)(bs, 1e3 * cs) && !this.isUnlocked(ws) && Gs >= bs.progress.target && (this.record.unlocks[ws] = cs, this.record.showcase = (0, Zs.c)(this.Co, ws, this.record.showcase), Es.push(ws))
        }
        return Es
      }
    }
    const xs = (0, us.h)(ns.db, "modes_played");

    function qs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cs.g;
      const Gs = {
          ...(0, Es.j)(),
          unlocks: {
            ...ss.unlocks
          },
          claims: {
            ...ss.claims
          },
          counters: {
            ...ss.counters
          }
        },
        us = (0, Ks.b)(ws, ss.releasedScopes),
        ns = new Ps(Gs, ws, void 0, us),
        bs = {
          ...ss.counters
        };
      for (const [cs, Es] of Object.entries(ns.getShownDerivedCounters())) cs !== xs && (bs[cs] = Es);
      const os = ns.getClaimableKeys();
      return {
        hasRecord: ss.hasRecord,
        releasedScopes: ss.releasedScopes,
        shown: us.shown,
        scopes: [...ss.scopes],
        rewardScopes: [...ss.rewardScopes],
        unlocks: ss.unlocks,
        claims: ss.claims,
        counters: bs,
        xp: ns.getXp(),
        level: ns.getLevel(),
        unclaimed: os,
        claimable: os.filter((Gs => ws.isClaimableIn(Gs, ss.rewardScopes))),
        showcase: us.shown.getKnownKeys(ss.showcase),
        creatorGames: ss.creatorGames,
        creatorSet: ss.creatorSet,
        companions: ss.companions,
        ...!0 === ss.hidden && {
          hidden: !0
        }
      }
    }
  },
  45350: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      AchievementClientState: () => Ms,
      achievementClientState: () => ms
    });
    var us = Gs(129),
      ns = Gs(25),
      cs = Gs(40108),
      Es = Gs(40820),
      Ks = Gs(40124),
      bs = Gs(4079),
      os = Gs(45382),
      Zs = Gs(45374),
      Us = Gs(45355),
      Ps = Gs(45360),
      xs = Gs(2309),
      qs = Gs(1593),
      ks = Gs(1610);
    class Qs {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(ss) {
        return this.listeners.add(ss), this.held.length > 0 && queueMicrotask((() => {
          const ss = this.held;
          this.held = [];
          for (const ws of ss) this.tell(ws)
        })), () => {
          this.listeners.delete(ss)
        }
      }
      emit(ss) {
        0 === this.listeners.size ? this.held.push(ss) : this.tell(ss)
      }
      dropHeld() {
        this.held = []
      }
      tell(ss) {
        for (const ws of this.listeners) ws(ss)
      }
    }
    class Ms {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cs.g;
        this.sender = ss, this.Co = ws, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new Qs, this.backfills = new Qs, this.claimed = new Qs, this.announced = new Set, this.snapshot = this.buildSnapshot(ls())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      onUnlock(ss) {
        return this.unlocks.subscribe(ss)
      }
      onBackfill(ss) {
        return this.backfills.subscribe(ss)
      }
      onClaimed(ss) {
        return this.claimed.subscribe(ss)
      }
      setRequestSender(ss) {
        const ws = this.sender;
        return this.sender = ss, ws
      }
      applyServerMessage(ss) {
        const ws = (0, Es.j)(ss);
        ws && this.apply(ws)
      }
      setShowcase(ss) {
        return ss.length <= Ks.g && new Set(ss).size === ss.length && ss.every((ss => Object.hasOwn(this.snapshot.unlocks, ss) && null !== this.snapshot.shown.getDefinition(ss))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...ss]
        }, {
          ...this.snapshot,
          showcase: [...ss]
        })
      }
      claim(ss) {
        const ws = [...new Set(ss)].filter((ss => this.snapshot.claimable.includes(ss)));
        let Gs = !1;
        for (let us = 0; us < ws.length; us += Es.e) {
          const ss = ws.slice(us, us + Es.e);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: ss
            }, this.withClaimed(ss))) break;
          Gs = !0
        }
        return Gs
      }
      claimAll(ss) {
        const ws = this.snapshot.claimable.filter((ws => {
          var Gs;
          return null === ss || (null === (Gs = (0, bs.n)(ws)) || void 0 === Gs ? void 0 : Gs.scope) === ss
        }));
        return ws.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: ss
        }, this.withClaimed(ws))
      }
      sendShown(ss, ws) {
        const Gs = this.snapshot;
        return this.snapshot = ws, this.notify(), !!this.sender.send(ss) || (this.snapshot === ws && (this.snapshot = Gs, this.notify()), !1)
      }
      apply(ss) {
        switch (ss.achKind) {
          case "snapshot":
            return void this.applySnapshot(ss);
          case "unlock":
            return void this.applyUnlock(ss);
          case "claimed": {
            const ws = (0, Us.c)(ss);
            return this.markClaimed(ws.keys), this.claimed.emit(ws), void ns.j.bo("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...ss.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const ws of ss.achKeys) this.announced.add(ws);
            return void this.backfills.emit({
              scope: ss.achScope,
              keys: ss.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(ss.achShown)
        }
      }
      applyShown(ss) {
        const ws = !ss;
        if (ws !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), ws)
            for (const ss of [this.unlocks, this.backfills, this.claimed]) ss.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...ls(),
            ...ws ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(ss) {
        var ws;
        const Gs = ss.achCreatorSet;
        for (const us of this.announced) Object.hasOwn(ss.achUnlocks, us) || this.announced.delete(us);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (ws = ss.achReleasedScopes) && void 0 !== ws ? ws : [],
          scopes: ss.achScopes,
          rewardScopes: ss.achRewardScopes,
          unlocks: Cs(ss.achUnlocks),
          claims: Cs(ss.achClaims),
          counters: Cs(ss.achCounters),
          companions: Cs(ss.achCompanions),
          showcase: ss.achShowcase,
          creatorGames: ss.achCreatorGames.map((ss => {
            let {
              achScope: ws,
              achGameName: Gs,
              achPlayedAt: us
            } = ss;
            return {
              scope: ws,
              name: Gs,
              playedAt: us
            }
          })),
          creatorSet: Gs && {
            game: {
              scope: Gs.achScope,
              name: Gs.achGameName
            },
            achievements: Gs.achAchievements.map((ss => {
              let {
                achId: ws,
                achTitle: Gs,
                achDescription: us,
                achTarget: ns
              } = ss;
              return {
                id: ws,
                title: Gs,
                description: us,
                ...null === ns ? {} : {
                  target: ns
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(ss) {
        const {
          achKey: ws
        } = ss;
        if (this.announced.has(ws)) return;
        this.announced.add(ws);
        const Gs = {
            ...this.snapshot.unlocks,
            [ws]: ss.achUnlockedAt
          },
          us = (0, os.c)(this.Co, ws, this.snapshot.showcase),
          ns = this.withCreatorGameFirst(ws, ss.achUnlockedAt),
          cs = ss.achWith,
          Es = null === cs ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [ws]: cs
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: Gs,
          showcase: us,
          creatorGames: ns,
          companions: Es
        }), this.notify(), this.unlocks.emit({
          key: ws,
          unlockedAt: ss.achUnlockedAt,
          companion: cs
        })
      }
      markClaimed(ss) {
        const ws = this.withClaimed(ss);
        ws !== this.snapshot && (this.snapshot = ws, this.notify())
      }
      withClaimed(ss) {
        const ws = ss.filter((ss => !Object.hasOwn(this.snapshot.claims, ss)));
        if (0 === ws.length) return this.snapshot;
        const Gs = Math.floor(Date.now() / 1e3),
          us = Cs(this.snapshot.claims);
        for (const ns of ws) us[ns] = Gs;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: us
        })
      }
      withCreatorGameFirst(ss, ws) {
        var Gs;
        const {
          creatorGames: us,
          creatorSet: ns
        } = this.snapshot, cs = null === (Gs = (0, bs.n)(ss)) || void 0 === Gs ? void 0 : Gs.scope;
        if (!ns || cs !== ns.game.scope) return us;
        const Es = us.filter((ss => ss.scope !== cs));
        return [{
          scope: cs,
          name: ns.game.name,
          playedAt: ws
        }, ...Es].slice(0, Ks.l)
      }
      buildSnapshot(ss) {
        return (0, Ps.e)(ss, this.Co)
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
    }

    function ls() {
      return {
        hasRecord: !1,
        releasedScopes: Zs.d.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, us.h)(),
        claims: (0, us.h)(),
        counters: (0, us.h)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, us.h)()
      }
    }

    function Cs(ss) {
      const ws = (0, us.h)();
      for (const Gs in ss) ws[Gs] = ss[Gs];
      return ws
    }
    const ms = new Ms(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, ks.e.subscribe("connectedGameChanged", (() => {
          (0, qs.b)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(ss) {
        if (null === (0, qs.b)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, qs.b)().websocketUrl), this.queued.push(ss);
        try {
          this.flush()
        } catch (ws) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", ws), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const ss = Date.now();
        for (; this.sentAtMs.length > 0 && ss - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const ws = this.queued.shift();
          xs.gameBridge.send("achievementRequest", ws), this.sentAtMs.push(ss)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (ss) {
            this.dropQueued(), console.warn("Dropped achievement requests", ss)
          }
        }), this.sentAtMs[0] + 1e4 - ss))
      }
    })
  },
  45374: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Zs,
      f: () => bs,
      g: () => os
    });
    var us = Gs(40112),
      ns = Gs(4096),
      cs = Gs(4079),
      Es = Gs(4087);

    function Ks(ss) {
      return (0, ns.g)() || us.h.includes(ss)
    }

    function bs(ss, ws) {
      let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, ns.g)() || (0, us.e)(ss, ws, Gs)
    }

    function os(ss, ws) {
      return ws === Es.db || (0, cs.j)(ws) || ("all" === ss || ss.includes(ws)) && Ks(ws)
    }
    const Zs = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, ns.g)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(Zs)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  45368: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => ks
    });
    var us = Gs(129),
      ns = Gs(45374),
      cs = Gs(4079),
      Es = Gs(40108),
      Ks = Gs(4087);

    function bs(ss) {
      return (0, Ks.$)(ss, Number.POSITIVE_INFINITY)
    }

    function os(ss) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bs(ss)).reduce(((ws, Gs) => ws + (0, Ks.Z)(ss.achievements[Gs])), 0)
    }

    function Zs(ss, ws, Gs) {
      return bs(ss).filter((us => {
        const ns = ss.achievements[us].progress;
        return (null === ns || void 0 === ns ? void 0 : ns.counter) === ws && ns.target > Gs
      }))
    }

    function Us(ss) {
      const ws = ws => (0, ns.f)(ss.scope, ws),
        Gs = ws => (0, ns.f)(ss.scope, ws, "counter");
      return Object.keys(ss.achievements).every(ws) && Object.keys(ss.counters).every(Gs) ? ss : {
        ...ss,
        achievements: (0, us.i)(ss.achievements, ws),
        counters: (0, us.i)(ss.counters, Gs)
      }
    }
    class Ps {
      constructor(ss, ws) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = ss => (0, cs.j)(ss) || null !== this.shown.getAchievementSet(ss), this.isKeyShown = ss => {
          var ws;
          const Gs = null === (ws = (0, cs.n)(ss)) || void 0 === ws ? void 0 : ws.scope;
          return void 0 !== Gs && ((0, cs.j)(Gs) || null !== this.shown.getDefinition(ss))
        }, this.isCounterShown = ss => {
          const ws = (0, cs.n)(ss);
          if (!ws) return !1;
          if ((0, cs.j)(ws.scope)) return !0;
          const Gs = this.shown.getAchievementSet(ws.scope);
          return null !== Gs && Object.hasOwn(Gs.counters, ws.name)
        };
        const Gs = ss.sets.filter((Gs => Gs !== ss.globalSet && (0, ns.g)(ws, Gs.scope))).map(Us),
          us = function(ss, ws) {
            const Gs = ws.reduce(((ss, ws) => ss + bs(ws).length), 0),
              us = ws.filter((ss => bs(ss).length > 0)).length,
              ns = [...Zs(ss, "achievements_unlocked", Gs), ...Zs(ss, "games_mastered", us)],
              cs = bs(ss).flatMap((ws => {
                const Gs = ss.achievements[ws].progress;
                return "achievement_xp" === (null === Gs || void 0 === Gs ? void 0 : Gs.counter) ? [{
                  id: ws,
                  target: Gs.target
                }] : []
              })).sort(((ss, ws) => ss.target - ws.target)),
              Es = bs(ss).filter((ss => !ns.includes(ss) && !cs.some((ws => ws.id === ss))));
            let Us = os(ss, Es) + ws.reduce(((ss, ws) => ss + os(ws)), 0),
              Ps = 0;
            for (; Ps < cs.length && cs[Ps].target <= Us;) Us += (0, Ks.Z)(ss.achievements[cs[Ps].id]), Ps++;
            if (ns.push(...cs.slice(Ps).map((ss => ss.id))), 0 === ns.length) return ss;
            const xs = {
              ...ss.achievements
            };
            for (const Ks of ns) delete xs[Ks];
            return {
              ...ss,
              achievements: xs
            }
          }(Us(ss.globalSet), Gs),
          Ps = [us, ...Gs],
          xs = Ps.length === ss.sets.length && Ps.every((ws => ss.sets.includes(ws)));
        this.shown = xs ? ss : new Es.d(Ps), this.scopes = Ps.map((ss => {
          let {
            scope: ws
          } = ss;
          return ws
        }))
      }
    }
    const xs = new WeakMap,
      qs = 16;

    function ks(ss, ws) {
      const Gs = "all" === ws ? "*" : [...ws].sort().join(",");
      let us = xs.get(ss);
      us || (us = new Map, xs.set(ss, us));
      let ns = us.get(Gs);
      return ns || (us.size >= qs && us.clear(), ns = new Ps(ss, ws), us.set(Gs, ns)), ns
    }
  },
  45382: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks
    });
    var us = Gs(4079),
      ns = Gs(4087);

    function cs(ss, ws) {
      var Gs, cs;
      const Es = (0, us.n)(ws),
        Ks = Es && ss.getAchievementSet(Es.scope),
        bs = null === (Gs = ss.getDefinition(ws)) || void 0 === Gs || null === (cs = Gs.progress) || void 0 === cs ? void 0 : cs.counter;
      return Ks && void 0 !== bs ? (0, ns.X)(Ks, bs).map((ss => (0, us.h)(Ks.scope, ss))) : []
    }

    function Es(ss, ws, Gs) {
      const us = ss.indexOf(ws);
      return us >= 0 && us < ss.indexOf(Gs) ? Gs : ws
    }

    function Ks(ss, ws, Gs) {
      const us = cs(ss, ws),
        ns = Gs.map((ss => Es(us, ss, ws)));
      return [...new Set(ns)]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);