export const id = 321;
export const ids = [321];
export const modules = {
  45045: (II, JI, iI) => {
    iI.d(JI, {
      e: () => wI,
      h: () => gI
    });
    var pI = iI(4572),
      rI = iI(1566),
      mI = iI(42071),
      EI = iI(1453);

    function gI(II) {
      return `AchievementDifficulty-${II}`
    }

    function wI(II) {
      let {
        difficulty: JI,
        labelShown: iI = !0
      } = II;
      const {
        t: wI
      } = (0, rI.D)(), MI = pI.g.indexOf(JI) + 1;
      return (0, EI.jsxs)("span", {
        className: `AchievementDifficultyPips ${gI(JI)}`,
        children: [(0, EI.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: pI.g.map(((II, JI) => (0, EI.jsx)("span", {
            className: JI < MI ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, II)))
        }), (0, EI.jsx)("span", {
          className: iI ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, mI.o)(wI, JI)
        })]
      })
    }
  },
  45066: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(1566),
      EI = iI(1453);

    function gI(II) {
      let {
        value: JI,
        target: iI,
        compact: pI = !1
      } = II;
      const {
        t: gI,
        selectedLanguage: wI
      } = (0, mI.D)(), MI = gI("achievements:progress", {
        value: JI.toLocaleString(wI.code),
        target: iI.toLocaleString(wI.code)
      });
      return (0, EI.jsxs)("div", {
        className: rI()("AchievementProgress", {
          Compact: pI
        }),
        children: [(0, EI.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": iI,
          "aria-valuenow": JI,
          "aria-valuetext": MI,
          children: (0, EI.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*JI/iI)}%`
            }
          })
        }), (0, EI.jsx)("span", {
          className: "AchievementProgressLabel",
          children: MI
        })]
      })
    }
  },
  45074: (II, JI, iI) => {
    iI.d(JI, {
      e: () => MI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(1566),
      EI = iI(1908),
      gI = iI(42071),
      wI = iI(1453);

    function MI(II) {
      let {
        rarity: JI,
        className: iI
      } = II;
      const {
        t: pI,
        selectedLanguage: MI
      } = (0, mI.D)();
      return (0, wI.jsxs)("span", {
        className: rI()("AchievementRarityLabel", `AchievementRarity-${JI.tier}`, iI),
        children: [(0, wI.jsx)(EI.d, {
          name: "gem"
        }), (0, gI.x)(pI, MI.code, JI)]
      })
    }
  },
  45023: (II, JI, iI) => {
    iI.d(JI, {
      C: () => uI,
      b: () => eI,
      e: () => xI,
      h: () => LI,
      i: () => gI,
      l: () => kI,
      n: () => XI,
      r: () => HI,
      s: () => DI,
      w: () => MI,
      z: () => PI
    });
    var pI = iI(4572),
      rI = iI(44968),
      mI = iI(45028);

    function EI(II) {
      var JI, iI;
      const pI = II.filter((II => null !== II.unlockedAt)),
        rI = null !== (JI = pI.at(-1)) && void 0 !== JI ? JI : II[0],
        mI = null !== (iI = II.slice(null === rI.unlockedAt ? 0 : II.indexOf(rI) + 1).find((II => null === II.unlockedAt))) && void 0 !== iI ? iI : null,
        EI = pI.filter((II => II.toClaim));
      return {
        key: II[0].key,
        tiers: II,
        face: rI,
        next: mI,
        toClaim: EI
      }
    }

    function gI(II) {
      if (0 === II.toClaim.length) return null;
      const JI = II.toClaim.filter((II => II.claimableHere)),
        iI = JI.length > 0 ? JI : II.toClaim;
      let pI = 0;
      for (const rI of iI) pI += rI.xp;
      return {
        keys: JI.map((II => II.key)),
        xp: pI,
        rewards: (0, rI.i)(iI.map((II => II.reward))),
        here: JI.length > 0
      }
    }

    function wI(II) {
      let JI = null;
      for (const iI of II.toClaim) iI.claimableHere && (null === JI || iI.unlockedAt > JI) && (JI = iI.unlockedAt);
      return JI
    }

    function MI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return xI((0, mI.o)(II, JI, iI).filter((II => !(0, pI.nb)(II.definition, iI))), (0, pI.fb)(JI))
    }

    function uI(II, JI) {
      return (0, pI.lb)(II, JI).length > 0
    }

    function xI(II, JI) {
      const iI = new Map(II.map((II => [II.id, II]))),
        pI = new Map;
      for (const mI of JI) {
        const II = mI.ids.flatMap((II => {
          var JI;
          return null !== (JI = iI.get(II)) && void 0 !== JI ? JI : []
        }));
        for (const JI of mI.ids) pI.set(JI, II)
      }
      const rI = [];
      for (const mI of II) {
        const II = pI.get(mI.id);
        II ? II[0] === mI && rI.push(EI(II)) : rI.push(EI([mI]))
      }
      return rI
    }

    function kI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const iI = II.scopes.filter((II => II !== pI.mb)),
        rI = II => {
          if (II.scope === pI.mb) return iI.length;
          const JI = iI.indexOf(II.scope);
          return -1 === JI ? iI.length + 1 : JI
        };
      return II.shown.sets.filter((II => uI(II, JI))).sort(((II, JI) => rI(II) - rI(JI)))
    }

    function eI(II, JI) {
      return II.tiers.some((II => II.key === JI))
    }

    function PI(II, JI) {
      var iI;
      return null !== (iI = II.tiers.find((II => II.key === JI))) && void 0 !== iI ? iI : II.face
    }

    function DI(II, JI) {
      return II.tiers.filter((II => II !== JI))
    }

    function LI(II, JI) {
      var iI;
      return null !== (iI = II.find((II => eI(II, JI)))) && void 0 !== iI ? iI : null
    }

    function XI(II) {
      var JI, iI;
      let pI = null;
      for (const EI of II) {
        var rI;
        const {
          next: II
        } = EI;
        if (!II || !(0, mI.t)(II)) continue;
        const JI = null === (rI = pI) || void 0 === rI ? void 0 : rI.next;
        (!JI || (0, mI.e)(II, JI) < 0) && (pI = EI)
      }
      return null !== (JI = null === (iI = pI) || void 0 === iI ? void 0 : iI.key) && void 0 !== JI ? JI : null
    }

    function HI(II, JI) {
      var iI, pI, rI, EI, gI;
      let MI = null;
      for (const mI of JI) {
        const II = wI(mI);
        null !== II && (null === MI || II > MI.at) && (MI = {
          key: mI.key,
          at: II
        })
      }
      if (MI) return MI.key;
      const uI = null === (iI = JI[0]) || void 0 === iI ? void 0 : iI.face.scope,
        xI = void 0 !== uI && II.scopes.includes(uI) ? XI(JI) : null;
      if (null !== xI) return xI;
      const kI = null !== (pI = null !== (rI = null !== (EI = JI.find((II => {
        let {
          next: JI
        } = II;
        return null !== JI && (0, mI.t)(JI)
      }))) && void 0 !== EI ? EI : JI.find((II => {
        let {
          next: JI
        } = II;
        return null !== JI && !JI.hidden
      }))) && void 0 !== rI ? rI : JI.find((II => {
        let {
          next: JI
        } = II;
        return null !== JI
      }))) && void 0 !== pI ? pI : JI[0];
      return null !== (gI = null === kI || void 0 === kI ? void 0 : kI.key) && void 0 !== gI ? gI : null
    }
  },
  45008: (II, JI, iI) => {
    iI.d(JI, {
      b: () => xI,
      f: () => MI,
      j: () => eI
    });
    var pI = iI(66),
      rI = iI(44965);

    function mI(II) {
      let {
        achRarities: JI
      } = II;
      return new Map(Object.entries(JI).map((II => {
        let [JI, {
          achPercent: iI,
          achTier: pI
        }] = II;
        return [JI, {
          percent: iI,
          tier: pI
        }]
      })))
    }
    var EI = iI(2066),
      gI = iI(1488),
      wI = iI(12);

    function MI() {
      const [II, JI] = (0, pI.useState)((() => rI.achievementClientState.getSnapshot()));
      return (0, pI.useEffect)((() => (JI(rI.achievementClientState.getSnapshot()), rI.achievementClientState.subscribe((() => {
        JI(rI.achievementClientState.getSnapshot())
      })))), []), II
    }
    const uI = new class {
      constructor(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = II, this.now = JI, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      load() {
        const II = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && II - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = II, this.fetchRarities().then((II => {
          this.mocked || this.set(mI(II))
        }), (II => {
          console.error("Failed to load achievement rarities", II)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(II) {
        this.mocked = !0, this.set(mI(II))
      }
      set(II) {
        this.rarities = II;
        for (const JI of this.listeners) JI()
      }
    }((async () => EI.e.makeSocialApiRequest("/social/get-achievement-rarity", await gI.userContextManager.getCurrentUserContext())));

    function xI() {
      const [II, JI] = (0, pI.useState)((() => uI.get()));
      return (0, pI.useEffect)((() => (uI.load(), JI(uI.get()), uI.subscribe((() => {
        JI(uI.get())
      })))), []), II
    }
    const kI = (0, pI.createContext)(null);

    function eI() {
      const II = (0, pI.useContext)(kI),
        {
          gameState: JI
        } = (0, wI.o)(["gameState"]),
        {
          hasRecord: iI
        } = MI();
      return null !== II && void 0 !== II ? II : "inGame" === JI && iI
    }
  },
  45060: (II, JI, iI) => {
    iI.d(JI, {
      c: () => xI,
      d: () => DI,
      f: () => hI,
      i: () => HI,
      l: () => XI,
      p: () => LI,
      r: () => ZI
    });
    var pI = iI(66),
      rI = iI(4572),
      mI = iI(45023),
      EI = iI(42071),
      gI = iI(45028);
    const wI = 6e4,
      MI = 60 * wI,
      uI = 24 * MI;

    function xI(II, JI) {
      const iI = II - JI;
      return iI <= 0 ? null : iI >= uI ? {
        unit: "days",
        count: Math.floor(iI / uI)
      } : iI >= MI ? {
        unit: "hours",
        count: Math.floor(iI / MI)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(iI / wI))
      }
    }

    function kI(II) {
      let {
        retiresAt: JI
      } = II;
      return void 0 === JI ? null : Date.parse(JI)
    }

    function eI(II) {
      return II.hidesCountdown ? null : kI(II)
    }

    function PI(II, JI) {
      return (0, rI.nb)(II, JI) ? null : eI(II)
    }

    function DI(II, JI) {
      let iI = null;
      for (const pI of II.tiers) {
        const II = null === pI.unlockedAt ? PI(pI.definition, JI) : null;
        null !== II && (null === iI || II < iI) && (iI = II)
      }
      return iI
    }

    function LI(II) {
      const JI = Object.values(II.achievements).map((II => {
        var JI;
        return null !== (JI = eI(II)) && void 0 !== JI ? JI : Number.NaN
      }));
      return JI.length > 0 && !Number.isNaN(JI[0]) && JI.every((II => II === JI[0])) ? JI[0] : null
    }

    function XI(II) {
      if (void 0 === II.retiresAt) return null;
      const JI = void 0 === II.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(II.addedAt);
      return Math.max(JI, Date.parse(II.retiresAt) - uI)
    }

    function HI(II, JI, iI, pI) {
      let {
        definition: mI,
        unlockedAt: gI
      } = iI;
      const wI = null === gI ? PI(mI, pI) : null,
        MI = null === wI ? null : xI(wI, pI);
      if (null !== MI) return (0, EI.r)(II, JI, MI);
      if (!(0, rI.nb)(mI, pI)) return null;
      const uI = XI(mI);
      return null === uI ? II("achievements:limitedTime") : II("achievements:limitedTimeOn", {
        date: (0, EI.f)(JI, uI)
      })
    }

    function qI(II, JI, iI) {
      const pI = Object.keys(JI.achievements).filter((II => (0, rI.nb)(JI.achievements[II], iI))).map((iI => (0, gI.k)(II, JI, iI))).filter((II => null !== II.unlockedAt)),
        EI = Object.keys(JI.counters).map((II => ({
          counter: II,
          ids: (0, rI.S)(JI, II)
        })));
      return (0, mI.e)(pI, EI)
    }

    function hI(II, JI) {
      const iI = [],
        pI = [];
      for (const rI of II.shown.sets) {
        const EI = qI(II, rI, JI);
        0 !== EI.length && ((0, mI.C)(rI, JI) ? iI.push(...EI) : pI.push({
          set: rI,
          badges: EI
        }))
      }
      return iI.length > 0 ? [{
        set: null,
        badges: iI
      }, ...pI] : pI
    }

    function ZI(II) {
      const [JI, iI] = (0, pI.useState)(Date.now);
      let mI = Number.POSITIVE_INFINITY;
      for (const pI of II)
        for (const II of Object.values(pI.achievements)) {
          const iI = (0, rI.nb)(II, JI) ? null : kI(II);
          mI = Math.min(mI, null !== iI && void 0 !== iI ? iI : Number.POSITIVE_INFINITY)
        }
      return (0, pI.useEffect)((() => {
        if (mI === Number.POSITIVE_INFINITY) return;
        const II = setTimeout((() => {
          iI(Date.now())
        }), Math.min(wI, mI - JI));
        return () => {
          clearTimeout(II)
        }
      }), [JI, mI]), JI
    }
  },
  45028: (II, JI, iI) => {
    iI.d(JI, {
      A: () => nI,
      d: () => PI,
      e: () => yI,
      g: () => XI,
      k: () => eI,
      l: () => LI,
      o: () => qI,
      r: () => DI,
      t: () => KI,
      w: () => hI
    });
    var pI = iI(139),
      rI = iI(4572),
      mI = iI(4566),
      EI = iI(38357),
      gI = iI(44991),
      wI = iI(41661),
      MI = iI(4548);
    const uI = new Map;

    function xI(II) {
      let JI = uI.get(II);
      if (!JI) {
        JI = new Map;
        for (const iI of (0, rI.fb)(II)) iI.ids.forEach(((II, pI) => {
          JI.set(II, {
            index: pI + 1,
            count: iI.ids.length
          })
        }));
        uI.set(II, JI)
      }
      return JI
    }

    function kI(II, JI) {
      var iI;
      const pI = null === (iI = JI.progress) || void 0 === iI ? void 0 : iI.counter;
      return II.scope === rI.mb && void 0 !== pI && rI.C.includes(pI)
    }

    function eI(II, JI, iI) {
      var gI, wI, MI, uI;
      const eI = JI.achievements[iI],
        PI = (0, mI.e)(JI.scope, iI),
        DI = Object.hasOwn(II.unlocks, PI) ? II.unlocks[PI] : null,
        LI = II.unclaimed.includes(PI),
        XI = null !== (gI = null === (wI = eI.progress) || void 0 === wI ? void 0 : wI.target) && void 0 !== gI ? gI : 0,
        HI = eI.progress && (0, mI.e)(JI.scope, eI.progress.counter),
        qI = HI && Object.hasOwn(II.counters, HI) ? II.counters[HI] : 0,
        hI = void 0 !== II.otherPlayer,
        ZI = !hI && null === DI && void 0 !== eI.progress && XI > 1;
      return {
        key: PI,
        scope: JI.scope,
        id: iI,
        definition: eI,
        difficulty: (0, rI.P)(eI),
        xp: (0, rI.ib)(eI),
        unlockedAt: DI,
        undated: hI && null !== DI,
        toClaim: LI,
        claimableHere: LI && EI.d.isClaimableIn(PI, II.rewardScopes),
        reward: EI.d.getReward(PI),
        progress: ZI ? {
          value: Math.min(qI, XI),
          target: XI
        } : null,
        tier: null !== (MI = xI(JI).get(iI)) && void 0 !== MI ? MI : null,
        hidden: null === DI && !0 === eI.secret,
        meta: kI(JI, eI),
        progressLimit: (0, rI.V)(JI, eI),
        companion: null === DI ? null : null !== (uI = (0, pI.b)(II.companions, PI)) && void 0 !== uI ? uI : null,
        countsIn: (0, rI.N)(JI, iI),
        countsInMaxPerMinute: (0, rI.X)(JI, eI)
      }
    }

    function PI(II, JI, iI) {
      var rI, mI;
      const MI = (0, pI.j)();
      for (const pI of JI.achUnlocked) MI[pI] = 0;
      return {
        hasRecord: !0,
        releasedScopes: iI,
        shown: (0, gI.e)(EI.d, iI).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: MI,
        claims: MI,
        counters: (0, pI.j)(),
        xp: null !== (rI = II.achXp) && void 0 !== rI ? rI : 0,
        level: (0, wI.g)(null !== (mI = II.achXp) && void 0 !== mI ? mI : 0),
        unclaimed: [],
        claimable: [],
        showcase: II.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, pI.j)(),
        otherPlayer: {
          secrets: JI.achSecrets
        }
      }
    }

    function DI(II, JI) {
      var iI, rI, mI;
      return null !== (iI = (0, pI.b)(null !== (rI = null === (mI = II.otherPlayer) || void 0 === mI ? void 0 : mI.secrets) && void 0 !== rI ? rI : {}, JI)) && void 0 !== iI ? iI : 0
    }

    function LI(II) {
      const JI = new Map;
      for (const {
          definition: pI
        }
        of II) {
        var iI;
        if (pI.hint) JI.set(pI.hint, (null !== (iI = JI.get(pI.hint)) && void 0 !== iI ? iI : 0) + 1)
      }
      return [...JI]
    }

    function XI(II, JI) {
      const iI = (0, mI.j)(JI),
        pI = iI && II.shown.getAchievementSet(iI.scope);
      return pI && Object.hasOwn(pI.achievements, iI.name) ? eI(II, pI, iI.name) : null
    }

    function HI(II, JI) {
      return (0, MI.f)(JI) || Object.hasOwn(II.unlocks, JI)
    }

    function qI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(JI.achievements).map((iI => eI(II, JI, iI))).filter((JI => HI(II, JI.key) && (!(0, rI.nb)(JI.definition, iI) || null !== JI.unlockedAt)))
    }

    function hI(II, JI) {
      let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        pI = 0,
        EI = 0,
        gI = 0;
      const wI = [];
      for (const MI of (0, rI.lb)(JI, iI)) {
        const iI = (0, mI.e)(JI.scope, MI);
        if (!HI(II, iI)) continue;
        wI.push(MI);
        const uI = (0, rI.ib)(JI.achievements[MI]);
        gI += uI, Object.hasOwn(II.unlocks, iI) && (pI++, EI += Object.hasOwn(II.claims, iI) ? uI : 0)
      }
      return pI = Math.min(wI.length, pI + DI(II, JI.scope)), {
        scope: JI.scope,
        unlocked: pI,
        total: wI.length,
        toClaim: II.unclaimed.filter((II => {
          const iI = (0, mI.j)(II);
          return (null === iI || void 0 === iI ? void 0 : iI.scope) === JI.scope && wI.includes(iI.name)
        })).length,
        earnedXp: EI,
        totalXp: gI,
        fraction: 0 === wI.length ? 0 : pI / wI.length,
        mastered: wI.length > 0 && pI === wI.length
      }
    }

    function ZI(II) {
      return null === II.progress ? 0 : II.progress.value / II.progress.target
    }

    function KI(II) {
      return null === II.unlockedAt && !II.hidden && !(0, rI.nb)(II.definition) && null !== II.progress && II.progress.value > 0
    }

    function yI(II, JI) {
      return ZI(JI) - ZI(II) || II.xp - JI.xp
    }
    const cI = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function nI(II) {
      let JI = II,
        iI = "";
      for (const [pI, rI] of cI)
        for (; JI >= pI;) iI += rI, JI -= pI;
      return iI
    }
  },
  42082: (II, JI, iI) => {
    iI.d(JI, {
      e: () => ZI,
      f: () => DI,
      g: () => KI
    });
    var pI = iI(66),
      rI = iI(2285),
      mI = iI.n(rI),
      EI = iI(765),
      gI = iI(784),
      wI = iI(2462),
      MI = iI(2066),
      uI = iI(2308),
      xI = iI(2300),
      kI = iI(1481);
    const eI = new(mI())({
        ttl: 6e4,
        max: 100
      }),
      PI = new Set;

    function DI() {
      eI.clear();
      for (const II of PI) II()
    }

    function LI(II) {
      var JI, iI, pI;
      return `${null!==(JI=II.playerUrlId)&&void 0!==JI?JI:""}|${null!==(iI=II.playerLowerCaseName)&&void 0!==iI?iI:""}|${null!==(pI=II.achScope)&&void 0!==pI?pI:""}|${!0===II.achAll}`
    }
    const XI = new Set([420, 435]),
      HI = new WeakSet;
    const qI = 1500;

    function hI(II, JI) {
      const iI = LI(JI),
        pI = eI.get(iI);
      if ((null === pI || void 0 === pI ? void 0 : pI.userContext) === II) return pI.response;
      const rI = async function(II, JI) {
        try {
          return await II()
        } catch (pI) {
          var iI;
          if (!(pI instanceof EI.b) || 429 !== pI.httpCode) throw pI;
          if (await (0, gI.L)((0, uI.h)(Math.max(qI, null !== (iI = pI.retryAfterMs) && void 0 !== iI ? iI : 0))), !JI()) throw HI.add(pI), pI;
          return II()
        }
      }((() => MI.e.makeSocialApiRequest("/social/get-player-achievements", II, JI)), (() => {
        var II;
        return (null === (II = eI.get(iI)) || void 0 === II ? void 0 : II.response) === rI
      })).then((II => function(II) {
        var JI, iI;
        return null === II.achView ? II : {
          ...II,
          achReleasedScopes: null !== (JI = II.achReleasedScopes) && void 0 !== JI ? JI : [],
          achOwnAll: null !== (iI = II.achOwnAll) && void 0 !== iI ? iI : null
        }
      }(II)));
      return eI.set(iI, {
        userContext: II,
        response: rI
      }), rI.catch((II => {
        var JI;
        ! function(II) {
          II instanceof EI.b && XI.has(II.httpCode) || II instanceof Error && HI.has(II) || (0, wI.reportClientError)("uncaught", II, `achievements_${(0,xI.j)(II)}`)
        }(II), (null === (JI = eI.get(iI)) || void 0 === JI ? void 0 : JI.response) === rI && eI.delete(iI)
      })), rI
    }

    function ZI(II) {
      return II.urlId ? {
        playerUrlId: II.urlId
      } : {
        playerLowerCaseName: II.name.toLowerCase()
      }
    }

    function KI(II) {
      const {
        userContext: JI,
        isUserContextUpdating: iI
      } = (0, kI.b)(), rI = null === II || void 0 === II ? void 0 : II.playerUrlId, mI = null === II || void 0 === II ? void 0 : II.playerLowerCaseName, EI = null === II || void 0 === II ? void 0 : II.achScope, gI = null === II || void 0 === II ? void 0 : II.achAll, wI = II && LI(II), [MI, uI] = (0, pI.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [xI, eI] = (0, pI.useState)(0);
      return (0, pI.useEffect)((() => {
        const II = () => {
          eI((II => II + 1))
        };
        return PI.add(II), () => {
          PI.delete(II)
        }
      }), []), (0, pI.useEffect)((() => {
        if (null === wI || iI) return;
        let II = !0;
        return uI((II => II.key === wI && II.userContext === JI && "loaded" === II.state.status ? II : {
          key: wI,
          userContext: JI,
          state: {
            status: "loading"
          }
        })), hI(JI, {
          playerUrlId: rI,
          playerLowerCaseName: mI,
          achScope: EI,
          achAll: gI
        }).then((iI => {
          II && uI({
            key: wI,
            userContext: JI,
            state: {
              status: "loaded",
              response: iI
            }
          })
        })).catch((iI => {
          console.error("Failed to load player achievements", iI), II && uI({
            key: wI,
            userContext: JI,
            state: {
              status: "failed"
            }
          })
        })), () => {
          II = !1
        }
      }), [wI, iI, JI, xI]), MI.key === wI ? MI.state : {
        status: "loading"
      }
    }
  },
  42620: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI,
      g: () => pI,
      k: () => gI
    });
    const pI = "Plugin|Achievements",
      rI = 8,
      mI = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function EI(II) {
      return "object" === typeof II && null !== II && !Array.isArray(II)
    }

    function gI(II) {
      return EI(II) && mI.includes(II.achKind) ? II : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  45089: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);