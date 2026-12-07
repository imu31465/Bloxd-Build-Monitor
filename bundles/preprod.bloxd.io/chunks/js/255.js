export const id = 255;
export const ids = [253, 255];
export const modules = {
  45116: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Xb,
      g: () => Fb
    });
    Qb(45118);
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1477),
      Sb = Qb(39645),
      rb = Qb(45109),
      fb = Qb(39669),
      mb = Qb(45126),
      Ab = Qb(1569);

    function Fb() {
      const {
        t: bb
      } = (0, Hb.F)();
      return (0, Ab.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: bb("achievements:unverifiedHint"),
        children: bb("achievements:unverified")
      })
    }

    function wb(bb) {
      let {
        snapshot: Lb
      } = bb;
      const {
        t: Qb,
        selectedLanguage: Yb
      } = (0, Hb.F)(), Sb = Yb.code, rb = (0, mb.g)(Lb);
      return (0, Ab.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, Ab.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === rb.length ? Qb("achievements:creatorGamesEmpty") : Qb("achievements:creatorGamesNotice")
        }), rb.map((bb => (0, Ab.jsxs)("section", {
          className: Vb()("AchievementCreatorGame", {
            Current: bb.current
          }),
          children: [(0, Ab.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, Ab.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: bb.name
            }), (0, Ab.jsx)(Fb, {}), (0, Ab.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === bb.total ? Qb("achievements:creatorUnlockedCount", {
                count: bb.unlocked.toLocaleString(Sb)
              }) : Qb("achievements:unlockedCount", {
                unlocked: bb.unlocked.toLocaleString(Sb),
                total: bb.total.toLocaleString(Sb)
              })
            })]
          }), bb.achievements.map((bb => (0, Ab.jsx)(Gb, {
            view: bb
          }, bb.key)))]
        }, bb.scope)))]
      })
    }

    function Xb(bb) {
      let {
        snapshot: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Hb.F)();
      return 0 === (0, mb.g)(Lb).length ? null : (0, Ab.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, Ab.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: Qb("achievements:creatorGames")
        }), (0, Ab.jsx)(wb, {
          snapshot: Lb
        })]
      })
    }

    function Gb(bb) {
      let {
        view: Lb
      } = bb;
      const {
        t: Qb,
        selectedLanguage: Yb
      } = (0, Hb.F)(), mb = null === Lb.unlockedAt;
      return (0, Ab.jsxs)("div", {
        className: Vb()("AchievementRow", {
          Locked: mb
        }),
        children: [(0, Ab.jsx)(Sb.c, {
          className: "AchievementRowIcon",
          scope: Lb.scope,
          id: Lb.id,
          locked: mb
        }), (0, Ab.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Ab.jsx)("span", {
            className: "AchievementRowTitle",
            children: Lb.title
          }), (0, Ab.jsx)("span", {
            className: "AchievementRowDescription",
            children: Lb.description
          }), (0, Ab.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Lb.progress && (0, Ab.jsx)(rb.c, {
              value: Lb.progress.value,
              target: Lb.progress.target
            }), null !== Lb.unlockedAt && (0, Ab.jsx)("span", {
              children: Qb("achievements:unlockedOn", {
                date: (0, fb.d)(Yb.code, Lb.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45091: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => fb,
      h: () => rb
    });
    var Yb = Qb(39650),
      Vb = Qb(1477),
      Hb = Qb(39669),
      Sb = Qb(1569);

    function rb(bb) {
      return `AchievementDifficulty-${bb}`
    }

    function fb(bb) {
      let {
        difficulty: Lb,
        labelShown: Qb = !0
      } = bb;
      const {
        t: fb
      } = (0, Vb.F)(), mb = Yb.e.indexOf(Lb) + 1;
      return (0, Sb.jsxs)("span", {
        className: `AchievementDifficultyPips ${rb(Lb)}`,
        children: [(0, Sb.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: Yb.e.map(((bb, Lb) => (0, Sb.jsx)("span", {
            className: Lb < mb ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, bb)))
        }), (0, Sb.jsx)("span", {
          className: Qb ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, Hb.n)(fb, Lb)
        })]
      })
    }
  },
  39645: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => ib
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(39652),
      rb = Qb(39660),
      fb = Qb(39650);
    const mb = new Map([
      [fb.db, () => Qb.e(349).then((() => Qb(54661))).then((bb => bb.default))]
    ]);
    var Ab = Qb(1729),
      Fb = Qb(1569);
    const wb = new Map;

    function Xb(bb) {
      var Lb;
      const [Qb, Vb] = (0, Yb.useState)(null);
      return (0, Yb.useEffect)((() => {
        if (null === bb || wb.has(bb) || ! function(bb) {
            return mb.has(bb)
          }(bb)) return;
        let Lb = !0;
        return async function(bb) {
          const Lb = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mb).get(bb);
          return Lb ? Lb().catch((Lb => (console.error(`Failed to load achievement art for ${bb}`, Lb), null))) : null
        }(bb).then((Qb => {
          null !== Qb && (wb.set(bb, Qb), Lb && Vb({
            scope: bb,
            art: Qb
          }))
        })), () => {
          Lb = !1
        }
      }), [bb]), null === bb ? null : (null === Qb || void 0 === Qb ? void 0 : Qb.scope) === bb ? Qb.art : null !== (Lb = wb.get(bb)) && void 0 !== Lb ? Lb : null
    }
    const Gb = 128;
    let Tb = 0;

    function kb(bb) {
      let {
        src: Lb,
        silhouette: Qb
      } = bb;
      const [Vb] = (0, Yb.useState)((() => Tb++)), [Hb, Sb] = (0, Yb.useState)(!1);
      if (Hb) return null;
      const rb = `AchievementArtOutline${Vb}${Qb?"Silhouette":""}`;
      return (0, Fb.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, Fb.jsxs)("filter", {
          id: rb,
          colorInterpolationFilters: "sRGB",
          children: [(0, Fb.jsx)("feComponentTransfer", {
            in: Qb ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, Fb.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, Fb.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), Qb ? (0, Fb.jsxs)(Fb.Fragment, {
            children: [(0, Fb.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, Fb.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, Fb.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, Fb.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, Fb.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, rb), (0, Fb.jsx)("image", {
          href: Lb,
          width: Gb,
          height: Gb,
          filter: `url(#${rb})`,
          onError: () => {
            Sb(!0)
          }
        })]
      })
    }
    const ib = (0, Yb.memo)((function(bb) {
      let {
        scope: Lb,
        id: Qb,
        locked: Yb,
        hidden: Vb = !1,
        lockBadge: fb = !0,
        className: mb
      } = bb;
      const wb = Xb(Vb ? null : Lb),
        Gb = wb && Object.hasOwn(wb, Qb) ? wb[Qb] : null,
        Tb = Vb ? null : function(bb, Lb) {
          var Qb, Yb;
          return null !== (Qb = null === (Yb = Sb.e.getDefinition((0, rb.g)(bb, Lb))) || void 0 === Yb ? void 0 : Yb.category) && void 0 !== Qb ? Qb : null
        }(Lb, Qb);
      return (0, Fb.jsxs)("span", {
        className: Hb()("AchievementIcon", Tb && `AchievementTile-${Tb}`, mb, {
          AchievementIconLocked: Yb
        }),
        "aria-hidden": "true",
        children: [(0, Fb.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Vb && (0, Fb.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== Gb && (0, Fb.jsx)(kb, {
            src: Gb,
            silhouette: Yb
          }, Gb)]
        }), Yb && fb && (0, Fb.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, Fb.jsx)(Ab.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  45109: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => rb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(1477),
      Sb = Qb(1569);

    function rb(bb) {
      let {
        value: Lb,
        target: Qb,
        compact: Yb = !1
      } = bb;
      const {
        t: rb,
        selectedLanguage: fb
      } = (0, Hb.F)(), mb = rb("achievements:progress", {
        value: Lb.toLocaleString(fb.code),
        target: Qb.toLocaleString(fb.code)
      });
      return (0, Sb.jsxs)("div", {
        className: Vb()("AchievementProgress", {
          Compact: Yb
        }),
        children: [(0, Sb.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Qb,
          "aria-valuenow": Lb,
          "aria-valuetext": mb,
          children: (0, Sb.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*Lb/Qb)}%`
            }
          })
        }), (0, Sb.jsx)("span", {
          className: "AchievementProgressLabel",
          children: mb
        })]
      })
    }
  },
  56749: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => Bb
    });
    var Yb = Qb(73),
      Vb = Qb(430),
      Hb = Qb(23),
      Sb = Qb(45032),
      rb = Qb(2033),
      fb = Qb(45034);

    function mb(bb) {
      switch (bb.kind) {
        case "unlock":
          return [bb.event.key];
        case "moreUnlocks":
          return bb.events.map((bb => bb.key));
        case "backfill":
          return bb.backfill.keys;
        case "claimed":
          return bb.claimed.keys
      }
    }

    function Ab(bb, Lb) {
      return "moreUnlocks" === bb.kind && "moreUnlocks" === Lb.kind ? {
        kind: "moreUnlocks",
        events: [...bb.events, ...Lb.events]
      } : "claimed" === bb.kind && "claimed" === Lb.kind ? {
        kind: "claimed",
        claimed: (0, fb.f)(bb.claimed, Lb.claimed)
      } : null
    }
    var Fb = Qb(2045),
      wb = (Qb(39640), Qb(1385)),
      Xb = Qb.n(wb),
      Gb = Qb(134),
      Tb = Qb(39660),
      kb = Qb(39652),
      ib = Qb(39650),
      ab = Qb(1477),
      lb = Qb(2747),
      Nb = Qb(2751),
      sb = Qb(45064),
      xb = Qb(45156),
      zb = Qb(45116),
      Pb = Qb(39645),
      gb = Qb(45091),
      Jb = Qb(39669),
      eb = Qb(45126),
      Kb = Qb(1569);

    function pb(bb, Lb) {
      var Qb;
      const Yb = null !== (Qb = (0, Gb.b)(Lb.companions, bb)) && void 0 !== Qb ? Qb : null,
        Vb = (0, eb.d)(Lb, bb);
      if (Vb) {
        const {
          scope: Lb,
          id: Qb,
          title: Hb,
          description: Sb,
          gameName: rb
        } = Vb;
        return {
          key: bb,
          scope: Lb,
          id: Qb,
          title: Hb,
          description: Sb,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: rb,
          companion: Yb
        }
      }
      const Hb = (0, Tb.n)(bb),
        Sb = kb.e.getDefinition(bb);
      return Hb && Sb ? {
        key: bb,
        scope: Hb.scope,
        id: Hb.name,
        title: Sb.title,
        description: Sb.description,
        difficulty: (0, ib.K)(Sb),
        claimXp: (0, ib._)(Sb),
        reward: kb.e.getReward(bb),
        creatorGameName: null,
        companion: Yb
      } : (console.warn(`No achievement ${bb} to announce`), null)
    }

    function Mb(bb) {
      return bb.reduce(((bb, Lb) => ib.e.indexOf(Lb.difficulty) > ib.e.indexOf(bb.difficulty) ? Lb : bb))
    }

    function ob(bb) {
      return bb.filter((bb => null !== bb && "" !== bb)).join(" \xb7 ")
    }

    function jb(bb, Lb, Qb, Yb, Vb, Hb) {
      const Sb = Yb.length.toLocaleString(Lb);
      if ("claimed" === Qb.kind) {
        const Vb = ob((0, Jb.H)(bb, Lb, Qb.claimed.xp, Qb.claimed.rewards)),
          Hb = "" === Vb ? null : Vb;
        return 1 === Yb.length ? {
          name: Yb[0].title,
          happened: bb("achievements:toastClaimedOne"),
          gains: Hb,
          description: null
        } : {
          name: bb("achievements:toastClaimedMany", {
            count: Sb
          }),
          happened: null,
          gains: Hb,
          description: null
        }
      }
      const rb = function(bb, Lb, Qb, Yb) {
          const Vb = Qb.filter((bb => Yb.unclaimed.includes(bb.key)));
          let Hb = 0;
          for (const fb of Vb) Hb += fb.claimXp;
          const Sb = bb => Yb.rewardScopes.includes(bb.scope),
            [rb] = Vb;
          if (1 === Vb.length && rb.reward && !Sb(rb)) return (0, Jb.I)(bb, Lb, Hb, [rb.reward], rb.scope);
          const mb = (0, fb.g)(Vb.map((bb => Sb(bb) ? bb.reward : null)));
          return (0, Jb.I)(bb, Lb, Hb, mb, null)
        }(bb, Lb, Yb, Vb),
        mb = Hb && null !== rb ? bb("achievements:toastToClaim", {
          what: rb
        }) : rb;
      if ("backfill" === Qb.kind) return {
        name: (0, Jb.D)(bb, Lb, Qb.backfill.scope, Qb.backfill.keys),
        happened: null,
        gains: mb,
        description: null
      };
      if ("unlock" === Qb.kind || 1 === Yb.length) {
        const [Lb] = Yb;
        if (null !== Lb.creatorGameName) return {
          name: Lb.title,
          happened: (0, Kb.jsxs)(Kb.Fragment, {
            children: [(0, Kb.jsx)(zb.g, {}), ob([bb("achievements:toastCreator"), Lb.creatorGameName])]
          }),
          gains: null,
          description: Lb.description
        };
        const Qb = null === Lb.companion ? bb("achievements:toastUnlocked") : bb("achievements:toastUnlockedWith", {
          name: Lb.companion
        });
        return {
          name: Lb.title,
          happened: (0, Kb.jsxs)(Kb.Fragment, {
            children: [(0, Kb.jsx)(gb.e, {
              difficulty: Lb.difficulty,
              labelShown: !1
            }), Qb]
          }),
          gains: mb,
          description: `${(0,Jb.u)(bb,Lb.scope)} \xb7 ${Lb.description}`
        }
      }
      return {
        name: bb("achievements:toastMoreUnlocked", {
          count: Sb
        }),
        happened: null,
        gains: mb,
        description: null
      }
    }

    function Ib(bb, Lb) {
      return "claimed" !== bb.kind && mb(bb).some((bb => Lb.claimable.includes(bb)))
    }

    function Eb(bb) {
      const Lb = function(bb, Lb) {
        const Qb = mb(bb).flatMap((bb => {
          var Qb;
          return Lb.claimable.includes(bb) && null !== (Qb = pb(bb, Lb)) && void 0 !== Qb ? Qb : []
        }));
        return Qb.length > 0 ? Mb(Qb).key : null
      }(bb, Sb.achievementClientState.getSnapshot());
      null !== Lb && (0, xb.e)(Lb), Hb.c.set({
        openEverythingMenuName: Vb.x
      })
    }(0, Fb.j)({
      View: function(bb) {
        let {
          toastKey: Lb,
          card: Qb,
          showKeys: Vb,
          hide: Hb
        } = bb;
        const {
          t: Sb,
          selectedLanguage: fb
        } = (0, ab.F)(), Ab = (0, sb.d)(), Fb = Ib(Qb, Ab);
        (0, Yb.useEffect)((() => {
          Vb && Fb && rb.h.noteActionShown(Lb, Nb.H)
        }), [Lb, Qb, Vb, Fb]);
        const wb = mb(Qb).flatMap((bb => {
          var Lb;
          return null !== (Lb = pb(bb, Ab)) && void 0 !== Lb ? Lb : []
        }));
        if (0 === wb.length) return null;
        const Gb = Mb(wb),
          {
            name: Tb,
            happened: kb,
            gains: ib,
            description: xb
          } = jb(Sb, fb.code, Qb, wb, Ab, Fb);
        return (0, Kb.jsxs)("div", {
          className: Xb()("NotificationToast NotificationToastNamed AchievementNotificationToast", (0, gb.h)(Gb.difficulty)),
          children: [(0, Kb.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, Kb.jsx)(Pb.c, {
              className: "AchievementNotificationToastIcon",
              scope: Gb.scope,
              id: Gb.id,
              locked: !1
            })
          }), (0, Kb.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== xb && void 0 !== xb ? xb : void 0,
            children: [(0, Kb.jsx)("div", {
              className: "NotificationToastName",
              children: Tb
            }), [kb, ib].map(((bb, Lb) => bb && (0, Kb.jsx)("div", {
              className: "NotificationToastStatus",
              children: (0, Kb.jsx)("span", {
                children: bb
              })
            }, Lb)))]
          }), (0, Kb.jsx)(lb.e, {
            action: Fb ? {
              label: Sb("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                Eb(Qb), Hb()
              }
            } : null,
            showKeys: Vb,
            hide: Hb
          })]
        })
      },
      isClaimable: bb => Ib(bb, Sb.achievementClientState.getSnapshot()),
      show: Eb
    });
    const Ob = new class {
      constructor(bb) {
        this.options = bb, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(bb) {
        const Lb = [bb.onUnlock((bb => {
          this.push(bb)
        })), bb.onBackfill((bb => {
          this.pushBackfill(bb)
        })), bb.onClaimed((bb => {
          this.pushClaimed(bb)
        })), bb.subscribe((() => {
          !0 === bb.getSnapshot().hidden && this.clear()
        })), rb.h.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const bb of Lb) bb();
          this.clear()
        }
      }
      setHeld(bb) {
        this.isHeld = bb, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((bb => "claimed" === bb.kind)), rb.h.hideAchievements((bb => "claimed" !== bb.kind))
      }
      push(bb) {
        this.pending.push(bb), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(bb) {
        !this.options.isAchievementsMenuOpen() && bb.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: bb
        })
      }
      pushClaimed(bb) {
        bb.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: bb
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], rb.h.hideAchievements((() => !0))
      }
      flush() {
        const bb = this.pending.filter((bb => this.options.isAnnounceable(bb.key)));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const Lb of bb) {
            const bb = this.getCards(),
              Qb = bb.filter((bb => "unlock" === bb.kind)).length < 3 && !bb.some((bb => "moreUnlocks" === bb.kind));
            this.enqueue(Qb ? {
              kind: "unlock",
              event: Lb
            } : {
              kind: "moreUnlocks",
              events: [Lb]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return rb.h.getToasts().flatMap((bb => "achievement" === bb.kind ? [bb.card] : []))
      }
      enqueue(bb) {
        for (const [Lb, Qb] of this.waiting.entries()) {
          const Yb = Ab(Qb, bb);
          if (Yb) return void(this.waiting[Lb] = Yb)
        }
        this.waiting.push(bb), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((bb => !rb.h.joinAchievement((Lb => Ab(Lb, bb))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && rb.h.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [bb, ...Lb] = this.waiting;
            this.waiting = Lb, rb.h.showAchievement("moreUnlocks" === bb.kind && 1 === bb.events.length ? {
              kind: "unlock",
              event: bb.events[0]
            } : bb)
          }
      }
    }({
      isAchievementsMenuOpen: () => Hb.c.get("openEverythingMenuName") === Vb.x,
      isAnnounceable: bb => null !== pb(bb, Sb.achievementClientState.getSnapshot()),
      getShownLimit: () => Hb.c.get("isTouchScreen") ? 2 : 3
    });

    function Bb() {
      const {
        openEverythingMenuName: bb,
        loadingOverlayVisible: Lb
      } = (0, Hb.m)(["openEverythingMenuName", "loadingOverlayVisible"]), Qb = bb === Vb.x;
      return (0, Yb.useEffect)((() => {
        Ob.setHeld(Lb || Qb)
      }), [Lb, Qb]), (0, Yb.useEffect)((() => Ob.attach(Sb.achievementClientState)), []), (0, Yb.useEffect)((() => {
        Qb && Ob.achievementsMenuOpened()
      }), [Qb]), null
    }
  },
  45064: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Fb,
      d: () => mb,
      e: () => Xb
    });
    var Yb = Qb(73),
      Vb = Qb(45032);

    function Hb(bb) {
      let {
        achRarities: Lb
      } = bb;
      return new Map(Object.entries(Lb).map((bb => {
        let [Lb, {
          achPercent: Qb,
          achTier: Yb
        }] = bb;
        return [Lb, {
          percent: Qb,
          tier: Yb
        }]
      })))
    }
    var Sb = Qb(1868),
      rb = Qb(1403),
      fb = Qb(23);

    function mb() {
      const [bb, Lb] = (0, Yb.useState)((() => Vb.achievementClientState.getSnapshot()));
      return (0, Yb.useEffect)((() => (Lb(Vb.achievementClientState.getSnapshot()), Vb.achievementClientState.subscribe((() => {
        Lb(Vb.achievementClientState.getSnapshot())
      })))), []), bb
    }
    const Ab = new class {
      constructor(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = bb, this.now = Lb, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
      load() {
        const bb = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && bb - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = bb, this.fetchRarities().then((bb => {
          this.mocked || this.set(Hb(bb))
        }), (bb => {
          console.error("Failed to load achievement rarities", bb)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(bb) {
        this.mocked = !0, this.set(Hb(bb))
      }
      set(bb) {
        this.rarities = bb;
        for (const Lb of this.listeners) Lb()
      }
    }((async () => Sb.c.makeSocialApiRequest("/social/get-achievement-rarity", await rb.userContextManager.getCurrentUserContext())));

    function Fb() {
      const [bb, Lb] = (0, Yb.useState)((() => Ab.get()));
      return (0, Yb.useEffect)((() => (Ab.load(), Lb(Ab.get()), Ab.subscribe((() => {
        Lb(Ab.get())
      })))), []), bb
    }
    const wb = (0, Yb.createContext)(null);

    function Xb() {
      const bb = (0, Yb.useContext)(wb),
        {
          gameState: Lb
        } = (0, fb.m)(["gameState"]),
        {
          hasRecord: Qb
        } = mb();
      return null !== bb && void 0 !== bb ? bb : "inGame" === Lb && Qb
    }
  },
  39669: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      B: () => Tb,
      D: () => mb,
      H: () => wb,
      I: () => Xb,
      M: () => Fb,
      N: () => Pb,
      d: () => Nb,
      f: () => sb,
      g: () => fb,
      j: () => ib,
      n: () => Gb,
      p: () => zb,
      q: () => ab,
      s: () => lb,
      u: () => Sb,
      w: () => kb,
      y: () => xb
    });
    var Yb = Qb(1948),
      Vb = Qb(39650),
      Hb = Qb(39660);

    function Sb(bb, Lb) {
      return bb(`achievements:set_${Lb}`)
    }
    const rb = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function fb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Hb = bb(rb[Lb], {
        game: Sb(bb, Qb),
        minutes: Vb.m
      });
      return null === Yb ? Hb : bb("achievements:countsInWithMaxPerMinute", {
        where: Hb,
        max: Yb
      })
    }

    function mb(bb, Lb, Qb, Yb) {
      const rb = Yb.filter((bb => {
        var Lb;
        return (null === (Lb = (0, Hb.n)(bb)) || void 0 === Lb ? void 0 : Lb.scope) === Qb
      })).length;
      if (Qb === Vb.db) return 1 === rb ? bb("achievements:toastBackfillAccountOne") : bb("achievements:toastBackfillAccountMany", {
        count: rb.toLocaleString(Lb)
      });
      const fb = Sb(bb, Qb);
      return 1 === rb ? bb("achievements:toastBackfillOne", {
        game: fb
      }) : bb("achievements:toastBackfillMany", {
        count: rb.toLocaleString(Lb),
        game: fb
      })
    }

    function Ab(bb, Lb, Qb) {
      const Yb = Qb.amount.toLocaleString(Lb);
      return 1 === Qb.amount ? bb(`achievements:reward_${Qb.currency}_one`, {
        count: Yb
      }) : bb(`achievements:reward_${Qb.currency}_many`, {
        count: Yb
      })
    }

    function Fb(bb, Lb, Qb) {
      let Vb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return Qb <= 0 || null === (0, Yb.e)(Vb) ? null : bb("achievements:seasonPassXp", {
        xp: Qb.toLocaleString(Lb)
      })
    }

    function wb(bb, Lb, Qb, Yb) {
      const Vb = Fb(bb, Lb, Qb),
        Hb = null === Vb ? [] : [Vb];
      for (const Sb of Yb) Hb.push(Ab(bb, Lb, Sb));
      return Hb
    }

    function Xb(bb, Lb, Qb, Yb, Vb) {
      const Hb = wb(bb, Lb, Qb, Yb);
      if (0 === Hb.length) return null;
      const rb = 1 === Hb.length ? Hb[0] : bb("achievements:claimAnd", {
        first: Hb.slice(0, -1).join(", "),
        last: Hb.at(-1)
      });
      return null === Vb ? rb : bb("achievements:toastClaimIn", {
        what: rb,
        game: Sb(bb, Vb)
      })
    }

    function Gb(bb, Lb) {
      return bb(`achievements:difficulty_${Lb}`)
    }

    function Tb(bb, Lb) {
      return Lb.hidden ? bb("achievements:secretTitle") : Lb.definition.title
    }

    function kb(bb, Lb) {
      return bb("achievements:tier", {
        tier: `${Lb.index}/${Lb.count}`
      })
    }

    function ib(bb, Lb) {
      return Lb.hidden ? Lb.definition.hint ? bb("achievements:secretHint", {
        hint: Lb.definition.hint
      }) : "" : Lb.definition.description
    }

    function ab(bb, Lb) {
      return null !== Lb.unlockedAt || Lb.hidden || null === Lb.progressLimit ? null : bb(`achievements:progressLimit_${Lb.progressLimit}`)
    }

    function lb(bb, Lb, Qb) {
      const Yb = bb(`achievements:rarity_${Qb.tier}`);
      if (Qb.percent > 0 && Qb.percent < .1) return bb("achievements:rarityUnderTenth", {
        tier: Yb
      });
      const Vb = Qb.percent < 1 ? 1 : 0;
      return bb("achievements:rarityLine", {
        tier: Yb,
        percent: (Math.floor(Qb.percent * 10 ** Vb) / 10 ** Vb).toLocaleString(Lb, {
          maximumFractionDigits: Vb
        })
      })
    }

    function Nb(bb, Lb) {
      return new Date(1e3 * Lb).toLocaleDateString(bb, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function sb(bb, Lb) {
      return new Date(Lb).toLocaleDateString(bb, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function xb(bb, Lb, Qb) {
      return bb(`achievements:timeLeft_${Qb.unit}`, {
        count: Qb.count.toLocaleString(Lb)
      })
    }

    function zb(bb, Lb, Qb) {
      return bb("achievements:endsIn", {
        time: xb(bb, Lb, Qb)
      })
    }

    function Pb(bb, Lb, Qb) {
      return bb("achievements:levelProgress", {
        value: Qb.xpIntoLevel.toLocaleString(Lb),
        target: Qb.xpForNextLevel.toLocaleString(Lb),
        next: (Qb.level + 1).toLocaleString(Lb)
      })
    }
  },
  39640: (bb, Lb, Qb) => {
    const Yb = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, Qb(1477).e)(Yb)
  },
  45156: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb,
      d: () => Sb,
      e: () => Hb
    });
    const Yb = 5e3;
    let Vb = null;

    function Hb(bb) {
      Vb = {
        key: bb,
        atMs: performance.now()
      }
    }

    function Sb() {
      return Vb && performance.now() - Vb.atMs < Yb ? Vb.key : null
    }

    function rb() {
      Vb = null
    }
  },
  45126: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb,
      g: () => Hb
    });
    var Yb = Qb(39660);

    function Vb(bb, Lb) {
      let Qb = 0;
      for (const Hb in bb.unlocks) {
        var Vb;
        (null === (Vb = (0, Yb.n)(Hb)) || void 0 === Vb ? void 0 : Vb.scope) === Lb && Qb++
      }
      return Qb
    }

    function Hb(bb) {
      const {
        creatorSet: Lb
      } = bb, Qb = [];
      if (Lb) {
        const {
          scope: Hb,
          name: Sb
        } = Lb.game, rb = Lb.achievements.map((Lb => {
          const Qb = (0, Yb.g)(Hb, Lb.id),
            Vb = Object.hasOwn(bb.unlocks, Qb) ? bb.unlocks[Qb] : null,
            Sb = Object.hasOwn(bb.counters, Qb) ? bb.counters[Qb] : 0;
          return {
            key: Qb,
            scope: Hb,
            id: Lb.id,
            title: Lb.title,
            description: Lb.description,
            unlockedAt: Vb,
            progress: null === Vb && void 0 !== Lb.target ? {
              value: Math.min(Sb, Lb.target),
              target: Lb.target
            } : null
          }
        }));
        Qb.push({
          scope: Hb,
          name: Sb,
          current: !0,
          unlocked: Vb(bb, Hb),
          total: rb.length,
          achievements: [...rb.filter((bb => null !== bb.unlockedAt)), ...rb.filter((bb => null === bb.unlockedAt))]
        })
      }
      for (const Yb of bb.creatorGames) Yb.scope !== (null === Lb || void 0 === Lb ? void 0 : Lb.game.scope) && Qb.push({
        scope: Yb.scope,
        name: Yb.name,
        current: !1,
        unlocked: Vb(bb, Yb.scope),
        total: null,
        achievements: []
      });
      return Qb
    }

    function Sb(bb, Lb) {
      const Qb = (0, Yb.n)(Lb);
      if (!Qb || !(0, Yb.j)(Qb.scope)) return null;
      const [Vb] = Hb(bb), Sb = null !== Vb && void 0 !== Vb && Vb.current && Vb.scope === Qb.scope ? Vb.achievements.find((bb => bb.key === Lb)) : void 0;
      return Sb ? {
        ...Sb,
        gameName: Vb.name
      } : null
    }
  },
  36931: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    const Yb = 10
  },
  45118: () => {}
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);