export const id = 291;
export const ids = [291];
export const modules = {
  45504: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => lP,
      e: () => GP
    });
    var AP = RP(4067),
      fP = RP(1442),
      sP = RP(39930),
      SP = RP(1536);

    function GP(PP) {
      return `AchievementDifficulty-${PP}`
    }

    function lP(PP) {
      let {
        difficulty: JP,
        labelShown: RP = !0
      } = PP;
      const {
        t: lP
      } = (0, fP.A)(), wP = AP.i.indexOf(JP) + 1;
      return (0, SP.jsxs)("span", {
        className: `AchievementDifficultyPips ${GP(JP)}`,
        children: [(0, SP.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: AP.i.map(((PP, JP) => (0, SP.jsx)("span", {
            className: JP < wP ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, PP)))
        }), (0, SP.jsx)("span", {
          className: RP ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, sP.m)(lP, JP)
        })]
      })
    }
  },
  45524: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => GP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1442),
      SP = RP(1536);

    function GP(PP) {
      let {
        value: JP,
        target: RP,
        compact: AP = !1
      } = PP;
      const {
        t: GP,
        selectedLanguage: lP
      } = (0, sP.A)(), wP = GP("achievements:progress", {
        value: JP.toLocaleString(lP.code),
        target: RP.toLocaleString(lP.code)
      });
      return (0, SP.jsxs)("div", {
        className: fP()("AchievementProgress", {
          Compact: AP
        }),
        children: [(0, SP.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": RP,
          "aria-valuenow": JP,
          "aria-valuetext": wP,
          children: (0, SP.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*JP/RP)}%`
            }
          })
        }), (0, SP.jsx)("span", {
          className: "AchievementProgressLabel",
          children: wP
        })]
      })
    }
  },
  45527: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => wP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1442),
      SP = RP(1706),
      GP = RP(39930),
      lP = RP(1536);

    function wP(PP) {
      let {
        rarity: JP,
        className: RP
      } = PP;
      const {
        t: AP,
        selectedLanguage: wP
      } = (0, sP.A)();
      return (0, lP.jsxs)("span", {
        className: fP()("AchievementRarityLabel", `AchievementRarity-${JP.tier}`, RP),
        children: [(0, lP.jsx)(SP.b, {
          name: "gem"
        }), (0, GP.w)(AP, wP.code, JP)]
      })
    }
  },
  45487: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => vP,
      f: () => gP,
      i: () => pP,
      j: () => GP,
      k: () => jP,
      l: () => xP,
      m: () => LP,
      n: () => zP,
      p: () => wP,
      r: () => yP,
      v: () => IP
    });
    var AP = RP(4067),
      fP = RP(45440),
      sP = RP(45493);

    function SP(PP) {
      var JP, RP;
      const AP = PP.filter((PP => null !== PP.unlockedAt)),
        fP = null !== (JP = AP.at(-1)) && void 0 !== JP ? JP : PP[0],
        sP = null !== (RP = PP.slice(null === fP.unlockedAt ? 0 : PP.indexOf(fP) + 1).find((PP => null === PP.unlockedAt))) && void 0 !== RP ? RP : null,
        SP = AP.filter((PP => PP.toClaim));
      return {
        key: PP[0].key,
        tiers: PP,
        face: fP,
        next: sP,
        toClaim: SP
      }
    }

    function GP(PP) {
      if (0 === PP.toClaim.length) return null;
      const JP = PP.toClaim.filter((PP => PP.claimableHere)),
        RP = JP.length > 0 ? JP : PP.toClaim;
      let AP = 0;
      for (const fP of RP) AP += fP.xp;
      return {
        keys: JP.map((PP => PP.key)),
        xp: AP,
        rewards: (0, fP.g)(RP.map((PP => PP.reward))),
        here: JP.length > 0
      }
    }

    function lP(PP) {
      let JP = null;
      for (const RP of PP.toClaim) RP.claimableHere && (null === JP || RP.unlockedAt > JP) && (JP = RP.unlockedAt);
      return JP
    }

    function wP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return gP((0, sP.m)(PP, JP, RP).filter((PP => !(0, AP.rb)(PP.definition, RP))), (0, AP.gb)(JP))
    }

    function IP(PP, JP) {
      return (0, AP.kb)(PP, JP).length > 0
    }

    function gP(PP, JP) {
      const RP = new Map(PP.map((PP => [PP.id, PP]))),
        AP = new Map;
      for (const sP of JP) {
        const PP = sP.ids.flatMap((PP => {
          var JP;
          return null !== (JP = RP.get(PP)) && void 0 !== JP ? JP : []
        }));
        for (const JP of sP.ids) AP.set(JP, PP)
      }
      const fP = [];
      for (const sP of PP) {
        const PP = AP.get(sP.id);
        PP ? PP[0] === sP && fP.push(SP(PP)) : fP.push(SP([sP]))
      }
      return fP
    }

    function jP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const RP = PP.scopes.filter((PP => PP !== AP.nb)),
        fP = PP => {
          if (PP.scope === AP.nb) return RP.length;
          const JP = RP.indexOf(PP.scope);
          return -1 === JP ? RP.length + 1 : JP
        };
      return PP.shown.sets.filter((PP => IP(PP, JP))).sort(((PP, JP) => fP(PP) - fP(JP)))
    }

    function vP(PP, JP) {
      return PP.tiers.some((PP => PP.key === JP))
    }

    function yP(PP, JP) {
      var RP;
      return null !== (RP = PP.tiers.find((PP => PP.key === JP))) && void 0 !== RP ? RP : PP.face
    }

    function zP(PP, JP) {
      return PP.tiers.filter((PP => PP !== JP))
    }

    function pP(PP, JP) {
      var RP;
      return null !== (RP = PP.find((PP => vP(PP, JP)))) && void 0 !== RP ? RP : null
    }

    function xP(PP) {
      var JP, RP;
      let AP = null;
      for (const SP of PP) {
        var fP;
        const {
          next: PP
        } = SP;
        if (!PP || !(0, sP.q)(PP)) continue;
        const JP = null === (fP = AP) || void 0 === fP ? void 0 : fP.next;
        (!JP || (0, sP.c)(PP, JP) < 0) && (AP = SP)
      }
      return null !== (JP = null === (RP = AP) || void 0 === RP ? void 0 : RP.key) && void 0 !== JP ? JP : null
    }

    function LP(PP, JP) {
      var RP, AP, fP, SP, GP;
      let wP = null;
      for (const sP of JP) {
        const PP = lP(sP);
        null !== PP && (null === wP || PP > wP.at) && (wP = {
          key: sP.key,
          at: PP
        })
      }
      if (wP) return wP.key;
      const IP = null === (RP = JP[0]) || void 0 === RP ? void 0 : RP.face.scope,
        gP = void 0 !== IP && PP.scopes.includes(IP) ? xP(JP) : null;
      if (null !== gP) return gP;
      const jP = null !== (AP = null !== (fP = null !== (SP = JP.find((PP => {
        let {
          next: JP
        } = PP;
        return null !== JP && (0, sP.q)(JP)
      }))) && void 0 !== SP ? SP : JP.find((PP => {
        let {
          next: JP
        } = PP;
        return null !== JP && !JP.hidden
      }))) && void 0 !== fP ? fP : JP.find((PP => {
        let {
          next: JP
        } = PP;
        return null !== JP
      }))) && void 0 !== AP ? AP : JP[0];
      return null !== (GP = null === jP || void 0 === jP ? void 0 : jP.key) && void 0 !== GP ? GP : null
    }
  },
  45476: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => gP,
      d: () => wP,
      g: () => vP
    });
    var AP = RP(71),
      fP = RP(45433);

    function sP(PP) {
      let {
        achRarities: JP
      } = PP;
      return new Map(Object.entries(JP).map((PP => {
        let [JP, {
          achPercent: RP,
          achTier: AP
        }] = PP;
        return [JP, {
          percent: RP,
          tier: AP
        }]
      })))
    }
    var SP = RP(1843),
      GP = RP(1364),
      lP = RP(16);

    function wP() {
      const [PP, JP] = (0, AP.useState)((() => fP.achievementClientState.getSnapshot()));
      return (0, AP.useEffect)((() => (JP(fP.achievementClientState.getSnapshot()), fP.achievementClientState.subscribe((() => {
        JP(fP.achievementClientState.getSnapshot())
      })))), []), PP
    }
    const IP = new class {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = PP, this.now = JP, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
      load() {
        const PP = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && PP - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = PP, this.fetchRarities().then((PP => {
          this.mocked || this.set(sP(PP))
        }), (PP => {
          console.error("Failed to load achievement rarities", PP)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(PP) {
        this.mocked = !0, this.set(sP(PP))
      }
      set(PP) {
        this.rarities = PP;
        for (const JP of this.listeners) JP()
      }
    }((async () => SP.e.makeSocialApiRequest("/social/get-achievement-rarity", await GP.userContextManager.getCurrentUserContext())));

    function gP() {
      const [PP, JP] = (0, AP.useState)((() => IP.get()));
      return (0, AP.useEffect)((() => (IP.load(), JP(IP.get()), IP.subscribe((() => {
        JP(IP.get())
      })))), []), PP
    }
    const jP = (0, AP.createContext)(null);

    function vP() {
      const PP = (0, AP.useContext)(jP),
        {
          gameState: JP
        } = (0, lP.q)(["gameState"]),
        {
          hasRecord: RP
        } = wP();
      return null !== PP && void 0 !== PP ? PP : "inGame" === JP && RP
    }
  },
  45518: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => gP,
      c: () => zP,
      f: () => ZP,
      g: () => LP,
      j: () => xP,
      k: () => pP,
      l: () => nP
    });
    var AP = RP(71),
      fP = RP(4067),
      sP = RP(45487),
      SP = RP(39930),
      GP = RP(45493);
    const lP = 6e4,
      wP = 60 * lP,
      IP = 24 * wP;

    function gP(PP, JP) {
      const RP = PP - JP;
      return RP <= 0 ? null : RP >= IP ? {
        unit: "days",
        count: Math.floor(RP / IP)
      } : RP >= wP ? {
        unit: "hours",
        count: Math.floor(RP / wP)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(RP / lP))
      }
    }

    function jP(PP) {
      let {
        retiresAt: JP
      } = PP;
      return void 0 === JP ? null : Date.parse(JP)
    }

    function vP(PP) {
      return PP.hidesCountdown ? null : jP(PP)
    }

    function yP(PP, JP) {
      return (0, fP.rb)(PP, JP) ? null : vP(PP)
    }

    function zP(PP, JP) {
      let RP = null;
      for (const AP of PP.tiers) {
        const PP = null === AP.unlockedAt ? yP(AP.definition, JP) : null;
        null !== PP && (null === RP || PP < RP) && (RP = PP)
      }
      return RP
    }

    function pP(PP) {
      const JP = Object.values(PP.achievements).map((PP => {
        var JP;
        return null !== (JP = vP(PP)) && void 0 !== JP ? JP : Number.NaN
      }));
      return JP.length > 0 && !Number.isNaN(JP[0]) && JP.every((PP => PP === JP[0])) ? JP[0] : null
    }

    function xP(PP) {
      if (void 0 === PP.retiresAt) return null;
      const JP = void 0 === PP.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(PP.addedAt);
      return Math.max(JP, Date.parse(PP.retiresAt) - IP)
    }

    function LP(PP, JP, RP, AP) {
      let {
        definition: sP,
        unlockedAt: GP
      } = RP;
      const lP = null === GP ? yP(sP, AP) : null,
        wP = null === lP ? null : gP(lP, AP);
      if (null !== wP) return (0, SP.p)(PP, JP, wP);
      if (!(0, fP.rb)(sP, AP)) return null;
      const IP = xP(sP);
      return null === IP ? PP("achievements:limitedTime") : PP("achievements:limitedTimeOn", {
        date: (0, SP.d)(JP, IP)
      })
    }

    function HP(PP, JP, RP) {
      const AP = Object.keys(JP.achievements).filter((PP => (0, fP.rb)(JP.achievements[PP], RP))).map((RP => (0, GP.g)(PP, JP, RP))).filter((PP => null !== PP.unlockedAt)),
        SP = Object.keys(JP.counters).map((PP => ({
          counter: PP,
          ids: (0, fP.U)(JP, PP)
        })));
      return (0, sP.f)(AP, SP)
    }

    function ZP(PP, JP) {
      const RP = [],
        AP = [];
      for (const fP of PP.shown.sets) {
        const SP = HP(PP, fP, JP);
        0 !== SP.length && ((0, sP.v)(fP, JP) ? RP.push(...SP) : AP.push({
          set: fP,
          badges: SP
        }))
      }
      return RP.length > 0 ? [{
        set: null,
        badges: RP
      }, ...AP] : AP
    }

    function nP(PP) {
      const [JP, RP] = (0, AP.useState)(Date.now);
      let sP = Number.POSITIVE_INFINITY;
      for (const AP of PP)
        for (const PP of Object.values(AP.achievements)) {
          const RP = (0, fP.rb)(PP, JP) ? null : jP(PP);
          sP = Math.min(sP, null !== RP && void 0 !== RP ? RP : Number.POSITIVE_INFINITY)
        }
      return (0, AP.useEffect)((() => {
        if (sP === Number.POSITIVE_INFINITY) return;
        const PP = setTimeout((() => {
          RP(Date.now())
        }), Math.min(lP, sP - JP));
        return () => {
          clearTimeout(PP)
        }
      }), [JP, sP]), JP
    }
  },
  45493: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => yP,
      c: () => TP,
      d: () => xP,
      g: () => vP,
      k: () => pP,
      m: () => HP,
      p: () => zP,
      q: () => DP,
      s: () => ZP,
      u: () => aP
    });
    var AP = RP(151),
      fP = RP(4067),
      sP = RP(4063),
      SP = RP(39921),
      GP = RP(45450),
      lP = RP(39953),
      wP = RP(4049);
    const IP = new Map;

    function gP(PP) {
      let JP = IP.get(PP);
      if (!JP) {
        JP = new Map;
        for (const RP of (0, fP.gb)(PP)) RP.ids.forEach(((PP, AP) => {
          JP.set(PP, {
            index: AP + 1,
            count: RP.ids.length
          })
        }));
        IP.set(PP, JP)
      }
      return JP
    }

    function jP(PP, JP) {
      var RP;
      const AP = null === (RP = JP.progress) || void 0 === RP ? void 0 : RP.counter;
      return PP.scope === fP.nb && void 0 !== AP && fP.E.includes(AP)
    }

    function vP(PP, JP, RP) {
      var GP, lP, wP, IP;
      const vP = JP.achievements[RP],
        yP = (0, sP.d)(JP.scope, RP),
        zP = Object.hasOwn(PP.unlocks, yP) ? PP.unlocks[yP] : null,
        pP = null !== zP && !Object.hasOwn(PP.claims, yP),
        xP = null !== (GP = null === (lP = vP.progress) || void 0 === lP ? void 0 : lP.target) && void 0 !== GP ? GP : 0,
        LP = vP.progress && (0, sP.d)(JP.scope, vP.progress.counter),
        HP = LP && Object.hasOwn(PP.counters, LP) ? PP.counters[LP] : 0,
        ZP = void 0 !== PP.otherPlayer,
        nP = !ZP && null === zP && void 0 !== vP.progress && xP > 1;
      return {
        key: yP,
        scope: JP.scope,
        id: RP,
        definition: vP,
        difficulty: (0, fP.R)(vP),
        xp: (0, fP.hb)(vP),
        unlockedAt: zP,
        undated: ZP && null !== zP,
        toClaim: pP,
        claimableHere: pP && SP.g.isClaimableIn(yP, PP.rewardScopes),
        reward: SP.g.getReward(yP),
        progress: nP ? {
          value: Math.min(HP, xP),
          target: xP
        } : null,
        tier: null !== (wP = gP(JP).get(RP)) && void 0 !== wP ? wP : null,
        hidden: null === zP && !0 === vP.secret,
        meta: jP(JP, vP),
        progressLimit: (0, fP.Y)(JP, vP),
        companion: null === zP ? null : null !== (IP = (0, AP.b)(PP.companions, yP)) && void 0 !== IP ? IP : null,
        countsIn: (0, fP.N)(JP, RP),
        countsInMaxPerMinute: (0, fP.Z)(JP, vP)
      }
    }

    function yP(PP, JP, RP) {
      var fP, sP;
      const wP = (0, AP.h)();
      for (const AP of JP.achUnlocked) wP[AP] = 0;
      return {
        hasRecord: !0,
        releasedScopes: RP,
        shown: (0, GP.c)(SP.g, RP).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: wP,
        claims: wP,
        counters: (0, AP.h)(),
        xp: null !== (fP = PP.achXp) && void 0 !== fP ? fP : 0,
        level: (0, lP.l)(null !== (sP = PP.achXp) && void 0 !== sP ? sP : 0),
        unclaimed: [],
        claimable: [],
        showcase: PP.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, AP.h)(),
        otherPlayer: {
          secrets: JP.achSecrets
        }
      }
    }

    function zP(PP, JP) {
      var RP, fP, sP;
      return null !== (RP = (0, AP.b)(null !== (fP = null === (sP = PP.otherPlayer) || void 0 === sP ? void 0 : sP.secrets) && void 0 !== fP ? fP : {}, JP)) && void 0 !== RP ? RP : 0
    }

    function pP(PP) {
      const JP = new Map;
      for (const {
          definition: AP
        }
        of PP) {
        var RP;
        if (AP.hint) JP.set(AP.hint, (null !== (RP = JP.get(AP.hint)) && void 0 !== RP ? RP : 0) + 1)
      }
      return [...JP]
    }

    function xP(PP, JP) {
      const RP = (0, sP.i)(JP),
        AP = RP && PP.shown.getAchievementSet(RP.scope);
      return AP && Object.hasOwn(AP.achievements, RP.name) ? vP(PP, AP, RP.name) : null
    }

    function LP(PP, JP) {
      return (0, wP.f)(JP) || Object.hasOwn(PP.unlocks, JP)
    }

    function HP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(JP.achievements).map((RP => vP(PP, JP, RP))).filter((JP => LP(PP, JP.key) && (!(0, fP.rb)(JP.definition, RP) || null !== JP.unlockedAt)))
    }

    function ZP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        AP = 0,
        SP = 0,
        GP = 0;
      const lP = [];
      for (const wP of (0, fP.kb)(JP, RP)) {
        const RP = (0, sP.d)(JP.scope, wP);
        if (!LP(PP, RP)) continue;
        lP.push(wP);
        const IP = (0, fP.hb)(JP.achievements[wP]);
        GP += IP, Object.hasOwn(PP.unlocks, RP) && (AP++, SP += Object.hasOwn(PP.claims, RP) ? IP : 0)
      }
      return AP = Math.min(lP.length, AP + zP(PP, JP.scope)), {
        scope: JP.scope,
        unlocked: AP,
        total: lP.length,
        toClaim: PP.unclaimed.filter((PP => {
          const RP = (0, sP.i)(PP);
          return (null === RP || void 0 === RP ? void 0 : RP.scope) === JP.scope && lP.includes(RP.name)
        })).length,
        earnedXp: SP,
        totalXp: GP,
        fraction: 0 === lP.length ? 0 : AP / lP.length,
        mastered: lP.length > 0 && AP === lP.length
      }
    }

    function nP(PP) {
      return null === PP.progress ? 0 : PP.progress.value / PP.progress.target
    }

    function DP(PP) {
      return null === PP.unlockedAt && !PP.hidden && !(0, fP.rb)(PP.definition) && null !== PP.progress && PP.progress.value > 0
    }

    function TP(PP, JP) {
      return nP(JP) - nP(PP) || PP.xp - JP.xp
    }
    const hP = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function aP(PP) {
      let JP = PP,
        RP = "";
      for (const [AP, fP] of hP)
        for (; JP >= AP;) RP += fP, JP -= AP;
      return RP
    }
  },
  40695: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => fP,
      i: () => AP,
      j: () => GP
    });
    const AP = "Plugin|Achievements",
      fP = 8,
      sP = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function SP(PP) {
      return "object" === typeof PP && null !== PP && !Array.isArray(PP)
    }

    function GP(PP) {
      return SP(PP) && sP.includes(PP.achKind) ? PP : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  45539: () => {}
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);