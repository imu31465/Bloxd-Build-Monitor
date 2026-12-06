export const id = 187;
export const ids = [187, 250];
export const modules = {
  39289: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ts,
      g: () => qs,
      k: () => Hs
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(39305),
      Ps = ts(39297),
      Os = ts(39316),
      zs = ts(1428),
      hs = ts(39292),
      ps = ts(39314),
      xs = ts(1516);

    function Ds(ss) {
      let {
        achievementKey: Cs,
        unlockedAt: ts
      } = ss;
      const {
        t: ks,
        selectedLanguage: os
      } = (0, zs.F)(), Os = (0, Es.j)(Cs), Ds = Ps.c.getDefinition(Cs);
      if (!Os || !Ds) return null;
      const qs = null === ts ? Ds.title : `${Ds.title}\n${ks("achievements:unlockedOn",{date:(0,ps.d)(os.code,ts)})}`;
      return (0, xs.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: qs,
        children: (0, xs.jsx)(hs.e, {
          scope: Os.scope,
          id: Os.name,
          locked: !1
        })
      })
    }

    function qs(ss) {
      let {
        unlock: Cs
      } = ss;
      const {
        t: ts
      } = (0, zs.F)();
      return null !== Cs.achKey ? (0, xs.jsx)(Ds, {
        achievementKey: Cs.achKey,
        unlockedAt: Cs.achUnlockedAt
      }) : (0, xs.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: ts("achievements:secretTitle"),
        children: (0, xs.jsx)(fs, {
          scope: Cs.achScope
        })
      })
    }

    function fs(ss) {
      let {
        scope: Cs
      } = ss;
      return (0, xs.jsx)(hs.e, {
        scope: Cs,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function Hs(ss) {
      return Ps.c.getKnownKeys(ss)
    }

    function Ts(ss) {
      let {
        showcase: Cs,
        compact: ts = !1,
        showsEmptySlots: ks = !1
      } = ss;
      const Es = Hs(Cs);
      return (0, xs.jsx)("div", {
        className: os()("AchievementShowcaseBanner", {
          Compact: ts
        }),
        children: Array.from({
          length: ks ? Os.h : Es.length
        }, ((ss, Cs) => {
          const ks = Cs < Es.length ? Es[Cs] : null,
            Os = null === ks ? null : Ps.c.getDefinition(ks);
          return (0, xs.jsxs)("div", {
            className: os()("AchievementShowcaseSlot", {
              Empty: null === Os
            }),
            children: [null !== ks && (0, xs.jsx)(Ds, {
              achievementKey: ks,
              unlockedAt: null
            }), !ts && Os && (0, xs.jsx)("span", {
              className: "AchievementShowcaseSlotTitle",
              children: Os.title
            })]
          }, null !== ks && void 0 !== ks ? ks : `empty${Cs}`)
        }))
      })
    }
  },
  54275: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      PlayerProfileAchievements: () => vs,
      default: () => ns
    });
    ts(39280);
    var ks = ts(49),
      os = ts(39333),
      Es = ts(1428),
      Ps = ts(44564),
      Os = ts(44574),
      zs = ts(44570),
      hs = ts(1636),
      ps = ts(44485),
      xs = ts(44493),
      Ds = ts(39328),
      qs = ts(1516);

    function fs(ss) {
      let {
        player: Cs,
        own: ts
      } = ss;
      const ks = (0, Ds.i)({
        ...(0, Ds.e)(Cs),
        achAll: !0
      });
      return (0, qs.jsx)(Hs, {
        name: Cs.name,
        state: ks,
        own: ts
      })
    }

    function Hs(ss) {
      let {
        name: Cs,
        state: ts,
        own: ks = null
      } = ss;
      const {
        t: os
      } = (0, Es.F)(), Os = (0, ps.d)(), hs = "loaded" === ts.status ? ts.response : null, Ds = (0, zs.g)(hs, ks), {
        snapshot: fs
      } = Ds, Hs = {
        claims: Ds.claims,
        saveShowcase: Ds.saveShowcase,
        rarities: Os,
        friends: null
      };
      return (0, qs.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, qs.jsxs)("div", {
          className: "PlayerAchievementsCabinetHeader",
          children: [(0, qs.jsx)("span", {
            className: "PlayerAchievementsCabinetTitle",
            children: os("achievements:playerAchievements", {
              name: Cs
            })
          }), fs && (0, qs.jsx)(Ps.b, {
            level: fs.level
          })]
        }), "loading" === ts.status && (0, qs.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === ts.status || hs && !fs) && (0, qs.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: os("achievements:loadFailed")
        }), fs && (0, qs.jsx)(xs.c, {
          snapshot: fs,
          context: Hs
        })]
      })
    }
    var Ts = ts(44529),
      Ms = ts(39289),
      ws = ts(39314),
      Xs = ts(39331),
      As = ts(1766),
      Ss = ts(44509);

    function us(ss) {
      let {
        claim: Cs,
        onClaim: ts
      } = ss;
      const {
        t: ks,
        selectedLanguage: os
      } = (0, Es.F)(), Ps = os.code, Os = (0, Ss.i)(Cs.keys.join()), zs = Cs.keys.length, hs = zs > 0, ps = (0, ws.O)(ks, Ps, Cs.xp);
      let xs = null;
      if (Cs.inGames > 0) {
        const ss = {
          count: Cs.inGames.toLocaleString(Ps)
        };
        xs = null === Cs.inGameScope ? ks(hs ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", ss) : ks(hs ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...ss,
          game: (0, ws.A)(ks, Cs.inGameScope)
        })
      }
      return (0, qs.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [zs > 0 && (0, qs.jsx)(As.h, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: Os.claiming,
          onClick: () => {
            Os.send((() => ts(Cs.keys)))
          },
          children: [1 === zs ? ks("achievements:profileClaimOne") : ks("achievements:profileClaimMany", {
            count: zs.toLocaleString(Ps)
          }), ...null === ps ? [] : [ps]].join(" \xb7 ")
        }), Os.failed && (0, qs.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: ks("achievements:claimFailed")
        }), null !== xs && (0, qs.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: xs
        })]
      })
    }

    function ns(ss) {
      let {
        player: Cs,
        isOwnProfile: ts
      } = ss;
      const ks = (0, Ds.i)((0, Ds.e)(Cs));
      return (0, qs.jsx)(vs, {
        state: ks,
        isOwnProfile: ts,
        onClaim: Os.c,
        onSeeAll: () => {
          ! function(ss, Cs) {
            hs.NotificationProvider.showCustomPopup({
              body: (0, qs.jsx)(fs, {
                player: ss,
                own: Cs
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(Cs, ts ? zs.e : null)
        }
      })
    }

    function vs(ss) {
      var Cs;
      let {
        state: ts,
        isOwnProfile: ks,
        onClaim: os,
        onSeeAll: Ps
      } = ss;
      const {
        t: Os
      } = (0, Es.F)(), zs = "loaded" === ts.status ? ts.response.achView : void 0;
      if (null === zs || zs && !(0, Xs.q)(zs, ks)) return null;
      const hs = "loaded" === ts.status && ks ? ts.response.achOwnClaimable : null;
      return (0, qs.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, qs.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: Os("achievements:tab")
        }), "loading" === ts.status && (0, qs.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === ts.status && (0, qs.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: Os("achievements:loadFailed")
        }), zs && ((null !== (Cs = zs.achXp) && void 0 !== Cs ? Cs : 0) > 0 || (0, Xs.p)(zs) ? (0, qs.jsx)(ls, {
          view: zs,
          isOwnProfile: ks,
          claim: hs && (0, Xs.g)(hs),
          onClaim: os,
          onSeeAll: Ps
        }) : (0, qs.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: Os("achievements:noRecordYet")
        }))]
      })
    }

    function ls(ss) {
      var Cs;
      let {
        view: ts,
        isOwnProfile: Os,
        claim: zs,
        onClaim: hs,
        onSeeAll: ps
      } = ss;
      const {
        t: xs,
        selectedLanguage: Ds
      } = (0, Es.F)(), [fs, Hs] = (0, ks.useState)(!1), As = (0, Ms.k)(ts.achShowcase), Ss = (0, Xs.l)(ts), ns = (0, Xs.k)(Ss.length), vs = (0, Xs.d)(ts);
      return (0, qs.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [os.e && (0, qs.jsx)(Ps.b, {
          level: (0, os.k)(null !== (Cs = ts.achXp) && void 0 !== Cs ? Cs : 0),
          totalXp: Os ? ts.achXp : void 0
        }), zs && (0, qs.jsx)(us, {
          claim: zs,
          onClaim: hs
        }), (As.length > 0 || Os) && (0, qs.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, qs.jsx)(Ms.d, {
            showcase: As,
            showsEmptySlots: Os
          }), Os && 0 === As.length && (0, qs.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: xs("achievements:showcaseHint")
          })]
        }), Ss.length > 0 && (0, qs.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (fs ? Ss : Ss.slice(0, ns)).map((ss => (0, qs.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, qs.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, ws.A)(xs, ss.achScope)
            }), (0, qs.jsx)(Ts.e, {
              value: ss.achUnlocked,
              target: ss.achTotal,
              compact: !0
            })]
          }, ss.achScope)))
        }), ns < Ss.length && (0, qs.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": fs,
          onClick: () => {
            Hs(!fs)
          },
          children: fs ? xs("achievements:showLess") : xs("achievements:moreGames", {
            count: (Ss.length - ns).toLocaleString(Ds.code)
          })
        }), vs.length > 0 && (0, qs.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, qs.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: xs("achievements:latest")
          }), vs.map(((ss, Cs) => {
            var ts;
            return (0, qs.jsx)(Ms.g, {
              unlock: ss
            }, null !== (ts = ss.achKey) && void 0 !== ts ? ts : `secret${Cs}`)
          }))]
        }), (0, qs.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: ps,
          children: xs("achievements:seeAll")
        })]
      })
    }
  },
  39331: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ds,
      g: () => zs,
      k: () => xs,
      l: () => hs,
      p: () => Ps,
      q: () => Os
    });
    var ks = ts(39297),
      os = ts(39294),
      Es = ts(39305);

    function Ps(ss) {
      return ss.achRecent.length > 0 || ss.achSets.some((ss => ss.achUnlocked > 0))
    }

    function Os(ss, Cs) {
      var ts;
      return Cs || (null !== (ts = ss.achXp) && void 0 !== ts ? ts : 0) > 0 || Ps(ss)
    }

    function zs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ks.c;
      const ts = [],
        Ps = [];
      let Os = 0;
      for (const ks of ss) {
        const ss = Cs.getDefinition(ks);
        ss && (Cs.isClaimableIn(ks, []) ? (ts.push(ks), Os += (0, os.Y)(ss)) : Ps.push((0, Es.j)(ks).scope))
      }
      if (0 === ts.length && 0 === Ps.length) return null;
      const zs = new Set(Ps);
      return {
        keys: ts,
        xp: Os,
        inGames: Ps.length,
        inGameScope: 1 === zs.size ? [...zs][0] : null
      }
    }

    function hs(ss) {
      return ss.achSets.filter((ss => ss.achScope !== os.cb && ss.achUnlocked > 0)).sort(((ss, Cs) => Cs.achUnlocked - ss.achUnlocked || Cs.achUnlocked / Cs.achTotal - ss.achUnlocked / ss.achTotal))
    }
    const ps = 4;

    function xs(ss) {
      return ss > ps + 1 ? ps : ss
    }

    function Ds(ss) {
      return ss.achRecent.filter((Cs => null === Cs.achKey || !ss.achShowcase.includes(Cs.achKey)))
    }
  },
  11087: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Os,
      e: () => zs
    });
    var ks = ts(12),
      os = ts(1619),
      Es = ts(91);
    const Ps = {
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

    function Os() {
      return (0, Es.isMobile)() && "function" === typeof navigator.vibrate
    }
    const zs = new class {
      constructor(ss) {
        this.deps = ss, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ss, Cs) {
        var ts;
        if (!this.deps.enabled()) return;
        const ks = Ps[ss],
          os = null !== Cs && void 0 !== Cs ? Cs : ks.pattern;
        if (null === os) return void console.warn("No vibration pattern for", ss);
        const Es = this.deps.now();
        Es - this.lastAnyAt < 40 && ks.priority < this.playingPriority || Es - (null !== (ts = this.lastAt.get(ss)) && void 0 !== ts ? ts : -1 / 0) < ks.minGapMs || Es < this.playingUntil && ks.priority < this.playingPriority || (this.lastAt.set(ss, Es), this.lastAnyAt = Es, this.playingUntil = Es + os.reduce(((ss, Cs) => ss + Cs), 0), this.playingPriority = ks.priority, this.deps.vibrate(os))
      }
    }({
      vibrate: ss => {
        navigator.vibrate([...ss])
      },
      now: () => performance.now(),
      enabled: () => Os() && ks.c.get("isTouchScreen") && ks.c.get("clientEscMenuOptions").vibration && !(0, os.d)()
    })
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