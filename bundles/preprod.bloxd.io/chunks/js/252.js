export const id = 252;
export const ids = [250, 252];
export const modules = {
  44609: (II, RI, sI) => {
    sI.d(RI, {
      c: () => zI,
      e: () => AI
    });
    sI(44618);
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(1468),
      eI = sI(39358),
      gI = sI(44587),
      MI = sI(39373),
      OI = sI(44622),
      lI = sI(1575);

    function AI() {
      const {
        t: II
      } = (0, TI.H)();
      return (0, lI.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: II("achievements:unverifiedHint"),
        children: II("achievements:unverified")
      })
    }

    function cI(II) {
      let {
        snapshot: RI
      } = II;
      const {
        t: sI,
        selectedLanguage: WI
      } = (0, TI.H)(), eI = WI.code, gI = (0, OI.e)(RI);
      return (0, lI.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, lI.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === gI.length ? sI("achievements:creatorGamesEmpty") : sI("achievements:creatorGamesNotice")
        }), gI.map((II => (0, lI.jsxs)("section", {
          className: QI()("AchievementCreatorGame", {
            Current: II.current
          }),
          children: [(0, lI.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, lI.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: II.name
            }), (0, lI.jsx)(AI, {}), (0, lI.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === II.total ? sI("achievements:creatorUnlockedCount", {
                count: II.unlocked.toLocaleString(eI)
              }) : sI("achievements:unlockedCount", {
                unlocked: II.unlocked.toLocaleString(eI),
                total: II.total.toLocaleString(eI)
              })
            })]
          }), II.achievements.map((II => (0, lI.jsx)(JI, {
            view: II
          }, II.key)))]
        }, II.scope)))]
      })
    }

    function zI(II) {
      let {
        snapshot: RI
      } = II;
      const {
        t: sI
      } = (0, TI.H)();
      return 0 === (0, OI.e)(RI).length ? null : (0, lI.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, lI.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: sI("achievements:creatorGames")
        }), (0, lI.jsx)(cI, {
          snapshot: RI
        })]
      })
    }

    function JI(II) {
      let {
        view: RI
      } = II;
      const {
        t: sI,
        selectedLanguage: WI
      } = (0, TI.H)(), OI = null === RI.unlockedAt;
      return (0, lI.jsxs)("div", {
        className: QI()("AchievementRow", {
          Locked: OI
        }),
        children: [(0, lI.jsx)(eI.c, {
          className: "AchievementRowIcon",
          scope: RI.scope,
          id: RI.id,
          locked: OI
        }), (0, lI.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, lI.jsx)("span", {
            className: "AchievementRowTitle",
            children: RI.title
          }), (0, lI.jsx)("span", {
            className: "AchievementRowDescription",
            children: RI.description
          }), (0, lI.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [RI.progress && (0, lI.jsx)(gI.e, {
              value: RI.progress.value,
              target: RI.progress.target
            }), null !== RI.unlockedAt && (0, lI.jsx)("span", {
              children: sI("achievements:unlockedOn", {
                date: (0, MI.b)(WI.code, RI.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44573: (II, RI, sI) => {
    sI.d(RI, {
      d: () => MI,
      g: () => gI
    });
    var WI = sI(39360),
      QI = sI(1468),
      TI = sI(39373),
      eI = sI(1575);

    function gI(II) {
      return `AchievementDifficulty-${II}`
    }

    function MI(II) {
      let {
        difficulty: RI,
        labelShown: sI = !0
      } = II;
      const {
        t: MI
      } = (0, QI.H)(), OI = WI.d.indexOf(RI) + 1;
      return (0, eI.jsxs)("span", {
        className: `AchievementDifficultyPips ${gI(RI)}`,
        children: [(0, eI.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: WI.d.map(((II, RI) => (0, eI.jsx)("span", {
            className: RI < OI ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, II)))
        }), (0, eI.jsx)("span", {
          className: sI ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, TI.h)(MI, RI)
        })]
      })
    }
  },
  44587: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI
    });
    var WI = sI(1368),
      QI = sI.n(WI),
      TI = sI(1468),
      eI = sI(1575);

    function gI(II) {
      let {
        value: RI,
        target: sI,
        compact: WI = !1
      } = II;
      const {
        t: gI,
        selectedLanguage: MI
      } = (0, TI.H)(), OI = gI("achievements:progress", {
        value: RI.toLocaleString(MI.code),
        target: sI.toLocaleString(MI.code)
      });
      return (0, eI.jsxs)("div", {
        className: QI()("AchievementProgress", {
          Compact: WI
        }),
        children: [(0, eI.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": sI,
          "aria-valuenow": RI,
          "aria-valuetext": OI,
          children: (0, eI.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*RI/sI)}%`
            }
          })
        }), (0, eI.jsx)("span", {
          className: "AchievementProgressLabel",
          children: OI
        })]
      })
    }
  },
  56037: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => mI
    });
    var WI = sI(73),
      QI = sI(406),
      TI = sI(30),
      eI = sI(44506),
      gI = sI(2362),
      MI = sI(44513);

    function OI(II) {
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

    function lI(II, RI) {
      return "moreUnlocks" === II.kind && "moreUnlocks" === RI.kind ? {
        kind: "moreUnlocks",
        events: [...II.events, ...RI.events]
      } : "claimed" === II.kind && "claimed" === RI.kind ? {
        kind: "claimed",
        claimed: (0, MI.g)(II.claimed, RI.claimed)
      } : null
    }
    var AI = sI(2371),
      cI = (sI(39347), sI(1368)),
      zI = sI.n(cI),
      JI = sI(252),
      qI = sI(39371),
      XI = sI(39369),
      wI = sI(39360),
      EI = sI(1468),
      kI = sI(2795),
      bI = sI(5637),
      xI = sI(44549),
      SI = sI(44645),
      HI = sI(44609),
      pI = sI(39358),
      vI = sI(44573),
      KI = sI(39373),
      rI = sI(44622),
      dI = sI(1575);

    function jI(II, RI) {
      var sI;
      const WI = null !== (sI = (0, JI.c)(RI.companions, II)) && void 0 !== sI ? sI : null,
        QI = (0, rI.b)(RI, II);
      if (QI) {
        const {
          scope: RI,
          id: sI,
          title: TI,
          description: eI,
          gameName: gI
        } = QI;
        return {
          key: II,
          scope: RI,
          id: sI,
          title: TI,
          description: eI,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: gI,
          companion: WI
        }
      }
      const TI = (0, qI.m)(II),
        eI = XI.i.getDefinition(II);
      return TI && eI ? {
        key: II,
        scope: TI.scope,
        id: TI.name,
        title: eI.title,
        description: eI.description,
        difficulty: (0, wI.L)(eI),
        claimXp: (0, wI.Z)(eI),
        reward: XI.i.getReward(II),
        creatorGameName: null,
        companion: WI
      } : (console.warn(`No achievement ${II} to announce`), null)
    }

    function nI(II) {
      return II.reduce(((II, RI) => wI.d.indexOf(RI.difficulty) > wI.d.indexOf(II.difficulty) ? RI : II))
    }

    function ZI(II) {
      return II.filter((II => null !== II && "" !== II)).join(" \xb7 ")
    }

    function LI(II, RI, sI, WI, QI, TI) {
      const eI = WI.length.toLocaleString(RI);
      if ("claimed" === sI.kind) {
        const QI = ZI((0, KI.H)(II, RI, sI.claimed.xp, sI.claimed.rewards)),
          TI = "" === QI ? null : QI;
        return 1 === WI.length ? {
          name: WI[0].title,
          happened: II("achievements:toastClaimedOne"),
          gains: TI,
          description: null
        } : {
          name: II("achievements:toastClaimedMany", {
            count: eI
          }),
          happened: null,
          gains: TI,
          description: null
        }
      }
      const gI = function(II, RI, sI, WI) {
          const QI = sI.filter((II => WI.unclaimed.includes(II.key)));
          let TI = 0;
          for (const MI of QI) TI += MI.claimXp;
          const eI = II => WI.rewardScopes.includes(II.scope),
            [gI] = QI;
          if (1 === QI.length && gI.reward && !eI(gI)) return (0, KI.J)(II, RI, TI, [gI.reward], gI.scope);
          const OI = (0, MI.j)(QI.map((II => eI(II) ? II.reward : null)));
          return (0, KI.J)(II, RI, TI, OI, null)
        }(II, RI, WI, QI),
        OI = TI && null !== gI ? II("achievements:toastToClaim", {
          what: gI
        }) : gI;
      if ("backfill" === sI.kind) return {
        name: (0, KI.E)(II, RI, sI.backfill.scope, sI.backfill.keys),
        happened: null,
        gains: OI,
        description: null
      };
      if ("unlock" === sI.kind || 1 === WI.length) {
        const [RI] = WI;
        if (null !== RI.creatorGameName) return {
          name: RI.title,
          happened: (0, dI.jsxs)(dI.Fragment, {
            children: [(0, dI.jsx)(HI.e, {}), ZI([II("achievements:toastCreator"), RI.creatorGameName])]
          }),
          gains: null,
          description: RI.description
        };
        const sI = null === RI.companion ? II("achievements:toastUnlocked") : II("achievements:toastUnlockedWith", {
          name: RI.companion
        });
        return {
          name: RI.title,
          happened: (0, dI.jsxs)(dI.Fragment, {
            children: [(0, dI.jsx)(vI.d, {
              difficulty: RI.difficulty,
              labelShown: !1
            }), sI]
          }),
          gains: OI,
          description: `${(0,KI.t)(II,RI.scope)} \xb7 ${RI.description}`
        }
      }
      return {
        name: II("achievements:toastMoreUnlocked", {
          count: eI
        }),
        happened: null,
        gains: OI,
        description: null
      }
    }

    function CI(II, RI) {
      return "claimed" !== II.kind && OI(II).some((II => RI.claimable.includes(II)))
    }

    function FI(II) {
      const RI = function(II, RI) {
        const sI = OI(II).flatMap((II => {
          var sI;
          return RI.claimable.includes(II) && null !== (sI = jI(II, RI)) && void 0 !== sI ? sI : []
        }));
        return sI.length > 0 ? nI(sI).key : null
      }(II, eI.achievementClientState.getSnapshot());
      null !== RI && (0, SI.h)(RI), TI.b.set({
        openEverythingMenuName: QI.B
      })
    }(0, AI.j)({
      View: function(II) {
        let {
          toastKey: RI,
          card: sI,
          showKeys: QI,
          hide: TI
        } = II;
        const {
          t: eI,
          selectedLanguage: MI
        } = (0, EI.H)(), lI = (0, xI.f)(), AI = CI(sI, lI);
        (0, WI.useEffect)((() => {
          QI && AI && gI.d.noteActionShown(RI, bI.C)
        }), [RI, sI, QI, AI]);
        const cI = OI(sI).flatMap((II => {
          var RI;
          return null !== (RI = jI(II, lI)) && void 0 !== RI ? RI : []
        }));
        if (0 === cI.length) return null;
        const JI = nI(cI),
          {
            name: qI,
            happened: XI,
            gains: wI,
            description: SI
          } = LI(eI, MI.code, sI, cI, lI, AI);
        return (0, dI.jsxs)("div", {
          className: zI()("NotificationToast NotificationToastNamed AchievementNotificationToast", (0, vI.g)(JI.difficulty)),
          children: [(0, dI.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, dI.jsx)(pI.c, {
              className: "AchievementNotificationToastIcon",
              scope: JI.scope,
              id: JI.id,
              locked: !1
            })
          }), (0, dI.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== SI && void 0 !== SI ? SI : void 0,
            children: [(0, dI.jsx)("div", {
              className: "NotificationToastName",
              children: qI
            }), [XI, wI].map(((II, RI) => II && (0, dI.jsx)("div", {
              className: "NotificationToastStatus",
              children: (0, dI.jsx)("span", {
                children: II
              })
            }, RI)))]
          }), (0, dI.jsx)(kI.b, {
            action: AI ? {
              label: eI("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                FI(sI), TI()
              }
            } : null,
            showKeys: QI,
            hide: TI
          })]
        })
      },
      isClaimable: II => CI(II, eI.achievementClientState.getSnapshot()),
      show: FI
    });
    const iI = new class {
      constructor(II) {
        this.options = II, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(II) {
        const RI = [II.onUnlock((II => {
          this.push(II)
        })), II.onBackfill((II => {
          this.pushBackfill(II)
        })), II.onClaimed((II => {
          this.pushClaimed(II)
        })), II.subscribe((() => {
          !0 === II.getSnapshot().hidden && this.clear()
        })), gI.d.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const II of RI) II();
          this.clear()
        }
      }
      setHeld(II) {
        this.isHeld = II, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((II => "claimed" === II.kind)), gI.d.hideAchievements((II => "claimed" !== II.kind))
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
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], gI.d.hideAchievements((() => !0))
      }
      flush() {
        const II = this.pending.filter((II => this.options.isAnnounceable(II.key)));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const RI of II) {
            const II = this.getCards(),
              sI = II.filter((II => "unlock" === II.kind)).length < 3 && !II.some((II => "moreUnlocks" === II.kind));
            this.enqueue(sI ? {
              kind: "unlock",
              event: RI
            } : {
              kind: "moreUnlocks",
              events: [RI]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return gI.d.getToasts().flatMap((II => "achievement" === II.kind ? [II.card] : []))
      }
      enqueue(II) {
        for (const [RI, sI] of this.waiting.entries()) {
          const WI = lI(sI, II);
          if (WI) return void(this.waiting[RI] = WI)
        }
        this.waiting.push(II), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((II => !gI.d.joinAchievement((RI => lI(RI, II))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && gI.d.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [II, ...RI] = this.waiting;
            this.waiting = RI, gI.d.showAchievement("moreUnlocks" === II.kind && 1 === II.events.length ? {
              kind: "unlock",
              event: II.events[0]
            } : II)
          }
      }
    }({
      isAchievementsMenuOpen: () => TI.b.get("openEverythingMenuName") === QI.B,
      isAnnounceable: II => null !== jI(II, eI.achievementClientState.getSnapshot()),
      getShownLimit: () => TI.b.get("isTouchScreen") ? 2 : 3
    });

    function mI() {
      const {
        openEverythingMenuName: II,
        loadingOverlayVisible: RI
      } = (0, TI.n)(["openEverythingMenuName", "loadingOverlayVisible"]), sI = II === QI.B;
      return (0, WI.useEffect)((() => {
        iI.setHeld(RI || sI)
      }), [RI, sI]), (0, WI.useEffect)((() => iI.attach(eI.achievementClientState)), []), (0, WI.useEffect)((() => {
        sI && iI.achievementsMenuOpened()
      }), [sI]), null
    }
  },
  44549: (II, RI, sI) => {
    sI.d(RI, {
      c: () => AI,
      f: () => OI,
      i: () => zI
    });
    var WI = sI(73),
      QI = sI(44506);

    function TI(II) {
      let {
        achRarities: RI
      } = II;
      return new Map(Object.entries(RI).map((II => {
        let [RI, {
          achPercent: sI,
          achTier: WI
        }] = II;
        return [RI, {
          percent: sI,
          tier: WI
        }]
      })))
    }
    var eI = sI(1895),
      gI = sI(1394),
      MI = sI(30);

    function OI() {
      const [II, RI] = (0, WI.useState)((() => QI.achievementClientState.getSnapshot()));
      return (0, WI.useEffect)((() => (RI(QI.achievementClientState.getSnapshot()), QI.achievementClientState.subscribe((() => {
        RI(QI.achievementClientState.getSnapshot())
      })))), []), II
    }
    const lI = new class {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = II, this.now = RI, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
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
          this.mocked || this.set(TI(II))
        }), (II => {
          console.error("Failed to load achievement rarities", II)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(II) {
        this.mocked = !0, this.set(TI(II))
      }
      set(II) {
        this.rarities = II;
        for (const RI of this.listeners) RI()
      }
    }((async () => eI.c.makeSocialApiRequest("/social/get-achievement-rarity", await gI.userContextManager.getCurrentUserContext())));

    function AI() {
      const [II, RI] = (0, WI.useState)((() => lI.get()));
      return (0, WI.useEffect)((() => (lI.load(), RI(lI.get()), lI.subscribe((() => {
        RI(lI.get())
      })))), []), II
    }
    const cI = (0, WI.createContext)(null);

    function zI() {
      const II = (0, WI.useContext)(cI),
        {
          gameState: RI
        } = (0, MI.n)(["gameState"]),
        {
          hasRecord: sI
        } = OI();
      return null !== II && void 0 !== II ? II : "inGame" === RI && sI
    }
  },
  44645: (II, RI, sI) => {
    sI.d(RI, {
      d: () => gI,
      e: () => eI,
      h: () => TI
    });
    const WI = 5e3;
    let QI = null;

    function TI(II) {
      QI = {
        key: II,
        atMs: performance.now()
      }
    }

    function eI() {
      return QI && performance.now() - QI.atMs < WI ? QI.key : null
    }

    function gI() {
      QI = null
    }
  },
  44622: (II, RI, sI) => {
    sI.d(RI, {
      b: () => eI,
      e: () => TI
    });
    var WI = sI(39371);

    function QI(II, RI) {
      let sI = 0;
      for (const TI in II.unlocks) {
        var QI;
        (null === (QI = (0, WI.m)(TI)) || void 0 === QI ? void 0 : QI.scope) === RI && sI++
      }
      return sI
    }

    function TI(II) {
      const {
        creatorSet: RI
      } = II, sI = [];
      if (RI) {
        const {
          scope: TI,
          name: eI
        } = RI.game, gI = RI.achievements.map((RI => {
          const sI = (0, WI.g)(TI, RI.id),
            QI = Object.hasOwn(II.unlocks, sI) ? II.unlocks[sI] : null,
            eI = Object.hasOwn(II.counters, sI) ? II.counters[sI] : 0;
          return {
            key: sI,
            scope: TI,
            id: RI.id,
            title: RI.title,
            description: RI.description,
            unlockedAt: QI,
            progress: null === QI && void 0 !== RI.target ? {
              value: Math.min(eI, RI.target),
              target: RI.target
            } : null
          }
        }));
        sI.push({
          scope: TI,
          name: eI,
          current: !0,
          unlocked: QI(II, TI),
          total: gI.length,
          achievements: [...gI.filter((II => null !== II.unlockedAt)), ...gI.filter((II => null === II.unlockedAt))]
        })
      }
      for (const WI of II.creatorGames) WI.scope !== (null === RI || void 0 === RI ? void 0 : RI.game.scope) && sI.push({
        scope: WI.scope,
        name: WI.name,
        current: !1,
        unlocked: QI(II, WI.scope),
        total: null,
        achievements: []
      });
      return sI
    }

    function eI(II, RI) {
      const sI = (0, WI.m)(RI);
      if (!sI || !(0, WI.i)(sI.scope)) return null;
      const [QI] = TI(II), eI = null !== QI && void 0 !== QI && QI.current && QI.scope === sI.scope ? QI.achievements.find((II => II.key === RI)) : void 0;
      return eI ? {
        ...eI,
        gameName: QI.name
      } : null
    }
  },
  36703: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    const WI = 10
  },
  44618: () => {}
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);