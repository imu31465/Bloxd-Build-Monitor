export const id = 346;
export const ids = [346];
export const modules = {
  45440: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      c: () => SP,
      g: () => fP
    });
    var AP = RP(39953);

    function fP(PP) {
      const JP = new Map;
      for (const AP of PP) {
        var RP;
        if (AP) JP.set(AP.currency, (null !== (RP = JP.get(AP.currency)) && void 0 !== RP ? RP : 0) + AP.amount)
      }
      return [...JP].map((PP => {
        let [JP, RP] = PP;
        return {
          currency: JP,
          amount: RP
        }
      }))
    }

    function sP(PP) {
      let JP = 0;
      for (const RP of PP.achClaims) JP += RP.achXp;
      return {
        keys: PP.achClaims.map((PP => {
          let {
            achKey: JP
          } = PP;
          return JP
        })),
        xp: JP,
        rewards: fP(PP.achClaims.map((PP => {
          let {
            achReward: JP
          } = PP;
          return JP && {
            currency: JP.achCurrency,
            amount: JP.achAmount
          }
        }))),
        newLevel: AP.d ? PP.achNewLevel : null
      }
    }

    function SP(PP, JP) {
      const RP = [PP.newLevel, JP.newLevel].filter((PP => null !== PP));
      return {
        keys: [...PP.keys, ...JP.keys],
        xp: PP.xp + JP.xp,
        rewards: fP([...PP.rewards, ...JP.rewards]),
        newLevel: 0 === RP.length ? null : Math.max(...RP)
      }
    }
  },
  45442: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => yP
    });
    var AP = RP(4063),
      fP = RP(4067),
      sP = RP(39921),
      SP = RP(39937),
      GP = RP(45450),
      lP = RP(37218),
      wP = RP(39953),
      IP = RP(45467),
      gP = RP(4056);
    class jP {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, GP.c)(JP, "all");
        this.record = PP, this.Hg = JP, this.isScopeUnlockable = RP, this.releaseNow = AP
      }
      get release() {
        return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
      }
      isUnlocked(PP) {
        return Object.hasOwn(this.record.unlocks, PP)
      }
      isClaimed(PP) {
        return Object.hasOwn(this.record.claims, PP)
      }
      isClaimable(PP) {
        return this.isUnlocked(PP) && !this.isClaimed(PP) && null !== this.Hg.getDefinition(PP) && this.release.isKeyShown(PP)
      }
      getClaimableKeys() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        return Object.keys(this.record.unlocks).filter((JP => {
          var RP;
          return this.isClaimable(JP) && (null === PP || (null === (RP = (0, AP.i)(JP)) || void 0 === RP ? void 0 : RP.scope) === PP)
        })).sort(((PP, JP) => this.record.unlocks[PP] - this.record.unlocks[JP]))
      }
      getCounter(PP, JP) {
        var RP;
        return PP === fP.nb && fP.E.includes(JP) ? this.getDerivedCounters()[JP] : null !== (RP = this.record.counters[(0, AP.d)(PP, JP)]) && void 0 !== RP ? RP : 0
      }
      getDerivedCounters() {
        const {
          shown: PP
        } = this.release;
        let JP = 0;
        for (const AP in this.record.unlocks) !AP.startsWith(`${fP.nb}/`) && PP.getDefinition(AP) && JP++;
        const RP = PP.sets.filter((JP => JP !== PP.globalSet && this.isSetMastered(JP))).length;
        return {
          modes_played: this.record.modesPlayed.length,
          achievements_unlocked: JP,
          achievement_xp: this.getAchievementXp(),
          games_mastered: RP
        }
      }
      getShownDerivedCounters() {
        const PP = this.getDerivedCounters(),
          JP = {};
        for (const RP of fP.E) {
          const sP = (0, AP.d)(fP.nb, RP);
          this.release.isCounterShown(sP) && (JP[sP] = PP[RP])
        }
        return JP
      }
      getAchievementXp() {
        let PP = 0;
        for (const JP in this.record.claims) {
          const RP = this.Hg.getDefinition(JP);
          RP && this.isUnlocked(JP) && (PP += (0, fP.hb)(RP))
        }
        return PP
      }
      getPlayXp() {
        var PP;
        return Math.floor(null !== (PP = this.record.counters[AP.c]) && void 0 !== PP ? PP : 0) * lP.e
      }
      getXp() {
        return this.getPlayXp() + this.getAchievementXp()
      }
      getLevel() {
        return (0, wP.l)(this.getXp())
      }
      isSetMastered(PP) {
        const JP = (0, fP.kb)(PP);
        return (0, fP.kb)(PP, Number.POSITIVE_INFINITY).length > 0 && JP.length > 0 && JP.every((JP => this.isUnlocked((0, AP.d)(PP.scope, JP))))
      }
      applyIncrement(PP, JP, RP, AP) {
        const fP = this.addToSum(PP, JP, RP);
        return fP ? this.unlockReachedTargets(fP, JP, AP) : []
      }
      unlockCounterTargets(PP, JP, RP) {
        const AP = this.getStoredCounterSet(PP, JP, "sum");
        return AP ? this.unlockReachedTargets(AP, JP, RP) : []
      }
      applyMax(PP, JP, RP, AP) {
        return this.raiseCounter(this.getStoredCounterSet(PP, JP, "max"), PP, JP, RP, AP)
      }
      seedCounter(PP, JP, RP, AP) {
        var fP;
        return this.raiseCounter(null !== (fP = this.getStoredCounterSet(PP, JP, "sum")) && void 0 !== fP ? fP : this.getStoredCounterSet(PP, JP, "max"), PP, JP, RP, AP)
      }
      raiseCounter(PP, JP, RP, fP, sP) {
        var SP;
        if (!PP || !(Number.isSafeInteger(fP) && fP >= 0)) return console.warn(`Ignored achievement counter ${JP}/${RP} raised to ${fP}`), [];
        const GP = (0, AP.d)(JP, RP);
        return fP <= (null !== (SP = this.record.counters[GP]) && void 0 !== SP ? SP : 0) ? [] : (this.record.counters[GP] = fP, this.unlockReachedTargets(PP, RP, sP))
      }
      unlock(PP, JP, RP) {
        return this.unlockWithoutMeta(PP, JP, RP) ? [(0, AP.d)(PP, JP), ...this.evaluateDerivedUnlocks(RP)] : []
      }
      unlockWithoutMeta(PP, JP, RP) {
        const sP = (0, AP.d)(PP, JP),
          SP = this.Hg.getDefinition(sP);
        return !SP || SP.progress || (0, fP.rb)(SP, 1e3 * RP) ? (console.warn(`Ignored direct unlock of achievement ${sP}`), !1) : !(this.isUnlocked(sP) || !this.isScopeUnlockable(PP)) && (this.record.unlocks[sP] = RP, !0)
      }
      takeUnannouncedOutOfGame() {
        const {
          announcedOutOfGame: PP
        } = this.record, JP = gP.f.filter((JP => this.isUnlocked(JP) && !PP.includes(JP)));
        return this.record.announcedOutOfGame = (0, SP.m)([...PP, ...JP]), JP
      }
      markModePlayed(PP, JP) {
        const RP = this.Hg.getModeKey(PP);
        return !this.record.modesPlayed.includes(RP) && this.record.modesPlayed.length < SP.c && this.record.modesPlayed.push(RP), this.evaluateDerivedUnlocks(JP)
      }
      evaluateDerivedUnlocks(PP) {
        const JP = this.release.shown.globalSet,
          RP = [];
        let AP;
        do {
          AP = RP.length;
          const sP = this.getDerivedCounters();
          for (const AP of fP.E) Object.hasOwn(JP.counters, AP) && RP.push(...this.unlockTargetsAt(JP, AP, sP[AP], PP))
        } while (RP.length > AP);
        return RP
      }
      getUnlockSteps(PP) {
        return PP.map((PP => {
          const JP = this.Hg.getDefinition(PP);
          return {
            key: PP,
            unlockedAt: this.record.unlocks[PP],
            xp: JP ? (0, fP.hb)(JP) : 0
          }
        }))
      }
      claimWithoutMeta(PP, JP) {
        const RP = (0, AP.i)(PP);
        return !!(RP && this.isClaimable(PP) && this.isScopeUnlockable(RP.scope)) && (this.record.claims[PP] = JP, !0)
      }
      getClaimSteps(PP) {
        const JP = PP.map((PP => {
          const JP = this.Hg.getDefinition(PP);
          return JP ? (0, fP.hb)(JP) : 0
        }));
        let RP = this.getXp();
        for (const fP of JP) RP -= fP;
        let AP = (0, wP.l)(RP).level;
        return PP.map(((PP, fP) => {
          RP += JP[fP];
          const sP = (0, wP.l)(RP).level,
            SP = {
              key: PP,
              xp: JP[fP],
              newLevel: sP > AP ? sP : null
            };
          return AP = sP, SP
        }))
      }
      setShowcase(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const RP = PP.length <= SP.d && new Set(PP).size === PP.length && PP.every((PP => this.isUnlocked(PP) && null !== this.Hg.getDefinition(PP) && this.release.isKeyShown(PP)));
        return RP && (this.record.showcase = [...PP], this.record.showcaseChosenAt = Math.max(JP, this.record.showcaseChosenAt + 1)), RP
      }
      unlockStoredTargets(PP, JP) {
        const RP = this.Hg.getAchievementSet(PP);
        return RP ? Object.keys(RP.counters).flatMap((PP => "derived" === (0, fP.L)(RP, PP) ? [] : this.unlockReachedTargets(RP, PP, JP))) : []
      }
      getStoredCounterSet(PP, JP, RP) {
        const AP = this.Hg.getAchievementSet(PP);
        return AP && Object.hasOwn(AP.counters, JP) && (0, fP.L)(AP, JP) === RP ? AP : null
      }
      addToSum(PP, JP, RP) {
        var fP;
        const sP = this.getStoredCounterSet(PP, JP, "sum");
        if (!sP || !(Number.isSafeInteger(RP) && RP > 0)) return console.warn(`Ignored achievement increment of ${PP}/${JP} by ${RP}`), null;
        const SP = (0, AP.d)(PP, JP);
        return this.record.counters[SP] = (null !== (fP = this.record.counters[SP]) && void 0 !== fP ? fP : 0) + RP, sP
      }
      unlockReachedTargets(PP, JP, RP) {
        const fP = this.unlockTargetsAt(PP, JP, this.record.counters[(0, AP.d)(PP.scope, JP)], RP);
        return fP.length > 0 ? [...fP, ...this.evaluateDerivedUnlocks(RP)] : []
      }
      unlockTargetsAt(PP, JP, RP, sP) {
        const SP = [];
        if (!this.isScopeUnlockable(PP.scope)) return SP;
        for (const GP of (0, fP.U)(PP, JP)) {
          const JP = (0, AP.d)(PP.scope, GP),
            lP = PP.achievements[GP];
          !(0, fP.rb)(lP, 1e3 * sP) && !this.isUnlocked(JP) && RP >= lP.progress.target && (this.record.unlocks[JP] = sP, this.record.showcase = (0, IP.d)(this.Hg, JP, this.record.showcase), SP.push(JP))
        }
        return SP
      }
    }
    const vP = (0, AP.d)(fP.nb, "modes_played");

    function yP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sP.g;
      const RP = {
          ...(0, SP.g)(),
          unlocks: {
            ...PP.unlocks
          },
          claims: {
            ...PP.claims
          },
          counters: {
            ...PP.counters
          }
        },
        AP = (0, GP.c)(JP, PP.releasedScopes),
        fP = new jP(RP, JP, void 0, AP),
        lP = {
          ...PP.counters
        };
      for (const [sP, SP] of Object.entries(fP.getShownDerivedCounters())) sP !== vP && (lP[sP] = SP);
      const wP = fP.getClaimableKeys();
      return {
        hasRecord: PP.hasRecord,
        releasedScopes: PP.releasedScopes,
        shown: AP.shown,
        scopes: [...PP.scopes],
        rewardScopes: [...PP.rewardScopes],
        unlocks: PP.unlocks,
        claims: PP.claims,
        counters: lP,
        xp: fP.getXp(),
        level: fP.getLevel(),
        unclaimed: wP,
        claimable: wP.filter((RP => JP.isClaimableIn(RP, PP.rewardScopes))),
        showcase: AP.shown.getKnownKeys(PP.showcase),
        creatorGames: PP.creatorGames,
        creatorSet: PP.creatorSet,
        companions: PP.companions,
        ...!0 === PP.hidden && {
          hidden: !0
        }
      }
    }
  },
  45433: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      AchievementClientState: () => xP,
      achievementClientState: () => ZP
    });
    var AP = RP(151),
      fP = RP(23),
      sP = RP(39921),
      SP = RP(40695),
      GP = RP(39937),
      lP = RP(4063),
      wP = RP(45467),
      IP = RP(45458),
      gP = RP(45440),
      jP = RP(45442),
      vP = RP(2404),
      yP = RP(1637),
      zP = RP(1650);
    class pP {
      constructor() {
        this.listeners = new Set, this.held = []
      }
      subscribe(PP) {
        return this.listeners.add(PP), this.held.length > 0 && queueMicrotask((() => {
          const PP = this.held;
          this.held = [];
          for (const JP of PP) this.tell(JP)
        })), () => {
          this.listeners.delete(PP)
        }
      }
      emit(PP) {
        0 === this.listeners.size ? this.held.push(PP) : this.tell(PP)
      }
      dropHeld() {
        this.held = []
      }
      tell(PP) {
        for (const JP of this.listeners) JP(PP)
      }
    }
    class xP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sP.g;
        this.sender = PP, this.Hg = JP, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new pP, this.backfills = new pP, this.claimed = new pP, this.announced = new Set, this.snapshot = this.buildSnapshot(LP())
      }
      getSnapshot() {
        return this.snapshot
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
      onUnlock(PP) {
        return this.unlocks.subscribe(PP)
      }
      onBackfill(PP) {
        return this.backfills.subscribe(PP)
      }
      onClaimed(PP) {
        return this.claimed.subscribe(PP)
      }
      setRequestSender(PP) {
        const JP = this.sender;
        return this.sender = PP, JP
      }
      applyServerMessage(PP) {
        const JP = (0, SP.j)(PP);
        JP && this.apply(JP)
      }
      setShowcase(PP) {
        return PP.length <= GP.d && new Set(PP).size === PP.length && PP.every((PP => Object.hasOwn(this.snapshot.unlocks, PP) && null !== this.snapshot.shown.getDefinition(PP))) && this.sendShown({
          achKind: "setShowcase",
          achKeys: [...PP]
        }, {
          ...this.snapshot,
          showcase: [...PP]
        })
      }
      claim(PP) {
        const JP = [...new Set(PP)].filter((PP => this.snapshot.claimable.includes(PP)));
        let RP = !1;
        for (let AP = 0; AP < JP.length; AP += SP.e) {
          const PP = JP.slice(AP, AP + SP.e);
          if (!this.sendShown({
              achKind: "claim",
              achKeys: PP
            }, this.withClaimed(PP))) break;
          RP = !0
        }
        return RP
      }
      claimAll(PP) {
        const JP = this.snapshot.claimable.filter((JP => {
          var RP;
          return null === PP || (null === (RP = (0, lP.i)(JP)) || void 0 === RP ? void 0 : RP.scope) === PP
        }));
        return JP.length > 0 && this.sendShown({
          achKind: "claimAll",
          achScope: PP
        }, this.withClaimed(JP))
      }
      sendShown(PP, JP) {
        const RP = this.snapshot;
        return this.snapshot = JP, this.notify(), !!this.sender.send(PP) || (this.snapshot === JP && (this.snapshot = RP, this.notify()), !1)
      }
      apply(PP) {
        switch (PP.achKind) {
          case "snapshot":
            return void this.applySnapshot(PP);
          case "unlock":
            return void this.applyUnlock(PP);
          case "claimed": {
            const JP = (0, gP.b)(PP);
            return this.markClaimed(JP.keys), this.claimed.emit(JP), void fP.m.lg("achievementsClaimed")
          }
          case "progress":
            return this.snapshot = this.buildSnapshot({
              ...this.snapshot,
              hasRecord: !0,
              counters: {
                ...this.snapshot.counters,
                ...PP.achCounters
              }
            }), void this.notify();
          case "seeded":
            for (const JP of PP.achKeys) this.announced.add(JP);
            return void this.backfills.emit({
              scope: PP.achScope,
              keys: PP.achKeys
            });
          case "levelUp":
            return;
          case "ui":
            return void this.applyShown(PP.achShown)
        }
      }
      applyShown(PP) {
        const JP = !PP;
        if (JP !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
          if (this.announced.clear(), JP)
            for (const PP of [this.unlocks, this.backfills, this.claimed]) PP.dropHeld();
          this.snapshot = this.buildSnapshot({
            ...LP(),
            ...JP ? {
              hidden: !0
            } : {}
          }), this.notify()
        }
      }
      applySnapshot(PP) {
        var JP;
        const RP = PP.achCreatorSet;
        for (const AP of this.announced) Object.hasOwn(PP.achUnlocks, AP) || this.announced.delete(AP);
        this.snapshot = this.buildSnapshot({
          hasRecord: !0,
          releasedScopes: null !== (JP = PP.achReleasedScopes) && void 0 !== JP ? JP : [],
          scopes: PP.achScopes,
          rewardScopes: PP.achRewardScopes,
          unlocks: HP(PP.achUnlocks),
          claims: HP(PP.achClaims),
          counters: HP(PP.achCounters),
          companions: HP(PP.achCompanions),
          showcase: PP.achShowcase,
          creatorGames: PP.achCreatorGames.map((PP => {
            let {
              achScope: JP,
              achGameName: RP,
              achPlayedAt: AP
            } = PP;
            return {
              scope: JP,
              name: RP,
              playedAt: AP
            }
          })),
          creatorSet: RP && {
            game: {
              scope: RP.achScope,
              name: RP.achGameName
            },
            achievements: RP.achAchievements.map((PP => {
              let {
                achId: JP,
                achTitle: RP,
                achDescription: AP,
                achTarget: fP
              } = PP;
              return {
                id: JP,
                title: RP,
                description: AP,
                ...null === fP ? {} : {
                  target: fP
                }
              }
            }))
          }
        }), this.notify()
      }
      applyUnlock(PP) {
        const {
          achKey: JP
        } = PP;
        if (this.announced.has(JP)) return;
        this.announced.add(JP);
        const RP = {
            ...this.snapshot.unlocks,
            [JP]: PP.achUnlockedAt
          },
          AP = (0, wP.d)(this.Hg, JP, this.snapshot.showcase),
          fP = this.withCreatorGameFirst(JP, PP.achUnlockedAt),
          sP = PP.achWith,
          SP = null === sP ? this.snapshot.companions : {
            ...this.snapshot.companions,
            [JP]: sP
          };
        this.snapshot = this.buildSnapshot({
          ...this.snapshot,
          hasRecord: !0,
          unlocks: RP,
          showcase: AP,
          creatorGames: fP,
          companions: SP
        }), this.notify(), this.unlocks.emit({
          key: JP,
          unlockedAt: PP.achUnlockedAt,
          companion: sP
        })
      }
      markClaimed(PP) {
        const JP = this.withClaimed(PP);
        JP !== this.snapshot && (this.snapshot = JP, this.notify())
      }
      withClaimed(PP) {
        const JP = PP.filter((PP => !Object.hasOwn(this.snapshot.claims, PP)));
        if (0 === JP.length) return this.snapshot;
        const RP = Math.floor(Date.now() / 1e3),
          AP = HP(this.snapshot.claims);
        for (const fP of JP) AP[fP] = RP;
        return this.buildSnapshot({
          ...this.snapshot,
          claims: AP
        })
      }
      withCreatorGameFirst(PP, JP) {
        var RP;
        const {
          creatorGames: AP,
          creatorSet: fP
        } = this.snapshot, sP = null === (RP = (0, lP.i)(PP)) || void 0 === RP ? void 0 : RP.scope;
        if (!fP || sP !== fP.game.scope) return AP;
        const SP = AP.filter((PP => PP.scope !== sP));
        return [{
          scope: sP,
          name: fP.game.name,
          playedAt: JP
        }, ...SP].slice(0, GP.j)
      }
      buildSnapshot(PP) {
        return (0, jP.c)(PP, this.Hg)
      }
      notify() {
        for (const PP of this.listeners) PP()
      }
    }

    function LP() {
      return {
        hasRecord: !1,
        releasedScopes: IP.e.releasedSets,
        scopes: [],
        rewardScopes: [],
        unlocks: (0, AP.h)(),
        claims: (0, AP.h)(),
        counters: (0, AP.h)(),
        showcase: [],
        creatorGames: [],
        creatorSet: null,
        companions: (0, AP.h)()
      }
    }

    function HP(PP) {
      const JP = (0, AP.h)();
      for (const RP in PP) JP[RP] = PP[RP];
      return JP
    }
    const ZP = new xP(new class {
      constructor() {
        this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, zP.e.subscribe("connectedGameChanged", (() => {
          (0, yP.c)().websocketUrl !== this.queuedFor && this.dropQueued()
        }))
      }
      send(PP) {
        if (null === (0, yP.c)().websocketUrl) return !1;
        0 === this.queued.length && (this.queuedFor = (0, yP.c)().websocketUrl), this.queued.push(PP);
        try {
          this.flush()
        } catch (JP) {
          return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", JP), !1
        }
        return !0
      }
      dropQueued() {
        this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      flush() {
        const PP = Date.now();
        for (; this.sentAtMs.length > 0 && PP - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
        for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
          const JP = this.queued.shift();
          vP.gameBridge.send("achievementRequest", JP), this.sentAtMs.push(PP)
        }
        this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
          this.timer = null;
          try {
            this.flush()
          } catch (PP) {
            this.dropQueued(), console.warn("Dropped achievement requests", PP)
          }
        }), this.sentAtMs[0] + 1e4 - PP))
      }
    })
  },
  45458: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => IP,
      f: () => lP,
      h: () => wP
    });
    var AP = RP(39927),
      fP = RP(4070),
      sP = RP(4063),
      SP = RP(4067);

    function GP(PP) {
      return (0, fP.e)() || AP.h.includes(PP)
    }

    function lP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
      return (0, fP.e)() || (0, AP.g)(PP, JP, RP)
    }

    function wP(PP, JP) {
      return JP === SP.nb || (0, sP.g)(JP) || ("all" === PP || PP.includes(JP)) && GP(JP)
    }
    const IP = {
      writes: !0,
      ui: !0,
      disabledScopes: [],
      releasedSets: (0, fP.e)() ? "all" : [],
      reason: "",
      by: "",
      changedAtMs: 0
    };
    new Set(Object.keys(IP)), new Set(["rewards", "unreleasedSets", "playXpRates"])
  },
  45450: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => zP
    });
    var AP = RP(151),
      fP = RP(45458),
      sP = RP(4063),
      SP = RP(39921),
      GP = RP(4067);

    function lP(PP) {
      return (0, GP.kb)(PP, Number.POSITIVE_INFINITY)
    }

    function wP(PP) {
      return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lP(PP)).reduce(((JP, RP) => JP + (0, GP.hb)(PP.achievements[RP])), 0)
    }

    function IP(PP, JP, RP) {
      return lP(PP).filter((AP => {
        const fP = PP.achievements[AP].progress;
        return (null === fP || void 0 === fP ? void 0 : fP.counter) === JP && fP.target > RP
      }))
    }

    function gP(PP) {
      const JP = JP => (0, fP.f)(PP.scope, JP),
        RP = JP => (0, fP.f)(PP.scope, JP, "counter");
      return Object.keys(PP.achievements).every(JP) && Object.keys(PP.counters).every(RP) ? PP : {
        ...PP,
        achievements: (0, AP.k)(PP.achievements, JP),
        counters: (0, AP.k)(PP.counters, RP)
      }
    }
    class jP {
      constructor(PP, JP) {
        this.shown = void 0, this.scopes = void 0, this.isScopeShown = PP => (0, sP.g)(PP) || null !== this.shown.getAchievementSet(PP), this.isKeyShown = PP => {
          var JP;
          const RP = null === (JP = (0, sP.i)(PP)) || void 0 === JP ? void 0 : JP.scope;
          return void 0 !== RP && ((0, sP.g)(RP) || null !== this.shown.getDefinition(PP))
        }, this.isCounterShown = PP => {
          const JP = (0, sP.i)(PP);
          if (!JP) return !1;
          if ((0, sP.g)(JP.scope)) return !0;
          const RP = this.shown.getAchievementSet(JP.scope);
          return null !== RP && Object.hasOwn(RP.counters, JP.name)
        };
        const RP = PP.sets.filter((RP => RP !== PP.globalSet && (0, fP.h)(JP, RP.scope))).map(gP),
          AP = function(PP, JP) {
            const RP = JP.reduce(((PP, JP) => PP + lP(JP).length), 0),
              AP = JP.filter((PP => lP(PP).length > 0)).length,
              fP = [...IP(PP, "achievements_unlocked", RP), ...IP(PP, "games_mastered", AP)],
              sP = lP(PP).flatMap((JP => {
                const RP = PP.achievements[JP].progress;
                return "achievement_xp" === (null === RP || void 0 === RP ? void 0 : RP.counter) ? [{
                  id: JP,
                  target: RP.target
                }] : []
              })).sort(((PP, JP) => PP.target - JP.target)),
              SP = lP(PP).filter((PP => !fP.includes(PP) && !sP.some((JP => JP.id === PP))));
            let gP = wP(PP, SP) + JP.reduce(((PP, JP) => PP + wP(JP)), 0),
              jP = 0;
            for (; jP < sP.length && sP[jP].target <= gP;) gP += (0, GP.hb)(PP.achievements[sP[jP].id]), jP++;
            if (fP.push(...sP.slice(jP).map((PP => PP.id))), 0 === fP.length) return PP;
            const vP = {
              ...PP.achievements
            };
            for (const GP of fP) delete vP[GP];
            return {
              ...PP,
              achievements: vP
            }
          }(gP(PP.globalSet), RP),
          jP = [AP, ...RP],
          vP = jP.length === PP.sets.length && jP.every((JP => PP.sets.includes(JP)));
        this.shown = vP ? PP : new SP.e(jP), this.scopes = jP.map((PP => {
          let {
            scope: JP
          } = PP;
          return JP
        }))
      }
    }
    const vP = new WeakMap,
      yP = 16;

    function zP(PP, JP) {
      const RP = "all" === JP ? "*" : [...JP].sort().join(",");
      let AP = vP.get(PP);
      AP || (AP = new Map, vP.set(PP, AP));
      let fP = AP.get(RP);
      return fP || (AP.size >= yP && AP.clear(), fP = new jP(PP, JP), AP.set(RP, fP)), fP
    }
  },
  45467: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => GP
    });
    var AP = RP(4063),
      fP = RP(4067);

    function sP(PP, JP) {
      var RP, sP;
      const SP = (0, AP.i)(JP),
        GP = SP && PP.getAchievementSet(SP.scope),
        lP = null === (RP = PP.getDefinition(JP)) || void 0 === RP || null === (sP = RP.progress) || void 0 === sP ? void 0 : sP.counter;
      return GP && void 0 !== lP ? (0, fP.cb)(GP, lP).map((PP => (0, AP.d)(GP.scope, PP))) : []
    }

    function SP(PP, JP, RP) {
      const AP = PP.indexOf(JP);
      return AP >= 0 && AP < PP.indexOf(RP) ? RP : JP
    }

    function GP(PP, JP, RP) {
      const AP = sP(PP, JP),
        fP = RP.map((PP => SP(AP, PP, JP)));
      return [...new Set(fP)]
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);