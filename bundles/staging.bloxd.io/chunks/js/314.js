export const id = 314;
export const ids = [314];
export const modules = {
  43301: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => BO,
      i: () => dO
    });
    var kO = EO(4230),
      LO = EO(1358),
      zO = EO(40957),
      nO = EO(1265);

    function dO(OO) {
      return `AchievementDifficulty-${OO}`
    }

    function BO(OO) {
      let {
        difficulty: yO,
        labelShown: EO = !0
      } = OO;
      const {
        t: BO
      } = (0, LO.B)(), HO = kO.e.indexOf(yO) + 1;
      return (0, nO.jsxs)("span", {
        className: `AchievementDifficultyPips ${dO(yO)}`,
        children: [(0, nO.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: kO.e.map(((OO, yO) => (0, nO.jsx)("span", {
            className: yO < HO ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, OO)))
        }), (0, nO.jsx)("span", {
          className: EO ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, zO.o)(BO, yO)
        })]
      })
    }
  },
  43330: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => dO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(1358),
      nO = EO(1265);

    function dO(OO) {
      let {
        value: yO,
        target: EO,
        compact: kO = !1
      } = OO;
      const {
        t: dO,
        selectedLanguage: BO
      } = (0, zO.B)(), HO = dO("achievements:progress", {
        value: yO.toLocaleString(BO.code),
        target: EO.toLocaleString(BO.code)
      });
      return (0, nO.jsxs)("div", {
        className: LO()("AchievementProgress", {
          Compact: kO
        }),
        children: [(0, nO.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": EO,
          "aria-valuenow": yO,
          "aria-valuetext": HO,
          children: (0, nO.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*yO/EO)}%`
            }
          })
        }), (0, nO.jsx)("span", {
          className: "AchievementProgressLabel",
          children: HO
        })]
      })
    }
  },
  43339: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => HO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(1358),
      nO = EO(1674),
      dO = EO(40957),
      BO = EO(1265);

    function HO(OO) {
      let {
        rarity: yO,
        className: EO
      } = OO;
      const {
        t: kO,
        selectedLanguage: HO
      } = (0, zO.B)();
      return (0, BO.jsxs)("span", {
        className: LO()("AchievementRarityLabel", `AchievementRarity-${yO.tier}`, EO),
        children: [(0, BO.jsx)(nO.c, {
          name: "gem"
        }), (0, dO.v)(kO, HO.code, yO)]
      })
    }
  },
  43289: (OO, yO, EO) => {
    EO.d(yO, {
      D: () => QO,
      e: () => tO,
      f: () => hO,
      g: () => bO,
      h: () => dO,
      l: () => VO,
      m: () => DO,
      o: () => UO,
      r: () => wO,
      v: () => HO,
      z: () => gO
    });
    var kO = EO(4230),
      LO = EO(43243),
      zO = EO(43291);

    function nO(OO) {
      var yO, EO;
      const kO = OO.filter((OO => null !== OO.unlockedAt)),
        LO = null !== (yO = kO.at(-1)) && void 0 !== yO ? yO : OO[0],
        zO = null !== (EO = OO.slice(null === LO.unlockedAt ? 0 : OO.indexOf(LO) + 1).find((OO => null === OO.unlockedAt))) && void 0 !== EO ? EO : null,
        nO = kO.filter((OO => OO.toClaim));
      return {
        key: OO[0].key,
        tiers: OO,
        face: LO,
        next: zO,
        toClaim: nO
      }
    }

    function dO(OO) {
      if (0 === OO.toClaim.length) return null;
      const yO = OO.toClaim.filter((OO => OO.claimableHere)),
        EO = yO.length > 0 ? yO : OO.toClaim;
      let kO = 0;
      for (const LO of EO) kO += LO.xp;
      return {
        keys: yO.map((OO => OO.key)),
        xp: kO,
        rewards: (0, LO.i)(EO.map((OO => OO.reward))),
        here: yO.length > 0
      }
    }

    function BO(OO) {
      let yO = null;
      for (const EO of OO.toClaim) EO.claimableHere && (null === yO || EO.unlockedAt > yO) && (yO = EO.unlockedAt);
      return yO
    }

    function HO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return hO((0, zO.o)(OO, yO, EO).filter((OO => !(0, kO.jb)(OO.definition, EO))), (0, kO.bb)(yO))
    }

    function QO(OO, yO) {
      return (0, kO.gb)(OO, yO).length > 0
    }

    function hO(OO, yO) {
      const EO = new Map(OO.map((OO => [OO.id, OO]))),
        kO = new Map;
      for (const zO of yO) {
        const OO = zO.ids.flatMap((OO => {
          var yO;
          return null !== (yO = EO.get(OO)) && void 0 !== yO ? yO : []
        }));
        for (const yO of zO.ids) kO.set(yO, OO)
      }
      const LO = [];
      for (const zO of OO) {
        const OO = kO.get(zO.id);
        OO ? OO[0] === zO && LO.push(nO(OO)) : LO.push(nO([zO]))
      }
      return LO
    }

    function VO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const EO = OO.scopes.filter((OO => OO !== kO.ib)),
        LO = OO => {
          if (OO.scope === kO.ib) return EO.length;
          const yO = EO.indexOf(OO.scope);
          return -1 === yO ? EO.length + 1 : yO
        };
      return OO.shown.sets.filter((OO => QO(OO, yO))).sort(((OO, yO) => LO(OO) - LO(yO)))
    }

    function tO(OO, yO) {
      return OO.tiers.some((OO => OO.key === yO))
    }

    function gO(OO, yO) {
      var EO;
      return null !== (EO = OO.tiers.find((OO => OO.key === yO))) && void 0 !== EO ? EO : OO.face
    }

    function wO(OO, yO) {
      return OO.tiers.filter((OO => OO !== yO))
    }

    function bO(OO, yO) {
      var EO;
      return null !== (EO = OO.find((OO => tO(OO, yO)))) && void 0 !== EO ? EO : null
    }

    function DO(OO) {
      var yO, EO;
      let kO = null;
      for (const nO of OO) {
        var LO;
        const {
          next: OO
        } = nO;
        if (!OO || !(0, zO.t)(OO)) continue;
        const yO = null === (LO = kO) || void 0 === LO ? void 0 : LO.next;
        (!yO || (0, zO.e)(OO, yO) < 0) && (kO = nO)
      }
      return null !== (yO = null === (EO = kO) || void 0 === EO ? void 0 : EO.key) && void 0 !== yO ? yO : null
    }

    function UO(OO, yO) {
      var EO, kO, LO, nO, dO;
      let HO = null;
      for (const zO of yO) {
        const OO = BO(zO);
        null !== OO && (null === HO || OO > HO.at) && (HO = {
          key: zO.key,
          at: OO
        })
      }
      if (HO) return HO.key;
      const QO = null === (EO = yO[0]) || void 0 === EO ? void 0 : EO.face.scope,
        hO = void 0 !== QO && OO.scopes.includes(QO) ? DO(yO) : null;
      if (null !== hO) return hO;
      const VO = null !== (kO = null !== (LO = null !== (nO = yO.find((OO => {
        let {
          next: yO
        } = OO;
        return null !== yO && (0, zO.t)(yO)
      }))) && void 0 !== nO ? nO : yO.find((OO => {
        let {
          next: yO
        } = OO;
        return null !== yO && !yO.hidden
      }))) && void 0 !== LO ? LO : yO.find((OO => {
        let {
          next: yO
        } = OO;
        return null !== yO
      }))) && void 0 !== kO ? kO : yO[0];
      return null !== (dO = null === VO || void 0 === VO ? void 0 : VO.key) && void 0 !== dO ? dO : null
    }
  },
  43279: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => hO,
      f: () => HO,
      i: () => tO
    });
    var kO = EO(58),
      LO = EO(43237);

    function zO(OO) {
      let {
        achRarities: yO
      } = OO;
      return new Map(Object.entries(yO).map((OO => {
        let [yO, {
          achPercent: EO,
          achTier: kO
        }] = OO;
        return [yO, {
          percent: EO,
          tier: kO
        }]
      })))
    }
    var nO = EO(1812),
      dO = EO(1286),
      BO = EO(21);

    function HO() {
      const [OO, yO] = (0, kO.useState)((() => LO.achievementClientState.getSnapshot()));
      return (0, kO.useEffect)((() => (yO(LO.achievementClientState.getSnapshot()), LO.achievementClientState.subscribe((() => {
        yO(LO.achievementClientState.getSnapshot())
      })))), []), OO
    }
    const QO = new class {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = OO, this.now = yO, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      load() {
        const OO = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && OO - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = OO, this.fetchRarities().then((OO => {
          this.mocked || this.set(zO(OO))
        }), (OO => {
          console.error("Failed to load achievement rarities", OO)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(OO) {
        this.mocked = !0, this.set(zO(OO))
      }
      set(OO) {
        this.rarities = OO;
        for (const yO of this.listeners) yO()
      }
    }((async () => nO.d.makeSocialApiRequest("/social/get-achievement-rarity", await dO.userContextManager.getCurrentUserContext())));

    function hO() {
      const [OO, yO] = (0, kO.useState)((() => QO.get()));
      return (0, kO.useEffect)((() => (QO.load(), yO(QO.get()), QO.subscribe((() => {
        yO(QO.get())
      })))), []), OO
    }
    const VO = (0, kO.createContext)(null);

    function tO() {
      const OO = (0, kO.useContext)(VO),
        {
          gameState: yO
        } = (0, BO.r)(["gameState"]),
        {
          hasRecord: EO
        } = HO();
      return null !== OO && void 0 !== OO ? OO : "inGame" === yO && EO
    }
  },
  43321: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => hO,
      f: () => wO,
      i: () => KO,
      m: () => UO,
      n: () => DO,
      o: () => bO,
      q: () => cO
    });
    var kO = EO(58),
      LO = EO(4230),
      zO = EO(43289),
      nO = EO(40957),
      dO = EO(43291);
    const BO = 6e4,
      HO = 60 * BO,
      QO = 24 * HO;

    function hO(OO, yO) {
      const EO = OO - yO;
      return EO <= 0 ? null : EO >= QO ? {
        unit: "days",
        count: Math.floor(EO / QO)
      } : EO >= HO ? {
        unit: "hours",
        count: Math.floor(EO / HO)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(EO / BO))
      }
    }

    function VO(OO) {
      let {
        retiresAt: yO
      } = OO;
      return void 0 === yO ? null : Date.parse(yO)
    }

    function tO(OO) {
      return OO.hidesCountdown ? null : VO(OO)
    }

    function gO(OO, yO) {
      return (0, LO.jb)(OO, yO) ? null : tO(OO)
    }

    function wO(OO, yO) {
      let EO = null;
      for (const kO of OO.tiers) {
        const OO = null === kO.unlockedAt ? gO(kO.definition, yO) : null;
        null !== OO && (null === EO || OO < EO) && (EO = OO)
      }
      return EO
    }

    function bO(OO) {
      const yO = Object.values(OO.achievements).map((OO => {
        var yO;
        return null !== (yO = tO(OO)) && void 0 !== yO ? yO : Number.NaN
      }));
      return yO.length > 0 && !Number.isNaN(yO[0]) && yO.every((OO => OO === yO[0])) ? yO[0] : null
    }

    function DO(OO) {
      if (void 0 === OO.retiresAt) return null;
      const yO = void 0 === OO.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(OO.addedAt);
      return Math.max(yO, Date.parse(OO.retiresAt) - QO)
    }

    function UO(OO, yO, EO, kO) {
      let {
        definition: zO,
        unlockedAt: dO
      } = EO;
      const BO = null === dO ? gO(zO, kO) : null,
        HO = null === BO ? null : hO(BO, kO);
      if (null !== HO) return (0, nO.p)(OO, yO, HO);
      if (!(0, LO.jb)(zO, kO)) return null;
      const QO = DO(zO);
      return null === QO ? OO("achievements:limitedTime") : OO("achievements:limitedTimeOn", {
        date: (0, nO.e)(yO, QO)
      })
    }

    function RO(OO, yO, EO) {
      const kO = Object.keys(yO.achievements).filter((OO => (0, LO.jb)(yO.achievements[OO], EO))).map((EO => (0, dO.l)(OO, yO, EO))).filter((OO => null !== OO.unlockedAt)),
        nO = Object.keys(yO.counters).map((OO => ({
          counter: OO,
          ids: (0, LO.P)(yO, OO)
        })));
      return (0, zO.f)(kO, nO)
    }

    function KO(OO, yO) {
      const EO = [],
        kO = [];
      for (const LO of OO.shown.sets) {
        const nO = RO(OO, LO, yO);
        0 !== nO.length && ((0, zO.D)(LO, yO) ? EO.push(...nO) : kO.push({
          set: LO,
          badges: nO
        }))
      }
      return EO.length > 0 ? [{
        set: null,
        badges: EO
      }, ...kO] : kO
    }

    function cO(OO) {
      const [yO, EO] = (0, kO.useState)(Date.now);
      let zO = Number.POSITIVE_INFINITY;
      for (const kO of OO)
        for (const OO of Object.values(kO.achievements)) {
          const EO = (0, LO.jb)(OO, yO) ? null : VO(OO);
          zO = Math.min(zO, null !== EO && void 0 !== EO ? EO : Number.POSITIVE_INFINITY)
        }
      return (0, kO.useEffect)((() => {
        if (zO === Number.POSITIVE_INFINITY) return;
        const OO = setTimeout((() => {
          EO(Date.now())
        }), Math.min(BO, zO - yO));
        return () => {
          clearTimeout(OO)
        }
      }), [yO, zO]), yO
    }
  },
  43291: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => gO,
      e: () => fO,
      h: () => DO,
      l: () => tO,
      n: () => bO,
      o: () => RO,
      q: () => wO,
      t: () => FO,
      w: () => KO,
      y: () => ZO
    });
    var kO = EO(118),
      LO = EO(4230),
      zO = EO(4226),
      nO = EO(40942),
      dO = EO(43252),
      BO = EO(40977),
      HO = EO(4213);
    const QO = new Map;

    function hO(OO) {
      let yO = QO.get(OO);
      if (!yO) {
        yO = new Map;
        for (const EO of (0, LO.bb)(OO)) EO.ids.forEach(((OO, kO) => {
          yO.set(OO, {
            index: kO + 1,
            count: EO.ids.length
          })
        }));
        QO.set(OO, yO)
      }
      return yO
    }

    function VO(OO, yO) {
      var EO;
      const kO = null === (EO = yO.progress) || void 0 === EO ? void 0 : EO.counter;
      return OO.scope === LO.ib && void 0 !== kO && LO.D.includes(kO)
    }

    function tO(OO, yO, EO) {
      var dO, BO, HO, QO;
      const tO = yO.achievements[EO],
        gO = (0, zO.c)(yO.scope, EO),
        wO = Object.hasOwn(OO.unlocks, gO) ? OO.unlocks[gO] : null,
        bO = null !== wO && !Object.hasOwn(OO.claims, gO),
        DO = null !== (dO = null === (BO = tO.progress) || void 0 === BO ? void 0 : BO.target) && void 0 !== dO ? dO : 0,
        UO = tO.progress && (0, zO.c)(yO.scope, tO.progress.counter),
        RO = UO && Object.hasOwn(OO.counters, UO) ? OO.counters[UO] : 0,
        KO = void 0 !== OO.otherPlayer,
        cO = !KO && null === wO && void 0 !== tO.progress && DO > 1;
      return {
        key: gO,
        scope: yO.scope,
        id: EO,
        definition: tO,
        difficulty: (0, LO.N)(tO),
        xp: (0, LO.eb)(tO),
        unlockedAt: wO,
        undated: KO && null !== wO,
        toClaim: bO,
        claimableHere: bO && nO.f.isClaimableIn(gO, OO.rewardScopes),
        reward: nO.f.getReward(gO),
        progress: cO ? {
          value: Math.min(RO, DO),
          target: DO
        } : null,
        tier: null !== (HO = hO(yO).get(EO)) && void 0 !== HO ? HO : null,
        hidden: null === wO && !0 === tO.secret,
        meta: VO(yO, tO),
        progressLimit: (0, LO.R)(yO, tO),
        companion: null === wO ? null : null !== (QO = (0, kO.e)(OO.companions, gO)) && void 0 !== QO ? QO : null,
        countsIn: (0, LO.J)(yO, EO),
        countsInMaxPerMinute: (0, LO.V)(yO, tO)
      }
    }

    function gO(OO, yO, EO) {
      var LO, zO;
      const HO = (0, kO.k)();
      for (const kO of yO.achUnlocked) HO[kO] = 0;
      return {
        hasRecord: !0,
        releasedScopes: EO,
        shown: (0, dO.c)(nO.f, EO).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: HO,
        claims: HO,
        counters: (0, kO.k)(),
        xp: null !== (LO = OO.achXp) && void 0 !== LO ? LO : 0,
        level: (0, BO.j)(null !== (zO = OO.achXp) && void 0 !== zO ? zO : 0),
        unclaimed: [],
        claimable: [],
        showcase: OO.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, kO.k)(),
        otherPlayer: {
          secrets: yO.achSecrets
        }
      }
    }

    function wO(OO, yO) {
      var EO, LO, zO;
      return null !== (EO = (0, kO.e)(null !== (LO = null === (zO = OO.otherPlayer) || void 0 === zO ? void 0 : zO.secrets) && void 0 !== LO ? LO : {}, yO)) && void 0 !== EO ? EO : 0
    }

    function bO(OO) {
      const yO = new Map;
      for (const {
          definition: kO
        }
        of OO) {
        var EO;
        if (kO.hint) yO.set(kO.hint, (null !== (EO = yO.get(kO.hint)) && void 0 !== EO ? EO : 0) + 1)
      }
      return [...yO]
    }

    function DO(OO, yO) {
      const EO = (0, zO.e)(yO),
        kO = EO && OO.shown.getAchievementSet(EO.scope);
      return kO && Object.hasOwn(kO.achievements, EO.name) ? tO(OO, kO, EO.name) : null
    }

    function UO(OO, yO) {
      return (0, HO.g)(yO) || Object.hasOwn(OO.unlocks, yO)
    }

    function RO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(yO.achievements).map((EO => tO(OO, yO, EO))).filter((yO => UO(OO, yO.key) && (!(0, LO.jb)(yO.definition, EO) || null !== yO.unlockedAt)))
    }

    function KO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        kO = 0,
        nO = 0,
        dO = 0;
      const BO = [];
      for (const HO of (0, LO.gb)(yO, EO)) {
        const EO = (0, zO.c)(yO.scope, HO);
        if (!UO(OO, EO)) continue;
        BO.push(HO);
        const QO = (0, LO.eb)(yO.achievements[HO]);
        dO += QO, Object.hasOwn(OO.unlocks, EO) && (kO++, nO += Object.hasOwn(OO.claims, EO) ? QO : 0)
      }
      return kO = Math.min(BO.length, kO + wO(OO, yO.scope)), {
        scope: yO.scope,
        unlocked: kO,
        total: BO.length,
        toClaim: OO.unclaimed.filter((OO => {
          const EO = (0, zO.e)(OO);
          return (null === EO || void 0 === EO ? void 0 : EO.scope) === yO.scope && BO.includes(EO.name)
        })).length,
        earnedXp: nO,
        totalXp: dO,
        fraction: 0 === BO.length ? 0 : kO / BO.length,
        mastered: BO.length > 0 && kO === BO.length
      }
    }

    function cO(OO) {
      return null === OO.progress ? 0 : OO.progress.value / OO.progress.target
    }

    function FO(OO) {
      return null === OO.unlockedAt && !OO.hidden && !(0, LO.jb)(OO.definition) && null !== OO.progress && OO.progress.value > 0
    }

    function fO(OO, yO) {
      return cO(yO) - cO(OO) || OO.xp - yO.xp
    }
    const GO = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function ZO(OO) {
      let yO = OO,
        EO = "";
      for (const [kO, LO] of GO)
        for (; yO >= kO;) EO += LO, yO -= kO;
      return EO
    }
  },
  41531: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => LO,
      c: () => kO,
      g: () => dO
    });
    const kO = "Plugin|Achievements",
      LO = 8,
      zO = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function nO(OO) {
      return "object" === typeof OO && null !== OO && !Array.isArray(OO)
    }

    function dO(OO) {
      return nO(OO) && zO.includes(OO.achKind) ? OO : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  43346: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);