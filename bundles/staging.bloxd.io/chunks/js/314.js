export const id = 314;
export const ids = [314];
export const modules = {
  43601: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => VY,
      d: () => BY
    });
    var lY = bY(4343),
      HY = bY(1517),
      vY = bY(41278),
      qY = bY(1418);

    function BY(YY) {
      return `AchievementDifficulty-${YY}`
    }

    function VY(YY) {
      let {
        difficulty: QY,
        labelShown: bY = !0
      } = YY;
      const {
        t: VY
      } = (0, HY.B)(), yY = lY.g.indexOf(QY) + 1;
      return (0, qY.jsxs)("span", {
        className: `AchievementDifficultyPips ${BY(QY)}`,
        children: [(0, qY.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: lY.g.map(((YY, QY) => (0, qY.jsx)("span", {
            className: QY < yY ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, YY)))
        }), (0, qY.jsx)("span", {
          className: bY ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, vY.n)(VY, QY)
        })]
      })
    }
  },
  43628: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(1517),
      qY = bY(1418);

    function BY(YY) {
      let {
        value: QY,
        target: bY,
        compact: lY = !1
      } = YY;
      const {
        t: BY,
        selectedLanguage: VY
      } = (0, vY.B)(), yY = BY("achievements:progress", {
        value: QY.toLocaleString(VY.code),
        target: bY.toLocaleString(VY.code)
      });
      return (0, qY.jsxs)("div", {
        className: HY()("AchievementProgress", {
          Compact: lY
        }),
        children: [(0, qY.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": bY,
          "aria-valuenow": QY,
          "aria-valuetext": yY,
          children: (0, qY.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*QY/bY)}%`
            }
          })
        }), (0, qY.jsx)("span", {
          className: "AchievementProgressLabel",
          children: yY
        })]
      })
    }
  },
  43634: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => yY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(1517),
      qY = bY(1813),
      BY = bY(41278),
      VY = bY(1418);

    function yY(YY) {
      let {
        rarity: QY,
        className: bY
      } = YY;
      const {
        t: lY,
        selectedLanguage: yY
      } = (0, vY.B)();
      return (0, VY.jsxs)("span", {
        className: HY()("AchievementRarityLabel", `AchievementRarity-${QY.tier}`, bY),
        children: [(0, VY.jsx)(qY.e, {
          name: "gem"
        }), (0, BY.x)(lY, yY.code, QY)]
      })
    }
  },
  43582: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => CY,
      g: () => ZY,
      h: () => xY,
      l: () => BY,
      m: () => fY,
      o: () => KY,
      r: () => eY,
      u: () => FY,
      w: () => yY,
      x: () => oY,
      y: () => pY
    });
    var lY = bY(4343),
      HY = bY(43537),
      vY = bY(43587);

    function qY(YY) {
      var QY, bY;
      const lY = YY.filter((YY => null !== YY.unlockedAt)),
        HY = null !== (QY = lY.at(-1)) && void 0 !== QY ? QY : YY[0],
        vY = null !== (bY = YY.slice(null === HY.unlockedAt ? 0 : YY.indexOf(HY) + 1).find((YY => null === YY.unlockedAt))) && void 0 !== bY ? bY : null,
        qY = lY.filter((YY => YY.toClaim));
      return {
        key: YY[0].key,
        tiers: YY,
        face: HY,
        next: vY,
        toClaim: qY
      }
    }

    function BY(YY) {
      if (0 === YY.toClaim.length) return null;
      const QY = YY.toClaim.filter((YY => YY.claimableHere)),
        bY = QY.length > 0 ? QY : YY.toClaim;
      let lY = 0;
      for (const HY of bY) lY += HY.xp;
      return {
        keys: QY.map((YY => YY.key)),
        xp: lY,
        rewards: (0, HY.k)(bY.map((YY => YY.reward))),
        here: QY.length > 0
      }
    }

    function VY(YY) {
      let QY = null;
      for (const bY of YY.toClaim) bY.claimableHere && (null === QY || bY.unlockedAt > QY) && (QY = bY.unlockedAt);
      return QY
    }

    function yY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return ZY((0, vY.r)(YY, QY, bY).filter((YY => !(0, lY.fb)(YY.definition, bY))), (0, lY.W)(QY))
    }

    function pY(YY, QY) {
      return (0, lY.ab)(YY, QY).length > 0
    }

    function ZY(YY, QY) {
      const bY = new Map(YY.map((YY => [YY.id, YY]))),
        lY = new Map;
      for (const vY of QY) {
        const YY = vY.ids.flatMap((YY => {
          var QY;
          return null !== (QY = bY.get(YY)) && void 0 !== QY ? QY : []
        }));
        for (const QY of vY.ids) lY.set(QY, YY)
      }
      const HY = [];
      for (const vY of YY) {
        const YY = lY.get(vY.id);
        YY ? YY[0] === vY && HY.push(qY(YY)) : HY.push(qY([vY]))
      }
      return HY
    }

    function fY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const bY = YY.scopes.filter((YY => YY !== lY.bb)),
        HY = YY => {
          if (YY.scope === lY.bb) return bY.length;
          const QY = bY.indexOf(YY.scope);
          return -1 === QY ? bY.length + 1 : QY
        };
      return YY.shown.sets.filter((YY => pY(YY, QY))).sort(((YY, QY) => HY(YY) - HY(QY)))
    }

    function CY(YY, QY) {
      return YY.tiers.some((YY => YY.key === QY))
    }

    function oY(YY, QY) {
      var bY;
      return null !== (bY = YY.tiers.find((YY => YY.key === QY))) && void 0 !== bY ? bY : YY.face
    }

    function FY(YY, QY) {
      return YY.tiers.filter((YY => YY !== QY))
    }

    function xY(YY, QY) {
      var bY;
      return null !== (bY = YY.find((YY => CY(YY, QY)))) && void 0 !== bY ? bY : null
    }

    function KY(YY) {
      var QY, bY;
      let lY = null;
      for (const qY of YY) {
        var HY;
        const {
          next: YY
        } = qY;
        if (!YY || !(0, vY.x)(YY)) continue;
        const QY = null === (HY = lY) || void 0 === HY ? void 0 : HY.next;
        (!QY || (0, vY.f)(YY, QY) < 0) && (lY = qY)
      }
      return null !== (QY = null === (bY = lY) || void 0 === bY ? void 0 : bY.key) && void 0 !== QY ? QY : null
    }

    function eY(YY, QY) {
      var bY, lY, HY, qY, BY;
      let yY = null;
      for (const vY of QY) {
        const YY = VY(vY);
        null !== YY && (null === yY || YY > yY.at) && (yY = {
          key: vY.key,
          at: YY
        })
      }
      if (yY) return yY.key;
      const pY = null === (bY = QY[0]) || void 0 === bY ? void 0 : bY.face.scope,
        ZY = void 0 !== pY && YY.scopes.includes(pY) ? KY(QY) : null;
      if (null !== ZY) return ZY;
      const fY = null !== (lY = null !== (HY = null !== (qY = QY.find((YY => {
        let {
          next: QY
        } = YY;
        return null !== QY && (0, vY.x)(QY)
      }))) && void 0 !== qY ? qY : QY.find((YY => {
        let {
          next: QY
        } = YY;
        return null !== QY && !QY.hidden
      }))) && void 0 !== HY ? HY : QY.find((YY => {
        let {
          next: QY
        } = YY;
        return null !== QY
      }))) && void 0 !== lY ? lY : QY[0];
      return null !== (BY = null === fY || void 0 === fY ? void 0 : fY.key) && void 0 !== BY ? BY : null
    }
  },
  43572: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => ZY,
      g: () => yY,
      j: () => CY
    });
    var lY = bY(64),
      HY = bY(43530);

    function vY(YY) {
      let {
        achRarities: QY
      } = YY;
      return new Map(Object.entries(QY).map((YY => {
        let [QY, {
          achPercent: bY,
          achTier: lY
        }] = YY;
        return [QY, {
          percent: bY,
          tier: lY
        }]
      })))
    }
    var qY = bY(1956),
      BY = bY(1447),
      VY = bY(16);

    function yY() {
      const [YY, QY] = (0, lY.useState)((() => HY.achievementClientState.getSnapshot()));
      return (0, lY.useEffect)((() => (QY(HY.achievementClientState.getSnapshot()), HY.achievementClientState.subscribe((() => {
        QY(HY.achievementClientState.getSnapshot())
      })))), []), YY
    }
    const pY = new class {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = YY, this.now = QY, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
      load() {
        const YY = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && YY - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = YY, this.fetchRarities().then((YY => {
          this.mocked || this.set(vY(YY))
        }), (YY => {
          console.error("Failed to load achievement rarities", YY)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(YY) {
        this.mocked = !0, this.set(vY(YY))
      }
      set(YY) {
        this.rarities = YY;
        for (const QY of this.listeners) QY()
      }
    }((async () => qY.c.makeSocialApiRequest("/social/get-achievement-rarity", await BY.userContextManager.getCurrentUserContext())));

    function ZY() {
      const [YY, QY] = (0, lY.useState)((() => pY.get()));
      return (0, lY.useEffect)((() => (pY.load(), QY(pY.get()), pY.subscribe((() => {
        QY(pY.get())
      })))), []), YY
    }
    const fY = (0, lY.createContext)(null);

    function CY() {
      const YY = (0, lY.useContext)(fY),
        {
          gameState: QY
        } = (0, VY.o)(["gameState"]),
        {
          hasRecord: bY
        } = yY();
      return null !== YY && void 0 !== YY ? YY : "inGame" === QY && bY
    }
  },
  43612: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => ZY,
      f: () => FY,
      h: () => GY,
      i: () => eY,
      k: () => KY,
      l: () => xY,
      n: () => AY
    });
    var lY = bY(64),
      HY = bY(4343),
      vY = bY(43582),
      qY = bY(41278),
      BY = bY(43587);
    const VY = 6e4,
      yY = 60 * VY,
      pY = 24 * yY;

    function ZY(YY, QY) {
      const bY = YY - QY;
      return bY <= 0 ? null : bY >= pY ? {
        unit: "days",
        count: Math.floor(bY / pY)
      } : bY >= yY ? {
        unit: "hours",
        count: Math.floor(bY / yY)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(bY / VY))
      }
    }

    function fY(YY) {
      let {
        retiresAt: QY
      } = YY;
      return void 0 === QY ? null : Date.parse(QY)
    }

    function CY(YY) {
      return YY.hidesCountdown ? null : fY(YY)
    }

    function oY(YY, QY) {
      return (0, HY.fb)(YY, QY) ? null : CY(YY)
    }

    function FY(YY, QY) {
      let bY = null;
      for (const lY of YY.tiers) {
        const YY = null === lY.unlockedAt ? oY(lY.definition, QY) : null;
        null !== YY && (null === bY || YY < bY) && (bY = YY)
      }
      return bY
    }

    function xY(YY) {
      const QY = Object.values(YY.achievements).map((YY => {
        var QY;
        return null !== (QY = CY(YY)) && void 0 !== QY ? QY : Number.NaN
      }));
      return QY.length > 0 && !Number.isNaN(QY[0]) && QY.every((YY => YY === QY[0])) ? QY[0] : null
    }

    function KY(YY) {
      if (void 0 === YY.retiresAt) return null;
      const QY = void 0 === YY.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(YY.addedAt);
      return Math.max(QY, Date.parse(YY.retiresAt) - pY)
    }

    function eY(YY, QY, bY, lY) {
      let {
        definition: vY,
        unlockedAt: BY
      } = bY;
      const VY = null === BY ? oY(vY, lY) : null,
        yY = null === VY ? null : ZY(VY, lY);
      if (null !== yY) return (0, qY.r)(YY, QY, yY);
      if (!(0, HY.fb)(vY, lY)) return null;
      const pY = KY(vY);
      return null === pY ? YY("achievements:limitedTime") : YY("achievements:limitedTimeOn", {
        date: (0, qY.e)(QY, pY)
      })
    }

    function DY(YY, QY, bY) {
      const lY = Object.keys(QY.achievements).filter((YY => (0, HY.fb)(QY.achievements[YY], bY))).map((bY => (0, BY.m)(YY, QY, bY))).filter((YY => null !== YY.unlockedAt)),
        qY = Object.keys(QY.counters).map((YY => ({
          counter: YY,
          ids: (0, HY.L)(QY, YY)
        })));
      return (0, vY.g)(lY, qY)
    }

    function GY(YY, QY) {
      const bY = [],
        lY = [];
      for (const HY of YY.shown.sets) {
        const qY = DY(YY, HY, QY);
        0 !== qY.length && ((0, vY.y)(HY, QY) ? bY.push(...qY) : lY.push({
          set: HY,
          badges: qY
        }))
      }
      return bY.length > 0 ? [{
        set: null,
        badges: bY
      }, ...lY] : lY
    }

    function AY(YY) {
      const [QY, bY] = (0, lY.useState)(Date.now);
      let vY = Number.POSITIVE_INFINITY;
      for (const lY of YY)
        for (const YY of Object.values(lY.achievements)) {
          const bY = (0, HY.fb)(YY, QY) ? null : fY(YY);
          vY = Math.min(vY, null !== bY && void 0 !== bY ? bY : Number.POSITIVE_INFINITY)
        }
      return (0, lY.useEffect)((() => {
        if (vY === Number.POSITIVE_INFINITY) return;
        const YY = setTimeout((() => {
          bY(Date.now())
        }), Math.min(VY, vY - QY));
        return () => {
          clearTimeout(YY)
        }
      }), [QY, vY]), QY
    }
  },
  43587: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => oY,
      f: () => mY,
      j: () => KY,
      m: () => CY,
      p: () => xY,
      r: () => DY,
      u: () => FY,
      x: () => LY,
      y: () => GY,
      z: () => rY
    });
    var lY = bY(139),
      HY = bY(4343),
      vY = bY(4334),
      qY = bY(41265),
      BY = bY(43555),
      VY = bY(41301),
      yY = bY(4322);
    const pY = new Map;

    function ZY(YY) {
      let QY = pY.get(YY);
      if (!QY) {
        QY = new Map;
        for (const bY of (0, HY.W)(YY)) bY.ids.forEach(((YY, lY) => {
          QY.set(YY, {
            index: lY + 1,
            count: bY.ids.length
          })
        }));
        pY.set(YY, QY)
      }
      return QY
    }

    function fY(YY, QY) {
      var bY;
      const lY = null === (bY = QY.progress) || void 0 === bY ? void 0 : bY.counter;
      return YY.scope === HY.bb && void 0 !== lY && HY.B.includes(lY)
    }

    function CY(YY, QY, bY) {
      var BY, VY, yY, pY;
      const CY = QY.achievements[bY],
        oY = (0, vY.f)(QY.scope, bY),
        FY = Object.hasOwn(YY.unlocks, oY) ? YY.unlocks[oY] : null,
        xY = null !== FY && !Object.hasOwn(YY.claims, oY),
        KY = null !== (BY = null === (VY = CY.progress) || void 0 === VY ? void 0 : VY.target) && void 0 !== BY ? BY : 0,
        eY = CY.progress && (0, vY.f)(QY.scope, CY.progress.counter),
        DY = eY && Object.hasOwn(YY.counters, eY) ? YY.counters[eY] : 0,
        GY = void 0 !== YY.otherPlayer,
        AY = !GY && null === FY && void 0 !== CY.progress && KY > 1;
      return {
        key: oY,
        scope: QY.scope,
        id: bY,
        definition: CY,
        difficulty: (0, HY.I)(CY),
        xp: (0, HY.Y)(CY),
        unlockedAt: FY,
        undated: GY && null !== FY,
        toClaim: xY,
        claimableHere: xY && qY.f.isClaimableIn(oY, YY.rewardScopes),
        reward: qY.f.getReward(oY),
        progress: AY ? {
          value: Math.min(DY, KY),
          target: KY
        } : null,
        tier: null !== (yY = ZY(QY).get(bY)) && void 0 !== yY ? yY : null,
        hidden: null === FY && !0 === CY.secret,
        meta: fY(QY, CY),
        progressLimit: (0, HY.N)(QY, CY),
        companion: null === FY ? null : null !== (pY = (0, lY.e)(YY.companions, oY)) && void 0 !== pY ? pY : null,
        countsIn: (0, HY.F)(QY, bY),
        countsInMaxPerMinute: (0, HY.O)(QY, CY)
      }
    }

    function oY(YY, QY, bY) {
      var HY, vY;
      const yY = (0, lY.h)();
      for (const lY of QY.achUnlocked) yY[lY] = 0;
      return {
        hasRecord: !0,
        releasedScopes: bY,
        shown: (0, BY.c)(qY.f, bY).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: yY,
        claims: yY,
        counters: (0, lY.h)(),
        xp: null !== (HY = YY.achXp) && void 0 !== HY ? HY : 0,
        level: (0, VY.f)(null !== (vY = YY.achXp) && void 0 !== vY ? vY : 0),
        unclaimed: [],
        claimable: [],
        showcase: YY.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, lY.h)(),
        otherPlayer: {
          secrets: QY.achSecrets
        }
      }
    }

    function FY(YY, QY) {
      var bY, HY, vY;
      return null !== (bY = (0, lY.e)(null !== (HY = null === (vY = YY.otherPlayer) || void 0 === vY ? void 0 : vY.secrets) && void 0 !== HY ? HY : {}, QY)) && void 0 !== bY ? bY : 0
    }

    function xY(YY) {
      const QY = new Map;
      for (const {
          definition: lY
        }
        of YY) {
        var bY;
        if (lY.hint) QY.set(lY.hint, (null !== (bY = QY.get(lY.hint)) && void 0 !== bY ? bY : 0) + 1)
      }
      return [...QY]
    }

    function KY(YY, QY) {
      const bY = (0, vY.l)(QY),
        lY = bY && YY.shown.getAchievementSet(bY.scope);
      return lY && Object.hasOwn(lY.achievements, bY.name) ? CY(YY, lY, bY.name) : null
    }

    function eY(YY, QY) {
      return (0, yY.g)(QY) || Object.hasOwn(YY.unlocks, QY)
    }

    function DY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(QY.achievements).map((bY => CY(YY, QY, bY))).filter((QY => eY(YY, QY.key) && (!(0, HY.fb)(QY.definition, bY) || null !== QY.unlockedAt)))
    }

    function GY(YY, QY) {
      let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        lY = 0,
        qY = 0,
        BY = 0;
      const VY = [];
      for (const yY of (0, HY.ab)(QY, bY)) {
        const bY = (0, vY.f)(QY.scope, yY);
        if (!eY(YY, bY)) continue;
        VY.push(yY);
        const pY = (0, HY.Y)(QY.achievements[yY]);
        BY += pY, Object.hasOwn(YY.unlocks, bY) && (lY++, qY += Object.hasOwn(YY.claims, bY) ? pY : 0)
      }
      return lY = Math.min(VY.length, lY + FY(YY, QY.scope)), {
        scope: QY.scope,
        unlocked: lY,
        total: VY.length,
        toClaim: YY.unclaimed.filter((YY => {
          const bY = (0, vY.l)(YY);
          return (null === bY || void 0 === bY ? void 0 : bY.scope) === QY.scope && VY.includes(bY.name)
        })).length,
        earnedXp: qY,
        totalXp: BY,
        fraction: 0 === VY.length ? 0 : lY / VY.length,
        mastered: VY.length > 0 && lY === VY.length
      }
    }

    function AY(YY) {
      return null === YY.progress ? 0 : YY.progress.value / YY.progress.target
    }

    function LY(YY) {
      return null === YY.unlockedAt && !YY.hidden && !(0, HY.fb)(YY.definition) && null !== YY.progress && YY.progress.value > 0
    }

    function mY(YY, QY) {
      return AY(QY) - AY(YY) || YY.xp - QY.xp
    }
    const PY = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function rY(YY) {
      let QY = YY,
        bY = "";
      for (const [lY, HY] of PY)
        for (; QY >= lY;) bY += HY, QY -= lY;
      return bY
    }
  },
  41882: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY,
      g: () => lY,
      i: () => BY
    });
    const lY = "Plugin|Achievements",
      HY = 8,
      vY = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function qY(YY) {
      return "object" === typeof YY && null !== YY && !Array.isArray(YY)
    }

    function BY(YY) {
      return qY(YY) && vY.includes(YY.achKind) ? YY : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  43645: () => {}
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);