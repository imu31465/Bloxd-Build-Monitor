export const id = 344;
export const ids = [344];
export const modules = {
  44998: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      g: () => bx,
      k: () => Px
    });
    var Zx = gx(39739);

    function Px(xx) {
      const px = new Map;
      for (const Zx of xx) {
        var gx;
        if (Zx) px.set(Zx.currency, (null !== (gx = px.get(Zx.currency)) && void 0 !== gx ? gx : 0) + Zx.amount)
      }
      return [...px].map((xx => {
        let [px, gx] = xx;
        return {
          currency: px,
          amount: gx
        }
      }))
    }

    function Ux(xx) {
      let px = 0;
      for (const gx of xx.achClaims) px += gx.achXp;
      return {
        keys: xx.achClaims.map((xx => {
          let {
            achKey: px
          } = xx;
          return px
        })),
        xp: px,
        rewards: Px(xx.achClaims.map((xx => {
          let {
            achReward: px
          } = xx;
          return px && {
            currency: px.achCurrency,
            amount: px.achAmount
          }
        }))),
        newLevel: Zx.d ? xx.achNewLevel : null
      }
    }

    function bx(xx, px) {
      const gx = [xx.newLevel, px.newLevel].filter((xx => null !== xx));
      return {
        keys: [...xx.keys, ...px.keys],
        xp: xx.xp + px.xp,
        rewards: Px([...xx.rewards, ...px.rewards]),
        newLevel: 0 === gx.length ? null : Math.max(...gx)
      }
    }
  },
  45e3: (xx, px, gx) => {
    gx.d(px, {
      c: () => Nx
    });
    var Zx = gx(39709),
      Px = gx(39699),
      Ux = gx(39707),
      bx = gx(39726),
      Fx = gx(45002),
      fx = gx(37048),
      zx = gx(39739),
      kx = gx(45015),
      sx = gx(39733);
    class ax {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Fx.e)(px, "all");
        this.record = xx, this.ks = px, this.isScopeUnlockable = gx, this.releaseNow = Zx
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
        return this.isUnlocked(xx) && !this.isClaimed(xx) && null !== this.ks.getDefinition(xx) && this.release.isKeyShown(xx)
      }
      getClaimableKeys() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((px => {
          var gx;
          return this.isClaimable(px) && (null === xx || (null === (gx = (0, Zx.j)(px)) || void 0 === gx ? void 0 : gx.scope) === xx)
        })).sort(((xx, px) => this.record.unlocks[xx] - this.record.unlocks[px]))
      }
      getCounter(xx, px) {
        var gx;
        return xx === Px.hb && Px.E.includes(px) ? this.getDerivedCounters()[px] : null !== (gx = this.record.counters[(0, Zx.f)(xx, px)]) && void 0 !== gx ? gx : 0
      }
      getDerivedCounters() {
        const {
          shown: xx
        } = this.release;
        let px = 0;
        for (const Zx in this.record.unlocks) !Zx.startsWith(`${Px.hb}/`) && xx.getDefinition(Zx) && px++;
        const gx = xx.sets.filter((px => px !== xx.globalSet && this.isSetMastered(px))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: px,
          achievement_xp: this.getAchievementXp(),
          games_mastered: gx
        }
      }
      getShownDerivedCounters() {
        const xx = this.getDerivedCounters(),
          px = {};
        for (const gx of Px.E) {
          const Ux = (0, Zx.f)(Px.hb, gx);
          this.release.isCounterShown(Ux) && (px[Ux] = xx[gx])
        }
        return px
      }
      getAchievementXp() {
        let xx = 0;
        for (const px in this.record.claims) {
          const gx = this.ks.getDefinition(px);
          gx && this.isUnlocked(px) && (xx += (0, Px.db)(gx))
        }
        return xx
      }
      getPlayXp() {
        var xx;
        return Math.floor(null !== (xx = this.record.counters[Zx.c]) && void 0 !== xx ? xx : 0) * fx.b
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, zx.l)(this.getXp())
      }
      isSetMastered(xx) {
        const px = (0, Px.fb)(xx);
        return (0, Px.fb)(xx, Number.POSITIVE_INFINITY).length > 0 && px.length > 0 && px.every((px => this.isUnlocked((0, Zx.f)(xx.scope, px))))
      }
      applyIncrement(xx, px, gx, Zx) {
        const Px = this.addToSum(xx, px, gx);
        return Px ? this.unlockReachedTargets(Px, px, Zx) : []
      }
      unlockCounterTargets(xx, px, gx) {
        const Zx = this.getStoredCounterSet(xx, px, "sum");
        return Zx ? this.unlockReachedTargets(Zx, px, gx) : []
      }
      applyMax(xx, px, gx, Zx) {
        return this.raiseCounter(this.getStoredCounterSet(xx, px, "max"), xx, px, gx, Zx)
      }
      seedCounter(xx, px, gx, Zx) {
        var Px;
        return this.raiseCounter(null !== (Px = this.getStoredCounterSet(xx, px, "sum")) && void 0 !== Px ? Px : this.getStoredCounterSet(xx, px, "max"), xx, px, gx, Zx)
      }
      raiseCounter(xx, px, gx, Px, Ux) {
        var bx;
        if (!xx || !(Number.isSafeInteger(Px) && Px >= 0)) return console.warn(`Ignored achievement counter ${px}/${gx} raised to ${Px}`), [];
        const Fx = (0, Zx.f)(px, gx);
        return Px <= (null !== (bx = this.record.counters[Fx]) && void 0 !== bx ? bx : 0) ? [] : (this.record.counters[Fx] = Px, this.unlockReachedTargets(xx, gx, Ux))
      }
      unlock(xx, px, gx) {
        return this.unlockWithoutMeta(xx, px, gx) ? [(0, Zx.f)(xx, px), ...this.evaluateDerivedUnlocks(gx)] : []
      }
      unlockWithoutMeta(xx, px, gx) {
        const Ux = (0, Zx.f)(xx, px),
          bx = this.ks.getDefinition(Ux);
        return !bx || bx.progress || (0, Px.kb)(bx, 1e3 * gx) ? (console.warn(`Ignored direct unlock of achievement ${Ux}`), !1) : !(this.isUnlocked(Ux) || !this.isScopeUnlockable(xx)) && (this.record.unlocks[Ux] = gx, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: xx
        } = this.record, px = sx.d.filter((px => this.isUnlocked(px) && !xx.includes(px)));
        return this.record.announcedOutOfGame = (0, bx.m)([...xx, ...px]), px
      }
      markModePlayed(xx, px) {
        const gx = this.ks.getModeKey(xx);
        return !this.record.modesPlayed.includes(gx) && this.record.modesPlayed.length < bx.d && this.record.modesPlayed.push(gx), this.evaluateDerivedUnlocks(px)
      }
      evaluateDerivedUnlocks(xx) {
        const px = this.release.shown.globalSet,
          gx = [];
        let Zx;
        do {
          Zx = gx.length;
          const Ux = this.getDerivedCounters();
          for (const Zx of Px.E) Object.hasOwn(px.counters, Zx) && gx.push(...this.unlockTargetsAt(px, Zx, Ux[Zx], xx))
        } while (gx.length > Zx);
        return gx
      }
      getUnlockSteps(xx) {
        return xx.map((xx => {
          const px = this.ks.getDefinition(xx);
          return {
            key: xx,
            unlockedAt: this.record.unlocks[xx],
            xp: px ? (0, Px.db)(px) : 0
          }
        }))
      }
      claimWithoutMeta(xx, px) {
        const gx = (0, Zx.j)(xx);
        return !!(gx && this.isClaimable(xx) && this.isScopeUnlockable(gx.scope)) && (this.record.claims[xx] = px, !0)
      }
      getClaimSteps(xx) {
        const px = xx.map((xx => {
          const px = this.ks.getDefinition(xx);
          return px ? (0, Px.db)(px) : 0
        }));
        let gx = this.getXp();
        for (const Px of px) gx -= Px;
        let Zx = (0, zx.l)(gx).level;
        return xx.map(((xx, Px) => {
          gx += px[Px];
          const Ux = (0, zx.l)(gx).level,
            bx = {
              key: xx,
              xp: px[Px],
              newLevel: Ux > Zx ? Ux : null
            };
          return Zx = Ux, bx
        }))
      }
      setShowcase(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const gx = xx.length <= bx.f && new Set(xx).size === xx.length && xx.every((xx => this.isUnlocked(xx) && null !== this.ks.getDefinition(xx) && this.release.isKeyShown(xx)));
        return gx && (this.record.showcase = [...xx], this.record.showcaseChosenAt = Math.max(px, this.record.showcaseChosenAt + 1)), gx
      }
      unlockStoredTargets(xx, px) {
        const gx = this.ks.getAchievementSet(xx);
        return gx ? Object.keys(gx.counters).flatMap((xx => "derived" === (0, Px.K)(gx, xx) ? [] : this.unlockReachedTargets(gx, xx, px))) : []
      }
      getStoredCounterSet(xx, px, gx) {
        const Zx = this.ks.getAchievementSet(xx);
        return Zx && Object.hasOwn(Zx.counters, px) && (0, Px.K)(Zx, px) === gx ? Zx : null
      }
      addToSum(xx, px, gx) {
        var Px;
        const Ux = this.getStoredCounterSet(xx, px, "sum");
        if (!Ux || !(Number.isSafeInteger(gx) && gx > 0)) return console.warn(`Ignored achievement increment of ${xx}/${px} by ${gx}`), null;
        const bx = (0, Zx.f)(xx, px);
        return this.record.counters[bx] = (null !== (Px = this.record.counters[bx]) && void 0 !== Px ? Px : 0) + gx, Ux
      }
      unlockReachedTargets(xx, px, gx) {
        const Px = this.unlockTargetsAt(xx, px, this.record.counters[(0, Zx.f)(xx.scope, px)], gx);
        return Px.length > 0 ? [...Px, ...this.evaluateDerivedUnlocks(gx)] : []
      }
      unlockTargetsAt(xx, px, gx, Ux) {
        const bx = [];
        if (!this.isScopeUnlockable(xx.scope)) return bx;
        for (const Fx of (0, Px.S)(xx, px)) {
          const px = (0, Zx.f)(xx.scope, Fx),
            fx = xx.achievements[Fx];
          !(0, Px.kb)(fx, 1e3 * Ux) && !this.isUnlocked(px) && gx >= fx.progress.target && (this.record.unlocks[px] = Ux, this.record.showcase = (0, kx.e)(this.ks, px, this.record.showcase), bx.push(px))
        }
        return bx
      }
    }
    const wx = (0, Zx.f)(Px.hb, "modes_played");

    function Nx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ux.f;
      const gx = {
          ...(0, bx.i)(),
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
        Zx = (0, Fx.e)(px, xx.releasedScopes),
        Px = new ax(gx, px, void 0, Zx),
        fx = {
          ...xx.counters
        };
      for (const [Ux, bx] of Object.entries(Px.getShownDerivedCounters())) Ux !== wx && (fx[Ux] = bx);
      const zx = Px.getClaimableKeys();
      return {
        hasRecord: xx.hasRecord,
        releasedScopes: xx.releasedScopes,
        shown: Zx.shown,
        scopes: [...xx.scopes],
        rewardScopes: [...xx.rewardScopes],
        unlocks: xx.unlocks,
        claims: xx.claims,
        counters: fx,
        xp: Px.getXp(),
        level: Px.getLevel(),
        unclaimed: zx,
        claimable: zx.filter((gx => px.isClaimableIn(gx, xx.rewardScopes))),
        showcase: Zx.shown.getKnownKeys(xx.showcase),
        creatorGames: xx.creatorGames,
        creatorSet: xx.creatorSet,
        companions: xx.companions,
        ...!0 === xx.hidden && {
          hidden: !0
        }
      }
    }
  },
  44991: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      AchievementClientState: () => cx,
      achievementClientState: () => Yx
    });
    var Zx = gx(142),
      Px = gx(32),
      Ux = gx(39707),
      bx = gx(40375),
      Fx = gx(39726),
      fx = gx(39709),
      zx = gx(45015),
      kx = gx(45010),
      sx = gx(44998),
      ax = gx(45e3),
      wx = gx(2406),
      Nx = gx(1626),
      lx = gx(1640);
    class Ix {
      constructor() {
        this.listeners = new Set, this.vk = []
      }
      subscribe(xx) {
        return this.listeners.add(xx), this.vk.length > 0 && queueMicrotask((() => {
          const xx = this.vk;
          this.vk = [];
          for (const px of xx) this.tell(px)
        })), () => {
          this.listeners.delete(xx)
        }
      }
      emit(xx) {
        0 === this.listeners.size ? this.vk.push(xx) : this.tell(xx)
      }
      dropHeld() {
        this.vk = []
      }
      tell(xx) {
        for (const px of this.listeners) px(xx)
      }
    }
    class cx {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ux.f;
        this.sender = xx, this.ks = px, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new Ix, this.backfills = new Ix, this.claimed = new Ix, this.announced = new Set, this.snapshot = this.buildSnapshot(vx())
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
        const px = this.sender;
        return this.sender = xx, px
      }
      applyServerMessage(xx) {
        const px = (0, bx.j)(xx);
        px && this.apply(px)
      }
      setShowcase(xx) {
        return xx.length <= Fx.f && new Set(xx).size === xx.length && xx.every((xx => Object.hasOwn(this.snapshot.unlocks, xx) && null !== this.snapshot.shown.getDefinition(xx))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...xx]
        }, {
          ...this.snapshot,
          showcase: [...xx]
        })
      }
      claim(xx) {
        const px = [...new Set(xx)].filter((xx => this.snapshot.claimable.includes(xx)));
        let gx = !1;
        for (let Zx = 0; Zx < px.length; Zx += bx.e) {
          const xx = px.slice(Zx, Zx + bx.e);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: xx
            }, this.withClaimed(xx))) break;
          gx = !0
        }
        return gx
      }
      claimAll(xx) {
        const px = this.snapshot.claimable.filter((px => {
          var gx;
          return null === xx || (null === (gx = (0, fx.j)(px)) || void 0 === gx ? void 0 : gx.scope) === xx
        }));
        return px.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: xx
        }, this.withClaimed(px))
      }
      sendShown(xx, px) {
        const gx = this.snapshot;
        return this.snapshot = px, this.notify(), !!this.sender.send(xx) || (this.snapshot === px && (this.snapshot = gx, this.notify()), !1)
      }
      apply(xx) {
        switch (xx.achKind) {
          case "snapshot":
            return void this.applySnapshot(xx);
          case "unlock":
            return void this.applyUnlock(xx);
          case "claimed": {
            const px = (0, sx.e)(xx);
            return this.markClaimed(px.keys), this.claimed.emit(px), void Px.m.Ak("achievementsClaimed")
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
            for (const px of xx.achKeys) this.announced.add(px);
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
        const px = !xx;
        if (px !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), px)
            for (const xx of [this.unlocks, this.backfills, this.claimed]) xx.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...vx(),
            ...px ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(xx) {
        var px;
        const gx = xx.achCreatorSet;
        for (const Zx of this.announced) Object.hasOwn(xx.achUnlocks, Zx) || this.announced.delete(Zx);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (px = xx.achReleasedScopes) && void 0 !== px ? px : [],
          scopes: xx.achScopes,
          rewardScopes: xx.achRewardScopes,
          unlocks: dx(xx.achUnlocks),
          claims: dx(xx.achClaims),
          counters: dx(xx.achCounters),
          companions: dx(xx.achCompanions),
          showcase: xx.achShowcase,
          creatorGames: xx.achCreatorGames.map((xx => {
            let {
              achScope: px,
              achGameName: gx,
              achPlayedAt: Zx
            } = xx;
            return {
              scope: px,
              name: gx,
              playedAt: Zx
            }
          })),
          creatorSet: gx && {
            game: {
              scope: gx.achScope,
              name: gx.achGameName
            },
            achievements: gx.achAchievements.map((xx => {
              let {
                achId: px,
                achTitle: gx,
                achDescription: Zx,
                achTarget: Px
              } = xx;
              return {
                id: px,
                title: gx,
                description: Zx,
                ...null === Px ? {} : {
                  target: Px
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(xx) {
        const {
          achKey: px
        } = xx;
        if (this.announced.has(px)) return;
        this.announced.add(px);
        const gx = {
            ...this.snapshot.unlocks,
            [px]: xx.achUnlockedAt
          },
          Zx = (0, zx.e)(this.ks, px, this.snapshot.showcase),
          Px = this.withCreatorGameFirst(px, xx.achUnlockedAt),
          Ux = xx.achWith,
          bx = null === Ux ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [px]: Ux
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: gx,
          showcase: Zx,
          creatorGames: Px,
          companions: bx
        }), this.notify(), this.unlocks.emit({
          key: px,
          unlockedAt: xx.achUnlockedAt,
          companion: Ux
        })
      }
      markClaimed(xx) {
        const px = this.withClaimed(xx);
        px !== this.snapshot && (this.snapshot = px, this.notify())
      }
      withClaimed(xx) {
        const px = xx.filter((xx => !Object.hasOwn(this.snapshot.claims, xx)));
        if (0 === px.length) return this.snapshot;
        const gx = Math.floor(Date.now() / 1e3),
          Zx = dx(this.snapshot.claims);
        for (const Px of px) Zx[Px] = gx;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: Zx
        })
      }
      withCreatorGameFirst(xx, px) {
        var gx;
        const {
          creatorGames: Zx,
          creatorSet: Px
        } = this.snapshot, Ux = null === (gx = (0, fx.j)(xx)) || void 0 === gx ? void 0 : gx.scope;
        if (!Px || Ux !== Px.game.scope) return Zx;
        const bx = Zx.filter((xx => xx.scope !== Ux));
        return [{
          scope: Ux,
          name: Px.game.name,
          playedAt: px
        }, ...bx].slice(0, Fx.j)
      }
      buildSnapshot(xx) {
        return (0, ax.c)(xx, this.ks)
      }
      notify() {
        for (const xx of this.listeners) xx()
      }
    }

    function vx() {
      return {
        hasRecord: !1,
        releasedScopes: kx.b.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, Zx.h)(),
        claims: (0, Zx.h)(),
        counters: (0, Zx.h)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, Zx.h)()
      }
    }

    function dx(xx) {
      const px = (0, Zx.h)();
      for (const gx in xx) px[gx] = xx[gx];
      return px
    }
    const Yx = new cx(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, lx.d.subscribe("connectedGameChanged", (() => {
          (0, Nx.c)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(xx) {
        if (null === (0, Nx.c)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, Nx.c)().websocketUrl), this.queued.push(xx);
        try {
          this.flush()
        } catch (px) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", px), !1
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
          const px = this.queued.shift();
          wx.gameBridge.send("achievementRequest", px), this.sentAtMs.push(xx)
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
  45010: (xx, px, gx) => {
    gx.d(px, {
      b: () => kx,
      e: () => fx,
      h: () => zx
    });
    var Zx = gx(39716),
      Px = gx(4031),
      Ux = gx(39709),
      bx = gx(39699);

    function Fx(xx) {
      return (0, Px.f)() || Zx.h.includes(xx)
    }

    function fx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, Px.f)() || (0, Zx.f)(xx, px, gx)
    }

    function zx(xx, px) {
      return px === bx.hb || (0, Ux.g)(px) || ("all" === xx || xx.includes(px)) && Fx(px)
    }
    const kx = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, Px.f)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(kx)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  45002: (xx, px, gx) => {
    gx.d(px, {
      e: () => lx
    });
    var Zx = gx(142),
      Px = gx(45010),
      Ux = gx(39709),
      bx = gx(39707),
      Fx = gx(39699);

    function fx(xx) {
      return (0, Fx.fb)(xx, Number.POSITIVE_INFINITY)
    }

    function zx(xx) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fx(xx)).reduce(((px, gx) => px + (0, Fx.db)(xx.achievements[gx])), 0)
    }

    function kx(xx, px, gx) {
      return fx(xx).filter((Zx => {
        const Px = xx.achievements[Zx].progress;
        return (null === Px || void 0 === Px ? void 0 : Px.counter) === px && Px.target > gx
      }))
    }

    function sx(xx) {
      const px = px => (0, Px.e)(xx.scope, px),
        gx = px => (0, Px.e)(xx.scope, px, "counter");
      return Object.keys(xx.achievements).every(px) && Object.keys(xx.counters).every(gx) ? xx : {
        ...xx,
        achievements: (0, Zx.l)(xx.achievements, px),
        counters: (0, Zx.l)(xx.counters, gx)
      }
    }
    class ax {
      constructor(xx, px) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = xx => (0, Ux.g)(xx) || null !== this.shown.getAchievementSet(xx), this.isKeyShown = xx => {
          var px;
          const gx = null === (px = (0, Ux.j)(xx)) || void 0 === px ? void 0 : px.scope;
          return void 0 !== gx && ((0, Ux.g)(gx) || null !== this.shown.getDefinition(xx))
        }, this.isCounterShown = xx => {
          const px = (0, Ux.j)(xx);
          if (!px) return !1;
          if ((0, Ux.g)(px.scope)) return !0;
          const gx = this.shown.getAchievementSet(px.scope);
          return null !== gx && Object.hasOwn(gx.counters, px.name)
        };
        const gx = xx.sets.filter((gx => gx !== xx.globalSet && (0, Px.h)(px, gx.scope))).map(sx),
          Zx = function(xx, px) {
            const gx = px.reduce(((xx, px) => xx + fx(px).length), 0),
              Zx = px.filter((xx => fx(xx).length > 0)).length,
              Px = [...kx(xx, "achievements_unlocked", gx), ...kx(xx, "games_mastered", Zx)],
              Ux = fx(xx).flatMap((px => {
                const gx = xx.achievements[px].progress;
                return "achievement_xp" === (null === gx || void 0 === gx ? void 0 : gx.counter) ? [{
                  id: px,
                  target: gx.target
                }] : []
              })).sort(((xx, px) => xx.target - px.target)),
              bx = fx(xx).filter((xx => !Px.includes(xx) && !Ux.some((px => px.id === xx))));
            let sx = zx(xx, bx) + px.reduce(((xx, px) => xx + zx(px)), 0),
              ax = 0;
            for (; ax < Ux.length && Ux[ax].target <= sx;) sx += (0, Fx.db)(xx.achievements[Ux[ax].id]), ax++;
            if (Px.push(...Ux.slice(ax).map((xx => xx.id))), 0 === Px.length) return xx;
            const wx = {
              ...xx.achievements
            };
            for (const Fx of Px) delete wx[Fx];
            return {
              ...xx,
              achievements: wx
            }
          }(sx(xx.globalSet), gx),
          ax = [Zx, ...gx],
          wx = ax.length === xx.sets.length && ax.every((px => xx.sets.includes(px)));
        this.shown = wx ? xx : new bx.d(ax), this.scopes = ax.map((xx => {
          let {
            scope: px
          } = xx;
          return px
        }))
      }
    }
    const wx = new WeakMap,
      Nx = 16;

    function lx(xx, px) {
      const gx = "all" === px ? "*" : [...px].sort().join(",");
      let Zx = wx.get(xx);
      Zx || (Zx = new Map, wx.set(xx, Zx));
      let Px = Zx.get(gx);
      return Px || (Zx.size >= Nx && Zx.clear(), Px = new ax(xx, px), Zx.set(gx, Px)), Px
    }
  },
  45015: (xx, px, gx) => {
    gx.d(px, {
      e: () => Fx
    });
    var Zx = gx(39709),
      Px = gx(39699);

    function Ux(xx, px) {
      var gx, Ux;
      const bx = (0, Zx.j)(px),
        Fx = bx && xx.getAchievementSet(bx.scope),
        fx = null === (gx = xx.getDefinition(px)) || void 0 === gx || null === (Ux = gx.progress) || void 0 === Ux ? void 0 : Ux.counter;
      return Fx && void 0 !== fx ? (0, Px._)(Fx, fx).map((xx => (0, Zx.f)(Fx.scope, xx))) : []
    }

    function bx(xx, px, gx) {
      const Zx = xx.indexOf(px);
      return Zx >= 0 && Zx < xx.indexOf(gx) ? gx : px
    }

    function Fx(xx, px, gx) {
      const Zx = Ux(xx, px),
        Px = gx.map((xx => bx(Zx, xx, px)));
      return [...new Set(Px)]
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);