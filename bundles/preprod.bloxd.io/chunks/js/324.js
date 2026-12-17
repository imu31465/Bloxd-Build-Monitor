export const id = 324;
export const ids = [324];
export const modules = {
  44296: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => kO,
      d: () => uO
    });
    var TO = MO(4412),
      SO = MO(1489),
      HO = MO(41655),
      IO = MO(1386);

    function uO(OO) {
      return `AchievementDifficulty-${OO}`
    }

    function kO(OO) {
      let {
        difficulty: DO,
        labelShown: MO = !0
      } = OO;
      const {
        t: kO
      } = (0, SO.E)(), aO = TO.e.indexOf(DO) + 1;
      return (0, IO.jsxs)("span", {
        className: `AchievementDifficultyPips ${uO(DO)}`,
        children: [(0, IO.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: TO.e.map(((OO, DO) => (0, IO.jsx)("span", {
            className: DO < aO ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, OO)))
        }), (0, IO.jsx)("span", {
          className: MO ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, HO.p)(kO, DO)
        })]
      })
    }
  },
  44284: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(1489),
      IO = MO(1386);

    function uO(OO) {
      let {
        value: DO,
        target: MO,
        compact: TO = !1
      } = OO;
      const {
        t: uO,
        selectedLanguage: kO
      } = (0, HO.E)(), aO = uO("achievements:progress", {
        value: DO.toLocaleString(kO.code),
        target: MO.toLocaleString(kO.code)
      });
      return (0, IO.jsxs)("div", {
        className: SO()("AchievementProgress", {
          Compact: TO
        }),
        children: [(0, IO.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": MO,
          "aria-valuenow": DO,
          "aria-valuetext": aO,
          children: (0, IO.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*DO/MO)}%`
            }
          })
        }), (0, IO.jsx)("span", {
          className: "AchievementProgressLabel",
          children: aO
        })]
      })
    }
  },
  44309: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => aO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(1489),
      IO = MO(1844),
      uO = MO(41655),
      kO = MO(1386);

    function aO(OO) {
      let {
        rarity: DO,
        className: MO
      } = OO;
      const {
        t: TO,
        selectedLanguage: aO
      } = (0, HO.E)();
      return (0, kO.jsxs)("span", {
        className: SO()("AchievementRarityLabel", `AchievementRarity-${DO.tier}`, MO),
        children: [(0, kO.jsx)(IO.b, {
          name: "gem"
        }), (0, uO.x)(TO, aO.code, DO)]
      })
    }
  },
  44301: (OO, DO, MO) => {
    MO.d(DO, {
      A: () => EO,
      B: () => QO,
      b: () => zO,
      c: () => LO,
      f: () => xO,
      j: () => uO,
      m: () => gO,
      p: () => XO,
      r: () => pO,
      v: () => PO,
      y: () => aO
    });
    var TO = MO(4412),
      SO = MO(44268),
      HO = MO(44304);

    function IO(OO) {
      var DO, MO;
      const TO = OO.filter((OO => null !== OO.unlockedAt)),
        SO = null !== (DO = TO.at(-1)) && void 0 !== DO ? DO : OO[0],
        HO = null !== (MO = OO.slice(null === SO.unlockedAt ? 0 : OO.indexOf(SO) + 1).find((OO => null === OO.unlockedAt))) && void 0 !== MO ? MO : null,
        IO = TO.filter((OO => OO.toClaim));
      return {
        key: OO[0].key,
        tiers: OO,
        face: SO,
        next: HO,
        toClaim: IO
      }
    }

    function uO(OO) {
      if (0 === OO.toClaim.length) return null;
      const DO = OO.toClaim.filter((OO => OO.claimableHere)),
        MO = DO.length > 0 ? DO : OO.toClaim;
      let TO = 0;
      for (const SO of MO) TO += SO.xp;
      return {
        keys: DO.map((OO => OO.key)),
        xp: TO,
        rewards: (0, SO.k)(MO.map((OO => OO.reward))),
        here: DO.length > 0
      }
    }

    function kO(OO) {
      let DO = null;
      for (const MO of OO.toClaim) MO.claimableHere && (null === DO || MO.unlockedAt > DO) && (DO = MO.unlockedAt);
      return DO
    }

    function aO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return LO((0, HO.r)(OO, DO, MO).filter((OO => !(0, TO.cb)(OO.definition, MO))), (0, TO.W)(DO))
    }

    function QO(OO, DO) {
      return (0, TO.Z)(OO, DO).length > 0
    }

    function LO(OO, DO) {
      const MO = new Map(OO.map((OO => [OO.id, OO]))),
        TO = new Map;
      for (const HO of DO) {
        const OO = HO.ids.flatMap((OO => {
          var DO;
          return null !== (DO = MO.get(OO)) && void 0 !== DO ? DO : []
        }));
        for (const DO of HO.ids) TO.set(DO, OO)
      }
      const SO = [];
      for (const HO of OO) {
        const OO = TO.get(HO.id);
        OO ? OO[0] === HO && SO.push(IO(OO)) : SO.push(IO([HO]))
      }
      return SO
    }

    function gO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const MO = OO.scopes.filter((OO => OO !== TO.ab)),
        SO = OO => {
          if (OO.scope === TO.ab) return MO.length;
          const DO = MO.indexOf(OO.scope);
          return -1 === DO ? MO.length + 1 : DO
        };
      return OO.shown.sets.filter((OO => QO(OO, DO))).sort(((OO, DO) => SO(OO) - SO(DO)))
    }

    function zO(OO, DO) {
      return OO.tiers.some((OO => OO.key === DO))
    }

    function EO(OO, DO) {
      var MO;
      return null !== (MO = OO.tiers.find((OO => OO.key === DO))) && void 0 !== MO ? MO : OO.face
    }

    function PO(OO, DO) {
      return OO.tiers.filter((OO => OO !== DO))
    }

    function xO(OO, DO) {
      var MO;
      return null !== (MO = OO.find((OO => zO(OO, DO)))) && void 0 !== MO ? MO : null
    }

    function XO(OO) {
      var DO, MO;
      let TO = null;
      for (const IO of OO) {
        var SO;
        const {
          next: OO
        } = IO;
        if (!OO || !(0, HO.v)(OO)) continue;
        const DO = null === (SO = TO) || void 0 === SO ? void 0 : SO.next;
        (!DO || (0, HO.d)(OO, DO) < 0) && (TO = IO)
      }
      return null !== (DO = null === (MO = TO) || void 0 === MO ? void 0 : MO.key) && void 0 !== DO ? DO : null
    }

    function pO(OO, DO) {
      var MO, TO, SO, IO, uO;
      let aO = null;
      for (const HO of DO) {
        const OO = kO(HO);
        null !== OO && (null === aO || OO > aO.at) && (aO = {
          key: HO.key,
          at: OO
        })
      }
      if (aO) return aO.key;
      const QO = null === (MO = DO[0]) || void 0 === MO ? void 0 : MO.face.scope,
        LO = void 0 !== QO && OO.scopes.includes(QO) ? XO(DO) : null;
      if (null !== LO) return LO;
      const gO = null !== (TO = null !== (SO = null !== (IO = DO.find((OO => {
        let {
          next: DO
        } = OO;
        return null !== DO && (0, HO.v)(DO)
      }))) && void 0 !== IO ? IO : DO.find((OO => {
        let {
          next: DO
        } = OO;
        return null !== DO && !DO.hidden
      }))) && void 0 !== SO ? SO : DO.find((OO => {
        let {
          next: DO
        } = OO;
        return null !== DO
      }))) && void 0 !== TO ? TO : DO[0];
      return null !== (uO = null === gO || void 0 === gO ? void 0 : gO.key) && void 0 !== uO ? uO : null
    }
  },
  44258: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => LO,
      f: () => aO,
      j: () => zO
    });
    var TO = MO(63),
      SO = MO(44265);

    function HO(OO) {
      let {
        achRarities: DO
      } = OO;
      return new Map(Object.entries(DO).map((OO => {
        let [DO, {
          achPercent: MO,
          achTier: TO
        }] = OO;
        return [DO, {
          percent: MO,
          tier: TO
        }]
      })))
    }
    var IO = MO(1989),
      uO = MO(1415),
      kO = MO(13);

    function aO() {
      const [OO, DO] = (0, TO.useState)((() => SO.achievementClientState.getSnapshot()));
      return (0, TO.useEffect)((() => (DO(SO.achievementClientState.getSnapshot()), SO.achievementClientState.subscribe((() => {
        DO(SO.achievementClientState.getSnapshot())
      })))), []), OO
    }
    const QO = new class {
      constructor(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = OO, this.now = DO, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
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
          this.mocked || this.set(HO(OO))
        }), (OO => {
          console.error("Failed to load achievement rarities", OO)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(OO) {
        this.mocked = !0, this.set(HO(OO))
      }
      set(OO) {
        this.rarities = OO;
        for (const DO of this.listeners) DO()
      }
    }((async () => IO.d.makeSocialApiRequest("/social/get-achievement-rarity", await uO.userContextManager.getCurrentUserContext())));

    function LO() {
      const [OO, DO] = (0, TO.useState)((() => QO.get()));
      return (0, TO.useEffect)((() => (QO.load(), DO(QO.get()), QO.subscribe((() => {
        DO(QO.get())
      })))), []), OO
    }
    const gO = (0, TO.createContext)(null);

    function zO() {
      const OO = (0, TO.useContext)(gO),
        {
          gameState: DO
        } = (0, kO.n)(["gameState"]),
        {
          hasRecord: MO
        } = aO();
      return null !== OO && void 0 !== OO ? OO : "inGame" === DO && MO
    }
  },
  44299: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => LO,
      e: () => PO,
      i: () => CO,
      k: () => pO,
      n: () => XO,
      o: () => xO,
      r: () => ZO
    });
    var TO = MO(63),
      SO = MO(4412),
      HO = MO(44301),
      IO = MO(41655),
      uO = MO(44304);
    const kO = 6e4,
      aO = 60 * kO,
      QO = 24 * aO;

    function LO(OO, DO) {
      const MO = OO - DO;
      return MO <= 0 ? null : MO >= QO ? {
        unit: "days",
        count: Math.floor(MO / QO)
      } : MO >= aO ? {
        unit: "hours",
        count: Math.floor(MO / aO)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(MO / kO))
      }
    }

    function gO(OO) {
      let {
        retiresAt: DO
      } = OO;
      return void 0 === DO ? null : Date.parse(DO)
    }

    function zO(OO) {
      return OO.hidesCountdown ? null : gO(OO)
    }

    function EO(OO, DO) {
      return (0, SO.cb)(OO, DO) ? null : zO(OO)
    }

    function PO(OO, DO) {
      let MO = null;
      for (const TO of OO.tiers) {
        const OO = null === TO.unlockedAt ? EO(TO.definition, DO) : null;
        null !== OO && (null === MO || OO < MO) && (MO = OO)
      }
      return MO
    }

    function xO(OO) {
      const DO = Object.values(OO.achievements).map((OO => {
        var DO;
        return null !== (DO = zO(OO)) && void 0 !== DO ? DO : Number.NaN
      }));
      return DO.length > 0 && !Number.isNaN(DO[0]) && DO.every((OO => OO === DO[0])) ? DO[0] : null
    }

    function XO(OO) {
      if (void 0 === OO.retiresAt) return null;
      const DO = void 0 === OO.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(OO.addedAt);
      return Math.max(DO, Date.parse(OO.retiresAt) - QO)
    }

    function pO(OO, DO, MO, TO) {
      let {
        definition: HO,
        unlockedAt: uO
      } = MO;
      const kO = null === uO ? EO(HO, TO) : null,
        aO = null === kO ? null : LO(kO, TO);
      if (null !== aO) return (0, IO.s)(OO, DO, aO);
      if (!(0, SO.cb)(HO, TO)) return null;
      const QO = XO(HO);
      return null === QO ? OO("achievements:limitedTime") : OO("achievements:limitedTimeOn", {
        date: (0, IO.f)(DO, QO)
      })
    }

    function wO(OO, DO, MO) {
      const TO = Object.keys(DO.achievements).filter((OO => (0, SO.cb)(DO.achievements[OO], MO))).map((MO => (0, uO.l)(OO, DO, MO))).filter((OO => null !== OO.unlockedAt)),
        IO = Object.keys(DO.counters).map((OO => ({
          counter: OO,
          ids: (0, SO.J)(DO, OO)
        })));
      return (0, HO.c)(TO, IO)
    }

    function CO(OO, DO) {
      const MO = [],
        TO = [];
      for (const SO of OO.shown.sets) {
        const IO = wO(OO, SO, DO);
        0 !== IO.length && ((0, HO.B)(SO, DO) ? MO.push(...IO) : TO.push({
          set: SO,
          badges: IO
        }))
      }
      return MO.length > 0 ? [{
        set: null,
        badges: MO
      }, ...TO] : TO
    }

    function ZO(OO) {
      const [DO, MO] = (0, TO.useState)(Date.now);
      let HO = Number.POSITIVE_INFINITY;
      for (const TO of OO)
        for (const OO of Object.values(TO.achievements)) {
          const MO = (0, SO.cb)(OO, DO) ? null : gO(OO);
          HO = Math.min(HO, null !== MO && void 0 !== MO ? MO : Number.POSITIVE_INFINITY)
        }
      return (0, TO.useEffect)((() => {
        if (HO === Number.POSITIVE_INFINITY) return;
        const OO = setTimeout((() => {
          MO(Date.now())
        }), Math.min(kO, HO - DO));
        return () => {
          clearTimeout(OO)
        }
      }), [DO, HO]), DO
    }
  },
  44304: (OO, DO, MO) => {
    MO.d(DO, {
      A: () => AO,
      c: () => EO,
      d: () => UO,
      h: () => XO,
      l: () => zO,
      p: () => xO,
      r: () => wO,
      t: () => PO,
      v: () => KO,
      w: () => CO
    });
    var TO = MO(115),
      SO = MO(4412),
      HO = MO(4406),
      IO = MO(38497),
      uO = MO(44238),
      kO = MO(41257),
      aO = MO(4398);
    const QO = new Map;

    function LO(OO) {
      let DO = QO.get(OO);
      if (!DO) {
        DO = new Map;
        for (const MO of (0, SO.W)(OO)) MO.ids.forEach(((OO, TO) => {
          DO.set(OO, {
            index: TO + 1,
            count: MO.ids.length
          })
        }));
        QO.set(OO, DO)
      }
      return DO
    }

    function gO(OO, DO) {
      var MO;
      const TO = null === (MO = DO.progress) || void 0 === MO ? void 0 : MO.counter;
      return OO.scope === SO.ab && void 0 !== TO && SO.z.includes(TO)
    }

    function zO(OO, DO, MO) {
      var uO, kO, aO, QO;
      const zO = DO.achievements[MO],
        EO = (0, HO.g)(DO.scope, MO),
        PO = Object.hasOwn(OO.unlocks, EO) ? OO.unlocks[EO] : null,
        xO = OO.unclaimed.includes(EO),
        XO = null !== (uO = null === (kO = zO.progress) || void 0 === kO ? void 0 : kO.target) && void 0 !== uO ? uO : 0,
        pO = zO.progress && (0, HO.g)(DO.scope, zO.progress.counter),
        wO = pO && Object.hasOwn(OO.counters, pO) ? OO.counters[pO] : 0,
        CO = void 0 !== OO.otherPlayer,
        ZO = !CO && null === PO && void 0 !== zO.progress && XO > 1;
      return {
        key: EO,
        scope: DO.scope,
        id: MO,
        definition: zO,
        difficulty: (0, SO.H)(zO),
        xp: (0, SO.Y)(zO),
        unlockedAt: PO,
        undated: CO && null !== PO,
        toClaim: xO,
        claimableHere: xO && IO.d.isClaimableIn(EO, OO.rewardScopes),
        reward: IO.d.getReward(EO),
        progress: ZO ? {
          value: Math.min(wO, XO),
          target: XO
        } : null,
        tier: null !== (aO = LO(DO).get(MO)) && void 0 !== aO ? aO : null,
        hidden: null === PO && !0 === zO.secret,
        meta: gO(DO, zO),
        progressLimit: (0, SO.K)(DO, zO),
        companion: null === PO ? null : null !== (QO = (0, TO.e)(OO.companions, EO)) && void 0 !== QO ? QO : null,
        countsIn: (0, SO.G)(DO, MO),
        countsInMaxPerMinute: (0, SO.O)(DO, zO)
      }
    }

    function EO(OO, DO, MO) {
      var SO, HO;
      const aO = (0, TO.h)();
      for (const TO of DO.achUnlocked) aO[TO] = 0;
      return {
        hasRecord: !0,
        releasedScopes: MO,
        shown: (0, uO.d)(IO.d, MO).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: aO,
        claims: aO,
        counters: (0, TO.h)(),
        xp: null !== (SO = OO.achXp) && void 0 !== SO ? SO : 0,
        level: (0, kO.k)(null !== (HO = OO.achXp) && void 0 !== HO ? HO : 0),
        unclaimed: [],
        claimable: [],
        showcase: OO.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, TO.h)(),
        otherPlayer: {
          secrets: DO.achSecrets
        }
      }
    }

    function PO(OO, DO) {
      var MO, SO, HO;
      return null !== (MO = (0, TO.e)(null !== (SO = null === (HO = OO.otherPlayer) || void 0 === HO ? void 0 : HO.secrets) && void 0 !== SO ? SO : {}, DO)) && void 0 !== MO ? MO : 0
    }

    function xO(OO) {
      const DO = new Map;
      for (const {
          definition: TO
        }
        of OO) {
        var MO;
        if (TO.hint) DO.set(TO.hint, (null !== (MO = DO.get(TO.hint)) && void 0 !== MO ? MO : 0) + 1)
      }
      return [...DO]
    }

    function XO(OO, DO) {
      const MO = (0, HO.m)(DO),
        TO = MO && OO.shown.getAchievementSet(MO.scope);
      return TO && Object.hasOwn(TO.achievements, MO.name) ? zO(OO, TO, MO.name) : null
    }

    function pO(OO, DO) {
      return (0, aO.f)(DO) || Object.hasOwn(OO.unlocks, DO)
    }

    function wO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(DO.achievements).map((MO => zO(OO, DO, MO))).filter((DO => pO(OO, DO.key) && (!(0, SO.cb)(DO.definition, MO) || null !== DO.unlockedAt)))
    }

    function CO(OO, DO) {
      let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        TO = 0,
        IO = 0,
        uO = 0;
      const kO = [];
      for (const aO of (0, SO.Z)(DO, MO)) {
        const MO = (0, HO.g)(DO.scope, aO);
        if (!pO(OO, MO)) continue;
        kO.push(aO);
        const QO = (0, SO.Y)(DO.achievements[aO]);
        uO += QO, Object.hasOwn(OO.unlocks, MO) && (TO++, IO += Object.hasOwn(OO.claims, MO) ? QO : 0)
      }
      return TO = Math.min(kO.length, TO + PO(OO, DO.scope)), {
        scope: DO.scope,
        unlocked: TO,
        total: kO.length,
        toClaim: OO.unclaimed.filter((OO => {
          const MO = (0, HO.m)(OO);
          return (null === MO || void 0 === MO ? void 0 : MO.scope) === DO.scope && kO.includes(MO.name)
        })).length,
        earnedXp: IO,
        totalXp: uO,
        fraction: 0 === kO.length ? 0 : TO / kO.length,
        mastered: kO.length > 0 && TO === kO.length
      }
    }

    function ZO(OO) {
      return null === OO.progress ? 0 : OO.progress.value / OO.progress.target
    }

    function KO(OO) {
      return null === OO.unlockedAt && !OO.hidden && !(0, SO.cb)(OO.definition) && null !== OO.progress && OO.progress.value > 0
    }

    function UO(OO, DO) {
      return ZO(DO) - ZO(OO) || OO.xp - DO.xp
    }
    const sO = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function AO(OO) {
      let DO = OO,
        MO = "";
      for (const [TO, SO] of sO)
        for (; DO >= TO;) MO += SO, DO -= TO;
      return MO
    }
  },
  41666: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => ZO,
      g: () => PO,
      j: () => KO
    });
    var TO = MO(63),
      SO = MO(2176),
      HO = MO.n(SO),
      IO = MO(662),
      uO = MO(675),
      kO = MO(2386),
      aO = MO(1989),
      QO = MO(2194),
      LO = MO(2186),
      gO = MO(1410);
    const zO = new(HO())({
        ttl: 6e4,
        max: 100
      }),
      EO = new Set;

    function PO() {
      zO.clear();
      for (const OO of EO) OO()
    }

    function xO(OO) {
      var DO, MO, TO;
      return `${null!==(DO=OO.playerUrlId)&&void 0!==DO?DO:""}|${null!==(MO=OO.playerLowerCaseName)&&void 0!==MO?MO:""}|${null!==(TO=OO.achScope)&&void 0!==TO?TO:""}|${!0===OO.achAll}`
    }
    const XO = new Set([420, 435]),
      pO = new WeakSet;
    const wO = 1500;

    function CO(OO, DO) {
      const MO = xO(DO),
        TO = zO.get(MO);
      if ((null === TO || void 0 === TO ? void 0 : TO.userContext) === OO) return TO.response;
      const SO = async function(OO, DO) {
        try {
          return await OO()
        } catch (TO) {
          var MO;
          if (!(TO instanceof IO.b) || 429 !== TO.httpCode) throw TO;
          if (await (0, uO.G)((0, QO.h)(Math.max(wO, null !== (MO = TO.retryAfterMs) && void 0 !== MO ? MO : 0))), !DO()) throw pO.add(TO), TO;
          return OO()
        }
      }((() => aO.d.makeSocialApiRequest("/social/get-player-achievements", OO, DO)), (() => {
        var OO;
        return (null === (OO = zO.get(MO)) || void 0 === OO ? void 0 : OO.response) === SO
      })).then((OO => function(OO) {
        var DO, MO;
        return null === OO.achView ? OO : {
          ...OO,
          achReleasedScopes: null !== (DO = OO.achReleasedScopes) && void 0 !== DO ? DO : [],
          achOwnAll: null !== (MO = OO.achOwnAll) && void 0 !== MO ? MO : null
        }
      }(OO)));
      return zO.set(MO, {
        userContext: OO,
        response: SO
      }), SO.catch((OO => {
        var DO;
        ! function(OO) {
          OO instanceof IO.b && XO.has(OO.httpCode) || OO instanceof Error && pO.has(OO) || (0, kO.reportClientError)("uncaught", OO, `achievements_${(0,LO.g)(OO)}`)
        }(OO), (null === (DO = zO.get(MO)) || void 0 === DO ? void 0 : DO.response) === SO && zO.delete(MO)
      })), SO
    }

    function ZO(OO) {
      return OO.urlId ? {
        playerUrlId: OO.urlId
      } : {
        playerLowerCaseName: OO.name.toLowerCase()
      }
    }

    function KO(OO) {
      const {
        userContext: DO,
        isUserContextUpdating: MO
      } = (0, gO.d)(), SO = null === OO || void 0 === OO ? void 0 : OO.playerUrlId, HO = null === OO || void 0 === OO ? void 0 : OO.playerLowerCaseName, IO = null === OO || void 0 === OO ? void 0 : OO.achScope, uO = null === OO || void 0 === OO ? void 0 : OO.achAll, kO = OO && xO(OO), [aO, QO] = (0, TO.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [LO, zO] = (0, TO.useState)(0);
      return (0, TO.useEffect)((() => {
        const OO = () => {
          zO((OO => OO + 1))
        };
        return EO.add(OO), () => {
          EO.delete(OO)
        }
      }), []), (0, TO.useEffect)((() => {
        if (null === kO || MO) return;
        let OO = !0;
        return QO((OO => OO.key === kO && OO.userContext === DO && "loaded" === OO.state.status ? OO : {
          key: kO,
          userContext: DO,
          state: {
            status: "loading"
          }
        })), CO(DO, {
          playerUrlId: SO,
          playerLowerCaseName: HO,
          achScope: IO,
          achAll: uO
        }).then((MO => {
          OO && QO({
            key: kO,
            userContext: DO,
            state: {
              status: "loaded",
              response: MO
            }
          })
        })).catch((MO => {
          console.error("Failed to load player achievements", MO), OO && QO({
            key: kO,
            userContext: DO,
            state: {
              status: "failed"
            }
          })
        })), () => {
          OO = !1
        }
      }), [kO, MO, DO, LO]), aO.key === kO ? aO.state : {
        status: "loading"
      }
    }
  },
  42236: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO,
      h: () => TO,
      k: () => uO
    });
    const TO = "Plugin|Achievements",
      SO = 8,
      HO = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function IO(OO) {
      return "object" === typeof OO && null !== OO && !Array.isArray(OO)
    }

    function uO(OO) {
      return IO(OO) && HO.includes(OO.achKind) ? OO : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  44287: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);