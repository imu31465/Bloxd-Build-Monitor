export const id = 252;
export const ids = [250, 252];
export const modules = {
  44551: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => qs,
      g: () => xs
    });
    ts(44553);
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(1428),
      Ps = ts(39292),
      Os = ts(44529),
      zs = ts(39314),
      hs = ts(44555),
      ps = ts(1516);

    function xs() {
      const {
        t: ss
      } = (0, Es.F)();
      return (0, ps.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: ss("achievements:unverifiedHint"),
        children: ss("achievements:unverified")
      })
    }

    function Ds(ss) {
      let {
        snapshot: Cs
      } = ss;
      const {
        t: ts,
        selectedLanguage: ks
      } = (0, Es.F)(), Ps = ks.code, Os = (0, hs.d)(Cs);
      return (0, ps.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, ps.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === Os.length ? ts("achievements:creatorGamesEmpty") : ts("achievements:creatorGamesNotice")
        }), Os.map((ss => (0, ps.jsxs)("section", {
          className: os()("AchievementCreatorGame", {
            Current: ss.current
          }),
          children: [(0, ps.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, ps.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: ss.name
            }), (0, ps.jsx)(xs, {}), (0, ps.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === ss.total ? ts("achievements:creatorUnlockedCount", {
                count: ss.unlocked.toLocaleString(Ps)
              }) : ts("achievements:unlockedCount", {
                unlocked: ss.unlocked.toLocaleString(Ps),
                total: ss.total.toLocaleString(Ps)
              })
            })]
          }), ss.achievements.map((ss => (0, ps.jsx)(fs, {
            view: ss
          }, ss.key)))]
        }, ss.scope)))]
      })
    }

    function qs(ss) {
      let {
        snapshot: Cs
      } = ss;
      const {
        t: ts
      } = (0, Es.F)();
      return 0 === (0, hs.d)(Cs).length ? null : (0, ps.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, ps.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: ts("achievements:creatorGames")
        }), (0, ps.jsx)(Ds, {
          snapshot: Cs
        })]
      })
    }

    function fs(ss) {
      let {
        view: Cs
      } = ss;
      const {
        t: ts,
        selectedLanguage: ks
      } = (0, Es.F)(), hs = null === Cs.unlockedAt;
      return (0, ps.jsxs)("div", {
        className: os()("AchievementRow", {
          Locked: hs
        }),
        children: [(0, ps.jsx)(Ps.e, {
          className: "AchievementRowIcon",
          scope: Cs.scope,
          id: Cs.id,
          locked: hs
        }), (0, ps.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, ps.jsx)("span", {
            className: "AchievementRowTitle",
            children: Cs.title
          }), (0, ps.jsx)("span", {
            className: "AchievementRowDescription",
            children: Cs.description
          }), (0, ps.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Cs.progress && (0, ps.jsx)(Os.e, {
              value: Cs.progress.value,
              target: Cs.progress.target
            }), null !== Cs.unlockedAt && (0, ps.jsx)("span", {
              children: ts("achievements:unlockedOn", {
                date: (0, zs.d)(ks.code, Cs.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  56001: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => gs
    });
    var ks = ts(49),
      os = ts(392),
      Es = ts(12),
      Ps = ts(44456),
      Os = ts(2249),
      zs = ts(44463);

    function hs(ss) {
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

    function ps(ss, Cs) {
      return "moreUnlocks" === ss.kind && "moreUnlocks" === Cs.kind ? {
        kind: "moreUnlocks",
        events: [...ss.events, ...Cs.events]
      } : "claimed" === ss.kind && "claimed" === Cs.kind ? {
        kind: "claimed",
        claimed: (0, zs.e)(ss.claimed, Cs.claimed)
      } : null
    }
    var xs = ts(2263),
      Ds = (ts(39280), ts(1325)),
      qs = ts.n(Ds),
      fs = ts(110),
      Hs = ts(39305),
      Ts = ts(39297),
      Ms = ts(39294),
      ws = ts(1428),
      Xs = ts(2746),
      As = ts(5579),
      Ss = ts(44485),
      us = ts(44579),
      ns = ts(44551),
      vs = ts(39292),
      ls = ts(44512),
      Vs = ts(39314),
      Gs = ts(44555),
      as = ts(1516);

    function Fs(ss, Cs) {
      var ts;
      const ks = null !== (ts = (0, fs.b)(Cs.companions, ss)) && void 0 !== ts ? ts : null,
        os = (0, Gs.c)(Cs, ss);
      if (os) {
        const {
          scope: Cs,
          id: ts,
          title: Es,
          description: Ps,
          gameName: Os
        } = os;
        return {
          key: ss,
          scope: Cs,
          id: ts,
          title: Es,
          description: Ps,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: Os,
          companion: ks
        }
      }
      const Es = (0, Hs.j)(ss),
        Ps = Ts.c.getDefinition(ss);
      return Es && Ps ? {
        key: ss,
        scope: Es.scope,
        id: Es.name,
        title: Ps.title,
        description: Ps.description,
        difficulty: (0, Ms.H)(Ps),
        claimXp: (0, Ms.Y)(Ps),
        reward: Ts.c.getReward(ss),
        creatorGameName: null,
        companion: ks
      } : (console.warn(`No achievement ${ss} to announce`), null)
    }

    function Bs(ss) {
      return ss.reduce(((ss, Cs) => Ms.e.indexOf(Cs.difficulty) > Ms.e.indexOf(ss.difficulty) ? Cs : ss))
    }

    function bs(ss) {
      return ss.filter((ss => null !== ss && "" !== ss)).join(" \xb7 ")
    }

    function cs(ss, Cs, ts, ks, os, Es) {
      const Ps = ks.length.toLocaleString(Cs);
      if ("claimed" === ts.kind) {
        const os = bs((0, Vs.M)(ss, Cs, ts.claimed.xp, ts.claimed.rewards)),
          Es = "" === os ? null : os;
        return 1 === ks.length ? {
          name: ks[0].title,
          happened: ss("achievements:toastClaimedOne"),
          gains: Es,
          description: null
        } : {
          name: ss("achievements:toastClaimedMany", {
            count: Ps
          }),
          happened: null,
          gains: Es,
          description: null
        }
      }
      const Os = function(ss, Cs, ts, ks) {
          const os = ts.filter((ss => ks.unclaimed.includes(ss.key)));
          let Es = 0;
          for (const zs of os) Es += zs.claimXp;
          const Ps = ss => ks.rewardScopes.includes(ss.scope),
            [Os] = os;
          if (1 === os.length && Os.reward && !Ps(Os)) return (0, Vs.N)(ss, Cs, Es, [Os.reward], Os.scope);
          const hs = (0, zs.f)(os.map((ss => Ps(ss) ? ss.reward : null)));
          return (0, Vs.N)(ss, Cs, Es, hs, null)
        }(ss, Cs, ks, os),
        hs = Es && null !== Os ? ss("achievements:toastToClaim", {
          what: Os
        }) : Os;
      if ("backfill" === ts.kind) return {
        name: (0, Vs.I)(ss, Cs, ts.backfill.scope, ts.backfill.keys),
        happened: null,
        gains: hs,
        description: null
      };
      if ("unlock" === ts.kind || 1 === ks.length) {
        const [Cs] = ks;
        if (null !== Cs.creatorGameName) return {
          name: Cs.title,
          happened: (0, as.jsxs)(as.Fragment, {
            children: [(0, as.jsx)(ns.g, {}), bs([ss("achievements:toastCreator"), Cs.creatorGameName])]
          }),
          gains: null,
          description: Cs.description
        };
        const ts = null === Cs.companion ? ss("achievements:toastUnlocked") : ss("achievements:toastUnlockedWith", {
          name: Cs.companion
        });
        return {
          name: Cs.title,
          happened: (0, as.jsxs)(as.Fragment, {
            children: [(0, as.jsx)(ls.c, {
              difficulty: Cs.difficulty,
              labelShown: !1
            }), ts]
          }),
          gains: hs,
          description: `${(0,Vs.A)(ss,Cs.scope)} \xb7 ${Cs.description}`
        }
      }
      return {
        name: ss("achievements:toastMoreUnlocked", {
          count: Ps
        }),
        happened: null,
        gains: hs,
        description: null
      }
    }

    function Ks(ss, Cs) {
      return "claimed" !== ss.kind && hs(ss).some((ss => Cs.claimable.includes(ss)))
    }

    function Rs(ss) {
      const Cs = function(ss, Cs) {
        const ts = hs(ss).flatMap((ss => {
          var ts;
          return Cs.claimable.includes(ss) && null !== (ts = Fs(ss, Cs)) && void 0 !== ts ? ts : []
        }));
        return ts.length > 0 ? Bs(ts).key : null
      }(ss, Ps.achievementClientState.getSnapshot());
      null !== Cs && (0, us.j)(Cs), Es.c.set({
        openEverythingMenuName: os.s
      })
    }(0, xs.j)({
      View: function(ss) {
        let {
          toastKey: Cs,
          card: ts,
          showKeys: os,
          hide: Es
        } = ss;
        const {
          t: Ps,
          selectedLanguage: zs
        } = (0, ws.F)(), ps = (0, Ss.g)(), xs = Ks(ts, ps);
        (0, ks.useEffect)((() => {
          os && xs && Os.j.noteActionShown(Cs, As.A)
        }), [Cs, ts, os, xs]);
        const Ds = hs(ts).flatMap((ss => {
          var Cs;
          return null !== (Cs = Fs(ss, ps)) && void 0 !== Cs ? Cs : []
        }));
        if (0 === Ds.length) return null;
        const fs = Bs(Ds),
          {
            name: Hs,
            happened: Ts,
            gains: Ms,
            description: us
          } = cs(Ps, zs.code, ts, Ds, ps, xs);
        return (0, as.jsxs)("div", {
          className: qs()("NotificationToast NotificationToastNamed AchievementNotificationToast", (0, ls.d)(fs.difficulty)),
          children: [(0, as.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, as.jsx)(vs.e, {
              className: "AchievementNotificationToastIcon",
              scope: fs.scope,
              id: fs.id,
              locked: !1
            })
          }), (0, as.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== us && void 0 !== us ? us : void 0,
            children: [(0, as.jsx)("div", {
              className: "NotificationToastName",
              children: Hs
            }), [Ts, Ms].map(((ss, Cs) => ss && (0, as.jsx)("div", {
              className: "NotificationToastStatus",
              children: (0, as.jsx)("span", {
                children: ss
              })
            }, Cs)))]
          }), (0, as.jsx)(Xs.d, {
            action: xs ? {
              label: Ps("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                Rs(ts), Es()
              }
            } : null,
            showKeys: os,
            hide: Es
          })]
        })
      },
      isClaimable: ss => Ks(ss, Ps.achievementClientState.getSnapshot()),
      show: Rs
    });
    const Ls = new class {
      constructor(ss) {
        this.options = ss, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(ss) {
        const Cs = [ss.onUnlock((ss => {
          this.push(ss)
        })), ss.onBackfill((ss => {
          this.pushBackfill(ss)
        })), ss.onClaimed((ss => {
          this.pushClaimed(ss)
        })), ss.subscribe((() => {
          !0 === ss.getSnapshot().hidden && this.clear()
        })), Os.j.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const ss of Cs) ss();
          this.clear()
        }
      }
      setHeld(ss) {
        this.isHeld = ss, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((ss => "claimed" === ss.kind)), Os.j.hideAchievements((ss => "claimed" !== ss.kind))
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
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], Os.j.hideAchievements((() => !0))
      }
      flush() {
        const ss = this.pending.filter((ss => this.options.isAnnounceable(ss.key)));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const Cs of ss) {
            const ss = this.getCards(),
              ts = ss.filter((ss => "unlock" === ss.kind)).length < 3 && !ss.some((ss => "moreUnlocks" === ss.kind));
            this.enqueue(ts ? {
              kind: "unlock",
              event: Cs
            } : {
              kind: "moreUnlocks",
              events: [Cs]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return Os.j.getToasts().flatMap((ss => "achievement" === ss.kind ? [ss.card] : []))
      }
      enqueue(ss) {
        for (const [Cs, ts] of this.waiting.entries()) {
          const ks = ps(ts, ss);
          if (ks) return void(this.waiting[Cs] = ks)
        }
        this.waiting.push(ss), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((ss => !Os.j.joinAchievement((Cs => ps(Cs, ss))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && Os.j.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [ss, ...Cs] = this.waiting;
            this.waiting = Cs, Os.j.showAchievement("moreUnlocks" === ss.kind && 1 === ss.events.length ? {
              kind: "unlock",
              event: ss.events[0]
            } : ss)
          }
      }
    }({
      isAchievementsMenuOpen: () => Es.c.get("openEverythingMenuName") === os.s,
      isAnnounceable: ss => null !== Fs(ss, Ps.achievementClientState.getSnapshot()),
      getShownLimit: () => Es.c.get("isTouchScreen") ? 2 : 3
    });

    function gs() {
      const {
        openEverythingMenuName: ss,
        loadingOverlayVisible: Cs
      } = (0, Es.j)(["openEverythingMenuName", "loadingOverlayVisible"]), ts = ss === os.s;
      return (0, ks.useEffect)((() => {
        Ls.setHeld(Cs || ts)
      }), [Cs, ts]), (0, ks.useEffect)((() => Ls.attach(Ps.achievementClientState)), []), (0, ks.useEffect)((() => {
        ts && Ls.achievementsMenuOpened()
      }), [ts]), null
    }
  },
  44579: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Os,
      f: () => Ps,
      j: () => Es
    });
    const ks = 5e3;
    let os = null;

    function Es(ss) {
      os = {
        key: ss,
        atMs: performance.now()
      }
    }

    function Ps() {
      return os && performance.now() - os.atMs < ks ? os.key : null
    }

    function Os() {
      os = null
    }
  },
  44555: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps,
      d: () => Es
    });
    var ks = ts(39305);

    function os(ss, Cs) {
      let ts = 0;
      for (const Es in ss.unlocks) {
        var os;
        (null === (os = (0, ks.j)(Es)) || void 0 === os ? void 0 : os.scope) === Cs && ts++
      }
      return ts
    }

    function Es(ss) {
      const {
        creatorSet: Cs
      } = ss, ts = [];
      if (Cs) {
        const {
          scope: Es,
          name: Ps
        } = Cs.game, Os = Cs.achievements.map((Cs => {
          const ts = (0, ks.e)(Es, Cs.id),
            os = Object.hasOwn(ss.unlocks, ts) ? ss.unlocks[ts] : null,
            Ps = Object.hasOwn(ss.counters, ts) ? ss.counters[ts] : 0;
          return {
            key: ts,
            scope: Es,
            id: Cs.id,
            title: Cs.title,
            description: Cs.description,
            unlockedAt: os,
            progress: null === os && void 0 !== Cs.target ? {
              value: Math.min(Ps, Cs.target),
              target: Cs.target
            } : null
          }
        }));
        ts.push({
          scope: Es,
          name: Ps,
          current: !0,
          unlocked: os(ss, Es),
          total: Os.length,
          achievements: [...Os.filter((ss => null !== ss.unlockedAt)), ...Os.filter((ss => null === ss.unlockedAt))]
        })
      }
      for (const ks of ss.creatorGames) ks.scope !== (null === Cs || void 0 === Cs ? void 0 : Cs.game.scope) && ts.push({
        scope: ks.scope,
        name: ks.name,
        current: !1,
        unlocked: os(ss, ks.scope),
        total: null,
        achievements: []
      });
      return ts
    }

    function Ps(ss, Cs) {
      const ts = (0, ks.j)(Cs);
      if (!ts || !(0, ks.h)(ts.scope)) return null;
      const [os] = Es(ss), Ps = null !== os && void 0 !== os && os.current && os.scope === ts.scope ? os.achievements.find((ss => ss.key === Cs)) : void 0;
      return Ps ? {
        ...Ps,
        gameName: os.name
      } : null
    }
  },
  36629: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks
    });
    const ks = 10
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);