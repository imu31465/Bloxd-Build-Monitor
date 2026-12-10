export const id = 193;
export const ids = [193, 259];
export const modules = {
  40096: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Qs,
      g: () => xs,
      j: () => ks
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(4079),
      Es = Gs(40108),
      Ks = Gs(40124),
      bs = Gs(1389),
      os = Gs(40099),
      Zs = Gs(40120),
      Us = Gs(1481);

    function Ps(ss) {
      let {
        achievementKey: ws,
        unlockedAt: Gs
      } = ss;
      const {
        t: us,
        selectedLanguage: ns
      } = (0, bs.B)(), Ks = (0, cs.n)(ws), Ps = Es.g.getDefinition(ws);
      if (!Ks || !Ps) return null;
      const xs = null === Gs ? Ps.title : `${Ps.title}\n${us("achievements:unlockedOn",{date:(0,Zs.c)(ns.code,Gs)})}`;
      return (0, Us.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: xs,
        children: (0, Us.jsx)(os.e, {
          scope: Ks.scope,
          id: Ks.name,
          locked: !1
        })
      })
    }

    function xs(ss) {
      var ws;
      let {
        unlock: Gs,
        onPick: us
      } = ss;
      const {
        t: ns
      } = (0, bs.B)(), cs = null === Gs.achKey ? null : Es.g.getDefinition(Gs.achKey);
      if (null !== Gs.achKey && !cs) return null;
      const Ks = null !== Gs.achKey ? (0, Us.jsx)(Ps, {
        achievementKey: Gs.achKey,
        unlockedAt: Gs.achUnlockedAt
      }) : (0, Us.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: ns("achievements:secretTitle"),
        children: (0, Us.jsx)(qs, {
          scope: Gs.achScope
        })
      });
      return us ? (0, Us.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (ws = null === cs || void 0 === cs ? void 0 : cs.title) && void 0 !== ws ? ws : ns("achievements:secretTitle"),
        onClick: us,
        children: Ks
      }) : Ks
    }

    function qs(ss) {
      let {
        scope: ws
      } = ss;
      return (0, Us.jsx)(os.e, {
        scope: ws,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function ks(ss) {
      return Es.g.getKnownKeys(ss)
    }

    function Qs(ss) {
      let {
        showcase: ws,
        compact: Gs = !1,
        showsEmptySlots: us = !1,
        onPick: cs
      } = ss;
      const bs = ks(ws);
      return (0, Us.jsx)("div", {
        className: ns()("AchievementShowcaseBanner", {
          Compact: Gs
        }),
        children: Array.from({
          length: us ? Ks.g : bs.length
        }, ((ss, ws) => {
          const us = ws < bs.length ? bs[ws] : null,
            Ks = null === us ? null : Es.g.getDefinition(us),
            os = (0, Us.jsxs)(Us.Fragment, {
              children: [null !== us && (0, Us.jsx)(Ps, {
                achievementKey: us,
                unlockedAt: null
              }), !Gs && Ks && (0, Us.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: Ks.title
              })]
            });
          return cs && null !== us && Ks ? (0, Us.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": Ks.title,
            onClick: () => {
              cs(us)
            },
            children: os
          }, us) : (0, Us.jsx)("div", {
            className: ns()("AchievementShowcaseSlot", {
              Empty: null === Ks
            }),
            children: os
          }, null !== us && void 0 !== us ? us : `empty${ws}`)
        }))
      })
    }
  },
  55318: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      PlayerProfileAchievements: () => ys,
      default: () => Ds
    });
    Gs(40087);
    var us = Gs(67),
      ns = Gs(40134),
      cs = Gs(1389),
      Es = Gs(45470),
      Ks = Gs(45484),
      bs = Gs(45479),
      os = Gs(1618),
      Zs = Gs(45385),
      Us = Gs(45389),
      Ps = Gs(40127),
      xs = Gs(1481);

    function qs(ss) {
      let {
        player: ws,
        own: Gs,
        openOnKey: us
      } = ss;
      const ns = (0, Ps.g)({
        ...(0, Ps.b)(ws),
        achAll: !0
      });
      return (0, xs.jsx)(ks, {
        name: ws.name,
        state: ns,
        own: Gs,
        openOnKey: us
      })
    }

    function ks(ss) {
      let {
        name: ws,
        state: Gs,
        own: us = null,
        openOnKey: ns = null
      } = ss;
      const {
        t: Ks
      } = (0, cs.B)(), os = (0, Zs.c)(), Ps = "loaded" === Gs.status ? Gs.response : null, qs = (0, bs.i)(Ps, us), {
        snapshot: ks
      } = qs, Qs = {
        claims: qs.claims,
        saveShowcase: qs.saveShowcase,
        rarities: os,
        friends: null
      };
      return (0, xs.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, xs.jsxs)("div", {
          className: "PlayerAchievementsCabinetHeader",
          children: [(0, xs.jsx)("span", {
            className: "PlayerAchievementsCabinetTitle",
            children: Ks("achievements:playerAchievements", {
              name: ws
            })
          }), ks && (0, xs.jsx)(Es.d, {
            level: ks.level
          })]
        }), "loading" === Gs.status && (0, xs.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === Gs.status || Ps && !ks) && (0, xs.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: Ks("achievements:loadFailed")
        }), ks && (0, xs.jsx)(Us.b, {
          snapshot: ks,
          context: Qs,
          openOnKey: ns
        })]
      })
    }
    var Qs = Gs(45437),
      Ms = Gs(40096),
      ls = Gs(40120),
      Cs = Gs(40132),
      ms = Gs(1733),
      gs = Gs(45410);

    function rs(ss) {
      let {
        claim: ws,
        onClaim: Gs
      } = ss;
      const {
        t: us,
        selectedLanguage: ns
      } = (0, cs.B)(), Es = ns.code, Ks = (0, gs.f)(ws.keys.join()), bs = ws.keys.length, os = bs > 0, Zs = (0, ls.P)(us, Es, ws.xp);
      let Us = null;
      if (ws.inGames > 0) {
        const ss = {
          count: ws.inGames.toLocaleString(Es)
        };
        Us = null === ws.inGameScope ? us(os ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", ss) : us(os ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...ss,
          game: (0, ls.z)(us, ws.inGameScope)
        })
      }
      return (0, xs.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [bs > 0 && (0, xs.jsx)(ms.q, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: Ks.claiming,
          onClick: () => {
            Ks.send((() => Gs(ws.keys)))
          },
          children: [1 === bs ? us("achievements:profileClaimOne") : us("achievements:profileClaimMany", {
            count: bs.toLocaleString(Es)
          }), ...null === Zs ? [] : [Zs]].join(" \xb7 ")
        }), Ks.failed && (0, xs.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: us("achievements:claimFailed")
        }), null !== Us && (0, xs.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: Us
        })]
      })
    }

    function Ds(ss) {
      let {
        player: ws,
        isOwnProfile: Gs
      } = ss;
      const us = (0, Ps.g)((0, Ps.b)(ws));
      return (0, xs.jsx)(ys, {
        state: us,
        isOwnProfile: Gs,
        onClaim: Ks.e,
        onSeeAll: ss => {
          ! function(ss, ws) {
            let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            os.NotificationProvider.showCustomPopup({
              body: (0, xs.jsx)(qs, {
                player: ss,
                own: ws,
                openOnKey: Gs
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(ws, Gs ? bs.e : null, ss)
        }
      })
    }

    function ys(ss) {
      var ws;
      let {
        state: Gs,
        isOwnProfile: us,
        onClaim: ns,
        onSeeAll: Es
      } = ss;
      const {
        t: Ks
      } = (0, cs.B)(), bs = "loaded" === Gs.status ? Gs.response.achView : void 0;
      if (null === bs || bs && !(0, Cs.q)(bs, us)) return null;
      const os = "loaded" === Gs.status && us ? Gs.response.achOwnClaimable : null;
      return (0, xs.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, xs.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: Ks("achievements:tab")
        }), "loading" === Gs.status && (0, xs.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === Gs.status && (0, xs.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: Ks("achievements:loadFailed")
        }), bs && ((null !== (ws = bs.achXp) && void 0 !== ws ? ws : 0) > 0 || (0, Cs.o)(bs) ? (0, xs.jsx)(Fs, {
          view: bs,
          isOwnProfile: us,
          claim: os && (0, Cs.g)(os),
          onClaim: ns,
          onSeeAll: Es
        }) : (0, xs.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: Ks("achievements:noRecordYet")
        }))]
      })
    }

    function Fs(ss) {
      var ws;
      let {
        view: Gs,
        isOwnProfile: Ks,
        claim: bs,
        onClaim: os,
        onSeeAll: Zs
      } = ss;
      const {
        t: Us,
        selectedLanguage: Ps
      } = (0, cs.B)(), [qs, ks] = (0, us.useState)(!1), ms = (0, Ms.j)(Gs.achShowcase), gs = (0, Cs.k)(Gs), Ds = (0, Cs.h)(gs.length), ys = (0, Cs.e)(Gs);
      return (0, xs.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [ns.c && (0, xs.jsx)(Es.d, {
          level: (0, ns.e)(null !== (ws = Gs.achXp) && void 0 !== ws ? ws : 0),
          totalXp: Ks ? Gs.achXp : void 0
        }), bs && (0, xs.jsx)(rs, {
          claim: bs,
          onClaim: os
        }), (ms.length > 0 || Ks) && (0, xs.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, xs.jsx)(Ms.e, {
            showcase: ms,
            showsEmptySlots: Ks,
            onPick: Zs
          }), Ks && 0 === ms.length && (0, xs.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: Us("achievements:showcaseHint")
          })]
        }), gs.length > 0 && (0, xs.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (qs ? gs : gs.slice(0, Ds)).map((ss => (0, xs.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, xs.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, ls.z)(Us, ss.achScope)
            }), (0, xs.jsx)(Qs.c, {
              value: ss.achUnlocked,
              target: ss.achTotal,
              compact: !0
            })]
          }, ss.achScope)))
        }), Ds < gs.length && (0, xs.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": qs,
          onClick: () => {
            ks(!qs)
          },
          children: qs ? Us("achievements:showLess") : Us("achievements:moreGames", {
            count: (gs.length - Ds).toLocaleString(Ps.code)
          })
        }), ys.length > 0 && (0, xs.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, xs.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: Us("achievements:latest")
          }), ys.map(((ss, ws) => {
            var Gs;
            return (0, xs.jsx)(Ms.g, {
              unlock: ss,
              onPick: () => {
                Zs(ss.achKey)
              }
            }, null !== (Gs = ss.achKey) && void 0 !== Gs ? Gs : `secret${ws}`)
          }))]
        }), (0, xs.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            Zs(null)
          },
          children: Us("achievements:seeAll")
        })]
      })
    }
  },
  40132: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Ps,
      g: () => bs,
      h: () => Us,
      k: () => os,
      o: () => Es,
      q: () => Ks
    });
    var us = Gs(40108),
      ns = Gs(4087),
      cs = Gs(4079);

    function Es(ss) {
      return ss.achRecent.length > 0 || ss.achSets.some((ss => ss.achUnlocked > 0))
    }

    function Ks(ss, ws) {
      var Gs;
      return ws || (null !== (Gs = ss.achXp) && void 0 !== Gs ? Gs : 0) > 0 || Es(ss)
    }

    function bs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : us.g;
      const Gs = [],
        Es = [];
      let Ks = 0;
      for (const us of ss) {
        const ss = ws.getDefinition(us);
        ss && (ws.isClaimableIn(us, []) ? (Gs.push(us), Ks += (0, ns.Z)(ss)) : Es.push((0, cs.n)(us).scope))
      }
      if (0 === Gs.length && 0 === Es.length) return null;
      const bs = new Set(Es);
      return {
        keys: Gs,
        xp: Ks,
        inGames: Es.length,
        inGameScope: 1 === bs.size ? [...bs][0] : null
      }
    }

    function os(ss) {
      return ss.achSets.filter((ss => ss.achScope !== ns.db && ss.achUnlocked > 0)).sort(((ss, ws) => ws.achUnlocked - ss.achUnlocked || ws.achUnlocked / ws.achTotal - ss.achUnlocked / ss.achTotal))
    }
    const Zs = 4;

    function Us(ss) {
      return ss > Zs + 1 ? Zs : ss
    }

    function Ps(ss) {
      return ss.achRecent.filter((ws => null === ws.achKey || !ss.achShowcase.includes(ws.achKey)))
    }
  },
  11432: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks,
      e: () => bs
    });
    var us = Gs(22),
      ns = Gs(1593),
      cs = Gs(100);
    const Es = {
      blockMined: {
        pattern: [18],
        priority: 1,
        minGapMs: 120
      },
      hitLanded: {
        pattern: [20],
        priority: 2,
        minGapMs: 80
      },
      damageTaken: {
        pattern: [45],
        priority: 3,
        minGapMs: 250
      },
      fishBite: {
        pattern: null,
        priority: 3,
        minGapMs: 0
      },
      death: {
        pattern: [60, 70, 120],
        priority: 4,
        minGapMs: 0
      },
      lockReady: {
        pattern: [8],
        priority: 2,
        minGapMs: 0
      },
      lockLocked: {
        pattern: [15, 50, 15],
        priority: 2,
        minGapMs: 0
      },
      autorunLedgeStop: {
        pattern: [40],
        priority: 3,
        minGapMs: 0
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function Ks() {
      return (0, cs.isMobile)() && "function" === typeof navigator.vibrate
    }
    const bs = new class {
      constructor(ss) {
        this.deps = ss, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ss, ws) {
        var Gs;
        if (!this.deps.enabled()) return;
        const us = Es[ss],
          ns = null !== ws && void 0 !== ws ? ws : us.pattern;
        if (null === ns) return void console.warn("No vibration pattern for", ss);
        const cs = this.deps.now();
        cs - this.lastAnyAt < 40 && us.priority < this.playingPriority || cs - (null !== (Gs = this.lastAt.get(ss)) && void 0 !== Gs ? Gs : -1 / 0) < us.minGapMs || cs < this.playingUntil && us.priority < this.playingPriority || (this.lastAt.set(ss, cs), this.lastAnyAt = cs, this.playingUntil = cs + ns.reduce(((ss, ws) => ss + ws), 0), this.playingPriority = us.priority, this.deps.vibrate(ns))
      }
    }({
      vibrate: ss => {
        navigator.vibrate([...ss])
      },
      now: () => performance.now(),
      enabled: () => Ks() && us.e.get("isTouchScreen") && us.e.get("clientEscMenuOptions").vibration && !(0, ns.c)()
    })
  },
  37437: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => us
    });
    const us = 10
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);