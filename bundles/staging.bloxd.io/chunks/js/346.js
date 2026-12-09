export const id = 346;
export const ids = [346];
export const modules = {
  45339: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      g: () => Re,
      i: () => Me
    });
    var le = je(39922);

    function Me(ee) {
      const Qe = new Map;
      for (const le of ee) {
        var je;
        if (le) Qe.set(le.currency, (null !== (je = Qe.get(le.currency)) && void 0 !== je ? je : 0) + le.amount)
      }
      return [...Qe].map((ee => {
        let [Qe, je] = ee;
        return {
          currency: Qe,
          amount: je
        }
      }))
    }

    function ae(ee) {
      let Qe = 0;
      for (const je of ee.achClaims) Qe += je.achXp;
      return {
        keys: ee.achClaims.map((ee => {
          let {
            achKey: Qe
          } = ee;
          return Qe
        })),
        xp: Qe,
        rewards: Me(ee.achClaims.map((ee => {
          let {
            achReward: Qe
          } = ee;
          return Qe && {
            currency: Qe.achCurrency,
            amount: Qe.achAmount
          }
        }))),
        newLevel: le.c ? ee.achNewLevel : null
      }
    }

    function Re(ee, Qe) {
      const je = [ee.newLevel, Qe.newLevel].filter((ee => null !== ee));
      return {
        keys: [...ee.keys, ...Qe.keys],
        xp: ee.xp + Qe.xp,
        rewards: Me([...ee.rewards, ...Qe.rewards]),
        newLevel: 0 === je.length ? null : Math.max(...je)
      }
    }
  },
  45343: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => we
    });
    var le = je(4056),
      Me = je(4058),
      ae = je(39888),
      Re = je(39906),
      ne = je(45350),
      Ye = je(37218),
      re = je(39922),
      oe = je(45364),
      Ke = je(4052);
    class ie {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ne.e)(Qe, "all");
        this.record = ee, this.SK = Qe, this.isScopeUnlockable = je, this.releaseNow = le
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(ee) {
        return Object.hasOwn(this.record.unlocks, ee)
      }
      isClaimed(ee) {
        return Object.hasOwn(this.record.claims, ee)
      }
      isClaimable(ee) {
        return this.isUnlocked(ee) && !this.isClaimed(ee) && null !== this.SK.getDefinition(ee) && this.release.isKeyShown(ee)
      }
      getClaimableKeys() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((Qe => {
          var je;
          return this.isClaimable(Qe) && (null === ee || (null === (je = (0, le.j)(Qe)) || void 0 === je ? void 0 : je.scope) === ee)
        })).sort(((ee, Qe) => this.record.unlocks[ee] - this.record.unlocks[Qe]))
      }
      getCounter(ee, Qe) {
        var je;
        return ee === Me.cb && Me.E.includes(Qe) ? this.getDerivedCounters()[Qe] : null !== (je = this.record.counters[(0, le.g)(ee, Qe)]) && void 0 !== je ? je : 0
      }
      getDerivedCounters() {
        const {
          shown: ee
        } = this.release;
        let Qe = 0;
        for (const le in this.record.unlocks) !le.startsWith(`${Me.cb}/`) && ee.getDefinition(le) && Qe++;
        const je = ee.sets.filter((Qe => Qe !== ee.globalSet && this.isSetMastered(Qe))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: Qe,
          achievement_xp: this.getAchievementXp(),
          games_mastered: je
        }
      }
      getShownDerivedCounters() {
        const ee = this.getDerivedCounters(),
          Qe = {};
        for (const je of Me.E) {
          const ae = (0, le.g)(Me.cb, je);
          this.release.isCounterShown(ae) && (Qe[ae] = ee[je])
        }
        return Qe
      }
      getAchievementXp() {
        let ee = 0;
        for (const Qe in this.record.claims) {
          const je = this.SK.getDefinition(Qe);
          je && this.isUnlocked(Qe) && (ee += (0, Me._)(je))
        }
        return ee
      }
      getPlayXp() {
        var ee;
        return Math.floor(null !== (ee = this.record.counters[le.d]) && void 0 !== ee ? ee : 0) * Ye.c
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, re.h)(this.getXp())
      }
      isSetMastered(ee) {
        const Qe = (0, Me.bb)(ee);
        return (0, Me.bb)(ee, Number.POSITIVE_INFINITY).length > 0 && Qe.length > 0 && Qe.every((Qe => this.isUnlocked((0, le.g)(ee.scope, Qe))))
      }
      applyIncrement(ee, Qe, je, le) {
        const Me = this.addToSum(ee, Qe, je);
        return Me ? this.unlockReachedTargets(Me, Qe, le) : []
      }
      unlockCounterTargets(ee, Qe, je) {
        const le = this.getStoredCounterSet(ee, Qe, "sum");
        return le ? this.unlockReachedTargets(le, Qe, je) : []
      }
      applyMax(ee, Qe, je, le) {
        return this.raiseCounter(this.getStoredCounterSet(ee, Qe, "max"), ee, Qe, je, le)
      }
      seedCounter(ee, Qe, je, le) {
        var Me;
        return this.raiseCounter(null !== (Me = this.getStoredCounterSet(ee, Qe, "sum")) && void 0 !== Me ? Me : this.getStoredCounterSet(ee, Qe, "max"), ee, Qe, je, le)
      }
      raiseCounter(ee, Qe, je, Me, ae) {
        var Re;
        if (!ee || !(Number.isSafeInteger(Me) && Me >= 0)) return console.warn(`Ignored achievement counter ${Qe}/${je} raised to ${Me}`), [];
        const ne = (0, le.g)(Qe, je);
        return Me <= (null !== (Re = this.record.counters[ne]) && void 0 !== Re ? Re : 0) ? [] : (this.record.counters[ne] = Me, this.unlockReachedTargets(ee, je, ae))
      }
      unlock(ee, Qe, je) {
        return this.unlockWithoutMeta(ee, Qe, je) ? [(0, le.g)(ee, Qe), ...this.evaluateDerivedUnlocks(je)] : []
      }
      unlockWithoutMeta(ee, Qe, je) {
        const ae = (0, le.g)(ee, Qe),
          Re = this.SK.getDefinition(ae);
        return !Re || Re.progress || (0, Me.gb)(Re, 1e3 * je) ? (console.warn(`Ignored direct unlock of achievement ${ae}`), !1) : !(this.isUnlocked(ae) || !this.isScopeUnlockable(ee)) && (this.record.unlocks[ae] = je, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: ee
        } = this.record, Qe = Ke.f.filter((Qe => this.isUnlocked(Qe) && !ee.includes(Qe)));
        return this.record.announcedOutOfGame = (0, Re.o)([...ee, ...Qe]), Qe
      }
      markModePlayed(ee, Qe) {
        const je = this.SK.getModeKey(ee);
        return !this.record.modesPlayed.includes(je) && this.record.modesPlayed.length < Re.b && this.record.modesPlayed.push(je), this.evaluateDerivedUnlocks(Qe)
      }
      evaluateDerivedUnlocks(ee) {
        const Qe = this.release.shown.globalSet,
          je = [];
        let le;
        do {
          le = je.length;
          const ae = this.getDerivedCounters();
          for (const le of Me.E) Object.hasOwn(Qe.counters, le) && je.push(...this.unlockTargetsAt(Qe, le, ae[le], ee))
        } while (je.length > le);
        return je
      }
      getUnlockSteps(ee) {
        return ee.map((ee => {
          const Qe = this.SK.getDefinition(ee);
          return {
            key: ee,
            unlockedAt: this.record.unlocks[ee],
            xp: Qe ? (0, Me._)(Qe) : 0
          }
        }))
      }
      claimWithoutMeta(ee, Qe) {
        const je = (0, le.j)(ee);
        return !!(je && this.isClaimable(ee) && this.isScopeUnlockable(je.scope)) && (this.record.claims[ee] = Qe, !0)
      }
      getClaimSteps(ee) {
        const Qe = ee.map((ee => {
          const Qe = this.SK.getDefinition(ee);
          return Qe ? (0, Me._)(Qe) : 0
        }));
        let je = this.getXp();
        for (const Me of Qe) je -= Me;
        let le = (0, re.h)(je).level;
        return ee.map(((ee, Me) => {
          je += Qe[Me];
          const ae = (0, re.h)(je).level,
            Re = {
              key: ee,
              xp: Qe[Me],
              newLevel: ae > le ? ae : null
            };
          return le = ae, Re
        }))
      }
      setShowcase(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const je = ee.length <= Re.f && new Set(ee).size === ee.length && ee.every((ee => this.isUnlocked(ee) && null !== this.SK.getDefinition(ee) && this.release.isKeyShown(ee)));
        return je && (this.record.showcase = [...ee], this.record.showcaseChosenAt = Math.max(Qe, this.record.showcaseChosenAt + 1)), je
      }
      unlockStoredTargets(ee, Qe) {
        const je = this.SK.getAchievementSet(ee);
        return je ? Object.keys(je.counters).flatMap((ee => "derived" === (0, Me.I)(je, ee) ? [] : this.unlockReachedTargets(je, ee, Qe))) : []
      }
      getStoredCounterSet(ee, Qe, je) {
        const le = this.SK.getAchievementSet(ee);
        return le && Object.hasOwn(le.counters, Qe) && (0, Me.I)(le, Qe) === je ? le : null
      }
      addToSum(ee, Qe, je) {
        var Me;
        const ae = this.getStoredCounterSet(ee, Qe, "sum");
        if (!ae || !(Number.isSafeInteger(je) && je > 0)) return console.warn(`Ignored achievement increment of ${ee}/${Qe} by ${je}`), null;
        const Re = (0, le.g)(ee, Qe);
        return this.record.counters[Re] = (null !== (Me = this.record.counters[Re]) && void 0 !== Me ? Me : 0) + je, ae
      }
      unlockReachedTargets(ee, Qe, je) {
        const Me = this.unlockTargetsAt(ee, Qe, this.record.counters[(0, le.g)(ee.scope, Qe)], je);
        return Me.length > 0 ? [...Me, ...this.evaluateDerivedUnlocks(je)] : []
      }
      unlockTargetsAt(ee, Qe, je, ae) {
        const Re = [];
        if (!this.isScopeUnlockable(ee.scope)) return Re;
        for (const ne of (0, Me.N)(ee, Qe)) {
          const Qe = (0, le.g)(ee.scope, ne),
            Ye = ee.achievements[ne];
          !(0, Me.gb)(Ye, 1e3 * ae) && !this.isUnlocked(Qe) && je >= Ye.progress.target && (this.record.unlocks[Qe] = ae, this.record.showcase = (0, oe.e)(this.SK, Qe, this.record.showcase), Re.push(Qe))
        }
        return Re
      }
    }
    const Ae = (0, le.g)(Me.cb, "modes_played");

    function we(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ae.d;
      const je = {
          ...(0, Re.j)(),
          unlocks: {
            ...ee.unlocks
          },
          claims: {
            ...ee.claims
          },
          counters: {
            ...ee.counters
          }
        },
        le = (0, ne.e)(Qe, ee.releasedScopes),
        Me = new ie(je, Qe, void 0, le),
        Ye = {
          ...ee.counters
        };
      for (const [ae, Re] of Object.entries(Me.getShownDerivedCounters())) ae !== Ae && (Ye[ae] = Re);
      const re = Me.getClaimableKeys();
      return {
        hasRecord: ee.hasRecord,
        releasedScopes: ee.releasedScopes,
        shown: le.shown,
        scopes: [...ee.scopes],
        rewardScopes: [...ee.rewardScopes],
        unlocks: ee.unlocks,
        claims: ee.claims,
        counters: Ye,
        xp: Me.getXp(),
        level: Me.getLevel(),
        unclaimed: re,
        claimable: re.filter((je => Qe.isClaimableIn(je, ee.rewardScopes))),
        showcase: le.shown.getKnownKeys(ee.showcase),
        creatorGames: ee.creatorGames,
        creatorSet: ee.creatorSet,
        companions: ee.companions,
        ...!0 === ee.hidden && {
          hidden: !0
        }
      }
    }
  },
  45334: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      AchievementClientState: () => Pe,
      achievementClientState: () => ce
    });
    var le = je(151),
      Me = je(28),
      ae = je(39888),
      Re = je(40621),
      ne = je(39906),
      Ye = je(4056),
      re = je(45364),
      oe = je(45356),
      Ke = je(45339),
      ie = je(45343),
      Ae = je(2379),
      we = je(1624),
      fe = je(1630);
    class Ne {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(ee) {
        return this.listeners.add(ee), this.held.length > 0 && queueMicrotask((() => {
          const ee = this.held;
          this.held = [];
          for (const Qe of ee) this.tell(Qe)
        })), () => {
          this.listeners.delete(ee)
        }
      }
      emit(ee) {
        0 === this.listeners.size ? this.held.push(ee) : this.tell(ee)
      }
      dropHeld() {
        this.held = []
      }
      tell(ee) {
        for (const Qe of this.listeners) Qe(ee)
      }
    }
    class Pe {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ae.d;
        this.sender = ee, this.SK = Qe, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new Ne, this.backfills = new Ne, this.claimed = new Ne, this.announced = new Set, this.snapshot = this.buildSnapshot(me())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      onUnlock(ee) {
        return this.unlocks.subscribe(ee)
      }
      onBackfill(ee) {
        return this.backfills.subscribe(ee)
      }
      onClaimed(ee) {
        return this.claimed.subscribe(ee)
      }
      setRequestSender(ee) {
        const Qe = this.sender;
        return this.sender = ee, Qe
      }
      applyServerMessage(ee) {
        const Qe = (0, Re.k)(ee);
        Qe && this.apply(Qe)
      }
      setShowcase(ee) {
        return ee.length <= ne.f && new Set(ee).size === ee.length && ee.every((ee => Object.hasOwn(this.snapshot.unlocks, ee) && null !== this.snapshot.shown.getDefinition(ee))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...ee]
        }, {
          ...this.snapshot,
          showcase: [...ee]
        })
      }
      claim(ee) {
        const Qe = [...new Set(ee)].filter((ee => this.snapshot.claimable.includes(ee)));
        let je = !1;
        for (let le = 0; le < Qe.length; le += Re.d) {
          const ee = Qe.slice(le, le + Re.d);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: ee
            }, this.withClaimed(ee))) break;
          je = !0
        }
        return je
      }
      claimAll(ee) {
        const Qe = this.snapshot.claimable.filter((Qe => {
          var je;
          return null === ee || (null === (je = (0, Ye.j)(Qe)) || void 0 === je ? void 0 : je.scope) === ee
        }));
        return Qe.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: ee
        }, this.withClaimed(Qe))
      }
      sendShown(ee, Qe) {
        const je = this.snapshot;
        return this.snapshot = Qe, this.notify(), !!this.sender.send(ee) || (this.snapshot === Qe && (this.snapshot = je, this.notify()), !1)
      }
      apply(ee) {
        switch (ee.achKind) {
          case "snapshot":
            return void this.applySnapshot(ee);
          case "unlock":
            return void this.applyUnlock(ee);
          case "claimed": {
            const Qe = (0, Ke.c)(ee);
            return this.markClaimed(Qe.keys), this.claimed.emit(Qe), void Me.i.iK("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...ee.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const Qe of ee.achKeys) this.announced.add(Qe);
            return void this.backfills.emit({
              scope: ee.achScope,
              keys: ee.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(ee.achShown)
        }
      }
      applyShown(ee) {
        const Qe = !ee;
        if (Qe !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), Qe)
            for (const ee of [this.unlocks, this.backfills, this.claimed]) ee.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...me(),
            ...Qe ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(ee) {
        var Qe;
        const je = ee.achCreatorSet;
        for (const le of this.announced) Object.hasOwn(ee.achUnlocks, le) || this.announced.delete(le);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (Qe = ee.achReleasedScopes) && void 0 !== Qe ? Qe : [],
          scopes: ee.achScopes,
          rewardScopes: ee.achRewardScopes,
          unlocks: pe(ee.achUnlocks),
          claims: pe(ee.achClaims),
          counters: pe(ee.achCounters),
          companions: pe(ee.achCompanions),
          showcase: ee.achShowcase,
          creatorGames: ee.achCreatorGames.map((ee => {
            let {
              achScope: Qe,
              achGameName: je,
              achPlayedAt: le
            } = ee;
            return {
              scope: Qe,
              name: je,
              playedAt: le
            }
          })),
          creatorSet: je && {
            game: {
              scope: je.achScope,
              name: je.achGameName
            },
            achievements: je.achAchievements.map((ee => {
              let {
                achId: Qe,
                achTitle: je,
                achDescription: le,
                achTarget: Me
              } = ee;
              return {
                id: Qe,
                title: je,
                description: le,
                ...null === Me ? {} : {
                  target: Me
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(ee) {
        const {
          achKey: Qe
        } = ee;
        if (this.announced.has(Qe)) return;
        this.announced.add(Qe);
        const je = {
            ...this.snapshot.unlocks,
            [Qe]: ee.achUnlockedAt
          },
          le = (0, re.e)(this.SK, Qe, this.snapshot.showcase),
          Me = this.withCreatorGameFirst(Qe, ee.achUnlockedAt),
          ae = ee.achWith,
          Re = null === ae ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [Qe]: ae
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: je,
          showcase: le,
          creatorGames: Me,
          companions: Re
        }), this.notify(), this.unlocks.emit({
          key: Qe,
          unlockedAt: ee.achUnlockedAt,
          companion: ae
        })
      }
      markClaimed(ee) {
        const Qe = this.withClaimed(ee);
        Qe !== this.snapshot && (this.snapshot = Qe, this.notify())
      }
      withClaimed(ee) {
        const Qe = ee.filter((ee => !Object.hasOwn(this.snapshot.claims, ee)));
        if (0 === Qe.length) return this.snapshot;
        const je = Math.floor(Date.now() / 1e3),
          le = pe(this.snapshot.claims);
        for (const Me of Qe) le[Me] = je;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: le
        })
      }
      withCreatorGameFirst(ee, Qe) {
        var je;
        const {
          creatorGames: le,
          creatorSet: Me
        } = this.snapshot, ae = null === (je = (0, Ye.j)(ee)) || void 0 === je ? void 0 : je.scope;
        if (!Me || ae !== Me.game.scope) return le;
        const Re = le.filter((ee => ee.scope !== ae));
        return [{
          scope: ae,
          name: Me.game.name,
          playedAt: Qe
        }, ...Re].slice(0, ne.k)
      }
      buildSnapshot(ee) {
        return (0, ie.b)(ee, this.SK)
      }
      notify() {
        for (const ee of this.listeners) ee()
      }
    }

    function me() {
      return {
        hasRecord: !1,
        releasedScopes: oe.b.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, le.h)(),
        claims: (0, le.h)(),
        counters: (0, le.h)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, le.h)()
      }
    }

    function pe(ee) {
      const Qe = (0, le.h)();
      for (const je in ee) Qe[je] = ee[je];
      return Qe
    }
    const ce = new Pe(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, fe.d.subscribe("connectedGameChanged", (() => {
          (0, we.d)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(ee) {
        if (null === (0, we.d)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, we.d)().websocketUrl), this.queued.push(ee);
        try {
          this.flush()
        } catch (Qe) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", Qe), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const ee = Date.now();
        for (; this.sentAtMs.length > 0 && ee - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const Qe = this.queued.shift();
          Ae.gameBridge.send("achievementRequest", Qe), this.sentAtMs.push(ee)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (ee) {
            this.dropQueued(), console.warn("Dropped achievement requests", ee)
          }
        }), this.sentAtMs[0] + 1e4 - ee))
      }
    })
  },
  45356: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => oe,
      f: () => Ye,
      j: () => re
    });
    var le = je(39891),
      Me = je(4067),
      ae = je(4056),
      Re = je(4058);

    function ne(ee) {
      return (0, Me.e)() || le.i.includes(ee)
    }

    function Ye(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, Me.e)() || (0, le.h)(ee, Qe, je)
    }

    function re(ee, Qe) {
      return Qe === Re.cb || (0, ae.i)(Qe) || ("all" === ee || ee.includes(Qe)) && ne(Qe)
    }
    const oe = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, Me.e)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(oe)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  45350: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => fe
    });
    var le = je(151),
      Me = je(45356),
      ae = je(4056),
      Re = je(39888),
      ne = je(4058);

    function Ye(ee) {
      return (0, ne.bb)(ee, Number.POSITIVE_INFINITY)
    }

    function re(ee) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ye(ee)).reduce(((Qe, je) => Qe + (0, ne._)(ee.achievements[je])), 0)
    }

    function oe(ee, Qe, je) {
      return Ye(ee).filter((le => {
        const Me = ee.achievements[le].progress;
        return (null === Me || void 0 === Me ? void 0 : Me.counter) === Qe && Me.target > je
      }))
    }

    function Ke(ee) {
      const Qe = Qe => (0, Me.f)(ee.scope, Qe),
        je = Qe => (0, Me.f)(ee.scope, Qe, "counter");
      return Object.keys(ee.achievements).every(Qe) && Object.keys(ee.counters).every(je) ? ee : {
        ...ee,
        achievements: (0, le.l)(ee.achievements, Qe),
        counters: (0, le.l)(ee.counters, je)
      }
    }
    class ie {
      constructor(ee, Qe) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = ee => (0, ae.i)(ee) || null !== this.shown.getAchievementSet(ee), this.isKeyShown = ee => {
          var Qe;
          const je = null === (Qe = (0, ae.j)(ee)) || void 0 === Qe ? void 0 : Qe.scope;
          return void 0 !== je && ((0, ae.i)(je) || null !== this.shown.getDefinition(ee))
        }, this.isCounterShown = ee => {
          const Qe = (0, ae.j)(ee);
          if (!Qe) return !1;
          if ((0, ae.i)(Qe.scope)) return !0;
          const je = this.shown.getAchievementSet(Qe.scope);
          return null !== je && Object.hasOwn(je.counters, Qe.name)
        };
        const je = ee.sets.filter((je => je !== ee.globalSet && (0, Me.j)(Qe, je.scope))).map(Ke),
          le = function(ee, Qe) {
            const je = Qe.reduce(((ee, Qe) => ee + Ye(Qe).length), 0),
              le = Qe.filter((ee => Ye(ee).length > 0)).length,
              Me = [...oe(ee, "achievements_unlocked", je), ...oe(ee, "games_mastered", le)],
              ae = Ye(ee).flatMap((Qe => {
                const je = ee.achievements[Qe].progress;
                return "achievement_xp" === (null === je || void 0 === je ? void 0 : je.counter) ? [{
                  id: Qe,
                  target: je.target
                }] : []
              })).sort(((ee, Qe) => ee.target - Qe.target)),
              Re = Ye(ee).filter((ee => !Me.includes(ee) && !ae.some((Qe => Qe.id === ee))));
            let Ke = re(ee, Re) + Qe.reduce(((ee, Qe) => ee + re(Qe)), 0),
              ie = 0;
            for (; ie < ae.length && ae[ie].target <= Ke;) Ke += (0, ne._)(ee.achievements[ae[ie].id]), ie++;
            if (Me.push(...ae.slice(ie).map((ee => ee.id))), 0 === Me.length) return ee;
            const Ae = {
              ...ee.achievements
            };
            for (const ne of Me) delete Ae[ne];
            return {
              ...ee,
              achievements: Ae
            }
          }(Ke(ee.globalSet), je),
          ie = [le, ...je],
          Ae = ie.length === ee.sets.length && ie.every((Qe => ee.sets.includes(Qe)));
        this.shown = Ae ? ee : new Re.c(ie), this.scopes = ie.map((ee => {
          let {
            scope: Qe
          } = ee;
          return Qe
        }))
      }
    }
    const Ae = new WeakMap,
      we = 16;

    function fe(ee, Qe) {
      const je = "all" === Qe ? "*" : [...Qe].sort().join(",");
      let le = Ae.get(ee);
      le || (le = new Map, Ae.set(ee, le));
      let Me = le.get(je);
      return Me || (le.size >= we && le.clear(), Me = new ie(ee, Qe), le.set(je, Me)), Me
    }
  },
  45364: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ne
    });
    var le = je(4056),
      Me = je(4058);

    function ae(ee, Qe) {
      var je, ae;
      const Re = (0, le.j)(Qe),
        ne = Re && ee.getAchievementSet(Re.scope),
        Ye = null === (je = ee.getDefinition(Qe)) || void 0 === je || null === (ae = je.progress) || void 0 === ae ? void 0 : ae.counter;
      return ne && void 0 !== Ye ? (0, Me.X)(ne, Ye).map((ee => (0, le.g)(ne.scope, ee))) : []
    }

    function Re(ee, Qe, je) {
      const le = ee.indexOf(Qe);
      return le >= 0 && le < ee.indexOf(je) ? je : Qe
    }

    function ne(ee, Qe, je) {
      const le = ae(ee, Qe),
        Me = je.map((ee => Re(le, ee, Qe)));
      return [...new Set(Me)]
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);