export const id = 321;
export const ids = [321];
export const modules = {
  44488: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => ow,
      d: () => pw
    });
    var Fw = Uw(4506),
      Dw = Uw(1527),
      uw = Uw(41606),
      jw = Uw(1428);

    function pw(ww) {
      return `AchievementDifficulty-${ww}`
    }

    function ow(ww) {
      let {
        difficulty: Pw,
        labelShown: Uw = !0
      } = ww;
      const {
        t: ow
      } = (0, Dw.F)(), Lw = Fw.h.indexOf(Pw) + 1;
      return (0, jw.jsxs)("span", {
        className: `AchievementDifficultyPips ${pw(Pw)}`,
        children: [(0, jw.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: Fw.h.map(((ww, Pw) => (0, jw.jsx)("span", {
            className: Pw < Lw ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, ww)))
        }), (0, jw.jsx)("span", {
          className: Uw ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, uw.l)(ow, Pw)
        })]
      })
    }
  },
  44524: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(1527),
      jw = Uw(1428);

    function pw(ww) {
      let {
        value: Pw,
        target: Uw,
        compact: Fw = !1
      } = ww;
      const {
        t: pw,
        selectedLanguage: ow
      } = (0, uw.F)(), Lw = pw("achievements:progress", {
        value: Pw.toLocaleString(ow.code),
        target: Uw.toLocaleString(ow.code)
      });
      return (0, jw.jsxs)("div", {
        className: Dw()("AchievementProgress", {
          Compact: Fw
        }),
        children: [(0, jw.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Uw,
          "aria-valuenow": Pw,
          "aria-valuetext": Lw,
          children: (0, jw.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*Pw/Uw)}%`
            }
          })
        }), (0, jw.jsx)("span", {
          className: "AchievementProgressLabel",
          children: Lw
        })]
      })
    }
  },
  44528: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Lw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(1527),
      jw = Uw(1853),
      pw = Uw(41606),
      ow = Uw(1428);

    function Lw(ww) {
      let {
        rarity: Pw,
        className: Uw
      } = ww;
      const {
        t: Fw,
        selectedLanguage: Lw
      } = (0, uw.F)();
      return (0, ow.jsxs)("span", {
        className: Dw()("AchievementRarityLabel", `AchievementRarity-${Pw.tier}`, Uw),
        children: [(0, ow.jsx)(jw.b, {
          name: "gem"
        }), (0, pw.u)(Fw, Lw.code, Pw)]
      })
    }
  },
  44480: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      C: () => hw,
      F: () => Kw,
      b: () => Qw,
      c: () => tw,
      f: () => Zw,
      j: () => pw,
      m: () => ew,
      q: () => gw,
      r: () => Ww,
      u: () => Ew,
      y: () => Lw
    });
    var Fw = Uw(4506),
      Dw = Uw(44431),
      uw = Uw(44483);

    function jw(ww) {
      var Pw, Uw;
      const Fw = ww.filter((ww => null !== ww.unlockedAt)),
        Dw = null !== (Pw = Fw.at(-1)) && void 0 !== Pw ? Pw : ww[0],
        uw = null !== (Uw = ww.slice(null === Dw.unlockedAt ? 0 : ww.indexOf(Dw) + 1).find((ww => null === ww.unlockedAt))) && void 0 !== Uw ? Uw : null,
        jw = Fw.filter((ww => ww.toClaim));
      return {
        key: ww[0].key,
        tiers: ww,
        face: Dw,
        next: uw,
        toClaim: jw
      }
    }

    function pw(ww) {
      if (0 === ww.toClaim.length) return null;
      const Pw = ww.toClaim.filter((ww => ww.claimableHere)),
        Uw = Pw.length > 0 ? Pw : ww.toClaim;
      let Fw = 0;
      for (const Dw of Uw) Fw += Dw.xp;
      return {
        keys: Pw.map((ww => ww.key)),
        xp: Fw,
        rewards: (0, Dw.g)(Uw.map((ww => ww.reward))),
        here: Pw.length > 0
      }
    }

    function ow(ww) {
      let Pw = null;
      for (const Uw of ww.toClaim) Uw.claimableHere && (null === Pw || Uw.unlockedAt > Pw) && (Pw = Uw.unlockedAt);
      return Pw
    }

    function Lw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return tw((0, uw.l)(ww, Pw, Uw).filter((ww => !(0, Fw.fb)(ww.definition, Uw))), (0, Fw.Z)(Pw))
    }

    function Kw(ww, Pw) {
      return (0, Fw.bb)(ww, Pw).length > 0
    }

    function tw(ww, Pw) {
      const Uw = new Map(ww.map((ww => [ww.id, ww]))),
        Fw = new Map;
      for (const uw of Pw) {
        const ww = uw.ids.flatMap((ww => {
          var Pw;
          return null !== (Pw = Uw.get(ww)) && void 0 !== Pw ? Pw : []
        }));
        for (const Pw of uw.ids) Fw.set(Pw, ww)
      }
      const Dw = [];
      for (const uw of ww) {
        const ww = Fw.get(uw.id);
        ww ? ww[0] === uw && Dw.push(jw(ww)) : Dw.push(jw([uw]))
      }
      return Dw
    }

    function ew(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
      const Uw = ww.scopes.filter((ww => ww !== Fw.cb)),
        Dw = ww => {
          if (ww.scope === Fw.cb) return Uw.length;
          const Pw = Uw.indexOf(ww.scope);
          return -1 === Pw ? Uw.length + 1 : Pw
        };
      return ww.shown.sets.filter((ww => Kw(ww, Pw))).sort(((ww, Pw) => Dw(ww) - Dw(Pw)))
    }

    function Qw(ww, Pw) {
      return ww.tiers.some((ww => ww.key === Pw))
    }

    function hw(ww, Pw) {
      var Uw;
      return null !== (Uw = ww.tiers.find((ww => ww.key === Pw))) && void 0 !== Uw ? Uw : ww.face
    }

    function Ew(ww, Pw) {
      return ww.tiers.filter((ww => ww !== Pw))
    }

    function Zw(ww, Pw) {
      var Uw;
      return null !== (Uw = ww.find((ww => Qw(ww, Pw)))) && void 0 !== Uw ? Uw : null
    }

    function gw(ww) {
      var Pw, Uw;
      let Fw = null;
      for (const jw of ww) {
        var Dw;
        const {
          next: ww
        } = jw;
        if (!ww || !(0, uw.r)(ww)) continue;
        const Pw = null === (Dw = Fw) || void 0 === Dw ? void 0 : Dw.next;
        (!Pw || (0, uw.g)(ww, Pw) < 0) && (Fw = jw)
      }
      return null !== (Pw = null === (Uw = Fw) || void 0 === Uw ? void 0 : Uw.key) && void 0 !== Pw ? Pw : null
    }

    function Ww(ww, Pw) {
      var Uw, Fw, Dw, jw, pw;
      let Lw = null;
      for (const uw of Pw) {
        const ww = ow(uw);
        null !== ww && (null === Lw || ww > Lw.at) && (Lw = {
          key: uw.key,
          at: ww
        })
      }
      if (Lw) return Lw.key;
      const Kw = null === (Uw = Pw[0]) || void 0 === Uw ? void 0 : Uw.face.scope,
        tw = void 0 !== Kw && ww.scopes.includes(Kw) ? gw(Pw) : null;
      if (null !== tw) return tw;
      const ew = null !== (Fw = null !== (Dw = null !== (jw = Pw.find((ww => {
        let {
          next: Pw
        } = ww;
        return null !== Pw && (0, uw.r)(Pw)
      }))) && void 0 !== jw ? jw : Pw.find((ww => {
        let {
          next: Pw
        } = ww;
        return null !== Pw && !Pw.hidden
      }))) && void 0 !== Dw ? Dw : Pw.find((ww => {
        let {
          next: Pw
        } = ww;
        return null !== Pw
      }))) && void 0 !== Fw ? Fw : Pw[0];
      return null !== (pw = null === ew || void 0 === ew ? void 0 : ew.key) && void 0 !== pw ? pw : null
    }
  },
  44468: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => tw,
      e: () => Lw,
      h: () => Qw
    });
    var Fw = Uw(76),
      Dw = Uw(44422);

    function uw(ww) {
      let {
        achRarities: Pw
      } = ww;
      return new Map(Object.entries(Pw).map((ww => {
        let [Pw, {
          achPercent: Uw,
          achTier: Fw
        }] = ww;
        return [Pw, {
          percent: Uw,
          tier: Fw
        }]
      })))
    }
    var jw = Uw(1998),
      pw = Uw(1462),
      ow = Uw(18);

    function Lw() {
      const [ww, Pw] = (0, Fw.useState)((() => Dw.achievementClientState.getSnapshot()));
      return (0, Fw.useEffect)((() => (Pw(Dw.achievementClientState.getSnapshot()), Dw.achievementClientState.subscribe((() => {
        Pw(Dw.achievementClientState.getSnapshot())
      })))), []), ww
    }
    const Kw = new class {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = ww, this.now = Pw, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      load() {
        const ww = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && ww - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = ww, this.fetchRarities().then((ww => {
          this.mocked || this.set(uw(ww))
        }), (ww => {
          console.error("Failed to load achievement rarities", ww)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(ww) {
        this.mocked = !0, this.set(uw(ww))
      }
      set(ww) {
        this.rarities = ww;
        for (const Pw of this.listeners) Pw()
      }
    }((async () => jw.e.makeSocialApiRequest("/social/get-achievement-rarity", await pw.userContextManager.getCurrentUserContext())));

    function tw() {
      const [ww, Pw] = (0, Fw.useState)((() => Kw.get()));
      return (0, Fw.useEffect)((() => (Kw.load(), Pw(Kw.get()), Kw.subscribe((() => {
        Pw(Kw.get())
      })))), []), ww
    }
    const ew = (0, Fw.createContext)(null);

    function Qw() {
      const ww = (0, Fw.useContext)(ew),
        {
          gameState: Pw
        } = (0, ow.p)(["gameState"]),
        {
          hasRecord: Uw
        } = Lw();
      return null !== ww && void 0 !== ww ? ww : "inGame" === Pw && Uw
    }
  },
  44508: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => tw,
      g: () => Ew,
      k: () => sw,
      m: () => Ww,
      o: () => gw,
      q: () => Zw,
      s: () => aw
    });
    var Fw = Uw(76),
      Dw = Uw(4506),
      uw = Uw(44480),
      jw = Uw(41606),
      pw = Uw(44483);
    const ow = 6e4,
      Lw = 60 * ow,
      Kw = 24 * Lw;

    function tw(ww, Pw) {
      const Uw = ww - Pw;
      return Uw <= 0 ? null : Uw >= Kw ? {
        unit: "days",
        count: Math.floor(Uw / Kw)
      } : Uw >= Lw ? {
        unit: "hours",
        count: Math.floor(Uw / Lw)
      } : {
        unit: "minutes",
        count: Math.max(1, Math.floor(Uw / ow))
      }
    }

    function ew(ww) {
      let {
        retiresAt: Pw
      } = ww;
      return void 0 === Pw ? null : Date.parse(Pw)
    }

    function Qw(ww) {
      return ww.hidesCountdown ? null : ew(ww)
    }

    function hw(ww, Pw) {
      return (0, Dw.fb)(ww, Pw) ? null : Qw(ww)
    }

    function Ew(ww, Pw) {
      let Uw = null;
      for (const Fw of ww.tiers) {
        const ww = null === Fw.unlockedAt ? hw(Fw.definition, Pw) : null;
        null !== ww && (null === Uw || ww < Uw) && (Uw = ww)
      }
      return Uw
    }

    function Zw(ww) {
      const Pw = Object.values(ww.achievements).map((ww => {
        var Pw;
        return null !== (Pw = Qw(ww)) && void 0 !== Pw ? Pw : Number.NaN
      }));
      return Pw.length > 0 && !Number.isNaN(Pw[0]) && Pw.every((ww => ww === Pw[0])) ? Pw[0] : null
    }

    function gw(ww) {
      if (void 0 === ww.retiresAt) return null;
      const Pw = void 0 === ww.addedAt ? Number.NEGATIVE_INFINITY : Date.parse(ww.addedAt);
      return Math.max(Pw, Date.parse(ww.retiresAt) - Kw)
    }

    function Ww(ww, Pw, Uw, Fw) {
      let {
        definition: uw,
        unlockedAt: pw
      } = Uw;
      const ow = null === pw ? hw(uw, Fw) : null,
        Lw = null === ow ? null : tw(ow, Fw);
      if (null !== Lw) return (0, jw.n)(ww, Pw, Lw);
      if (!(0, Dw.fb)(uw, Fw)) return null;
      const Kw = gw(uw);
      return null === Kw ? ww("achievements:limitedTime") : ww("achievements:limitedTimeOn", {
        date: (0, jw.f)(Pw, Kw)
      })
    }

    function nw(ww, Pw, Uw) {
      const Fw = Object.keys(Pw.achievements).filter((ww => (0, Dw.fb)(Pw.achievements[ww], Uw))).map((Uw => (0, pw.j)(ww, Pw, Uw))).filter((ww => null !== ww.unlockedAt)),
        jw = Object.keys(Pw.counters).map((ww => ({
          counter: ww,
          ids: (0, Dw.L)(Pw, ww)
        })));
      return (0, uw.c)(Fw, jw)
    }

    function sw(ww, Pw) {
      const Uw = [],
        Fw = [];
      for (const Dw of ww.shown.sets) {
        const jw = nw(ww, Dw, Pw);
        0 !== jw.length && ((0, uw.F)(Dw, Pw) ? Uw.push(...jw) : Fw.push({
          set: Dw,
          badges: jw
        }))
      }
      return Uw.length > 0 ? [{
        set: null,
        badges: Uw
      }, ...Fw] : Fw
    }

    function aw(ww) {
      const [Pw, Uw] = (0, Fw.useState)(Date.now);
      let uw = Number.POSITIVE_INFINITY;
      for (const Fw of ww)
        for (const ww of Object.values(Fw.achievements)) {
          const Uw = (0, Dw.fb)(ww, Pw) ? null : ew(ww);
          uw = Math.min(uw, null !== Uw && void 0 !== Uw ? Uw : Number.POSITIVE_INFINITY)
        }
      return (0, Fw.useEffect)((() => {
        if (uw === Number.POSITIVE_INFINITY) return;
        const ww = setTimeout((() => {
          Uw(Date.now())
        }), Math.min(ow, uw - Pw));
        return () => {
          clearTimeout(ww)
        }
      }), [Pw, uw]), Pw
    }
  },
  44483: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => hw,
      g: () => lw,
      i: () => gw,
      j: () => Qw,
      k: () => Zw,
      l: () => nw,
      o: () => Ew,
      r: () => Aw,
      t: () => sw,
      x: () => Hw
    });
    var Fw = Uw(166),
      Dw = Uw(4506),
      uw = Uw(4498),
      jw = Uw(38034),
      pw = Uw(44447),
      ow = Uw(41190),
      Lw = Uw(4482);
    const Kw = new Map;

    function tw(ww) {
      let Pw = Kw.get(ww);
      if (!Pw) {
        Pw = new Map;
        for (const Uw of (0, Dw.Z)(ww)) Uw.ids.forEach(((ww, Fw) => {
          Pw.set(ww, {
            index: Fw + 1,
            count: Uw.ids.length
          })
        }));
        Kw.set(ww, Pw)
      }
      return Pw
    }

    function ew(ww, Pw) {
      var Uw;
      const Fw = null === (Uw = Pw.progress) || void 0 === Uw ? void 0 : Uw.counter;
      return ww.scope === Dw.cb && void 0 !== Fw && Dw.z.includes(Fw)
    }

    function Qw(ww, Pw, Uw) {
      var pw, ow, Lw, Kw;
      const Qw = Pw.achievements[Uw],
        hw = (0, uw.f)(Pw.scope, Uw),
        Ew = Object.hasOwn(ww.unlocks, hw) ? ww.unlocks[hw] : null,
        Zw = ww.unclaimed.includes(hw),
        gw = null !== (pw = null === (ow = Qw.progress) || void 0 === ow ? void 0 : ow.target) && void 0 !== pw ? pw : 0,
        Ww = Qw.progress && (0, uw.f)(Pw.scope, Qw.progress.counter),
        nw = Ww && Object.hasOwn(ww.counters, Ww) ? ww.counters[Ww] : 0,
        sw = void 0 !== ww.otherPlayer,
        aw = !sw && null === Ew && void 0 !== Qw.progress && gw > 1;
      return {
        key: hw,
        scope: Pw.scope,
        id: Uw,
        definition: Qw,
        difficulty: (0, Dw.H)(Qw),
        xp: (0, Dw.$)(Qw),
        unlockedAt: Ew,
        undated: sw && null !== Ew,
        toClaim: Zw,
        claimableHere: Zw && jw.f.isClaimableIn(hw, ww.rewardScopes),
        reward: jw.f.getReward(hw),
        progress: aw ? {
          value: Math.min(nw, gw),
          target: gw
        } : null,
        tier: null !== (Lw = tw(Pw).get(Uw)) && void 0 !== Lw ? Lw : null,
        hidden: null === Ew && !0 === Qw.secret,
        meta: ew(Pw, Qw),
        progressLimit: (0, Dw.P)(Pw, Qw),
        companion: null === Ew ? null : null !== (Kw = (0, Fw.e)(ww.companions, hw)) && void 0 !== Kw ? Kw : null,
        countsIn: (0, Dw.F)(Pw, Uw),
        countsInMaxPerMinute: (0, Dw.T)(Pw, Qw)
      }
    }

    function hw(ww, Pw, Uw) {
      var Dw, uw;
      const Lw = (0, Fw.m)();
      for (const Fw of Pw.achUnlocked) Lw[Fw] = 0;
      return {
        hasRecord: !0,
        releasedScopes: Uw,
        shown: (0, pw.e)(jw.f, Uw).shown,
        scopes: [],
        rewardScopes: [],
        unlocks: Lw,
        claims: Lw,
        counters: (0, Fw.m)(),
        xp: null !== (Dw = ww.achXp) && void 0 !== Dw ? Dw : 0,
        level: (0, ow.h)(null !== (uw = ww.achXp) && void 0 !== uw ? uw : 0),
        unclaimed: [],
        claimable: [],
        showcase: ww.achShowcase,
        creatorGames: [],
        creatorSet: null,
        companions: (0, Fw.m)(),
        otherPlayer: {
          secrets: Pw.achSecrets
        }
      }
    }

    function Ew(ww, Pw) {
      var Uw, Dw, uw;
      return null !== (Uw = (0, Fw.e)(null !== (Dw = null === (uw = ww.otherPlayer) || void 0 === uw ? void 0 : uw.secrets) && void 0 !== Dw ? Dw : {}, Pw)) && void 0 !== Uw ? Uw : 0
    }

    function Zw(ww) {
      const Pw = new Map;
      for (const {
          definition: Fw
        }
        of ww) {
        var Uw;
        if (Fw.hint) Pw.set(Fw.hint, (null !== (Uw = Pw.get(Fw.hint)) && void 0 !== Uw ? Uw : 0) + 1)
      }
      return [...Pw]
    }

    function gw(ww, Pw) {
      const Uw = (0, uw.l)(Pw),
        Fw = Uw && ww.shown.getAchievementSet(Uw.scope);
      return Fw && Object.hasOwn(Fw.achievements, Uw.name) ? Qw(ww, Fw, Uw.name) : null
    }

    function Ww(ww, Pw) {
      return (0, Lw.d)(Pw) || Object.hasOwn(ww.unlocks, Pw)
    }

    function nw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
      return Object.keys(Pw.achievements).map((Uw => Qw(ww, Pw, Uw))).filter((Pw => Ww(ww, Pw.key) && (!(0, Dw.fb)(Pw.definition, Uw) || null !== Pw.unlockedAt)))
    }

    function sw(ww, Pw) {
      let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
        Fw = 0,
        jw = 0,
        pw = 0;
      const ow = [];
      for (const Lw of (0, Dw.bb)(Pw, Uw)) {
        const Uw = (0, uw.f)(Pw.scope, Lw);
        if (!Ww(ww, Uw)) continue;
        ow.push(Lw);
        const Kw = (0, Dw.$)(Pw.achievements[Lw]);
        pw += Kw, Object.hasOwn(ww.unlocks, Uw) && (Fw++, jw += Object.hasOwn(ww.claims, Uw) ? Kw : 0)
      }
      return Fw = Math.min(ow.length, Fw + Ew(ww, Pw.scope)), {
        scope: Pw.scope,
        unlocked: Fw,
        total: ow.length,
        toClaim: ww.unclaimed.filter((ww => {
          const Uw = (0, uw.l)(ww);
          return (null === Uw || void 0 === Uw ? void 0 : Uw.scope) === Pw.scope && ow.includes(Uw.name)
        })).length,
        earnedXp: jw,
        totalXp: pw,
        fraction: 0 === ow.length ? 0 : Fw / ow.length,
        mastered: ow.length > 0 && Fw === ow.length
      }
    }

    function aw(ww) {
      return null === ww.progress ? 0 : ww.progress.value / ww.progress.target
    }

    function Aw(ww) {
      return null === ww.unlockedAt && !ww.hidden && !(0, Dw.fb)(ww.definition) && null !== ww.progress && ww.progress.value > 0
    }

    function lw(ww, Pw) {
      return aw(Pw) - aw(ww) || ww.xp - Pw.xp
    }
    const dw = [
      [10, "X"],
      [9, "IX"],
      [5, "V"],
      [4, "IV"],
      [1, "I"]
    ];

    function Hw(ww) {
      let Pw = ww,
        Uw = "";
      for (const [Fw, Dw] of dw)
        for (; Pw >= Fw;) Uw += Dw, Pw -= Fw;
      return Uw
    }
  },
  41613: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => aw,
      c: () => Ew,
      e: () => Aw
    });
    var Fw = Uw(76),
      Dw = Uw(2224),
      uw = Uw.n(Dw),
      jw = Uw(776),
      pw = Uw(797),
      ow = Uw(2414),
      Lw = Uw(1998),
      Kw = Uw(2245),
      tw = Uw(2238),
      ew = Uw(1455);
    const Qw = new(uw())({
        ttl: 6e4,
        max: 100
      }),
      hw = new Set;

    function Ew() {
      Qw.clear();
      for (const ww of hw) ww()
    }

    function Zw(ww) {
      var Pw, Uw, Fw;
      return `${null!==(Pw=ww.playerUrlId)&&void 0!==Pw?Pw:""}|${null!==(Uw=ww.playerLowerCaseName)&&void 0!==Uw?Uw:""}|${null!==(Fw=ww.achScope)&&void 0!==Fw?Fw:""}|${!0===ww.achAll}`
    }
    const gw = new Set([420, 435]),
      Ww = new WeakSet;
    const nw = 1500;

    function sw(ww, Pw) {
      const Uw = Zw(Pw),
        Fw = Qw.get(Uw);
      if ((null === Fw || void 0 === Fw ? void 0 : Fw.userContext) === ww) return Fw.response;
      const Dw = async function(ww, Pw) {
        try {
          return await ww()
        } catch (Fw) {
          var Uw;
          if (!(Fw instanceof jw.d) || 429 !== Fw.httpCode) throw Fw;
          if (await (0, pw.H)((0, Kw.g)(Math.max(nw, null !== (Uw = Fw.retryAfterMs) && void 0 !== Uw ? Uw : 0))), !Pw()) throw Ww.add(Fw), Fw;
          return ww()
        }
      }((() => Lw.e.makeSocialApiRequest("/social/get-player-achievements", ww, Pw)), (() => {
        var ww;
        return (null === (ww = Qw.get(Uw)) || void 0 === ww ? void 0 : ww.response) === Dw
      })).then((ww => function(ww) {
        var Pw, Uw;
        return null === ww.achView ? ww : {
          ...ww,
          achReleasedScopes: null !== (Pw = ww.achReleasedScopes) && void 0 !== Pw ? Pw : [],
          achOwnAll: null !== (Uw = ww.achOwnAll) && void 0 !== Uw ? Uw : null
        }
      }(ww)));
      return Qw.set(Uw, {
        userContext: ww,
        response: Dw
      }), Dw.catch((ww => {
        var Pw;
        ! function(ww) {
          ww instanceof jw.d && gw.has(ww.httpCode) || ww instanceof Error && Ww.has(ww) || (0, ow.reportClientError)("uncaught", ww, `achievements_${(0,tw.h)(ww)}`)
        }(ww), (null === (Pw = Qw.get(Uw)) || void 0 === Pw ? void 0 : Pw.response) === Dw && Qw.delete(Uw)
      })), Dw
    }

    function aw(ww) {
      return ww.urlId ? {
        playerUrlId: ww.urlId
      } : {
        playerLowerCaseName: ww.name.toLowerCase()
      }
    }

    function Aw(ww) {
      const {
        userContext: Pw,
        isUserContextUpdating: Uw
      } = (0, ew.b)(), Dw = null === ww || void 0 === ww ? void 0 : ww.playerUrlId, uw = null === ww || void 0 === ww ? void 0 : ww.playerLowerCaseName, jw = null === ww || void 0 === ww ? void 0 : ww.achScope, pw = null === ww || void 0 === ww ? void 0 : ww.achAll, ow = ww && Zw(ww), [Lw, Kw] = (0, Fw.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [tw, Qw] = (0, Fw.useState)(0);
      return (0, Fw.useEffect)((() => {
        const ww = () => {
          Qw((ww => ww + 1))
        };
        return hw.add(ww), () => {
          hw.delete(ww)
        }
      }), []), (0, Fw.useEffect)((() => {
        if (null === ow || Uw) return;
        let ww = !0;
        return Kw((ww => ww.key === ow && ww.userContext === Pw && "loaded" === ww.state.status ? ww : {
          key: ow,
          userContext: Pw,
          state: {
            status: "loading"
          }
        })), sw(Pw, {
          playerUrlId: Dw,
          playerLowerCaseName: uw,
          achScope: jw,
          achAll: pw
        }).then((Uw => {
          ww && Kw({
            key: ow,
            userContext: Pw,
            state: {
              status: "loaded",
              response: Uw
            }
          })
        })).catch((Uw => {
          console.error("Failed to load player achievements", Uw), ww && Kw({
            key: ow,
            userContext: Pw,
            state: {
              status: "failed"
            }
          })
        })), () => {
          ww = !1
        }
      }), [ow, Uw, Pw, tw]), Lw.key === ow ? Lw.state : {
        status: "loading"
      }
    }
  },
  42150: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Dw,
      i: () => Fw,
      m: () => pw
    });
    const Fw = "Plugin|Achievements",
      Dw = 8,
      uw = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];

    function jw(ww) {
      return "object" === typeof ww && null !== ww && !Array.isArray(ww)
    }

    function pw(ww) {
      return jw(ww) && uw.includes(ww.achKind) ? ww : (console.warn("Ignored a malformed achievements message"), null)
    }
  },
  44536: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);