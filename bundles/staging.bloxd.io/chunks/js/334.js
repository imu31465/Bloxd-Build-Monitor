export const id = 334;
export const ids = [334];
export const modules = {
  43537: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => vY,
      h: () => qY,
      k: () => HY
    });
    var lY = bY(41301);

    function HY(YY) {
      const QY = new Map;
      for (const lY of YY) {
        var bY;
        if (lY) QY.set(lY.currency, (null !== (bY = QY.get(lY.currency)) && void 0 !== bY ? bY : 0) + lY.amount)
      }
      return [...QY].map((YY => {
        let [QY, bY] = YY;
        return {
          currency: QY,
          amount: bY
        }
      }))
    }

    function vY(YY) {
      let QY = 0;
      for (const bY of YY.achClaims) QY += bY.achXp;
      return {
        keys: YY.achClaims.map((YY => {
          let {
            achKey: QY
          } = YY;
          return QY
        })),
        xp: QY,
        rewards: HY(YY.achClaims.map((YY => {
          let {
            achReward: QY
          } = YY;
          return QY && {
            currency: QY.achCurrency,
            amount: QY.achAmount
          }
        }))),
        newLevel: lY.c ? YY.achNewLevel : null
      }
    }

    function qY(YY, QY) {
      const bY = [YY.newLevel, QY.newLevel].filter((YY => null !== YY));
      return {
        keys: [...YY.keys, ...QY.keys],
        xp: YY.xp + QY.xp,
        rewards: HY([...YY.rewards, ...QY.rewards]),
        newLevel: 0 === bY.length ? null : Math.max(...bY)
      }
    }
  },
  43546: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => oY
    });
    var lY = bY(4334),
      HY = bY(4343),
      vY = bY(41265),
      qY = bY(41285),
      BY = bY(43555),
      VY = bY(38588),
      yY = bY(41301),
      pY = bY(43569),
      ZY = bY(4326);
    class fY {
      constructor(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, BY.c)(QY, "all");
        this.record = YY, this.qZ = QY, this.isScopeUnlockable = bY, this.releaseNow = lY
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(YY) {
        return Object.hasOwn(this.record.unlocks, YY)
      }
      isClaimed(YY) {
        return Object.hasOwn(this.record.claims, YY)
      }
      isClaimable(YY) {
        return this.isUnlocked(YY) && !this.isClaimed(YY) && null !== this.qZ.getDefinition(YY) && this.release.isKeyShown(YY)
      }
      getClaimableKeys() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((QY => {
          var bY;
          return this.isClaimable(QY) && (null === YY || (null === (bY = (0, lY.l)(QY)) || void 0 === bY ? void 0 : bY.scope) === YY)
        })).sort(((YY, QY) => this.record.unlocks[YY] - this.record.unlocks[QY]))
      }
      getCounter(YY, QY) {
        var bY;
        return YY === HY.bb && HY.B.includes(QY) ? this.getDerivedCounters()[QY] : null !== (bY = this.record.counters[(0, lY.f)(YY, QY)]) && void 0 !== bY ? bY : 0
      }
      getDerivedCounters() {
        const {
          shown: YY
        } = this.release;
        let QY = 0;
        for (const lY in this.record.unlocks) !lY.startsWith(`${HY.bb}/`) && YY.getDefinition(lY) && QY++;
        const bY = YY.sets.filter((QY => QY !== YY.globalSet && this.isSetMastered(QY))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: QY,
          achievement_xp: this.getAchievementXp(),
          games_mastered: bY
        }
      }
      getShownDerivedCounters() {
        const YY = this.getDerivedCounters(),
          QY = {};
        for (const bY of HY.B) {
          const vY = (0, lY.f)(HY.bb, bY);
          this.release.isCounterShown(vY) && (QY[vY] = YY[bY])
        }
        return QY
      }
      getAchievementXp() {
        let YY = 0;
        for (const QY in this.record.claims) {
          const bY = this.qZ.getDefinition(QY);
          bY && this.isUnlocked(QY) && (YY += (0, HY.Y)(bY))
        }
        return YY
      }
      getPlayXp() {
        var YY;
        return Math.floor(null !== (YY = this.record.counters[lY.b]) && void 0 !== YY ? YY : 0) * VY.b
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, yY.f)(this.getXp())
      }
      isSetMastered(YY) {
        const QY = (0, HY.ab)(YY);
        return (0, HY.ab)(YY, Number.POSITIVE_INFINITY).length > 0 && QY.length > 0 && QY.every((QY => this.isUnlocked((0, lY.f)(YY.scope, QY))))
      }
      applyIncrement(YY, QY, bY, lY) {
        const HY = this.addToSum(YY, QY, bY);
        return HY ? this.unlockReachedTargets(HY, QY, lY) : []
      }
      unlockCounterTargets(YY, QY, bY) {
        const lY = this.getStoredCounterSet(YY, QY, "sum");
        return lY ? this.unlockReachedTargets(lY, QY, bY) : []
      }
      applyMax(YY, QY, bY, lY) {
        return this.raiseCounter(this.getStoredCounterSet(YY, QY, "max"), YY, QY, bY, lY)
      }
      seedCounter(YY, QY, bY, lY) {
        var HY;
        return this.raiseCounter(null !== (HY = this.getStoredCounterSet(YY, QY, "sum")) && void 0 !== HY ? HY : this.getStoredCounterSet(YY, QY, "max"), YY, QY, bY, lY)
      }
      raiseCounter(YY, QY, bY, HY, vY) {
        var qY;
        if (!YY || !(Number.isSafeInteger(HY) && HY >= 0)) return console.warn(`Ignored achievement counter ${QY}/${bY} raised to ${HY}`), [];
        const BY = (0, lY.f)(QY, bY);
        return HY <= (null !== (qY = this.record.counters[BY]) && void 0 !== qY ? qY : 0) ? [] : (this.record.counters[BY] = HY, this.unlockReachedTargets(YY, bY, vY))
      }
      unlock(YY, QY, bY) {
        return this.unlockWithoutMeta(YY, QY, bY) ? [(0, lY.f)(YY, QY), ...this.evaluateDerivedUnlocks(bY)] : []
      }
      unlockWithoutMeta(YY, QY, bY) {
        const vY = (0, lY.f)(YY, QY),
          qY = this.qZ.getDefinition(vY);
        return !qY || qY.progress || (0, HY.fb)(qY, 1e3 * bY) ? (console.warn(`Ignored direct unlock of achievement ${vY}`), !1) : !(this.isUnlocked(vY) || !this.isScopeUnlockable(YY)) && (this.record.unlocks[vY] = bY, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: YY
        } = this.record, QY = ZY.f.filter((QY => this.isUnlocked(QY) && !YY.includes(QY)));
        return this.record.announcedOutOfGame = (0, qY.m)([...YY, ...QY]), QY
      }
      markModePlayed(YY, QY) {
        const bY = this.qZ.getModeKey(YY);
        return !this.record.modesPlayed.includes(bY) && this.record.modesPlayed.length < qY.e && this.record.modesPlayed.push(bY), this.evaluateDerivedUnlocks(QY)
      }
      evaluateDerivedUnlocks(YY) {
        const QY = this.release.shown.globalSet,
          bY = [];
        let lY;
        do {
          lY = bY.length;
          const vY = this.getDerivedCounters();
          for (const lY of HY.B) Object.hasOwn(QY.counters, lY) && bY.push(...this.unlockTargetsAt(QY, lY, vY[lY], YY))
        } while (bY.length > lY);
        return bY
      }
      getUnlockSteps(YY) {
        return YY.map((YY => {
          const QY = this.qZ.getDefinition(YY);
          return {
            key: YY,
            unlockedAt: this.record.unlocks[YY],
            xp: QY ? (0, HY.Y)(QY) : 0
          }
        }))
      }
      claimWithoutMeta(YY, QY) {
        const bY = (0, lY.l)(YY);
        return !!(bY && this.isClaimable(YY) && this.isScopeUnlockable(bY.scope)) && (this.record.claims[YY] = QY, !0)
      }
      getClaimSteps(YY) {
        const QY = YY.map((YY => {
          const QY = this.qZ.getDefinition(YY);
          return QY ? (0, HY.Y)(QY) : 0
        }));
        let bY = this.getXp();
        for (const HY of QY) bY -= HY;
        let lY = (0, yY.f)(bY).level;
        return YY.map(((YY, HY) => {
          bY += QY[HY];
          const vY = (0, yY.f)(bY).level,
            qY = {
              key: YY,
              xp: QY[HY],
              newLevel: vY > lY ? vY : null
            };
          return lY = vY, qY
        }))
      }
      setShowcase(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const bY = YY.length <= qY.f && new Set(YY).size === YY.length && YY.every((YY => this.isUnlocked(YY) && null !== this.qZ.getDefinition(YY) && this.release.isKeyShown(YY)));
        return bY && (this.record.showcase = [...YY], this.record.showcaseChosenAt = Math.max(QY, this.record.showcaseChosenAt + 1)), bY
      }
      unlockStoredTargets(YY, QY) {
        const bY = this.qZ.getAchievementSet(YY);
        return bY ? Object.keys(bY.counters).flatMap((YY => "derived" === (0, HY.E)(bY, YY) ? [] : this.unlockReachedTargets(bY, YY, QY))) : []
      }
      getStoredCounterSet(YY, QY, bY) {
        const lY = this.qZ.getAchievementSet(YY);
        return lY && Object.hasOwn(lY.counters, QY) && (0, HY.E)(lY, QY) === bY ? lY : null
      }
      addToSum(YY, QY, bY) {
        var HY;
        const vY = this.getStoredCounterSet(YY, QY, "sum");
        if (!vY || !(Number.isSafeInteger(bY) && bY > 0)) return console.warn(`Ignored achievement increment of ${YY}/${QY} by ${bY}`), null;
        const qY = (0, lY.f)(YY, QY);
        return this.record.counters[qY] = (null !== (HY = this.record.counters[qY]) && void 0 !== HY ? HY : 0) + bY, vY
      }
      unlockReachedTargets(YY, QY, bY) {
        const HY = this.unlockTargetsAt(YY, QY, this.record.counters[(0, lY.f)(YY.scope, QY)], bY);
        return HY.length > 0 ? [...HY, ...this.evaluateDerivedUnlocks(bY)] : []
      }
      unlockTargetsAt(YY, QY, bY, vY) {
        const qY = [];
        if (!this.isScopeUnlockable(YY.scope)) return qY;
        for (const BY of (0, HY.L)(YY, QY)) {
          const QY = (0, lY.f)(YY.scope, BY),
            VY = YY.achievements[BY];
          !(0, HY.fb)(VY, 1e3 * vY) && !this.isUnlocked(QY) && bY >= VY.progress.target && (this.record.unlocks[QY] = vY, this.record.showcase = (0, pY.c)(this.qZ, QY, this.record.showcase), qY.push(QY))
        }
        return qY
      }
    }
    const CY = (0, lY.f)(HY.bb, "modes_played");

    function oY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vY.f;
      const bY = {
          ...(0, qY.i)(),
          unlocks: {
            ...YY.unlocks
          },
          claims: {
            ...YY.claims
          },
          counters: {
            ...YY.counters
          }
        },
        lY = (0, BY.c)(QY, YY.releasedScopes),
        HY = new fY(bY, QY, void 0, lY),
        VY = {
          ...YY.counters
        };
      for (const [vY, qY] of Object.entries(HY.getShownDerivedCounters())) vY !== CY && (VY[vY] = qY);
      const yY = HY.getClaimableKeys();
      return {
        hasRecord: YY.hasRecord,
        releasedScopes: YY.releasedScopes,
        shown: lY.shown,
        scopes: [...YY.scopes],
        rewardScopes: [...YY.rewardScopes],
        unlocks: YY.unlocks,
        claims: YY.claims,
        counters: VY,
        xp: HY.getXp(),
        level: HY.getLevel(),
        unclaimed: yY,
        claimable: yY.filter((bY => QY.isClaimableIn(bY, YY.rewardScopes))),
        showcase: lY.shown.getKnownKeys(YY.showcase),
        creatorGames: YY.creatorGames,
        creatorSet: YY.creatorSet,
        companions: YY.companions,
        ...!0 === YY.hidden && {
          hidden: !0
        }
      }
    }
  },
  43530: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      AchievementClientState: () => KY,
      achievementClientState: () => GY
    });
    var lY = bY(139),
      HY = bY(18),
      vY = bY(41265),
      qY = bY(41882),
      BY = bY(41285),
      VY = bY(4334),
      yY = bY(43569),
      pY = bY(43560),
      ZY = bY(43537),
      fY = bY(43546),
      CY = bY(2547),
      oY = bY(1765),
      FY = bY(1774);
    class xY {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(YY) {
        return this.listeners.add(YY), this.held.length > 0 && queueMicrotask((() => {
          const YY = this.held;
          this.held = [];
          for (const QY of YY) this.tell(QY)
        })), () => {
          this.listeners.delete(YY)
        }
      }
      emit(YY) {
        0 === this.listeners.size ? this.held.push(YY) : this.tell(YY)
      }
      dropHeld() {
        this.held = []
      }
      tell(YY) {
        for (const QY of this.listeners) QY(YY)
      }
    }
    class KY {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vY.f;
        this.sender = YY, this.qZ = QY, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new xY, this.backfills = new xY, this.claimed = new xY, this.announced = new Set, this.snapshot = this.buildSnapshot(eY())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
      onUnlock(YY) {
        return this.unlocks.subscribe(YY)
      }
      onBackfill(YY) {
        return this.backfills.subscribe(YY)
      }
      onClaimed(YY) {
        return this.claimed.subscribe(YY)
      }
      setRequestSender(YY) {
        const QY = this.sender;
        return this.sender = YY, QY
      }
      applyServerMessage(YY) {
        const QY = (0, qY.i)(YY);
        QY && this.apply(QY)
      }
      setShowcase(YY) {
        return YY.length <= BY.f && new Set(YY).size === YY.length && YY.every((YY => Object.hasOwn(this.snapshot.unlocks, YY) && null !== this.snapshot.shown.getDefinition(YY))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...YY]
        }, {
          ...this.snapshot,
          showcase: [...YY]
        })
      }
      claim(YY) {
        const QY = [...new Set(YY)].filter((YY => this.snapshot.claimable.includes(YY)));
        let bY = !1;
        for (let lY = 0; lY < QY.length; lY += qY.e) {
          const YY = QY.slice(lY, lY + qY.e);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: YY
            }, this.withClaimed(YY))) break;
          bY = !0
        }
        return bY
      }
      claimAll(YY) {
        const QY = this.snapshot.claimable.filter((QY => {
          var bY;
          return null === YY || (null === (bY = (0, VY.l)(QY)) || void 0 === bY ? void 0 : bY.scope) === YY
        }));
        return QY.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: YY
        }, this.withClaimed(QY))
      }
      sendShown(YY, QY) {
        const bY = this.snapshot;
        return this.snapshot = QY, this.notify(), !!this.sender.send(YY) || (this.snapshot === QY && (this.snapshot = bY, this.notify()), !1)
      }
      apply(YY) {
        switch (YY.achKind) {
          case "snapshot":
            return void this.applySnapshot(YY);
          case "unlock":
            return void this.applyUnlock(YY);
          case "claimed": {
            const QY = (0, ZY.d)(YY);
            return this.markClaimed(QY.keys), this.claimed.emit(QY), void HY.n.Rp("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...YY.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const QY of YY.achKeys) this.announced.add(QY);
            return void this.backfills.emit({
              scope: YY.achScope,
              keys: YY.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(YY.achShown)
        }
      }
      applyShown(YY) {
        const QY = !YY;
        if (QY !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), QY)
            for (const YY of [this.unlocks, this.backfills, this.claimed]) YY.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...eY(),
            ...QY ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(YY) {
        var QY;
        const bY = YY.achCreatorSet;
        for (const lY of this.announced) Object.hasOwn(YY.achUnlocks, lY) || this.announced.delete(lY);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (QY = YY.achReleasedScopes) && void 0 !== QY ? QY : [],
          scopes: YY.achScopes,
          rewardScopes: YY.achRewardScopes,
          unlocks: DY(YY.achUnlocks),
          claims: DY(YY.achClaims),
          counters: DY(YY.achCounters),
          companions: DY(YY.achCompanions),
          showcase: YY.achShowcase,
          creatorGames: YY.achCreatorGames.map((YY => {
            let {
              achScope: QY,
              achGameName: bY,
              achPlayedAt: lY
            } = YY;
            return {
              scope: QY,
              name: bY,
              playedAt: lY
            }
          })),
          creatorSet: bY && {
            game: {
              scope: bY.achScope,
              name: bY.achGameName
            },
            achievements: bY.achAchievements.map((YY => {
              let {
                achId: QY,
                achTitle: bY,
                achDescription: lY,
                achTarget: HY
              } = YY;
              return {
                id: QY,
                title: bY,
                description: lY,
                ...null === HY ? {} : {
                  target: HY
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(YY) {
        const {
          achKey: QY
        } = YY;
        if (this.announced.has(QY)) return;
        this.announced.add(QY);
        const bY = {
            ...this.snapshot.unlocks,
            [QY]: YY.achUnlockedAt
          },
          lY = (0, yY.c)(this.qZ, QY, this.snapshot.showcase),
          HY = this.withCreatorGameFirst(QY, YY.achUnlockedAt),
          vY = YY.achWith,
          qY = null === vY ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [QY]: vY
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: bY,
          showcase: lY,
          creatorGames: HY,
          companions: qY
        }), this.notify(), this.unlocks.emit({
          key: QY,
          unlockedAt: YY.achUnlockedAt,
          companion: vY
        })
      }
      markClaimed(YY) {
        const QY = this.withClaimed(YY);
        QY !== this.snapshot && (this.snapshot = QY, this.notify())
      }
      withClaimed(YY) {
        const QY = YY.filter((YY => !Object.hasOwn(this.snapshot.claims, YY)));
        if (0 === QY.length) return this.snapshot;
        const bY = Math.floor(Date.now() / 1e3),
          lY = DY(this.snapshot.claims);
        for (const HY of QY) lY[HY] = bY;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: lY
        })
      }
      withCreatorGameFirst(YY, QY) {
        var bY;
        const {
          creatorGames: lY,
          creatorSet: HY
        } = this.snapshot, vY = null === (bY = (0, VY.l)(YY)) || void 0 === bY ? void 0 : bY.scope;
        if (!HY || vY !== HY.game.scope) return lY;
        const qY = lY.filter((YY => YY.scope !== vY));
        return [{
          scope: vY,
          name: HY.game.name,
          playedAt: QY
        }, ...qY].slice(0, BY.j)
      }
      buildSnapshot(YY) {
        return (0, fY.d)(YY, this.qZ)
      }
      notify() {
        for (const YY of this.listeners) YY()
      }
    }

    function eY() {
      return {
        hasRecord: !1,
        releasedScopes: pY.b.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, lY.h)(),
        claims: (0, lY.h)(),
        counters: (0, lY.h)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, lY.h)()
      }
    }

    function DY(YY) {
      const QY = (0, lY.h)();
      for (const bY in YY) QY[bY] = YY[bY];
      return QY
    }
    const GY = new KY(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, FY.b.subscribe("connectedGameChanged", (() => {
          (0, oY.e)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(YY) {
        if (null === (0, oY.e)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, oY.e)().websocketUrl), this.queued.push(YY);
        try {
          this.flush()
        } catch (QY) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", QY), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const YY = Date.now();
        for (; this.sentAtMs.length > 0 && YY - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const QY = this.queued.shift();
          CY.gameBridge.send("achievementRequest", QY), this.sentAtMs.push(YY)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (YY) {
            this.dropQueued(), console.warn("Dropped achievement requests", YY)
          }
        }), this.sentAtMs[0] + 1e4 - YY))
      }
    })
  },
  43560: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => pY,
      c: () => VY,
      d: () => yY
    });
    var lY = bY(41272),
      HY = bY(4347),
      vY = bY(4334),
      qY = bY(4343);

    function BY(YY) {
      return (0, HY.d)() || lY.f.includes(YY)
    }

    function VY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, HY.d)() || (0, lY.c)(YY, QY, bY)
    }

    function yY(YY, QY) {
      return QY === qY.bb || (0, vY.i)(QY) || ("all" === YY || YY.includes(QY)) && BY(QY)
    }
    const pY = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, HY.d)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(pY)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  43555: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => FY
    });
    var lY = bY(139),
      HY = bY(43560),
      vY = bY(4334),
      qY = bY(41265),
      BY = bY(4343);

    function VY(YY) {
      return (0, BY.ab)(YY, Number.POSITIVE_INFINITY)
    }

    function yY(YY) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VY(YY)).reduce(((QY, bY) => QY + (0, BY.Y)(YY.achievements[bY])), 0)
    }

    function pY(YY, QY, bY) {
      return VY(YY).filter((lY => {
        const HY = YY.achievements[lY].progress;
        return (null === HY || void 0 === HY ? void 0 : HY.counter) === QY && HY.target > bY
      }))
    }

    function ZY(YY) {
      const QY = QY => (0, HY.c)(YY.scope, QY),
        bY = QY => (0, HY.c)(YY.scope, QY, "counter");
      return Object.keys(YY.achievements).every(QY) && Object.keys(YY.counters).every(bY) ? YY : {
        ...YY,
        achievements: (0, lY.l)(YY.achievements, QY),
        counters: (0, lY.l)(YY.counters, bY)
      }
    }
    class fY {
      constructor(YY, QY) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = YY => (0, vY.i)(YY) || null !== this.shown.getAchievementSet(YY), this.isKeyShown = YY => {
          var QY;
          const bY = null === (QY = (0, vY.l)(YY)) || void 0 === QY ? void 0 : QY.scope;
          return void 0 !== bY && ((0, vY.i)(bY) || null !== this.shown.getDefinition(YY))
        }, this.isCounterShown = YY => {
          const QY = (0, vY.l)(YY);
          if (!QY) return !1;
          if ((0, vY.i)(QY.scope)) return !0;
          const bY = this.shown.getAchievementSet(QY.scope);
          return null !== bY && Object.hasOwn(bY.counters, QY.name)
        };
        const bY = YY.sets.filter((bY => bY !== YY.globalSet && (0, HY.d)(QY, bY.scope))).map(ZY),
          lY = function(YY, QY) {
            const bY = QY.reduce(((YY, QY) => YY + VY(QY).length), 0),
              lY = QY.filter((YY => VY(YY).length > 0)).length,
              HY = [...pY(YY, "achievements_unlocked", bY), ...pY(YY, "games_mastered", lY)],
              vY = VY(YY).flatMap((QY => {
                const bY = YY.achievements[QY].progress;
                return "achievement_xp" === (null === bY || void 0 === bY ? void 0 : bY.counter) ? [{
                  id: QY,
                  target: bY.target
                }] : []
              })).sort(((YY, QY) => YY.target - QY.target)),
              qY = VY(YY).filter((YY => !HY.includes(YY) && !vY.some((QY => QY.id === YY))));
            let ZY = yY(YY, qY) + QY.reduce(((YY, QY) => YY + yY(QY)), 0),
              fY = 0;
            for (; fY < vY.length && vY[fY].target <= ZY;) ZY += (0, BY.Y)(YY.achievements[vY[fY].id]), fY++;
            if (HY.push(...vY.slice(fY).map((YY => YY.id))), 0 === HY.length) return YY;
            const CY = {
              ...YY.achievements
            };
            for (const BY of HY) delete CY[BY];
            return {
              ...YY,
              achievements: CY
            }
          }(ZY(YY.globalSet), bY),
          fY = [lY, ...bY],
          CY = fY.length === YY.sets.length && fY.every((QY => YY.sets.includes(QY)));
        this.shown = CY ? YY : new qY.c(fY), this.scopes = fY.map((YY => {
          let {
            scope: QY
          } = YY;
          return QY
        }))
      }
    }
    const CY = new WeakMap,
      oY = 16;

    function FY(YY, QY) {
      const bY = "all" === QY ? "*" : [...QY].sort().join(",");
      let lY = CY.get(YY);
      lY || (lY = new Map, CY.set(YY, lY));
      let HY = lY.get(bY);
      return HY || (lY.size >= oY && lY.clear(), HY = new fY(YY, QY), lY.set(bY, HY)), HY
    }
  },
  43569: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY
    });
    var lY = bY(4334),
      HY = bY(4343);

    function vY(YY, QY) {
      var bY, vY;
      const qY = (0, lY.l)(QY),
        BY = qY && YY.getAchievementSet(qY.scope),
        VY = null === (bY = YY.getDefinition(QY)) || void 0 === bY || null === (vY = bY.progress) || void 0 === vY ? void 0 : vY.counter;
      return BY && void 0 !== VY ? (0, HY.V)(BY, VY).map((YY => (0, lY.f)(BY.scope, YY))) : []
    }

    function qY(YY, QY, bY) {
      const lY = YY.indexOf(QY);
      return lY >= 0 && lY < YY.indexOf(bY) ? bY : QY
    }

    function BY(YY, QY, bY) {
      const lY = vY(YY, QY),
        HY = bY.map((YY => qY(lY, YY, QY)));
      return [...new Set(HY)]
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);