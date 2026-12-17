export const id = 305;
export const ids = [302, 305];
export const modules = {
  44994: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => WU,
      h: () => lU
    });
    eU(44589);
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(1527),
      KU = eU(1621),
      TU = eU(38888),
      wU = eU(44582),
      qU = eU(42045),
      uU = eU(45e3),
      AU = eU(1435);

    function lU() {
      const {
        t: UU
      } = (0, pU.P)();
      return (0, AU.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: UU("achievements:unverifiedHint"),
        children: UU("achievements:unverified")
      })
    }

    function JU(UU) {
      let {
        snapshot: jU
      } = UU;
      const {
        t: eU,
        selectedLanguage: nU
      } = (0, pU.P)(), FU = nU.code, KU = (0, uU.g)(jU);
      return (0, AU.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, AU.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === KU.length ? eU("achievements:creatorGamesEmpty") : eU((0, qU.S)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), KU.map((UU => (0, AU.jsxs)("section", {
          className: OU()("AchievementCreatorGame", {
            Current: UU.current
          }),
          children: [(0, AU.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, AU.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: UU.name
            }), (0, AU.jsx)(lU, {}), (0, AU.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === UU.total ? eU("achievements:creatorUnlockedCount", {
                count: UU.unlocked.toLocaleString(FU)
              }) : eU("achievements:unlockedCount", {
                unlocked: UU.unlocked.toLocaleString(FU),
                total: UU.total.toLocaleString(FU)
              })
            })]
          }), UU.achievements.map((UU => (0, AU.jsx)(aU, {
            view: UU
          }, UU.key)))]
        }, UU.scope)))]
      })
    }
    const WU = (0, nU.memo)((function(UU) {
      let {
        snapshot: jU
      } = UU;
      const {
        t: eU
      } = (0, pU.P)();
      return 0 === (0, uU.g)(jU).length ? null : (0, AU.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, AU.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: eU("achievements:creatorGames")
        }), (0, AU.jsx)(JU, {
          snapshot: jU
        })]
      })
    }));

    function aU(UU) {
      let {
        view: jU
      } = UU;
      const {
        t: eU,
        selectedLanguage: nU
      } = (0, pU.P)(), FU = null === jU.unlockedAt;
      return (0, AU.jsxs)(KU.c, {
        level: 2,
        surface: FU ? "panel" : "card",
        className: OU()("AchievementRow", {
          Locked: FU
        }),
        children: [(0, AU.jsx)(TU.c, {
          className: "AchievementRowIcon",
          scope: jU.scope,
          id: jU.id,
          locked: FU
        }), (0, AU.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, AU.jsx)("span", {
            className: "AchievementRowTitle",
            children: jU.title
          }), (0, AU.jsx)("span", {
            className: "AchievementRowDescription",
            children: jU.description
          }), (0, AU.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [jU.progress && (0, AU.jsx)(wU.e, {
              value: jU.progress.value,
              target: jU.progress.target
            }), null !== jU.unlockedAt && (0, AU.jsx)("span", {
              children: eU("achievements:unlockedOn", {
                date: (0, qU.b)(nU.code, jU.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44594: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => TU,
      d: () => KU
    });
    var nU = eU(4538),
      FU = eU(1527),
      OU = eU(42045),
      pU = eU(1435);

    function KU(UU) {
      return `AchievementDifficulty-${UU}`
    }

    function TU(UU) {
      let {
        difficulty: jU,
        labelShown: eU = !0
      } = UU;
      const {
        t: TU
      } = (0, FU.P)(), wU = nU.h.indexOf(jU) + 1;
      return (0, pU.jsxs)("span", {
        className: `AchievementDifficultyPips ${KU(jU)}`,
        children: [(0, pU.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: nU.h.map(((UU, jU) => (0, pU.jsx)("span", {
            className: jU < wU ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, UU)))
        }), (0, pU.jsx)("span", {
          className: eU ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, OU.k)(TU, jU)
        })]
      })
    }
  },
  44582: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(1527),
      pU = eU(1435);

    function KU(UU) {
      let {
        value: jU,
        target: eU,
        compact: nU = !1
      } = UU;
      const {
        t: KU,
        selectedLanguage: TU
      } = (0, OU.P)(), wU = KU("achievements:progress", {
        value: jU.toLocaleString(TU.code),
        target: eU.toLocaleString(TU.code)
      });
      return (0, pU.jsxs)("div", {
        className: FU()("AchievementProgress", {
          Compact: nU
        }),
        children: [(0, pU.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": eU,
          "aria-valuenow": jU,
          "aria-valuetext": wU,
          children: (0, pU.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*jU/eU)}%`
            }
          })
        }), (0, pU.jsx)("span", {
          className: "AchievementProgressLabel",
          children: wU
        })]
      })
    }
  },
  55733: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => gU
    });
    var nU = eU(70),
      FU = eU(460),
      OU = eU(15),
      pU = eU(1414),
      KU = eU(1424),
      TU = eU(44560),
      wU = eU(2246),
      qU = eU(44569);

    function uU(UU) {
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

    function AU(UU, jU) {
      return "moreUnlocks" === UU.kind && "moreUnlocks" === jU.kind ? {
        kind: "moreUnlocks",
        events: [...UU.events, ...jU.events]
      } : "claimed" === UU.kind && "claimed" === jU.kind ? {
        kind: "claimed",
        claimed: (0, qU.f)(UU.claimed, jU.claimed)
      } : null
    }
    var lU = eU(2268),
      JU = (eU(42035), eU(1406)),
      WU = eU.n(JU),
      aU = eU(144),
      zU = eU(4534),
      fU = eU(38894),
      tU = eU(4538),
      HU = eU(1527),
      DU = eU(3123),
      RU = eU(3132),
      LU = eU(44558),
      SU = eU(45039),
      cU = eU(44994),
      NU = eU(38888),
      XU = eU(44594),
      oU = eU(42045),
      EU = eU(45e3),
      BU = eU(4084),
      ZU = eU(1435);

    function rU(UU, jU) {
      var eU;
      const nU = null !== (eU = (0, aU.c)(jU.companions, UU)) && void 0 !== eU ? eU : null,
        FU = (0, EU.d)(jU, UU);
      if (FU) {
        const {
          scope: jU,
          id: eU,
          title: OU,
          description: pU,
          gameName: KU
        } = FU;
        return {
          key: UU,
          scope: jU,
          id: eU,
          title: OU,
          description: pU,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: KU,
          companion: nU
        }
      }
      const OU = (0, zU.h)(UU),
        pU = fU.h.getDefinition(UU);
      return OU && pU ? {
        key: UU,
        scope: OU.scope,
        id: OU.name,
        title: pU.title,
        description: pU.description,
        difficulty: (0, tU.R)(pU),
        claimXp: (0, tU.gb)(pU),
        reward: fU.h.getReward(UU),
        creatorGameName: null,
        companion: nU
      } : (console.warn(`No achievement ${UU} to announce`), null)
    }

    function YU(UU) {
      return UU.reduce(((UU, jU) => tU.h.indexOf(jU.difficulty) > tU.h.indexOf(UU.difficulty) ? jU : UU))
    }

    function IU(UU) {
      return UU.filter((UU => null !== UU && "" !== UU)).join(" \xb7 ")
    }

    function GU(UU, jU, eU, nU, FU, OU) {
      const pU = nU.length.toLocaleString(jU);
      if ("claimed" === eU.kind) {
        const FU = IU((0, oU.P)(UU, jU, eU.claimed.xp, eU.claimed.rewards)),
          OU = "" === FU ? null : FU;
        return 1 === nU.length ? {
          name: nU[0].title,
          happened: UU("achievements:toastClaimedOne"),
          gains: OU,
          description: null
        } : {
          name: UU("achievements:toastClaimedMany", {
            count: pU
          }),
          happened: null,
          gains: OU,
          description: null
        }
      }
      const KU = function(UU, jU, eU, nU) {
          const FU = eU.filter((UU => nU.unclaimed.includes(UU.key)));
          let OU = 0;
          for (const wU of FU) OU += wU.claimXp;
          const pU = UU => nU.rewardScopes.includes(UU.scope),
            [KU] = FU;
          if (1 === FU.length && KU.reward && !pU(KU)) return (0, oU.M)(UU, jU, OU, [KU.reward], KU.scope);
          const TU = (0, qU.h)(FU.map((UU => pU(UU) ? UU.reward : null)));
          return (0, oU.M)(UU, jU, OU, TU, null)
        }(UU, jU, nU, FU),
        TU = OU && null !== KU ? UU("achievements:toastToClaim", {
          what: KU
        }) : KU;
      if ("backfill" === eU.kind) return {
        name: (0, oU.E)(UU, jU, eU.backfill.scope, eU.backfill.keys),
        happened: null,
        gains: TU,
        description: null
      };
      if ("unlock" === eU.kind || 1 === nU.length) {
        const [jU] = nU;
        if (null !== jU.creatorGameName) return {
          name: jU.title,
          happened: (0, ZU.jsxs)(ZU.Fragment, {
            children: [(0, ZU.jsx)(cU.h, {}), IU([UU("achievements:toastCreator"), jU.creatorGameName])]
          }),
          gains: null,
          description: jU.description
        };
        const eU = null === jU.companion ? UU("achievements:toastUnlocked") : UU("achievements:toastUnlockedWith", {
          name: jU.companion
        });
        return {
          name: jU.title,
          happened: (0, ZU.jsxs)(ZU.Fragment, {
            children: [(0, ZU.jsx)(XU.b, {
              difficulty: jU.difficulty,
              labelShown: !1
            }), eU]
          }),
          gains: TU,
          description: `${(0,oU.t)(UU,jU.scope)} \xb7 ${jU.description}`
        }
      }
      return {
        name: UU("achievements:toastMoreUnlocked", {
          count: pU
        }),
        happened: null,
        gains: TU,
        description: null
      }
    }

    function hU(UU, jU) {
      return "claimed" !== UU.kind && uU(UU).some((UU => jU.claimable.includes(UU)))
    }

    function VU(UU) {
      const jU = function(UU, jU) {
        const eU = uU(UU).flatMap((UU => {
          var eU;
          return jU.claimable.includes(UU) && null !== (eU = rU(UU, jU)) && void 0 !== eU ? eU : []
        }));
        return eU.length > 0 ? YU(eU).key : null
      }(UU, TU.achievementClientState.getSnapshot());
      null !== jU && (0, SU.d)(jU), pU.d.openPage(FU.z)
    }
    var yU = eU(4520);
    (0, lU.j)({
      View: function(UU) {
        let {
          toastKey: jU,
          card: eU,
          showKeys: FU,
          hide: OU
        } = UU;
        const {
          t: pU,
          selectedLanguage: KU
        } = (0, HU.P)(), TU = (0, LU.h)(), qU = hU(eU, TU);
        (0, nU.useEffect)((() => {
          FU && qU && wU.h.noteActionShown(jU, RU.x)
        }), [jU, eU, FU, qU]);
        const AU = uU(eU).flatMap((UU => {
          var jU;
          return null !== (jU = rU(UU, TU)) && void 0 !== jU ? jU : []
        }));
        if (0 === AU.length) return null;
        const lU = YU(AU),
          {
            name: JU,
            happened: aU,
            gains: zU,
            description: fU
          } = GU(pU, KU.code, eU, AU, TU, qU);
        return (0, ZU.jsxs)(BU.c, {
          className: WU()("NotificationToastNamed AchievementNotificationToast", (0, XU.d)(lU.difficulty)),
          children: [(0, ZU.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, ZU.jsx)(NU.c, {
              className: "AchievementNotificationToastIcon",
              scope: lU.scope,
              id: lU.id,
              locked: !1
            })
          }), (0, ZU.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== fU && void 0 !== fU ? fU : void 0,
            children: [(0, ZU.jsx)("div", {
              className: "NotificationToastName",
              children: JU
            }), [{
              line: aU,
              phoneHidden: !1
            }, {
              line: zU,
              phoneHidden: null !== aU
            }].map(((UU, jU) => {
              let {
                line: eU,
                phoneHidden: nU
              } = UU;
              return eU && (0, ZU.jsx)("div", {
                className: WU()("NotificationToastStatus", {
                  AchievementNotificationToastPhoneHidden: nU
                }),
                children: (0, ZU.jsx)("span", {
                  children: eU
                })
              }, jU)
            }))]
          }), (0, ZU.jsx)(DU.e, {
            action: qU ? {
              label: pU("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                VU(eU), OU()
              }
            } : null,
            showKeys: FU,
            hide: OU
          })]
        })
      },
      isClaimable: UU => hU(UU, TU.achievementClientState.getSnapshot()),
      show: VU
    });
    const iU = new class {
      constructor(UU) {
        this.options = UU, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(UU) {
        const jU = [UU.onUnlock((UU => {
          this.push(UU)
        })), UU.onBackfill((UU => {
          this.pushBackfill(UU)
        })), UU.onClaimed((UU => {
          this.pushClaimed(UU)
        })), UU.subscribe((() => {
          !0 === UU.getSnapshot().hidden && this.clear()
        })), wU.h.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const UU of jU) UU();
          this.clear()
        }
      }
      setHeld(UU) {
        this.isHeld = UU, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((UU => "claimed" === UU.kind)), wU.h.hideAchievements((UU => "claimed" !== UU.kind))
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
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], wU.h.hideAchievements((() => !0))
      }
      flush() {
        const UU = this.pending.filter((UU => {
          var jU, eU, nU;
          return this.options.isAnnounceable(UU.key) && (null === (jU = null === (eU = (nU = this.options).announcesUnlock) || void 0 === eU ? void 0 : eU.call(nU, UU.key)) || void 0 === jU || jU)
        }));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const jU of UU) {
            const UU = this.getCards(),
              eU = UU.filter((UU => "unlock" === UU.kind)).length < 3 && !UU.some((UU => "moreUnlocks" === UU.kind));
            this.enqueue(eU ? {
              kind: "unlock",
              event: jU
            } : {
              kind: "moreUnlocks",
              events: [jU]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return wU.h.getToasts().flatMap((UU => "achievement" === UU.kind ? [UU.card] : []))
      }
      enqueue(UU) {
        for (const [jU, eU] of this.waiting.entries()) {
          const nU = AU(eU, UU);
          if (nU) return void(this.waiting[jU] = nU)
        }
        this.waiting.push(UU), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((UU => !wU.h.joinAchievement((jU => AU(jU, UU))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && wU.h.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [UU, ...jU] = this.waiting;
            this.waiting = jU, wU.h.showAchievement("moreUnlocks" === UU.kind && 1 === UU.events.length ? {
              kind: "unlock",
              event: UU.events[0]
            } : UU)
          }
      }
    }({
      isAchievementsMenuOpen: () => (0, KU.g)(pU.d.stack(), FU.z),
      isAnnounceable: UU => null !== rU(UU, TU.achievementClientState.getSnapshot()),
      announcesUnlock: yU.d,
      getShownLimit: () => OU.e.get("isTouchScreen") ? 2 : 3
    });

    function gU() {
      const {
        loadingOverlayVisible: UU,
        menuStack: jU
      } = (0, OU.p)(["loadingOverlayVisible", "menuStack"]), eU = (0, KU.g)(jU, FU.z);
      return (0, nU.useEffect)((() => {
        iU.setHeld(UU || eU)
      }), [UU, eU]), (0, nU.useEffect)((() => iU.attach(TU.achievementClientState)), []), (0, nU.useEffect)((() => {
        eU && iU.achievementsMenuOpened()
      }), [eU]), null
    }
  },
  44558: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => uU,
      h: () => wU,
      l: () => lU
    });
    var nU = eU(70),
      FU = eU(44560);

    function OU(UU) {
      let {
        achRarities: jU
      } = UU;
      return new Map(Object.entries(jU).map((UU => {
        let [jU, {
          achPercent: eU,
          achTier: nU
        }] = UU;
        return [jU, {
          percent: eU,
          tier: nU
        }]
      })))
    }
    var pU = eU(2020),
      KU = eU(1475),
      TU = eU(15);

    function wU() {
      const [UU, jU] = (0, nU.useState)((() => FU.achievementClientState.getSnapshot()));
      return (0, nU.useEffect)((() => (jU(FU.achievementClientState.getSnapshot()), FU.achievementClientState.subscribe((() => {
        jU(FU.achievementClientState.getSnapshot())
      })))), []), UU
    }
    const qU = new class {
      constructor(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = UU, this.now = jU, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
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
          this.mocked || this.set(OU(UU))
        }), (UU => {
          console.error("Failed to load achievement rarities", UU)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(UU) {
        this.mocked = !0, this.set(OU(UU))
      }
      set(UU) {
        this.rarities = UU;
        for (const jU of this.listeners) jU()
      }
    }((async () => pU.e.makeSocialApiRequest("/social/get-achievement-rarity", await KU.userContextManager.getCurrentUserContext())));

    function uU() {
      const [UU, jU] = (0, nU.useState)((() => qU.get()));
      return (0, nU.useEffect)((() => (qU.load(), jU(qU.get()), qU.subscribe((() => {
        jU(qU.get())
      })))), []), UU
    }
    const AU = (0, nU.createContext)(null);

    function lU() {
      const UU = (0, nU.useContext)(AU),
        {
          gameState: jU
        } = (0, TU.p)(["gameState"]),
        {
          hasRecord: eU
        } = wU();
      return null !== UU && void 0 !== UU ? UU : "inGame" === jU && eU
    }
  },
  45039: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => KU,
      c: () => pU,
      d: () => OU
    });
    const nU = 5e3;
    let FU = null;

    function OU(UU) {
      FU = {
        key: UU,
        atMs: performance.now()
      }
    }

    function pU() {
      return FU && performance.now() - FU.atMs < nU ? FU.key : null
    }

    function KU() {
      FU = null
    }
  },
  45e3: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU,
      g: () => OU
    });
    var nU = eU(4534);

    function FU(UU, jU) {
      let eU = 0;
      for (const OU in UU.unlocks) {
        var FU;
        (null === (FU = (0, nU.h)(OU)) || void 0 === FU ? void 0 : FU.scope) === jU && eU++
      }
      return eU
    }

    function OU(UU) {
      const {
        creatorSet: jU
      } = UU, eU = [];
      if (jU) {
        const {
          scope: OU,
          name: pU
        } = jU.game, KU = jU.achievements.map((jU => {
          const eU = (0, nU.f)(OU, jU.id),
            FU = Object.hasOwn(UU.unlocks, eU) ? UU.unlocks[eU] : null,
            pU = Object.hasOwn(UU.counters, eU) ? UU.counters[eU] : 0;
          return {
            key: eU,
            scope: OU,
            id: jU.id,
            title: jU.title,
            description: jU.description,
            unlockedAt: FU,
            progress: null === FU && void 0 !== jU.target ? {
              value: Math.min(pU, jU.target),
              target: jU.target
            } : null
          }
        }));
        eU.push({
          scope: OU,
          name: pU,
          current: !0,
          unlocked: FU(UU, OU),
          total: KU.length,
          achievements: [...KU.filter((UU => null !== UU.unlockedAt)), ...KU.filter((UU => null === UU.unlockedAt))]
        })
      }
      for (const nU of UU.creatorGames) nU.scope !== (null === jU || void 0 === jU ? void 0 : jU.game.scope) && eU.push({
        scope: nU.scope,
        name: nU.name,
        current: !1,
        unlocked: FU(UU, nU.scope),
        total: null,
        achievements: []
      });
      return eU
    }

    function pU(UU, jU) {
      const eU = (0, nU.h)(jU);
      if (!eU || !(0, nU.g)(eU.scope)) return null;
      const [FU] = OU(UU), pU = null !== FU && void 0 !== FU && FU.current && FU.scope === eU.scope ? FU.achievements.find((UU => UU.key === jU)) : void 0;
      return pU ? {
        ...pU,
        gameName: FU.name
      } : null
    }
  },
  39538: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => nU
    });
    const nU = 10
  },
  44589: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);