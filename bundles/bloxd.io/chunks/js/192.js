export const id = 192;
export const ids = [192, 253];
export const modules = {
  39643: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => kb,
      c: () => Xb,
      d: () => Tb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(39660),
      Sb = Qb(39652),
      rb = Qb(39673),
      fb = Qb(1477),
      mb = Qb(39645),
      Ab = Qb(39669),
      Fb = Qb(1569);

    function wb(bb) {
      let {
        achievementKey: Lb,
        unlockedAt: Qb
      } = bb;
      const {
        t: Yb,
        selectedLanguage: Vb
      } = (0, fb.F)(), rb = (0, Hb.n)(Lb), wb = Sb.e.getDefinition(Lb);
      if (!rb || !wb) return null;
      const Xb = null === Qb ? wb.title : `${wb.title}\n${Yb("achievements:unlockedOn",{date:(0,Ab.d)(Vb.code,Qb)})}`;
      return (0, Fb.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Xb,
        children: (0, Fb.jsx)(mb.c, {
          scope: rb.scope,
          id: rb.name,
          locked: !1
        })
      })
    }

    function Xb(bb) {
      var Lb;
      let {
        unlock: Qb,
        onPick: Yb
      } = bb;
      const {
        t: Vb
      } = (0, fb.F)(), Hb = null === Qb.achKey ? null : Sb.e.getDefinition(Qb.achKey);
      if (null !== Qb.achKey && !Hb) return null;
      const rb = null !== Qb.achKey ? (0, Fb.jsx)(wb, {
        achievementKey: Qb.achKey,
        unlockedAt: Qb.achUnlockedAt
      }) : (0, Fb.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Vb("achievements:secretTitle"),
        children: (0, Fb.jsx)(Gb, {
          scope: Qb.achScope
        })
      });
      return Yb ? (0, Fb.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (Lb = null === Hb || void 0 === Hb ? void 0 : Hb.title) && void 0 !== Lb ? Lb : Vb("achievements:secretTitle"),
        onClick: Yb,
        children: rb
      }) : rb
    }

    function Gb(bb) {
      let {
        scope: Lb
      } = bb;
      return (0, Fb.jsx)(mb.c, {
        scope: Lb,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function Tb(bb) {
      return Sb.e.getKnownKeys(bb)
    }

    function kb(bb) {
      let {
        showcase: Lb,
        compact: Qb = !1,
        showsEmptySlots: Yb = !1,
        onPick: Hb
      } = bb;
      const fb = Tb(Lb);
      return (0, Fb.jsx)("div", {
        className: Vb()("AchievementShowcaseBanner", {
          Compact: Qb
        }),
        children: Array.from({
          length: Yb ? rb.f : fb.length
        }, ((bb, Lb) => {
          const Yb = Lb < fb.length ? fb[Lb] : null,
            rb = null === Yb ? null : Sb.e.getDefinition(Yb),
            mb = (0, Fb.jsxs)(Fb.Fragment, {
              children: [null !== Yb && (0, Fb.jsx)(wb, {
                achievementKey: Yb,
                unlockedAt: null
              }), !Qb && rb && (0, Fb.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: rb.title
              })]
            });
          return Hb && null !== Yb && rb ? (0, Fb.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": rb.title,
            onClick: () => {
              Hb(Yb)
            },
            children: mb
          }, Yb) : (0, Fb.jsx)("div", {
            className: Vb()("AchievementShowcaseSlot", {
              Empty: null === rb
            }),
            children: mb
          }, null !== Yb && void 0 !== Yb ? Yb : `empty${Lb}`)
        }))
      })
    }
  },
  54985: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      PlayerProfileAchievements: () => Pb,
      default: () => zb
    });
    Qb(39640);
    var Yb = Qb(73),
      Vb = Qb(39705),
      Hb = Qb(1477),
      Sb = Qb(45132),
      rb = Qb(45147),
      fb = Qb(45140),
      mb = Qb(1694),
      Ab = Qb(45064),
      Fb = Qb(45068),
      wb = Qb(39688),
      Xb = Qb(1569);

    function Gb(bb) {
      let {
        player: Lb,
        own: Qb,
        openOnKey: Yb
      } = bb;
      const Vb = (0, wb.h)({
        ...(0, wb.c)(Lb),
        achAll: !0
      });
      return (0, Xb.jsx)(Tb, {
        name: Lb.name,
        state: Vb,
        own: Qb,
        openOnKey: Yb
      })
    }

    function Tb(bb) {
      let {
        name: Lb,
        state: Qb,
        own: Yb = null,
        openOnKey: Vb = null
      } = bb;
      const {
        t: rb
      } = (0, Hb.F)(), mb = (0, Ab.b)(), wb = "loaded" === Qb.status ? Qb.response : null, Gb = (0, fb.h)(wb, Yb), {
        snapshot: Tb
      } = Gb, kb = {
        claims: Gb.claims,
        saveShowcase: Gb.saveShowcase,
        rarities: mb,
        friends: null
      };
      return (0, Xb.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, Xb.jsxs)("div", {
          className: "PlayerAchievementsCabinetHeader",
          children: [(0, Xb.jsx)("span", {
            className: "PlayerAchievementsCabinetTitle",
            children: rb("achievements:playerAchievements", {
              name: Lb
            })
          }), Tb && (0, Xb.jsx)(Sb.c, {
            level: Tb.level
          })]
        }), "loading" === Qb.status && (0, Xb.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === Qb.status || wb && !Tb) && (0, Xb.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: rb("achievements:loadFailed")
        }), Tb && (0, Xb.jsx)(Fb.d, {
          snapshot: Tb,
          context: kb,
          openOnKey: Vb
        })]
      })
    }
    var kb = Qb(45109),
      ib = Qb(39643),
      ab = Qb(39669),
      lb = Qb(39696),
      Nb = Qb(1811),
      sb = Qb(45085);

    function xb(bb) {
      let {
        claim: Lb,
        onClaim: Qb
      } = bb;
      const {
        t: Yb,
        selectedLanguage: Vb
      } = (0, Hb.F)(), Sb = Vb.code, rb = (0, sb.i)(Lb.keys.join()), fb = Lb.keys.length, mb = fb > 0, Ab = (0, ab.M)(Yb, Sb, Lb.xp);
      let Fb = null;
      if (Lb.inGames > 0) {
        const bb = {
          count: Lb.inGames.toLocaleString(Sb)
        };
        Fb = null === Lb.inGameScope ? Yb(mb ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", bb) : Yb(mb ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...bb,
          game: (0, ab.u)(Yb, Lb.inGameScope)
        })
      }
      return (0, Xb.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [fb > 0 && (0, Xb.jsx)(Nb.m, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: rb.claiming,
          onClick: () => {
            rb.send((() => Qb(Lb.keys)))
          },
          children: [1 === fb ? Yb("achievements:profileClaimOne") : Yb("achievements:profileClaimMany", {
            count: fb.toLocaleString(Sb)
          }), ...null === Ab ? [] : [Ab]].join(" \xb7 ")
        }), rb.failed && (0, Xb.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: Yb("achievements:claimFailed")
        }), null !== Fb && (0, Xb.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: Fb
        })]
      })
    }

    function zb(bb) {
      let {
        player: Lb,
        isOwnProfile: Qb
      } = bb;
      const Yb = (0, wb.h)((0, wb.c)(Lb));
      return (0, Xb.jsx)(Pb, {
        state: Yb,
        isOwnProfile: Qb,
        onClaim: rb.e,
        onSeeAll: bb => {
          ! function(bb, Lb) {
            let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            mb.NotificationProvider.showCustomPopup({
              body: (0, Xb.jsx)(Gb, {
                player: bb,
                own: Lb,
                openOnKey: Qb
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(Lb, Qb ? fb.c : null, bb)
        }
      })
    }

    function Pb(bb) {
      var Lb;
      let {
        state: Qb,
        isOwnProfile: Yb,
        onClaim: Vb,
        onSeeAll: Sb
      } = bb;
      const {
        t: rb
      } = (0, Hb.F)(), fb = "loaded" === Qb.status ? Qb.response.achView : void 0;
      if (null === fb || fb && !(0, lb.q)(fb, Yb)) return null;
      const mb = "loaded" === Qb.status && Yb ? Qb.response.achOwnClaimable : null;
      return (0, Xb.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, Xb.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: rb("achievements:tab")
        }), "loading" === Qb.status && (0, Xb.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === Qb.status && (0, Xb.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: rb("achievements:loadFailed")
        }), fb && ((null !== (Lb = fb.achXp) && void 0 !== Lb ? Lb : 0) > 0 || (0, lb.m)(fb) ? (0, Xb.jsx)(gb, {
          view: fb,
          isOwnProfile: Yb,
          claim: mb && (0, lb.e)(mb),
          onClaim: Vb,
          onSeeAll: Sb
        }) : (0, Xb.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: rb("achievements:noRecordYet")
        }))]
      })
    }

    function gb(bb) {
      var Lb;
      let {
        view: Qb,
        isOwnProfile: rb,
        claim: fb,
        onClaim: mb,
        onSeeAll: Ab
      } = bb;
      const {
        t: Fb,
        selectedLanguage: wb
      } = (0, Hb.F)(), [Gb, Tb] = (0, Yb.useState)(!1), Nb = (0, ib.d)(Qb.achShowcase), sb = (0, lb.i)(Qb), zb = (0, lb.f)(sb.length), Pb = (0, lb.c)(Qb);
      return (0, Xb.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [Vb.b && (0, Xb.jsx)(Sb.c, {
          level: (0, Vb.g)(null !== (Lb = Qb.achXp) && void 0 !== Lb ? Lb : 0),
          totalXp: rb ? Qb.achXp : void 0
        }), fb && (0, Xb.jsx)(xb, {
          claim: fb,
          onClaim: mb
        }), (Nb.length > 0 || rb) && (0, Xb.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, Xb.jsx)(ib.b, {
            showcase: Nb,
            showsEmptySlots: rb,
            onPick: Ab
          }), rb && 0 === Nb.length && (0, Xb.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: Fb("achievements:showcaseHint")
          })]
        }), sb.length > 0 && (0, Xb.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (Gb ? sb : sb.slice(0, zb)).map((bb => (0, Xb.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, Xb.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, ab.u)(Fb, bb.achScope)
            }), (0, Xb.jsx)(kb.c, {
              value: bb.achUnlocked,
              target: bb.achTotal,
              compact: !0
            })]
          }, bb.achScope)))
        }), zb < sb.length && (0, Xb.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": Gb,
          onClick: () => {
            Tb(!Gb)
          },
          children: Gb ? Fb("achievements:showLess") : Fb("achievements:moreGames", {
            count: (sb.length - zb).toLocaleString(wb.code)
          })
        }), Pb.length > 0 && (0, Xb.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, Xb.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: Fb("achievements:latest")
          }), Pb.map(((bb, Lb) => {
            var Qb;
            return (0, Xb.jsx)(ib.c, {
              unlock: bb,
              onPick: () => {
                Ab(bb.achKey)
              }
            }, null !== (Qb = bb.achKey) && void 0 !== Qb ? Qb : `secret${Lb}`)
          }))]
        }), (0, Xb.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            Ab(null)
          },
          children: Fb("achievements:seeAll")
        })]
      })
    }
  },
  39696: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => wb,
      e: () => fb,
      f: () => Fb,
      i: () => mb,
      m: () => Sb,
      q: () => rb
    });
    var Yb = Qb(39652),
      Vb = Qb(39650),
      Hb = Qb(39660);

    function Sb(bb) {
      return bb.achRecent.length > 0 || bb.achSets.some((bb => bb.achUnlocked > 0))
    }

    function rb(bb, Lb) {
      var Qb;
      return Lb || (null !== (Qb = bb.achXp) && void 0 !== Qb ? Qb : 0) > 0 || Sb(bb)
    }

    function fb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yb.e;
      const Qb = [],
        Sb = [];
      let rb = 0;
      for (const Yb of bb) {
        const bb = Lb.getDefinition(Yb);
        bb && (Lb.isClaimableIn(Yb, []) ? (Qb.push(Yb), rb += (0, Vb._)(bb)) : Sb.push((0, Hb.n)(Yb).scope))
      }
      if (0 === Qb.length && 0 === Sb.length) return null;
      const fb = new Set(Sb);
      return {
        keys: Qb,
        xp: rb,
        inGames: Sb.length,
        inGameScope: 1 === fb.size ? [...fb][0] : null
      }
    }

    function mb(bb) {
      return bb.achSets.filter((bb => bb.achScope !== Vb.db && bb.achUnlocked > 0)).sort(((bb, Lb) => Lb.achUnlocked - bb.achUnlocked || Lb.achUnlocked / Lb.achTotal - bb.achUnlocked / bb.achTotal))
    }
    const Ab = 4;

    function Fb(bb) {
      return bb > Ab + 1 ? Ab : bb
    }

    function wb(bb) {
      return bb.achRecent.filter((Lb => null === Lb.achKey || !bb.achShowcase.includes(Lb.achKey)))
    }
  },
  11067: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb,
      e: () => fb
    });
    var Yb = Qb(23),
      Vb = Qb(1676),
      Hb = Qb(111);
    const Sb = {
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

    function rb() {
      return (0, Hb.isMobile)() && "function" === typeof navigator.vibrate
    }
    const fb = new class {
      constructor(bb) {
        this.deps = bb, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(bb, Lb) {
        var Qb;
        if (!this.deps.enabled()) return;
        const Yb = Sb[bb],
          Vb = null !== Lb && void 0 !== Lb ? Lb : Yb.pattern;
        if (null === Vb) return void console.warn("No vibration pattern for", bb);
        const Hb = this.deps.now();
        Hb - this.lastAnyAt < 40 && Yb.priority < this.playingPriority || Hb - (null !== (Qb = this.lastAt.get(bb)) && void 0 !== Qb ? Qb : -1 / 0) < Yb.minGapMs || Hb < this.playingUntil && Yb.priority < this.playingPriority || (this.lastAt.set(bb, Hb), this.lastAnyAt = Hb, this.playingUntil = Hb + Vb.reduce(((bb, Lb) => bb + Lb), 0), this.playingPriority = Yb.priority, this.deps.vibrate(Vb))
      }
    }({
      vibrate: bb => {
        navigator.vibrate([...bb])
      },
      now: () => performance.now(),
      enabled: () => rb() && Yb.c.get("isTouchScreen") && Yb.c.get("clientEscMenuOptions").vibration && !(0, Vb.f)()
    })
  },
  36931: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    const Yb = 10
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);