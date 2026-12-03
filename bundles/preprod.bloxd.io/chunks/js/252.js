export const id = 252;
export const ids = [250, 252];
export const modules = {
  44778: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => KU,
      d: () => oU
    });
    FU(44783);
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(1424),
      pU = FU(39533),
      nU = FU(44768),
      NU = FU(39573),
      dU = FU(44786),
      AU = FU(1548);

    function oU() {
      const {
        t: UU
      } = (0, gU.C)();
      return (0, AU.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: UU("achievements:unverifiedHint"),
        children: UU("achievements:unverified")
      })
    }

    function WU(UU) {
      let {
        snapshot: uU
      } = UU;
      const {
        t: FU,
        selectedLanguage: tU
      } = (0, gU.C)(), pU = tU.code, nU = (0, dU.d)(uU);
      return (0, AU.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, AU.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === nU.length ? FU("achievements:creatorGamesEmpty") : FU("achievements:creatorGamesNotice")
        }), nU.map((UU => (0, AU.jsxs)("section", {
          className: aU()("AchievementCreatorGame", {
            Current: UU.current
          }),
          children: [(0, AU.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, AU.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: UU.name
            }), (0, AU.jsx)(oU, {}), (0, AU.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === UU.total ? FU("achievements:creatorUnlockedCount", {
                count: UU.unlocked.toLocaleString(pU)
              }) : FU("achievements:unlockedCount", {
                unlocked: UU.unlocked.toLocaleString(pU),
                total: UU.total.toLocaleString(pU)
              })
            })]
          }), UU.achievements.map((UU => (0, AU.jsx)(xU, {
            view: UU
          }, UU.key)))]
        }, UU.scope)))]
      })
    }

    function KU(UU) {
      let {
        snapshot: uU
      } = UU;
      const {
        t: FU
      } = (0, gU.C)();
      return 0 === (0, dU.d)(uU).length ? null : (0, AU.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, AU.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: FU("achievements:creatorGames")
        }), (0, AU.jsx)(WU, {
          snapshot: uU
        })]
      })
    }

    function xU(UU) {
      let {
        view: uU
      } = UU;
      const {
        t: FU,
        selectedLanguage: tU
      } = (0, gU.C)(), dU = null === uU.unlockedAt;
      return (0, AU.jsxs)("div", {
        className: aU()("AchievementRow", {
          Locked: dU
        }),
        children: [(0, AU.jsx)(pU.c, {
          className: "AchievementRowIcon",
          scope: uU.scope,
          id: uU.id,
          locked: dU
        }), (0, AU.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, AU.jsx)("span", {
            className: "AchievementRowTitle",
            children: uU.title
          }), (0, AU.jsx)("span", {
            className: "AchievementRowDescription",
            children: uU.description
          }), (0, AU.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [uU.progress && (0, AU.jsx)(nU.c, {
              value: uU.progress.value,
              target: uU.progress.target
            }), null !== uU.unlockedAt && (0, AU.jsx)("span", {
              children: FU("achievements:unlockedOn", {
                date: (0, NU.e)(tU.code, uU.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44756: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => NU,
      g: () => nU
    });
    var tU = FU(39540),
      aU = FU(1424),
      gU = FU(39573),
      pU = FU(1548);

    function nU(UU) {
      return `AchievementDifficulty-${UU}`
    }

    function NU(UU) {
      let {
        difficulty: uU,
        labelShown: FU = !0
      } = UU;
      const {
        t: NU
      } = (0, aU.C)(), dU = tU.d.indexOf(uU) + 1;
      return (0, pU.jsxs)("span", {
        className: `AchievementDifficultyPips ${nU(uU)}`,
        children: [(0, pU.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: tU.d.map(((UU, uU) => (0, pU.jsx)("span", {
            className: uU < dU ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, UU)))
        }), (0, pU.jsx)("span", {
          className: FU ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, gU.g)(NU, uU)
        })]
      })
    }
  },
  44768: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => nU
    });
    var tU = FU(1331),
      aU = FU.n(tU),
      gU = FU(1424),
      pU = FU(1548);

    function nU(UU) {
      let {
        value: uU,
        target: FU,
        compact: tU = !1
      } = UU;
      const {
        t: nU,
        selectedLanguage: NU
      } = (0, gU.C)(), dU = nU("achievements:progress", {
        value: uU.toLocaleString(NU.code),
        target: FU.toLocaleString(NU.code)
      });
      return (0, pU.jsxs)("div", {
        className: aU()("AchievementProgress", {
          Compact: tU
        }),
        children: [(0, pU.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": FU,
          "aria-valuenow": uU,
          "aria-valuetext": dU,
          children: (0, pU.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*uU/FU)}%`
            }
          })
        }), (0, pU.jsx)("span", {
          className: "AchievementProgressLabel",
          children: dU
        })]
      })
    }
  },
  56214: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => IU
    });
    var tU = FU(55),
      aU = FU(371),
      gU = FU(22),
      pU = FU(44698),
      nU = FU(2305),
      NU = FU(44705);

    function dU(UU) {
      switch (UU.kind) {
        case "unlock":
          return [UU.event.key];
        case "moreUnlocks":
          return UU.events.map((UU => UU.key));
        case "backfill":
          return UU.backfill.keys;
        case "claimed":
          return UU.claimed.keys
      }
    }

    function AU(UU, uU) {
      return "moreUnlocks" === UU.kind && "moreUnlocks" === uU.kind ? {
        kind: "moreUnlocks",
        events: [...UU.events, ...uU.events]
      } : "claimed" === UU.kind && "claimed" === uU.kind ? {
        kind: "claimed",
        claimed: (0, NU.f)(UU.claimed, uU.claimed)
      } : null
    }
    var oU = FU(2318),
      WU = (FU(39516), FU(1331)),
      KU = FU.n(WU),
      xU = FU(229),
      LU = FU(39566),
      eU = FU(39564),
      bU = FU(39540),
      qU = FU(1424),
      CU = FU(2779),
      vU = FU(5691),
      iU = FU(44732),
      sU = FU(44817),
      GU = FU(44778),
      PU = FU(39533),
      hU = FU(44756),
      EU = FU(39573),
      yU = FU(44786),
      cU = FU(1548);

    function zU(UU, uU) {
      var FU;
      const tU = null !== (FU = (0, xU.b)(uU.companions, UU)) && void 0 !== FU ? FU : null,
        aU = (0, yU.c)(uU, UU);
      if (aU) {
        const {
          scope: uU,
          id: FU,
          title: gU,
          description: pU,
          gameName: nU
        } = aU;
        return {
          key: UU,
          scope: uU,
          id: FU,
          title: gU,
          description: pU,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: nU,
          companion: tU
        }
      }
      const gU = (0, LU.i)(UU),
        pU = eU.h.getDefinition(UU);
      return gU && pU ? {
        key: UU,
        scope: gU.scope,
        id: gU.name,
        title: pU.title,
        description: pU.description,
        difficulty: (0, bU.G)(pU),
        claimXp: (0, bU.U)(pU),
        reward: eU.h.getReward(UU),
        creatorGameName: null,
        companion: tU
      } : (console.warn(`No achievement ${UU} to announce`), null)
    }

    function JU(UU) {
      return UU.reduce(((UU, uU) => bU.d.indexOf(uU.difficulty) > bU.d.indexOf(UU.difficulty) ? uU : UU))
    }

    function SU(UU) {
      return UU.filter((UU => null !== UU && "" !== UU)).join(" \xb7 ")
    }

    function ZU(UU, uU, FU, tU, aU, gU) {
      const pU = tU.length.toLocaleString(uU);
      if ("claimed" === FU.kind) {
        const aU = SU((0, EU.y)(UU, uU, FU.claimed.xp, FU.claimed.rewards)),
          gU = "" === aU ? null : aU;
        return 1 === tU.length ? {
          name: tU[0].title,
          happened: UU("achievements:toastClaimedOne"),
          gains: gU,
          description: null
        } : {
          name: UU("achievements:toastClaimedMany", {
            count: pU
          }),
          happened: null,
          gains: gU,
          description: null
        }
      }
      const nU = function(UU, uU, FU, tU) {
          const aU = FU.filter((UU => tU.unclaimed.includes(UU.key)));
          let gU = 0;
          for (const NU of aU) gU += NU.claimXp;
          const pU = UU => tU.rewardScopes.includes(UU.scope),
            [nU] = aU;
          if (1 === aU.length && nU.reward && !pU(nU)) return (0, EU.B)(UU, uU, gU, [nU.reward], nU.scope);
          const dU = (0, NU.g)(aU.map((UU => pU(UU) ? UU.reward : null)));
          return (0, EU.B)(UU, uU, gU, dU, null)
        }(UU, uU, tU, aU),
        dU = gU && null !== nU ? UU("achievements:toastToClaim", {
          what: nU
        }) : nU;
      if ("backfill" === FU.kind) return {
        name: (0, EU.u)(UU, uU, FU.backfill.scope, FU.backfill.keys),
        happened: null,
        gains: dU,
        description: null
      };
      if ("unlock" === FU.kind || 1 === tU.length) {
        const [uU] = tU;
        if (null !== uU.creatorGameName) return {
          name: uU.title,
          happened: (0, cU.jsxs)(cU.Fragment, {
            children: [(0, cU.jsx)(GU.d, {}), SU([UU("achievements:toastCreator"), uU.creatorGameName])]
          }),
          gains: null,
          description: uU.description
        };
        const FU = null === uU.companion ? UU("achievements:toastUnlocked") : UU("achievements:toastUnlockedWith", {
          name: uU.companion
        });
        return {
          name: uU.title,
          happened: (0, cU.jsxs)(cU.Fragment, {
            children: [(0, cU.jsx)(hU.d, {
              difficulty: uU.difficulty,
              labelShown: !1
            }), FU]
          }),
          gains: dU,
          description: `${(0,EU.l)(UU,uU.scope)} \xb7 ${uU.description}`
        }
      }
      return {
        name: UU("achievements:toastMoreUnlocked", {
          count: pU
        }),
        happened: null,
        gains: dU,
        description: null
      }
    }

    function jU(UU, uU) {
      return "claimed" !== UU.kind && dU(UU).some((UU => uU.claimable.includes(UU)))
    }

    function QU(UU) {
      const uU = function(UU, uU) {
        const FU = dU(UU).flatMap((UU => {
          var FU;
          return uU.claimable.includes(UU) && null !== (FU = zU(UU, uU)) && void 0 !== FU ? FU : []
        }));
        return FU.length > 0 ? JU(FU).key : null
      }(UU, pU.achievementClientState.getSnapshot());
      null !== uU && (0, sU.g)(uU), gU.d.set({
        openEverythingMenuName: aU.A
      })
    }(0, oU.f)({
      View: function(UU) {
        let {
          toastKey: uU,
          card: FU,
          showKeys: aU,
          hide: gU
        } = UU;
        const {
          t: pU,
          selectedLanguage: NU
        } = (0, qU.C)(), AU = (0, iU.e)(), oU = jU(FU, AU);
        (0, tU.useEffect)((() => {
          aU && oU && nU.i.noteActionShown(uU, vU.x)
        }), [uU, FU, aU, oU]);
        const WU = dU(FU).flatMap((UU => {
          var uU;
          return null !== (uU = zU(UU, AU)) && void 0 !== uU ? uU : []
        }));
        if (0 === WU.length) return null;
        const xU = JU(WU),
          {
            name: LU,
            happened: eU,
            gains: bU,
            description: sU
          } = ZU(pU, NU.code, FU, WU, AU, oU);
        return (0, cU.jsxs)("div", {
          className: KU()("NotificationToast NotificationToastNamed AchievementNotificationToast", (0, hU.g)(xU.difficulty)),
          children: [(0, cU.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, cU.jsx)(PU.c, {
              className: "AchievementNotificationToastIcon",
              scope: xU.scope,
              id: xU.id,
              locked: !1
            })
          }), (0, cU.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== sU && void 0 !== sU ? sU : void 0,
            children: [(0, cU.jsx)("div", {
              className: "NotificationToastName",
              children: LU
            }), [eU, bU].map(((UU, uU) => UU && (0, cU.jsx)("div", {
              className: "NotificationToastStatus",
              children: (0, cU.jsx)("span", {
                children: UU
              })
            }, uU)))]
          }), (0, cU.jsx)(CU.c, {
            action: oU ? {
              label: pU("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                QU(FU), gU()
              }
            } : null,
            showKeys: aU,
            hide: gU
          })]
        })
      },
      isClaimable: UU => jU(UU, pU.achievementClientState.getSnapshot()),
      show: QU
    });
    const rU = new class {
      constructor(UU) {
        this.options = UU, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(UU) {
        const uU = [UU.onUnlock((UU => {
          this.push(UU)
        })), UU.onBackfill((UU => {
          this.pushBackfill(UU)
        })), UU.onClaimed((UU => {
          this.pushClaimed(UU)
        })), UU.subscribe((() => {
          !0 === UU.getSnapshot().hidden && this.clear()
        })), nU.i.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const UU of uU) UU();
          this.clear()
        }
      }
      setHeld(UU) {
        this.isHeld = UU, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((UU => "claimed" === UU.kind)), nU.i.hideAchievements((UU => "claimed" !== UU.kind))
      }
      push(UU) {
        this.pending.push(UU), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(UU) {
        !this.options.isAchievementsMenuOpen() && UU.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: UU
        })
      }
      pushClaimed(UU) {
        UU.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: UU
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], nU.i.hideAchievements((() => !0))
      }
      flush() {
        const UU = this.pending.filter((UU => this.options.isAnnounceable(UU.key)));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const uU of UU) {
            const UU = this.getCards(),
              FU = UU.filter((UU => "unlock" === UU.kind)).length < 3 && !UU.some((UU => "moreUnlocks" === UU.kind));
            this.enqueue(FU ? {
              kind: "unlock",
              event: uU
            } : {
              kind: "moreUnlocks",
              events: [uU]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return nU.i.getToasts().flatMap((UU => "achievement" === UU.kind ? [UU.card] : []))
      }
      enqueue(UU) {
        for (const [uU, FU] of this.waiting.entries()) {
          const tU = AU(FU, UU);
          if (tU) return void(this.waiting[uU] = tU)
        }
        this.waiting.push(UU), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((UU => !nU.i.joinAchievement((uU => AU(uU, UU))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && nU.i.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [UU, ...uU] = this.waiting;
            this.waiting = uU, nU.i.showAchievement("moreUnlocks" === UU.kind && 1 === UU.events.length ? {
              kind: "unlock",
              event: UU.events[0]
            } : UU)
          }
      }
    }({
      isAchievementsMenuOpen: () => gU.d.get("openEverythingMenuName") === aU.A,
      isAnnounceable: UU => null !== zU(UU, pU.achievementClientState.getSnapshot()),
      getShownLimit: () => gU.d.get("isTouchScreen") ? 2 : 3
    });

    function IU() {
      const {
        openEverythingMenuName: UU,
        loadingOverlayVisible: uU
      } = (0, gU.m)(["openEverythingMenuName", "loadingOverlayVisible"]), FU = UU === aU.A;
      return (0, tU.useEffect)((() => {
        rU.setHeld(uU || FU)
      }), [uU, FU]), (0, tU.useEffect)((() => rU.attach(pU.achievementClientState)), []), (0, tU.useEffect)((() => {
        FU && rU.achievementsMenuOpened()
      }), [FU]), null
    }
  },
  44732: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => oU,
      e: () => dU,
      g: () => KU
    });
    var tU = FU(55),
      aU = FU(44698);

    function gU(UU) {
      let {
        achRarities: uU
      } = UU;
      return new Map(Object.entries(uU).map((UU => {
        let [uU, {
          achPercent: FU,
          achTier: tU
        }] = UU;
        return [uU, {
          percent: FU,
          tier: tU
        }]
      })))
    }
    var pU = FU(1849),
      nU = FU(1345),
      NU = FU(22);

    function dU() {
      const [UU, uU] = (0, tU.useState)((() => aU.achievementClientState.getSnapshot()));
      return (0, tU.useEffect)((() => (uU(aU.achievementClientState.getSnapshot()), aU.achievementClientState.subscribe((() => {
        uU(aU.achievementClientState.getSnapshot())
      })))), []), UU
    }
    const AU = new class {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = UU, this.now = uU, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      load() {
        const UU = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && UU - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = UU, this.fetchRarities().then((UU => {
          this.mocked || this.set(gU(UU))
        }), (UU => {
          console.error("Failed to load achievement rarities", UU)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(UU) {
        this.mocked = !0, this.set(gU(UU))
      }
      set(UU) {
        this.rarities = UU;
        for (const uU of this.listeners) uU()
      }
    }((async () => pU.e.makeSocialApiRequest("/social/get-achievement-rarity", await nU.userContextManager.getCurrentUserContext())));

    function oU() {
      const [UU, uU] = (0, tU.useState)((() => AU.get()));
      return (0, tU.useEffect)((() => (AU.load(), uU(AU.get()), AU.subscribe((() => {
        uU(AU.get())
      })))), []), UU
    }
    const WU = (0, tU.createContext)(null);

    function KU() {
      const UU = (0, tU.useContext)(WU),
        {
          gameState: uU
        } = (0, NU.m)(["gameState"]),
        {
          hasRecord: FU
        } = dU();
      return null !== UU && void 0 !== UU ? UU : "inGame" === uU && FU
    }
  },
  44817: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => nU,
      f: () => pU,
      g: () => gU
    });
    const tU = 5e3;
    let aU = null;

    function gU(UU) {
      aU = {
        key: UU,
        atMs: performance.now()
      }
    }

    function pU() {
      return aU && performance.now() - aU.atMs < tU ? aU.key : null
    }

    function nU() {
      aU = null
    }
  },
  44786: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU,
      d: () => gU
    });
    var tU = FU(39566);

    function aU(UU, uU) {
      let FU = 0;
      for (const gU in UU.unlocks) {
        var aU;
        (null === (aU = (0, tU.i)(gU)) || void 0 === aU ? void 0 : aU.scope) === uU && FU++
      }
      return FU
    }

    function gU(UU) {
      const {
        creatorSet: uU
      } = UU, FU = [];
      if (uU) {
        const {
          scope: gU,
          name: pU
        } = uU.game, nU = uU.achievements.map((uU => {
          const FU = (0, tU.f)(gU, uU.id),
            aU = Object.hasOwn(UU.unlocks, FU) ? UU.unlocks[FU] : null,
            pU = Object.hasOwn(UU.counters, FU) ? UU.counters[FU] : 0;
          return {
            key: FU,
            scope: gU,
            id: uU.id,
            title: uU.title,
            description: uU.description,
            unlockedAt: aU,
            progress: null === aU && void 0 !== uU.target ? {
              value: Math.min(pU, uU.target),
              target: uU.target
            } : null
          }
        }));
        FU.push({
          scope: gU,
          name: pU,
          current: !0,
          unlocked: aU(UU, gU),
          total: nU.length,
          achievements: [...nU.filter((UU => null !== UU.unlockedAt)), ...nU.filter((UU => null === UU.unlockedAt))]
        })
      }
      for (const tU of UU.creatorGames) tU.scope !== (null === uU || void 0 === uU ? void 0 : uU.game.scope) && FU.push({
        scope: tU.scope,
        name: tU.name,
        current: !1,
        unlocked: aU(UU, tU.scope),
        total: null,
        achievements: []
      });
      return FU
    }

    function pU(UU, uU) {
      const FU = (0, tU.i)(uU);
      if (!FU || !(0, tU.h)(FU.scope)) return null;
      const [aU] = gU(UU), pU = null !== aU && void 0 !== aU && aU.current && aU.scope === FU.scope ? aU.achievements.find((UU => UU.key === uU)) : void 0;
      return pU ? {
        ...pU,
        gameName: aU.name
      } : null
    }
  },
  36838: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    const tU = 10
  },
  44783: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);