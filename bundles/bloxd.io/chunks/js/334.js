export const id = 334;
export const ids = [334];
export const modules = {
  43243: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO,
      h: () => nO,
      i: () => LO
    });
    var kO = EO(40977);

    function LO(OO) {
      const yO = new Map;
      for (const kO of OO) {
        var EO;
        if (kO) yO.set(kO.currency, (null !== (EO = yO.get(kO.currency)) && void 0 !== EO ? EO : 0) + kO.amount)
      }
      return [...yO].map((OO => {
        let [yO, EO] = OO;
        return {
          currency: yO,
          amount: EO
        }
      }))
    }

    function zO(OO) {
      let yO = 0;
      for (const EO of OO.achClaims) yO += EO.achXp;
      return {
        keys: OO.achClaims.map((OO => {
          let {
            achKey: yO
          } = OO;
          return yO
        })),
        xp: yO,
        rewards: LO(OO.achClaims.map((OO => {
          let {
            achReward: yO
          } = OO;
          return yO && {
            currency: yO.achCurrency,
            amount: yO.achAmount
          }
        }))),
        newLevel: kO.b ? OO.achNewLevel : null
      }
    }

    function nO(OO, yO) {
      const EO = [OO.newLevel, yO.newLevel].filter((OO => null !== OO));
      return {
        keys: [...OO.keys, ...yO.keys],
        xp: OO.xp + yO.xp,
        rewards: LO([...OO.rewards, ...yO.rewards]),
        newLevel: 0 === EO.length ? null : Math.max(...EO)
      }
    }
  },
  43247: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => gO
    });
    var kO = EO(4226),
      LO = EO(4230),
      zO = EO(40942),
      nO = EO(40964),
      dO = EO(43252),
      BO = EO(38300),
      HO = EO(40977),
      QO = EO(43270),
      hO = EO(4221);
    class VO {
      constructor(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dO.c)(yO, "all");
        this.record = OO, this.Rh = yO, this.isScopeUnlockable = EO, this.releaseNow = kO
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(OO) {
        return Object.hasOwn(this.record.unlocks, OO)
      }
      isClaimed(OO) {
        return Object.hasOwn(this.record.claims, OO)
      }
      isClaimable(OO) {
        return this.isUnlocked(OO) && !this.isClaimed(OO) && null !== this.Rh.getDefinition(OO) && this.release.isKeyShown(OO)
      }
      getClaimableKeys() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((yO => {
          var EO;
          return this.isClaimable(yO) && (null === OO || (null === (EO = (0, kO.e)(yO)) || void 0 === EO ? void 0 : EO.scope) === OO)
        })).sort(((OO, yO) => this.record.unlocks[OO] - this.record.unlocks[yO]))
      }
      getCounter(OO, yO) {
        var EO;
        return OO === LO.ib && LO.D.includes(yO) ? this.getDerivedCounters()[yO] : null !== (EO = this.record.counters[(0, kO.c)(OO, yO)]) && void 0 !== EO ? EO : 0
      }
      getDerivedCounters() {
        const {
          shown: OO
        } = this.release;
        let yO = 0;
        for (const kO in this.record.unlocks) !kO.startsWith(`${LO.ib}/`) && OO.getDefinition(kO) && yO++;
        const EO = OO.sets.filter((yO => yO !== OO.globalSet && this.isSetMastered(yO))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: yO,
          achievement_xp: this.getAchievementXp(),
          games_mastered: EO
        }
      }
      getShownDerivedCounters() {
        const OO = this.getDerivedCounters(),
          yO = {};
        for (const EO of LO.D) {
          const zO = (0, kO.c)(LO.ib, EO);
          this.release.isCounterShown(zO) && (yO[zO] = OO[EO])
        }
        return yO
      }
      getAchievementXp() {
        let OO = 0;
        for (const yO in this.record.claims) {
          const EO = this.Rh.getDefinition(yO);
          EO && this.isUnlocked(yO) && (OO += (0, LO.eb)(EO))
        }
        return OO
      }
      getPlayXp() {
        var OO;
        return Math.floor(null !== (OO = this.record.counters[kO.b]) && void 0 !== OO ? OO : 0) * BO.d
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, HO.j)(this.getXp())
      }
      isSetMastered(OO) {
        const yO = (0, LO.gb)(OO);
        return (0, LO.gb)(OO, Number.POSITIVE_INFINITY).length > 0 && yO.length > 0 && yO.every((yO => this.isUnlocked((0, kO.c)(OO.scope, yO))))
      }
      applyIncrement(OO, yO, EO, kO) {
        const LO = this.addToSum(OO, yO, EO);
        return LO ? this.unlockReachedTargets(LO, yO, kO) : []
      }
      unlockCounterTargets(OO, yO, EO) {
        const kO = this.getStoredCounterSet(OO, yO, "sum");
        return kO ? this.unlockReachedTargets(kO, yO, EO) : []
      }
      applyMax(OO, yO, EO, kO) {
        return this.raiseCounter(this.getStoredCounterSet(OO, yO, "max"), OO, yO, EO, kO)
      }
      seedCounter(OO, yO, EO, kO) {
        var LO;
        return this.raiseCounter(null !== (LO = this.getStoredCounterSet(OO, yO, "sum")) && void 0 !== LO ? LO : this.getStoredCounterSet(OO, yO, "max"), OO, yO, EO, kO)
      }
      raiseCounter(OO, yO, EO, LO, zO) {
        var nO;
        if (!OO || !(Number.isSafeInteger(LO) && LO >= 0)) return console.warn(`Ignored achievement counter ${yO}/${EO} raised to ${LO}`), [];
        const dO = (0, kO.c)(yO, EO);
        return LO <= (null !== (nO = this.record.counters[dO]) && void 0 !== nO ? nO : 0) ? [] : (this.record.counters[dO] = LO, this.unlockReachedTargets(OO, EO, zO))
      }
      unlock(OO, yO, EO) {
        return this.unlockWithoutMeta(OO, yO, EO) ? [(0, kO.c)(OO, yO), ...this.evaluateDerivedUnlocks(EO)] : []
      }
      unlockWithoutMeta(OO, yO, EO) {
        const zO = (0, kO.c)(OO, yO),
          nO = this.Rh.getDefinition(zO);
        return !nO || nO.progress || (0, LO.jb)(nO, 1e3 * EO) ? (console.warn(`Ignored direct unlock of achievement ${zO}`), !1) : !(this.isUnlocked(zO) || !this.isScopeUnlockable(OO)) && (this.record.unlocks[zO] = EO, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: OO
        } = this.record, yO = hO.g.filter((yO => this.isUnlocked(yO) && !OO.includes(yO)));
        return this.record.announcedOutOfGame = (0, nO.h)([...OO, ...yO]), yO
      }
      markModePlayed(OO, yO) {
        const EO = this.Rh.getModeKey(OO);
        return !this.record.modesPlayed.includes(EO) && this.record.modesPlayed.length < nO.c && this.record.modesPlayed.push(EO), this.evaluateDerivedUnlocks(yO)
      }
      evaluateDerivedUnlocks(OO) {
        const yO = this.release.shown.globalSet,
          EO = [];
        let kO;
        do {
          kO = EO.length;
          const zO = this.getDerivedCounters();
          for (const kO of LO.D) Object.hasOwn(yO.counters, kO) && EO.push(...this.unlockTargetsAt(yO, kO, zO[kO], OO))
        } while (EO.length > kO);
        return EO
      }
      getUnlockSteps(OO) {
        return OO.map((OO => {
          const yO = this.Rh.getDefinition(OO);
          return {
            key: OO,
            unlockedAt: this.record.unlocks[OO],
            xp: yO ? (0, LO.eb)(yO) : 0
          }
        }))
      }
      claimWithoutMeta(OO, yO) {
        const EO = (0, kO.e)(OO);
        return !!(EO && this.isClaimable(OO) && this.isScopeUnlockable(EO.scope)) && (this.record.claims[OO] = yO, !0)
      }
      getClaimSteps(OO) {
        const yO = OO.map((OO => {
          const yO = this.Rh.getDefinition(OO);
          return yO ? (0, LO.eb)(yO) : 0
        }));
        let EO = this.getXp();
        for (const LO of yO) EO -= LO;
        let kO = (0, HO.j)(EO).level;
        return OO.map(((OO, LO) => {
          EO += yO[LO];
          const zO = (0, HO.j)(EO).level,
            nO = {
              key: OO,
              xp: yO[LO],
              newLevel: zO > kO ? zO : null
            };
          return kO = zO, nO
        }))
      }
      setShowcase(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const EO = OO.length <= nO.d && new Set(OO).size === OO.length && OO.every((OO => this.isUnlocked(OO) && null !== this.Rh.getDefinition(OO) && this.release.isKeyShown(OO)));
        return EO && (this.record.showcase = [...OO], this.record.showcaseChosenAt = Math.max(yO, this.record.showcaseChosenAt + 1)), EO
      }
      unlockStoredTargets(OO, yO) {
        const EO = this.Rh.getAchievementSet(OO);
        return EO ? Object.keys(EO.counters).flatMap((OO => "derived" === (0, LO.I)(EO, OO) ? [] : this.unlockReachedTargets(EO, OO, yO))) : []
      }
      getStoredCounterSet(OO, yO, EO) {
        const kO = this.Rh.getAchievementSet(OO);
        return kO && Object.hasOwn(kO.counters, yO) && (0, LO.I)(kO, yO) === EO ? kO : null
      }
      addToSum(OO, yO, EO) {
        var LO;
        const zO = this.getStoredCounterSet(OO, yO, "sum");
        if (!zO || !(Number.isSafeInteger(EO) && EO > 0)) return console.warn(`Ignored achievement increment of ${OO}/${yO} by ${EO}`), null;
        const nO = (0, kO.c)(OO, yO);
        return this.record.counters[nO] = (null !== (LO = this.record.counters[nO]) && void 0 !== LO ? LO : 0) + EO, zO
      }
      unlockReachedTargets(OO, yO, EO) {
        const LO = this.unlockTargetsAt(OO, yO, this.record.counters[(0, kO.c)(OO.scope, yO)], EO);
        return LO.length > 0 ? [...LO, ...this.evaluateDerivedUnlocks(EO)] : []
      }
      unlockTargetsAt(OO, yO, EO, zO) {
        const nO = [];
        if (!this.isScopeUnlockable(OO.scope)) return nO;
        for (const dO of (0, LO.P)(OO, yO)) {
          const yO = (0, kO.c)(OO.scope, dO),
            BO = OO.achievements[dO];
          !(0, LO.jb)(BO, 1e3 * zO) && !this.isUnlocked(yO) && EO >= BO.progress.target && (this.record.unlocks[yO] = zO, this.record.showcase = (0, QO.c)(this.Rh, yO, this.record.showcase), nO.push(yO))
        }
        return nO
      }
    }
    const tO = (0, kO.c)(LO.ib, "modes_played");

    function gO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zO.f;
      const EO = {
          ...(0, nO.e)(),
          unlocks: {
            ...OO.unlocks
          },
          claims: {
            ...OO.claims
          },
          counters: {
            ...OO.counters
          }
        },
        kO = (0, dO.c)(yO, OO.releasedScopes),
        LO = new VO(EO, yO, void 0, kO),
        BO = {
          ...OO.counters
        };
      for (const [zO, nO] of Object.entries(LO.getShownDerivedCounters())) zO !== tO && (BO[zO] = nO);
      const HO = LO.getClaimableKeys();
      return {
        hasRecord: OO.hasRecord,
        releasedScopes: OO.releasedScopes,
        shown: kO.shown,
        scopes: [...OO.scopes],
        rewardScopes: [...OO.rewardScopes],
        unlocks: OO.unlocks,
        claims: OO.claims,
        counters: BO,
        xp: LO.getXp(),
        level: LO.getLevel(),
        unclaimed: HO,
        claimable: HO.filter((EO => yO.isClaimableIn(EO, OO.rewardScopes))),
        showcase: kO.shown.getKnownKeys(OO.showcase),
        creatorGames: OO.creatorGames,
        creatorSet: OO.creatorSet,
        companions: OO.companions,
        ...!0 === OO.hidden && {
          hidden: !0
        }
      }
    }
  },
  43237: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      AchievementClientState: () => DO,
      achievementClientState: () => KO
    });
    var kO = EO(118),
      LO = EO(24),
      zO = EO(40942),
      nO = EO(41531),
      dO = EO(40964),
      BO = EO(4226),
      HO = EO(43270),
      QO = EO(43261),
      hO = EO(43243),
      VO = EO(43247),
      tO = EO(2436),
      gO = EO(1611),
      wO = EO(1625);
    class bO {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(OO) {
        return this.listeners.add(OO), this.held.length > 0 && queueMicrotask((() => {
          const OO = this.held;
          this.held = [];
          for (const yO of OO) this.tell(yO)
        })), () => {
          this.listeners.delete(OO)
        }
      }
      emit(OO) {
        0 === this.listeners.size ? this.held.push(OO) : this.tell(OO)
      }
      dropHeld() {
        this.held = []
      }
      tell(OO) {
        for (const yO of this.listeners) yO(OO)
      }
    }
    class DO {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zO.f;
        this.sender = OO, this.Rh = yO, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new bO, this.backfills = new bO, this.claimed = new bO, this.announced = new Set, this.snapshot = this.buildSnapshot(UO())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      onUnlock(OO) {
        return this.unlocks.subscribe(OO)
      }
      onBackfill(OO) {
        return this.backfills.subscribe(OO)
      }
      onClaimed(OO) {
        return this.claimed.subscribe(OO)
      }
      setRequestSender(OO) {
        const yO = this.sender;
        return this.sender = OO, yO
      }
      applyServerMessage(OO) {
        const yO = (0, nO.g)(OO);
        yO && this.apply(yO)
      }
      setShowcase(OO) {
        return OO.length <= dO.d && new Set(OO).size === OO.length && OO.every((OO => Object.hasOwn(this.snapshot.unlocks, OO) && null !== this.snapshot.shown.getDefinition(OO))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...OO]
        }, {
          ...this.snapshot,
          showcase: [...OO]
        })
      }
      claim(OO) {
        const yO = [...new Set(OO)].filter((OO => this.snapshot.claimable.includes(OO)));
        let EO = !1;
        for (let kO = 0; kO < yO.length; kO += nO.b) {
          const OO = yO.slice(kO, kO + nO.b);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: OO
            }, this.withClaimed(OO))) break;
          EO = !0
        }
        return EO
      }
      claimAll(OO) {
        const yO = this.snapshot.claimable.filter((yO => {
          var EO;
          return null === OO || (null === (EO = (0, BO.e)(yO)) || void 0 === EO ? void 0 : EO.scope) === OO
        }));
        return yO.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: OO
        }, this.withClaimed(yO))
      }
      sendShown(OO, yO) {
        const EO = this.snapshot;
        return this.snapshot = yO, this.notify(), !!this.sender.send(OO) || (this.snapshot === yO && (this.snapshot = EO, this.notify()), !1)
      }
      apply(OO) {
        switch (OO.achKind) {
          case "snapshot":
            return void this.applySnapshot(OO);
          case "unlock":
            return void this.applyUnlock(OO);
          case "claimed": {
            const yO = (0, hO.d)(OO);
            return this.markClaimed(yO.keys), this.claimed.emit(yO), void LO.l.Bh("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...OO.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const yO of OO.achKeys) this.announced.add(yO);
            return void this.backfills.emit({
              scope: OO.achScope,
              keys: OO.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(OO.achShown)
        }
      }
      applyShown(OO) {
        const yO = !OO;
        if (yO !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), yO)
            for (const OO of [this.unlocks, this.backfills, this.claimed]) OO.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...UO(),
            ...yO ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(OO) {
        var yO;
        const EO = OO.achCreatorSet;
        for (const kO of this.announced) Object.hasOwn(OO.achUnlocks, kO) || this.announced.delete(kO);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (yO = OO.achReleasedScopes) && void 0 !== yO ? yO : [],
          scopes: OO.achScopes,
          rewardScopes: OO.achRewardScopes,
          unlocks: RO(OO.achUnlocks),
          claims: RO(OO.achClaims),
          counters: RO(OO.achCounters),
          companions: RO(OO.achCompanions),
          showcase: OO.achShowcase,
          creatorGames: OO.achCreatorGames.map((OO => {
            let {
              achScope: yO,
              achGameName: EO,
              achPlayedAt: kO
            } = OO;
            return {
              scope: yO,
              name: EO,
              playedAt: kO
            }
          })),
          creatorSet: EO && {
            game: {
              scope: EO.achScope,
              name: EO.achGameName
            },
            achievements: EO.achAchievements.map((OO => {
              let {
                achId: yO,
                achTitle: EO,
                achDescription: kO,
                achTarget: LO
              } = OO;
              return {
                id: yO,
                title: EO,
                description: kO,
                ...null === LO ? {} : {
                  target: LO
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(OO) {
        const {
          achKey: yO
        } = OO;
        if (this.announced.has(yO)) return;
        this.announced.add(yO);
        const EO = {
            ...this.snapshot.unlocks,
            [yO]: OO.achUnlockedAt
          },
          kO = (0, HO.c)(this.Rh, yO, this.snapshot.showcase),
          LO = this.withCreatorGameFirst(yO, OO.achUnlockedAt),
          zO = OO.achWith,
          nO = null === zO ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [yO]: zO
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: EO,
          showcase: kO,
          creatorGames: LO,
          companions: nO
        }), this.notify(), this.unlocks.emit({
          key: yO,
          unlockedAt: OO.achUnlockedAt,
          companion: zO
        })
      }
      markClaimed(OO) {
        const yO = this.withClaimed(OO);
        yO !== this.snapshot && (this.snapshot = yO, this.notify())
      }
      withClaimed(OO) {
        const yO = OO.filter((OO => !Object.hasOwn(this.snapshot.claims, OO)));
        if (0 === yO.length) return this.snapshot;
        const EO = Math.floor(Date.now() / 1e3),
          kO = RO(this.snapshot.claims);
        for (const LO of yO) kO[LO] = EO;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: kO
        })
      }
      withCreatorGameFirst(OO, yO) {
        var EO;
        const {
          creatorGames: kO,
          creatorSet: LO
        } = this.snapshot, zO = null === (EO = (0, BO.e)(OO)) || void 0 === EO ? void 0 : EO.scope;
        if (!LO || zO !== LO.game.scope) return kO;
        const nO = kO.filter((OO => OO.scope !== zO));
        return [{
          scope: zO,
          name: LO.game.name,
          playedAt: yO
        }, ...nO].slice(0, dO.g)
      }
      buildSnapshot(OO) {
        return (0, VO.e)(OO, this.Rh)
      }
      notify() {
        for (const OO of this.listeners) OO()
      }
    }

    function UO() {
      return {
        hasRecord: !1,
        releasedScopes: QO.e.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, kO.k)(),
        claims: (0, kO.k)(),
        counters: (0, kO.k)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, kO.k)()
      }
    }

    function RO(OO) {
      const yO = (0, kO.k)();
      for (const EO in OO) yO[EO] = OO[EO];
      return yO
    }
    const KO = new DO(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, wO.d.subscribe("connectedGameChanged", (() => {
          (0, gO.e)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(OO) {
        if (null === (0, gO.e)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, gO.e)().websocketUrl), this.queued.push(OO);
        try {
          this.flush()
        } catch (yO) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", yO), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const OO = Date.now();
        for (; this.sentAtMs.length > 0 && OO - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const yO = this.queued.shift();
          tO.gameBridge.send("achievementRequest", yO), this.sentAtMs.push(OO)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (OO) {
            this.dropQueued(), console.warn("Dropped achievement requests", OO)
          }
        }), this.sentAtMs[0] + 1e4 - OO))
      }
    })
  },
  43261: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => QO,
      f: () => BO,
      i: () => HO
    });
    var kO = EO(40950),
      LO = EO(4234),
      zO = EO(4226),
      nO = EO(4230);

    function dO(OO) {
      return (0, LO.c)() || kO.i.includes(OO)
    }

    function BO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, LO.c)() || (0, kO.f)(OO, yO, EO)
    }

    function HO(OO, yO) {
      return yO === nO.ib || (0, zO.d)(yO) || ("all" === OO || OO.includes(yO)) && dO(yO)
    }
    const QO = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, LO.c)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(QO)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  43252: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => wO
    });
    var kO = EO(118),
      LO = EO(43261),
      zO = EO(4226),
      nO = EO(40942),
      dO = EO(4230);

    function BO(OO) {
      return (0, dO.gb)(OO, Number.POSITIVE_INFINITY)
    }

    function HO(OO) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BO(OO)).reduce(((yO, EO) => yO + (0, dO.eb)(OO.achievements[EO])), 0)
    }

    function QO(OO, yO, EO) {
      return BO(OO).filter((kO => {
        const LO = OO.achievements[kO].progress;
        return (null === LO || void 0 === LO ? void 0 : LO.counter) === yO && LO.target > EO
      }))
    }

    function hO(OO) {
      const yO = yO => (0, LO.f)(OO.scope, yO),
        EO = yO => (0, LO.f)(OO.scope, yO, "counter");
      return Object.keys(OO.achievements).every(yO) && Object.keys(OO.counters).every(EO) ? OO : {
        ...OO,
        achievements: (0, kO.l)(OO.achievements, yO),
        counters: (0, kO.l)(OO.counters, EO)
      }
    }
    class VO {
      constructor(OO, yO) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = OO => (0, zO.d)(OO) || null !== this.shown.getAchievementSet(OO), this.isKeyShown = OO => {
          var yO;
          const EO = null === (yO = (0, zO.e)(OO)) || void 0 === yO ? void 0 : yO.scope;
          return void 0 !== EO && ((0, zO.d)(EO) || null !== this.shown.getDefinition(OO))
        }, this.isCounterShown = OO => {
          const yO = (0, zO.e)(OO);
          if (!yO) return !1;
          if ((0, zO.d)(yO.scope)) return !0;
          const EO = this.shown.getAchievementSet(yO.scope);
          return null !== EO && Object.hasOwn(EO.counters, yO.name)
        };
        const EO = OO.sets.filter((EO => EO !== OO.globalSet && (0, LO.i)(yO, EO.scope))).map(hO),
          kO = function(OO, yO) {
            const EO = yO.reduce(((OO, yO) => OO + BO(yO).length), 0),
              kO = yO.filter((OO => BO(OO).length > 0)).length,
              LO = [...QO(OO, "achievements_unlocked", EO), ...QO(OO, "games_mastered", kO)],
              zO = BO(OO).flatMap((yO => {
                const EO = OO.achievements[yO].progress;
                return "achievement_xp" === (null === EO || void 0 === EO ? void 0 : EO.counter) ? [{
                  id: yO,
                  target: EO.target
                }] : []
              })).sort(((OO, yO) => OO.target - yO.target)),
              nO = BO(OO).filter((OO => !LO.includes(OO) && !zO.some((yO => yO.id === OO))));
            let hO = HO(OO, nO) + yO.reduce(((OO, yO) => OO + HO(yO)), 0),
              VO = 0;
            for (; VO < zO.length && zO[VO].target <= hO;) hO += (0, dO.eb)(OO.achievements[zO[VO].id]), VO++;
            if (LO.push(...zO.slice(VO).map((OO => OO.id))), 0 === LO.length) return OO;
            const tO = {
              ...OO.achievements
            };
            for (const dO of LO) delete tO[dO];
            return {
              ...OO,
              achievements: tO
            }
          }(hO(OO.globalSet), EO),
          VO = [kO, ...EO],
          tO = VO.length === OO.sets.length && VO.every((yO => OO.sets.includes(yO)));
        this.shown = tO ? OO : new nO.c(VO), this.scopes = VO.map((OO => {
          let {
            scope: yO
          } = OO;
          return yO
        }))
      }
    }
    const tO = new WeakMap,
      gO = 16;

    function wO(OO, yO) {
      const EO = "all" === yO ? "*" : [...yO].sort().join(",");
      let kO = tO.get(OO);
      kO || (kO = new Map, tO.set(OO, kO));
      let LO = kO.get(EO);
      return LO || (kO.size >= gO && kO.clear(), LO = new VO(OO, yO), kO.set(EO, LO)), LO
    }
  },
  43270: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO
    });
    var kO = EO(4226),
      LO = EO(4230);

    function zO(OO, yO) {
      var EO, zO;
      const nO = (0, kO.e)(yO),
        dO = nO && OO.getAchievementSet(nO.scope),
        BO = null === (EO = OO.getDefinition(yO)) || void 0 === EO || null === (zO = EO.progress) || void 0 === zO ? void 0 : zO.counter;
      return dO && void 0 !== BO ? (0, LO.$)(dO, BO).map((OO => (0, kO.c)(dO.scope, OO))) : []
    }

    function nO(OO, yO, EO) {
      const kO = OO.indexOf(yO);
      return kO >= 0 && kO < OO.indexOf(EO) ? EO : yO
    }

    function dO(OO, yO, EO) {
      const kO = zO(OO, yO),
        LO = EO.map((OO => nO(kO, OO, yO)));
      return [...new Set(LO)]
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);