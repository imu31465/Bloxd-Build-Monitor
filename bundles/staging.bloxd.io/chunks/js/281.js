export const id = 281;
export const ids = [279, 281];
export const modules = {
  43401: (pp, op, gp) => {
    gp.d(op, {
      b: () => Cp,
      d: () => jp
    });
    gp(43406);
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(1521),
      Dp = gp(1607),
      ap = gp(41056),
      Bp = gp(43388),
      Ip = gp(41077),
      lp = gp(43411),
      bp = gp(1620);

    function jp() {
      const {
        t: pp
      } = (0, Op.D)();
      return (0, bp.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: pp("achievements:unverifiedHint"),
        children: pp("achievements:unverified")
      })
    }

    function qp(pp) {
      let {
        snapshot: op
      } = pp;
      const {
        t: gp,
        selectedLanguage: Zp
      } = (0, Op.D)(), Tp = Zp.code, Dp = (0, lp.d)(op);
      return (0, bp.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, bp.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === Dp.length ? gp("achievements:creatorGamesEmpty") : gp("achievements:creatorGamesNotice")
        }), Dp.map((pp => (0, bp.jsxs)("section", {
          className: zp()("AchievementCreatorGame", {
            Current: pp.current
          }),
          children: [(0, bp.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, bp.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: pp.name
            }), (0, bp.jsx)(jp, {}), (0, bp.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === pp.total ? gp("achievements:creatorUnlockedCount", {
                count: pp.unlocked.toLocaleString(Tp)
              }) : gp("achievements:unlockedCount", {
                unlocked: pp.unlocked.toLocaleString(Tp),
                total: pp.total.toLocaleString(Tp)
              })
            })]
          }), pp.achievements.map((pp => (0, bp.jsx)(ip, {
            view: pp
          }, pp.key)))]
        }, pp.scope)))]
      })
    }
    const Cp = (0, Zp.memo)((function(pp) {
      let {
        snapshot: op
      } = pp;
      const {
        t: gp
      } = (0, Op.D)();
      return 0 === (0, lp.d)(op).length ? null : (0, bp.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, bp.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: gp("achievements:creatorGames")
        }), (0, bp.jsx)(qp, {
          snapshot: op
        })]
      })
    }));

    function ip(pp) {
      let {
        view: op
      } = pp;
      const {
        t: gp,
        selectedLanguage: Zp
      } = (0, Op.D)(), Tp = null === op.unlockedAt;
      return (0, bp.jsxs)(Dp.b, {
        level: 2,
        surface: Tp ? "panel" : "card",
        className: zp()("AchievementRow", {
          Locked: Tp
        }),
        children: [(0, bp.jsx)(ap.b, {
          className: "AchievementRowIcon",
          scope: op.scope,
          id: op.id,
          locked: Tp
        }), (0, bp.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, bp.jsx)("span", {
            className: "AchievementRowTitle",
            children: op.title
          }), (0, bp.jsx)("span", {
            className: "AchievementRowDescription",
            children: op.description
          }), (0, bp.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [op.progress && (0, bp.jsx)(Bp.c, {
              value: op.progress.value,
              target: op.progress.target
            }), null !== op.unlockedAt && (0, bp.jsx)("span", {
              children: gp("achievements:unlockedOn", {
                date: (0, Ip.d)(Zp.code, op.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  43356: (pp, op, gp) => {
    gp.d(op, {
      e: () => ap,
      h: () => Dp
    });
    var Zp = gp(4406),
      Tp = gp(1521),
      zp = gp(41077),
      Op = gp(1620);

    function Dp(pp) {
      return `AchievementDifficulty-${pp}`
    }

    function ap(pp) {
      let {
        difficulty: op,
        labelShown: gp = !0
      } = pp;
      const {
        t: ap
      } = (0, Tp.D)(), Bp = Zp.c.indexOf(op) + 1;
      return (0, Op.jsxs)("span", {
        className: `AchievementDifficultyPips ${Dp(op)}`,
        children: [(0, Op.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: Zp.c.map(((pp, op) => (0, Op.jsx)("span", {
            className: op < Bp ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, pp)))
        }), (0, Op.jsx)("span", {
          className: gp ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, zp.o)(ap, op)
        })]
      })
    }
  },
  41056: (pp, op, gp) => {
    gp.d(op, {
      b: () => Up
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(41060),
      Dp = gp(4400),
      ap = gp(4406);
    const Bp = new Map([
      [ap.kb, () => gp.e(348).then((() => gp(54241))).then((pp => pp.default))]
    ]);
    var Ip = gp(1875),
      lp = gp(1620);
    const bp = new Map;

    function jp(pp) {
      var op;
      const [gp, Tp] = (0, Zp.useState)(null);
      return (0, Zp.useEffect)((() => {
        if (null === pp || bp.has(pp) || ! function(pp) {
            return Bp.has(pp)
          }(pp)) return;
        let op = !0;
        return async function(pp) {
          const op = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bp).get(pp);
          return op ? op().catch((op => (console.error(`Failed to load achievement art for ${pp}`, op), null))) : null
        }(pp).then((gp => {
          null !== gp && (bp.set(pp, gp), op && Tp({
            scope: pp,
            art: gp
          }))
        })), () => {
          op = !1
        }
      }), [pp]), null === pp ? null : (null === gp || void 0 === gp ? void 0 : gp.scope) === pp ? gp.art : null !== (op = bp.get(pp)) && void 0 !== op ? op : null
    }
    const qp = 128;
    let Cp = 0;

    function ip(pp) {
      let {
        src: op,
        silhouette: gp
      } = pp;
      const [Tp] = (0, Zp.useState)((() => Cp++)), [zp, Op] = (0, Zp.useState)(!1);
      if (zp) return null;
      const Dp = `AchievementArtOutline${Tp}${gp?"Silhouette":""}`;
      return (0, lp.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, lp.jsxs)("filter", {
          id: Dp,
          colorInterpolationFilters: "sRGB",
          children: [(0, lp.jsx)("feComponentTransfer", {
            in: gp ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, lp.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, lp.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), gp ? (0, lp.jsxs)(lp.Fragment, {
            children: [(0, lp.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, lp.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, lp.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, lp.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, lp.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, Dp), (0, lp.jsx)("image", {
          href: op,
          width: qp,
          height: qp,
          filter: `url(#${Dp})`,
          onError: () => {
            Op(!0)
          }
        })]
      })
    }
    const Up = (0, Zp.memo)((function(pp) {
      let {
        scope: op,
        id: gp,
        locked: Zp,
        hidden: Tp = !1,
        lockBadge: ap = !0,
        className: Bp
      } = pp;
      const bp = jp(Tp ? null : op),
        qp = bp && Object.hasOwn(bp, gp) ? bp[gp] : null,
        Cp = Tp ? null : function(pp, op) {
          var gp, Zp;
          return null !== (gp = null === (Zp = Op.f.getDefinition((0, Dp.h)(pp, op))) || void 0 === Zp ? void 0 : Zp.category) && void 0 !== gp ? gp : null
        }(op, gp);
      return (0, lp.jsxs)("span", {
        className: zp()("AchievementIcon", Cp && `AchievementTile-${Cp}`, Bp, {
          AchievementIconLocked: Zp
        }),
        "aria-hidden": "true",
        children: [(0, lp.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Tp && (0, lp.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== qp && (0, lp.jsx)(ip, {
            src: qp,
            silhouette: Zp
          }, qp)]
        }), Zp && ap && (0, lp.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, lp.jsx)(Ip.e, {
            name: "lock"
          })
        })]
      })
    }))
  },
  43388: (pp, op, gp) => {
    gp.d(op, {
      c: () => Dp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(1521),
      Op = gp(1620);

    function Dp(pp) {
      let {
        value: op,
        target: gp,
        compact: Zp = !1
      } = pp;
      const {
        t: Dp,
        selectedLanguage: ap
      } = (0, zp.D)(), Bp = Dp("achievements:progress", {
        value: op.toLocaleString(ap.code),
        target: gp.toLocaleString(ap.code)
      });
      return (0, Op.jsxs)("div", {
        className: Tp()("AchievementProgress", {
          Compact: Zp
        }),
        children: [(0, Op.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": gp,
          "aria-valuenow": op,
          "aria-valuetext": Bp,
          children: (0, Op.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*op/gp)}%`
            }
          })
        }), (0, Op.jsx)("span", {
          className: "AchievementProgressLabel",
          children: Bp
        })]
      })
    }
  },
  54591: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => Hp
    });
    var Zp = gp(64),
      Tp = gp(432),
      zp = gp(18),
      Op = gp(1401),
      Dp = gp(1415),
      ap = gp(43290),
      Bp = gp(2167),
      Ip = gp(43295);

    function lp(pp) {
      switch (pp.kind) {
        case "unlock":
          return [pp.event.key];
        case "moreUnlocks":
          return pp.events.map((pp => pp.key));
        case "backfill":
          return pp.backfill.keys;
        case "claimed":
          return pp.claimed.keys
      }
    }

    function bp(pp, op) {
      return "moreUnlocks" === pp.kind && "moreUnlocks" === op.kind ? {
        kind: "moreUnlocks",
        events: [...pp.events, ...op.events]
      } : "claimed" === pp.kind && "claimed" === op.kind ? {
        kind: "claimed",
        claimed: (0, Ip.e)(pp.claimed, op.claimed)
      } : null
    }
    var jp = gp(2186),
      qp = (gp(41039), gp(1396)),
      Cp = gp.n(qp),
      ip = gp(133),
      Up = gp(4400),
      rp = gp(41060),
      dp = gp(4406),
      Vp = gp(1521),
      vp = gp(3001),
      Sp = gp(3005),
      Rp = gp(43322),
      Fp = gp(43438),
      Ap = gp(43401),
      yp = gp(41056),
      sp = gp(43356),
      Jp = gp(41077),
      Lp = gp(43411),
      kp = gp(4029),
      Mp = gp(1620);

    function np(pp, op) {
      var gp;
      const Zp = null !== (gp = (0, ip.b)(op.companions, pp)) && void 0 !== gp ? gp : null,
        Tp = (0, Lp.c)(op, pp);
      if (Tp) {
        const {
          scope: op,
          id: gp,
          title: zp,
          description: Op,
          gameName: Dp
        } = Tp;
        return {
          key: pp,
          scope: op,
          id: gp,
          title: zp,
          description: Op,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: Dp,
          companion: Zp
        }
      }
      const zp = (0, Up.o)(pp),
        Op = rp.f.getDefinition(pp);
      return zp && Op ? {
        key: pp,
        scope: zp.scope,
        id: zp.name,
        title: Op.title,
        description: Op.description,
        difficulty: (0, dp.M)(Op),
        claimXp: (0, dp.fb)(Op),
        reward: rp.f.getReward(pp),
        creatorGameName: null,
        companion: Zp
      } : (console.warn(`No achievement ${pp} to announce`), null)
    }

    function Xp(pp) {
      return pp.reduce(((pp, op) => dp.c.indexOf(op.difficulty) > dp.c.indexOf(pp.difficulty) ? op : pp))
    }

    function mp(pp) {
      return pp.filter((pp => null !== pp && "" !== pp)).join(" \xb7 ")
    }

    function Wp(pp, op, gp, Zp, Tp, zp) {
      const Op = Zp.length.toLocaleString(op);
      if ("claimed" === gp.kind) {
        const Tp = mp((0, Jp.F)(pp, op, gp.claimed.xp, gp.claimed.rewards)),
          zp = "" === Tp ? null : Tp;
        return 1 === Zp.length ? {
          name: Zp[0].title,
          happened: pp("achievements:toastClaimedOne"),
          gains: zp,
          description: null
        } : {
          name: pp("achievements:toastClaimedMany", {
            count: Op
          }),
          happened: null,
          gains: zp,
          description: null
        }
      }
      const Dp = function(pp, op, gp, Zp) {
          const Tp = gp.filter((pp => Zp.unclaimed.includes(pp.key)));
          let zp = 0;
          for (const Bp of Tp) zp += Bp.claimXp;
          const Op = pp => Zp.rewardScopes.includes(pp.scope),
            [Dp] = Tp;
          if (1 === Tp.length && Dp.reward && !Op(Dp)) return (0, Jp.H)(pp, op, zp, [Dp.reward], Dp.scope);
          const ap = (0, Ip.f)(Tp.map((pp => Op(pp) ? pp.reward : null)));
          return (0, Jp.H)(pp, op, zp, ap, null)
        }(pp, op, Zp, Tp),
        ap = zp && null !== Dp ? pp("achievements:toastToClaim", {
          what: Dp
        }) : Dp;
      if ("backfill" === gp.kind) return {
        name: (0, Jp.D)(pp, op, gp.backfill.scope, gp.backfill.keys),
        happened: null,
        gains: ap,
        description: null
      };
      if ("unlock" === gp.kind || 1 === Zp.length) {
        const [op] = Zp;
        if (null !== op.creatorGameName) return {
          name: op.title,
          happened: (0, Mp.jsxs)(Mp.Fragment, {
            children: [(0, Mp.jsx)(Ap.d, {}), mp([pp("achievements:toastCreator"), op.creatorGameName])]
          }),
          gains: null,
          description: op.description
        };
        const gp = null === op.companion ? pp("achievements:toastUnlocked") : pp("achievements:toastUnlockedWith", {
          name: op.companion
        });
        return {
          name: op.title,
          happened: (0, Mp.jsxs)(Mp.Fragment, {
            children: [(0, Mp.jsx)(sp.e, {
              difficulty: op.difficulty,
              labelShown: !1
            }), gp]
          }),
          gains: ap,
          description: `${(0,Jp.v)(pp,op.scope)} \xb7 ${op.description}`
        }
      }
      return {
        name: pp("achievements:toastMoreUnlocked", {
          count: Op
        }),
        happened: null,
        gains: ap,
        description: null
      }
    }

    function cp(pp, op) {
      return "claimed" !== pp.kind && lp(pp).some((pp => op.claimable.includes(pp)))
    }

    function Gp(pp) {
      const op = function(pp, op) {
        const gp = lp(pp).flatMap((pp => {
          var gp;
          return op.claimable.includes(pp) && null !== (gp = np(pp, op)) && void 0 !== gp ? gp : []
        }));
        return gp.length > 0 ? Xp(gp).key : null
      }(pp, ap.achievementClientState.getSnapshot());
      null !== op && (0, Fp.h)(op), Op.b.openPage(Tp.D)
    }
    var wp = gp(4390);
    (0, jp.h)({
      View: function(pp) {
        let {
          toastKey: op,
          card: gp,
          showKeys: Tp,
          hide: zp
        } = pp;
        const {
          t: Op,
          selectedLanguage: Dp
        } = (0, Vp.D)(), ap = (0, Rp.f)(), Ip = cp(gp, ap);
        (0, Zp.useEffect)((() => {
          Tp && Ip && Bp.i.noteActionShown(op, Sp.J)
        }), [op, gp, Tp, Ip]);
        const bp = lp(gp).flatMap((pp => {
          var op;
          return null !== (op = np(pp, ap)) && void 0 !== op ? op : []
        }));
        if (0 === bp.length) return null;
        const jp = Xp(bp),
          {
            name: qp,
            happened: ip,
            gains: Up,
            description: rp
          } = Wp(Op, Dp.code, gp, bp, ap, Ip);
        return (0, Mp.jsxs)(kp.e, {
          className: Cp()("NotificationToastNamed AchievementNotificationToast", (0, sp.h)(jp.difficulty)),
          children: [(0, Mp.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, Mp.jsx)(yp.b, {
              className: "AchievementNotificationToastIcon",
              scope: jp.scope,
              id: jp.id,
              locked: !1
            })
          }), (0, Mp.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== rp && void 0 !== rp ? rp : void 0,
            children: [(0, Mp.jsx)("div", {
              className: "NotificationToastName",
              children: qp
            }), [ip, Up].map(((pp, op) => pp && (0, Mp.jsx)("div", {
              className: "NotificationToastStatus",
              children: (0, Mp.jsx)("span", {
                children: pp
              })
            }, op)))]
          }), (0, Mp.jsx)(vp.e, {
            action: Ip ? {
              label: Op("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                Gp(gp), zp()
              }
            } : null,
            showKeys: Tp,
            hide: zp
          })]
        })
      },
      isClaimable: pp => cp(pp, ap.achievementClientState.getSnapshot()),
      show: Gp
    });
    const Pp = new class {
      constructor(pp) {
        this.options = pp, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(pp) {
        const op = [pp.onUnlock((pp => {
          this.push(pp)
        })), pp.onBackfill((pp => {
          this.pushBackfill(pp)
        })), pp.onClaimed((pp => {
          this.pushClaimed(pp)
        })), pp.subscribe((() => {
          !0 === pp.getSnapshot().hidden && this.clear()
        })), Bp.i.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const pp of op) pp();
          this.clear()
        }
      }
      setHeld(pp) {
        this.isHeld = pp, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((pp => "claimed" === pp.kind)), Bp.i.hideAchievements((pp => "claimed" !== pp.kind))
      }
      push(pp) {
        this.pending.push(pp), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(pp) {
        !this.options.isAchievementsMenuOpen() && pp.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: pp
        })
      }
      pushClaimed(pp) {
        pp.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: pp
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], Bp.i.hideAchievements((() => !0))
      }
      flush() {
        const pp = this.pending.filter((pp => {
          var op, gp, Zp;
          return this.options.isAnnounceable(pp.key) && (null === (op = null === (gp = (Zp = this.options).announcesUnlock) || void 0 === gp ? void 0 : gp.call(Zp, pp.key)) || void 0 === op || op)
        }));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const op of pp) {
            const pp = this.getCards(),
              gp = pp.filter((pp => "unlock" === pp.kind)).length < 3 && !pp.some((pp => "moreUnlocks" === pp.kind));
            this.enqueue(gp ? {
              kind: "unlock",
              event: op
            } : {
              kind: "moreUnlocks",
              events: [op]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return Bp.i.getToasts().flatMap((pp => "achievement" === pp.kind ? [pp.card] : []))
      }
      enqueue(pp) {
        for (const [op, gp] of this.waiting.entries()) {
          const Zp = bp(gp, pp);
          if (Zp) return void(this.waiting[op] = Zp)
        }
        this.waiting.push(pp), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((pp => !Bp.i.joinAchievement((op => bp(op, pp))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && Bp.i.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [pp, ...op] = this.waiting;
            this.waiting = op, Bp.i.showAchievement("moreUnlocks" === pp.kind && 1 === pp.events.length ? {
              kind: "unlock",
              event: pp.events[0]
            } : pp)
          }
      }
    }({
      isAchievementsMenuOpen: () => (0, Dp.m)(Op.b.stack(), Tp.D),
      isAnnounceable: pp => null !== np(pp, ap.achievementClientState.getSnapshot()),
      announcesUnlock: wp.h,
      getShownLimit: () => zp.b.get("isTouchScreen") ? 2 : 3
    });

    function Hp() {
      const {
        loadingOverlayVisible: pp,
        menuStack: op
      } = (0, zp.m)(["loadingOverlayVisible", "menuStack"]), gp = (0, Dp.m)(op, Tp.D);
      return (0, Zp.useEffect)((() => {
        Pp.setHeld(pp || gp)
      }), [pp, gp]), (0, Zp.useEffect)((() => Pp.attach(ap.achievementClientState)), []), (0, Zp.useEffect)((() => {
        gp && Pp.achievementsMenuOpened()
      }), [gp]), null
    }
  },
  43322: (pp, op, gp) => {
    gp.d(op, {
      e: () => lp,
      f: () => Bp,
      j: () => jp
    });
    var Zp = gp(64),
      Tp = gp(43290);

    function zp(pp) {
      let {
        achRarities: op
      } = pp;
      return new Map(Object.entries(op).map((pp => {
        let [op, {
          achPercent: gp,
          achTier: Zp
        }] = pp;
        return [op, {
          percent: gp,
          tier: Zp
        }]
      })))
    }
    var Op = gp(2011),
      Dp = gp(1446),
      ap = gp(18);

    function Bp() {
      const [pp, op] = (0, Zp.useState)((() => Tp.achievementClientState.getSnapshot()));
      return (0, Zp.useEffect)((() => (op(Tp.achievementClientState.getSnapshot()), Tp.achievementClientState.subscribe((() => {
        op(Tp.achievementClientState.getSnapshot())
      })))), []), pp
    }
    const Ip = new class {
      constructor(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = pp, this.now = op, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
      load() {
        const pp = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && pp - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = pp, this.fetchRarities().then((pp => {
          this.mocked || this.set(zp(pp))
        }), (pp => {
          console.error("Failed to load achievement rarities", pp)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(pp) {
        this.mocked = !0, this.set(zp(pp))
      }
      set(pp) {
        this.rarities = pp;
        for (const op of this.listeners) op()
      }
    }((async () => Op.d.makeSocialApiRequest("/social/get-achievement-rarity", await Dp.userContextManager.getCurrentUserContext())));

    function lp() {
      const [pp, op] = (0, Zp.useState)((() => Ip.get()));
      return (0, Zp.useEffect)((() => (Ip.load(), op(Ip.get()), Ip.subscribe((() => {
        op(Ip.get())
      })))), []), pp
    }
    const bp = (0, Zp.createContext)(null);

    function jp() {
      const pp = (0, Zp.useContext)(bp),
        {
          gameState: op
        } = (0, ap.m)(["gameState"]),
        {
          hasRecord: gp
        } = Bp();
      return null !== pp && void 0 !== pp ? pp : "inGame" === op && gp
    }
  },
  41077: (pp, op, gp) => {
    gp.d(op, {
      A: () => Sp,
      C: () => Cp,
      D: () => Bp,
      F: () => bp,
      H: () => jp,
      L: () => lp,
      P: () => Fp,
      d: () => Vp,
      g: () => vp,
      j: () => ap,
      l: () => Up,
      o: () => qp,
      p: () => Rp,
      q: () => rp,
      t: () => dp,
      v: () => Op,
      z: () => ip
    });
    var Zp = gp(4406),
      Tp = gp(4400),
      zp = gp(5001);

    function Op(pp, op) {
      return pp(`achievements:set_${op}`)
    }
    const Dp = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function ap(pp, op, gp) {
      let Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const zp = pp(Dp[op], {
        game: Op(pp, gp),
        minutes: Zp.l
      });
      return null === Tp ? zp : pp("achievements:countsInWithMaxPerMinute", {
        where: zp,
        max: Tp
      })
    }

    function Bp(pp, op, gp, zp) {
      const Dp = zp.filter((pp => {
        var op;
        return (null === (op = (0, Tp.o)(pp)) || void 0 === op ? void 0 : op.scope) === gp
      })).length;
      if (gp === Zp.kb) return 1 === Dp ? pp("achievements:toastBackfillAccountOne") : pp("achievements:toastBackfillAccountMany", {
        count: Dp.toLocaleString(op)
      });
      const ap = Op(pp, gp);
      return 1 === Dp ? pp("achievements:toastBackfillOne", {
        game: ap
      }) : pp("achievements:toastBackfillMany", {
        count: Dp.toLocaleString(op),
        game: ap
      })
    }

    function Ip(pp, op, gp) {
      const Zp = gp.amount.toLocaleString(op);
      return 1 === gp.amount ? pp(`achievements:reward_${gp.currency}_one`, {
        count: Zp
      }) : pp(`achievements:reward_${gp.currency}_many`, {
        count: Zp
      })
    }

    function lp(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return gp <= 0 || null === (0, zp.c)(Zp) ? null : pp("achievements:seasonPassXp", {
        xp: gp.toLocaleString(op)
      })
    }

    function bp(pp, op, gp, Zp) {
      const Tp = lp(pp, op, gp),
        zp = null === Tp ? [] : [Tp];
      for (const Op of Zp) zp.push(Ip(pp, op, Op));
      return zp
    }

    function jp(pp, op, gp, Zp, Tp) {
      const zp = bp(pp, op, gp, Zp);
      if (0 === zp.length) return null;
      const Dp = 1 === zp.length ? zp[0] : pp("achievements:claimAnd", {
        first: zp.slice(0, -1).join(", "),
        last: zp.at(-1)
      });
      return null === Tp ? Dp : pp("achievements:toastClaimIn", {
        what: Dp,
        game: Op(pp, Tp)
      })
    }

    function qp(pp, op) {
      return pp(`achievements:difficulty_${op}`)
    }

    function Cp(pp, op) {
      return op.hidden ? pp("achievements:secretTitle") : op.definition.title
    }

    function ip(pp, op) {
      return pp("achievements:tier", {
        tier: `${op.index}/${op.count}`
      })
    }

    function Up(pp, op) {
      return op.hidden ? op.definition.hint ? pp("achievements:secretHint", {
        hint: op.definition.hint
      }) : "" : op.definition.description
    }

    function rp(pp, op) {
      return null !== op.unlockedAt || op.hidden || null === op.progressLimit ? null : pp(`achievements:progressLimit_${op.progressLimit}`)
    }

    function dp(pp, op, gp) {
      const Zp = pp(`achievements:rarity_${gp.tier}`);
      if (gp.percent > 0 && gp.percent < .1) return pp("achievements:rarityUnderTenth", {
        tier: Zp
      });
      const Tp = gp.percent < 1 ? 1 : 0;
      return pp("achievements:rarityLine", {
        tier: Zp,
        percent: (Math.floor(gp.percent * 10 ** Tp) / 10 ** Tp).toLocaleString(op, {
          maximumFractionDigits: Tp
        })
      })
    }

    function Vp(pp, op) {
      return new Date(1e3 * op).toLocaleDateString(pp, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function vp(pp, op) {
      return new Date(op).toLocaleDateString(pp, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function Sp(pp, op, gp) {
      return pp(`achievements:timeLeft_${gp.unit}`, {
        count: gp.count.toLocaleString(op)
      })
    }

    function Rp(pp, op, gp) {
      return pp("achievements:endsIn", {
        time: Sp(pp, op, gp)
      })
    }

    function Fp(pp, op, gp) {
      return pp("achievements:levelProgress", {
        value: gp.xpIntoLevel.toLocaleString(op),
        target: gp.xpForNextLevel.toLocaleString(op),
        next: (gp.level + 1).toLocaleString(op)
      })
    }
  },
  41039: (pp, op, gp) => {
    const Zp = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, gp(1521).c)(Zp)
  },
  43438: (pp, op, gp) => {
    gp.d(op, {
      c: () => Dp,
      g: () => Op,
      h: () => zp
    });
    const Zp = 5e3;
    let Tp = null;

    function zp(pp) {
      Tp = {
        key: pp,
        atMs: performance.now()
      }
    }

    function Op() {
      return Tp && performance.now() - Tp.atMs < Zp ? Tp.key : null
    }

    function Dp() {
      Tp = null
    }
  },
  43411: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      d: () => zp
    });
    var Zp = gp(4400);

    function Tp(pp, op) {
      let gp = 0;
      for (const zp in pp.unlocks) {
        var Tp;
        (null === (Tp = (0, Zp.o)(zp)) || void 0 === Tp ? void 0 : Tp.scope) === op && gp++
      }
      return gp
    }

    function zp(pp) {
      const {
        creatorSet: op
      } = pp, gp = [];
      if (op) {
        const {
          scope: zp,
          name: Op
        } = op.game, Dp = op.achievements.map((op => {
          const gp = (0, Zp.h)(zp, op.id),
            Tp = Object.hasOwn(pp.unlocks, gp) ? pp.unlocks[gp] : null,
            Op = Object.hasOwn(pp.counters, gp) ? pp.counters[gp] : 0;
          return {
            key: gp,
            scope: zp,
            id: op.id,
            title: op.title,
            description: op.description,
            unlockedAt: Tp,
            progress: null === Tp && void 0 !== op.target ? {
              value: Math.min(Op, op.target),
              target: op.target
            } : null
          }
        }));
        gp.push({
          scope: zp,
          name: Op,
          current: !0,
          unlocked: Tp(pp, zp),
          total: Dp.length,
          achievements: [...Dp.filter((pp => null !== pp.unlockedAt)), ...Dp.filter((pp => null === pp.unlockedAt))]
        })
      }
      for (const Zp of pp.creatorGames) Zp.scope !== (null === op || void 0 === op ? void 0 : op.game.scope) && gp.push({
        scope: Zp.scope,
        name: Zp.name,
        current: !1,
        unlocked: Tp(pp, Zp.scope),
        total: null,
        achievements: []
      });
      return gp
    }

    function Op(pp, op) {
      const gp = (0, Zp.o)(op);
      if (!gp || !(0, Zp.k)(gp.scope)) return null;
      const [Tp] = zp(pp), Op = null !== Tp && void 0 !== Tp && Tp.current && Tp.scope === gp.scope ? Tp.achievements.find((pp => pp.key === op)) : void 0;
      return Op ? {
        ...Op,
        gameName: Tp.name
      } : null
    }
  },
  38460: (pp, op, gp) => {
    gp.d(op, {
      c: () => Zp
    });
    const Zp = 10
  },
  43406: () => {}
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);