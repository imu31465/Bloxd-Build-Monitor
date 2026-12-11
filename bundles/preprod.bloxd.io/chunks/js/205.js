export const id = 205;
export const ids = [205, 267];
export const modules = {
  40207: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Yx,
      e: () => Px,
      h: () => jx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(4199),
      Bx = Hx(40217),
      ox = Hx(40228),
      fx = Hx(1391),
      cx = Hx(40215),
      Tx = Hx(40225),
      px = Hx(1482);

    function hx(xx) {
      let {
        achievementKey: Ex,
        unlockedAt: Hx
      } = xx;
      const {
        t: Kx,
        selectedLanguage: rx
      } = (0, fx.J)(), ox = (0, vx.i)(Ex), hx = Bx.c.getDefinition(Ex);
      if (!ox || !hx) return null;
      const Px = null === Hx ? hx.title : `${hx.title}\n${Kx("achievements:unlockedOn",{date:(0,Tx.c)(rx.code,Hx)})}`;
      return (0, px.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Px,
        children: (0, px.jsx)(cx.e, {
          scope: ox.scope,
          id: ox.name,
          locked: !1
        })
      })
    }

    function Px(xx) {
      var Ex;
      let {
        unlock: Hx,
        onPick: Kx
      } = xx;
      const {
        t: rx
      } = (0, fx.J)(), vx = null === Hx.achKey ? null : Bx.c.getDefinition(Hx.achKey);
      if (null !== Hx.achKey && !vx) return null;
      const ox = null !== Hx.achKey ? (0, px.jsx)(hx, {
        achievementKey: Hx.achKey,
        unlockedAt: Hx.achUnlockedAt
      }) : (0, px.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: rx("achievements:secretTitle"),
        children: (0, px.jsx)(Zx, {
          scope: Hx.achScope
        })
      });
      return Kx ? (0, px.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (Ex = null === vx || void 0 === vx ? void 0 : vx.title) && void 0 !== Ex ? Ex : rx("achievements:secretTitle"),
        onClick: Kx,
        children: ox
      }) : ox
    }

    function Zx(xx) {
      let {
        scope: Ex
      } = xx;
      return (0, px.jsx)(cx.e, {
        scope: Ex,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function jx(xx) {
      return Bx.c.getKnownKeys(xx)
    }

    function Yx(xx) {
      let {
        showcase: Ex,
        compact: Hx = !1,
        showsEmptySlots: Kx = !1,
        onPick: vx
      } = xx;
      const fx = jx(Ex);
      return (0, px.jsx)("div", {
        className: rx()("AchievementShowcaseBanner", {
          Compact: Hx
        }),
        children: Array.from({
          length: Kx ? ox.f : fx.length
        }, ((xx, Ex) => {
          const Kx = Ex < fx.length ? fx[Ex] : null,
            ox = null === Kx ? null : Bx.c.getDefinition(Kx),
            cx = (0, px.jsxs)(px.Fragment, {
              children: [null !== Kx && (0, px.jsx)(hx, {
                achievementKey: Kx,
                unlockedAt: null
              }), !Hx && ox && (0, px.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: ox.title
              })]
            });
          return vx && null !== Kx && ox ? (0, px.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": ox.title,
            onClick: () => {
              vx(Kx)
            },
            children: cx
          }, Kx) : (0, px.jsx)("div", {
            className: rx()("AchievementShowcaseSlot", {
              Empty: null === ox
            }),
            children: cx
          }, null !== Kx && void 0 !== Kx ? Kx : `empty${Ex}`)
        }))
      })
    }
  },
  53352: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      PlayerProfileAchievements: () => bx,
      default: () => Ax
    });
    Hx(40204);
    var Kx = Hx(76),
      rx = Hx(40244),
      vx = Hx(1391),
      Bx = Hx(42581),
      ox = Hx(42596),
      fx = Hx(42587),
      cx = Hx(1662),
      Tx = Hx(42499),
      px = Hx(42505),
      hx = Hx(1505),
      Px = Hx(40234),
      Zx = Hx(1482);

    function jx(xx) {
      let {
        player: Ex,
        own: Hx,
        openOnKey: Kx
      } = xx;
      const rx = (0, Px.h)({
        ...(0, Px.b)(Ex),
        achAll: !0
      });
      return (0, Zx.jsx)(Yx, {
        name: Ex.name,
        state: rx,
        own: Hx,
        openOnKey: Kx
      })
    }

    function Yx(xx) {
      let {
        name: Ex,
        state: Hx,
        own: Kx = null,
        openOnKey: rx = null
      } = xx;
      const {
        t: ox
      } = (0, vx.J)(), cx = (0, Tx.d)(), Px = "loaded" === Hx.status ? Hx.response : null, jx = (0, fx.j)(Px, Kx), {
        snapshot: Yx
      } = jx, Sx = {
        claims: jx.claims,
        saveShowcase: jx.saveShowcase,
        rarities: cx,
        friends: null
      };
      return (0, Zx.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, Zx.jsx)(hx.e, {
          children: ox("achievements:playerAchievements", {
            name: Ex
          })
        }), Yx && (0, Zx.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, Zx.jsx)(Bx.c, {
            level: Yx.level
          })
        }), "loading" === Hx.status && (0, Zx.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === Hx.status || Px && !Yx) && (0, Zx.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: ox("achievements:loadFailed")
        }), Yx && (0, Zx.jsx)(px.b, {
          snapshot: Yx,
          context: Sx,
          openOnKey: rx
        })]
      })
    }
    var Sx = Hx(42558),
      dx = Hx(40207),
      Gx = Hx(40225),
      ux = Hx(40241),
      ax = Hx(1772),
      Rx = Hx(42520);

    function tx(xx) {
      let {
        claim: Ex,
        onClaim: Hx
      } = xx;
      const {
        t: Kx,
        selectedLanguage: rx
      } = (0, vx.J)(), Bx = rx.code, ox = (0, Rx.j)(Ex.keys.join()), fx = Ex.keys.length, cx = fx > 0, Tx = (0, Gx.I)(Kx, Bx, Ex.xp);
      let px = null;
      if (Ex.inGames > 0) {
        const xx = {
          count: Ex.inGames.toLocaleString(Bx)
        };
        px = null === Ex.inGameScope ? Kx(cx ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", xx) : Kx(cx ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...xx,
          game: (0, Gx.t)(Kx, Ex.inGameScope)
        })
      }
      return (0, Zx.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [fx > 0 && (0, Zx.jsx)(ax.m, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: ox.claiming,
          onClick: () => {
            ox.send((() => Hx(Ex.keys)))
          },
          children: [1 === fx ? Kx("achievements:profileClaimOne") : Kx("achievements:profileClaimMany", {
            count: fx.toLocaleString(Bx)
          }), ...null === Tx ? [] : [Tx]].join(" \xb7 ")
        }), ox.failed && (0, Zx.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: Kx("achievements:claimFailed")
        }), null !== px && (0, Zx.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: px
        })]
      })
    }

    function Ax(xx) {
      let {
        player: Ex,
        isOwnProfile: Hx
      } = xx;
      const Kx = (0, Px.h)((0, Px.b)(Ex));
      return (0, Zx.jsx)(bx, {
        state: Kx,
        isOwnProfile: Hx,
        onClaim: ox.e,
        onSeeAll: xx => {
          ! function(xx, Ex) {
            let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            cx.NotificationProvider.showCustomPopup({
              body: (0, Zx.jsx)(jx, {
                player: xx,
                own: Ex,
                openOnKey: Hx
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(Ex, Hx ? fx.e : null, xx)
        }
      })
    }

    function bx(xx) {
      var Ex;
      let {
        state: Hx,
        isOwnProfile: Kx,
        onClaim: rx,
        onSeeAll: Bx
      } = xx;
      const {
        t: ox
      } = (0, vx.J)(), fx = "loaded" === Hx.status ? Hx.response.achView : void 0;
      if (null === fx || fx && !(0, ux.t)(fx, Kx)) return null;
      const cx = "loaded" === Hx.status && Kx ? Hx.response.achOwnClaimable : null;
      return (0, Zx.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, Zx.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: ox("achievements:tab")
        }), "loading" === Hx.status && (0, Zx.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === Hx.status && (0, Zx.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: ox("achievements:loadFailed")
        }), fx && ((null !== (Ex = fx.achXp) && void 0 !== Ex ? Ex : 0) > 0 || (0, ux.s)(fx) ? (0, Zx.jsx)(Qx, {
          view: fx,
          isOwnProfile: Kx,
          claim: cx && (0, ux.i)(cx),
          onClaim: rx,
          onSeeAll: Bx
        }) : (0, Zx.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: ox("achievements:noRecordYet")
        }))]
      })
    }

    function Qx(xx) {
      var Ex;
      let {
        view: Hx,
        isOwnProfile: ox,
        claim: fx,
        onClaim: cx,
        onSeeAll: Tx
      } = xx;
      const {
        t: px,
        selectedLanguage: hx
      } = (0, vx.J)(), [Px, jx] = (0, Kx.useState)(!1), Yx = (0, dx.h)(Hx.achShowcase), ax = (0, ux.q)(Hx), Rx = (0, ux.m)(ax.length), Ax = (0, ux.e)(Hx);
      return (0, Zx.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [rx.e && (0, Zx.jsx)(Bx.c, {
          level: (0, rx.i)(null !== (Ex = Hx.achXp) && void 0 !== Ex ? Ex : 0),
          totalXp: ox ? Hx.achXp : void 0
        }), fx && (0, Zx.jsx)(tx, {
          claim: fx,
          onClaim: cx
        }), (Yx.length > 0 || ox) && (0, Zx.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, Zx.jsx)(dx.b, {
            showcase: Yx,
            showsEmptySlots: ox,
            onPick: Tx
          }), ox && 0 === Yx.length && (0, Zx.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: px("achievements:showcaseHint")
          })]
        }), ax.length > 0 && (0, Zx.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (Px ? ax : ax.slice(0, Rx)).map((xx => (0, Zx.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, Zx.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, Gx.t)(px, xx.achScope)
            }), (0, Zx.jsx)(Sx.d, {
              value: xx.achUnlocked,
              target: xx.achTotal,
              compact: !0
            })]
          }, xx.achScope)))
        }), Rx < ax.length && (0, Zx.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": Px,
          onClick: () => {
            jx(!Px)
          },
          children: Px ? px("achievements:showLess") : px("achievements:moreGames", {
            count: (ax.length - Rx).toLocaleString(hx.code)
          })
        }), Ax.length > 0 && (0, Zx.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, Zx.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: px("achievements:latest")
          }), Ax.map(((xx, Ex) => {
            var Hx;
            return (0, Zx.jsx)(dx.e, {
              unlock: xx,
              onPick: () => {
                Tx(xx.achKey)
              }
            }, null !== (Hx = xx.achKey) && void 0 !== Hx ? Hx : `secret${Ex}`)
          }))]
        }), (0, Zx.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            Tx(null)
          },
          children: px("achievements:seeAll")
        })]
      })
    }
  },
  40241: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => hx,
      i: () => fx,
      m: () => px,
      q: () => cx,
      s: () => Bx,
      t: () => ox
    });
    var Kx = Hx(40217),
      rx = Hx(4202),
      vx = Hx(4199);

    function Bx(xx) {
      return xx.achRecent.length > 0 || xx.achSets.some((xx => xx.achUnlocked > 0))
    }

    function ox(xx, Ex) {
      var Hx;
      return Ex || (null !== (Hx = xx.achXp) && void 0 !== Hx ? Hx : 0) > 0 || Bx(xx)
    }

    function fx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kx.c;
      const Hx = [],
        Bx = [];
      let ox = 0;
      for (const Kx of xx) {
        const xx = Ex.getDefinition(Kx);
        xx && (Ex.isClaimableIn(Kx, []) ? (Hx.push(Kx), ox += (0, rx._)(xx)) : Bx.push((0, vx.i)(Kx).scope))
      }
      if (0 === Hx.length && 0 === Bx.length) return null;
      const fx = new Set(Bx);
      return {
        keys: Hx,
        xp: ox,
        inGames: Bx.length,
        inGameScope: 1 === fx.size ? [...fx][0] : null
      }
    }

    function cx(xx) {
      return xx.achSets.filter((xx => xx.achScope !== rx.eb && xx.achUnlocked > 0)).sort(((xx, Ex) => Ex.achUnlocked - xx.achUnlocked || Ex.achUnlocked / Ex.achTotal - xx.achUnlocked / xx.achTotal))
    }
    const Tx = 4;

    function px(xx) {
      return xx > Tx + 1 ? Tx : xx
    }

    function hx(xx) {
      return xx.achRecent.filter((Ex => null === Ex.achKey || !xx.achShowcase.includes(Ex.achKey)))
    }
  },
  11604: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox,
      g: () => fx
    });
    var Kx = Hx(25),
      rx = Hx(1646),
      vx = Hx(113);
    const Bx = {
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

    function ox() {
      return (0, vx.isMobile)() && "function" === typeof navigator.vibrate
    }
    const fx = new class {
      constructor(xx) {
        this.deps = xx, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(xx, Ex) {
        var Hx;
        if (!this.deps.enabled()) return;
        const Kx = Bx[xx],
          rx = null !== Ex && void 0 !== Ex ? Ex : Kx.pattern;
        if (null === rx) return void console.warn("No vibration pattern for", xx);
        const vx = this.deps.now();
        vx - this.lastAnyAt < 40 && Kx.priority < this.playingPriority || vx - (null !== (Hx = this.lastAt.get(xx)) && void 0 !== Hx ? Hx : -1 / 0) < Kx.minGapMs || vx < this.playingUntil && Kx.priority < this.playingPriority || (this.lastAt.set(xx, vx), this.lastAnyAt = vx, this.playingUntil = vx + rx.reduce(((xx, Ex) => xx + Ex), 0), this.playingPriority = Kx.priority, this.deps.vibrate(rx))
      }
    }({
      vibrate: xx => {
        navigator.vibrate([...xx])
      },
      now: () => performance.now(),
      enabled: () => ox() && Kx.d.get("isTouchScreen") && Kx.d.get("clientEscMenuOptions").vibration && !(0, rx.e)()
    })
  },
  37593: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Kx
    });
    const Kx = 10
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);