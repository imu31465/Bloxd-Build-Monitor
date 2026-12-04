export const id = 278;
export const ids = [278];
export const modules = {
  44383: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => bF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(1393),
      uF = IF(39262),
      iF = IF(1490);

    function bF(FF) {
      let {
        view: cF,
        className: IF
      } = FF;
      const {
        t: KF
      } = (0, AF.F)(), bF = (0, uF.o)(KF, cF);
      return null !== bF && (0, iF.jsx)("span", {
        className: sF()("AchievementProgressNote", IF),
        title: KF("achievements:progressLimitDetail"),
        children: bF
      })
    }
  },
  44378: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => oF
    });
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(1393),
      uF = IF(1625),
      iF = IF(39262),
      bF = IF(1490);

    function oF(FF) {
      let {
        rarity: cF,
        className: IF
      } = FF;
      const {
        t: KF,
        selectedLanguage: oF
      } = (0, AF.F)();
      return (0, bF.jsxs)("span", {
        className: sF()("AchievementRarityLabel", `AchievementRarity-${cF.tier}`, IF),
        children: [(0, bF.jsx)(uF.b, {
          name: "gem"
        }), (0, iF.s)(KF, oF.code, cF)]
      })
    }
  },
  44334: (FF, cF, IF) => {
    IF.d(cF, {
      C: () => YF,
      D: () => rF,
      d: () => QF,
      f: () => GF,
      j: () => BF,
      n: () => iF,
      q: () => kF,
      s: () => JF,
      w: () => SF,
      y: () => zF,
      z: () => oF
    });
    var KF = IF(39241),
      sF = IF(44303),
      AF = IF(44340);

    function uF(FF) {
      var cF, IF;
      const KF = FF.filter((FF => null !== FF.unlockedAt)),
        sF = null !== (cF = KF.at(-1)) && void 0 !== cF ? cF : FF[0],
        AF = null !== (IF = FF.slice(null === sF.unlockedAt ? 0 : FF.indexOf(sF) + 1).find((FF => null === FF.unlockedAt))) && void 0 !== IF ? IF : null,
        uF = KF.filter((FF => FF.toClaim));
      return {
        key: FF[0].key,
        tiers: FF,
        face: sF,
        next: AF,
        toClaim: uF
      }
    }

    function iF(FF) {
      if (0 === FF.toClaim.length) return null;
      const cF = FF.toClaim.filter((FF => FF.claimableHere)),
        IF = cF.length > 0 ? cF : FF.toClaim;
      let KF = 0;
      for (const sF of IF) KF += sF.xp;
      return {
        keys: cF.map((FF => FF.key)),
        xp: KF,
        rewards: (0, sF.g)(IF.map((FF => FF.reward))),
        here: cF.length > 0
      }
    }

    function bF(FF) {
      let cF = null;
      for (const IF of FF.toClaim) IF.claimableHere && (null === cF || IF.unlockedAt > cF) && (cF = IF.unlockedAt);
      return cF
    }

    function oF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return GF((0, AF.n)(FF, cF, IF).filter((FF => !(0, KF.cb)(FF.definition, IF))), (0, KF.V)(cF))
    }

    function rF(FF, cF) {
      return (0, KF._)(FF, cF).length > 0
    }

    function GF(FF, cF) {
      const IF = new Map(FF.map((FF => [FF.id, FF]))),
        KF = new Map;
      for (const AF of cF) {
        const FF = AF.ids.flatMap((FF => {
          var cF;
          return null !== (cF = IF.get(FF)) && void 0 !== cF ? cF : []
        }));
        for (const cF of AF.ids) KF.set(cF, FF)
      }
      const sF = [];
      for (const AF of FF) {
        const FF = KF.get(AF.id);
        FF ? FF[0] === AF && sF.push(uF(FF)) : sF.push(uF([AF]))
      }
      return sF
    }

    function kF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const IF = FF.scopes.filter((FF => FF !== KF.ab)),
        sF = FF => {
          if (FF.scope === KF.ab) return IF.length;
          const cF = IF.indexOf(FF.scope);
          return -1 === cF ? IF.length + 1 : cF
        };
      return FF.shown.sets.filter((FF => rF(FF, cF))).sort(((FF, cF) => sF(FF) - sF(cF)))
    }

    function QF(FF, cF) {
      return FF.tiers.some((FF => FF.key === cF))
    }

    function YF(FF, cF) {
      var IF;
      return null !== (IF = FF.tiers.find((FF => FF.key === cF))) && void 0 !== IF ? IF : FF.face
    }

    function zF(FF, cF) {
      return FF.tiers.filter((FF => FF !== cF))
    }

    function BF(FF, cF) {
      var IF;
      return null !== (IF = FF.find((FF => QF(FF, cF)))) && void 0 !== IF ? IF : null
    }

    function JF(FF) {
      var cF, IF;
      let KF = null;
      for (const uF of FF) {
        var sF;
        const {
          next: FF
        } = uF;
        if (!FF || !(0, AF.q)(FF)) continue;
        const cF = null === (sF = KF) || void 0 === sF ? void 0 : sF.next;
        (!cF || (0, AF.e)(FF, cF) < 0) && (KF = uF)
      }
      return null !== (cF = null === (IF = KF) || void 0 === IF ? void 0 : IF.key) && void 0 !== cF ? cF : null
    }

    function SF(FF, cF) {
      var IF, KF, sF, uF, iF;
      let oF = null;
      for (const AF of cF) {
        const FF = bF(AF);
        null !== FF && (null === oF || FF > oF.at) && (oF = {
          key: AF.key,
          at: FF
        })
      }
      if (oF) return oF.key;
      const rF = null === (IF = cF[0]) || void 0 === IF ? void 0 : IF.face.scope,
        GF = void 0 !== rF && FF.scopes.includes(rF) ? JF(cF) : null;
      if (null !== GF) return GF;
      const kF = null !== (KF = null !== (sF = null !== (uF = cF.find((FF => {
        let {
          next: cF
        } = FF;
        return null !== cF && (0, AF.q)(cF)
      }))) && void 0 !== uF ? uF : cF.find((FF => {
        let {
          next: cF
        } = FF;
        return null !== cF && !cF.hidden
      }))) && void 0 !== sF ? sF : cF.find((FF => {
        let {
          next: cF
        } = FF;
        return null !== cF
      }))) && void 0 !== KF ? KF : cF[0];
      return null !== (iF = null === kF || void 0 === kF ? void 0 : kF.key) && void 0 !== iF ? iF : null
    }
  },
  44362: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => GF,
      g: () => QF,
      i: () => SF,
      k: () => BF,
      n: () => zF,
      q: () => YF,
      s: () => VF
    });
    var KF = IF(83),
      sF = IF(39241),
      AF = IF(44334),
      uF = IF(39262),
      iF = IF(44340);
    const bF = 6e4,
      oF = 60 * bF,
      rF = 24 * oF;

    function GF(FF, cF) {
      const IF = FF - cF;
      return IF <= 0 ? null : IF >= rF ? {
        unit: "days",
        count: Math.floor(IF / rF)
      } : IF >= oF ? {
        unit: "hours",
        count: Math.floor(IF / oF)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(IF / bF))
      }
    }

    function kF(FF, cF) {
      return void 0 === FF.retiresAt || (0, sF.cb)(FF, cF) ? null : Date.parse(FF.retiresAt)
    }

    function QF(FF, cF) {
      let IF = null;
      for (const KF of FF.tiers) {
        const FF = null === KF.unlockedAt ? kF(KF.definition, cF) : null;
        null !== FF && (null === IF || FF < IF) && (IF = FF)
      }
      return IF
    }

    function YF(FF) {
      const cF = Object.values(FF.achievements).map((FF => {
        let {
          retiresAt: cF
        } = FF;
        return void 0 === cF ? Number.NaN : Date.parse(cF)
      }));
      return cF.length > 0 && !Number.isNaN(cF[0]) && cF.every((FF => FF === cF[0])) ? cF[0] : null
    }

    function zF(FF) {
      if (void 0 === FF.retiresAt) return null;
      const cF = void 0 === FF.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(FF.addedAt);
      return Math.max(cF, Date.parse(FF.retiresAt) - rF)
    }

    function BF(FF, cF, IF, KF) {
      let {
        definition: AF,
        unlockedAt: iF
      } = IF;
      const bF = null === iF ? kF(AF, KF) : null,
        oF = null === bF ? null : GF(bF, KF);
      if (null !== oF) return (0, uF.l)(FF, cF, oF);
      if (!(0, sF.cb)(AF, KF)) return null;
      const rF = zF(AF);
      return null === rF ? FF("achievements:limitedTime") : FF("achievements:limitedTimeOn", {
        date: (0, uF.d)(cF, rF)
      })
    }

    function JF(FF, cF, IF) {
      const KF = Object.keys(cF.achievements).filter((FF => (0, sF.cb)(cF.achievements[FF], IF))).map((IF => (0, iF.g)(FF, cF, IF))).filter((FF => null !== FF.unlockedAt)),
        uF = Object.keys(cF.counters).map((FF => ({
          counter: FF,
          ids: (0, sF.M)(cF, FF)
        })));
      return (0, AF.f)(KF, uF)
    }

    function SF(FF, cF) {
      const IF = [],
        KF = [];
      for (const sF of FF.shown.sets) {
        const uF = JF(FF, sF, cF);
        0 !== uF.length && ((0, AF.D)(sF, cF) ? IF.push(...uF) : KF.push({
          set: sF,
          badges: uF
        }))
      }
      return IF.length > 0 ? [{
        set: null,
        badges: IF
      }, ...KF] : KF
    }

    function VF(FF) {
      const [cF, IF] = (0, KF.useState)(Date.now);
      let sF = Number.POSITIVE_INFINITY;
      for (const KF of FF)
        for (const FF of Object.values(KF.achievements)) {
          var AF;
          sF = Math.min(sF, null !== (AF = kF(FF, cF)) && void 0 !== AF ? AF : Number.POSITIVE_INFINITY)
        }
      return (0, KF.useEffect)((() => {
        if (sF === Number.POSITIVE_INFINITY) return;
        const FF = setTimeout((() => {
          IF(Date.now())
        }), Math.min(bF, sF - cF));
        return () => {
          clearTimeout(FF)
        }
      }), [cF, sF]), cF
    }
  },
  44340: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => QF,
      e: () => RF,
      f: () => BF,
      g: () => kF,
      j: () => zF,
      n: () => JF,
      p: () => YF,
      q: () => tF,
      r: () => SF,
      u: () => fF
    });
    var KF = IF(147),
      sF = IF(39241),
      AF = IF(39251),
      uF = IF(39247),
      iF = IF(44314),
      bF = IF(39293);
    const oF = new Map;

    function rF(FF) {
      let cF = oF.get(FF);
      if (!cF) {
        cF = new Map;
        for (const IF of (0, sF.V)(FF)) IF.ids.forEach(((FF, KF) => {
          cF.set(FF, {
            index: KF + 1,
            count: IF.ids.length
          })
        }));
        oF.set(FF, cF)
      }
      return cF
    }

    function GF(FF, cF) {
      var IF;
      const KF = null === (IF = cF.progress) || void 0 === IF ? void 0 : IF.counter;
      return FF.scope === sF.ab && void 0 !== KF && sF.C.includes(KF)
    }

    function kF(FF, cF, IF) {
      var iF, bF, oF, kF;
      const QF = cF.achievements[IF],
        YF = (0, AF.d)(cF.scope, IF),
        zF = Object.hasOwn(FF.unlocks, YF) ? FF.unlocks[YF] : null,
        BF = null !== zF && !Object.hasOwn(FF.claims, YF),
        JF = null !== (iF = null === (bF = QF.progress) || void 0 === bF ? void 0 : bF.target) && void 0 !== iF ? iF : 0,
        SF = QF.progress && (0, AF.d)(cF.scope, QF.progress.counter),
        VF = SF && Object.hasOwn(FF.counters, SF) ? FF.counters[SF] : 0,
        tF = void 0 !== FF.otherPlayer,
        RF = !tF && null === zF && void 0 !== QF.progress && JF > 1;
      return {
        key: YF,
        scope: cF.scope,
        id: IF,
        definition: QF,
        difficulty: (0, sF.K)(QF),
        xp: (0, sF.Z)(QF),
        unlockedAt: zF,
        undated: tF && null !== zF,
        toClaim: BF,
        claimableHere: BF && uF.e.isClaimableIn(YF, FF.rewardScopes),
        reward: uF.e.getReward(YF),
        progress: RF ? {
          value: Math.min(VF, JF),
          target: JF
        } : null,
        tier: null !== (oF = rF(cF).get(IF)) && void 0 !== oF ? oF : null,
        hidden: null === zF && !0 === QF.secret,
        meta: GF(cF, QF),
        progressLimit: (0, sF.N)(cF, QF),
        companion: null === zF ? null : null !== (kF = (0, KF.d)(FF.companions, YF)) && void 0 !== kF ? kF : null
      }
    }

    function QF(FF, cF, IF) {
      var sF, AF;
      const oF = (0, KF.i)();
      for (const KF of cF.achUnlocked) oF[KF] = 0;
      return {
        hasRecord: !0,
        releasedScopes: IF,
        shown: (0, iF.d)(uF.e, IF).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: oF,
        claims: oF,
        counters: (0, KF.i)(),
        xp: null !== (sF = FF.achXp) && void 0 !== sF ? sF : 0,
        level: (0, bF.l)(null !== (AF = FF.achXp) && void 0 !== AF ? AF : 0),
        unclaimed: [],
        claimable: [],
        showcase: FF.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, KF.i)(),
        otherPlayer: {
          secrets: cF.achSecrets
        }
      }
    }

    function YF(FF, cF) {
      var IF, sF, AF;
      return null !== (IF = (0, KF.d)(null !== (sF = null === (AF = FF.otherPlayer) || void 0 === AF ? void 0 : AF.secrets) && void 0 !== sF ? sF : {}, cF)) && void 0 !== IF ? IF : 0
    }

    function zF(FF) {
      const cF = new Map;
      for (const {
          definition: KF
        }
        of FF) {
        var IF;
        if (KF.hint) cF.set(KF.hint, (null !== (IF = cF.get(KF.hint)) && void 0 !== IF ? IF : 0) + 1)
      }
      return [...cF]
    }

    function BF(FF, cF) {
      const IF = (0, AF.l)(cF),
        KF = IF && FF.shown.getAchievementSet(IF.scope);
      return KF && Object.hasOwn(KF.achievements, IF.name) ? kF(FF, KF, IF.name) : null
    }

    function JF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(cF.achievements).map((IF => kF(FF, cF, IF))).filter((FF => !(0, sF.cb)(FF.definition, IF) || null !== FF.unlockedAt))
    }

    function SF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        KF = 0,
        uF = 0,
        iF = 0;
      const bF = (0, sF._)(cF, IF);
      for (const oF of bF) {
        const IF = (0, sF.Z)(cF.achievements[oF]);
        iF += IF;
        const bF = (0, AF.d)(cF.scope, oF);
        Object.hasOwn(FF.unlocks, bF) && (KF++, uF += Object.hasOwn(FF.claims, bF) ? IF : 0)
      }
      return KF = Math.min(bF.length, KF + YF(FF, cF.scope)), {
        scope: cF.scope,
        unlocked: KF,
        total: bF.length,
        toClaim: FF.unclaimed.filter((FF => {
          const IF = (0, AF.l)(FF);
          return (null === IF || void 0 === IF ? void 0 : IF.scope) === cF.scope && bF.includes(IF.name)
        })).length,
        earnedXp: uF,
        totalXp: iF,
        fraction: 0 === bF.length ? 0 : KF / bF.length,
        mastered: bF.length > 0 && KF === bF.length
      }
    }

    function VF(FF) {
      return null === FF.progress ? 0 : FF.progress.value / FF.progress.target
    }

    function tF(FF) {
      return null === FF.unlockedAt && !FF.hidden && !(0, sF.cb)(FF.definition) && null !== FF.progress && FF.progress.value > 0
    }

    function RF(FF, cF) {
      return VF(cF) - VF(FF) || FF.xp - cF.xp
    }
    const pF = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function fF(FF) {
      let cF = FF,
        IF = "";
      for (const [KF, sF] of pF)
        for (; cF >= KF;) IF += sF, cF -= KF;
      return IF
    }
  },
  39278: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => JF,
      g: () => QF,
      k: () => SF
    });
    var KF = IF(83),
      sF = IF(1914),
      AF = IF.n(sF),
      uF = IF(727),
      iF = IF(2065),
      bF = IF(1756),
      oF = IF(1923),
      rF = IF(1316);
    const GF = new(AF())({
        ttl: 6e4,
        max: 100
      }),
      kF = new Set;

    function QF() {
      GF.clear();
      for (const FF of kF) FF()
    }

    function YF(FF) {
      var cF, IF, KF;
      return `${null!==(cF=FF.playerUrlId)&&void 0!==cF?cF:""}|${null!==(IF=FF.playerLowerCaseName)&&void 0!==IF?IF:""}|${null!==(KF=FF.achScope)&&void 0!==KF?KF:""}|${!0===FF.achAll}`
    }
    const zF = new Set([420, 435]);

    function BF(FF, cF) {
      const IF = YF(cF),
        KF = GF.get(IF);
      if ((null === KF || void 0 === KF ? void 0 : KF.userContext) === FF) return KF.response;
      const sF = bF.d.makeSocialApiRequest("/social/get-player-achievements", FF, cF).then((FF => function(FF) {
        var cF, IF;
        return null === FF.achView ? FF : {
          ...FF,
          achReleasedScopes: null !== (cF = FF.achReleasedScopes) && void 0 !== cF ? cF : [],
          achOwnAll: null !== (IF = FF.achOwnAll) && void 0 !== IF ? IF : null
        }
      }(FF)));
      return GF.set(IF, {
        userContext: FF,
        response: sF
      }), sF.catch((FF => {
        var cF;
        ! function(FF) {
          FF instanceof uF.d && zF.has(FF.httpCode) || (0, iF.reportClientError)("uncaught", FF, `achievements_${(0,oF.h)(FF)}`)
        }(FF), (null === (cF = GF.get(IF)) || void 0 === cF ? void 0 : cF.response) === sF && GF.delete(IF)
      })), sF
    }

    function JF(FF) {
      return FF.urlId ? {
        playerUrlId: FF.urlId
      } : {
        playerLowerCaseName: FF.name.toLowerCase()
      }
    }

    function SF(FF) {
      const {
        userContext: cF,
        isUserContextUpdating: IF
      } = (0, rF.e)(), sF = null === FF || void 0 === FF ? void 0 : FF.playerUrlId, AF = null === FF || void 0 === FF ? void 0 : FF.playerLowerCaseName, uF = null === FF || void 0 === FF ? void 0 : FF.achScope, iF = null === FF || void 0 === FF ? void 0 : FF.achAll, bF = FF && YF(FF), [oF, GF] = (0, KF.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [QF, zF] = (0, KF.useState)(0);
      return (0, KF.useEffect)((() => {
        const FF = () => {
          zF((FF => FF + 1))
        };
        return kF.add(FF), () => {
          kF.delete(FF)
        }
      }), []), (0, KF.useEffect)((() => {
        if (null === bF || IF) return;
        let FF = !0;
        return GF((FF => FF.key === bF && FF.userContext === cF && "loaded" === FF.state.status ? FF : {
          key: bF,
          userContext: cF,
          state: {
            status: "loading"
          }
        })), BF(cF, {
          playerUrlId: sF,
          playerLowerCaseName: AF,
          achScope: uF,
          achAll: iF
        }).then((IF => {
          FF && GF({
            key: bF,
            userContext: cF,
            state: {
              status: "loaded",
              response: IF
            }
          })
        })).catch((IF => {
          console.error("Failed to load player achievements", IF), FF && GF({
            key: bF,
            userContext: cF,
            state: {
              status: "failed"
            }
          })
        })), () => {
          FF = !1
        }
      }), [bF, IF, cF, QF]), oF.key === bF ? oF.state : {
        status: "loading"
      }
    }
  },
  39840: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF,
      c: () => KF,
      f: () => iF
    });
    const KF = "Plugin|Achievements",
      sF = 8,
      AF = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function uF(FF) {
      return "object" === typeof FF && null !== FF && !Array.isArray(FF)
    }

    function iF(FF) {
      return uF(FF) && AF.includes(FF.achKind) ? FF : (console.warn("Ignored a malformed achievements message"), null)
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);