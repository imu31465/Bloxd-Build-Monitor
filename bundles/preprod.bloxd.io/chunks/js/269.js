export const id = 269;
export const ids = [267, 269];
export const modules = {
  42562: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Zx,
      e: () => hx
    });
    Hx(42570);
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(1391),
      Bx = Hx(1475),
      ox = Hx(40215),
      fx = Hx(42558),
      cx = Hx(40225),
      Tx = Hx(42579),
      px = Hx(1482);

    function hx() {
      const {
        t: xx
      } = (0, vx.J)();
      return (0, px.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: xx("achievements:unverifiedHint"),
        children: xx("achievements:unverified")
      })
    }

    function Px(xx) {
      let {
        snapshot: Ex
      } = xx;
      const {
        t: Hx,
        selectedLanguage: Kx
      } = (0, vx.J)(), Bx = Kx.code, ox = (0, Tx.e)(Ex);
      return (0, px.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, px.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === ox.length ? Hx("achievements:creatorGamesEmpty") : Hx("achievements:creatorGamesNotice")
        }), ox.map((xx => (0, px.jsxs)("section", {
          className: rx()("AchievementCreatorGame", {
            Current: xx.current
          }),
          children: [(0, px.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, px.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: xx.name
            }), (0, px.jsx)(hx, {}), (0, px.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === xx.total ? Hx("achievements:creatorUnlockedCount", {
                count: xx.unlocked.toLocaleString(Bx)
              }) : Hx("achievements:unlockedCount", {
                unlocked: xx.unlocked.toLocaleString(Bx),
                total: xx.total.toLocaleString(Bx)
              })
            })]
          }), xx.achievements.map((xx => (0, px.jsx)(jx, {
            view: xx
          }, xx.key)))]
        }, xx.scope)))]
      })
    }

    function Zx(xx) {
      let {
        snapshot: Ex
      } = xx;
      const {
        t: Hx
      } = (0, vx.J)();
      return 0 === (0, Tx.e)(Ex).length ? null : (0, px.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, px.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: Hx("achievements:creatorGames")
        }), (0, px.jsx)(Px, {
          snapshot: Ex
        })]
      })
    }

    function jx(xx) {
      let {
        view: Ex
      } = xx;
      const {
        t: Hx,
        selectedLanguage: Kx
      } = (0, vx.J)(), Tx = null === Ex.unlockedAt;
      return (0, px.jsxs)(Bx.b, {
        level: 2,
        surface: Tx ? "panel" : "card",
        className: rx()("AchievementRow", {
          Locked: Tx
        }),
        children: [(0, px.jsx)(ox.e, {
          className: "AchievementRowIcon",
          scope: Ex.scope,
          id: Ex.id,
          locked: Tx
        }), (0, px.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, px.jsx)("span", {
            className: "AchievementRowTitle",
            children: Ex.title
          }), (0, px.jsx)("span", {
            className: "AchievementRowDescription",
            children: Ex.description
          }), (0, px.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Ex.progress && (0, px.jsx)(fx.d, {
              value: Ex.progress.value,
              target: Ex.progress.target
            }), null !== Ex.unlockedAt && (0, px.jsx)("span", {
              children: Hx("achievements:unlockedOn", {
                date: (0, cx.c)(Kx.code, Ex.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  42529: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => fx,
      f: () => ox
    });
    var Kx = Hx(4202),
      rx = Hx(1391),
      vx = Hx(40225),
      Bx = Hx(1482);

    function ox(xx) {
      return `AchievementDifficulty-${xx}`
    }

    function fx(xx) {
      let {
        difficulty: Ex,
        labelShown: Hx = !0
      } = xx;
      const {
        t: fx
      } = (0, rx.J)(), cx = Kx.d.indexOf(Ex) + 1;
      return (0, Bx.jsxs)("span", {
        className: `AchievementDifficultyPips ${ox(Ex)}`,
        children: [(0, Bx.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: Kx.d.map(((xx, Ex) => (0, Bx.jsx)("span", {
            className: Ex < cx ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, xx)))
        }), (0, Bx.jsx)("span", {
          className: Hx ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, vx.i)(fx, Ex)
        })]
      })
    }
  },
  40215: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Sx
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(40217),
      ox = Hx(4199),
      fx = Hx(4202);
    const cx = new Map([
      [fx.eb, () => Hx.e(325).then((() => Hx(53031))).then((xx => xx.default))]
    ]);
    var Tx = Hx(1700),
      px = Hx(1482);
    const hx = new Map;

    function Px(xx) {
      var Ex;
      const [Hx, rx] = (0, Kx.useState)(null);
      return (0, Kx.useEffect)((() => {
        if (null === xx || hx.has(xx) || ! function(xx) {
            return cx.has(xx)
          }(xx)) return;
        let Ex = !0;
        return async function(xx) {
          const Ex = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cx).get(xx);
          return Ex ? Ex().catch((Ex => (console.error(`Failed to load achievement art for ${xx}`, Ex), null))) : null
        }(xx).then((Hx => {
          null !== Hx && (hx.set(xx, Hx), Ex && rx({
            scope: xx,
            art: Hx
          }))
        })), () => {
          Ex = !1
        }
      }), [xx]), null === xx ? null : (null === Hx || void 0 === Hx ? void 0 : Hx.scope) === xx ? Hx.art : null !== (Ex = hx.get(xx)) && void 0 !== Ex ? Ex : null
    }
    const Zx = 128;
    let jx = 0;

    function Yx(xx) {
      let {
        src: Ex,
        silhouette: Hx
      } = xx;
      const [rx] = (0, Kx.useState)((() => jx++)), [vx, Bx] = (0, Kx.useState)(!1);
      if (vx) return null;
      const ox = `AchievementArtOutline${rx}${Hx?"Silhouette":""}`;
      return (0, px.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, px.jsxs)("filter", {
          id: ox,
          colorInterpolationFilters: "sRGB",
          children: [(0, px.jsx)("feComponentTransfer", {
            in: Hx ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, px.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, px.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Hx ? (0, px.jsxs)(px.Fragment, {
            children: [(0, px.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, px.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, px.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, px.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, px.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, ox), (0, px.jsx)("image", {
          href: Ex,
          width: Zx,
          height: Zx,
          filter: `url(#${ox})`,
          onError: () => {
            Bx(!0)
          }
        })]
      })
    }
    const Sx = (0, Kx.memo)((function(xx) {
      let {
        scope: Ex,
        id: Hx,
        locked: Kx,
        hidden: rx = !1,
        lockBadge: fx = !0,
        className: cx
      } = xx;
      const hx = Px(rx ? null : Ex),
        Zx = hx && Object.hasOwn(hx, Hx) ? hx[Hx] : null,
        jx = rx ? null : function(xx, Ex) {
          var Hx, Kx;
          return null !== (Hx = null === (Kx = Bx.c.getDefinition((0, ox.f)(xx, Ex))) || void 0 === Kx ? void 0 : Kx.category) && void 0 !== Hx ? Hx : null
        }(Ex, Hx);
      return (0, px.jsxs)("span", {
        className: vx()("AchievementIcon", jx && `AchievementTile-${jx}`, cx, {
          AchievementIconLocked: Kx
        }),
        "aria-hidden": "true",
        children: [(0, px.jsxs)("span", {
          className: "AchievementIconFace",
          children: [rx && (0, px.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== Zx && (0, px.jsx)(Yx, {
            src: Zx,
            silhouette: Kx
          }, Zx)]
        }), Kx && fx && (0, px.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, px.jsx)(Tx.c, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42558: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => ox
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(1391),
      Bx = Hx(1482);

    function ox(xx) {
      let {
        value: Ex,
        target: Hx,
        compact: Kx = !1
      } = xx;
      const {
        t: ox,
        selectedLanguage: fx
      } = (0, vx.J)(), cx = ox("achievements:progress", {
        value: Ex.toLocaleString(fx.code),
        target: Hx.toLocaleString(fx.code)
      });
      return (0, Bx.jsxs)("div", {
        className: rx()("AchievementProgress", {
          Compact: Kx
        }),
        children: [(0, Bx.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Hx,
          "aria-valuenow": Ex,
          "aria-valuetext": cx,
          children: (0, Bx.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*Ex/Hx)}%`
            }
          })
        }), (0, Bx.jsx)("span", {
          className: "AchievementProgressLabel",
          children: cx
        })]
      })
    }
  },
  53402: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => Ux
    });
    var Kx = Hx(76),
      rx = Hx(452),
      vx = Hx(25),
      Bx = Hx(42469),
      ox = Hx(2011),
      fx = Hx(42471);

    function cx(xx) {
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

    function Tx(xx, Ex) {
      return "moreUnlocks" === xx.kind && "moreUnlocks" === Ex.kind ? {
        kind: "moreUnlocks",
        events: [...xx.events, ...Ex.events]
      } : "claimed" === xx.kind && "claimed" === Ex.kind ? {
        kind: "claimed",
        claimed: (0, fx.f)(xx.claimed, Ex.claimed)
      } : null
    }
    var px = Hx(2028),
      hx = (Hx(40204), Hx(1311)),
      Px = Hx.n(hx),
      Zx = Hx(142),
      jx = Hx(4199),
      Yx = Hx(40217),
      Sx = Hx(4202),
      dx = Hx(1391),
      Gx = Hx(2809),
      ux = Hx(2812),
      ax = Hx(42499),
      Rx = Hx(42605),
      tx = Hx(42562),
      Ax = Hx(40215),
      bx = Hx(42529),
      Qx = Hx(40225),
      nx = Hx(42579),
      wx = Hx(3798),
      Dx = Hx(1482);

    function Fx(xx, Ex) {
      var Hx;
      const Kx = null !== (Hx = (0, Zx.b)(Ex.companions, xx)) && void 0 !== Hx ? Hx : null,
        rx = (0, nx.d)(Ex, xx);
      if (rx) {
        const {
          scope: Ex,
          id: Hx,
          title: vx,
          description: Bx,
          gameName: ox
        } = rx;
        return {
          key: xx,
          scope: Ex,
          id: Hx,
          title: vx,
          description: Bx,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: ox,
          companion: Kx
        }
      }
      const vx = (0, jx.i)(xx),
        Bx = Yx.c.getDefinition(xx);
      return vx && Bx ? {
        key: xx,
        scope: vx.scope,
        id: vx.name,
        title: Bx.title,
        description: Bx.description,
        difficulty: (0, Sx.K)(Bx),
        claimXp: (0, Sx._)(Bx),
        reward: Yx.c.getReward(xx),
        creatorGameName: null,
        companion: Kx
      } : (console.warn(`No achievement ${xx} to announce`), null)
    }

    function Xx(xx) {
      return xx.reduce(((xx, Ex) => Sx.d.indexOf(Ex.difficulty) > Sx.d.indexOf(xx.difficulty) ? Ex : xx))
    }

    function qx(xx) {
      return xx.filter((xx => null !== xx && "" !== xx)).join(" \xb7 ")
    }

    function gx(xx, Ex, Hx, Kx, rx, vx) {
      const Bx = Kx.length.toLocaleString(Ex);
      if ("claimed" === Hx.kind) {
        const rx = qx((0, Qx.G)(xx, Ex, Hx.claimed.xp, Hx.claimed.rewards)),
          vx = "" === rx ? null : rx;
        return 1 === Kx.length ? {
          name: Kx[0].title,
          happened: xx("achievements:toastClaimedOne"),
          gains: vx,
          description: null
        } : {
          name: xx("achievements:toastClaimedMany", {
            count: Bx
          }),
          happened: null,
          gains: vx,
          description: null
        }
      }
      const ox = function(xx, Ex, Hx, Kx) {
          const rx = Hx.filter((xx => Kx.unclaimed.includes(xx.key)));
          let vx = 0;
          for (const fx of rx) vx += fx.claimXp;
          const Bx = xx => Kx.rewardScopes.includes(xx.scope),
            [ox] = rx;
          if (1 === rx.length && ox.reward && !Bx(ox)) return (0, Qx.H)(xx, Ex, vx, [ox.reward], ox.scope);
          const cx = (0, fx.h)(rx.map((xx => Bx(xx) ? xx.reward : null)));
          return (0, Qx.H)(xx, Ex, vx, cx, null)
        }(xx, Ex, Kx, rx),
        cx = vx && null !== ox ? xx("achievements:toastToClaim", {
          what: ox
        }) : ox;
      if ("backfill" === Hx.kind) return {
        name: (0, Qx.D)(xx, Ex, Hx.backfill.scope, Hx.backfill.keys),
        happened: null,
        gains: cx,
        description: null
      };
      if ("unlock" === Hx.kind || 1 === Kx.length) {
        const [Ex] = Kx;
        if (null !== Ex.creatorGameName) return {
          name: Ex.title,
          happened: (0, Dx.jsxs)(Dx.Fragment, {
            children: [(0, Dx.jsx)(tx.e, {}), qx([xx("achievements:toastCreator"), Ex.creatorGameName])]
          }),
          gains: null,
          description: Ex.description
        };
        const Hx = null === Ex.companion ? xx("achievements:toastUnlocked") : xx("achievements:toastUnlockedWith", {
          name: Ex.companion
        });
        return {
          name: Ex.title,
          happened: (0, Dx.jsxs)(Dx.Fragment, {
            children: [(0, Dx.jsx)(bx.d, {
              difficulty: Ex.difficulty,
              labelShown: !1
            }), Hx]
          }),
          gains: cx,
          description: `${(0,Qx.t)(xx,Ex.scope)} \xb7 ${Ex.description}`
        }
      }
      return {
        name: xx("achievements:toastMoreUnlocked", {
          count: Bx
        }),
        happened: null,
        gains: cx,
        description: null
      }
    }

    function Vx(xx, Ex) {
      return "claimed" !== xx.kind && cx(xx).some((xx => Ex.claimable.includes(xx)))
    }

    function Ix(xx) {
      const Ex = function(xx, Ex) {
        const Hx = cx(xx).flatMap((xx => {
          var Hx;
          return Ex.claimable.includes(xx) && null !== (Hx = Fx(xx, Ex)) && void 0 !== Hx ? Hx : []
        }));
        return Hx.length > 0 ? Xx(Hx).key : null
      }(xx, Bx.achievementClientState.getSnapshot());
      null !== Ex && (0, Rx.k)(Ex), vx.d.set({
        openEverythingMenuName: rx.t
      })
    }
    var lx = Hx(4190);
    (0, px.i)({
      View: function(xx) {
        let {
          toastKey: Ex,
          card: Hx,
          showKeys: rx,
          hide: vx
        } = xx;
        const {
          t: Bx,
          selectedLanguage: fx
        } = (0, dx.J)(), Tx = (0, ax.f)(), px = Vx(Hx, Tx);
        (0, Kx.useEffect)((() => {
          rx && px && ox.l.noteActionShown(Ex, ux.E)
        }), [Ex, Hx, rx, px]);
        const hx = cx(Hx).flatMap((xx => {
          var Ex;
          return null !== (Ex = Fx(xx, Tx)) && void 0 !== Ex ? Ex : []
        }));
        if (0 === hx.length) return null;
        const Zx = Xx(hx),
          {
            name: jx,
            happened: Yx,
            gains: Sx,
            description: Rx
          } = gx(Bx, fx.code, Hx, hx, Tx, px);
        return (0, Dx.jsxs)(wx.d, {
          className: Px()("NotificationToastNamed AchievementNotificationToast", (0, bx.f)(Zx.difficulty)),
          children: [(0, Dx.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, Dx.jsx)(Ax.e, {
              className: "AchievementNotificationToastIcon",
              scope: Zx.scope,
              id: Zx.id,
              locked: !1
            })
          }), (0, Dx.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== Rx && void 0 !== Rx ? Rx : void 0,
            children: [(0, Dx.jsx)("div", {
              className: "NotificationToastName",
              children: jx
            }), [Yx, Sx].map(((xx, Ex) => xx && (0, Dx.jsx)("div", {
              className: "NotificationToastStatus",
              children: (0, Dx.jsx)("span", {
                children: xx
              })
            }, Ex)))]
          }), (0, Dx.jsx)(Gx.e, {
            action: px ? {
              label: Bx("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                Ix(Hx), vx()
              }
            } : null,
            showKeys: rx,
            hide: vx
          })]
        })
      },
      isClaimable: xx => Vx(xx, Bx.achievementClientState.getSnapshot()),
      show: Ix
    });
    const yx = new class {
      constructor(xx) {
        this.options = xx, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(xx) {
        const Ex = [xx.onUnlock((xx => {
          this.push(xx)
        })), xx.onBackfill((xx => {
          this.pushBackfill(xx)
        })), xx.onClaimed((xx => {
          this.pushClaimed(xx)
        })), xx.subscribe((() => {
          !0 === xx.getSnapshot().hidden && this.clear()
        })), ox.l.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const xx of Ex) xx();
          this.clear()
        }
      }
      setHeld(xx) {
        this.isHeld = xx, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((xx => "claimed" === xx.kind)), ox.l.hideAchievements((xx => "claimed" !== xx.kind))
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
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], ox.l.hideAchievements((() => !0))
      }
      flush() {
        const xx = this.pending.filter((xx => {
          var Ex, Hx, Kx;
          return this.options.isAnnounceable(xx.key) && (null === (Ex = null === (Hx = (Kx = this.options).announcesUnlock) || void 0 === Hx ? void 0 : Hx.call(Kx, xx.key)) || void 0 === Ex || Ex)
        }));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const Ex of xx) {
            const xx = this.getCards(),
              Hx = xx.filter((xx => "unlock" === xx.kind)).length < 3 && !xx.some((xx => "moreUnlocks" === xx.kind));
            this.enqueue(Hx ? {
              kind: "unlock",
              event: Ex
            } : {
              kind: "moreUnlocks",
              events: [Ex]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return ox.l.getToasts().flatMap((xx => "achievement" === xx.kind ? [xx.card] : []))
      }
      enqueue(xx) {
        for (const [Ex, Hx] of this.waiting.entries()) {
          const Kx = Tx(Hx, xx);
          if (Kx) return void(this.waiting[Ex] = Kx)
        }
        this.waiting.push(xx), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((xx => !ox.l.joinAchievement((Ex => Tx(Ex, xx))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && ox.l.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [xx, ...Ex] = this.waiting;
            this.waiting = Ex, ox.l.showAchievement("moreUnlocks" === xx.kind && 1 === xx.events.length ? {
              kind: "unlock",
              event: xx.events[0]
            } : xx)
          }
      }
    }({
      isAchievementsMenuOpen: () => vx.d.get("openEverythingMenuName") === rx.t,
      isAnnounceable: xx => null !== Fx(xx, Bx.achievementClientState.getSnapshot()),
      announcesUnlock: lx.e,
      getShownLimit: () => vx.d.get("isTouchScreen") ? 2 : 3
    });

    function Ux() {
      const {
        openEverythingMenuName: xx,
        loadingOverlayVisible: Ex
      } = (0, vx.j)(["openEverythingMenuName", "loadingOverlayVisible"]), Hx = xx === rx.t;
      return (0, Kx.useEffect)((() => {
        yx.setHeld(Ex || Hx)
      }), [Ex, Hx]), (0, Kx.useEffect)((() => yx.attach(Bx.achievementClientState)), []), (0, Kx.useEffect)((() => {
        Hx && yx.achievementsMenuOpened()
      }), [Hx]), null
    }
  },
  42499: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => px,
      f: () => cx,
      j: () => Px
    });
    var Kx = Hx(76),
      rx = Hx(42469);

    function vx(xx) {
      let {
        achRarities: Ex
      } = xx;
      return new Map(Object.entries(Ex).map((xx => {
        let [Ex, {
          achPercent: Hx,
          achTier: Kx
        }] = xx;
        return [Ex, {
          percent: Hx,
          tier: Kx
        }]
      })))
    }
    var Bx = Hx(1834),
      ox = Hx(1331),
      fx = Hx(25);

    function cx() {
      const [xx, Ex] = (0, Kx.useState)((() => rx.achievementClientState.getSnapshot()));
      return (0, Kx.useEffect)((() => (Ex(rx.achievementClientState.getSnapshot()), rx.achievementClientState.subscribe((() => {
        Ex(rx.achievementClientState.getSnapshot())
      })))), []), xx
    }
    const Tx = new class {
      constructor(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = xx, this.now = Ex, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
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
          this.mocked || this.set(vx(xx))
        }), (xx => {
          console.error("Failed to load achievement rarities", xx)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(xx) {
        this.mocked = !0, this.set(vx(xx))
      }
      set(xx) {
        this.rarities = xx;
        for (const Ex of this.listeners) Ex()
      }
    }((async () => Bx.d.makeSocialApiRequest("/social/get-achievement-rarity", await ox.userContextManager.getCurrentUserContext())));

    function px() {
      const [xx, Ex] = (0, Kx.useState)((() => Tx.get()));
      return (0, Kx.useEffect)((() => (Tx.load(), Ex(Tx.get()), Tx.subscribe((() => {
        Ex(Tx.get())
      })))), []), xx
    }
    const hx = (0, Kx.createContext)(null);

    function Px() {
      const xx = (0, Kx.useContext)(hx),
        {
          gameState: Ex
        } = (0, fx.j)(["gameState"]),
        {
          hasRecord: Hx
        } = cx();
      return null !== xx && void 0 !== xx ? xx : "inGame" === Ex && Hx
    }
  },
  40225: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      C: () => jx,
      D: () => cx,
      G: () => hx,
      H: () => Px,
      I: () => px,
      K: () => Ax,
      c: () => ux,
      d: () => ax,
      e: () => fx,
      g: () => Sx,
      i: () => Zx,
      m: () => tx,
      o: () => dx,
      p: () => Gx,
      t: () => Bx,
      v: () => Yx,
      z: () => Rx
    });
    var Kx = Hx(4202),
      rx = Hx(4199),
      vx = Hx(4727);

    function Bx(xx, Ex) {
      return xx(`achievements:set_${Ex}`)
    }
    const ox = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function fx(xx, Ex, Hx) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const vx = xx(ox[Ex], {
        game: Bx(xx, Hx),
        minutes: Kx.m
      });
      return null === rx ? vx : xx("achievements:countsInWithMaxPerMinute", {
        where: vx,
        max: rx
      })
    }

    function cx(xx, Ex, Hx, vx) {
      const ox = vx.filter((xx => {
        var Ex;
        return (null === (Ex = (0, rx.i)(xx)) || void 0 === Ex ? void 0 : Ex.scope) === Hx
      })).length;
      if (Hx === Kx.eb) return 1 === ox ? xx("achievements:toastBackfillAccountOne") : xx("achievements:toastBackfillAccountMany", {
        count: ox.toLocaleString(Ex)
      });
      const fx = Bx(xx, Hx);
      return 1 === ox ? xx("achievements:toastBackfillOne", {
        game: fx
      }) : xx("achievements:toastBackfillMany", {
        count: ox.toLocaleString(Ex),
        game: fx
      })
    }

    function Tx(xx, Ex, Hx) {
      const Kx = Hx.amount.toLocaleString(Ex);
      return 1 === Hx.amount ? xx(`achievements:reward_${Hx.currency}_one`, {
        count: Kx
      }) : xx(`achievements:reward_${Hx.currency}_many`, {
        count: Kx
      })
    }

    function px(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return Hx <= 0 || null === (0, vx.c)(Kx) ? null : xx("achievements:seasonPassXp", {
        xp: Hx.toLocaleString(Ex)
      })
    }

    function hx(xx, Ex, Hx, Kx) {
      const rx = px(xx, Ex, Hx),
        vx = null === rx ? [] : [rx];
      for (const Bx of Kx) vx.push(Tx(xx, Ex, Bx));
      return vx
    }

    function Px(xx, Ex, Hx, Kx, rx) {
      const vx = hx(xx, Ex, Hx, Kx);
      if (0 === vx.length) return null;
      const ox = 1 === vx.length ? vx[0] : xx("achievements:claimAnd", {
        first: vx.slice(0, -1).join(", "),
        last: vx.at(-1)
      });
      return null === rx ? ox : xx("achievements:toastClaimIn", {
        what: ox,
        game: Bx(xx, rx)
      })
    }

    function Zx(xx, Ex) {
      return xx(`achievements:difficulty_${Ex}`)
    }

    function jx(xx, Ex) {
      return Ex.hidden ? xx("achievements:secretTitle") : Ex.definition.title
    }

    function Yx(xx, Ex) {
      return xx("achievements:tier", {
        tier: `${Ex.index}/${Ex.count}`
      })
    }

    function Sx(xx, Ex) {
      return Ex.hidden ? Ex.definition.hint ? xx("achievements:secretHint", {
        hint: Ex.definition.hint
      }) : "" : Ex.definition.description
    }

    function dx(xx, Ex) {
      return null !== Ex.unlockedAt || Ex.hidden || null === Ex.progressLimit ? null : xx(`achievements:progressLimit_${Ex.progressLimit}`)
    }

    function Gx(xx, Ex, Hx) {
      const Kx = xx(`achievements:rarity_${Hx.tier}`);
      if (Hx.percent > 0 && Hx.percent < .1) return xx("achievements:rarityUnderTenth", {
        tier: Kx
      });
      const rx = Hx.percent < 1 ? 1 : 0;
      return xx("achievements:rarityLine", {
        tier: Kx,
        percent: (Math.floor(Hx.percent * 10 ** rx) / 10 ** rx).toLocaleString(Ex, {
          maximumFractionDigits: rx
        })
      })
    }

    function ux(xx, Ex) {
      return new Date(1e3 * Ex).toLocaleDateString(xx, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function ax(xx, Ex) {
      return new Date(Ex).toLocaleDateString(xx, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function Rx(xx, Ex, Hx) {
      return xx(`achievements:timeLeft_${Hx.unit}`, {
        count: Hx.count.toLocaleString(Ex)
      })
    }

    function tx(xx, Ex, Hx) {
      return xx("achievements:endsIn", {
        time: Rx(xx, Ex, Hx)
      })
    }

    function Ax(xx, Ex, Hx) {
      return xx("achievements:levelProgress", {
        value: Hx.xpIntoLevel.toLocaleString(Ex),
        target: Hx.xpForNextLevel.toLocaleString(Ex),
        next: (Hx.level + 1).toLocaleString(Ex)
      })
    }
  },
  40204: (xx, Ex, Hx) => {
    const Kx = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, Hx(1391).d)(Kx)
  },
  42605: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox,
      g: () => Bx,
      k: () => vx
    });
    const Kx = 5e3;
    let rx = null;

    function vx(xx) {
      rx = {
        key: xx,
        atMs: performance.now()
      }
    }

    function Bx() {
      return rx && performance.now() - rx.atMs < Kx ? rx.key : null
    }

    function ox() {
      rx = null
    }
  },
  42579: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx,
      e: () => vx
    });
    var Kx = Hx(4199);

    function rx(xx, Ex) {
      let Hx = 0;
      for (const vx in xx.unlocks) {
        var rx;
        (null === (rx = (0, Kx.i)(vx)) || void 0 === rx ? void 0 : rx.scope) === Ex && Hx++
      }
      return Hx
    }

    function vx(xx) {
      const {
        creatorSet: Ex
      } = xx, Hx = [];
      if (Ex) {
        const {
          scope: vx,
          name: Bx
        } = Ex.game, ox = Ex.achievements.map((Ex => {
          const Hx = (0, Kx.f)(vx, Ex.id),
            rx = Object.hasOwn(xx.unlocks, Hx) ? xx.unlocks[Hx] : null,
            Bx = Object.hasOwn(xx.counters, Hx) ? xx.counters[Hx] : 0;
          return {
            key: Hx,
            scope: vx,
            id: Ex.id,
            title: Ex.title,
            description: Ex.description,
            unlockedAt: rx,
            progress: null === rx && void 0 !== Ex.target ? {
              value: Math.min(Bx, Ex.target),
              target: Ex.target
            } : null
          }
        }));
        Hx.push({
          scope: vx,
          name: Bx,
          current: !0,
          unlocked: rx(xx, vx),
          total: ox.length,
          achievements: [...ox.filter((xx => null !== xx.unlockedAt)), ...ox.filter((xx => null === xx.unlockedAt))]
        })
      }
      for (const Kx of xx.creatorGames) Kx.scope !== (null === Ex || void 0 === Ex ? void 0 : Ex.game.scope) && Hx.push({
        scope: Kx.scope,
        name: Kx.name,
        current: !1,
        unlocked: rx(xx, Kx.scope),
        total: null,
        achievements: []
      });
      return Hx
    }

    function Bx(xx, Ex) {
      const Hx = (0, Kx.i)(Ex);
      if (!Hx || !(0, Kx.g)(Hx.scope)) return null;
      const [rx] = vx(xx), Bx = null !== rx && void 0 !== rx && rx.current && rx.scope === Hx.scope ? rx.achievements.find((xx => xx.key === Ex)) : void 0;
      return Bx ? {
        ...Bx,
        gameName: rx.name
      } : null
    }
  },
  37593: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Kx
    });
    const Kx = 10
  },
  42570: () => {}
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);