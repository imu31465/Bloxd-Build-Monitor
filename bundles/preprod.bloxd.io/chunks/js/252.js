export const id = 252;
export const ids = [250, 252];
export const modules = {
  44743: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => ws,
      d: () => Ns
    });
    xs(44745);
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(1418),
      Ys = xs(39366),
      Xs = xs(44725),
      rs = xs(39398),
      Es = xs(44754),
      qs = xs(1518);

    function Ns() {
      const {
        t: ss
      } = (0, Gs.I)();
      return (0, qs.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: ss("achievements:unverifiedHint"),
        children: ss("achievements:unverified")
      })
    }

    function Ks(ss) {
      let {
        snapshot: ds
      } = ss;
      const {
        t: xs,
        selectedLanguage: fs
      } = (0, Gs.I)(), Ys = fs.code, Xs = (0, Es.h)(ds);
      return (0, qs.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, qs.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === Xs.length ? xs("achievements:creatorGamesEmpty") : xs("achievements:creatorGamesNotice")
        }), Xs.map((ss => (0, qs.jsxs)("section", {
          className: Bs()("AchievementCreatorGame", {
            Current: ss.current
          }),
          children: [(0, qs.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, qs.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: ss.name
            }), (0, qs.jsx)(Ns, {}), (0, qs.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === ss.total ? xs("achievements:creatorUnlockedCount", {
                count: ss.unlocked.toLocaleString(Ys)
              }) : xs("achievements:unlockedCount", {
                unlocked: ss.unlocked.toLocaleString(Ys),
                total: ss.total.toLocaleString(Ys)
              })
            })]
          }), ss.achievements.map((ss => (0, qs.jsx)(Ls, {
            view: ss
          }, ss.key)))]
        }, ss.scope)))]
      })
    }

    function ws(ss) {
      let {
        snapshot: ds
      } = ss;
      const {
        t: xs
      } = (0, Gs.I)();
      return 0 === (0, Es.h)(ds).length ? null : (0, qs.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, qs.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: xs("achievements:creatorGames")
        }), (0, qs.jsx)(Ks, {
          snapshot: ds
        })]
      })
    }

    function Ls(ss) {
      let {
        view: ds
      } = ss;
      const {
        t: xs,
        selectedLanguage: fs
      } = (0, Gs.I)(), Es = null === ds.unlockedAt;
      return (0, qs.jsxs)("div", {
        className: Bs()("AchievementRow", {
          Locked: Es
        }),
        children: [(0, qs.jsx)(Ys.d, {
          className: "AchievementRowIcon",
          scope: ds.scope,
          id: ds.id,
          locked: Es
        }), (0, qs.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, qs.jsx)("span", {
            className: "AchievementRowTitle",
            children: ds.title
          }), (0, qs.jsx)("span", {
            className: "AchievementRowDescription",
            children: ds.description
          }), (0, qs.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [ds.progress && (0, qs.jsx)(Xs.d, {
              value: ds.progress.value,
              target: ds.progress.target
            }), null !== ds.unlockedAt && (0, qs.jsx)("span", {
              children: xs("achievements:unlockedOn", {
                date: (0, rs.b)(fs.code, ds.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44706: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => rs,
      g: () => Xs
    });
    var fs = xs(39369),
      Bs = xs(1418),
      Gs = xs(39398),
      Ys = xs(1518);

    function Xs(ss) {
      return `AchievementDifficulty-${ss}`
    }

    function rs(ss) {
      let {
        difficulty: ds,
        labelShown: xs = !0
      } = ss;
      const {
        t: rs
      } = (0, Bs.I)(), Es = fs.d.indexOf(ds) + 1;
      return (0, Ys.jsxs)("span", {
        className: `AchievementDifficultyPips ${Xs(ds)}`,
        children: [(0, Ys.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: fs.d.map(((ss, ds) => (0, Ys.jsx)("span", {
            className: ds < Es ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, ss)))
        }), (0, Ys.jsx)("span", {
          className: xs ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, Gs.j)(rs, ds)
        })]
      })
    }
  },
  44725: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(1418),
      Ys = xs(1518);

    function Xs(ss) {
      let {
        value: ds,
        target: xs,
        compact: fs = !1
      } = ss;
      const {
        t: Xs,
        selectedLanguage: rs
      } = (0, Gs.I)(), Es = Xs("achievements:progress", {
        value: ds.toLocaleString(rs.code),
        target: xs.toLocaleString(rs.code)
      });
      return (0, Ys.jsxs)("div", {
        className: Bs()("AchievementProgress", {
          Compact: fs
        }),
        children: [(0, Ys.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": xs,
          "aria-valuenow": ds,
          "aria-valuetext": Es,
          children: (0, Ys.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*ds/xs)}%`
            }
          })
        }), (0, Ys.jsx)("span", {
          className: "AchievementProgressLabel",
          children: Es
        })]
      })
    }
  },
  56032: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => zs
    });
    var fs = xs(66),
      Bs = xs(447),
      Gs = xs(16),
      Ys = xs(44646),
      Xs = xs(2268),
      rs = xs(44650);

    function Es(ss) {
      switch (ss.kind) {
        case "unlock":
          return [ss.event.key];
        case "moreUnlocks":
          return ss.events.map((ss => ss.key));
        case "backfill":
          return ss.backfill.keys;
        case "claimed":
          return ss.claimed.keys
      }
    }

    function qs(ss, ds) {
      return "moreUnlocks" === ss.kind && "moreUnlocks" === ds.kind ? {
        kind: "moreUnlocks",
        events: [...ss.events, ...ds.events]
      } : "claimed" === ss.kind && "claimed" === ds.kind ? {
        kind: "claimed",
        claimed: (0, rs.f)(ss.claimed, ds.claimed)
      } : null
    }
    var Ns = xs(2275),
      Ks = (xs(39358), xs(1311)),
      ws = xs.n(Ks),
      Ls = xs(139),
      Vs = xs(39395),
      Fs = xs(39389),
      is = xs(39369),
      Os = xs(1418),
      ps = xs(2743),
      us = xs(5531),
      gs = xs(44677),
      es = xs(44778),
      Rs = xs(44743),
      Ss = xs(39366),
      bs = xs(44706),
      Ws = xs(39398),
      cs = xs(44754),
      Hs = xs(1518);

    function vs(ss, ds) {
      var xs;
      const fs = null !== (xs = (0, Ls.b)(ds.companions, ss)) && void 0 !== xs ? xs : null,
        Bs = (0, cs.d)(ds, ss);
      if (Bs) {
        const {
          scope: ds,
          id: xs,
          title: Gs,
          description: Ys,
          gameName: Xs
        } = Bs;
        return {
          key: ss,
          scope: ds,
          id: xs,
          title: Gs,
          description: Ys,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: Xs,
          companion: fs
        }
      }
      const Gs = (0, Vs.k)(ss),
        Ys = Fs.f.getDefinition(ss);
      return Gs && Ys ? {
        key: ss,
        scope: Gs.scope,
        id: Gs.name,
        title: Ys.title,
        description: Ys.description,
        difficulty: (0, is.F)(Ys),
        claimXp: (0, is.V)(Ys),
        reward: Fs.f.getReward(ss),
        creatorGameName: null,
        companion: fs
      } : (console.warn(`No achievement ${ss} to announce`), null)
    }

    function Us(ss) {
      return ss.reduce(((ss, ds) => is.d.indexOf(ds.difficulty) > is.d.indexOf(ss.difficulty) ? ds : ss))
    }

    function Ts(ss) {
      return ss.filter((ss => null !== ss && "" !== ss)).join(" \xb7 ")
    }

    function ys(ss, ds, xs, fs, Bs, Gs) {
      const Ys = fs.length.toLocaleString(ds);
      if ("claimed" === xs.kind) {
        const Bs = Ts((0, Ws.J)(ss, ds, xs.claimed.xp, xs.claimed.rewards)),
          Gs = "" === Bs ? null : Bs;
        return 1 === fs.length ? {
          name: fs[0].title,
          happened: ss("achievements:toastClaimedOne"),
          gains: Gs,
          description: null
        } : {
          name: ss("achievements:toastClaimedMany", {
            count: Ys
          }),
          happened: null,
          gains: Gs,
          description: null
        }
      }
      const Xs = function(ss, ds, xs, fs) {
          const Bs = xs.filter((ss => fs.unclaimed.includes(ss.key)));
          let Gs = 0;
          for (const rs of Bs) Gs += rs.claimXp;
          const Ys = ss => fs.rewardScopes.includes(ss.scope),
            [Xs] = Bs;
          if (1 === Bs.length && Xs.reward && !Ys(Xs)) return (0, Ws.K)(ss, ds, Gs, [Xs.reward], Xs.scope);
          const Es = (0, rs.h)(Bs.map((ss => Ys(ss) ? ss.reward : null)));
          return (0, Ws.K)(ss, ds, Gs, Es, null)
        }(ss, ds, fs, Bs),
        Es = Gs && null !== Xs ? ss("achievements:toastToClaim", {
          what: Xs
        }) : Xs;
      if ("backfill" === xs.kind) return {
        name: (0, Ws.F)(ss, ds, xs.backfill.scope, xs.backfill.keys),
        happened: null,
        gains: Es,
        description: null
      };
      if ("unlock" === xs.kind || 1 === fs.length) {
        const [ds] = fs;
        if (null !== ds.creatorGameName) return {
          name: ds.title,
          happened: (0, Hs.jsxs)(Hs.Fragment, {
            children: [(0, Hs.jsx)(Rs.d, {}), Ts([ss("achievements:toastCreator"), ds.creatorGameName])]
          }),
          gains: null,
          description: ds.description
        };
        const xs = null === ds.companion ? ss("achievements:toastUnlocked") : ss("achievements:toastUnlockedWith", {
          name: ds.companion
        });
        return {
          name: ds.title,
          happened: (0, Hs.jsxs)(Hs.Fragment, {
            children: [(0, Hs.jsx)(bs.e, {
              difficulty: ds.difficulty,
              labelShown: !1
            }), xs]
          }),
          gains: Es,
          description: `${(0,Ws.t)(ss,ds.scope)} \xb7 ${ds.description}`
        }
      }
      return {
        name: ss("achievements:toastMoreUnlocked", {
          count: Ys
        }),
        happened: null,
        gains: Es,
        description: null
      }
    }

    function Zs(ss, ds) {
      return "claimed" !== ss.kind && Es(ss).some((ss => ds.claimable.includes(ss)))
    }

    function Cs(ss) {
      const ds = function(ss, ds) {
        const xs = Es(ss).flatMap((ss => {
          var xs;
          return ds.claimable.includes(ss) && null !== (xs = vs(ss, ds)) && void 0 !== xs ? xs : []
        }));
        return xs.length > 0 ? Us(xs).key : null
      }(ss, Ys.achievementClientState.getSnapshot());
      null !== ds && (0, es.g)(ds), Gs.c.set({
        openEverythingMenuName: Bs.G
      })
    }(0, Ns.i)({
      View: function(ss) {
        let {
          toastKey: ds,
          card: xs,
          showKeys: Bs,
          hide: Gs
        } = ss;
        const {
          t: Ys,
          selectedLanguage: rs
        } = (0, Os.I)(), qs = (0, gs.g)(), Ns = Zs(xs, qs);
        (0, fs.useEffect)((() => {
          Bs && Ns && Xs.g.noteActionShown(ds, us.u)
        }), [ds, xs, Bs, Ns]);
        const Ks = Es(xs).flatMap((ss => {
          var ds;
          return null !== (ds = vs(ss, qs)) && void 0 !== ds ? ds : []
        }));
        if (0 === Ks.length) return null;
        const Ls = Us(Ks),
          {
            name: Vs,
            happened: Fs,
            gains: is,
            description: es
          } = ys(Ys, rs.code, xs, Ks, qs, Ns);
        return (0, Hs.jsxs)("div", {
          className: ws()("NotificationToast NotificationToastNamed AchievementNotificationToast", (0, bs.g)(Ls.difficulty)),
          children: [(0, Hs.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, Hs.jsx)(Ss.d, {
              className: "AchievementNotificationToastIcon",
              scope: Ls.scope,
              id: Ls.id,
              locked: !1
            })
          }), (0, Hs.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== es && void 0 !== es ? es : void 0,
            children: [(0, Hs.jsx)("div", {
              className: "NotificationToastName",
              children: Vs
            }), [Fs, is].map(((ss, ds) => ss && (0, Hs.jsx)("div", {
              className: "NotificationToastStatus",
              children: (0, Hs.jsx)("span", {
                children: ss
              })
            }, ds)))]
          }), (0, Hs.jsx)(ps.c, {
            action: Ns ? {
              label: Ys("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                Cs(xs), Gs()
              }
            } : null,
            showKeys: Bs,
            hide: Gs
          })]
        })
      },
      isClaimable: ss => Zs(ss, Ys.achievementClientState.getSnapshot()),
      show: Cs
    });
    const As = new class {
      constructor(ss) {
        this.options = ss, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(ss) {
        const ds = [ss.onUnlock((ss => {
          this.push(ss)
        })), ss.onBackfill((ss => {
          this.pushBackfill(ss)
        })), ss.onClaimed((ss => {
          this.pushClaimed(ss)
        })), ss.subscribe((() => {
          !0 === ss.getSnapshot().hidden && this.clear()
        })), Xs.g.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const ss of ds) ss();
          this.clear()
        }
      }
      setHeld(ss) {
        this.isHeld = ss, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((ss => "claimed" === ss.kind)), Xs.g.hideAchievements((ss => "claimed" !== ss.kind))
      }
      push(ss) {
        this.pending.push(ss), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(ss) {
        !this.options.isAchievementsMenuOpen() && ss.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: ss
        })
      }
      pushClaimed(ss) {
        ss.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: ss
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], Xs.g.hideAchievements((() => !0))
      }
      flush() {
        const ss = this.pending.filter((ss => this.options.isAnnounceable(ss.key)));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const ds of ss) {
            const ss = this.getCards(),
              xs = ss.filter((ss => "unlock" === ss.kind)).length < 3 && !ss.some((ss => "moreUnlocks" === ss.kind));
            this.enqueue(xs ? {
              kind: "unlock",
              event: ds
            } : {
              kind: "moreUnlocks",
              events: [ds]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return Xs.g.getToasts().flatMap((ss => "achievement" === ss.kind ? [ss.card] : []))
      }
      enqueue(ss) {
        for (const [ds, xs] of this.waiting.entries()) {
          const fs = qs(xs, ss);
          if (fs) return void(this.waiting[ds] = fs)
        }
        this.waiting.push(ss), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((ss => !Xs.g.joinAchievement((ds => qs(ds, ss))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && Xs.g.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [ss, ...ds] = this.waiting;
            this.waiting = ds, Xs.g.showAchievement("moreUnlocks" === ss.kind && 1 === ss.events.length ? {
              kind: "unlock",
              event: ss.events[0]
            } : ss)
          }
      }
    }({
      isAchievementsMenuOpen: () => Gs.c.get("openEverythingMenuName") === Bs.G,
      isAnnounceable: ss => null !== vs(ss, Ys.achievementClientState.getSnapshot()),
      getShownLimit: () => Gs.c.get("isTouchScreen") ? 2 : 3
    });

    function zs() {
      const {
        openEverythingMenuName: ss,
        loadingOverlayVisible: ds
      } = (0, Gs.o)(["openEverythingMenuName", "loadingOverlayVisible"]), xs = ss === Bs.G;
      return (0, fs.useEffect)((() => {
        As.setHeld(ds || xs)
      }), [ds, xs]), (0, fs.useEffect)((() => As.attach(Ys.achievementClientState)), []), (0, fs.useEffect)((() => {
        xs && As.achievementsMenuOpened()
      }), [xs]), null
    }
  },
  44677: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ns,
      g: () => Es,
      k: () => ws
    });
    var fs = xs(66),
      Bs = xs(44646);

    function Gs(ss) {
      let {
        achRarities: ds
      } = ss;
      return new Map(Object.entries(ds).map((ss => {
        let [ds, {
          achPercent: xs,
          achTier: fs
        }] = ss;
        return [ds, {
          percent: xs,
          tier: fs
        }]
      })))
    }
    var Ys = xs(1831),
      Xs = xs(1339),
      rs = xs(16);

    function Es() {
      const [ss, ds] = (0, fs.useState)((() => Bs.achievementClientState.getSnapshot()));
      return (0, fs.useEffect)((() => (ds(Bs.achievementClientState.getSnapshot()), Bs.achievementClientState.subscribe((() => {
        ds(Bs.achievementClientState.getSnapshot())
      })))), []), ss
    }
    const qs = new class {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = ss, this.now = ds, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      load() {
        const ss = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && ss - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = ss, this.fetchRarities().then((ss => {
          this.mocked || this.set(Gs(ss))
        }), (ss => {
          console.error("Failed to load achievement rarities", ss)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(ss) {
        this.mocked = !0, this.set(Gs(ss))
      }
      set(ss) {
        this.rarities = ss;
        for (const ds of this.listeners) ds()
      }
    }((async () => Ys.b.makeSocialApiRequest("/social/get-achievement-rarity", await Xs.userContextManager.getCurrentUserContext())));

    function Ns() {
      const [ss, ds] = (0, fs.useState)((() => qs.get()));
      return (0, fs.useEffect)((() => (qs.load(), ds(qs.get()), qs.subscribe((() => {
        ds(qs.get())
      })))), []), ss
    }
    const Ks = (0, fs.createContext)(null);

    function ws() {
      const ss = (0, fs.useContext)(Ks),
        {
          gameState: ds
        } = (0, rs.o)(["gameState"]),
        {
          hasRecord: xs
        } = Es();
      return null !== ss && void 0 !== ss ? ss : "inGame" === ds && xs
    }
  },
  44778: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs,
      d: () => Ys,
      g: () => Gs
    });
    const fs = 5e3;
    let Bs = null;

    function Gs(ss) {
      Bs = {
        key: ss,
        atMs: performance.now()
      }
    }

    function Ys() {
      return Bs && performance.now() - Bs.atMs < fs ? Bs.key : null
    }

    function Xs() {
      Bs = null
    }
  },
  44754: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys,
      h: () => Gs
    });
    var fs = xs(39395);

    function Bs(ss, ds) {
      let xs = 0;
      for (const Gs in ss.unlocks) {
        var Bs;
        (null === (Bs = (0, fs.k)(Gs)) || void 0 === Bs ? void 0 : Bs.scope) === ds && xs++
      }
      return xs
    }

    function Gs(ss) {
      const {
        creatorSet: ds
      } = ss, xs = [];
      if (ds) {
        const {
          scope: Gs,
          name: Ys
        } = ds.game, Xs = ds.achievements.map((ds => {
          const xs = (0, fs.c)(Gs, ds.id),
            Bs = Object.hasOwn(ss.unlocks, xs) ? ss.unlocks[xs] : null,
            Ys = Object.hasOwn(ss.counters, xs) ? ss.counters[xs] : 0;
          return {
            key: xs,
            scope: Gs,
            id: ds.id,
            title: ds.title,
            description: ds.description,
            unlockedAt: Bs,
            progress: null === Bs && void 0 !== ds.target ? {
              value: Math.min(Ys, ds.target),
              target: ds.target
            } : null
          }
        }));
        xs.push({
          scope: Gs,
          name: Ys,
          current: !0,
          unlocked: Bs(ss, Gs),
          total: Xs.length,
          achievements: [...Xs.filter((ss => null !== ss.unlockedAt)), ...Xs.filter((ss => null === ss.unlockedAt))]
        })
      }
      for (const fs of ss.creatorGames) fs.scope !== (null === ds || void 0 === ds ? void 0 : ds.game.scope) && xs.push({
        scope: fs.scope,
        name: fs.name,
        current: !1,
        unlocked: Bs(ss, fs.scope),
        total: null,
        achievements: []
      });
      return xs
    }

    function Ys(ss, ds) {
      const xs = (0, fs.k)(ds);
      if (!xs || !(0, fs.g)(xs.scope)) return null;
      const [Bs] = Gs(ss), Ys = null !== Bs && void 0 !== Bs && Bs.current && Bs.scope === xs.scope ? Bs.achievements.find((ss => ss.key === ds)) : void 0;
      return Ys ? {
        ...Ys,
        gameName: Bs.name
      } : null
    }
  },
  36778: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs
    });
    const fs = 10
  },
  44745: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);