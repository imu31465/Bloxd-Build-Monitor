export const id = 187;
export const ids = [187, 250];
export const modules = {
  39363: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Fs,
      h: () => ws,
      j: () => Vs
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(39395),
      Ys = xs(39389),
      Xs = xs(39407),
      rs = xs(1418),
      Es = xs(39366),
      qs = xs(39398),
      Ns = xs(1518);

    function Ks(ss) {
      let {
        achievementKey: ds,
        unlockedAt: xs
      } = ss;
      const {
        t: fs,
        selectedLanguage: Bs
      } = (0, rs.I)(), Xs = (0, Gs.k)(ds), Ks = Ys.f.getDefinition(ds);
      if (!Xs || !Ks) return null;
      const ws = null === xs ? Ks.title : `${Ks.title}\n${fs("achievements:unlockedOn",{date:(0,qs.b)(Bs.code,xs)})}`;
      return (0, Ns.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: ws,
        children: (0, Ns.jsx)(Es.d, {
          scope: Xs.scope,
          id: Xs.name,
          locked: !1
        })
      })
    }

    function ws(ss) {
      let {
        unlock: ds
      } = ss;
      const {
        t: xs
      } = (0, rs.I)();
      return null !== ds.achKey ? (0, Ns.jsx)(Ks, {
        achievementKey: ds.achKey,
        unlockedAt: ds.achUnlockedAt
      }) : (0, Ns.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: xs("achievements:secretTitle"),
        children: (0, Ns.jsx)(Ls, {
          scope: ds.achScope
        })
      })
    }

    function Ls(ss) {
      let {
        scope: ds
      } = ss;
      return (0, Ns.jsx)(Es.d, {
        scope: ds,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function Vs(ss) {
      return Ys.f.getKnownKeys(ss)
    }

    function Fs(ss) {
      let {
        showcase: ds,
        compact: xs = !1,
        showsEmptySlots: fs = !1
      } = ss;
      const Gs = Vs(ds);
      return (0, Ns.jsx)("div", {
        className: Bs()("AchievementShowcaseBanner", {
          Compact: xs
        }),
        children: Array.from({
          length: fs ? Xs.g : Gs.length
        }, ((ss, ds) => {
          const fs = ds < Gs.length ? Gs[ds] : null,
            Xs = null === fs ? null : Ys.f.getDefinition(fs);
          return (0, Ns.jsxs)("div", {
            className: Bs()("AchievementShowcaseSlot", {
              Empty: null === Xs
            }),
            children: [null !== fs && (0, Ns.jsx)(Ks, {
              achievementKey: fs,
              unlockedAt: null
            }), !xs && Xs && (0, Ns.jsx)("span", {
              className: "AchievementShowcaseSlotTitle",
              children: Xs.title
            })]
          }, null !== fs && void 0 !== fs ? fs : `empty${ds}`)
        }))
      })
    }
  },
  54272: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      PlayerProfileAchievements: () => Ss,
      default: () => Rs
    });
    xs(39358);
    var fs = xs(66),
      Bs = xs(39431),
      Gs = xs(1418),
      Ys = xs(44763),
      Xs = xs(44773),
      rs = xs(44765),
      Es = xs(1636),
      qs = xs(44677),
      Ns = xs(44682),
      Ks = xs(39424),
      ws = xs(1518);

    function Ls(ss) {
      let {
        player: ds,
        own: xs
      } = ss;
      const fs = (0, Ks.i)({
        ...(0, Ks.d)(ds),
        achAll: !0
      });
      return (0, ws.jsx)(Vs, {
        name: ds.name,
        state: fs,
        own: xs
      })
    }

    function Vs(ss) {
      let {
        name: ds,
        state: xs,
        own: fs = null
      } = ss;
      const {
        t: Bs
      } = (0, Gs.I)(), Xs = (0, qs.c)(), Es = "loaded" === xs.status ? xs.response : null, Ks = (0, rs.g)(Es, fs), {
        snapshot: Ls
      } = Ks, Vs = {
        claims: Ks.claims,
        saveShowcase: Ks.saveShowcase,
        rarities: Xs,
        friends: null
      };
      return (0, ws.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, ws.jsxs)("div", {
          className: "PlayerAchievementsCabinetHeader",
          children: [(0, ws.jsx)("span", {
            className: "PlayerAchievementsCabinetTitle",
            children: Bs("achievements:playerAchievements", {
              name: ds
            })
          }), Ls && (0, ws.jsx)(Ys.d, {
            level: Ls.level
          })]
        }), "loading" === xs.status && (0, ws.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === xs.status || Es && !Ls) && (0, ws.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: Bs("achievements:loadFailed")
        }), Ls && (0, ws.jsx)(Ns.d, {
          snapshot: Ls,
          context: Vs
        })]
      })
    }
    var Fs = xs(44725),
      is = xs(39363),
      Os = xs(39398),
      ps = xs(39426),
      us = xs(1774),
      gs = xs(44697);

    function es(ss) {
      let {
        claim: ds,
        onClaim: xs
      } = ss;
      const {
        t: fs,
        selectedLanguage: Bs
      } = (0, Gs.I)(), Ys = Bs.code, Xs = (0, gs.f)(ds.keys.join()), rs = ds.keys.length, Es = rs > 0, qs = (0, Os.N)(fs, Ys, ds.xp);
      let Ns = null;
      if (ds.inGames > 0) {
        const ss = {
          count: ds.inGames.toLocaleString(Ys)
        };
        Ns = null === ds.inGameScope ? fs(Es ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", ss) : fs(Es ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...ss,
          game: (0, Os.t)(fs, ds.inGameScope)
        })
      }
      return (0, ws.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [rs > 0 && (0, ws.jsx)(us.l, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: Xs.claiming,
          onClick: () => {
            Xs.send((() => xs(ds.keys)))
          },
          children: [1 === rs ? fs("achievements:profileClaimOne") : fs("achievements:profileClaimMany", {
            count: rs.toLocaleString(Ys)
          }), ...null === qs ? [] : [qs]].join(" \xb7 ")
        }), Xs.failed && (0, ws.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: fs("achievements:claimFailed")
        }), null !== Ns && (0, ws.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: Ns
        })]
      })
    }

    function Rs(ss) {
      let {
        player: ds,
        isOwnProfile: xs
      } = ss;
      const fs = (0, Ks.i)((0, Ks.d)(ds));
      return (0, ws.jsx)(Ss, {
        state: fs,
        isOwnProfile: xs,
        onClaim: Xs.b,
        onSeeAll: () => {
          ! function(ss, ds) {
            Es.NotificationProvider.showCustomPopup({
              body: (0, ws.jsx)(Ls, {
                player: ss,
                own: ds
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(ds, xs ? rs.d : null)
        }
      })
    }

    function Ss(ss) {
      var ds;
      let {
        state: xs,
        isOwnProfile: fs,
        onClaim: Bs,
        onSeeAll: Ys
      } = ss;
      const {
        t: Xs
      } = (0, Gs.I)(), rs = "loaded" === xs.status ? xs.response.achView : void 0;
      if (null === rs || rs && !(0, ps.o)(rs, fs)) return null;
      const Es = "loaded" === xs.status && fs ? xs.response.achOwnClaimable : null;
      return (0, ws.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, ws.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: Xs("achievements:tab")
        }), "loading" === xs.status && (0, ws.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === xs.status && (0, ws.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: Xs("achievements:loadFailed")
        }), rs && ((null !== (ds = rs.achXp) && void 0 !== ds ? ds : 0) > 0 || (0, ps.l)(rs) ? (0, ws.jsx)(bs, {
          view: rs,
          isOwnProfile: fs,
          claim: Es && (0, ps.f)(Es),
          onClaim: Bs,
          onSeeAll: Ys
        }) : (0, ws.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: Xs("achievements:noRecordYet")
        }))]
      })
    }

    function bs(ss) {
      var ds;
      let {
        view: xs,
        isOwnProfile: Xs,
        claim: rs,
        onClaim: Es,
        onSeeAll: qs
      } = ss;
      const {
        t: Ns,
        selectedLanguage: Ks
      } = (0, Gs.I)(), [Ls, Vs] = (0, fs.useState)(!1), us = (0, is.j)(xs.achShowcase), gs = (0, ps.k)(xs), Rs = (0, ps.j)(gs.length), Ss = (0, ps.c)(xs);
      return (0, ws.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [Bs.c && (0, ws.jsx)(Ys.d, {
          level: (0, Bs.i)(null !== (ds = xs.achXp) && void 0 !== ds ? ds : 0),
          totalXp: Xs ? xs.achXp : void 0
        }), rs && (0, ws.jsx)(es, {
          claim: rs,
          onClaim: Es
        }), (us.length > 0 || Xs) && (0, ws.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, ws.jsx)(is.e, {
            showcase: us,
            showsEmptySlots: Xs
          }), Xs && 0 === us.length && (0, ws.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: Ns("achievements:showcaseHint")
          })]
        }), gs.length > 0 && (0, ws.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (Ls ? gs : gs.slice(0, Rs)).map((ss => (0, ws.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, ws.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, Os.t)(Ns, ss.achScope)
            }), (0, ws.jsx)(Fs.d, {
              value: ss.achUnlocked,
              target: ss.achTotal,
              compact: !0
            })]
          }, ss.achScope)))
        }), Rs < gs.length && (0, ws.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": Ls,
          onClick: () => {
            Vs(!Ls)
          },
          children: Ls ? Ns("achievements:showLess") : Ns("achievements:moreGames", {
            count: (gs.length - Rs).toLocaleString(Ks.code)
          })
        }), Ss.length > 0 && (0, ws.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, ws.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: Ns("achievements:latest")
          }), Ss.map(((ss, ds) => {
            var xs;
            return (0, ws.jsx)(is.h, {
              unlock: ss
            }, null !== (xs = ss.achKey) && void 0 !== xs ? xs : `secret${ds}`)
          }))]
        }), (0, ws.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: qs,
          children: Ns("achievements:seeAll")
        })]
      })
    }
  },
  39426: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ks,
      f: () => rs,
      j: () => Ns,
      k: () => Es,
      l: () => Ys,
      o: () => Xs
    });
    var fs = xs(39389),
      Bs = xs(39369),
      Gs = xs(39395);

    function Ys(ss) {
      return ss.achRecent.length > 0 || ss.achSets.some((ss => ss.achUnlocked > 0))
    }

    function Xs(ss, ds) {
      var xs;
      return ds || (null !== (xs = ss.achXp) && void 0 !== xs ? xs : 0) > 0 || Ys(ss)
    }

    function rs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fs.f;
      const xs = [],
        Ys = [];
      let Xs = 0;
      for (const fs of ss) {
        const ss = ds.getDefinition(fs);
        ss && (ds.isClaimableIn(fs, []) ? (xs.push(fs), Xs += (0, Bs.V)(ss)) : Ys.push((0, Gs.k)(fs).scope))
      }
      if (0 === xs.length && 0 === Ys.length) return null;
      const rs = new Set(Ys);
      return {
        keys: xs,
        xp: Xs,
        inGames: Ys.length,
        inGameScope: 1 === rs.size ? [...rs][0] : null
      }
    }

    function Es(ss) {
      return ss.achSets.filter((ss => ss.achScope !== Bs._ && ss.achUnlocked > 0)).sort(((ss, ds) => ds.achUnlocked - ss.achUnlocked || ds.achUnlocked / ds.achTotal - ss.achUnlocked / ss.achTotal))
    }
    const qs = 4;

    function Ns(ss) {
      return ss > qs + 1 ? qs : ss
    }

    function Ks(ss) {
      return ss.achRecent.filter((ds => null === ds.achKey || !ss.achShowcase.includes(ds.achKey)))
    }
  },
  10929: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs,
      f: () => rs
    });
    var fs = xs(16),
      Bs = xs(1621),
      Gs = xs(117);
    const Ys = {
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

    function Xs() {
      return (0, Gs.isMobile)() && "function" === typeof navigator.vibrate
    }
    const rs = new class {
      constructor(ss) {
        this.deps = ss, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ss, ds) {
        var xs;
        if (!this.deps.enabled()) return;
        const fs = Ys[ss],
          Bs = null !== ds && void 0 !== ds ? ds : fs.pattern;
        if (null === Bs) return void console.warn("No vibration pattern for", ss);
        const Gs = this.deps.now();
        Gs - this.lastAnyAt < 40 && fs.priority < this.playingPriority || Gs - (null !== (xs = this.lastAt.get(ss)) && void 0 !== xs ? xs : -1 / 0) < fs.minGapMs || Gs < this.playingUntil && fs.priority < this.playingPriority || (this.lastAt.set(ss, Gs), this.lastAnyAt = Gs, this.playingUntil = Gs + Bs.reduce(((ss, ds) => ss + ds), 0), this.playingPriority = fs.priority, this.deps.vibrate(Bs))
      }
    }({
      vibrate: ss => {
        navigator.vibrate([...ss])
      },
      now: () => performance.now(),
      enabled: () => Xs() && fs.c.get("isTouchScreen") && fs.c.get("clientEscMenuOptions").vibration && !(0, Bs.e)()
    })
  },
  36778: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => fs
    });
    const fs = 10
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);