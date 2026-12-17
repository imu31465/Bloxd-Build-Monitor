export const id = 320;
export const ids = [320];
export const modules = {
  44277: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO
    });
    var TO = MO(38509),
      SO = MO(2622),
      HO = MO(5044);
    const IO = 1e3;

    function uO(OO) {
      let DO;
      const MO = () => {
          clearTimeout(DO);
          const OO = (0, HO.t)(),
            MO = (0, TO.i)(OO);
          null !== MO && (DO = setTimeout(uO, Math.min(MO - OO + IO, SO.e)))
        },
        uO = () => {
          OO(), MO()
        },
        kO = (0, HO.p)(uO);
      return MO(), () => {
        clearTimeout(DO), kO()
      }
    }
  },
  44268: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => HO,
      g: () => IO,
      k: () => SO
    });
    var TO = MO(41257);

    function SO(OO) {
      const DO = new Map;
      for (const TO of OO) {
        var MO;
        if (TO) DO.set(TO.currency, (null !== (MO = DO.get(TO.currency)) && void 0 !== MO ? MO : 0) + TO.amount)
      }
      return [...DO].map((OO => {
        let [DO, MO] = OO;
        return {
          currency: DO,
          amount: MO
        }
      }))
    }

    function HO(OO) {
      let DO = 0;
      for (const MO of OO.achClaims) DO += MO.achXp;
      return {
        keys: OO.achClaims.map((OO => {
          let {
            achKey: DO
          } = OO;
          return DO
        })),
        xp: DO,
        rewards: SO(OO.achClaims.map((OO => {
          let {
            achReward: DO
          } = OO;
          return DO && {
            currency: DO.achCurrency,
            amount: DO.achAmount
          }
        }))),
        newLevel: TO.b ? OO.achNewLevel : null
      }
    }

    function IO(OO, DO) {
      const MO = [OO.newLevel, DO.newLevel].filter((OO => null !== OO));
      return {
        keys: [...OO.keys, ...DO.keys],
        xp: OO.xp + DO.xp,
        rewards: SO([...OO.rewards, ...DO.rewards]),
        newLevel: 0 === MO.length ? null : Math.max(...MO)
      }
    }
  },
  44231: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => xO
    });
    var TO = MO(4406),
      SO = MO(4412),
      HO = MO(38497),
      IO = MO(41661),
      uO = MO(44238),
      kO = MO(39102),
      aO = MO(38509),
      QO = MO(41257),
      LO = MO(44251),
      gO = MO(4400);
    class zO {
      constructor(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, uO.d)(DO, "all");
        this.record = OO, this.pL = DO, this.isScopeUnlockable = MO, this.releaseNow = TO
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
      isUnclaimed(OO) {
        return this.isUnlocked(OO) && !this.isClaimed(OO) && null !== this.pL.getDefinition(OO) && this.release.isKeyShown(OO)
      }
      isClaimable(OO, DO) {
        return this.isUnclaimed(OO) && this.pL.givesClaimAt(OO, DO)
      }
      getUnclaimedKeys() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((DO => {
          var MO;
          return this.isUnclaimed(DO) && (null === OO || (null === (MO = (0, TO.m)(DO)) || void 0 === MO ? void 0 : MO.scope) === OO)
        })).sort(((OO, DO) => this.record.unlocks[OO] - this.record.unlocks[DO]))
      }
      getClaimableKeys(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        return this.getUnclaimedKeys(DO).filter((DO => this.pL.givesClaimAt(DO, OO)))
      }
      getCounter(OO, DO) {
        var MO;
        return OO === SO.ab && SO.z.includes(DO) ? this.getDerivedCounters()[DO] : null !== (MO = this.record.counters[(0, TO.g)(OO, DO)]) && void 0 !== MO ? MO : 0
      }
      getDerivedCounters() {
        const {
          shown: OO
        } = this.release;
        let DO = 0;
        for (const TO in this.record.unlocks) !TO.startsWith(`${SO.ab}/`) && OO.getDefinition(TO) && DO++;
        const MO = OO.sets.filter((DO => DO !== OO.globalSet && this.isSetMastered(DO))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: DO,
          achievement_xp: this.getAchievementXp(),
          games_mastered: MO
        }
      }
      getShownDerivedCounters() {
        const OO = this.getDerivedCounters(),
          DO = {};
        for (const MO of SO.z) {
          const HO = (0, TO.g)(SO.ab, MO);
          this.release.isCounterShown(HO) && (DO[HO] = OO[MO])
        }
        return DO
      }
      getAchievementXp() {
        let OO = 0;
        for (const DO in this.record.claims) {
          const MO = this.pL.getDefinition(DO);
          MO && this.isUnlocked(DO) && (OO += (0, SO.Y)(MO))
        }
        return OO
      }
      getPlayXp() {
        var OO;
        return Math.floor(null !== (OO = this.record.counters[TO.c]) && void 0 !== OO ? OO : 0) * kO.e
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, QO.k)(this.getXp())
      }
      isSetMastered(OO) {
        const DO = (0, SO.Z)(OO);
        return (0, SO.Z)(OO, Number.POSITIVE_INFINITY).length > 0 && DO.length > 0 && DO.every((DO => this.isUnlocked((0, TO.g)(OO.scope, DO))))
      }
      applyIncrement(OO, DO, MO, TO) {
        const SO = this.addToSum(OO, DO, MO);
        return SO ? this.unlockReachedTargets(SO, DO, TO) : []
      }
      unlockCounterTargets(OO, DO, MO) {
        const TO = this.getStoredCounterSet(OO, DO, "sum");
        return TO ? this.unlockReachedTargets(TO, DO, MO) : []
      }
      applyMax(OO, DO, MO, TO) {
        return this.raiseCounter(this.getStoredCounterSet(OO, DO, "max"), OO, DO, MO, TO)
      }
      seedCounter(OO, DO, MO, TO) {
        var SO;
        return this.raiseCounter(null !== (SO = this.getStoredCounterSet(OO, DO, "sum")) && void 0 !== SO ? SO : this.getStoredCounterSet(OO, DO, "max"), OO, DO, MO, TO)
      }
      raiseCounter(OO, DO, MO, SO, HO) {
        var IO;
        if (!OO || !(Number.isSafeInteger(SO) && SO >= 0)) return console.warn(`Ignored achievement counter ${DO}/${MO} raised to ${SO}`), [];
        const uO = (0, TO.g)(DO, MO);
        return SO <= (null !== (IO = this.record.counters[uO]) && void 0 !== IO ? IO : 0) ? [] : (this.record.counters[uO] = SO, this.unlockReachedTargets(OO, MO, HO))
      }
      unlock(OO, DO, MO) {
        return this.unlockWithoutMeta(OO, DO, MO) ? [(0, TO.g)(OO, DO), ...this.evaluateDerivedUnlocks(MO)] : []
      }
      unlockWithoutMeta(OO, DO, MO) {
        const HO = (0, TO.g)(OO, DO),
          IO = this.pL.getDefinition(HO);
        return !IO || IO.progress || (0, SO.cb)(IO, 1e3 * MO) ? (console.warn(`Ignored direct unlock of achievement ${HO}`), !1) : !(this.isUnlocked(HO) || !this.isScopeUnlockable(OO)) && (this.record.unlocks[HO] = MO, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: OO
        } = this.record, DO = gO.e.filter((DO => this.isUnlocked(DO) && !OO.includes(DO)));
        return this.record.announcedOutOfGame = (0, IO.n)([...OO, ...DO]), DO
      }
      markModePlayed(OO, DO) {
        const MO = this.pL.getModeKey(OO);
        return !this.record.modesPlayed.includes(MO) && this.record.modesPlayed.length < IO.b && this.record.modesPlayed.push(MO), this.evaluateDerivedUnlocks(DO)
      }
      evaluateDerivedUnlocks(OO) {
        const DO = this.release.shown.globalSet,
          MO = [];
        let TO;
        do {
          TO = MO.length;
          const HO = this.getDerivedCounters();
          for (const TO of SO.z) Object.hasOwn(DO.counters, TO) && MO.push(...this.unlockTargetsAt(DO, TO, HO[TO], OO))
        } while (MO.length > TO);
        return MO
      }
      getUnlockSteps(OO) {
        return OO.map((OO => {
          const DO = this.pL.getDefinition(OO);
          return {
            key: OO,
            unlockedAt: this.record.unlocks[OO],
            xp: DO ? (0, SO.Y)(DO) : 0
          }
        }))
      }
      claimWithoutMeta(OO, DO) {
        const MO = (0, TO.m)(OO);
        return !!(MO && this.isClaimable(OO, 1e3 * DO) && this.isScopeUnlockable(MO.scope)) && (this.record.claims[OO] = DO, !0)
      }
      getClaimSteps(OO) {
        const DO = OO.map((OO => this.pL.getDefinition(OO))),
          MO = DO.map((OO => OO ? (0, SO.Y)(OO) : 0));
        let TO = this.getXp();
        for (const SO of MO) TO -= SO;
        let HO = (0, QO.k)(TO).level;
        return OO.map(((OO, SO) => {
          var IO;
          TO += MO[SO];
          const uO = (0, QO.k)(TO).level,
            kO = DO[SO],
            LO = {
              key: OO,
              xp: kO ? (0, aO.h)(kO, 1e3 * (null !== (IO = this.record.claims[OO]) && void 0 !== IO ? IO : 0)) : 0,
              newLevel: uO > HO ? uO : null
            };
          return HO = uO, LO
        }))
      }
      setShowcase(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const MO = OO.length <= IO.d && new Set(OO).size === OO.length && OO.every((OO => this.isUnlocked(OO) && null !== this.pL.getDefinition(OO) && this.release.isKeyShown(OO)));
        return MO && (this.record.showcase = [...OO], this.record.showcaseChosenAt = Math.max(DO, this.record.showcaseChosenAt + 1)), MO
      }
      unlockStoredTargets(OO, DO) {
        const MO = this.pL.getAchievementSet(OO);
        return MO ? Object.keys(MO.counters).flatMap((OO => "derived" === (0, SO.D)(MO, OO) ? [] : this.unlockReachedTargets(MO, OO, DO))) : []
      }
      getStoredCounterSet(OO, DO, MO) {
        const TO = this.pL.getAchievementSet(OO);
        return TO && Object.hasOwn(TO.counters, DO) && (0, SO.D)(TO, DO) === MO ? TO : null
      }
      addToSum(OO, DO, MO) {
        var SO;
        const HO = this.getStoredCounterSet(OO, DO, "sum");
        if (!HO || !(Number.isSafeInteger(MO) && MO > 0)) return console.warn(`Ignored achievement increment of ${OO}/${DO} by ${MO}`), null;
        const IO = (0, TO.g)(OO, DO);
        return this.record.counters[IO] = (null !== (SO = this.record.counters[IO]) && void 0 !== SO ? SO : 0) + MO, HO
      }
      unlockReachedTargets(OO, DO, MO) {
        const SO = this.unlockTargetsAt(OO, DO, this.record.counters[(0, TO.g)(OO.scope, DO)], MO);
        return SO.length > 0 ? [...SO, ...this.evaluateDerivedUnlocks(MO)] : []
      }
      unlockTargetsAt(OO, DO, MO, HO) {
        const IO = [];
        if (!this.isScopeUnlockable(OO.scope)) return IO;
        for (const uO of (0, SO.J)(OO, DO)) {
          const DO = (0, TO.g)(OO.scope, uO),
            kO = OO.achievements[uO];
          !(0, SO.cb)(kO, 1e3 * HO) && !this.isUnlocked(DO) && MO >= kO.progress.target && (this.record.unlocks[DO] = HO, this.record.showcase = (0, LO.b)(this.pL, DO, this.record.showcase), IO.push(DO))
        }
        return IO
      }
    }
    var EO = MO(5044);
    const PO = (0, TO.g)(SO.ab, "modes_played");

    function xO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HO.d,
        MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, EO.t)();
      const TO = {
          ...(0, IO.h)(),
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
        SO = (0, uO.d)(DO, OO.releasedScopes),
        kO = new zO(TO, DO, void 0, SO),
        aO = {
          ...OO.counters
        };
      for (const [HO, IO] of Object.entries(kO.getShownDerivedCounters())) HO !== PO && (aO[HO] = IO);
      const QO = kO.getClaimableKeys(MO);
      return {
        hasRecord: OO.hasRecord,
        releasedScopes: OO.releasedScopes,
        shown: SO.shown,
        scopes: [...OO.scopes],
        rewardScopes: [...OO.rewardScopes],
        unlocks: OO.unlocks,
        claims: OO.claims,
        counters: aO,
        xp: kO.getXp(),
        level: kO.getLevel(),
        unclaimed: QO,
        claimable: QO.filter((MO => DO.isClaimableIn(MO, OO.rewardScopes))),
        showcase: SO.shown.getKnownKeys(OO.showcase),
        creatorGames: OO.creatorGames,
        creatorSet: OO.creatorSet,
        companions: OO.companions,
        ...!0 === OO.hidden && {
          hidden: !0
        }
      }
    }
  },
  44265: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      AchievementClientState: () => pO,
      achievementClientState: () => ZO
    });
    var TO = MO(115),
      SO = MO(18),
      HO = MO(38497),
      IO = MO(42236),
      uO = MO(41661),
      kO = MO(4406),
      aO = MO(44251),
      QO = MO(44242),
      LO = MO(44268),
      gO = MO(44277),
      zO = MO(44231),
      EO = MO(2601),
      PO = MO(1779),
      xO = MO(1793);
    class XO {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(OO) {
        return this.listeners.add(OO), this.held.length > 0 && queueMicrotask((() => {
          const OO = this.held;
          this.held = [];
          for (const DO of OO) this.tell(DO)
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
        for (const DO of this.listeners) DO(OO)
      }
    }
    class pO {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HO.d;
        this.sender = OO, this.pL = DO, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new XO, this.backfills = new XO, this.claimed = new XO, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(wO())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(OO) {
        return this.listeners.add(OO), this.stopWatchingClaimXp ??= (0, gO.b)((() => {
          this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
        })), () => {
          var DO;
          (this.listeners.delete(OO), 0 === this.listeners.size) && (null === (DO = this.stopWatchingClaimXp) || void 0 === DO || DO.call(this), this.stopWatchingClaimXp = null)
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
        const DO = this.sender;
        return this.sender = OO, DO
      }
      applyServerMessage(OO) {
        const DO = (0, IO.k)(OO);
        DO && this.apply(DO)
      }
      setShowcase(OO) {
        return OO.length <= uO.d && new Set(OO).size === OO.length && OO.every((OO => Object.hasOwn(this.snapshot.unlocks, OO) && null !== this.snapshot.shown.getDefinition(OO))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...OO]
        }, {
          ...this.snapshot,
          showcase: [...OO]
        })
      }
      claim(OO) {
        const DO = [...new Set(OO)].filter((OO => this.snapshot.claimable.includes(OO)));
        let MO = !1;
        for (let TO = 0; TO < DO.length; TO += IO.e) {
          const OO = DO.slice(TO, TO + IO.e);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: OO
            }, this.withClaimed(OO))) break;
          MO = !0
        }
        return MO
      }
      claimAll(OO) {
        const DO = this.snapshot.claimable.filter((DO => {
          var MO;
          return null === OO || (null === (MO = (0, kO.m)(DO)) || void 0 === MO ? void 0 : MO.scope) === OO
        }));
        return DO.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: OO
        }, this.withClaimed(DO))
      }
      sendShown(OO, DO) {
        const MO = this.snapshot;
        return this.snapshot = DO, this.notify(), !!this.sender.send(OO) || (this.snapshot === DO && (this.snapshot = MO, this.notify()), !1)
      }
      apply(OO) {
        switch (OO.achKind) {
          case "snapshot":
            return void this.applySnapshot(OO);
          case "unlock":
            return void this.applyUnlock(OO);
          case "claimed": {
            const DO = (0, LO.c)(OO);
            return this.markClaimed(DO.keys), this.claimed.emit(DO), void SO.k.kL("achievementsClaimed")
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
            for (const DO of OO.achKeys) this.announced.add(DO);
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
        const DO = !OO;
        if (DO !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), DO)
            for (const OO of [this.unlocks, this.backfills, this.claimed]) OO.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...wO(),
            ...DO ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(OO) {
        var DO;
        const MO = OO.achCreatorSet;
        for (const TO of this.announced) Object.hasOwn(OO.achUnlocks, TO) || this.announced.delete(TO);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (DO = OO.achReleasedScopes) && void 0 !== DO ? DO : [],
          scopes: OO.achScopes,
          rewardScopes: OO.achRewardScopes,
          unlocks: CO(OO.achUnlocks),
          claims: CO(OO.achClaims),
          counters: CO(OO.achCounters),
          companions: CO(OO.achCompanions),
          showcase: OO.achShowcase,
          creatorGames: OO.achCreatorGames.map((OO => {
            let {
              achScope: DO,
              achGameName: MO,
              achPlayedAt: TO
            } = OO;
            return {
              scope: DO,
              name: MO,
              playedAt: TO
            }
          })),
          creatorSet: MO && {
            game: {
              scope: MO.achScope,
              name: MO.achGameName
            },
            achievements: MO.achAchievements.map((OO => {
              let {
                achId: DO,
                achTitle: MO,
                achDescription: TO,
                achTarget: SO
              } = OO;
              return {
                id: DO,
                title: MO,
                description: TO,
                ...null === SO ? {} : {
                  target: SO
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(OO) {
        const {
          achKey: DO
        } = OO;
        if (this.announced.has(DO)) return;
        this.announced.add(DO);
        const MO = {
            ...this.snapshot.unlocks,
            [DO]: OO.achUnlockedAt
          },
          TO = (0, aO.b)(this.pL, DO, this.snapshot.showcase),
          SO = this.withCreatorGameFirst(DO, OO.achUnlockedAt),
          HO = OO.achWith,
          IO = null === HO ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [DO]: HO
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: MO,
          showcase: TO,
          creatorGames: SO,
          companions: IO
        }), this.notify(), this.unlocks.emit({
          key: DO,
          unlockedAt: OO.achUnlockedAt,
          companion: HO
        })
      }
      markClaimed(OO) {
        const DO = this.withClaimed(OO);
        DO !== this.snapshot && (this.snapshot = DO, this.notify())
      }
      withClaimed(OO) {
        const DO = OO.filter((OO => !Object.hasOwn(this.snapshot.claims, OO)));
        if (0 === DO.length) return this.snapshot;
        const MO = Math.floor(Date.now() / 1e3),
          TO = CO(this.snapshot.claims);
        for (const SO of DO) TO[SO] = MO;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: TO
        })
      }
      withCreatorGameFirst(OO, DO) {
        var MO;
        const {
          creatorGames: TO,
          creatorSet: SO
        } = this.snapshot, HO = null === (MO = (0, kO.m)(OO)) || void 0 === MO ? void 0 : MO.scope;
        if (!SO || HO !== SO.game.scope) return TO;
        const IO = TO.filter((OO => OO.scope !== HO));
        return [{
          scope: HO,
          name: SO.game.name,
          playedAt: DO
        }, ...IO].slice(0, uO.j)
      }
      buildSnapshot(OO) {
        return (0, zO.b)(OO, this.pL)
      }
      notify() {
        for (const OO of this.listeners) OO()
      }
    }

    function wO() {
      return {
        hasRecord: !1,
        releasedScopes: QO.c.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, TO.h)(),
        claims: (0, TO.h)(),
        counters: (0, TO.h)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, TO.h)()
      }
    }

    function CO(OO) {
      const DO = (0, TO.h)();
      for (const MO in OO) DO[MO] = OO[MO];
      return DO
    }
    const ZO = new pO(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, xO.b.subscribe("connectedGameChanged", (() => {
          (0, PO.b)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(OO) {
        if (null === (0, PO.b)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, PO.b)().websocketUrl), this.queued.push(OO);
        try {
          this.flush()
        } catch (DO) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", DO), !1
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
          const DO = this.queued.shift();
          EO.gameBridge.send("achievementRequest", DO), this.sentAtMs.push(OO)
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
  44242: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => QO,
      e: () => kO,
      h: () => aO
    });
    var TO = MO(38500),
      SO = MO(4418),
      HO = MO(4406),
      IO = MO(4412);

    function uO(OO) {
      return (0, SO.h)() || TO.i.includes(OO)
    }

    function kO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, SO.h)() || (0, TO.h)(OO, DO, MO)
    }

    function aO(OO, DO) {
      return DO === IO.ab || (0, HO.j)(DO) || ("all" === OO || OO.includes(DO)) && uO(DO)
    }
    const QO = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, SO.h)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(QO)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  41257: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => SO,
      f: () => PO,
      i: () => EO,
      k: () => LO
    });
    var TO = MO(39102);
    const SO = !1,
      HO = 12e3,
      IO = 101,
      uO = TO.e,
      kO = (() => {
        const OO = (HO / 1e3) ** (1 / (IO - 2)),
          DO = 1e3 / uO,
          MO = [0, 0];
        for (let TO = 2; TO <= IO; TO++) MO.push(MO[TO - 1] + Math.round(DO * OO ** (TO - 2)) * uO);
        return MO
      })();

    function aO(OO) {
      return OO < IO ? kO[OO + 1] - kO[OO] : HO
    }

    function QO(OO) {
      return OO <= IO ? kO[Math.max(OO, 1)] : kO[IO] + (OO - IO) * HO
    }

    function LO(OO) {
      let DO;
      if (OO >= kO[IO]) DO = IO + Math.floor((OO - kO[IO]) / HO);
      else
        for (DO = 1; kO[DO + 1] <= OO;) DO++;
      return {
        level: DO,
        xpIntoLevel: OO - QO(DO),
        xpForNextLevel: aO(DO)
      }
    }
    const gO = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      zO = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function EO(OO) {
      return zO[function(OO) {
        var DO;
        return (null !== (DO = gO.findLast((DO => {
          let [, MO] = DO;
          return OO >= MO
        }))) && void 0 !== DO ? DO : gO[0])[0]
      }(OO)]
    }
    const PO = "trophy"
  },
  41661: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => kO,
      d: () => uO,
      h: () => gO,
      j: () => aO,
      n: () => zO
    });
    var TO = MO(115),
      SO = MO(4406),
      HO = MO(4412),
      IO = MO(4400);
    const uO = 3,
      kO = 64,
      aO = 20,
      QO = 64,
      LO = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function gO() {
      return {
        unlocks: (0, TO.h)(),
        claims: (0, TO.h)(),
        counters: (0, TO.h)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, TO.h)(),
        companions: (0, TO.h)(),
        announcedOutOfGame: [],
        schema: LO,
        unknownFields: (0, TO.h)()
      }
    }

    function zO(OO) {
      const DO = new Set(OO.filter((OO => {
          var DO;
          return "string" === typeof OO && (null === (DO = (0, SO.m)(OO)) || void 0 === DO ? void 0 : DO.scope) === HO.ab
        }))),
        MO = IO.e.filter((OO => DO.has(OO)));
      return [...new Set([...MO, ...DO])].slice(0, QO)
    }
  },
  44238: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => PO
    });
    var TO = MO(115),
      SO = MO(44242),
      HO = MO(4406),
      IO = MO(38497),
      uO = MO(4412);

    function kO(OO) {
      return (0, uO.Z)(OO, Number.POSITIVE_INFINITY)
    }

    function aO(OO) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kO(OO)).reduce(((DO, MO) => DO + (0, uO.Y)(OO.achievements[MO])), 0)
    }

    function QO(OO, DO, MO) {
      return kO(OO).filter((TO => {
        const SO = OO.achievements[TO].progress;
        return (null === SO || void 0 === SO ? void 0 : SO.counter) === DO && SO.target > MO
      }))
    }

    function LO(OO) {
      const DO = DO => (0, SO.e)(OO.scope, DO),
        MO = DO => (0, SO.e)(OO.scope, DO, "counter");
      return Object.keys(OO.achievements).every(DO) && Object.keys(OO.counters).every(MO) ? OO : {
        ...OO,
        achievements: (0, TO.l)(OO.achievements, DO),
        counters: (0, TO.l)(OO.counters, MO)
      }
    }
    class gO {
      constructor(OO, DO) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = OO => (0, HO.j)(OO) || null !== this.shown.getAchievementSet(OO), this.isKeyShown = OO => {
          var DO;
          const MO = null === (DO = (0, HO.m)(OO)) || void 0 === DO ? void 0 : DO.scope;
          return void 0 !== MO && ((0, HO.j)(MO) || null !== this.shown.getDefinition(OO))
        }, this.isCounterShown = OO => {
          const DO = (0, HO.m)(OO);
          if (!DO) return !1;
          if ((0, HO.j)(DO.scope)) return !0;
          const MO = this.shown.getAchievementSet(DO.scope);
          return null !== MO && Object.hasOwn(MO.counters, DO.name)
        };
        const MO = OO.sets.filter((MO => MO !== OO.globalSet && (0, SO.h)(DO, MO.scope))).map(LO),
          TO = function(OO, DO) {
            const MO = DO.reduce(((OO, DO) => OO + kO(DO).length), 0),
              TO = DO.filter((OO => kO(OO).length > 0)).length,
              SO = [...QO(OO, "achievements_unlocked", MO), ...QO(OO, "games_mastered", TO)],
              HO = kO(OO).flatMap((DO => {
                const MO = OO.achievements[DO].progress;
                return "achievement_xp" === (null === MO || void 0 === MO ? void 0 : MO.counter) ? [{
                  id: DO,
                  target: MO.target
                }] : []
              })).sort(((OO, DO) => OO.target - DO.target)),
              IO = kO(OO).filter((OO => !SO.includes(OO) && !HO.some((DO => DO.id === OO))));
            let LO = aO(OO, IO) + DO.reduce(((OO, DO) => OO + aO(DO)), 0),
              gO = 0;
            for (; gO < HO.length && HO[gO].target <= LO;) LO += (0, uO.Y)(OO.achievements[HO[gO].id]), gO++;
            if (SO.push(...HO.slice(gO).map((OO => OO.id))), 0 === SO.length) return OO;
            const zO = {
              ...OO.achievements
            };
            for (const uO of SO) delete zO[uO];
            return {
              ...OO,
              achievements: zO
            }
          }(LO(OO.globalSet), MO),
          gO = [TO, ...MO],
          zO = gO.length === OO.sets.length && gO.every((DO => OO.sets.includes(DO)));
        this.shown = zO ? OO : new IO.c(gO), this.scopes = gO.map((OO => {
          let {
            scope: DO
          } = OO;
          return DO
        }))
      }
    }
    const zO = new WeakMap,
      EO = 16;

    function PO(OO, DO) {
      const MO = "all" === DO ? "*" : [...DO].sort().join(",");
      let TO = zO.get(OO);
      TO || (TO = new Map, zO.set(OO, TO));
      let SO = TO.get(MO);
      return SO || (TO.size >= EO && TO.clear(), SO = new gO(OO, DO), TO.set(MO, SO)), SO
    }
  },
  44251: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO
    });
    var TO = MO(4406),
      SO = MO(4412);

    function HO(OO, DO) {
      var MO, HO;
      const IO = (0, TO.m)(DO),
        uO = IO && OO.getAchievementSet(IO.scope),
        kO = null === (MO = OO.getDefinition(DO)) || void 0 === MO || null === (HO = MO.progress) || void 0 === HO ? void 0 : HO.counter;
      return uO && void 0 !== kO ? (0, SO.T)(uO, kO).map((OO => (0, TO.g)(uO.scope, OO))) : []
    }

    function IO(OO, DO, MO) {
      const TO = OO.indexOf(DO);
      return TO >= 0 && TO < OO.indexOf(MO) ? MO : DO
    }

    function uO(OO, DO, MO) {
      const TO = HO(OO, DO),
        SO = MO.map((OO => IO(TO, OO, DO)));
      return [...new Set(SO)]
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);