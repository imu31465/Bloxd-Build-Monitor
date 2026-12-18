export const id = 306;
export const ids = [303, 306];
export const modules = {
  44544: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => he,
      d: () => Le
    });
    Ne(44164);
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(1535),
      te = Ne(1623),
      le = Ne(38421),
      se = Ne(44157),
      Qe = Ne(41614),
      xe = Ne(44549),
      Re = Ne(1411);

    function Le() {
      const {
        t: ee
      } = (0, Ye.D)();
      return (0, Re.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: ee("achievements:unverifiedHint"),
        children: ee("achievements:unverified")
      })
    }

    function me(ee) {
      let {
        snapshot: Pe
      } = ee;
      const {
        t: Ne,
        selectedLanguage: Me
      } = (0, Ye.D)(), qe = Me.code, te = (0, xe.f)(Pe);
      return (0, Re.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, Re.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === te.length ? Ne("achievements:creatorGamesEmpty") : Ne((0, Qe.S)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), te.map((ee => (0, Re.jsxs)("section", {
          className: ye()("AchievementCreatorGame", {
            Current: ee.current
          }),
          children: [(0, Re.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, Re.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: ee.name
            }), (0, Re.jsx)(Le, {}), (0, Re.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === ee.total ? Ne("achievements:creatorUnlockedCount", {
                count: ee.unlocked.toLocaleString(qe)
              }) : Ne("achievements:unlockedCount", {
                unlocked: ee.unlocked.toLocaleString(qe),
                total: ee.total.toLocaleString(qe)
              })
            })]
          }), ee.achievements.map((ee => (0, Re.jsx)(ue, {
            view: ee
          }, ee.key)))]
        }, ee.scope)))]
      })
    }
    const he = (0, Me.memo)((function(ee) {
      let {
        snapshot: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Ye.D)();
      return 0 === (0, xe.f)(Pe).length ? null : (0, Re.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, Re.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: Ne("achievements:creatorGames")
        }), (0, Re.jsx)(me, {
          snapshot: Pe
        })]
      })
    }));

    function ue(ee) {
      let {
        view: Pe
      } = ee;
      const {
        t: Ne,
        selectedLanguage: Me
      } = (0, Ye.D)(), qe = null === Pe.unlockedAt;
      return (0, Re.jsxs)(te.e, {
        level: 2,
        surface: qe ? "panel" : "card",
        className: ye()("AchievementRow", {
          Locked: qe
        }),
        children: [(0, Re.jsx)(le.e, {
          className: "AchievementRowIcon",
          scope: Pe.scope,
          id: Pe.id,
          locked: qe
        }), (0, Re.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Re.jsx)("span", {
            className: "AchievementRowTitle",
            children: Pe.title
          }), (0, Re.jsx)("span", {
            className: "AchievementRowDescription",
            children: Pe.description
          }), (0, Re.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Pe.progress && (0, Re.jsx)(se.b, {
              value: Pe.progress.value,
              target: Pe.progress.target
            }), null !== Pe.unlockedAt && (0, Re.jsx)("span", {
              children: Ne("achievements:unlockedOn", {
                date: (0, Qe.d)(Me.code, Pe.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44173: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => le,
      d: () => te
    });
    var Me = Ne(4456),
      qe = Ne(1535),
      ye = Ne(41614),
      Ye = Ne(1411);

    function te(ee) {
      return `AchievementDifficulty-${ee}`
    }

    function le(ee) {
      let {
        difficulty: Pe,
        labelShown: Ne = !0
      } = ee;
      const {
        t: le
      } = (0, qe.D)(), se = Me.g.indexOf(Pe) + 1;
      return (0, Ye.jsxs)("span", {
        className: `AchievementDifficultyPips ${te(Pe)}`,
        children: [(0, Ye.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: Me.g.map(((ee, Pe) => (0, Ye.jsx)("span", {
            className: Pe < se ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, ee)))
        }), (0, Ye.jsx)("span", {
          className: Ne ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, ye.j)(le, Pe)
        })]
      })
    }
  },
  44157: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(1535),
      Ye = Ne(1411);

    function te(ee) {
      let {
        value: Pe,
        target: Ne,
        compact: Me = !1
      } = ee;
      const {
        t: te,
        selectedLanguage: le
      } = (0, ye.D)(), se = te("achievements:progress", {
        value: Pe.toLocaleString(le.code),
        target: Ne.toLocaleString(le.code)
      });
      return (0, Ye.jsxs)("div", {
        className: qe()("AchievementProgress", {
          Compact: Me
        }),
        children: [(0, Ye.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Ne,
          "aria-valuenow": Pe,
          "aria-valuetext": se,
          children: (0, Ye.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*Pe/Ne)}%`
            }
          })
        }), (0, Ye.jsx)("span", {
          className: "AchievementProgressLabel",
          children: se
        })]
      })
    }
  },
  55042: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => ge
    });
    var Me = Ne(64),
      qe = Ne(449),
      ye = Ne(23),
      Ye = Ne(1381),
      te = Ne(1389),
      le = Ne(44136),
      se = Ne(2225),
      Qe = Ne(44139);

    function xe(ee) {
      switch (ee.kind) {
        case "unlock":
          return [ee.event.key];
        case "moreUnlocks":
          return ee.events.map((ee => ee.key));
        case "backfill":
          return ee.backfill.keys;
        case "claimed":
          return ee.claimed.keys
      }
    }

    function Re(ee, Pe) {
      return "moreUnlocks" === ee.kind && "moreUnlocks" === Pe.kind ? {
        kind: "moreUnlocks",
        events: [...ee.events, ...Pe.events]
      } : "claimed" === ee.kind && "claimed" === Pe.kind ? {
        kind: "claimed",
        claimed: (0, Qe.g)(ee.claimed, Pe.claimed)
      } : null
    }
    var Le = Ne(2246),
      me = (Ne(41603), Ne(1373)),
      he = Ne.n(me),
      ue = Ne(141),
      He = Ne(4450),
      Xe = Ne(38434),
      de = Ne(4456),
      Ve = Ne(1535),
      Fe = Ne(3083),
      Se = Ne(3087),
      Ze = Ne(44133),
      je = Ne(44570),
      Ke = Ne(44544),
      ze = Ne(38421),
      We = Ne(44173),
      ke = Ne(41614),
      De = Ne(44549),
      Je = Ne(4030),
      ve = Ne(1411);

    function pe(ee, Pe) {
      var Ne;
      const Me = null !== (Ne = (0, ue.e)(Pe.companions, ee)) && void 0 !== Ne ? Ne : null,
        qe = (0, De.b)(Pe, ee);
      if (qe) {
        const {
          scope: Pe,
          id: Ne,
          title: ye,
          description: Ye,
          gameName: te
        } = qe;
        return {
          key: ee,
          scope: Pe,
          id: Ne,
          title: ye,
          description: Ye,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: te,
          companion: Me
        }
      }
      const ye = (0, He.j)(ee),
        Ye = Xe.c.getDefinition(ee);
      return ye && Ye ? {
        key: ee,
        scope: ye.scope,
        id: ye.name,
        title: Ye.title,
        description: Ye.description,
        difficulty: (0, de.Q)(Ye),
        claimXp: (0, de.jb)(Ye),
        reward: Xe.c.getReward(ee),
        creatorGameName: null,
        companion: Me
      } : (console.warn(`No achievement ${ee} to announce`), null)
    }

    function Ae(ee) {
      return ee.reduce(((ee, Pe) => de.g.indexOf(Pe.difficulty) > de.g.indexOf(ee.difficulty) ? Pe : ee))
    }

    function ne(ee) {
      return ee.filter((ee => null !== ee && "" !== ee)).join(" \xb7 ")
    }

    function Ue(ee, Pe, Ne, Me, qe, ye) {
      const Ye = Me.length.toLocaleString(Pe);
      if ("claimed" === Ne.kind) {
        const qe = ne((0, ke.P)(ee, Pe, Ne.claimed.xp, Ne.claimed.rewards)),
          ye = "" === qe ? null : qe;
        return 1 === Me.length ? {
          name: Me[0].title,
          happened: ee("achievements:toastClaimedOne"),
          gains: ye,
          description: null
        } : {
          name: ee("achievements:toastClaimedMany", {
            count: Ye
          }),
          happened: null,
          gains: ye,
          description: null
        }
      }
      const te = function(ee, Pe, Ne, Me) {
          const qe = Ne.filter((ee => Me.unclaimed.includes(ee.key)));
          let ye = 0;
          for (const se of qe) ye += se.claimXp;
          const Ye = ee => Me.rewardScopes.includes(ee.scope),
            [te] = qe;
          if (1 === qe.length && te.reward && !Ye(te)) return (0, ke.L)(ee, Pe, ye, [te.reward], te.scope);
          const le = (0, Qe.j)(qe.map((ee => Ye(ee) ? ee.reward : null)));
          return (0, ke.L)(ee, Pe, ye, le, null)
        }(ee, Pe, Me, qe),
        le = ye && null !== te ? ee("achievements:toastToClaim", {
          what: te
        }) : te;
      if ("backfill" === Ne.kind) return {
        name: (0, ke.I)(ee, Pe, Ne.backfill.scope, Ne.backfill.keys),
        happened: null,
        gains: le,
        description: null
      };
      if ("unlock" === Ne.kind || 1 === Me.length) {
        const [Pe] = Me;
        if (null !== Pe.creatorGameName) return {
          name: Pe.title,
          happened: (0, ve.jsxs)(ve.Fragment, {
            children: [(0, ve.jsx)(Ke.d, {}), ne([ee("achievements:toastCreator"), Pe.creatorGameName])]
          }),
          gains: null,
          description: Pe.description
        };
        const Ne = null === Pe.companion ? ee("achievements:toastUnlocked") : ee("achievements:toastUnlockedWith", {
          name: Pe.companion
        });
        return {
          name: Pe.title,
          happened: (0, ve.jsxs)(ve.Fragment, {
            children: [(0, ve.jsx)(We.b, {
              difficulty: Pe.difficulty,
              labelShown: !1
            }), Ne]
          }),
          gains: le,
          description: `${(0,ke.w)(ee,Pe.scope)} \xb7 ${Pe.description}`
        }
      }
      return {
        name: ee("achievements:toastMoreUnlocked", {
          count: Ye
        }),
        happened: null,
        gains: le,
        description: null
      }
    }

    function we(ee, Pe) {
      return "claimed" !== ee.kind && xe(ee).some((ee => Pe.claimable.includes(ee)))
    }

    function Ee(ee) {
      const Pe = function(ee, Pe) {
        const Ne = xe(ee).flatMap((ee => {
          var Ne;
          return Pe.claimable.includes(ee) && null !== (Ne = pe(ee, Pe)) && void 0 !== Ne ? Ne : []
        }));
        return Ne.length > 0 ? Ae(Ne).key : null
      }(ee, le.achievementClientState.getSnapshot());
      null !== Pe && (0, je.j)(Pe), Ye.h.openPage(qe.w)
    }
    var Te = Ne(4434);
    (0, Le.l)({
      View: function(ee) {
        let {
          toastKey: Pe,
          card: Ne,
          showKeys: qe,
          hide: ye
        } = ee;
        const {
          t: Ye,
          selectedLanguage: te
        } = (0, Ve.D)(), le = (0, Ze.c)(), Qe = we(Ne, le);
        (0, Me.useEffect)((() => {
          qe && Qe && se.g.noteActionShown(Pe, Se.E)
        }), [Pe, Ne, qe, Qe]);
        const Re = xe(Ne).flatMap((ee => {
          var Pe;
          return null !== (Pe = pe(ee, le)) && void 0 !== Pe ? Pe : []
        }));
        if (0 === Re.length) return null;
        const Le = Ae(Re),
          {
            name: me,
            happened: ue,
            gains: He,
            description: Xe
          } = Ue(Ye, te.code, Ne, Re, le, Qe);
        return (0, ve.jsxs)(Je.d, {
          className: he()("NotificationToastNamed AchievementNotificationToast", (0, We.d)(Le.difficulty)),
          children: [(0, ve.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, ve.jsx)(ze.e, {
              className: "AchievementNotificationToastIcon",
              scope: Le.scope,
              id: Le.id,
              locked: !1
            })
          }), (0, ve.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== Xe && void 0 !== Xe ? Xe : void 0,
            children: [(0, ve.jsx)("div", {
              className: "NotificationToastName",
              children: me
            }), [{
              line: ue,
              phoneHidden: !1
            }, {
              line: He,
              phoneHidden: null !== ue
            }].map(((ee, Pe) => {
              let {
                line: Ne,
                phoneHidden: Me
              } = ee;
              return Ne && (0, ve.jsx)("div", {
                className: he()("NotificationToastStatus", {
                  AchievementNotificationToastPhoneHidden: Me
                }),
                children: (0, ve.jsx)("span", {
                  children: Ne
                })
              }, Pe)
            }))]
          }), (0, ve.jsx)(Fe.c, {
            action: Qe ? {
              label: Ye("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                Ee(Ne), ye()
              }
            } : null,
            showKeys: qe,
            hide: ye
          })]
        })
      },
      isClaimable: ee => we(ee, le.achievementClientState.getSnapshot()),
      show: Ee
    });
    const oe = new class {
      constructor(ee) {
        this.options = ee, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(ee) {
        const Pe = [ee.onUnlock((ee => {
          this.push(ee)
        })), ee.onBackfill((ee => {
          this.pushBackfill(ee)
        })), ee.onClaimed((ee => {
          this.pushClaimed(ee)
        })), ee.subscribe((() => {
          !0 === ee.getSnapshot().hidden && this.clear()
        })), se.g.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const ee of Pe) ee();
          this.clear()
        }
      }
      setHeld(ee) {
        this.isHeld = ee, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((ee => "claimed" === ee.kind)), se.g.hideAchievements((ee => "claimed" !== ee.kind))
      }
      push(ee) {
        this.pending.push(ee), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(ee) {
        !this.options.isAchievementsMenuOpen() && ee.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: ee
        })
      }
      pushClaimed(ee) {
        ee.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: ee
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], se.g.hideAchievements((() => !0))
      }
      flush() {
        const ee = this.pending.filter((ee => {
          var Pe, Ne, Me;
          return this.options.isAnnounceable(ee.key) && (null === (Pe = null === (Ne = (Me = this.options).announcesUnlock) || void 0 === Ne ? void 0 : Ne.call(Me, ee.key)) || void 0 === Pe || Pe)
        }));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const Pe of ee) {
            const ee = this.getCards(),
              Ne = ee.filter((ee => "unlock" === ee.kind)).length < 3 && !ee.some((ee => "moreUnlocks" === ee.kind));
            this.enqueue(Ne ? {
              kind: "unlock",
              event: Pe
            } : {
              kind: "moreUnlocks",
              events: [Pe]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return se.g.getToasts().flatMap((ee => "achievement" === ee.kind ? [ee.card] : []))
      }
      enqueue(ee) {
        for (const [Pe, Ne] of this.waiting.entries()) {
          const Me = Re(Ne, ee);
          if (Me) return void(this.waiting[Pe] = Me)
        }
        this.waiting.push(ee), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((ee => !se.g.joinAchievement((Pe => Re(Pe, ee))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && se.g.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [ee, ...Pe] = this.waiting;
            this.waiting = Pe, se.g.showAchievement("moreUnlocks" === ee.kind && 1 === ee.events.length ? {
              kind: "unlock",
              event: ee.events[0]
            } : ee)
          }
      }
    }({
      isAchievementsMenuOpen: () => (0, te.j)(Ye.h.stack(), qe.w),
      isAnnounceable: ee => null !== pe(ee, le.achievementClientState.getSnapshot()),
      announcesUnlock: Te.g,
      getShownLimit: () => ye.d.get("isTouchScreen") ? 2 : 3
    });

    function ge() {
      const {
        loadingOverlayVisible: ee,
        menuStack: Pe
      } = (0, ye.m)(["loadingOverlayVisible", "menuStack"]), Ne = (0, te.j)(Pe, qe.w);
      return (0, Me.useEffect)((() => {
        oe.setHeld(ee || Ne)
      }), [ee, Ne]), (0, Me.useEffect)((() => oe.attach(le.achievementClientState)), []), (0, Me.useEffect)((() => {
        Ne && oe.achievementsMenuOpened()
      }), [Ne]), null
    }
  },
  44133: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => xe,
      c: () => se,
      g: () => Le
    });
    var Me = Ne(64),
      qe = Ne(44136);

    function ye(ee) {
      let {
        achRarities: Pe
      } = ee;
      return new Map(Object.entries(Pe).map((ee => {
        let [Pe, {
          achPercent: Ne,
          achTier: Me
        }] = ee;
        return [Pe, {
          percent: Ne,
          tier: Me
        }]
      })))
    }
    var Ye = Ne(2006),
      te = Ne(1464),
      le = Ne(23);

    function se() {
      const [ee, Pe] = (0, Me.useState)((() => qe.achievementClientState.getSnapshot()));
      return (0, Me.useEffect)((() => (Pe(qe.achievementClientState.getSnapshot()), qe.achievementClientState.subscribe((() => {
        Pe(qe.achievementClientState.getSnapshot())
      })))), []), ee
    }
    const Qe = new class {
      constructor(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = ee, this.now = Pe, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      load() {
        const ee = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && ee - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = ee, this.fetchRarities().then((ee => {
          this.mocked || this.set(ye(ee))
        }), (ee => {
          console.error("Failed to load achievement rarities", ee)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(ee) {
        this.mocked = !0, this.set(ye(ee))
      }
      set(ee) {
        this.rarities = ee;
        for (const Pe of this.listeners) Pe()
      }
    }((async () => Ye.c.makeSocialApiRequest("/social/get-achievement-rarity", await te.userContextManager.getCurrentUserContext())));

    function xe() {
      const [ee, Pe] = (0, Me.useState)((() => Qe.get()));
      return (0, Me.useEffect)((() => (Qe.load(), Pe(Qe.get()), Qe.subscribe((() => {
        Pe(Qe.get())
      })))), []), ee
    }
    const Re = (0, Me.createContext)(null);

    function Le() {
      const ee = (0, Me.useContext)(Re),
        {
          gameState: Pe
        } = (0, le.m)(["gameState"]),
        {
          hasRecord: Ne
        } = se();
      return null !== ee && void 0 !== ee ? ee : "inGame" === Pe && Ne
    }
  },
  44570: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te,
      f: () => Ye,
      j: () => ye
    });
    const Me = 5e3;
    let qe = null;

    function ye(ee) {
      qe = {
        key: ee,
        atMs: performance.now()
      }
    }

    function Ye() {
      return qe && performance.now() - qe.atMs < Me ? qe.key : null
    }

    function te() {
      qe = null
    }
  },
  44549: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye,
      f: () => ye
    });
    var Me = Ne(4450);

    function qe(ee, Pe) {
      let Ne = 0;
      for (const ye in ee.unlocks) {
        var qe;
        (null === (qe = (0, Me.j)(ye)) || void 0 === qe ? void 0 : qe.scope) === Pe && Ne++
      }
      return Ne
    }

    function ye(ee) {
      const {
        creatorSet: Pe
      } = ee, Ne = [];
      if (Pe) {
        const {
          scope: ye,
          name: Ye
        } = Pe.game, te = Pe.achievements.map((Pe => {
          const Ne = (0, Me.h)(ye, Pe.id),
            qe = Object.hasOwn(ee.unlocks, Ne) ? ee.unlocks[Ne] : null,
            Ye = Object.hasOwn(ee.counters, Ne) ? ee.counters[Ne] : 0;
          return {
            key: Ne,
            scope: ye,
            id: Pe.id,
            title: Pe.title,
            description: Pe.description,
            unlockedAt: qe,
            progress: null === qe && void 0 !== Pe.target ? {
              value: Math.min(Ye, Pe.target),
              target: Pe.target
            } : null
          }
        }));
        Ne.push({
          scope: ye,
          name: Ye,
          current: !0,
          unlocked: qe(ee, ye),
          total: te.length,
          achievements: [...te.filter((ee => null !== ee.unlockedAt)), ...te.filter((ee => null === ee.unlockedAt))]
        })
      }
      for (const Me of ee.creatorGames) Me.scope !== (null === Pe || void 0 === Pe ? void 0 : Pe.game.scope) && Ne.push({
        scope: Me.scope,
        name: Me.name,
        current: !1,
        unlocked: qe(ee, Me.scope),
        total: null,
        achievements: []
      });
      return Ne
    }

    function Ye(ee, Pe) {
      const Ne = (0, Me.j)(Pe);
      if (!Ne || !(0, Me.i)(Ne.scope)) return null;
      const [qe] = ye(ee), Ye = null !== qe && void 0 !== qe && qe.current && qe.scope === Ne.scope ? qe.achievements.find((ee => ee.key === Pe)) : void 0;
      return Ye ? {
        ...Ye,
        gameName: qe.name
      } : null
    }
  },
  39051: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Me
    });
    const Me = 10
  },
  44164: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);