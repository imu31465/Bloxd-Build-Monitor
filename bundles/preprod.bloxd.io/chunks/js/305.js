export const id = 305;
export const ids = [302, 305];
export const modules = {
  44656: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => PO,
      e: () => zO
    });
    MO(44287);
    var TO = MO(63),
      SO = MO(1348),
      HO = MO.n(SO),
      IO = MO(1489),
      uO = MO(1564),
      kO = MO(38485),
      aO = MO(44284),
      QO = MO(41655),
      LO = MO(44665),
      gO = MO(1386);

    function zO() {
      const {
        t: OO
      } = (0, IO.E)();
      return (0, gO.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: OO("achievements:unverifiedHint"),
        children: OO("achievements:unverified")
      })
    }

    function EO(OO) {
      let {
        snapshot: DO
      } = OO;
      const {
        t: MO,
        selectedLanguage: TO
      } = (0, IO.E)(), SO = TO.code, uO = (0, LO.c)(DO);
      return (0, gO.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, gO.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === uO.length ? MO("achievements:creatorGamesEmpty") : MO((0, QO.$)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), uO.map((OO => (0, gO.jsxs)("section", {
          className: HO()("AchievementCreatorGame", {
            Current: OO.current
          }),
          children: [(0, gO.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, gO.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: OO.name
            }), (0, gO.jsx)(zO, {}), (0, gO.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === OO.total ? MO("achievements:creatorUnlockedCount", {
                count: OO.unlocked.toLocaleString(SO)
              }) : MO("achievements:unlockedCount", {
                unlocked: OO.unlocked.toLocaleString(SO),
                total: OO.total.toLocaleString(SO)
              })
            })]
          }), OO.achievements.map((OO => (0, gO.jsx)(xO, {
            view: OO
          }, OO.key)))]
        }, OO.scope)))]
      })
    }
    const PO = (0, TO.memo)((function(OO) {
      let {
        snapshot: DO
      } = OO;
      const {
        t: MO
      } = (0, IO.E)();
      return 0 === (0, LO.c)(DO).length ? null : (0, gO.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, gO.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: MO("achievements:creatorGames")
        }), (0, gO.jsx)(EO, {
          snapshot: DO
        })]
      })
    }));

    function xO(OO) {
      let {
        view: DO
      } = OO;
      const {
        t: MO,
        selectedLanguage: TO
      } = (0, IO.E)(), SO = null === DO.unlockedAt;
      return (0, gO.jsxs)(uO.b, {
        level: 2,
        surface: SO ? "panel" : "card",
        className: HO()("AchievementRow", {
          Locked: SO
        }),
        children: [(0, gO.jsx)(kO.c, {
          className: "AchievementRowIcon",
          scope: DO.scope,
          id: DO.id,
          locked: SO
        }), (0, gO.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, gO.jsx)("span", {
            className: "AchievementRowTitle",
            children: DO.title
          }), (0, gO.jsx)("span", {
            className: "AchievementRowDescription",
            children: DO.description
          }), (0, gO.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [DO.progress && (0, gO.jsx)(aO.b, {
              value: DO.progress.value,
              target: DO.progress.target
            }), null !== DO.unlockedAt && (0, gO.jsx)("span", {
              children: MO("achievements:unlockedOn", {
                date: (0, QO.e)(TO.code, DO.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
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
  55461: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => cO
    });
    var TO = MO(63),
      SO = MO(383),
      HO = MO(13),
      IO = MO(1357),
      uO = MO(1372),
      kO = MO(44265),
      aO = MO(2160),
      QO = MO(44268);

    function LO(OO) {
      switch (OO.kind) {
        case "unlock":
          return [OO.event.key];
        case "moreUnlocks":
          return OO.events.map((OO => OO.key));
        case "backfill":
          return OO.backfill.keys;
        case "claimed":
          return OO.claimed.keys
      }
    }

    function gO(OO, DO) {
      return "moreUnlocks" === OO.kind && "moreUnlocks" === DO.kind ? {
        kind: "moreUnlocks",
        events: [...OO.events, ...DO.events]
      } : "claimed" === OO.kind && "claimed" === DO.kind ? {
        kind: "claimed",
        claimed: (0, QO.g)(OO.claimed, DO.claimed)
      } : null
    }
    var zO = MO(2170),
      EO = (MO(41639), MO(1348)),
      PO = MO.n(EO),
      xO = MO(115),
      XO = MO(4406),
      pO = MO(38497),
      wO = MO(4412),
      CO = MO(1489),
      ZO = MO(3005),
      KO = MO(3013),
      UO = MO(44258),
      sO = MO(44691),
      AO = MO(44656),
      RO = MO(38485),
      jO = MO(44296),
      eO = MO(41655),
      yO = MO(44665),
      iO = MO(3977),
      YO = MO(1386);

    function WO(OO, DO) {
      var MO;
      const TO = null !== (MO = (0, xO.e)(DO.companions, OO)) && void 0 !== MO ? MO : null,
        SO = (0, yO.b)(DO, OO);
      if (SO) {
        const {
          scope: DO,
          id: MO,
          title: HO,
          description: IO,
          gameName: uO
        } = SO;
        return {
          key: OO,
          scope: DO,
          id: MO,
          title: HO,
          description: IO,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: uO,
          companion: TO
        }
      }
      const HO = (0, XO.m)(OO),
        IO = pO.d.getDefinition(OO);
      return HO && IO ? {
        key: OO,
        scope: HO.scope,
        id: HO.name,
        title: IO.title,
        description: IO.description,
        difficulty: (0, wO.H)(IO),
        claimXp: (0, wO.Y)(IO),
        reward: pO.d.getReward(OO),
        creatorGameName: null,
        companion: TO
      } : (console.warn(`No achievement ${OO} to announce`), null)
    }

    function fO(OO) {
      return OO.reduce(((OO, DO) => wO.e.indexOf(DO.difficulty) > wO.e.indexOf(OO.difficulty) ? DO : OO))
    }

    function NO(OO) {
      return OO.filter((OO => null !== OO && "" !== OO)).join(" \xb7 ")
    }

    function lO(OO, DO, MO, TO, SO, HO) {
      const IO = TO.length.toLocaleString(DO);
      if ("claimed" === MO.kind) {
        const SO = NO((0, eO.Y)(OO, DO, MO.claimed.xp, MO.claimed.rewards)),
          HO = "" === SO ? null : SO;
        return 1 === TO.length ? {
          name: TO[0].title,
          happened: OO("achievements:toastClaimedOne"),
          gains: HO,
          description: null
        } : {
          name: OO("achievements:toastClaimedMany", {
            count: IO
          }),
          happened: null,
          gains: HO,
          description: null
        }
      }
      const uO = function(OO, DO, MO, TO) {
          const SO = MO.filter((OO => TO.unclaimed.includes(OO.key)));
          let HO = 0;
          for (const aO of SO) HO += aO.claimXp;
          const IO = OO => TO.rewardScopes.includes(OO.scope),
            [uO] = SO;
          if (1 === SO.length && uO.reward && !IO(uO)) return (0, eO.S)(OO, DO, HO, [uO.reward], uO.scope);
          const kO = (0, QO.k)(SO.map((OO => IO(OO) ? OO.reward : null)));
          return (0, eO.S)(OO, DO, HO, kO, null)
        }(OO, DO, TO, SO),
        kO = HO && null !== uO ? OO("achievements:toastToClaim", {
          what: uO
        }) : uO;
      if ("backfill" === MO.kind) return {
        name: (0, eO.K)(OO, DO, MO.backfill.scope, MO.backfill.keys),
        happened: null,
        gains: kO,
        description: null
      };
      if ("unlock" === MO.kind || 1 === TO.length) {
        const [DO] = TO;
        if (null !== DO.creatorGameName) return {
          name: DO.title,
          happened: (0, YO.jsxs)(YO.Fragment, {
            children: [(0, YO.jsx)(AO.e, {}), NO([OO("achievements:toastCreator"), DO.creatorGameName])]
          }),
          gains: null,
          description: DO.description
        };
        const MO = null === DO.companion ? OO("achievements:toastUnlocked") : OO("achievements:toastUnlockedWith", {
          name: DO.companion
        });
        return {
          name: DO.title,
          happened: (0, YO.jsxs)(YO.Fragment, {
            children: [(0, YO.jsx)(jO.c, {
              difficulty: DO.difficulty,
              labelShown: !1
            }), MO]
          }),
          gains: kO,
          description: `${(0,eO.z)(OO,DO.scope)} \xb7 ${DO.description}`
        }
      }
      return {
        name: OO("achievements:toastMoreUnlocked", {
          count: IO
        }),
        happened: null,
        gains: kO,
        description: null
      }
    }

    function dO(OO, DO) {
      return "claimed" !== OO.kind && LO(OO).some((OO => DO.claimable.includes(OO)))
    }

    function qO(OO) {
      const DO = function(OO, DO) {
        const MO = LO(OO).flatMap((OO => {
          var MO;
          return DO.claimable.includes(OO) && null !== (MO = WO(OO, DO)) && void 0 !== MO ? MO : []
        }));
        return MO.length > 0 ? fO(MO).key : null
      }(OO, kO.achievementClientState.getSnapshot());
      null !== DO && (0, sO.h)(DO), IO.i.openPage(SO.G)
    }
    var hO = MO(4398);
    (0, zO.h)({
      View: function(OO) {
        let {
          toastKey: DO,
          card: MO,
          showKeys: SO,
          hide: HO
        } = OO;
        const {
          t: IO,
          selectedLanguage: uO
        } = (0, CO.E)(), kO = (0, UO.f)(), QO = dO(MO, kO);
        (0, TO.useEffect)((() => {
          SO && QO && aO.g.noteActionShown(DO, KO.A)
        }), [DO, MO, SO, QO]);
        const gO = LO(MO).flatMap((OO => {
          var DO;
          return null !== (DO = WO(OO, kO)) && void 0 !== DO ? DO : []
        }));
        if (0 === gO.length) return null;
        const zO = fO(gO),
          {
            name: EO,
            happened: xO,
            gains: XO,
            description: pO
          } = lO(IO, uO.code, MO, gO, kO, QO);
        return (0, YO.jsxs)(iO.b, {
          className: PO()("NotificationToastNamed AchievementNotificationToast", (0, jO.d)(zO.difficulty)),
          children: [(0, YO.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, YO.jsx)(RO.c, {
              className: "AchievementNotificationToastIcon",
              scope: zO.scope,
              id: zO.id,
              locked: !1
            })
          }), (0, YO.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== pO && void 0 !== pO ? pO : void 0,
            children: [(0, YO.jsx)("div", {
              className: "NotificationToastName",
              children: EO
            }), [{
              line: xO,
              phoneHidden: !1
            }, {
              line: XO,
              phoneHidden: null !== xO
            }].map(((OO, DO) => {
              let {
                line: MO,
                phoneHidden: TO
              } = OO;
              return MO && (0, YO.jsx)("div", {
                className: PO()("NotificationToastStatus", {
                  AchievementNotificationToastPhoneHidden: TO
                }),
                children: (0, YO.jsx)("span", {
                  children: MO
                })
              }, DO)
            }))]
          }), (0, YO.jsx)(ZO.c, {
            action: QO ? {
              label: IO("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                qO(MO), HO()
              }
            } : null,
            showKeys: SO,
            hide: HO
          })]
        })
      },
      isClaimable: OO => dO(OO, kO.achievementClientState.getSnapshot()),
      show: qO
    });
    const rO = new class {
      constructor(OO) {
        this.options = OO, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(OO) {
        const DO = [OO.onUnlock((OO => {
          this.push(OO)
        })), OO.onBackfill((OO => {
          this.pushBackfill(OO)
        })), OO.onClaimed((OO => {
          this.pushClaimed(OO)
        })), OO.subscribe((() => {
          !0 === OO.getSnapshot().hidden && this.clear()
        })), aO.g.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const OO of DO) OO();
          this.clear()
        }
      }
      setHeld(OO) {
        this.isHeld = OO, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((OO => "claimed" === OO.kind)), aO.g.hideAchievements((OO => "claimed" !== OO.kind))
      }
      push(OO) {
        this.pending.push(OO), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(OO) {
        !this.options.isAchievementsMenuOpen() && OO.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: OO
        })
      }
      pushClaimed(OO) {
        OO.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: OO
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], aO.g.hideAchievements((() => !0))
      }
      flush() {
        const OO = this.pending.filter((OO => {
          var DO, MO, TO;
          return this.options.isAnnounceable(OO.key) && (null === (DO = null === (MO = (TO = this.options).announcesUnlock) || void 0 === MO ? void 0 : MO.call(TO, OO.key)) || void 0 === DO || DO)
        }));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const DO of OO) {
            const OO = this.getCards(),
              MO = OO.filter((OO => "unlock" === OO.kind)).length < 3 && !OO.some((OO => "moreUnlocks" === OO.kind));
            this.enqueue(MO ? {
              kind: "unlock",
              event: DO
            } : {
              kind: "moreUnlocks",
              events: [DO]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return aO.g.getToasts().flatMap((OO => "achievement" === OO.kind ? [OO.card] : []))
      }
      enqueue(OO) {
        for (const [DO, MO] of this.waiting.entries()) {
          const TO = gO(MO, OO);
          if (TO) return void(this.waiting[DO] = TO)
        }
        this.waiting.push(OO), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((OO => !aO.g.joinAchievement((DO => gO(DO, OO))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && aO.g.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [OO, ...DO] = this.waiting;
            this.waiting = DO, aO.g.showAchievement("moreUnlocks" === OO.kind && 1 === OO.events.length ? {
              kind: "unlock",
              event: OO.events[0]
            } : OO)
          }
      }
    }({
      isAchievementsMenuOpen: () => (0, uO.i)(IO.i.stack(), SO.G),
      isAnnounceable: OO => null !== WO(OO, kO.achievementClientState.getSnapshot()),
      announcesUnlock: hO.f,
      getShownLimit: () => HO.e.get("isTouchScreen") ? 2 : 3
    });

    function cO() {
      const {
        loadingOverlayVisible: OO,
        menuStack: DO
      } = (0, HO.n)(["loadingOverlayVisible", "menuStack"]), MO = (0, uO.i)(DO, SO.G);
      return (0, TO.useEffect)((() => {
        rO.setHeld(OO || MO)
      }), [OO, MO]), (0, TO.useEffect)((() => rO.attach(kO.achievementClientState)), []), (0, TO.useEffect)((() => {
        MO && rO.achievementsMenuOpened()
      }), [MO]), null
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
  44691: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => uO,
      g: () => IO,
      h: () => HO
    });
    const TO = 5e3;
    let SO = null;

    function HO(OO) {
      SO = {
        key: OO,
        atMs: performance.now()
      }
    }

    function IO() {
      return SO && performance.now() - SO.atMs < TO ? SO.key : null
    }

    function uO() {
      SO = null
    }
  },
  44665: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => IO,
      c: () => HO
    });
    var TO = MO(4406);

    function SO(OO, DO) {
      let MO = 0;
      for (const HO in OO.unlocks) {
        var SO;
        (null === (SO = (0, TO.m)(HO)) || void 0 === SO ? void 0 : SO.scope) === DO && MO++
      }
      return MO
    }

    function HO(OO) {
      const {
        creatorSet: DO
      } = OO, MO = [];
      if (DO) {
        const {
          scope: HO,
          name: IO
        } = DO.game, uO = DO.achievements.map((DO => {
          const MO = (0, TO.g)(HO, DO.id),
            SO = Object.hasOwn(OO.unlocks, MO) ? OO.unlocks[MO] : null,
            IO = Object.hasOwn(OO.counters, MO) ? OO.counters[MO] : 0;
          return {
            key: MO,
            scope: HO,
            id: DO.id,
            title: DO.title,
            description: DO.description,
            unlockedAt: SO,
            progress: null === SO && void 0 !== DO.target ? {
              value: Math.min(IO, DO.target),
              target: DO.target
            } : null
          }
        }));
        MO.push({
          scope: HO,
          name: IO,
          current: !0,
          unlocked: SO(OO, HO),
          total: uO.length,
          achievements: [...uO.filter((OO => null !== OO.unlockedAt)), ...uO.filter((OO => null === OO.unlockedAt))]
        })
      }
      for (const TO of OO.creatorGames) TO.scope !== (null === DO || void 0 === DO ? void 0 : DO.game.scope) && MO.push({
        scope: TO.scope,
        name: TO.name,
        current: !1,
        unlocked: SO(OO, TO.scope),
        total: null,
        achievements: []
      });
      return MO
    }

    function IO(OO, DO) {
      const MO = (0, TO.m)(DO);
      if (!MO || !(0, TO.j)(MO.scope)) return null;
      const [SO] = HO(OO), IO = null !== SO && void 0 !== SO && SO.current && SO.scope === MO.scope ? SO.achievements.find((OO => OO.key === DO)) : void 0;
      return IO ? {
        ...IO,
        gameName: SO.name
      } : null
    }
  },
  39102: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO
    });
    const TO = 10
  },
  44287: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);