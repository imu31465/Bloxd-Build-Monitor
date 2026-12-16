export const id = 300;
export const ids = [298, 300];
export const modules = {
  45082: (II, JI, iI) => {
    iI.d(JI, {
      e: () => DI,
      h: () => eI
    });
    iI(45089);
    var pI = iI(66),
      rI = iI(1427),
      mI = iI.n(rI),
      EI = iI(1566),
      gI = iI(1639),
      wI = iI(38350),
      MI = iI(45066),
      uI = iI(42071),
      xI = iI(45091),
      kI = iI(1453);

    function eI() {
      const {
        t: II
      } = (0, EI.D)();
      return (0, kI.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: II("achievements:unverifiedHint"),
        children: II("achievements:unverified")
      })
    }

    function PI(II) {
      let {
        snapshot: JI
      } = II;
      const {
        t: iI,
        selectedLanguage: pI
      } = (0, EI.D)(), rI = pI.code, gI = (0, xI.c)(JI);
      return (0, kI.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, kI.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === gI.length ? iI("achievements:creatorGamesEmpty") : iI((0, uI.S)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), gI.map((II => (0, kI.jsxs)("section", {
          className: mI()("AchievementCreatorGame", {
            Current: II.current
          }),
          children: [(0, kI.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, kI.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: II.name
            }), (0, kI.jsx)(eI, {}), (0, kI.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === II.total ? iI("achievements:creatorUnlockedCount", {
                count: II.unlocked.toLocaleString(rI)
              }) : iI("achievements:unlockedCount", {
                unlocked: II.unlocked.toLocaleString(rI),
                total: II.total.toLocaleString(rI)
              })
            })]
          }), II.achievements.map((II => (0, kI.jsx)(LI, {
            view: II
          }, II.key)))]
        }, II.scope)))]
      })
    }
    const DI = (0, pI.memo)((function(II) {
      let {
        snapshot: JI
      } = II;
      const {
        t: iI
      } = (0, EI.D)();
      return 0 === (0, xI.c)(JI).length ? null : (0, kI.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, kI.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: iI("achievements:creatorGames")
        }), (0, kI.jsx)(PI, {
          snapshot: JI
        })]
      })
    }));

    function LI(II) {
      let {
        view: JI
      } = II;
      const {
        t: iI,
        selectedLanguage: pI
      } = (0, EI.D)(), rI = null === JI.unlockedAt;
      return (0, kI.jsxs)(gI.d, {
        level: 2,
        surface: rI ? "panel" : "card",
        className: mI()("AchievementRow", {
          Locked: rI
        }),
        children: [(0, kI.jsx)(wI.b, {
          className: "AchievementRowIcon",
          scope: JI.scope,
          id: JI.id,
          locked: rI
        }), (0, kI.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, kI.jsx)("span", {
            className: "AchievementRowTitle",
            children: JI.title
          }), (0, kI.jsx)("span", {
            className: "AchievementRowDescription",
            children: JI.description
          }), (0, kI.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [JI.progress && (0, kI.jsx)(MI.e, {
              value: JI.progress.value,
              target: JI.progress.target
            }), null !== JI.unlockedAt && (0, kI.jsx)("span", {
              children: iI("achievements:unlockedOn", {
                date: (0, uI.b)(pI.code, JI.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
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
  56124: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => TI
    });
    var pI = iI(66),
      rI = iI(453),
      mI = iI(12),
      EI = iI(1429),
      gI = iI(1441),
      wI = iI(44965),
      MI = iI(2253),
      uI = iI(44968);

    function xI(II) {
      switch (II.kind) {
        case "unlock":
          return [II.event.key];
        case "moreUnlocks":
          return II.events.map((II => II.key));
        case "backfill":
          return II.backfill.keys;
        case "claimed":
          return II.claimed.keys
      }
    }

    function kI(II, JI) {
      return "moreUnlocks" === II.kind && "moreUnlocks" === JI.kind ? {
        kind: "moreUnlocks",
        events: [...II.events, ...JI.events]
      } : "claimed" === II.kind && "claimed" === JI.kind ? {
        kind: "claimed",
        claimed: (0, uI.f)(II.claimed, JI.claimed)
      } : null
    }
    var eI = iI(2274),
      PI = (iI(42060), iI(1427)),
      DI = iI.n(PI),
      LI = iI(139),
      XI = iI(4566),
      HI = iI(38357),
      qI = iI(4572),
      hI = iI(1566),
      ZI = iI(3087),
      KI = iI(3093),
      yI = iI(45008),
      cI = iI(45132),
      nI = iI(45082),
      CI = iI(38350),
      FI = iI(45045),
      NI = iI(42071),
      AI = iI(45091),
      VI = iI(4109),
      bI = iI(1453);

    function WI(II, JI) {
      var iI;
      const pI = null !== (iI = (0, LI.b)(JI.companions, II)) && void 0 !== iI ? iI : null,
        rI = (0, AI.b)(JI, II);
      if (rI) {
        const {
          scope: JI,
          id: iI,
          title: mI,
          description: EI,
          gameName: gI
        } = rI;
        return {
          key: II,
          scope: JI,
          id: iI,
          title: mI,
          description: EI,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: gI,
          companion: pI
        }
      }
      const mI = (0, XI.j)(II),
        EI = HI.d.getDefinition(II);
      return mI && EI ? {
        key: II,
        scope: mI.scope,
        id: mI.name,
        title: EI.title,
        description: EI.description,
        difficulty: (0, qI.P)(EI),
        claimXp: (0, qI.ib)(EI),
        reward: HI.d.getReward(II),
        creatorGameName: null,
        companion: pI
      } : (console.warn(`No achievement ${II} to announce`), null)
    }

    function GI(II) {
      return II.reduce(((II, JI) => qI.g.indexOf(JI.difficulty) > qI.g.indexOf(II.difficulty) ? JI : II))
    }

    function jI(II) {
      return II.filter((II => null !== II && "" !== II)).join(" \xb7 ")
    }

    function oI(II, JI, iI, pI, rI, mI) {
      const EI = pI.length.toLocaleString(JI);
      if ("claimed" === iI.kind) {
        const rI = jI((0, NI.Q)(II, JI, iI.claimed.xp, iI.claimed.rewards)),
          mI = "" === rI ? null : rI;
        return 1 === pI.length ? {
          name: pI[0].title,
          happened: II("achievements:toastClaimedOne"),
          gains: mI,
          description: null
        } : {
          name: II("achievements:toastClaimedMany", {
            count: EI
          }),
          happened: null,
          gains: mI,
          description: null
        }
      }
      const gI = function(II, JI, iI, pI) {
          const rI = iI.filter((II => pI.unclaimed.includes(II.key)));
          let mI = 0;
          for (const MI of rI) mI += MI.claimXp;
          const EI = II => pI.rewardScopes.includes(II.scope),
            [gI] = rI;
          if (1 === rI.length && gI.reward && !EI(gI)) return (0, NI.L)(II, JI, mI, [gI.reward], gI.scope);
          const wI = (0, uI.i)(rI.map((II => EI(II) ? II.reward : null)));
          return (0, NI.L)(II, JI, mI, wI, null)
        }(II, JI, pI, rI),
        wI = mI && null !== gI ? II("achievements:toastToClaim", {
          what: gI
        }) : gI;
      if ("backfill" === iI.kind) return {
        name: (0, NI.I)(II, JI, iI.backfill.scope, iI.backfill.keys),
        happened: null,
        gains: wI,
        description: null
      };
      if ("unlock" === iI.kind || 1 === pI.length) {
        const [JI] = pI;
        if (null !== JI.creatorGameName) return {
          name: JI.title,
          happened: (0, bI.jsxs)(bI.Fragment, {
            children: [(0, bI.jsx)(nI.h, {}), jI([II("achievements:toastCreator"), JI.creatorGameName])]
          }),
          gains: null,
          description: JI.description
        };
        const iI = null === JI.companion ? II("achievements:toastUnlocked") : II("achievements:toastUnlockedWith", {
          name: JI.companion
        });
        return {
          name: JI.title,
          happened: (0, bI.jsxs)(bI.Fragment, {
            children: [(0, bI.jsx)(FI.e, {
              difficulty: JI.difficulty,
              labelShown: !1
            }), iI]
          }),
          gains: wI,
          description: `${(0,NI.A)(II,JI.scope)} \xb7 ${JI.description}`
        }
      }
      return {
        name: II("achievements:toastMoreUnlocked", {
          count: EI
        }),
        happened: null,
        gains: wI,
        description: null
      }
    }

    function fI(II, JI) {
      return "claimed" !== II.kind && xI(II).some((II => JI.claimable.includes(II)))
    }

    function sI(II) {
      const JI = function(II, JI) {
        const iI = xI(II).flatMap((II => {
          var iI;
          return JI.claimable.includes(II) && null !== (iI = WI(II, JI)) && void 0 !== iI ? iI : []
        }));
        return iI.length > 0 ? GI(iI).key : null
      }(II, wI.achievementClientState.getSnapshot());
      null !== JI && (0, cI.i)(JI), EI.b.openPage(rI.A)
    }
    var tI = iI(4548);
    (0, eI.i)({
      View: function(II) {
        let {
          toastKey: JI,
          card: iI,
          showKeys: rI,
          hide: mI
        } = II;
        const {
          t: EI,
          selectedLanguage: gI
        } = (0, hI.D)(), wI = (0, yI.f)(), uI = fI(iI, wI);
        (0, pI.useEffect)((() => {
          rI && uI && MI.k.noteActionShown(JI, KI.J)
        }), [JI, iI, rI, uI]);
        const kI = xI(iI).flatMap((II => {
          var JI;
          return null !== (JI = WI(II, wI)) && void 0 !== JI ? JI : []
        }));
        if (0 === kI.length) return null;
        const eI = GI(kI),
          {
            name: PI,
            happened: LI,
            gains: XI,
            description: HI
          } = oI(EI, gI.code, iI, kI, wI, uI);
        return (0, bI.jsxs)(VI.c, {
          className: DI()("NotificationToastNamed AchievementNotificationToast", (0, FI.h)(eI.difficulty)),
          children: [(0, bI.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, bI.jsx)(CI.b, {
              className: "AchievementNotificationToastIcon",
              scope: eI.scope,
              id: eI.id,
              locked: !1
            })
          }), (0, bI.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== HI && void 0 !== HI ? HI : void 0,
            children: [(0, bI.jsx)("div", {
              className: "NotificationToastName",
              children: PI
            }), [{
              line: LI,
              phoneHidden: !1
            }, {
              line: XI,
              phoneHidden: null !== LI
            }].map(((II, JI) => {
              let {
                line: iI,
                phoneHidden: pI
              } = II;
              return iI && (0, bI.jsx)("div", {
                className: DI()("NotificationToastStatus", {
                  AchievementNotificationToastPhoneHidden: pI
                }),
                children: (0, bI.jsx)("span", {
                  children: iI
                })
              }, JI)
            }))]
          }), (0, bI.jsx)(ZI.e, {
            action: uI ? {
              label: EI("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                sI(iI), mI()
              }
            } : null,
            showKeys: rI,
            hide: mI
          })]
        })
      },
      isClaimable: II => fI(II, wI.achievementClientState.getSnapshot()),
      show: sI
    });
    const SI = new class {
      constructor(II) {
        this.options = II, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(II) {
        const JI = [II.onUnlock((II => {
          this.push(II)
        })), II.onBackfill((II => {
          this.pushBackfill(II)
        })), II.onClaimed((II => {
          this.pushClaimed(II)
        })), II.subscribe((() => {
          !0 === II.getSnapshot().hidden && this.clear()
        })), MI.k.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const II of JI) II();
          this.clear()
        }
      }
      setHeld(II) {
        this.isHeld = II, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((II => "claimed" === II.kind)), MI.k.hideAchievements((II => "claimed" !== II.kind))
      }
      push(II) {
        this.pending.push(II), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(II) {
        !this.options.isAchievementsMenuOpen() && II.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: II
        })
      }
      pushClaimed(II) {
        II.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: II
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], MI.k.hideAchievements((() => !0))
      }
      flush() {
        const II = this.pending.filter((II => {
          var JI, iI, pI;
          return this.options.isAnnounceable(II.key) && (null === (JI = null === (iI = (pI = this.options).announcesUnlock) || void 0 === iI ? void 0 : iI.call(pI, II.key)) || void 0 === JI || JI)
        }));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const JI of II) {
            const II = this.getCards(),
              iI = II.filter((II => "unlock" === II.kind)).length < 3 && !II.some((II => "moreUnlocks" === II.kind));
            this.enqueue(iI ? {
              kind: "unlock",
              event: JI
            } : {
              kind: "moreUnlocks",
              events: [JI]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return MI.k.getToasts().flatMap((II => "achievement" === II.kind ? [II.card] : []))
      }
      enqueue(II) {
        for (const [JI, iI] of this.waiting.entries()) {
          const pI = kI(iI, II);
          if (pI) return void(this.waiting[JI] = pI)
        }
        this.waiting.push(II), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((II => !MI.k.joinAchievement((JI => kI(JI, II))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && MI.k.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [II, ...JI] = this.waiting;
            this.waiting = JI, MI.k.showAchievement("moreUnlocks" === II.kind && 1 === II.events.length ? {
              kind: "unlock",
              event: II.events[0]
            } : II)
          }
      }
    }({
      isAchievementsMenuOpen: () => (0, gI.h)(EI.b.stack(), rI.A),
      isAnnounceable: II => null !== WI(II, wI.achievementClientState.getSnapshot()),
      announcesUnlock: tI.f,
      getShownLimit: () => mI.d.get("isTouchScreen") ? 2 : 3
    });

    function TI() {
      const {
        loadingOverlayVisible: II,
        menuStack: JI
      } = (0, mI.o)(["loadingOverlayVisible", "menuStack"]), iI = (0, gI.h)(JI, rI.A);
      return (0, pI.useEffect)((() => {
        SI.setHeld(II || iI)
      }), [II, iI]), (0, pI.useEffect)((() => SI.attach(wI.achievementClientState)), []), (0, pI.useEffect)((() => {
        iI && SI.achievementsMenuOpened()
      }), [iI]), null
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
  45132: (II, JI, iI) => {
    iI.d(JI, {
      d: () => gI,
      g: () => EI,
      i: () => mI
    });
    const pI = 5e3;
    let rI = null;

    function mI(II) {
      rI = {
        key: II,
        atMs: performance.now()
      }
    }

    function EI() {
      return rI && performance.now() - rI.atMs < pI ? rI.key : null
    }

    function gI() {
      rI = null
    }
  },
  45091: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI,
      c: () => mI
    });
    var pI = iI(4566);

    function rI(II, JI) {
      let iI = 0;
      for (const mI in II.unlocks) {
        var rI;
        (null === (rI = (0, pI.j)(mI)) || void 0 === rI ? void 0 : rI.scope) === JI && iI++
      }
      return iI
    }

    function mI(II) {
      const {
        creatorSet: JI
      } = II, iI = [];
      if (JI) {
        const {
          scope: mI,
          name: EI
        } = JI.game, gI = JI.achievements.map((JI => {
          const iI = (0, pI.e)(mI, JI.id),
            rI = Object.hasOwn(II.unlocks, iI) ? II.unlocks[iI] : null,
            EI = Object.hasOwn(II.counters, iI) ? II.counters[iI] : 0;
          return {
            key: iI,
            scope: mI,
            id: JI.id,
            title: JI.title,
            description: JI.description,
            unlockedAt: rI,
            progress: null === rI && void 0 !== JI.target ? {
              value: Math.min(EI, JI.target),
              target: JI.target
            } : null
          }
        }));
        iI.push({
          scope: mI,
          name: EI,
          current: !0,
          unlocked: rI(II, mI),
          total: gI.length,
          achievements: [...gI.filter((II => null !== II.unlockedAt)), ...gI.filter((II => null === II.unlockedAt))]
        })
      }
      for (const pI of II.creatorGames) pI.scope !== (null === JI || void 0 === JI ? void 0 : JI.game.scope) && iI.push({
        scope: pI.scope,
        name: pI.name,
        current: !1,
        unlocked: rI(II, pI.scope),
        total: null,
        achievements: []
      });
      return iI
    }

    function EI(II, JI) {
      const iI = (0, pI.j)(JI);
      if (!iI || !(0, pI.i)(iI.scope)) return null;
      const [rI] = mI(II), EI = null !== rI && void 0 !== rI && rI.current && rI.scope === iI.scope ? rI.achievements.find((II => II.key === JI)) : void 0;
      return EI ? {
        ...EI,
        gameName: rI.name
      } : null
    }
  },
  39331: (II, JI, iI) => {
    iI.d(JI, {
      d: () => pI
    });
    const pI = 10
  },
  45089: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);