export const id = 255;
export const ids = [253, 255];
export const modules = {
  45076: (xx, px, gx) => {
    gx.d(px, {
      e: () => wx,
      h: () => sx
    });
    gx(45081);
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1429),
      bx = gx(39691),
      Fx = gx(45067),
      fx = gx(39722),
      zx = gx(45085),
      kx = gx(1526);

    function sx() {
      const {
        t: xx
      } = (0, Ux.D)();
      return (0, kx.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: xx("achievements:unverifiedHint"),
        children: xx("achievements:unverified")
      })
    }

    function ax(xx) {
      let {
        snapshot: px
      } = xx;
      const {
        t: gx,
        selectedLanguage: Zx
      } = (0, Ux.D)(), bx = Zx.code, Fx = (0, zx.g)(px);
      return (0, kx.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, kx.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === Fx.length ? gx("achievements:creatorGamesEmpty") : gx("achievements:creatorGamesNotice")
        }), Fx.map((xx => (0, kx.jsxs)("section", {
          className: Px()("AchievementCreatorGame", {
            Current: xx.current
          }),
          children: [(0, kx.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, kx.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: xx.name
            }), (0, kx.jsx)(sx, {}), (0, kx.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === xx.total ? gx("achievements:creatorUnlockedCount", {
                count: xx.unlocked.toLocaleString(bx)
              }) : gx("achievements:unlockedCount", {
                unlocked: xx.unlocked.toLocaleString(bx),
                total: xx.total.toLocaleString(bx)
              })
            })]
          }), xx.achievements.map((xx => (0, kx.jsx)(Nx, {
            view: xx
          }, xx.key)))]
        }, xx.scope)))]
      })
    }

    function wx(xx) {
      let {
        snapshot: px
      } = xx;
      const {
        t: gx
      } = (0, Ux.D)();
      return 0 === (0, zx.g)(px).length ? null : (0, kx.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, kx.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: gx("achievements:creatorGames")
        }), (0, kx.jsx)(ax, {
          snapshot: px
        })]
      })
    }

    function Nx(xx) {
      let {
        view: px
      } = xx;
      const {
        t: gx,
        selectedLanguage: Zx
      } = (0, Ux.D)(), zx = null === px.unlockedAt;
      return (0, kx.jsxs)("div", {
        className: Px()("AchievementRow", {
          Locked: zx
        }),
        children: [(0, kx.jsx)(bx.e, {
          className: "AchievementRowIcon",
          scope: px.scope,
          id: px.id,
          locked: zx
        }), (0, kx.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, kx.jsx)("span", {
            className: "AchievementRowTitle",
            children: px.title
          }), (0, kx.jsx)("span", {
            className: "AchievementRowDescription",
            children: px.description
          }), (0, kx.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [px.progress && (0, kx.jsx)(Fx.b, {
              value: px.progress.value,
              target: px.progress.target
            }), null !== px.unlockedAt && (0, kx.jsx)("span", {
              children: gx("achievements:unlockedOn", {
                date: (0, fx.c)(Zx.code, px.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45048: (xx, px, gx) => {
    gx.d(px, {
      b: () => fx,
      c: () => Fx
    });
    var Zx = gx(39699),
      Px = gx(1429),
      Ux = gx(39722),
      bx = gx(1526);

    function Fx(xx) {
      return `AchievementDifficulty-${xx}`
    }

    function fx(xx) {
      let {
        difficulty: px,
        labelShown: gx = !0
      } = xx;
      const {
        t: fx
      } = (0, Px.D)(), zx = Zx.g.indexOf(px) + 1;
      return (0, bx.jsxs)("span", {
        className: `AchievementDifficultyPips ${Fx(px)}`,
        children: [(0, bx.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: Zx.g.map(((xx, px) => (0, bx.jsx)("span", {
            className: px < zx ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, xx)))
        }), (0, bx.jsx)("span", {
          className: gx ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, Ux.j)(fx, px)
        })]
      })
    }
  },
  39691: (xx, px, gx) => {
    gx.d(px, {
      e: () => cx
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(39707),
      Fx = gx(39709),
      fx = gx(39699);
    const zx = new Map([
      [fx.hb, () => gx.e(349).then((() => gx(54534))).then((xx => xx.default))]
    ]);
    var kx = gx(1693),
      sx = gx(1526);
    const ax = new Map;

    function wx(xx) {
      var px;
      const [gx, Px] = (0, Zx.useState)(null);
      return (0, Zx.useEffect)((() => {
        if (null === xx || ax.has(xx) || ! function(xx) {
            return zx.has(xx)
          }(xx)) return;
        let px = !0;
        return async function(xx) {
          const px = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zx).get(xx);
          return px ? px().catch((px => (console.error(`Failed to load achievement art for ${xx}`, px), null))) : null
        }(xx).then((gx => {
          null !== gx && (ax.set(xx, gx), px && Px({
            scope: xx,
            art: gx
          }))
        })), () => {
          px = !1
        }
      }), [xx]), null === xx ? null : (null === gx || void 0 === gx ? void 0 : gx.scope) === xx ? gx.art : null !== (px = ax.get(xx)) && void 0 !== px ? px : null
    }
    const Nx = 128;
    let lx = 0;

    function Ix(xx) {
      let {
        src: px,
        silhouette: gx
      } = xx;
      const [Px] = (0, Zx.useState)((() => lx++)), [Ux, bx] = (0, Zx.useState)(!1);
      if (Ux) return null;
      const Fx = `AchievementArtOutline${Px}${gx?"Silhouette":""}`;
      return (0, sx.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, sx.jsxs)("filter", {
          id: Fx,
          colorInterpolationFilters: "sRGB",
          children: [(0, sx.jsx)("feComponentTransfer", {
            in: gx ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, sx.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, sx.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), gx ? (0, sx.jsxs)(sx.Fragment, {
            children: [(0, sx.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, sx.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, sx.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, sx.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, sx.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, Fx), (0, sx.jsx)("image", {
          href: px,
          width: Nx,
          height: Nx,
          filter: `url(#${Fx})`,
          onError: () => {
            bx(!0)
          }
        })]
      })
    }
    const cx = (0, Zx.memo)((function(xx) {
      let {
        scope: px,
        id: gx,
        locked: Zx,
        hidden: Px = !1,
        lockBadge: fx = !0,
        className: zx
      } = xx;
      const ax = wx(Px ? null : px),
        Nx = ax && Object.hasOwn(ax, gx) ? ax[gx] : null,
        lx = Px ? null : function(xx, px) {
          var gx, Zx;
          return null !== (gx = null === (Zx = bx.f.getDefinition((0, Fx.f)(xx, px))) || void 0 === Zx ? void 0 : Zx.category) && void 0 !== gx ? gx : null
        }(px, gx);
      return (0, sx.jsxs)("span", {
        className: Ux()("AchievementIcon", lx && `AchievementTile-${lx}`, zx, {
          AchievementIconLocked: Zx
        }),
        "aria-hidden": "true",
        children: [(0, sx.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Px && (0, sx.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== Nx && (0, sx.jsx)(Ix, {
            src: Nx,
            silhouette: Zx
          }, Nx)]
        }), Zx && fx && (0, sx.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, sx.jsx)(kx.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  45067: (xx, px, gx) => {
    gx.d(px, {
      b: () => Fx
    });
    var Zx = gx(1352),
      Px = gx.n(Zx),
      Ux = gx(1429),
      bx = gx(1526);

    function Fx(xx) {
      let {
        value: px,
        target: gx,
        compact: Zx = !1
      } = xx;
      const {
        t: Fx,
        selectedLanguage: fx
      } = (0, Ux.D)(), zx = Fx("achievements:progress", {
        value: px.toLocaleString(fx.code),
        target: gx.toLocaleString(fx.code)
      });
      return (0, bx.jsxs)("div", {
        className: Px()("AchievementProgress", {
          Compact: Zx
        }),
        children: [(0, bx.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": gx,
          "aria-valuenow": px,
          "aria-valuetext": zx,
          children: (0, bx.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*px/gx)}%`
            }
          })
        }), (0, bx.jsx)("span", {
          className: "AchievementProgressLabel",
          children: zx
        })]
      })
    }
  },
  56563: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => Kx
    });
    var Zx = gx(74),
      Px = gx(475),
      Ux = gx(24),
      bx = gx(44991),
      Fx = gx(1994),
      fx = gx(44998);

    function zx(xx) {
      switch (xx.kind) {
        case "unlock":
          return [xx.event.key];
        case "moreUnlocks":
          return xx.events.map((xx => xx.key));
        case "backfill":
          return xx.backfill.keys;
        case "claimed":
          return xx.claimed.keys
      }
    }

    function kx(xx, px) {
      return "moreUnlocks" === xx.kind && "moreUnlocks" === px.kind ? {
        kind: "moreUnlocks",
        events: [...xx.events, ...px.events]
      } : "claimed" === xx.kind && "claimed" === px.kind ? {
        kind: "claimed",
        claimed: (0, fx.g)(xx.claimed, px.claimed)
      } : null
    }
    var sx = gx(2003),
      ax = (gx(39682), gx(1352)),
      wx = gx.n(ax),
      Nx = gx(142),
      lx = gx(39709),
      Ix = gx(39707),
      cx = gx(39699),
      vx = gx(1429),
      dx = gx(2765),
      Yx = gx(2767),
      qx = gx(45019),
      hx = gx(45111),
      nx = gx(45076),
      ox = gx(39691),
      Lx = gx(45048),
      Tx = gx(39722),
      Cx = gx(45085),
      Hx = gx(1526);

    function Bx(xx, px) {
      var gx;
      const Zx = null !== (gx = (0, Nx.d)(px.companions, xx)) && void 0 !== gx ? gx : null,
        Px = (0, Cx.d)(px, xx);
      if (Px) {
        const {
          scope: px,
          id: gx,
          title: Ux,
          description: bx,
          gameName: Fx
        } = Px;
        return {
          key: xx,
          scope: px,
          id: gx,
          title: Ux,
          description: bx,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: Fx,
          companion: Zx
        }
      }
      const Ux = (0, lx.j)(xx),
        bx = Ix.f.getDefinition(xx);
      return Ux && bx ? {
        key: xx,
        scope: Ux.scope,
        id: Ux.name,
        title: bx.title,
        description: bx.description,
        difficulty: (0, cx.Q)(bx),
        claimXp: (0, cx.db)(bx),
        reward: Ix.f.getReward(xx),
        creatorGameName: null,
        companion: Zx
      } : (console.warn(`No achievement ${xx} to announce`), null)
    }

    function ex(xx) {
      return xx.reduce(((xx, px) => cx.g.indexOf(px.difficulty) > cx.g.indexOf(xx.difficulty) ? px : xx))
    }

    function Xx(xx) {
      return xx.filter((xx => null !== xx && "" !== xx)).join(" \xb7 ")
    }

    function yx(xx, px, gx, Zx, Px, Ux) {
      const bx = Zx.length.toLocaleString(px);
      if ("claimed" === gx.kind) {
        const Px = Xx((0, Tx.G)(xx, px, gx.claimed.xp, gx.claimed.rewards)),
          Ux = "" === Px ? null : Px;
        return 1 === Zx.length ? {
          name: Zx[0].title,
          happened: xx("achievements:toastClaimedOne"),
          gains: Ux,
          description: null
        } : {
          name: xx("achievements:toastClaimedMany", {
            count: bx
          }),
          happened: null,
          gains: Ux,
          description: null
        }
      }
      const Fx = function(xx, px, gx, Zx) {
          const Px = gx.filter((xx => Zx.unclaimed.includes(xx.key)));
          let Ux = 0;
          for (const fx of Px) Ux += fx.claimXp;
          const bx = xx => Zx.rewardScopes.includes(xx.scope),
            [Fx] = Px;
          if (1 === Px.length && Fx.reward && !bx(Fx)) return (0, Tx.K)(xx, px, Ux, [Fx.reward], Fx.scope);
          const zx = (0, fx.k)(Px.map((xx => bx(xx) ? xx.reward : null)));
          return (0, Tx.K)(xx, px, Ux, zx, null)
        }(xx, px, Zx, Px),
        zx = Ux && null !== Fx ? xx("achievements:toastToClaim", {
          what: Fx
        }) : Fx;
      if ("backfill" === gx.kind) return {
        name: (0, Tx.D)(xx, px, gx.backfill.scope, gx.backfill.keys),
        happened: null,
        gains: zx,
        description: null
      };
      if ("unlock" === gx.kind || 1 === Zx.length) {
        const [px] = Zx;
        if (null !== px.creatorGameName) return {
          name: px.title,
          happened: (0, Hx.jsxs)(Hx.Fragment, {
            children: [(0, Hx.jsx)(nx.h, {}), Xx([xx("achievements:toastCreator"), px.creatorGameName])]
          }),
          gains: null,
          description: px.description
        };
        const gx = null === px.companion ? xx("achievements:toastUnlocked") : xx("achievements:toastUnlockedWith", {
          name: px.companion
        });
        return {
          name: px.title,
          happened: (0, Hx.jsxs)(Hx.Fragment, {
            children: [(0, Hx.jsx)(Lx.b, {
              difficulty: px.difficulty,
              labelShown: !1
            }), gx]
          }),
          gains: zx,
          description: `${(0,Tx.r)(xx,px.scope)} \xb7 ${px.description}`
        }
      }
      return {
        name: xx("achievements:toastMoreUnlocked", {
          count: bx
        }),
        happened: null,
        gains: zx,
        description: null
      }
    }

    function Dx(xx, px) {
      return "claimed" !== xx.kind && zx(xx).some((xx => px.claimable.includes(xx)))
    }

    function Jx(xx) {
      const px = function(xx, px) {
        const gx = zx(xx).flatMap((xx => {
          var gx;
          return px.claimable.includes(xx) && null !== (gx = Bx(xx, px)) && void 0 !== gx ? gx : []
        }));
        return gx.length > 0 ? ex(gx).key : null
      }(xx, bx.achievementClientState.getSnapshot());
      null !== px && (0, hx.j)(px), Ux.e.set({
        openEverythingMenuName: Px.q
      })
    }(0, sx.i)({
      View: function(xx) {
        let {
          toastKey: px,
          card: gx,
          showKeys: Px,
          hide: Ux
        } = xx;
        const {
          t: bx,
          selectedLanguage: fx
        } = (0, vx.D)(), kx = (0, qx.g)(), sx = Dx(gx, kx);
        (0, Zx.useEffect)((() => {
          Px && sx && Fx.f.noteActionShown(px, Yx.H)
        }), [px, gx, Px, sx]);
        const ax = zx(gx).flatMap((xx => {
          var px;
          return null !== (px = Bx(xx, kx)) && void 0 !== px ? px : []
        }));
        if (0 === ax.length) return null;
        const Nx = ex(ax),
          {
            name: lx,
            happened: Ix,
            gains: cx,
            description: hx
          } = yx(bx, fx.code, gx, ax, kx, sx);
        return (0, Hx.jsxs)("div", {
          className: wx()("NotificationToast NotificationToastNamed AchievementNotificationToast", (0, Lx.c)(Nx.difficulty)),
          children: [(0, Hx.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, Hx.jsx)(ox.e, {
              className: "AchievementNotificationToastIcon",
              scope: Nx.scope,
              id: Nx.id,
              locked: !1
            })
          }), (0, Hx.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== hx && void 0 !== hx ? hx : void 0,
            children: [(0, Hx.jsx)("div", {
              className: "NotificationToastName",
              children: lx
            }), [Ix, cx].map(((xx, px) => xx && (0, Hx.jsx)("div", {
              className: "NotificationToastStatus",
              children: (0, Hx.jsx)("span", {
                children: xx
              })
            }, px)))]
          }), (0, Hx.jsx)(dx.e, {
            action: sx ? {
              label: bx("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                Jx(gx), Ux()
              }
            } : null,
            showKeys: Px,
            hide: Ux
          })]
        })
      },
      isClaimable: xx => Dx(xx, bx.achievementClientState.getSnapshot()),
      show: Jx
    });
    const Qx = new class {
      constructor(xx) {
        this.options = xx, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(xx) {
        const px = [xx.onUnlock((xx => {
          this.push(xx)
        })), xx.onBackfill((xx => {
          this.pushBackfill(xx)
        })), xx.onClaimed((xx => {
          this.pushClaimed(xx)
        })), xx.subscribe((() => {
          !0 === xx.getSnapshot().hidden && this.clear()
        })), Fx.f.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const xx of px) xx();
          this.clear()
        }
      }
      setHeld(xx) {
        this.isHeld = xx, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((xx => "claimed" === xx.kind)), Fx.f.hideAchievements((xx => "claimed" !== xx.kind))
      }
      push(xx) {
        this.pending.push(xx), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(xx) {
        !this.options.isAchievementsMenuOpen() && xx.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: xx
        })
      }
      pushClaimed(xx) {
        xx.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: xx
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], Fx.f.hideAchievements((() => !0))
      }
      flush() {
        const xx = this.pending.filter((xx => this.options.isAnnounceable(xx.key)));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const px of xx) {
            const xx = this.getCards(),
              gx = xx.filter((xx => "unlock" === xx.kind)).length < 3 && !xx.some((xx => "moreUnlocks" === xx.kind));
            this.enqueue(gx ? {
              kind: "unlock",
              event: px
            } : {
              kind: "moreUnlocks",
              events: [px]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return Fx.f.getToasts().flatMap((xx => "achievement" === xx.kind ? [xx.card] : []))
      }
      enqueue(xx) {
        for (const [px, gx] of this.waiting.entries()) {
          const Zx = kx(gx, xx);
          if (Zx) return void(this.waiting[px] = Zx)
        }
        this.waiting.push(xx), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((xx => !Fx.f.joinAchievement((px => kx(px, xx))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && Fx.f.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [xx, ...px] = this.waiting;
            this.waiting = px, Fx.f.showAchievement("moreUnlocks" === xx.kind && 1 === xx.events.length ? {
              kind: "unlock",
              event: xx.events[0]
            } : xx)
          }
      }
    }({
      isAchievementsMenuOpen: () => Ux.e.get("openEverythingMenuName") === Px.q,
      isAnnounceable: xx => null !== Bx(xx, bx.achievementClientState.getSnapshot()),
      getShownLimit: () => Ux.e.get("isTouchScreen") ? 2 : 3
    });

    function Kx() {
      const {
        openEverythingMenuName: xx,
        loadingOverlayVisible: px
      } = (0, Ux.p)(["openEverythingMenuName", "loadingOverlayVisible"]), gx = xx === Px.q;
      return (0, Zx.useEffect)((() => {
        Qx.setHeld(px || gx)
      }), [px, gx]), (0, Zx.useEffect)((() => Qx.attach(bx.achievementClientState)), []), (0, Zx.useEffect)((() => {
        gx && Qx.achievementsMenuOpened()
      }), [gx]), null
    }
  },
  45019: (xx, px, gx) => {
    gx.d(px, {
      c: () => sx,
      g: () => zx,
      i: () => wx
    });
    var Zx = gx(74),
      Px = gx(44991);

    function Ux(xx) {
      let {
        achRarities: px
      } = xx;
      return new Map(Object.entries(px).map((xx => {
        let [px, {
          achPercent: gx,
          achTier: Zx
        }] = xx;
        return [px, {
          percent: gx,
          tier: Zx
        }]
      })))
    }
    var bx = gx(1834),
      Fx = gx(1376),
      fx = gx(24);

    function zx() {
      const [xx, px] = (0, Zx.useState)((() => Px.achievementClientState.getSnapshot()));
      return (0, Zx.useEffect)((() => (px(Px.achievementClientState.getSnapshot()), Px.achievementClientState.subscribe((() => {
        px(Px.achievementClientState.getSnapshot())
      })))), []), xx
    }
    const kx = new class {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = xx, this.now = px, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      load() {
        const xx = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && xx - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = xx, this.fetchRarities().then((xx => {
          this.mocked || this.set(Ux(xx))
        }), (xx => {
          console.error("Failed to load achievement rarities", xx)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(xx) {
        this.mocked = !0, this.set(Ux(xx))
      }
      set(xx) {
        this.rarities = xx;
        for (const px of this.listeners) px()
      }
    }((async () => bx.e.makeSocialApiRequest("/social/get-achievement-rarity", await Fx.userContextManager.getCurrentUserContext())));

    function sx() {
      const [xx, px] = (0, Zx.useState)((() => kx.get()));
      return (0, Zx.useEffect)((() => (kx.load(), px(kx.get()), kx.subscribe((() => {
        px(kx.get())
      })))), []), xx
    }
    const ax = (0, Zx.createContext)(null);

    function wx() {
      const xx = (0, Zx.useContext)(ax),
        {
          gameState: px
        } = (0, fx.p)(["gameState"]),
        {
          hasRecord: gx
        } = zx();
      return null !== xx && void 0 !== xx ? xx : "inGame" === px && gx
    }
  },
  39722: (xx, px, gx) => {
    gx.d(px, {
      B: () => lx,
      D: () => zx,
      G: () => ax,
      K: () => wx,
      M: () => sx,
      O: () => ox,
      c: () => Yx,
      e: () => qx,
      g: () => fx,
      i: () => cx,
      j: () => Nx,
      k: () => nx,
      m: () => vx,
      q: () => dx,
      r: () => bx,
      u: () => Ix,
      y: () => hx
    });
    var Zx = gx(1897),
      Px = gx(39699),
      Ux = gx(39709);

    function bx(xx, px) {
      return xx(`achievements:set_${px}`)
    }
    const Fx = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function fx(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Ux = xx(Fx[px], {
        game: bx(xx, gx),
        minutes: Px.n
      });
      return null === Zx ? Ux : xx("achievements:countsInWithMaxPerMinute", {
        where: Ux,
        max: Zx
      })
    }

    function zx(xx, px, gx, Zx) {
      const Fx = Zx.filter((xx => {
        var px;
        return (null === (px = (0, Ux.j)(xx)) || void 0 === px ? void 0 : px.scope) === gx
      })).length;
      if (gx === Px.hb) return 1 === Fx ? xx("achievements:toastBackfillAccountOne") : xx("achievements:toastBackfillAccountMany", {
        count: Fx.toLocaleString(px)
      });
      const fx = bx(xx, gx);
      return 1 === Fx ? xx("achievements:toastBackfillOne", {
        game: fx
      }) : xx("achievements:toastBackfillMany", {
        count: Fx.toLocaleString(px),
        game: fx
      })
    }

    function kx(xx, px, gx) {
      const Zx = gx.amount.toLocaleString(px);
      return 1 === gx.amount ? xx(`achievements:reward_${gx.currency}_one`, {
        count: Zx
      }) : xx(`achievements:reward_${gx.currency}_many`, {
        count: Zx
      })
    }

    function sx(xx, px, gx) {
      let Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return gx <= 0 || null === (0, Zx.c)(Px) ? null : xx("achievements:seasonPassXp", {
        xp: gx.toLocaleString(px)
      })
    }

    function ax(xx, px, gx, Zx) {
      const Px = sx(xx, px, gx),
        Ux = null === Px ? [] : [Px];
      for (const bx of Zx) Ux.push(kx(xx, px, bx));
      return Ux
    }

    function wx(xx, px, gx, Zx, Px) {
      const Ux = ax(xx, px, gx, Zx);
      if (0 === Ux.length) return null;
      const Fx = 1 === Ux.length ? Ux[0] : xx("achievements:claimAnd", {
        first: Ux.slice(0, -1).join(", "),
        last: Ux.at(-1)
      });
      return null === Px ? Fx : xx("achievements:toastClaimIn", {
        what: Fx,
        game: bx(xx, Px)
      })
    }

    function Nx(xx, px) {
      return xx(`achievements:difficulty_${px}`)
    }

    function lx(xx, px) {
      return px.hidden ? xx("achievements:secretTitle") : px.definition.title
    }

    function Ix(xx, px) {
      return xx("achievements:tier", {
        tier: `${px.index}/${px.count}`
      })
    }

    function cx(xx, px) {
      return px.hidden ? px.definition.hint ? xx("achievements:secretHint", {
        hint: px.definition.hint
      }) : "" : px.definition.description
    }

    function vx(xx, px) {
      return null !== px.unlockedAt || px.hidden || null === px.progressLimit ? null : xx(`achievements:progressLimit_${px.progressLimit}`)
    }

    function dx(xx, px, gx) {
      const Zx = xx(`achievements:rarity_${gx.tier}`);
      if (gx.percent > 0 && gx.percent < .1) return xx("achievements:rarityUnderTenth", {
        tier: Zx
      });
      const Px = gx.percent < 1 ? 1 : 0;
      return xx("achievements:rarityLine", {
        tier: Zx,
        percent: (Math.floor(gx.percent * 10 ** Px) / 10 ** Px).toLocaleString(px, {
          maximumFractionDigits: Px
        })
      })
    }

    function Yx(xx, px) {
      return new Date(1e3 * px).toLocaleDateString(xx, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function qx(xx, px) {
      return new Date(px).toLocaleDateString(xx, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function hx(xx, px, gx) {
      return xx(`achievements:timeLeft_${gx.unit}`, {
        count: gx.count.toLocaleString(px)
      })
    }

    function nx(xx, px, gx) {
      return xx("achievements:endsIn", {
        time: hx(xx, px, gx)
      })
    }

    function ox(xx, px, gx) {
      return xx("achievements:levelProgress", {
        value: gx.xpIntoLevel.toLocaleString(px),
        target: gx.xpForNextLevel.toLocaleString(px),
        next: (gx.level + 1).toLocaleString(px)
      })
    }
  },
  39682: (xx, px, gx) => {
    const Zx = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, gx(1429).e)(Zx)
  },
  45111: (xx, px, gx) => {
    gx.d(px, {
      d: () => Fx,
      g: () => bx,
      j: () => Ux
    });
    const Zx = 5e3;
    let Px = null;

    function Ux(xx) {
      Px = {
        key: xx,
        atMs: performance.now()
      }
    }

    function bx() {
      return Px && performance.now() - Px.atMs < Zx ? Px.key : null
    }

    function Fx() {
      Px = null
    }
  },
  45085: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      g: () => Ux
    });
    var Zx = gx(39709);

    function Px(xx, px) {
      let gx = 0;
      for (const Ux in xx.unlocks) {
        var Px;
        (null === (Px = (0, Zx.j)(Ux)) || void 0 === Px ? void 0 : Px.scope) === px && gx++
      }
      return gx
    }

    function Ux(xx) {
      const {
        creatorSet: px
      } = xx, gx = [];
      if (px) {
        const {
          scope: Ux,
          name: bx
        } = px.game, Fx = px.achievements.map((px => {
          const gx = (0, Zx.f)(Ux, px.id),
            Px = Object.hasOwn(xx.unlocks, gx) ? xx.unlocks[gx] : null,
            bx = Object.hasOwn(xx.counters, gx) ? xx.counters[gx] : 0;
          return {
            key: gx,
            scope: Ux,
            id: px.id,
            title: px.title,
            description: px.description,
            unlockedAt: Px,
            progress: null === Px && void 0 !== px.target ? {
              value: Math.min(bx, px.target),
              target: px.target
            } : null
          }
        }));
        gx.push({
          scope: Ux,
          name: bx,
          current: !0,
          unlocked: Px(xx, Ux),
          total: Fx.length,
          achievements: [...Fx.filter((xx => null !== xx.unlockedAt)), ...Fx.filter((xx => null === xx.unlockedAt))]
        })
      }
      for (const Zx of xx.creatorGames) Zx.scope !== (null === px || void 0 === px ? void 0 : px.game.scope) && gx.push({
        scope: Zx.scope,
        name: Zx.name,
        current: !1,
        unlocked: Px(xx, Zx.scope),
        total: null,
        achievements: []
      });
      return gx
    }

    function bx(xx, px) {
      const gx = (0, Zx.j)(px);
      if (!gx || !(0, Zx.g)(gx.scope)) return null;
      const [Px] = Ux(xx), bx = null !== Px && void 0 !== Px && Px.current && Px.scope === gx.scope ? Px.achievements.find((xx => xx.key === px)) : void 0;
      return bx ? {
        ...bx,
        gameName: Px.name
      } : null
    }
  },
  37048: (xx, px, gx) => {
    gx.d(px, {
      b: () => Zx
    });
    const Zx = 10
  },
  45081: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);