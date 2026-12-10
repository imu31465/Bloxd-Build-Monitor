export const id = 261;
export const ids = [259, 261];
export const modules = {
  45454: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => xs,
      f: () => Us
    });
    Gs(45457);
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1389),
      Es = Gs(40099),
      Ks = Gs(45437),
      bs = Gs(40120),
      os = Gs(45466),
      Zs = Gs(1481);

    function Us() {
      const {
        t: ss
      } = (0, cs.B)();
      return (0, Zs.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: ss("achievements:unverifiedHint"),
        children: ss("achievements:unverified")
      })
    }

    function Ps(ss) {
      let {
        snapshot: ws
      } = ss;
      const {
        t: Gs,
        selectedLanguage: us
      } = (0, cs.B)(), Es = us.code, Ks = (0, os.g)(ws);
      return (0, Zs.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, Zs.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === Ks.length ? Gs("achievements:creatorGamesEmpty") : Gs("achievements:creatorGamesNotice")
        }), Ks.map((ss => (0, Zs.jsxs)("section", {
          className: ns()("AchievementCreatorGame", {
            Current: ss.current
          }),
          children: [(0, Zs.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, Zs.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: ss.name
            }), (0, Zs.jsx)(Us, {}), (0, Zs.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === ss.total ? Gs("achievements:creatorUnlockedCount", {
                count: ss.unlocked.toLocaleString(Es)
              }) : Gs("achievements:unlockedCount", {
                unlocked: ss.unlocked.toLocaleString(Es),
                total: ss.total.toLocaleString(Es)
              })
            })]
          }), ss.achievements.map((ss => (0, Zs.jsx)(qs, {
            view: ss
          }, ss.key)))]
        }, ss.scope)))]
      })
    }

    function xs(ss) {
      let {
        snapshot: ws
      } = ss;
      const {
        t: Gs
      } = (0, cs.B)();
      return 0 === (0, os.g)(ws).length ? null : (0, Zs.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, Zs.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: Gs("achievements:creatorGames")
        }), (0, Zs.jsx)(Ps, {
          snapshot: ws
        })]
      })
    }

    function qs(ss) {
      let {
        view: ws
      } = ss;
      const {
        t: Gs,
        selectedLanguage: us
      } = (0, cs.B)(), os = null === ws.unlockedAt;
      return (0, Zs.jsxs)("div", {
        className: ns()("AchievementRow", {
          Locked: os
        }),
        children: [(0, Zs.jsx)(Es.e, {
          className: "AchievementRowIcon",
          scope: ws.scope,
          id: ws.id,
          locked: os
        }), (0, Zs.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Zs.jsx)("span", {
            className: "AchievementRowTitle",
            children: ws.title
          }), (0, Zs.jsx)("span", {
            className: "AchievementRowDescription",
            children: ws.description
          }), (0, Zs.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [ws.progress && (0, Zs.jsx)(Ks.c, {
              value: ws.progress.value,
              target: ws.progress.target
            }), null !== ws.unlockedAt && (0, Zs.jsx)("span", {
              children: Gs("achievements:unlockedOn", {
                date: (0, bs.c)(us.code, ws.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45417: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => bs,
      f: () => Ks
    });
    var us = Gs(4087),
      ns = Gs(1389),
      cs = Gs(40120),
      Es = Gs(1481);

    function Ks(ss) {
      return `AchievementDifficulty-${ss}`
    }

    function bs(ss) {
      let {
        difficulty: ws,
        labelShown: Gs = !0
      } = ss;
      const {
        t: bs
      } = (0, ns.B)(), os = us.g.indexOf(ws) + 1;
      return (0, Es.jsxs)("span", {
        className: `AchievementDifficultyPips ${Ks(ws)}`,
        children: [(0, Es.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: us.g.map(((ss, ws) => (0, Es.jsx)("span", {
            className: ws < os ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, ss)))
        }), (0, Es.jsx)("span", {
          className: Gs ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, cs.q)(bs, ws)
        })]
      })
    }
  },
  40099: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ms
    });
    var us = Gs(67),
      ns = Gs(1294),
      cs = Gs.n(ns),
      Es = Gs(40108),
      Ks = Gs(4079),
      bs = Gs(4087);
    const os = new Map([
      [bs.db, () => Gs.e(355).then((() => Gs(55016))).then((ss => ss.default))]
    ]);
    var Zs = Gs(1656),
      Us = Gs(1481);
    const Ps = new Map;

    function xs(ss) {
      var ws;
      const [Gs, ns] = (0, us.useState)(null);
      return (0, us.useEffect)((() => {
        if (null === ss || Ps.has(ss) || ! function(ss) {
            return os.has(ss)
          }(ss)) return;
        let ws = !0;
        return async function(ss) {
          const ws = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : os).get(ss);
          return ws ? ws().catch((ws => (console.error(`Failed to load achievement art for ${ss}`, ws), null))) : null
        }(ss).then((Gs => {
          null !== Gs && (Ps.set(ss, Gs), ws && ns({
            scope: ss,
            art: Gs
          }))
        })), () => {
          ws = !1
        }
      }), [ss]), null === ss ? null : (null === Gs || void 0 === Gs ? void 0 : Gs.scope) === ss ? Gs.art : null !== (ws = Ps.get(ss)) && void 0 !== ws ? ws : null
    }
    const qs = 128;
    let ks = 0;

    function Qs(ss) {
      let {
        src: ws,
        silhouette: Gs
      } = ss;
      const [ns] = (0, us.useState)((() => ks++)), [cs, Es] = (0, us.useState)(!1);
      if (cs) return null;
      const Ks = `AchievementArtOutline${ns}${Gs?"Silhouette":""}`;
      return (0, Us.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, Us.jsxs)("filter", {
          id: Ks,
          colorInterpolationFilters: "sRGB",
          children: [(0, Us.jsx)("feComponentTransfer", {
            in: Gs ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, Us.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, Us.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Gs ? (0, Us.jsxs)(Us.Fragment, {
            children: [(0, Us.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, Us.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, Us.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, Us.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, Us.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, Ks), (0, Us.jsx)("image", {
          href: ws,
          width: qs,
          height: qs,
          filter: `url(#${Ks})`,
          onError: () => {
            Es(!0)
          }
        })]
      })
    }
    const Ms = (0, us.memo)((function(ss) {
      let {
        scope: ws,
        id: Gs,
        locked: us,
        hidden: ns = !1,
        lockBadge: bs = !0,
        className: os
      } = ss;
      const Ps = xs(ns ? null : ws),
        qs = Ps && Object.hasOwn(Ps, Gs) ? Ps[Gs] : null,
        ks = ns ? null : function(ss, ws) {
          var Gs, us;
          return null !== (Gs = null === (us = Es.g.getDefinition((0, Ks.h)(ss, ws))) || void 0 === us ? void 0 : us.category) && void 0 !== Gs ? Gs : null
        }(ws, Gs);
      return (0, Us.jsxs)("span", {
        className: cs()("AchievementIcon", ks && `AchievementTile-${ks}`, os, {
          AchievementIconLocked: us
        }),
        "aria-hidden": "true",
        children: [(0, Us.jsxs)("span", {
          className: "AchievementIconFace",
          children: [ns && (0, Us.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== qs && (0, Us.jsx)(Qs, {
            src: qs,
            silhouette: us
          }, qs)]
        }), us && bs && (0, Us.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, Us.jsx)(Zs.e, {
            name: "lock"
          })
        })]
      })
    }))
  },
  45437: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(1389),
      Es = Gs(1481);

    function Ks(ss) {
      let {
        value: ws,
        target: Gs,
        compact: us = !1
      } = ss;
      const {
        t: Ks,
        selectedLanguage: bs
      } = (0, cs.B)(), os = Ks("achievements:progress", {
        value: ws.toLocaleString(bs.code),
        target: Gs.toLocaleString(bs.code)
      });
      return (0, Es.jsxs)("div", {
        className: ns()("AchievementProgress", {
          Compact: us
        }),
        children: [(0, Es.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Gs,
          "aria-valuenow": ws,
          "aria-valuetext": os,
          children: (0, Es.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*ws/Gs)}%`
            }
          })
        }), (0, Es.jsx)("span", {
          className: "AchievementProgressLabel",
          children: os
        })]
      })
    }
  },
  57015: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => Ws
    });
    var us = Gs(67),
      ns = Gs(405),
      cs = Gs(22),
      Es = Gs(45350),
      Ks = Gs(1945),
      bs = Gs(45355);

    function os(ss) {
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

    function Zs(ss, ws) {
      return "moreUnlocks" === ss.kind && "moreUnlocks" === ws.kind ? {
        kind: "moreUnlocks",
        events: [...ss.events, ...ws.events]
      } : "claimed" === ss.kind && "claimed" === ws.kind ? {
        kind: "claimed",
        claimed: (0, bs.g)(ss.claimed, ws.claimed)
      } : null
    }
    var Us = Gs(1960),
      Ps = (Gs(40087), Gs(1294)),
      xs = Gs.n(Ps),
      qs = Gs(129),
      ks = Gs(4079),
      Qs = Gs(40108),
      Ms = Gs(4087),
      ls = Gs(1389),
      Cs = Gs(2675),
      ms = Gs(2682),
      gs = Gs(45385),
      rs = Gs(45488),
      Ds = Gs(45454),
      ys = Gs(40099),
      Fs = Gs(45417),
      zs = Gs(40120),
      Os = Gs(45466),
      Is = Gs(1481);

    function es(ss, ws) {
      var Gs;
      const us = null !== (Gs = (0, qs.b)(ws.companions, ss)) && void 0 !== Gs ? Gs : null,
        ns = (0, Os.e)(ws, ss);
      if (ns) {
        const {
          scope: ws,
          id: Gs,
          title: cs,
          description: Es,
          gameName: Ks
        } = ns;
        return {
          key: ss,
          scope: ws,
          id: Gs,
          title: cs,
          description: Es,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: Ks,
          companion: us
        }
      }
      const cs = (0, ks.n)(ss),
        Es = Qs.g.getDefinition(ss);
      return cs && Es ? {
        key: ss,
        scope: cs.scope,
        id: cs.name,
        title: Es.title,
        description: Es.description,
        difficulty: (0, Ms.J)(Es),
        claimXp: (0, Ms.Z)(Es),
        reward: Qs.g.getReward(ss),
        creatorGameName: null,
        companion: us
      } : (console.warn(`No achievement ${ss} to announce`), null)
    }

    function Bs(ss) {
      return ss.reduce(((ss, ws) => Ms.g.indexOf(ws.difficulty) > Ms.g.indexOf(ss.difficulty) ? ws : ss))
    }

    function Hs(ss) {
      return ss.filter((ss => null !== ss && "" !== ss)).join(" \xb7 ")
    }

    function Ts(ss, ws, Gs, us, ns, cs) {
      const Es = us.length.toLocaleString(ws);
      if ("claimed" === Gs.kind) {
        const ns = Hs((0, zs.J)(ss, ws, Gs.claimed.xp, Gs.claimed.rewards)),
          cs = "" === ns ? null : ns;
        return 1 === us.length ? {
          name: us[0].title,
          happened: ss("achievements:toastClaimedOne"),
          gains: cs,
          description: null
        } : {
          name: ss("achievements:toastClaimedMany", {
            count: Es
          }),
          happened: null,
          gains: cs,
          description: null
        }
      }
      const Ks = function(ss, ws, Gs, us) {
          const ns = Gs.filter((ss => us.unclaimed.includes(ss.key)));
          let cs = 0;
          for (const bs of ns) cs += bs.claimXp;
          const Es = ss => us.rewardScopes.includes(ss.scope),
            [Ks] = ns;
          if (1 === ns.length && Ks.reward && !Es(Ks)) return (0, zs.L)(ss, ws, cs, [Ks.reward], Ks.scope);
          const os = (0, bs.k)(ns.map((ss => Es(ss) ? ss.reward : null)));
          return (0, zs.L)(ss, ws, cs, os, null)
        }(ss, ws, us, ns),
        os = cs && null !== Ks ? ss("achievements:toastToClaim", {
          what: Ks
        }) : Ks;
      if ("backfill" === Gs.kind) return {
        name: (0, zs.G)(ss, ws, Gs.backfill.scope, Gs.backfill.keys),
        happened: null,
        gains: os,
        description: null
      };
      if ("unlock" === Gs.kind || 1 === us.length) {
        const [ws] = us;
        if (null !== ws.creatorGameName) return {
          name: ws.title,
          happened: (0, Is.jsxs)(Is.Fragment, {
            children: [(0, Is.jsx)(Ds.f, {}), Hs([ss("achievements:toastCreator"), ws.creatorGameName])]
          }),
          gains: null,
          description: ws.description
        };
        const Gs = null === ws.companion ? ss("achievements:toastUnlocked") : ss("achievements:toastUnlockedWith", {
          name: ws.companion
        });
        return {
          name: ws.title,
          happened: (0, Is.jsxs)(Is.Fragment, {
            children: [(0, Is.jsx)(Fs.c, {
              difficulty: ws.difficulty,
              labelShown: !1
            }), Gs]
          }),
          gains: os,
          description: `${(0,zs.z)(ss,ws.scope)} \xb7 ${ws.description}`
        }
      }
      return {
        name: ss("achievements:toastMoreUnlocked", {
          count: Es
        }),
        happened: null,
        gains: os,
        description: null
      }
    }

    function hs(ss, ws) {
      return "claimed" !== ss.kind && os(ss).some((ss => ws.claimable.includes(ss)))
    }

    function Ss(ss) {
      const ws = function(ss, ws) {
        const Gs = os(ss).flatMap((ss => {
          var Gs;
          return ws.claimable.includes(ss) && null !== (Gs = es(ss, ws)) && void 0 !== Gs ? Gs : []
        }));
        return Gs.length > 0 ? Bs(Gs).key : null
      }(ss, Es.achievementClientState.getSnapshot());
      null !== ws && (0, rs.h)(ws), cs.e.set({
        openEverythingMenuName: ns.C
      })
    }
    var ts = Gs(4070);
    (0, Us.k)({
      View: function(ss) {
        let {
          toastKey: ws,
          card: Gs,
          showKeys: ns,
          hide: cs
        } = ss;
        const {
          t: Es,
          selectedLanguage: bs
        } = (0, ls.B)(), Zs = (0, gs.g)(), Us = hs(Gs, Zs);
        (0, us.useEffect)((() => {
          ns && Us && Ks.g.noteActionShown(ws, ms.J)
        }), [ws, Gs, ns, Us]);
        const Ps = os(Gs).flatMap((ss => {
          var ws;
          return null !== (ws = es(ss, Zs)) && void 0 !== ws ? ws : []
        }));
        if (0 === Ps.length) return null;
        const qs = Bs(Ps),
          {
            name: ks,
            happened: Qs,
            gains: Ms,
            description: rs
          } = Ts(Es, bs.code, Gs, Ps, Zs, Us);
        return (0, Is.jsxs)("div", {
          className: xs()("NotificationToast NotificationToastNamed AchievementNotificationToast", (0, Fs.f)(qs.difficulty)),
          children: [(0, Is.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, Is.jsx)(ys.e, {
              className: "AchievementNotificationToastIcon",
              scope: qs.scope,
              id: qs.id,
              locked: !1
            })
          }), (0, Is.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== rs && void 0 !== rs ? rs : void 0,
            children: [(0, Is.jsx)("div", {
              className: "NotificationToastName",
              children: ks
            }), [Qs, Ms].map(((ss, ws) => ss && (0, Is.jsx)("div", {
              className: "NotificationToastStatus",
              children: (0, Is.jsx)("span", {
                children: ss
              })
            }, ws)))]
          }), (0, Is.jsx)(Cs.d, {
            action: Us ? {
              label: Es("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                Ss(Gs), cs()
              }
            } : null,
            showKeys: ns,
            hide: cs
          })]
        })
      },
      isClaimable: ss => hs(ss, Es.achievementClientState.getSnapshot()),
      show: Ss
    });
    const Rs = new class {
      constructor(ss) {
        this.options = ss, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(ss) {
        const ws = [ss.onUnlock((ss => {
          this.push(ss)
        })), ss.onBackfill((ss => {
          this.pushBackfill(ss)
        })), ss.onClaimed((ss => {
          this.pushClaimed(ss)
        })), ss.subscribe((() => {
          !0 === ss.getSnapshot().hidden && this.clear()
        })), Ks.g.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const ss of ws) ss();
          this.clear()
        }
      }
      setHeld(ss) {
        this.isHeld = ss, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((ss => "claimed" === ss.kind)), Ks.g.hideAchievements((ss => "claimed" !== ss.kind))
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
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], Ks.g.hideAchievements((() => !0))
      }
      flush() {
        const ss = this.pending.filter((ss => {
          var ws, Gs, us;
          return this.options.isAnnounceable(ss.key) && (null === (ws = null === (Gs = (us = this.options).announcesUnlock) || void 0 === Gs ? void 0 : Gs.call(us, ss.key)) || void 0 === ws || ws)
        }));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const ws of ss) {
            const ss = this.getCards(),
              Gs = ss.filter((ss => "unlock" === ss.kind)).length < 3 && !ss.some((ss => "moreUnlocks" === ss.kind));
            this.enqueue(Gs ? {
              kind: "unlock",
              event: ws
            } : {
              kind: "moreUnlocks",
              events: [ws]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return Ks.g.getToasts().flatMap((ss => "achievement" === ss.kind ? [ss.card] : []))
      }
      enqueue(ss) {
        for (const [ws, Gs] of this.waiting.entries()) {
          const us = Zs(Gs, ss);
          if (us) return void(this.waiting[ws] = us)
        }
        this.waiting.push(ss), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((ss => !Ks.g.joinAchievement((ws => Zs(ws, ss))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && Ks.g.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [ss, ...ws] = this.waiting;
            this.waiting = ws, Ks.g.showAchievement("moreUnlocks" === ss.kind && 1 === ss.events.length ? {
              kind: "unlock",
              event: ss.events[0]
            } : ss)
          }
      }
    }({
      isAchievementsMenuOpen: () => cs.e.get("openEverythingMenuName") === ns.C,
      isAnnounceable: ss => null !== es(ss, Es.achievementClientState.getSnapshot()),
      announcesUnlock: ts.h,
      getShownLimit: () => cs.e.get("isTouchScreen") ? 2 : 3
    });

    function Ws() {
      const {
        openEverythingMenuName: ss,
        loadingOverlayVisible: ws
      } = (0, cs.t)(["openEverythingMenuName", "loadingOverlayVisible"]), Gs = ss === ns.C;
      return (0, us.useEffect)((() => {
        Rs.setHeld(ws || Gs)
      }), [ws, Gs]), (0, us.useEffect)((() => Rs.attach(Es.achievementClientState)), []), (0, us.useEffect)((() => {
        Gs && Rs.achievementsMenuOpened()
      }), [Gs]), null
    }
  },
  45385: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Us,
      g: () => os,
      j: () => xs
    });
    var us = Gs(67),
      ns = Gs(45350);

    function cs(ss) {
      let {
        achRarities: ws
      } = ss;
      return new Map(Object.entries(ws).map((ss => {
        let [ws, {
          achPercent: Gs,
          achTier: us
        }] = ss;
        return [ws, {
          percent: Gs,
          tier: us
        }]
      })))
    }
    var Es = Gs(1798),
      Ks = Gs(1315),
      bs = Gs(22);

    function os() {
      const [ss, ws] = (0, us.useState)((() => ns.achievementClientState.getSnapshot()));
      return (0, us.useEffect)((() => (ws(ns.achievementClientState.getSnapshot()), ns.achievementClientState.subscribe((() => {
        ws(ns.achievementClientState.getSnapshot())
      })))), []), ss
    }
    const Zs = new class {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = ss, this.now = ws, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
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
          this.mocked || this.set(cs(ss))
        }), (ss => {
          console.error("Failed to load achievement rarities", ss)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(ss) {
        this.mocked = !0, this.set(cs(ss))
      }
      set(ss) {
        this.rarities = ss;
        for (const ws of this.listeners) ws()
      }
    }((async () => Es.e.makeSocialApiRequest("/social/get-achievement-rarity", await Ks.userContextManager.getCurrentUserContext())));

    function Us() {
      const [ss, ws] = (0, us.useState)((() => Zs.get()));
      return (0, us.useEffect)((() => (Zs.load(), ws(Zs.get()), Zs.subscribe((() => {
        ws(Zs.get())
      })))), []), ss
    }
    const Ps = (0, us.createContext)(null);

    function xs() {
      const ss = (0, us.useContext)(Ps),
        {
          gameState: ws
        } = (0, bs.t)(["gameState"]),
        {
          hasRecord: Gs
        } = os();
      return null !== ss && void 0 !== ss ? ss : "inGame" === ws && Gs
    }
  },
  40120: (ss, ws, Gs) => {
    Gs.d(ws, {
      A: () => Qs,
      C: () => rs,
      F: () => ks,
      G: () => os,
      J: () => Ps,
      L: () => xs,
      P: () => Us,
      T: () => ys,
      c: () => ms,
      e: () => gs,
      i: () => bs,
      m: () => Ms,
      q: () => qs,
      s: () => Ds,
      u: () => ls,
      x: () => Cs,
      z: () => Es
    });
    var us = Gs(4087),
      ns = Gs(4079),
      cs = Gs(4604);

    function Es(ss, ws) {
      return ss(`achievements:set_${ws}`)
    }
    const Ks = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function bs(ss, ws, Gs) {
      let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const cs = ss(Ks[ws], {
        game: Es(ss, Gs),
        minutes: us.o
      });
      return null === ns ? cs : ss("achievements:countsInWithMaxPerMinute", {
        where: cs,
        max: ns
      })
    }

    function os(ss, ws, Gs, cs) {
      const Ks = cs.filter((ss => {
        var ws;
        return (null === (ws = (0, ns.n)(ss)) || void 0 === ws ? void 0 : ws.scope) === Gs
      })).length;
      if (Gs === us.db) return 1 === Ks ? ss("achievements:toastBackfillAccountOne") : ss("achievements:toastBackfillAccountMany", {
        count: Ks.toLocaleString(ws)
      });
      const bs = Es(ss, Gs);
      return 1 === Ks ? ss("achievements:toastBackfillOne", {
        game: bs
      }) : ss("achievements:toastBackfillMany", {
        count: Ks.toLocaleString(ws),
        game: bs
      })
    }

    function Zs(ss, ws, Gs) {
      const us = Gs.amount.toLocaleString(ws);
      return 1 === Gs.amount ? ss(`achievements:reward_${Gs.currency}_one`, {
        count: us
      }) : ss(`achievements:reward_${Gs.currency}_many`, {
        count: us
      })
    }

    function Us(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return Gs <= 0 || null === (0, cs.e)(us) ? null : ss("achievements:seasonPassXp", {
        xp: Gs.toLocaleString(ws)
      })
    }

    function Ps(ss, ws, Gs, us) {
      const ns = Us(ss, ws, Gs),
        cs = null === ns ? [] : [ns];
      for (const Es of us) cs.push(Zs(ss, ws, Es));
      return cs
    }

    function xs(ss, ws, Gs, us, ns) {
      const cs = Ps(ss, ws, Gs, us);
      if (0 === cs.length) return null;
      const Ks = 1 === cs.length ? cs[0] : ss("achievements:claimAnd", {
        first: cs.slice(0, -1).join(", "),
        last: cs.at(-1)
      });
      return null === ns ? Ks : ss("achievements:toastClaimIn", {
        what: Ks,
        game: Es(ss, ns)
      })
    }

    function qs(ss, ws) {
      return ss(`achievements:difficulty_${ws}`)
    }

    function ks(ss, ws) {
      return ws.hidden ? ss("achievements:secretTitle") : ws.definition.title
    }

    function Qs(ss, ws) {
      return ss("achievements:tier", {
        tier: `${ws.index}/${ws.count}`
      })
    }

    function Ms(ss, ws) {
      return ws.hidden ? ws.definition.hint ? ss("achievements:secretHint", {
        hint: ws.definition.hint
      }) : "" : ws.definition.description
    }

    function ls(ss, ws) {
      return null !== ws.unlockedAt || ws.hidden || null === ws.progressLimit ? null : ss(`achievements:progressLimit_${ws.progressLimit}`)
    }

    function Cs(ss, ws, Gs) {
      const us = ss(`achievements:rarity_${Gs.tier}`);
      if (Gs.percent > 0 && Gs.percent < .1) return ss("achievements:rarityUnderTenth", {
        tier: us
      });
      const ns = Gs.percent < 1 ? 1 : 0;
      return ss("achievements:rarityLine", {
        tier: us,
        percent: (Math.floor(Gs.percent * 10 ** ns) / 10 ** ns).toLocaleString(ws, {
          maximumFractionDigits: ns
        })
      })
    }

    function ms(ss, ws) {
      return new Date(1e3 * ws).toLocaleDateString(ss, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function gs(ss, ws) {
      return new Date(ws).toLocaleDateString(ss, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function rs(ss, ws, Gs) {
      return ss(`achievements:timeLeft_${Gs.unit}`, {
        count: Gs.count.toLocaleString(ws)
      })
    }

    function Ds(ss, ws, Gs) {
      return ss("achievements:endsIn", {
        time: rs(ss, ws, Gs)
      })
    }

    function ys(ss, ws, Gs) {
      return ss("achievements:levelProgress", {
        value: Gs.xpIntoLevel.toLocaleString(ws),
        target: Gs.xpForNextLevel.toLocaleString(ws),
        next: (Gs.level + 1).toLocaleString(ws)
      })
    }
  },
  40087: (ss, ws, Gs) => {
    const us = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, Gs(1389).e)(us)
  },
  45488: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks,
      g: () => Es,
      h: () => cs
    });
    const us = 5e3;
    let ns = null;

    function cs(ss) {
      ns = {
        key: ss,
        atMs: performance.now()
      }
    }

    function Es() {
      return ns && performance.now() - ns.atMs < us ? ns.key : null
    }

    function Ks() {
      ns = null
    }
  },
  45466: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es,
      g: () => cs
    });
    var us = Gs(4079);

    function ns(ss, ws) {
      let Gs = 0;
      for (const cs in ss.unlocks) {
        var ns;
        (null === (ns = (0, us.n)(cs)) || void 0 === ns ? void 0 : ns.scope) === ws && Gs++
      }
      return Gs
    }

    function cs(ss) {
      const {
        creatorSet: ws
      } = ss, Gs = [];
      if (ws) {
        const {
          scope: cs,
          name: Es
        } = ws.game, Ks = ws.achievements.map((ws => {
          const Gs = (0, us.h)(cs, ws.id),
            ns = Object.hasOwn(ss.unlocks, Gs) ? ss.unlocks[Gs] : null,
            Es = Object.hasOwn(ss.counters, Gs) ? ss.counters[Gs] : 0;
          return {
            key: Gs,
            scope: cs,
            id: ws.id,
            title: ws.title,
            description: ws.description,
            unlockedAt: ns,
            progress: null === ns && void 0 !== ws.target ? {
              value: Math.min(Es, ws.target),
              target: ws.target
            } : null
          }
        }));
        Gs.push({
          scope: cs,
          name: Es,
          current: !0,
          unlocked: ns(ss, cs),
          total: Ks.length,
          achievements: [...Ks.filter((ss => null !== ss.unlockedAt)), ...Ks.filter((ss => null === ss.unlockedAt))]
        })
      }
      for (const us of ss.creatorGames) us.scope !== (null === ws || void 0 === ws ? void 0 : ws.game.scope) && Gs.push({
        scope: us.scope,
        name: us.name,
        current: !1,
        unlocked: ns(ss, us.scope),
        total: null,
        achievements: []
      });
      return Gs
    }

    function Es(ss, ws) {
      const Gs = (0, us.n)(ws);
      if (!Gs || !(0, us.j)(Gs.scope)) return null;
      const [ns] = cs(ss), Es = null !== ns && void 0 !== ns && ns.current && ns.scope === Gs.scope ? ns.achievements.find((ss => ss.key === ws)) : void 0;
      return Es ? {
        ...Es,
        gameName: ns.name
      } : null
    }
  },
  37437: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us
    });
    const us = 10
  },
  45457: () => {}
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);