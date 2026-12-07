export const id = 192;
export const ids = [192, 253];
export const modules = {
  39685: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ix,
      f: () => wx,
      h: () => lx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(39709),
      bx = gx(39707),
      Fx = gx(39726),
      fx = gx(1429),
      zx = gx(39691),
      kx = gx(39722),
      sx = gx(1526);

    function ax(xx) {
      let {
        achievementKey: px,
        unlockedAt: gx
      } = xx;
      const {
        t: Zx,
        selectedLanguage: Px
      } = (0, fx.D)(), Fx = (0, Ux.j)(px), ax = bx.f.getDefinition(px);
      if (!Fx || !ax) return null;
      const wx = null === gx ? ax.title : `${ax.title}\n${Zx("achievements:unlockedOn",{date:(0,kx.c)(Px.code,gx)})}`;
      return (0, sx.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: wx,
        children: (0, sx.jsx)(zx.e, {
          scope: Fx.scope,
          id: Fx.name,
          locked: !1
        })
      })
    }

    function wx(xx) {
      var px;
      let {
        unlock: gx,
        onPick: Zx
      } = xx;
      const {
        t: Px
      } = (0, fx.D)(), Ux = null === gx.achKey ? null : bx.f.getDefinition(gx.achKey);
      if (null !== gx.achKey && !Ux) return null;
      const Fx = null !== gx.achKey ? (0, sx.jsx)(ax, {
        achievementKey: gx.achKey,
        unlockedAt: gx.achUnlockedAt
      }) : (0, sx.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Px("achievements:secretTitle"),
        children: (0, sx.jsx)(Nx, {
          scope: gx.achScope
        })
      });
      return Zx ? (0, sx.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (px = null === Ux || void 0 === Ux ? void 0 : Ux.title) && void 0 !== px ? px : Px("achievements:secretTitle"),
        onClick: Zx,
        children: Fx
      }) : Fx
    }

    function Nx(xx) {
      let {
        scope: px
      } = xx;
      return (0, sx.jsx)(zx.e, {
        scope: px,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function lx(xx) {
      return bx.f.getKnownKeys(xx)
    }

    function Ix(xx) {
      let {
        showcase: px,
        compact: gx = !1,
        showsEmptySlots: Zx = !1,
        onPick: Ux
      } = xx;
      const fx = lx(px);
      return (0, sx.jsx)("div", {
        className: Px()("AchievementShowcaseBanner", {
          Compact: gx
        }),
        children: Array.from({
          length: Zx ? Fx.f : fx.length
        }, ((xx, px) => {
          const Zx = px < fx.length ? fx[px] : null,
            Fx = null === Zx ? null : bx.f.getDefinition(Zx),
            zx = (0, sx.jsxs)(sx.Fragment, {
              children: [null !== Zx && (0, sx.jsx)(ax, {
                achievementKey: Zx,
                unlockedAt: null
              }), !gx && Fx && (0, sx.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: Fx.title
              })]
            });
          return Ux && null !== Zx && Fx ? (0, sx.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": Fx.title,
            onClick: () => {
              Ux(Zx)
            },
            children: zx
          }, Zx) : (0, sx.jsx)("div", {
            className: Px()("AchievementShowcaseSlot", {
              Empty: null === Fx
            }),
            children: zx
          }, null !== Zx && void 0 !== Zx ? Zx : `empty${px}`)
        }))
      })
    }
  },
  54842: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      PlayerProfileAchievements: () => ox,
      default: () => nx
    });
    gx(39682);
    var Zx = gx(74),
      Px = gx(39739),
      Ux = gx(1429),
      bx = gx(45094),
      Fx = gx(45105),
      fx = gx(45097),
      zx = gx(1648),
      kx = gx(45019),
      sx = gx(45022),
      ax = gx(39735),
      wx = gx(1526);

    function Nx(xx) {
      let {
        player: px,
        own: gx,
        openOnKey: Zx
      } = xx;
      const Px = (0, ax.h)({
        ...(0, ax.e)(px),
        achAll: !0
      });
      return (0, wx.jsx)(lx, {
        name: px.name,
        state: Px,
        own: gx,
        openOnKey: Zx
      })
    }

    function lx(xx) {
      let {
        name: px,
        state: gx,
        own: Zx = null,
        openOnKey: Px = null
      } = xx;
      const {
        t: Fx
      } = (0, Ux.D)(), zx = (0, kx.c)(), ax = "loaded" === gx.status ? gx.response : null, Nx = (0, fx.i)(ax, Zx), {
        snapshot: lx
      } = Nx, Ix = {
        claims: Nx.claims,
        saveShowcase: Nx.saveShowcase,
        rarities: zx,
        friends: null
      };
      return (0, wx.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, wx.jsxs)("div", {
          className: "PlayerAchievementsCabinetHeader",
          children: [(0, wx.jsx)("span", {
            className: "PlayerAchievementsCabinetTitle",
            children: Fx("achievements:playerAchievements", {
              name: px
            })
          }), lx && (0, wx.jsx)(bx.b, {
            level: lx.level
          })]
        }), "loading" === gx.status && (0, wx.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === gx.status || ax && !lx) && (0, wx.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: Fx("achievements:loadFailed")
        }), lx && (0, wx.jsx)(sx.c, {
          snapshot: lx,
          context: Ix,
          openOnKey: Px
        })]
      })
    }
    var Ix = gx(45067),
      cx = gx(39685),
      vx = gx(39722),
      dx = gx(39737),
      Yx = gx(1770),
      qx = gx(45043);

    function hx(xx) {
      let {
        claim: px,
        onClaim: gx
      } = xx;
      const {
        t: Zx,
        selectedLanguage: Px
      } = (0, Ux.D)(), bx = Px.code, Fx = (0, qx.l)(px.keys.join()), fx = px.keys.length, zx = fx > 0, kx = (0, vx.M)(Zx, bx, px.xp);
      let sx = null;
      if (px.inGames > 0) {
        const xx = {
          count: px.inGames.toLocaleString(bx)
        };
        sx = null === px.inGameScope ? Zx(zx ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", xx) : Zx(zx ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...xx,
          game: (0, vx.r)(Zx, px.inGameScope)
        })
      }
      return (0, wx.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [fx > 0 && (0, wx.jsx)(Yx.p, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: Fx.claiming,
          onClick: () => {
            Fx.send((() => gx(px.keys)))
          },
          children: [1 === fx ? Zx("achievements:profileClaimOne") : Zx("achievements:profileClaimMany", {
            count: fx.toLocaleString(bx)
          }), ...null === kx ? [] : [kx]].join(" \xb7 ")
        }), Fx.failed && (0, wx.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: Zx("achievements:claimFailed")
        }), null !== sx && (0, wx.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: sx
        })]
      })
    }

    function nx(xx) {
      let {
        player: px,
        isOwnProfile: gx
      } = xx;
      const Zx = (0, ax.h)((0, ax.e)(px));
      return (0, wx.jsx)(ox, {
        state: Zx,
        isOwnProfile: gx,
        onClaim: Fx.e,
        onSeeAll: xx => {
          ! function(xx, px) {
            let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            zx.NotificationProvider.showCustomPopup({
              body: (0, wx.jsx)(Nx, {
                player: xx,
                own: px,
                openOnKey: gx
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(px, gx ? fx.c : null, xx)
        }
      })
    }

    function ox(xx) {
      var px;
      let {
        state: gx,
        isOwnProfile: Zx,
        onClaim: Px,
        onSeeAll: bx
      } = xx;
      const {
        t: Fx
      } = (0, Ux.D)(), fx = "loaded" === gx.status ? gx.response.achView : void 0;
      if (null === fx || fx && !(0, dx.n)(fx, Zx)) return null;
      const zx = "loaded" === gx.status && Zx ? gx.response.achOwnClaimable : null;
      return (0, wx.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, wx.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: Fx("achievements:tab")
        }), "loading" === gx.status && (0, wx.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === gx.status && (0, wx.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: Fx("achievements:loadFailed")
        }), fx && ((null !== (px = fx.achXp) && void 0 !== px ? px : 0) > 0 || (0, dx.l)(fx) ? (0, wx.jsx)(Lx, {
          view: fx,
          isOwnProfile: Zx,
          claim: zx && (0, dx.d)(zx),
          onClaim: Px,
          onSeeAll: bx
        }) : (0, wx.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: Fx("achievements:noRecordYet")
        }))]
      })
    }

    function Lx(xx) {
      var px;
      let {
        view: gx,
        isOwnProfile: Fx,
        claim: fx,
        onClaim: zx,
        onSeeAll: kx
      } = xx;
      const {
        t: sx,
        selectedLanguage: ax
      } = (0, Ux.D)(), [Nx, lx] = (0, Zx.useState)(!1), Yx = (0, cx.h)(gx.achShowcase), qx = (0, dx.j)(gx), nx = (0, dx.g)(qx.length), ox = (0, dx.c)(gx);
      return (0, wx.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [Px.d && (0, wx.jsx)(bx.b, {
          level: (0, Px.l)(null !== (px = gx.achXp) && void 0 !== px ? px : 0),
          totalXp: Fx ? gx.achXp : void 0
        }), fx && (0, wx.jsx)(hx, {
          claim: fx,
          onClaim: zx
        }), (Yx.length > 0 || Fx) && (0, wx.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, wx.jsx)(cx.d, {
            showcase: Yx,
            showsEmptySlots: Fx,
            onPick: kx
          }), Fx && 0 === Yx.length && (0, wx.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: sx("achievements:showcaseHint")
          })]
        }), qx.length > 0 && (0, wx.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (Nx ? qx : qx.slice(0, nx)).map((xx => (0, wx.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, wx.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, vx.r)(sx, xx.achScope)
            }), (0, wx.jsx)(Ix.b, {
              value: xx.achUnlocked,
              target: xx.achTotal,
              compact: !0
            })]
          }, xx.achScope)))
        }), nx < qx.length && (0, wx.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": Nx,
          onClick: () => {
            lx(!Nx)
          },
          children: Nx ? sx("achievements:showLess") : sx("achievements:moreGames", {
            count: (qx.length - nx).toLocaleString(ax.code)
          })
        }), ox.length > 0 && (0, wx.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, wx.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: sx("achievements:latest")
          }), ox.map(((xx, px) => {
            var gx;
            return (0, wx.jsx)(cx.f, {
              unlock: xx,
              onPick: () => {
                kx(xx.achKey)
              }
            }, null !== (gx = xx.achKey) && void 0 !== gx ? gx : `secret${px}`)
          }))]
        }), (0, wx.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            kx(null)
          },
          children: sx("achievements:seeAll")
        })]
      })
    }
  },
  39737: (xx, px, gx) => {
    gx.d(px, {
      c: () => ax,
      d: () => fx,
      g: () => sx,
      j: () => zx,
      l: () => bx,
      n: () => Fx
    });
    var Zx = gx(39707),
      Px = gx(39699),
      Ux = gx(39709);

    function bx(xx) {
      return xx.achRecent.length > 0 || xx.achSets.some((xx => xx.achUnlocked > 0))
    }

    function Fx(xx, px) {
      var gx;
      return px || (null !== (gx = xx.achXp) && void 0 !== gx ? gx : 0) > 0 || bx(xx)
    }

    function fx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zx.f;
      const gx = [],
        bx = [];
      let Fx = 0;
      for (const Zx of xx) {
        const xx = px.getDefinition(Zx);
        xx && (px.isClaimableIn(Zx, []) ? (gx.push(Zx), Fx += (0, Px.db)(xx)) : bx.push((0, Ux.j)(Zx).scope))
      }
      if (0 === gx.length && 0 === bx.length) return null;
      const fx = new Set(bx);
      return {
        keys: gx,
        xp: Fx,
        inGames: bx.length,
        inGameScope: 1 === fx.size ? [...fx][0] : null
      }
    }

    function zx(xx) {
      return xx.achSets.filter((xx => xx.achScope !== Px.hb && xx.achUnlocked > 0)).sort(((xx, px) => px.achUnlocked - xx.achUnlocked || px.achUnlocked / px.achTotal - xx.achUnlocked / xx.achTotal))
    }
    const kx = 4;

    function sx(xx) {
      return xx > kx + 1 ? kx : xx
    }

    function ax(xx) {
      return xx.achRecent.filter((px => null === px.achKey || !xx.achShowcase.includes(px.achKey)))
    }
  },
  11229: (xx, px, gx) => {
    gx.d(px, {
      d: () => Fx,
      e: () => fx
    });
    var Zx = gx(24),
      Px = gx(1626),
      Ux = gx(110);
    const bx = {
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

    function Fx() {
      return (0, Ux.isMobile)() && "function" === typeof navigator.vibrate
    }
    const fx = new class {
      constructor(xx) {
        this.deps = xx, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(xx, px) {
        var gx;
        if (!this.deps.enabled()) return;
        const Zx = bx[xx],
          Px = null !== px && void 0 !== px ? px : Zx.pattern;
        if (null === Px) return void console.warn("No vibration pattern for", xx);
        const Ux = this.deps.now();
        Ux - this.lastAnyAt < 40 && Zx.priority < this.playingPriority || Ux - (null !== (gx = this.lastAt.get(xx)) && void 0 !== gx ? gx : -1 / 0) < Zx.minGapMs || Ux < this.playingUntil && Zx.priority < this.playingPriority || (this.lastAt.set(xx, Ux), this.lastAnyAt = Ux, this.playingUntil = Ux + Px.reduce(((xx, px) => xx + px), 0), this.playingPriority = Zx.priority, this.deps.vibrate(Px))
      }
    }({
      vibrate: xx => {
        navigator.vibrate([...xx])
      },
      now: () => performance.now(),
      enabled: () => Fx() && Zx.e.get("isTouchScreen") && Zx.e.get("clientEscMenuOptions").vibration && !(0, Px.d)()
    })
  },
  37048: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx
    });
    const Zx = 10
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);