export const id = 318;
export const ids = [318];
export const modules = {
  42471: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => vx,
      f: () => Bx,
      h: () => rx
    });
    var Kx = Hx(40244);

    function rx(xx) {
      const Ex = new Map;
      for (const Kx of xx) {
        var Hx;
        if (Kx) Ex.set(Kx.currency, (null !== (Hx = Ex.get(Kx.currency)) && void 0 !== Hx ? Hx : 0) + Kx.amount)
      }
      return [...Ex].map((xx => {
        let [Ex, Hx] = xx;
        return {
          currency: Ex,
          amount: Hx
        }
      }))
    }

    function vx(xx) {
      let Ex = 0;
      for (const Hx of xx.achClaims) Ex += Hx.achXp;
      return {
        keys: xx.achClaims.map((xx => {
          let {
            achKey: Ex
          } = xx;
          return Ex
        })),
        xp: Ex,
        rewards: rx(xx.achClaims.map((xx => {
          let {
            achReward: Ex
          } = xx;
          return Ex && {
            currency: Ex.achCurrency,
            amount: Ex.achAmount
          }
        }))),
        newLevel: Kx.e ? xx.achNewLevel : null
      }
    }

    function Bx(xx, Ex) {
      const Hx = [xx.newLevel, Ex.newLevel].filter((xx => null !== xx));
      return {
        keys: [...xx.keys, ...Ex.keys],
        xp: xx.xp + Ex.xp,
        rewards: rx([...xx.rewards, ...Ex.rewards]),
        newLevel: 0 === Hx.length ? null : Math.max(...Hx)
      }
    }
  },
  42474: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Zx
    });
    var Kx = Hx(4199),
      rx = Hx(4202),
      vx = Hx(40217),
      Bx = Hx(40228),
      ox = Hx(42480),
      fx = Hx(37593),
      cx = Hx(40244),
      Tx = Hx(42492),
      px = Hx(4196);
    class hx {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ox.e)(Ex, "all");
        this.record = xx, this.Xp = Ex, this.isScopeUnlockable = Hx, this.releaseNow = Kx
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(xx) {
        return Object.hasOwn(this.record.unlocks, xx)
      }
      isClaimed(xx) {
        return Object.hasOwn(this.record.claims, xx)
      }
      isClaimable(xx) {
        return this.isUnlocked(xx) && !this.isClaimed(xx) && null !== this.Xp.getDefinition(xx) && this.release.isKeyShown(xx)
      }
      getClaimableKeys() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((Ex => {
          var Hx;
          return this.isClaimable(Ex) && (null === xx || (null === (Hx = (0, Kx.i)(Ex)) || void 0 === Hx ? void 0 : Hx.scope) === xx)
        })).sort(((xx, Ex) => this.record.unlocks[xx] - this.record.unlocks[Ex]))
      }
      getCounter(xx, Ex) {
        var Hx;
        return xx === rx.eb && rx.z.includes(Ex) ? this.getDerivedCounters()[Ex] : null !== (Hx = this.record.counters[(0, Kx.f)(xx, Ex)]) && void 0 !== Hx ? Hx : 0
      }
      getDerivedCounters() {
        const {
          shown: xx
        } = this.release;
        let Ex = 0;
        for (const Kx in this.record.unlocks) !Kx.startsWith(`${rx.eb}/`) && xx.getDefinition(Kx) && Ex++;
        const Hx = xx.sets.filter((Ex => Ex !== xx.globalSet && this.isSetMastered(Ex))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: Ex,
          achievement_xp: this.getAchievementXp(),
          games_mastered: Hx
        }
      }
      getShownDerivedCounters() {
        const xx = this.getDerivedCounters(),
          Ex = {};
        for (const Hx of rx.z) {
          const vx = (0, Kx.f)(rx.eb, Hx);
          this.release.isCounterShown(vx) && (Ex[vx] = xx[Hx])
        }
        return Ex
      }
      getAchievementXp() {
        let xx = 0;
        for (const Ex in this.record.claims) {
          const Hx = this.Xp.getDefinition(Ex);
          Hx && this.isUnlocked(Ex) && (xx += (0, rx._)(Hx))
        }
        return xx
      }
      getPlayXp() {
        var xx;
        return Math.floor(null !== (xx = this.record.counters[Kx.c]) && void 0 !== xx ? xx : 0) * fx.c
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, cx.i)(this.getXp())
      }
      isSetMastered(xx) {
        const Ex = (0, rx.bb)(xx);
        return (0, rx.bb)(xx, Number.POSITIVE_INFINITY).length > 0 && Ex.length > 0 && Ex.every((Ex => this.isUnlocked((0, Kx.f)(xx.scope, Ex))))
      }
      applyIncrement(xx, Ex, Hx, Kx) {
        const rx = this.addToSum(xx, Ex, Hx);
        return rx ? this.unlockReachedTargets(rx, Ex, Kx) : []
      }
      unlockCounterTargets(xx, Ex, Hx) {
        const Kx = this.getStoredCounterSet(xx, Ex, "sum");
        return Kx ? this.unlockReachedTargets(Kx, Ex, Hx) : []
      }
      applyMax(xx, Ex, Hx, Kx) {
        return this.raiseCounter(this.getStoredCounterSet(xx, Ex, "max"), xx, Ex, Hx, Kx)
      }
      seedCounter(xx, Ex, Hx, Kx) {
        var rx;
        return this.raiseCounter(null !== (rx = this.getStoredCounterSet(xx, Ex, "sum")) && void 0 !== rx ? rx : this.getStoredCounterSet(xx, Ex, "max"), xx, Ex, Hx, Kx)
      }
      raiseCounter(xx, Ex, Hx, rx, vx) {
        var Bx;
        if (!xx || !(Number.isSafeInteger(rx) && rx >= 0)) return console.warn(`Ignored achievement counter ${Ex}/${Hx} raised to ${rx}`), [];
        const ox = (0, Kx.f)(Ex, Hx);
        return rx <= (null !== (Bx = this.record.counters[ox]) && void 0 !== Bx ? Bx : 0) ? [] : (this.record.counters[ox] = rx, this.unlockReachedTargets(xx, Hx, vx))
      }
      unlock(xx, Ex, Hx) {
        return this.unlockWithoutMeta(xx, Ex, Hx) ? [(0, Kx.f)(xx, Ex), ...this.evaluateDerivedUnlocks(Hx)] : []
      }
      unlockWithoutMeta(xx, Ex, Hx) {
        const vx = (0, Kx.f)(xx, Ex),
          Bx = this.Xp.getDefinition(vx);
        return !Bx || Bx.progress || (0, rx.gb)(Bx, 1e3 * Hx) ? (console.warn(`Ignored direct unlock of achievement ${vx}`), !1) : !(this.isUnlocked(vx) || !this.isScopeUnlockable(xx)) && (this.record.unlocks[vx] = Hx, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: xx
        } = this.record, Ex = px.c.filter((Ex => this.isUnlocked(Ex) && !xx.includes(Ex)));
        return this.record.announcedOutOfGame = (0, Bx.p)([...xx, ...Ex]), Ex
      }
      markModePlayed(xx, Ex) {
        const Hx = this.Xp.getModeKey(xx);
        return !this.record.modesPlayed.includes(Hx) && this.record.modesPlayed.length < Bx.e && this.record.modesPlayed.push(Hx), this.evaluateDerivedUnlocks(Ex)
      }
      evaluateDerivedUnlocks(xx) {
        const Ex = this.release.shown.globalSet,
          Hx = [];
        let Kx;
        do {
          Kx = Hx.length;
          const vx = this.getDerivedCounters();
          for (const Kx of rx.z) Object.hasOwn(Ex.counters, Kx) && Hx.push(...this.unlockTargetsAt(Ex, Kx, vx[Kx], xx))
        } while (Hx.length > Kx);
        return Hx
      }
      getUnlockSteps(xx) {
        return xx.map((xx => {
          const Ex = this.Xp.getDefinition(xx);
          return {
            key: xx,
            unlockedAt: this.record.unlocks[xx],
            xp: Ex ? (0, rx._)(Ex) : 0
          }
        }))
      }
      claimWithoutMeta(xx, Ex) {
        const Hx = (0, Kx.i)(xx);
        return !!(Hx && this.isClaimable(xx) && this.isScopeUnlockable(Hx.scope)) && (this.record.claims[xx] = Ex, !0)
      }
      getClaimSteps(xx) {
        const Ex = xx.map((xx => {
          const Ex = this.Xp.getDefinition(xx);
          return Ex ? (0, rx._)(Ex) : 0
        }));
        let Hx = this.getXp();
        for (const rx of Ex) Hx -= rx;
        let Kx = (0, cx.i)(Hx).level;
        return xx.map(((xx, rx) => {
          Hx += Ex[rx];
          const vx = (0, cx.i)(Hx).level,
            Bx = {
              key: xx,
              xp: Ex[rx],
              newLevel: vx > Kx ? vx : null
            };
          return Kx = vx, Bx
        }))
      }
      setShowcase(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const Hx = xx.length <= Bx.f && new Set(xx).size === xx.length && xx.every((xx => this.isUnlocked(xx) && null !== this.Xp.getDefinition(xx) && this.release.isKeyShown(xx)));
        return Hx && (this.record.showcase = [...xx], this.record.showcaseChosenAt = Math.max(Ex, this.record.showcaseChosenAt + 1)), Hx
      }
      unlockStoredTargets(xx, Ex) {
        const Hx = this.Xp.getAchievementSet(xx);
        return Hx ? Object.keys(Hx.counters).flatMap((xx => "derived" === (0, rx.D)(Hx, xx) ? [] : this.unlockReachedTargets(Hx, xx, Ex))) : []
      }
      getStoredCounterSet(xx, Ex, Hx) {
        const Kx = this.Xp.getAchievementSet(xx);
        return Kx && Object.hasOwn(Kx.counters, Ex) && (0, rx.D)(Kx, Ex) === Hx ? Kx : null
      }
      addToSum(xx, Ex, Hx) {
        var rx;
        const vx = this.getStoredCounterSet(xx, Ex, "sum");
        if (!vx || !(Number.isSafeInteger(Hx) && Hx > 0)) return console.warn(`Ignored achievement increment of ${xx}/${Ex} by ${Hx}`), null;
        const Bx = (0, Kx.f)(xx, Ex);
        return this.record.counters[Bx] = (null !== (rx = this.record.counters[Bx]) && void 0 !== rx ? rx : 0) + Hx, vx
      }
      unlockReachedTargets(xx, Ex, Hx) {
        const rx = this.unlockTargetsAt(xx, Ex, this.record.counters[(0, Kx.f)(xx.scope, Ex)], Hx);
        return rx.length > 0 ? [...rx, ...this.evaluateDerivedUnlocks(Hx)] : []
      }
      unlockTargetsAt(xx, Ex, Hx, vx) {
        const Bx = [];
        if (!this.isScopeUnlockable(xx.scope)) return Bx;
        for (const ox of (0, rx.M)(xx, Ex)) {
          const Ex = (0, Kx.f)(xx.scope, ox),
            fx = xx.achievements[ox];
          !(0, rx.gb)(fx, 1e3 * vx) && !this.isUnlocked(Ex) && Hx >= fx.progress.target && (this.record.unlocks[Ex] = vx, this.record.showcase = (0, Tx.b)(this.Xp, Ex, this.record.showcase), Bx.push(Ex))
        }
        return Bx
      }
    }
    const Px = (0, Kx.f)(rx.eb, "modes_played");

    function Zx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vx.c;
      const Hx = {
          ...(0, Bx.h)(),
          unlocks: {
            ...xx.unlocks
          },
          claims: {
            ...xx.claims
          },
          counters: {
            ...xx.counters
          }
        },
        Kx = (0, ox.e)(Ex, xx.releasedScopes),
        rx = new hx(Hx, Ex, void 0, Kx),
        fx = {
          ...xx.counters
        };
      for (const [vx, Bx] of Object.entries(rx.getShownDerivedCounters())) vx !== Px && (fx[vx] = Bx);
      const cx = rx.getClaimableKeys();
      return {
        hasRecord: xx.hasRecord,
        releasedScopes: xx.releasedScopes,
        shown: Kx.shown,
        scopes: [...xx.scopes],
        rewardScopes: [...xx.rewardScopes],
        unlocks: xx.unlocks,
        claims: xx.claims,
        counters: fx,
        xp: rx.getXp(),
        level: rx.getLevel(),
        unclaimed: cx,
        claimable: cx.filter((Hx => Ex.isClaimableIn(Hx, xx.rewardScopes))),
        showcase: Kx.shown.getKnownKeys(xx.showcase),
        creatorGames: xx.creatorGames,
        creatorSet: xx.creatorSet,
        companions: xx.companions,
        ...!0 === xx.hidden && {
          hidden: !0
        }
      }
    }
  },
  42469: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      AchievementClientState: () => Sx,
      achievementClientState: () => ux
    });
    var Kx = Hx(142),
      rx = Hx(30),
      vx = Hx(40217),
      Bx = Hx(40840),
      ox = Hx(40228),
      fx = Hx(4199),
      cx = Hx(42492),
      Tx = Hx(42484),
      px = Hx(42471),
      hx = Hx(42474),
      Px = Hx(2437),
      Zx = Hx(1646),
      jx = Hx(1659);
    class Yx {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(xx) {
        return this.listeners.add(xx), this.held.length > 0 && queueMicrotask((() => {
          const xx = this.held;
          this.held = [];
          for (const Ex of xx) this.tell(Ex)
        })), () => {
          this.listeners.delete(xx)
        }
      }
      emit(xx) {
        0 === this.listeners.size ? this.held.push(xx) : this.tell(xx)
      }
      dropHeld() {
        this.held = []
      }
      tell(xx) {
        for (const Ex of this.listeners) Ex(xx)
      }
    }
    class Sx {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vx.c;
        this.sender = xx, this.Xp = Ex, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new Yx, this.backfills = new Yx, this.claimed = new Yx, this.announced = new Set, this.snapshot = this.buildSnapshot(dx())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      onUnlock(xx) {
        return this.unlocks.subscribe(xx)
      }
      onBackfill(xx) {
        return this.backfills.subscribe(xx)
      }
      onClaimed(xx) {
        return this.claimed.subscribe(xx)
      }
      setRequestSender(xx) {
        const Ex = this.sender;
        return this.sender = xx, Ex
      }
      applyServerMessage(xx) {
        const Ex = (0, Bx.h)(xx);
        Ex && this.apply(Ex)
      }
      setShowcase(xx) {
        return xx.length <= ox.f && new Set(xx).size === xx.length && xx.every((xx => Object.hasOwn(this.snapshot.unlocks, xx) && null !== this.snapshot.shown.getDefinition(xx))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...xx]
        }, {
          ...this.snapshot,
          showcase: [...xx]
        })
      }
      claim(xx) {
        const Ex = [...new Set(xx)].filter((xx => this.snapshot.claimable.includes(xx)));
        let Hx = !1;
        for (let Kx = 0; Kx < Ex.length; Kx += Bx.d) {
          const xx = Ex.slice(Kx, Kx + Bx.d);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: xx
            }, this.withClaimed(xx))) break;
          Hx = !0
        }
        return Hx
      }
      claimAll(xx) {
        const Ex = this.snapshot.claimable.filter((Ex => {
          var Hx;
          return null === xx || (null === (Hx = (0, fx.i)(Ex)) || void 0 === Hx ? void 0 : Hx.scope) === xx
        }));
        return Ex.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: xx
        }, this.withClaimed(Ex))
      }
      sendShown(xx, Ex) {
        const Hx = this.snapshot;
        return this.snapshot = Ex, this.notify(), !!this.sender.send(xx) || (this.snapshot === Ex && (this.snapshot = Hx, this.notify()), !1)
      }
      apply(xx) {
        switch (xx.achKind) {
          case "snapshot":
            return void this.applySnapshot(xx);
          case "unlock":
            return void this.applyUnlock(xx);
          case "claimed": {
            const Ex = (0, px.e)(xx);
            return this.markClaimed(Ex.keys), this.claimed.emit(Ex), void rx.l.ap("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...xx.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const Ex of xx.achKeys) this.announced.add(Ex);
            return void this.backfills.emit({
              scope: xx.achScope,
              keys: xx.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(xx.achShown)
        }
      }
      applyShown(xx) {
        const Ex = !xx;
        if (Ex !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), Ex)
            for (const xx of [this.unlocks, this.backfills, this.claimed]) xx.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...dx(),
            ...Ex ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(xx) {
        var Ex;
        const Hx = xx.achCreatorSet;
        for (const Kx of this.announced) Object.hasOwn(xx.achUnlocks, Kx) || this.announced.delete(Kx);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (Ex = xx.achReleasedScopes) && void 0 !== Ex ? Ex : [],
          scopes: xx.achScopes,
          rewardScopes: xx.achRewardScopes,
          unlocks: Gx(xx.achUnlocks),
          claims: Gx(xx.achClaims),
          counters: Gx(xx.achCounters),
          companions: Gx(xx.achCompanions),
          showcase: xx.achShowcase,
          creatorGames: xx.achCreatorGames.map((xx => {
            let {
              achScope: Ex,
              achGameName: Hx,
              achPlayedAt: Kx
            } = xx;
            return {
              scope: Ex,
              name: Hx,
              playedAt: Kx
            }
          })),
          creatorSet: Hx && {
            game: {
              scope: Hx.achScope,
              name: Hx.achGameName
            },
            achievements: Hx.achAchievements.map((xx => {
              let {
                achId: Ex,
                achTitle: Hx,
                achDescription: Kx,
                achTarget: rx
              } = xx;
              return {
                id: Ex,
                title: Hx,
                description: Kx,
                ...null === rx ? {} : {
                  target: rx
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(xx) {
        const {
          achKey: Ex
        } = xx;
        if (this.announced.has(Ex)) return;
        this.announced.add(Ex);
        const Hx = {
            ...this.snapshot.unlocks,
            [Ex]: xx.achUnlockedAt
          },
          Kx = (0, cx.b)(this.Xp, Ex, this.snapshot.showcase),
          rx = this.withCreatorGameFirst(Ex, xx.achUnlockedAt),
          vx = xx.achWith,
          Bx = null === vx ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [Ex]: vx
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: Hx,
          showcase: Kx,
          creatorGames: rx,
          companions: Bx
        }), this.notify(), this.unlocks.emit({
          key: Ex,
          unlockedAt: xx.achUnlockedAt,
          companion: vx
        })
      }
      markClaimed(xx) {
        const Ex = this.withClaimed(xx);
        Ex !== this.snapshot && (this.snapshot = Ex, this.notify())
      }
      withClaimed(xx) {
        const Ex = xx.filter((xx => !Object.hasOwn(this.snapshot.claims, xx)));
        if (0 === Ex.length) return this.snapshot;
        const Hx = Math.floor(Date.now() / 1e3),
          Kx = Gx(this.snapshot.claims);
        for (const rx of Ex) Kx[rx] = Hx;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: Kx
        })
      }
      withCreatorGameFirst(xx, Ex) {
        var Hx;
        const {
          creatorGames: Kx,
          creatorSet: rx
        } = this.snapshot, vx = null === (Hx = (0, fx.i)(xx)) || void 0 === Hx ? void 0 : Hx.scope;
        if (!rx || vx !== rx.game.scope) return Kx;
        const Bx = Kx.filter((xx => xx.scope !== vx));
        return [{
          scope: vx,
          name: rx.game.name,
          playedAt: Ex
        }, ...Bx].slice(0, ox.l)
      }
      buildSnapshot(xx) {
        return (0, hx.b)(xx, this.Xp)
      }
      notify() {
        for (const xx of this.listeners) xx()
      }
    }

    function dx() {
      return {
        hasRecord: !1,
        releasedScopes: Tx.c.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, Kx.f)(),
        claims: (0, Kx.f)(),
        counters: (0, Kx.f)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, Kx.f)()
      }
    }

    function Gx(xx) {
      const Ex = (0, Kx.f)();
      for (const Hx in xx) Ex[Hx] = xx[Hx];
      return Ex
    }
    const ux = new Sx(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, jx.c.subscribe("connectedGameChanged", (() => {
          (0, Zx.c)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(xx) {
        if (null === (0, Zx.c)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, Zx.c)().websocketUrl), this.queued.push(xx);
        try {
          this.flush()
        } catch (Ex) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", Ex), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const xx = Date.now();
        for (; this.sentAtMs.length > 0 && xx - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const Ex = this.queued.shift();
          Px.gameBridge.send("achievementRequest", Ex), this.sentAtMs.push(xx)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (xx) {
            this.dropQueued(), console.warn("Dropped achievement requests", xx)
          }
        }), this.sentAtMs[0] + 1e4 - xx))
      }
    })
  },
  42484: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Tx,
      g: () => fx,
      j: () => cx
    });
    var Kx = Hx(40221),
      rx = Hx(4211),
      vx = Hx(4199),
      Bx = Hx(4202);

    function ox(xx) {
      return (0, rx.f)() || Kx.g.includes(xx)
    }

    function fx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, rx.f)() || (0, Kx.e)(xx, Ex, Hx)
    }

    function cx(xx, Ex) {
      return Ex === Bx.eb || (0, vx.g)(Ex) || ("all" === xx || xx.includes(Ex)) && ox(Ex)
    }
    const Tx = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, rx.f)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(Tx)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  42480: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => jx
    });
    var Kx = Hx(142),
      rx = Hx(42484),
      vx = Hx(4199),
      Bx = Hx(40217),
      ox = Hx(4202);

    function fx(xx) {
      return (0, ox.bb)(xx, Number.POSITIVE_INFINITY)
    }

    function cx(xx) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fx(xx)).reduce(((Ex, Hx) => Ex + (0, ox._)(xx.achievements[Hx])), 0)
    }

    function Tx(xx, Ex, Hx) {
      return fx(xx).filter((Kx => {
        const rx = xx.achievements[Kx].progress;
        return (null === rx || void 0 === rx ? void 0 : rx.counter) === Ex && rx.target > Hx
      }))
    }

    function px(xx) {
      const Ex = Ex => (0, rx.g)(xx.scope, Ex),
        Hx = Ex => (0, rx.g)(xx.scope, Ex, "counter");
      return Object.keys(xx.achievements).every(Ex) && Object.keys(xx.counters).every(Hx) ? xx : {
        ...xx,
        achievements: (0, Kx.h)(xx.achievements, Ex),
        counters: (0, Kx.h)(xx.counters, Hx)
      }
    }
    class hx {
      constructor(xx, Ex) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = xx => (0, vx.g)(xx) || null !== this.shown.getAchievementSet(xx), this.isKeyShown = xx => {
          var Ex;
          const Hx = null === (Ex = (0, vx.i)(xx)) || void 0 === Ex ? void 0 : Ex.scope;
          return void 0 !== Hx && ((0, vx.g)(Hx) || null !== this.shown.getDefinition(xx))
        }, this.isCounterShown = xx => {
          const Ex = (0, vx.i)(xx);
          if (!Ex) return !1;
          if ((0, vx.g)(Ex.scope)) return !0;
          const Hx = this.shown.getAchievementSet(Ex.scope);
          return null !== Hx && Object.hasOwn(Hx.counters, Ex.name)
        };
        const Hx = xx.sets.filter((Hx => Hx !== xx.globalSet && (0, rx.j)(Ex, Hx.scope))).map(px),
          Kx = function(xx, Ex) {
            const Hx = Ex.reduce(((xx, Ex) => xx + fx(Ex).length), 0),
              Kx = Ex.filter((xx => fx(xx).length > 0)).length,
              rx = [...Tx(xx, "achievements_unlocked", Hx), ...Tx(xx, "games_mastered", Kx)],
              vx = fx(xx).flatMap((Ex => {
                const Hx = xx.achievements[Ex].progress;
                return "achievement_xp" === (null === Hx || void 0 === Hx ? void 0 : Hx.counter) ? [{
                  id: Ex,
                  target: Hx.target
                }] : []
              })).sort(((xx, Ex) => xx.target - Ex.target)),
              Bx = fx(xx).filter((xx => !rx.includes(xx) && !vx.some((Ex => Ex.id === xx))));
            let px = cx(xx, Bx) + Ex.reduce(((xx, Ex) => xx + cx(Ex)), 0),
              hx = 0;
            for (; hx < vx.length && vx[hx].target <= px;) px += (0, ox._)(xx.achievements[vx[hx].id]), hx++;
            if (rx.push(...vx.slice(hx).map((xx => xx.id))), 0 === rx.length) return xx;
            const Px = {
              ...xx.achievements
            };
            for (const ox of rx) delete Px[ox];
            return {
              ...xx,
              achievements: Px
            }
          }(px(xx.globalSet), Hx),
          hx = [Kx, ...Hx],
          Px = hx.length === xx.sets.length && hx.every((Ex => xx.sets.includes(Ex)));
        this.shown = Px ? xx : new Bx.b(hx), this.scopes = hx.map((xx => {
          let {
            scope: Ex
          } = xx;
          return Ex
        }))
      }
    }
    const Px = new WeakMap,
      Zx = 16;

    function jx(xx, Ex) {
      const Hx = "all" === Ex ? "*" : [...Ex].sort().join(",");
      let Kx = Px.get(xx);
      Kx || (Kx = new Map, Px.set(xx, Kx));
      let rx = Kx.get(Hx);
      return rx || (Kx.size >= Zx && Kx.clear(), rx = new hx(xx, Ex), Kx.set(Hx, rx)), rx
    }
  },
  42492: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => ox
    });
    var Kx = Hx(4199),
      rx = Hx(4202);

    function vx(xx, Ex) {
      var Hx, vx;
      const Bx = (0, Kx.i)(Ex),
        ox = Bx && xx.getAchievementSet(Bx.scope),
        fx = null === (Hx = xx.getDefinition(Ex)) || void 0 === Hx || null === (vx = Hx.progress) || void 0 === vx ? void 0 : vx.counter;
      return ox && void 0 !== fx ? (0, rx.W)(ox, fx).map((xx => (0, Kx.f)(ox.scope, xx))) : []
    }

    function Bx(xx, Ex, Hx) {
      const Kx = xx.indexOf(Ex);
      return Kx >= 0 && Kx < xx.indexOf(Hx) ? Hx : Ex
    }

    function ox(xx, Ex, Hx) {
      const Kx = vx(xx, Ex),
        rx = Hx.map((xx => Bx(Kx, xx, Ex)));
      return [...new Set(rx)]
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);