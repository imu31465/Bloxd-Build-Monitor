export const id = 187;
export const ids = [187, 250];
export const modules = {
  39130: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => is,
      h: () => os,
      k: () => Os
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(39154),
      bs = qs(39149),
      gs = qs(39172),
      vs = qs(1467),
      Fs = qs(39136),
      zs = qs(39166),
      Xs = qs(1552);

    function ds(ss) {
      let {
        achievementKey: Ms,
        unlockedAt: qs
      } = ss;
      const {
        t: Ps,
        selectedLanguage: as
      } = (0, vs.H)(), gs = (0, Ys.k)(Ms), ds = bs.g.getDefinition(Ms);
      if (!gs || !ds) return null;
      const os = null === qs ? ds.title : `${ds.title}\n${Ps("achievements:unlockedOn",{date:(0,zs.b)(as.code,qs)})}`;
      return (0, Xs.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: os,
        children: (0, Xs.jsx)(Fs.b, {
          scope: gs.scope,
          id: gs.name,
          locked: !1
        })
      })
    }

    function os(ss) {
      let {
        unlock: Ms
      } = ss;
      const {
        t: qs
      } = (0, vs.H)();
      return null !== Ms.achKey ? (0, Xs.jsx)(ds, {
        achievementKey: Ms.achKey,
        unlockedAt: Ms.achUnlockedAt
      }) : (0, Xs.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: qs("achievements:secretTitle"),
        children: (0, Xs.jsx)(Bs, {
          scope: Ms.achScope
        })
      })
    }

    function Bs(ss) {
      let {
        scope: Ms
      } = ss;
      return (0, Xs.jsx)(Fs.b, {
        scope: Ms,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function Os(ss) {
      return bs.g.getKnownKeys(ss)
    }

    function is(ss) {
      let {
        showcase: Ms,
        compact: qs = !1,
        showsEmptySlots: Ps = !1
      } = ss;
      const Ys = Os(Ms);
      return (0, Xs.jsx)("div", {
        className: as()("AchievementShowcaseBanner", {
          Compact: qs
        }),
        children: Array.from({
          length: Ps ? gs.i : Ys.length
        }, ((ss, Ms) => {
          const Ps = Ms < Ys.length ? Ys[Ms] : null,
            gs = null === Ps ? null : bs.g.getDefinition(Ps);
          return (0, Xs.jsxs)("div", {
            className: as()("AchievementShowcaseSlot", {
              Empty: null === gs
            }),
            children: [null !== Ps && (0, Xs.jsx)(ds, {
              achievementKey: Ps,
              unlockedAt: null
            }), !qs && gs && (0, Xs.jsx)("span", {
              className: "AchievementShowcaseSlotTitle",
              children: gs.title
            })]
          }, null !== Ps && void 0 !== Ps ? Ps : `empty${Ms}`)
        }))
      })
    }
  },
  54326: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      PlayerProfileAchievements: () => Es,
      default: () => Ws
    });
    qs(39122);
    var Ps = qs(60),
      as = qs(39195),
      Ys = qs(1467),
      bs = qs(44517),
      gs = qs(44525),
      vs = qs(44519),
      Fs = qs(1666),
      zs = qs(44436),
      Xs = qs(44440),
      ds = qs(39184),
      os = qs(1552);

    function Bs(ss) {
      let {
        player: Ms,
        own: qs
      } = ss;
      const Ps = (0, ds.g)({
        ...(0, ds.b)(Ms),
        achAll: !0
      });
      return (0, os.jsx)(Os, {
        name: Ms.name,
        state: Ps,
        own: qs
      })
    }

    function Os(ss) {
      let {
        name: Ms,
        state: qs,
        own: Ps = null
      } = ss;
      const {
        t: as
      } = (0, Ys.H)(), gs = (0, zs.e)(), Fs = "loaded" === qs.status ? qs.response : null, ds = (0, vs.f)(Fs, Ps), {
        snapshot: Bs
      } = ds, Os = {
        claims: ds.claims,
        saveShowcase: ds.saveShowcase,
        rarities: gs,
        friends: null
      };
      return (0, os.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, os.jsxs)("div", {
          className: "PlayerAchievementsCabinetHeader",
          children: [(0, os.jsx)("span", {
            className: "PlayerAchievementsCabinetTitle",
            children: as("achievements:playerAchievements", {
              name: Ms
            })
          }), Bs && (0, os.jsx)(bs.d, {
            level: Bs.level
          })]
        }), "loading" === qs.status && (0, os.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === qs.status || Fs && !Bs) && (0, os.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: as("achievements:loadFailed")
        }), Bs && (0, os.jsx)(Xs.d, {
          snapshot: Bs,
          context: Os
        })]
      })
    }
    var is = qs(44483),
      Ds = qs(39130),
      ts = qs(39166),
      Gs = qs(39190),
      Zs = qs(1785),
      Us = qs(44459);

    function Qs(ss) {
      let {
        claim: Ms,
        onClaim: qs
      } = ss;
      const {
        t: Ps,
        selectedLanguage: as
      } = (0, Ys.H)(), bs = as.code, gs = (0, Us.j)(Ms.keys.join()), vs = Ms.keys.length, Fs = vs > 0, zs = (0, ts.K)(Ps, bs, Ms.xp);
      let Xs = null;
      if (Ms.inGames > 0) {
        const ss = {
          count: Ms.inGames.toLocaleString(bs)
        };
        Xs = null === Ms.inGameScope ? Ps(Fs ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", ss) : Ps(Fs ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...ss,
          game: (0, ts.u)(Ps, Ms.inGameScope)
        })
      }
      return (0, os.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [vs > 0 && (0, os.jsx)(Zs.j, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: gs.claiming,
          onClick: () => {
            gs.send((() => qs(Ms.keys)))
          },
          children: [1 === vs ? Ps("achievements:profileClaimOne") : Ps("achievements:profileClaimMany", {
            count: vs.toLocaleString(bs)
          }), ...null === zs ? [] : [zs]].join(" \xb7 ")
        }), gs.failed && (0, os.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: Ps("achievements:claimFailed")
        }), null !== Xs && (0, os.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: Xs
        })]
      })
    }

    function Ws(ss) {
      let {
        player: Ms,
        isOwnProfile: qs
      } = ss;
      const Ps = (0, ds.g)((0, ds.b)(Ms));
      return (0, os.jsx)(Es, {
        state: Ps,
        isOwnProfile: qs,
        onClaim: gs.b,
        onSeeAll: () => {
          ! function(ss, Ms) {
            Fs.NotificationProvider.showCustomPopup({
              body: (0, os.jsx)(Bs, {
                player: ss,
                own: Ms
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(Ms, qs ? vs.c : null)
        }
      })
    }

    function Es(ss) {
      var Ms;
      let {
        state: qs,
        isOwnProfile: Ps,
        onClaim: as,
        onSeeAll: bs
      } = ss;
      const {
        t: gs
      } = (0, Ys.H)(), vs = "loaded" === qs.status ? qs.response.achView : void 0;
      if (null === vs || vs && !(0, Gs.o)(vs, Ps)) return null;
      const Fs = "loaded" === qs.status && Ps ? qs.response.achOwnClaimable : null;
      return (0, os.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, os.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: gs("achievements:tab")
        }), "loading" === qs.status && (0, os.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === qs.status && (0, os.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: gs("achievements:loadFailed")
        }), vs && ((null !== (Ms = vs.achXp) && void 0 !== Ms ? Ms : 0) > 0 || (0, Gs.n)(vs) ? (0, os.jsx)(cs, {
          view: vs,
          isOwnProfile: Ps,
          claim: Fs && (0, Gs.e)(Fs),
          onClaim: as,
          onSeeAll: bs
        }) : (0, os.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: gs("achievements:noRecordYet")
        }))]
      })
    }

    function cs(ss) {
      var Ms;
      let {
        view: qs,
        isOwnProfile: gs,
        claim: vs,
        onClaim: Fs,
        onSeeAll: zs
      } = ss;
      const {
        t: Xs,
        selectedLanguage: ds
      } = (0, Ys.H)(), [Bs, Os] = (0, Ps.useState)(!1), Zs = (0, Ds.k)(qs.achShowcase), Us = (0, Gs.j)(qs), Ws = (0, Gs.h)(Us.length), Es = (0, Gs.d)(qs);
      return (0, os.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [as.e && (0, os.jsx)(bs.d, {
          level: (0, as.j)(null !== (Ms = qs.achXp) && void 0 !== Ms ? Ms : 0),
          totalXp: gs ? qs.achXp : void 0
        }), vs && (0, os.jsx)(Qs, {
          claim: vs,
          onClaim: Fs
        }), (Zs.length > 0 || gs) && (0, os.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, os.jsx)(Ds.e, {
            showcase: Zs,
            showsEmptySlots: gs
          }), gs && 0 === Zs.length && (0, os.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: Xs("achievements:showcaseHint")
          })]
        }), Us.length > 0 && (0, os.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (Bs ? Us : Us.slice(0, Ws)).map((ss => (0, os.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, os.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, ts.u)(Xs, ss.achScope)
            }), (0, os.jsx)(is.b, {
              value: ss.achUnlocked,
              target: ss.achTotal,
              compact: !0
            })]
          }, ss.achScope)))
        }), Ws < Us.length && (0, os.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": Bs,
          onClick: () => {
            Os(!Bs)
          },
          children: Bs ? Xs("achievements:showLess") : Xs("achievements:moreGames", {
            count: (Us.length - Ws).toLocaleString(ds.code)
          })
        }), Es.length > 0 && (0, os.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, os.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: Xs("achievements:latest")
          }), Es.map(((ss, Ms) => {
            var qs;
            return (0, os.jsx)(Ds.h, {
              unlock: ss
            }, null !== (qs = ss.achKey) && void 0 !== qs ? qs : `secret${Ms}`)
          }))]
        }), (0, os.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: zs,
          children: Xs("achievements:seeAll")
        })]
      })
    }
  },
  39190: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => ds,
      e: () => vs,
      h: () => Xs,
      j: () => Fs,
      n: () => bs,
      o: () => gs
    });
    var Ps = qs(39149),
      as = qs(39141),
      Ys = qs(39154);

    function bs(ss) {
      return ss.achRecent.length > 0 || ss.achSets.some((ss => ss.achUnlocked > 0))
    }

    function gs(ss, Ms) {
      var qs;
      return Ms || (null !== (qs = ss.achXp) && void 0 !== qs ? qs : 0) > 0 || bs(ss)
    }

    function vs(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ps.g;
      const qs = [],
        bs = [];
      let gs = 0;
      for (const Ps of ss) {
        const ss = Ms.getDefinition(Ps);
        ss && (Ms.isClaimableIn(Ps, []) ? (qs.push(Ps), gs += (0, as.P)(ss)) : bs.push((0, Ys.k)(Ps).scope))
      }
      if (0 === qs.length && 0 === bs.length) return null;
      const vs = new Set(bs);
      return {
        keys: qs,
        xp: gs,
        inGames: bs.length,
        inGameScope: 1 === vs.size ? [...vs][0] : null
      }
    }

    function Fs(ss) {
      return ss.achSets.filter((ss => ss.achScope !== as.V && ss.achUnlocked > 0)).sort(((ss, Ms) => Ms.achUnlocked - ss.achUnlocked || Ms.achUnlocked / Ms.achTotal - ss.achUnlocked / ss.achTotal))
    }
    const zs = 4;

    function Xs(ss) {
      return ss > zs + 1 ? zs : ss
    }

    function ds(ss) {
      return ss.achRecent.filter((Ms => null === Ms.achKey || !ss.achShowcase.includes(Ms.achKey)))
    }
  },
  10842: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => gs,
      c: () => vs
    });
    var Ps = qs(25),
      as = qs(1654),
      Ys = qs(90);
    const bs = {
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

    function gs() {
      return (0, Ys.isMobile)() && "function" === typeof navigator.vibrate
    }
    const vs = new class {
      constructor(ss) {
        this.deps = ss, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ss, Ms) {
        var qs;
        if (!this.deps.enabled()) return;
        const Ps = bs[ss],
          as = null !== Ms && void 0 !== Ms ? Ms : Ps.pattern;
        if (null === as) return void console.warn("No vibration pattern for", ss);
        const Ys = this.deps.now();
        Ys - this.lastAnyAt < 40 && Ps.priority < this.playingPriority || Ys - (null !== (qs = this.lastAt.get(ss)) && void 0 !== qs ? qs : -1 / 0) < Ps.minGapMs || Ys < this.playingUntil && Ps.priority < this.playingPriority || (this.lastAt.set(ss, Ys), this.lastAnyAt = Ys, this.playingUntil = Ys + as.reduce(((ss, Ms) => ss + Ms), 0), this.playingPriority = Ps.priority, this.deps.vibrate(as))
      }
    }({
      vibrate: ss => {
        navigator.vibrate([...ss])
      },
      now: () => performance.now(),
      enabled: () => gs() && Ps.d.get("isTouchScreen") && Ps.d.get("clientEscMenuOptions").vibration && !(0, as.h)()
    })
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