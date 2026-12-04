export const id = 252;
export const ids = [250, 252];
export const modules = {
  44498: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => os,
      g: () => Xs
    });
    qs(44502);
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(1467),
      bs = qs(39136),
      gs = qs(44483),
      vs = qs(39166),
      Fs = qs(44511),
      zs = qs(1552);

    function Xs() {
      const {
        t: ss
      } = (0, Ys.H)();
      return (0, zs.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: ss("achievements:unverifiedHint"),
        children: ss("achievements:unverified")
      })
    }

    function ds(ss) {
      let {
        snapshot: Ms
      } = ss;
      const {
        t: qs,
        selectedLanguage: Ps
      } = (0, Ys.H)(), bs = Ps.code, gs = (0, Fs.e)(Ms);
      return (0, zs.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, zs.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === gs.length ? qs("achievements:creatorGamesEmpty") : qs("achievements:creatorGamesNotice")
        }), gs.map((ss => (0, zs.jsxs)("section", {
          className: as()("AchievementCreatorGame", {
            Current: ss.current
          }),
          children: [(0, zs.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, zs.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: ss.name
            }), (0, zs.jsx)(Xs, {}), (0, zs.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === ss.total ? qs("achievements:creatorUnlockedCount", {
                count: ss.unlocked.toLocaleString(bs)
              }) : qs("achievements:unlockedCount", {
                unlocked: ss.unlocked.toLocaleString(bs),
                total: ss.total.toLocaleString(bs)
              })
            })]
          }), ss.achievements.map((ss => (0, zs.jsx)(Bs, {
            view: ss
          }, ss.key)))]
        }, ss.scope)))]
      })
    }

    function os(ss) {
      let {
        snapshot: Ms
      } = ss;
      const {
        t: qs
      } = (0, Ys.H)();
      return 0 === (0, Fs.e)(Ms).length ? null : (0, zs.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, zs.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: qs("achievements:creatorGames")
        }), (0, zs.jsx)(ds, {
          snapshot: Ms
        })]
      })
    }

    function Bs(ss) {
      let {
        view: Ms
      } = ss;
      const {
        t: qs,
        selectedLanguage: Ps
      } = (0, Ys.H)(), Fs = null === Ms.unlockedAt;
      return (0, zs.jsxs)("div", {
        className: as()("AchievementRow", {
          Locked: Fs
        }),
        children: [(0, zs.jsx)(bs.b, {
          className: "AchievementRowIcon",
          scope: Ms.scope,
          id: Ms.id,
          locked: Fs
        }), (0, zs.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, zs.jsx)("span", {
            className: "AchievementRowTitle",
            children: Ms.title
          }), (0, zs.jsx)("span", {
            className: "AchievementRowDescription",
            children: Ms.description
          }), (0, zs.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Ms.progress && (0, zs.jsx)(gs.b, {
              value: Ms.progress.value,
              target: Ms.progress.target
            }), null !== Ms.unlockedAt && (0, zs.jsx)("span", {
              children: qs("achievements:unlockedOn", {
                date: (0, vs.b)(Ps.code, Ms.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  56047: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => ls
    });
    var Ps = qs(60),
      as = qs(436),
      Ys = qs(25),
      bs = qs(44400),
      gs = qs(2297),
      vs = qs(44405);

    function Fs(ss) {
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

    function zs(ss, Ms) {
      return "moreUnlocks" === ss.kind && "moreUnlocks" === Ms.kind ? {
        kind: "moreUnlocks",
        events: [...ss.events, ...Ms.events]
      } : "claimed" === ss.kind && "claimed" === Ms.kind ? {
        kind: "claimed",
        claimed: (0, vs.g)(ss.claimed, Ms.claimed)
      } : null
    }
    var Xs = qs(2302),
      ds = (qs(39122), qs(1345)),
      os = qs.n(ds),
      Bs = qs(110),
      Os = qs(39154),
      is = qs(39149),
      Ds = qs(39141),
      ts = qs(1467),
      Gs = qs(2728),
      Zs = qs(5515),
      Us = qs(44436),
      Qs = qs(44530),
      Ws = qs(44498),
      Es = qs(39136),
      cs = qs(44466),
      Ss = qs(39166),
      ps = qs(44511),
      Hs = qs(1552);

    function Ks(ss, Ms) {
      var qs;
      const Ps = null !== (qs = (0, Bs.b)(Ms.companions, ss)) && void 0 !== qs ? qs : null,
        as = (0, ps.d)(Ms, ss);
      if (as) {
        const {
          scope: Ms,
          id: qs,
          title: Ys,
          description: bs,
          gameName: gs
        } = as;
        return {
          key: ss,
          scope: Ms,
          id: qs,
          title: Ys,
          description: bs,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: gs,
          companion: Ps
        }
      }
      const Ys = (0, Os.k)(ss),
        bs = is.g.getDefinition(ss);
      return Ys && bs ? {
        key: ss,
        scope: Ys.scope,
        id: Ys.name,
        title: bs.title,
        description: bs.description,
        difficulty: (0, Ds.C)(bs),
        claimXp: (0, Ds.P)(bs),
        reward: is.g.getReward(ss),
        creatorGameName: null,
        companion: Ps
      } : (console.warn(`No achievement ${ss} to announce`), null)
    }

    function ns(ss) {
      return ss.reduce(((ss, Ms) => Ds.f.indexOf(Ms.difficulty) > Ds.f.indexOf(ss.difficulty) ? Ms : ss))
    }

    function Is(ss) {
      return ss.filter((ss => null !== ss && "" !== ss)).join(" \xb7 ")
    }

    function ks(ss, Ms, qs, Ps, as, Ys) {
      const bs = Ps.length.toLocaleString(Ms);
      if ("claimed" === qs.kind) {
        const as = Is((0, Ss.D)(ss, Ms, qs.claimed.xp, qs.claimed.rewards)),
          Ys = "" === as ? null : as;
        return 1 === Ps.length ? {
          name: Ps[0].title,
          happened: ss("achievements:toastClaimedOne"),
          gains: Ys,
          description: null
        } : {
          name: ss("achievements:toastClaimedMany", {
            count: bs
          }),
          happened: null,
          gains: Ys,
          description: null
        }
      }
      const gs = function(ss, Ms, qs, Ps) {
          const as = qs.filter((ss => Ps.unclaimed.includes(ss.key)));
          let Ys = 0;
          for (const vs of as) Ys += vs.claimXp;
          const bs = ss => Ps.rewardScopes.includes(ss.scope),
            [gs] = as;
          if (1 === as.length && gs.reward && !bs(gs)) return (0, Ss.G)(ss, Ms, Ys, [gs.reward], gs.scope);
          const Fs = (0, vs.k)(as.map((ss => bs(ss) ? ss.reward : null)));
          return (0, Ss.G)(ss, Ms, Ys, Fs, null)
        }(ss, Ms, Ps, as),
        Fs = Ys && null !== gs ? ss("achievements:toastToClaim", {
          what: gs
        }) : gs;
      if ("backfill" === qs.kind) return {
        name: (0, Ss.C)(ss, Ms, qs.backfill.scope, qs.backfill.keys),
        happened: null,
        gains: Fs,
        description: null
      };
      if ("unlock" === qs.kind || 1 === Ps.length) {
        const [Ms] = Ps;
        if (null !== Ms.creatorGameName) return {
          name: Ms.title,
          happened: (0, Hs.jsxs)(Hs.Fragment, {
            children: [(0, Hs.jsx)(Ws.g, {}), Is([ss("achievements:toastCreator"), Ms.creatorGameName])]
          }),
          gains: null,
          description: Ms.description
        };
        const qs = null === Ms.companion ? ss("achievements:toastUnlocked") : ss("achievements:toastUnlockedWith", {
          name: Ms.companion
        });
        return {
          name: Ms.title,
          happened: (0, Hs.jsxs)(Hs.Fragment, {
            children: [(0, Hs.jsx)(cs.e, {
              difficulty: Ms.difficulty,
              labelShown: !1
            }), qs]
          }),
          gains: Fs,
          description: `${(0,Ss.u)(ss,Ms.scope)} \xb7 ${Ms.description}`
        }
      }
      return {
        name: ss("achievements:toastMoreUnlocked", {
          count: bs
        }),
        happened: null,
        gains: Fs,
        description: null
      }
    }

    function xs(ss, Ms) {
      return "claimed" !== ss.kind && Fs(ss).some((ss => Ms.claimable.includes(ss)))
    }

    function Ls(ss) {
      const Ms = function(ss, Ms) {
        const qs = Fs(ss).flatMap((ss => {
          var qs;
          return Ms.claimable.includes(ss) && null !== (qs = Ks(ss, Ms)) && void 0 !== qs ? qs : []
        }));
        return qs.length > 0 ? ns(qs).key : null
      }(ss, bs.achievementClientState.getSnapshot());
      null !== Ms && (0, Qs.m)(Ms), Ys.d.set({
        openEverythingMenuName: as.D
      })
    }(0, Xs.e)({
      View: function(ss) {
        let {
          toastKey: Ms,
          card: qs,
          showKeys: as,
          hide: Ys
        } = ss;
        const {
          t: bs,
          selectedLanguage: vs
        } = (0, ts.H)(), zs = (0, Us.h)(), Xs = xs(qs, zs);
        (0, Ps.useEffect)((() => {
          as && Xs && gs.i.noteActionShown(Ms, Zs.x)
        }), [Ms, qs, as, Xs]);
        const ds = Fs(qs).flatMap((ss => {
          var Ms;
          return null !== (Ms = Ks(ss, zs)) && void 0 !== Ms ? Ms : []
        }));
        if (0 === ds.length) return null;
        const Bs = ns(ds),
          {
            name: Os,
            happened: is,
            gains: Ds,
            description: Qs
          } = ks(bs, vs.code, qs, ds, zs, Xs);
        return (0, Hs.jsxs)("div", {
          className: os()("NotificationToast NotificationToastNamed AchievementNotificationToast", (0, cs.g)(Bs.difficulty)),
          children: [(0, Hs.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, Hs.jsx)(Es.b, {
              className: "AchievementNotificationToastIcon",
              scope: Bs.scope,
              id: Bs.id,
              locked: !1
            })
          }), (0, Hs.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== Qs && void 0 !== Qs ? Qs : void 0,
            children: [(0, Hs.jsx)("div", {
              className: "NotificationToastName",
              children: Os
            }), [is, Ds].map(((ss, Ms) => ss && (0, Hs.jsx)("div", {
              className: "NotificationToastStatus",
              children: (0, Hs.jsx)("span", {
                children: ss
              })
            }, Ms)))]
          }), (0, Hs.jsx)(Gs.d, {
            action: Xs ? {
              label: bs("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                Ls(qs), Ys()
              }
            } : null,
            showKeys: as,
            hide: Ys
          })]
        })
      },
      isClaimable: ss => xs(ss, bs.achievementClientState.getSnapshot()),
      show: Ls
    });
    const Ts = new class {
      constructor(ss) {
        this.options = ss, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(ss) {
        const Ms = [ss.onUnlock((ss => {
          this.push(ss)
        })), ss.onBackfill((ss => {
          this.pushBackfill(ss)
        })), ss.onClaimed((ss => {
          this.pushClaimed(ss)
        })), ss.subscribe((() => {
          !0 === ss.getSnapshot().hidden && this.clear()
        })), gs.i.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const ss of Ms) ss();
          this.clear()
        }
      }
      setHeld(ss) {
        this.isHeld = ss, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((ss => "claimed" === ss.kind)), gs.i.hideAchievements((ss => "claimed" !== ss.kind))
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
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], gs.i.hideAchievements((() => !0))
      }
      flush() {
        const ss = this.pending.filter((ss => this.options.isAnnounceable(ss.key)));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const Ms of ss) {
            const ss = this.getCards(),
              qs = ss.filter((ss => "unlock" === ss.kind)).length < 3 && !ss.some((ss => "moreUnlocks" === ss.kind));
            this.enqueue(qs ? {
              kind: "unlock",
              event: Ms
            } : {
              kind: "moreUnlocks",
              events: [Ms]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return gs.i.getToasts().flatMap((ss => "achievement" === ss.kind ? [ss.card] : []))
      }
      enqueue(ss) {
        for (const [Ms, qs] of this.waiting.entries()) {
          const Ps = zs(qs, ss);
          if (Ps) return void(this.waiting[Ms] = Ps)
        }
        this.waiting.push(ss), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((ss => !gs.i.joinAchievement((Ms => zs(Ms, ss))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && gs.i.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [ss, ...Ms] = this.waiting;
            this.waiting = Ms, gs.i.showAchievement("moreUnlocks" === ss.kind && 1 === ss.events.length ? {
              kind: "unlock",
              event: ss.events[0]
            } : ss)
          }
      }
    }({
      isAchievementsMenuOpen: () => Ys.d.get("openEverythingMenuName") === as.D,
      isAnnounceable: ss => null !== Ks(ss, bs.achievementClientState.getSnapshot()),
      getShownLimit: () => Ys.d.get("isTouchScreen") ? 2 : 3
    });

    function ls() {
      const {
        openEverythingMenuName: ss,
        loadingOverlayVisible: Ms
      } = (0, Ys.p)(["openEverythingMenuName", "loadingOverlayVisible"]), qs = ss === as.D;
      return (0, Ps.useEffect)((() => {
        Ts.setHeld(Ms || qs)
      }), [Ms, qs]), (0, Ps.useEffect)((() => Ts.attach(bs.achievementClientState)), []), (0, Ps.useEffect)((() => {
        qs && Ts.achievementsMenuOpened()
      }), [qs]), null
    }
  },
  44530: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => gs,
      i: () => bs,
      m: () => Ys
    });
    const Ps = 5e3;
    let as = null;

    function Ys(ss) {
      as = {
        key: ss,
        atMs: performance.now()
      }
    }

    function bs() {
      return as && performance.now() - as.atMs < Ps ? as.key : null
    }

    function gs() {
      as = null
    }
  },
  44511: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs,
      e: () => Ys
    });
    var Ps = qs(39154);

    function as(ss, Ms) {
      let qs = 0;
      for (const Ys in ss.unlocks) {
        var as;
        (null === (as = (0, Ps.k)(Ys)) || void 0 === as ? void 0 : as.scope) === Ms && qs++
      }
      return qs
    }

    function Ys(ss) {
      const {
        creatorSet: Ms
      } = ss, qs = [];
      if (Ms) {
        const {
          scope: Ys,
          name: bs
        } = Ms.game, gs = Ms.achievements.map((Ms => {
          const qs = (0, Ps.h)(Ys, Ms.id),
            as = Object.hasOwn(ss.unlocks, qs) ? ss.unlocks[qs] : null,
            bs = Object.hasOwn(ss.counters, qs) ? ss.counters[qs] : 0;
          return {
            key: qs,
            scope: Ys,
            id: Ms.id,
            title: Ms.title,
            description: Ms.description,
            unlockedAt: as,
            progress: null === as && void 0 !== Ms.target ? {
              value: Math.min(bs, Ms.target),
              target: Ms.target
            } : null
          }
        }));
        qs.push({
          scope: Ys,
          name: bs,
          current: !0,
          unlocked: as(ss, Ys),
          total: gs.length,
          achievements: [...gs.filter((ss => null !== ss.unlockedAt)), ...gs.filter((ss => null === ss.unlockedAt))]
        })
      }
      for (const Ps of ss.creatorGames) Ps.scope !== (null === Ms || void 0 === Ms ? void 0 : Ms.game.scope) && qs.push({
        scope: Ps.scope,
        name: Ps.name,
        current: !1,
        unlocked: as(ss, Ps.scope),
        total: null,
        achievements: []
      });
      return qs
    }

    function bs(ss, Ms) {
      const qs = (0, Ps.k)(Ms);
      if (!qs || !(0, Ps.j)(qs.scope)) return null;
      const [as] = Ys(ss), bs = null !== as && void 0 !== as && as.current && as.scope === qs.scope ? as.achievements.find((ss => ss.key === Ms)) : void 0;
      return bs ? {
        ...bs,
        gameName: as.name
      } : null
    }
  },
  36531: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ps
    });
    const Ps = 10
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);