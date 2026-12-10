export const id = 297;
export const ids = [297];
export const modules = {
  45697: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => HN,
      h: () => KN
    });
    var tN = eN(4183),
      ON = eN(1441),
      VN = eN(40242),
      uN = eN(1521);

    function KN(NN) {
      return `AchievementDifficulty-${NN}`
    }

    function HN(NN) {
      let {
        difficulty: nN,
        labelShown: eN = !0
      } = NN;
      const {
        t: HN
      } = (0, ON.D)(), FN = tN.e.indexOf(nN) + 1;
      return (0, uN.jsxs)("span", {
        className: `AchievementDifficultyPips ${KN(nN)}`,
        children: [(0, uN.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: tN.e.map(((NN, nN) => (0, uN.jsx)("span", {
            className: nN < FN ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, NN)))
        }), (0, uN.jsx)("span", {
          className: eN ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, VN.l)(HN, nN)
        })]
      })
    }
  },
  45717: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => KN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(1441),
      uN = eN(1521);

    function KN(NN) {
      let {
        value: nN,
        target: eN,
        compact: tN = !1
      } = NN;
      const {
        t: KN,
        selectedLanguage: HN
      } = (0, VN.D)(), FN = KN("achievements:progress", {
        value: nN.toLocaleString(HN.code),
        target: eN.toLocaleString(HN.code)
      });
      return (0, uN.jsxs)("div", {
        className: ON()("AchievementProgress", {
          Compact: tN
        }),
        children: [(0, uN.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": eN,
          "aria-valuenow": nN,
          "aria-valuetext": FN,
          children: (0, uN.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*nN/eN)}%`
            }
          })
        }), (0, uN.jsx)("span", {
          className: "AchievementProgressLabel",
          children: FN
        })]
      })
    }
  },
  45726: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => FN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(1441),
      uN = eN(1709),
      KN = eN(40242),
      HN = eN(1521);

    function FN(NN) {
      let {
        rarity: nN,
        className: eN
      } = NN;
      const {
        t: tN,
        selectedLanguage: FN
      } = (0, VN.D)();
      return (0, HN.jsxs)("span", {
        className: ON()("AchievementRarityLabel", `AchievementRarity-${nN.tier}`, eN),
        children: [(0, HN.jsx)(uN.d, {
          name: "gem"
        }), (0, KN.s)(tN, FN.code, nN)]
      })
    }
  },
  45683: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => LN,
      e: () => rN,
      f: () => TN,
      g: () => KN,
      j: () => dN,
      n: () => hN,
      o: () => RN,
      q: () => jN,
      s: () => FN,
      v: () => BN,
      x: () => fN
    });
    var tN = eN(4183),
      ON = eN(45641),
      VN = eN(45688);

    function uN(NN) {
      var nN, eN;
      const tN = NN.filter((NN => null !== NN.unlockedAt)),
        ON = null !== (nN = tN.at(-1)) && void 0 !== nN ? nN : NN[0],
        VN = null !== (eN = NN.slice(null === ON.unlockedAt ? 0 : NN.indexOf(ON) + 1).find((NN => null === NN.unlockedAt))) && void 0 !== eN ? eN : null,
        uN = tN.filter((NN => NN.toClaim));
      return {
        key: NN[0].key,
        tiers: NN,
        face: ON,
        next: VN,
        toClaim: uN
      }
    }

    function KN(NN) {
      if (0 === NN.toClaim.length) return null;
      const nN = NN.toClaim.filter((NN => NN.claimableHere)),
        eN = nN.length > 0 ? nN : NN.toClaim;
      let tN = 0;
      for (const ON of eN) tN += ON.xp;
      return {
        keys: nN.map((NN => NN.key)),
        xp: tN,
        rewards: (0, ON.g)(eN.map((NN => NN.reward))),
        here: nN.length > 0
      }
    }

    function HN(NN) {
      let nN = null;
      for (const eN of NN.toClaim) eN.claimableHere && (null === nN || eN.unlockedAt > nN) && (nN = eN.unlockedAt);
      return nN
    }

    function FN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return rN((0, VN.n)(NN, nN, eN).filter((NN => !(0, tN.cb)(NN.definition, eN))), (0, tN.Y)(nN))
    }

    function fN(NN, nN) {
      return (0, tN.ab)(NN, nN).length > 0
    }

    function rN(NN, nN) {
      const eN = new Map(NN.map((NN => [NN.id, NN]))),
        tN = new Map;
      for (const VN of nN) {
        const NN = VN.ids.flatMap((NN => {
          var nN;
          return null !== (nN = eN.get(NN)) && void 0 !== nN ? nN : []
        }));
        for (const nN of VN.ids) tN.set(nN, NN)
      }
      const ON = [];
      for (const VN of NN) {
        const NN = tN.get(VN.id);
        NN ? NN[0] === VN && ON.push(uN(NN)) : ON.push(uN([VN]))
      }
      return ON
    }

    function dN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const eN = NN.scopes.filter((NN => NN !== tN.bb)),
        ON = NN => {
          if (NN.scope === tN.bb) return eN.length;
          const nN = eN.indexOf(NN.scope);
          return -1 === nN ? eN.length + 1 : nN
        };
      return NN.shown.sets.filter((NN => fN(NN, nN))).sort(((NN, nN) => ON(NN) - ON(nN)))
    }

    function LN(NN, nN) {
      return NN.tiers.some((NN => NN.key === nN))
    }

    function BN(NN, nN) {
      var eN;
      return null !== (eN = NN.tiers.find((NN => NN.key === nN))) && void 0 !== eN ? eN : NN.face
    }

    function jN(NN, nN) {
      return NN.tiers.filter((NN => NN !== nN))
    }

    function TN(NN, nN) {
      var eN;
      return null !== (eN = NN.find((NN => LN(NN, nN)))) && void 0 !== eN ? eN : null
    }

    function hN(NN) {
      var nN, eN;
      let tN = null;
      for (const uN of NN) {
        var ON;
        const {
          next: NN
        } = uN;
        if (!NN || !(0, VN.s)(NN)) continue;
        const nN = null === (ON = tN) || void 0 === ON ? void 0 : ON.next;
        (!nN || (0, VN.d)(NN, nN) < 0) && (tN = uN)
      }
      return null !== (nN = null === (eN = tN) || void 0 === eN ? void 0 : eN.key) && void 0 !== nN ? nN : null
    }

    function RN(NN, nN) {
      var eN, tN, ON, uN, KN;
      let FN = null;
      for (const VN of nN) {
        const NN = HN(VN);
        null !== NN && (null === FN || NN > FN.at) && (FN = {
          key: VN.key,
          at: NN
        })
      }
      if (FN) return FN.key;
      const fN = null === (eN = nN[0]) || void 0 === eN ? void 0 : eN.face.scope,
        rN = void 0 !== fN && NN.scopes.includes(fN) ? hN(nN) : null;
      if (null !== rN) return rN;
      const dN = null !== (tN = null !== (ON = null !== (uN = nN.find((NN => {
        let {
          next: nN
        } = NN;
        return null !== nN && (0, VN.s)(nN)
      }))) && void 0 !== uN ? uN : nN.find((NN => {
        let {
          next: nN
        } = NN;
        return null !== nN && !nN.hidden
      }))) && void 0 !== ON ? ON : nN.find((NN => {
        let {
          next: nN
        } = NN;
        return null !== nN
      }))) && void 0 !== tN ? tN : nN[0];
      return null !== (KN = null === dN || void 0 === dN ? void 0 : dN.key) && void 0 !== KN ? KN : null
    }
  },
  45674: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => rN,
      e: () => FN,
      h: () => LN
    });
    var tN = eN(77),
      ON = eN(45633);

    function VN(NN) {
      let {
        achRarities: nN
      } = NN;
      return new Map(Object.entries(nN).map((NN => {
        let [nN, {
          achPercent: eN,
          achTier: tN
        }] = NN;
        return [nN, {
          percent: eN,
          tier: tN
        }]
      })))
    }
    var uN = eN(1862),
      KN = eN(1375),
      HN = eN(21);

    function FN() {
      const [NN, nN] = (0, tN.useState)((() => ON.achievementClientState.getSnapshot()));
      return (0, tN.useEffect)((() => (nN(ON.achievementClientState.getSnapshot()), ON.achievementClientState.subscribe((() => {
        nN(ON.achievementClientState.getSnapshot())
      })))), []), NN
    }
    const fN = new class {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = NN, this.now = nN, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
      load() {
        const NN = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && NN - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = NN, this.fetchRarities().then((NN => {
          this.mocked || this.set(VN(NN))
        }), (NN => {
          console.error("Failed to load achievement rarities", NN)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(NN) {
        this.mocked = !0, this.set(VN(NN))
      }
      set(NN) {
        this.rarities = NN;
        for (const nN of this.listeners) nN()
      }
    }((async () => uN.d.makeSocialApiRequest("/social/get-achievement-rarity", await KN.userContextManager.getCurrentUserContext())));

    function rN() {
      const [NN, nN] = (0, tN.useState)((() => fN.get()));
      return (0, tN.useEffect)((() => (fN.load(), nN(fN.get()), fN.subscribe((() => {
        nN(fN.get())
      })))), []), NN
    }
    const dN = (0, tN.createContext)(null);

    function LN() {
      const NN = (0, tN.useContext)(dN),
        {
          gameState: nN
        } = (0, HN.s)(["gameState"]),
        {
          hasRecord: eN
        } = FN();
      return null !== NN && void 0 !== NN ? NN : "inGame" === nN && eN
    }
  },
  45708: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => rN,
      d: () => jN,
      g: () => YN,
      k: () => RN,
      n: () => hN,
      r: () => TN,
      s: () => gN
    });
    var tN = eN(77),
      ON = eN(4183),
      VN = eN(45683),
      uN = eN(40242),
      KN = eN(45688);
    const HN = 6e4,
      FN = 60 * HN,
      fN = 24 * FN;

    function rN(NN, nN) {
      const eN = NN - nN;
      return eN <= 0 ? null : eN >= fN ? {
        unit: "days",
        count: Math.floor(eN / fN)
      } : eN >= FN ? {
        unit: "hours",
        count: Math.floor(eN / FN)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(eN / HN))
      }
    }

    function dN(NN) {
      let {
        retiresAt: nN
      } = NN;
      return void 0 === nN ? null : Date.parse(nN)
    }

    function LN(NN) {
      return NN.hidesCountdown ? null : dN(NN)
    }

    function BN(NN, nN) {
      return (0, ON.cb)(NN, nN) ? null : LN(NN)
    }

    function jN(NN, nN) {
      let eN = null;
      for (const tN of NN.tiers) {
        const NN = null === tN.unlockedAt ? BN(tN.definition, nN) : null;
        null !== NN && (null === eN || NN < eN) && (eN = NN)
      }
      return eN
    }

    function TN(NN) {
      const nN = Object.values(NN.achievements).map((NN => {
        var nN;
        return null !== (nN = LN(NN)) && void 0 !== nN ? nN : Number.NaN
      }));
      return nN.length > 0 && !Number.isNaN(nN[0]) && nN.every((NN => NN === nN[0])) ? nN[0] : null
    }

    function hN(NN) {
      if (void 0 === NN.retiresAt) return null;
      const nN = void 0 === NN.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(NN.addedAt);
      return Math.max(nN, Date.parse(NN.retiresAt) - fN)
    }

    function RN(NN, nN, eN, tN) {
      let {
        definition: VN,
        unlockedAt: KN
      } = eN;
      const HN = null === KN ? BN(VN, tN) : null,
        FN = null === HN ? null : rN(HN, tN);
      if (null !== FN) return (0, uN.m)(NN, nN, FN);
      if (!(0, ON.cb)(VN, tN)) return null;
      const fN = hN(VN);
      return null === fN ? NN("achievements:limitedTime") : NN("achievements:limitedTimeOn", {
        date: (0, uN.g)(nN, fN)
      })
    }

    function XN(NN, nN, eN) {
      const tN = Object.keys(nN.achievements).filter((NN => (0, ON.cb)(nN.achievements[NN], eN))).map((eN => (0, KN.h)(NN, nN, eN))).filter((NN => null !== NN.unlockedAt)),
        uN = Object.keys(nN.counters).map((NN => ({
          counter: NN,
          ids: (0, ON.M)(nN, NN)
        })));
      return (0, VN.e)(tN, uN)
    }

    function YN(NN, nN) {
      const eN = [],
        tN = [];
      for (const ON of NN.shown.sets) {
        const uN = XN(NN, ON, nN);
        0 !== uN.length && ((0, VN.x)(ON, nN) ? eN.push(...uN) : tN.push({
          set: ON,
          badges: uN
        }))
      }
      return eN.length > 0 ? [{
        set: null,
        badges: eN
      }, ...tN] : tN
    }

    function gN(NN) {
      const [nN, eN] = (0, tN.useState)(Date.now);
      let VN = Number.POSITIVE_INFINITY;
      for (const tN of NN)
        for (const NN of Object.values(tN.achievements)) {
          const eN = (0, ON.cb)(NN, nN) ? null : dN(NN);
          VN = Math.min(VN, null !== eN && void 0 !== eN ? eN : Number.POSITIVE_INFINITY)
        }
      return (0, tN.useEffect)((() => {
        if (VN === Number.POSITIVE_INFINITY) return;
        const NN = setTimeout((() => {
          eN(Date.now())
        }), Math.min(HN, VN - nN));
        return () => {
          clearTimeout(NN)
        }
      }), [nN, VN]), nN
    }
  },
  45688: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => BN,
      d: () => iN,
      f: () => hN,
      h: () => LN,
      j: () => TN,
      n: () => XN,
      r: () => jN,
      s: () => JN,
      t: () => YN,
      u: () => ZN
    });
    var tN = eN(145),
      ON = eN(4183),
      VN = eN(4177),
      uN = eN(40229),
      KN = eN(45656),
      HN = eN(40266),
      FN = eN(4169);
    const fN = new Map;

    function rN(NN) {
      let nN = fN.get(NN);
      if (!nN) {
        nN = new Map;
        for (const eN of (0, ON.Y)(NN)) eN.ids.forEach(((NN, tN) => {
          nN.set(NN, {
            index: tN + 1,
            count: eN.ids.length
          })
        }));
        fN.set(NN, nN)
      }
      return nN
    }

    function dN(NN, nN) {
      var eN;
      const tN = null === (eN = nN.progress) || void 0 === eN ? void 0 : eN.counter;
      return NN.scope === ON.bb && void 0 !== tN && ON.x.includes(tN)
    }

    function LN(NN, nN, eN) {
      var KN, HN, FN, fN;
      const LN = nN.achievements[eN],
        BN = (0, VN.h)(nN.scope, eN),
        jN = Object.hasOwn(NN.unlocks, BN) ? NN.unlocks[BN] : null,
        TN = null !== jN && !Object.hasOwn(NN.claims, BN),
        hN = null !== (KN = null === (HN = LN.progress) || void 0 === HN ? void 0 : HN.target) && void 0 !== KN ? KN : 0,
        RN = LN.progress && (0, VN.h)(nN.scope, LN.progress.counter),
        XN = RN && Object.hasOwn(NN.counters, RN) ? NN.counters[RN] : 0,
        YN = void 0 !== NN.otherPlayer,
        gN = !YN && null === jN && void 0 !== LN.progress && hN > 1;
      return {
        key: BN,
        scope: nN.scope,
        id: eN,
        definition: LN,
        difficulty: (0, ON.I)(LN),
        xp: (0, ON.$)(LN),
        unlockedAt: jN,
        undated: YN && null !== jN,
        toClaim: TN,
        claimableHere: TN && uN.c.isClaimableIn(BN, NN.rewardScopes),
        reward: uN.c.getReward(BN),
        progress: gN ? {
          value: Math.min(XN, hN),
          target: hN
        } : null,
        tier: null !== (FN = rN(nN).get(eN)) && void 0 !== FN ? FN : null,
        hidden: null === jN && !0 === LN.secret,
        meta: dN(nN, LN),
        progressLimit: (0, ON.N)(nN, LN),
        companion: null === jN ? null : null !== (fN = (0, tN.c)(NN.companions, BN)) && void 0 !== fN ? fN : null,
        countsIn: (0, ON.H)(nN, eN),
        countsInMaxPerMinute: (0, ON.Q)(nN, LN)
      }
    }

    function BN(NN, nN, eN) {
      var ON, VN;
      const FN = (0, tN.g)();
      for (const tN of nN.achUnlocked) FN[tN] = 0;
      return {
        hasRecord: !0,
        releasedScopes: eN,
        shown: (0, KN.d)(uN.c, eN).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: FN,
        claims: FN,
        counters: (0, tN.g)(),
        xp: null !== (ON = NN.achXp) && void 0 !== ON ? ON : 0,
        level: (0, HN.j)(null !== (VN = NN.achXp) && void 0 !== VN ? VN : 0),
        unclaimed: [],
        claimable: [],
        showcase: NN.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, tN.g)(),
        otherPlayer: {
          secrets: nN.achSecrets
        }
      }
    }

    function jN(NN, nN) {
      var eN, ON, VN;
      return null !== (eN = (0, tN.c)(null !== (ON = null === (VN = NN.otherPlayer) || void 0 === VN ? void 0 : VN.secrets) && void 0 !== ON ? ON : {}, nN)) && void 0 !== eN ? eN : 0
    }

    function TN(NN) {
      const nN = new Map;
      for (const {
          definition: tN
        }
        of NN) {
        var eN;
        if (tN.hint) nN.set(tN.hint, (null !== (eN = nN.get(tN.hint)) && void 0 !== eN ? eN : 0) + 1)
      }
      return [...nN]
    }

    function hN(NN, nN) {
      const eN = (0, VN.l)(nN),
        tN = eN && NN.shown.getAchievementSet(eN.scope);
      return tN && Object.hasOwn(tN.achievements, eN.name) ? LN(NN, tN, eN.name) : null
    }

    function RN(NN, nN) {
      return (0, FN.h)(nN) || Object.hasOwn(NN.unlocks, nN)
    }

    function XN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(nN.achievements).map((eN => LN(NN, nN, eN))).filter((nN => RN(NN, nN.key) && (!(0, ON.cb)(nN.definition, eN) || null !== nN.unlockedAt)))
    }

    function YN(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        tN = 0,
        uN = 0,
        KN = 0;
      const HN = [];
      for (const FN of (0, ON.ab)(nN, eN)) {
        const eN = (0, VN.h)(nN.scope, FN);
        if (!RN(NN, eN)) continue;
        HN.push(FN);
        const fN = (0, ON.$)(nN.achievements[FN]);
        KN += fN, Object.hasOwn(NN.unlocks, eN) && (tN++, uN += Object.hasOwn(NN.claims, eN) ? fN : 0)
      }
      return tN = Math.min(HN.length, tN + jN(NN, nN.scope)), {
        scope: nN.scope,
        unlocked: tN,
        total: HN.length,
        toClaim: NN.unclaimed.filter((NN => {
          const eN = (0, VN.l)(NN);
          return (null === eN || void 0 === eN ? void 0 : eN.scope) === nN.scope && HN.includes(eN.name)
        })).length,
        earnedXp: uN,
        totalXp: KN,
        fraction: 0 === HN.length ? 0 : tN / HN.length,
        mastered: HN.length > 0 && tN === HN.length
      }
    }

    function gN(NN) {
      return null === NN.progress ? 0 : NN.progress.value / NN.progress.target
    }

    function JN(NN) {
      return null === NN.unlockedAt && !NN.hidden && !(0, ON.cb)(NN.definition) && null !== NN.progress && NN.progress.value > 0
    }

    function iN(NN, nN) {
      return gN(nN) - gN(NN) || NN.xp - nN.xp
    }
    const wN = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function ZN(NN) {
      let nN = NN,
        eN = "";
      for (const [tN, ON] of wN)
        for (; nN >= tN;) eN += ON, nN -= tN;
      return eN
    }
  },
  40990: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => ON,
      d: () => tN,
      g: () => KN
    });
    const tN = "Plugin|Achievements",
      ON = 8,
      VN = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function uN(NN) {
      return "object" === typeof NN && null !== NN && !Array.isArray(NN)
    }

    function KN(NN) {
      return uN(NN) && VN.includes(NN.achKind) ? NN : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  45739: () => {}
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);