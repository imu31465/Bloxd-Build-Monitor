export const id = 261;
export const ids = [259, 261];
export const modules = {
  45800: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ot,
      f: () => mt
    });
    ht(45809);
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1418),
      bt = ht(40222),
      Ut = ht(45788),
      Gt = ht(40239),
      et = ht(45817),
      kt = ht(1504);

    function mt() {
      const {
        t: tt
      } = (0, At.A)();
      return (0, kt.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: tt("achievements:unverifiedHint"),
        children: tt("achievements:unverified")
      })
    }

    function Tt(tt) {
      let {
        snapshot: pt
      } = tt;
      const {
        t: ht,
        selectedLanguage: Lt
      } = (0, At.A)(), bt = Lt.code, Ut = (0, et.f)(pt);
      return (0, kt.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, kt.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === Ut.length ? ht("achievements:creatorGamesEmpty") : ht("achievements:creatorGamesNotice")
        }), Ut.map((tt => (0, kt.jsxs)("section", {
          className: Rt()("AchievementCreatorGame", {
            Current: tt.current
          }),
          children: [(0, kt.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, kt.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: tt.name
            }), (0, kt.jsx)(mt, {}), (0, kt.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === tt.total ? ht("achievements:creatorUnlockedCount", {
                count: tt.unlocked.toLocaleString(bt)
              }) : ht("achievements:unlockedCount", {
                unlocked: tt.unlocked.toLocaleString(bt),
                total: tt.total.toLocaleString(bt)
              })
            })]
          }), tt.achievements.map((tt => (0, kt.jsx)(rt, {
            view: tt
          }, tt.key)))]
        }, tt.scope)))]
      })
    }

    function Ot(tt) {
      let {
        snapshot: pt
      } = tt;
      const {
        t: ht
      } = (0, At.A)();
      return 0 === (0, et.f)(pt).length ? null : (0, kt.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, kt.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: ht("achievements:creatorGames")
        }), (0, kt.jsx)(Tt, {
          snapshot: pt
        })]
      })
    }

    function rt(tt) {
      let {
        view: pt
      } = tt;
      const {
        t: ht,
        selectedLanguage: Lt
      } = (0, At.A)(), et = null === pt.unlockedAt;
      return (0, kt.jsxs)("div", {
        className: Rt()("AchievementRow", {
          Locked: et
        }),
        children: [(0, kt.jsx)(bt.e, {
          className: "AchievementRowIcon",
          scope: pt.scope,
          id: pt.id,
          locked: et
        }), (0, kt.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, kt.jsx)("span", {
            className: "AchievementRowTitle",
            children: pt.title
          }), (0, kt.jsx)("span", {
            className: "AchievementRowDescription",
            children: pt.description
          }), (0, kt.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [pt.progress && (0, kt.jsx)(Ut.b, {
              value: pt.progress.value,
              target: pt.progress.target
            }), null !== pt.unlockedAt && (0, kt.jsx)("span", {
              children: ht("achievements:unlockedOn", {
                date: (0, Gt.d)(Lt.code, pt.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45770: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Gt,
      e: () => Ut
    });
    var Lt = ht(4137),
      Rt = ht(1418),
      At = ht(40239),
      bt = ht(1504);

    function Ut(tt) {
      return `AchievementDifficulty-${tt}`
    }

    function Gt(tt) {
      let {
        difficulty: pt,
        labelShown: ht = !0
      } = tt;
      const {
        t: Gt
      } = (0, Rt.A)(), et = Lt.g.indexOf(pt) + 1;
      return (0, bt.jsxs)("span", {
        className: `AchievementDifficultyPips ${Ut(pt)}`,
        children: [(0, bt.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: Lt.g.map(((tt, pt) => (0, bt.jsx)("span", {
            className: pt < et ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, tt)))
        }), (0, bt.jsx)("span", {
          className: ht ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, At.k)(Gt, pt)
        })]
      })
    }
  },
  40222: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => it
    });
    var Lt = ht(64),
      Rt = ht(1330),
      At = ht.n(Rt),
      bt = ht(40227),
      Ut = ht(4129),
      Gt = ht(4137);
    const et = new Map([
      [Gt.db, () => ht.e(355).then((() => ht(55356))).then((tt => tt.default))]
    ]);
    var kt = ht(1679),
      mt = ht(1504);
    const Tt = new Map;

    function Ot(tt) {
      var pt;
      const [ht, Rt] = (0, Lt.useState)(null);
      return (0, Lt.useEffect)((() => {
        if (null === tt || Tt.has(tt) || ! function(tt) {
            return et.has(tt)
          }(tt)) return;
        let pt = !0;
        return async function(tt) {
          const pt = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : et).get(tt);
          return pt ? pt().catch((pt => (console.error(`Failed to load achievement art for ${tt}`, pt), null))) : null
        }(tt).then((ht => {
          null !== ht && (Tt.set(tt, ht), pt && Rt({
            scope: tt,
            art: ht
          }))
        })), () => {
          pt = !1
        }
      }), [tt]), null === tt ? null : (null === ht || void 0 === ht ? void 0 : ht.scope) === tt ? ht.art : null !== (pt = Tt.get(tt)) && void 0 !== pt ? pt : null
    }
    const rt = 128;
    let ft = 0;

    function Kt(tt) {
      let {
        src: pt,
        silhouette: ht
      } = tt;
      const [Rt] = (0, Lt.useState)((() => ft++)), [At, bt] = (0, Lt.useState)(!1);
      if (At) return null;
      const Ut = `AchievementArtOutline${Rt}${ht?"Silhouette":""}`;
      return (0, mt.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, mt.jsxs)("filter", {
          id: Ut,
          colorInterpolationFilters: "sRGB",
          children: [(0, mt.jsx)("feComponentTransfer", {
            in: ht ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, mt.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, mt.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), ht ? (0, mt.jsxs)(mt.Fragment, {
            children: [(0, mt.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, mt.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, mt.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, mt.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, mt.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, Ut), (0, mt.jsx)("image", {
          href: pt,
          width: rt,
          height: rt,
          filter: `url(#${Ut})`,
          onError: () => {
            bt(!0)
          }
        })]
      })
    }
    const it = (0, Lt.memo)((function(tt) {
      let {
        scope: pt,
        id: ht,
        locked: Lt,
        hidden: Rt = !1,
        lockBadge: Gt = !0,
        className: et
      } = tt;
      const Tt = Ot(Rt ? null : pt),
        rt = Tt && Object.hasOwn(Tt, ht) ? Tt[ht] : null,
        ft = Rt ? null : function(tt, pt) {
          var ht, Lt;
          return null !== (ht = null === (Lt = bt.g.getDefinition((0, Ut.i)(tt, pt))) || void 0 === Lt ? void 0 : Lt.category) && void 0 !== ht ? ht : null
        }(pt, ht);
      return (0, mt.jsxs)("span", {
        className: At()("AchievementIcon", ft && `AchievementTile-${ft}`, et, {
          AchievementIconLocked: Lt
        }),
        "aria-hidden": "true",
        children: [(0, mt.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Rt && (0, mt.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== rt && (0, mt.jsx)(Kt, {
            src: rt,
            silhouette: Lt
          }, rt)]
        }), Lt && Gt && (0, mt.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, mt.jsx)(kt.e, {
            name: "lock"
          })
        })]
      })
    }))
  },
  45788: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(1418),
      bt = ht(1504);

    function Ut(tt) {
      let {
        value: pt,
        target: ht,
        compact: Lt = !1
      } = tt;
      const {
        t: Ut,
        selectedLanguage: Gt
      } = (0, At.A)(), et = Ut("achievements:progress", {
        value: pt.toLocaleString(Gt.code),
        target: ht.toLocaleString(Gt.code)
      });
      return (0, bt.jsxs)("div", {
        className: Rt()("AchievementProgress", {
          Compact: Lt
        }),
        children: [(0, bt.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": ht,
          "aria-valuenow": pt,
          "aria-valuetext": et,
          children: (0, bt.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*pt/ht)}%`
            }
          })
        }), (0, bt.jsx)("span", {
          className: "AchievementProgressLabel",
          children: et
        })]
      })
    }
  },
  57296: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => nt
    });
    var Lt = ht(64),
      Rt = ht(424),
      At = ht(22),
      bt = ht(45720),
      Ut = ht(2002),
      Gt = ht(45726);

    function et(tt) {
      switch (tt.kind) {
        case "unlock":
          return [tt.event.key];
        case "moreUnlocks":
          return tt.events.map((tt => tt.key));
        case "backfill":
          return tt.backfill.keys;
        case "claimed":
          return tt.claimed.keys
      }
    }

    function kt(tt, pt) {
      return "moreUnlocks" === tt.kind && "moreUnlocks" === pt.kind ? {
        kind: "moreUnlocks",
        events: [...tt.events, ...pt.events]
      } : "claimed" === tt.kind && "claimed" === pt.kind ? {
        kind: "claimed",
        claimed: (0, Gt.g)(tt.claimed, pt.claimed)
      } : null
    }
    var mt = ht(2022),
      Tt = (ht(40208), ht(1330)),
      Ot = ht.n(Tt),
      rt = ht(131),
      ft = ht(4129),
      Kt = ht(40227),
      it = ht(4137),
      qt = ht(1418),
      ot = ht(2722),
      It = ht(2727),
      Qt = ht(45745),
      Yt = ht(45833),
      Bt = ht(45800),
      Dt = ht(40222),
      Mt = ht(45770),
      Ct = ht(40239),
      jt = ht(45817),
      lt = ht(1504);

    function Xt(tt, pt) {
      var ht;
      const Lt = null !== (ht = (0, rt.b)(pt.companions, tt)) && void 0 !== ht ? ht : null,
        Rt = (0, jt.c)(pt, tt);
      if (Rt) {
        const {
          scope: pt,
          id: ht,
          title: At,
          description: bt,
          gameName: Ut
        } = Rt;
        return {
          key: tt,
          scope: pt,
          id: ht,
          title: At,
          description: bt,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: Ut,
          companion: Lt
        }
      }
      const At = (0, ft.k)(tt),
        bt = Kt.g.getDefinition(tt);
      return At && bt ? {
        key: tt,
        scope: At.scope,
        id: At.name,
        title: bt.title,
        description: bt.description,
        difficulty: (0, it.L)(bt),
        claimXp: (0, it.ab)(bt),
        reward: Kt.g.getReward(tt),
        creatorGameName: null,
        companion: Lt
      } : (console.warn(`No achievement ${tt} to announce`), null)
    }

    function st(tt) {
      return tt.reduce(((tt, pt) => it.g.indexOf(pt.difficulty) > it.g.indexOf(tt.difficulty) ? pt : tt))
    }

    function dt(tt) {
      return tt.filter((tt => null !== tt && "" !== tt)).join(" \xb7 ")
    }

    function Wt(tt, pt, ht, Lt, Rt, At) {
      const bt = Lt.length.toLocaleString(pt);
      if ("claimed" === ht.kind) {
        const Rt = dt((0, Ct.G)(tt, pt, ht.claimed.xp, ht.claimed.rewards)),
          At = "" === Rt ? null : Rt;
        return 1 === Lt.length ? {
          name: Lt[0].title,
          happened: tt("achievements:toastClaimedOne"),
          gains: At,
          description: null
        } : {
          name: tt("achievements:toastClaimedMany", {
            count: bt
          }),
          happened: null,
          gains: At,
          description: null
        }
      }
      const Ut = function(tt, pt, ht, Lt) {
          const Rt = ht.filter((tt => Lt.unclaimed.includes(tt.key)));
          let At = 0;
          for (const Gt of Rt) At += Gt.claimXp;
          const bt = tt => Lt.rewardScopes.includes(tt.scope),
            [Ut] = Rt;
          if (1 === Rt.length && Ut.reward && !bt(Ut)) return (0, Ct.K)(tt, pt, At, [Ut.reward], Ut.scope);
          const et = (0, Gt.i)(Rt.map((tt => bt(tt) ? tt.reward : null)));
          return (0, Ct.K)(tt, pt, At, et, null)
        }(tt, pt, Lt, Rt),
        et = At && null !== Ut ? tt("achievements:toastToClaim", {
          what: Ut
        }) : Ut;
      if ("backfill" === ht.kind) return {
        name: (0, Ct.C)(tt, pt, ht.backfill.scope, ht.backfill.keys),
        happened: null,
        gains: et,
        description: null
      };
      if ("unlock" === ht.kind || 1 === Lt.length) {
        const [pt] = Lt;
        if (null !== pt.creatorGameName) return {
          name: pt.title,
          happened: (0, lt.jsxs)(lt.Fragment, {
            children: [(0, lt.jsx)(Bt.f, {}), dt([tt("achievements:toastCreator"), pt.creatorGameName])]
          }),
          gains: null,
          description: pt.description
        };
        const ht = null === pt.companion ? tt("achievements:toastUnlocked") : tt("achievements:toastUnlockedWith", {
          name: pt.companion
        });
        return {
          name: pt.title,
          happened: (0, lt.jsxs)(lt.Fragment, {
            children: [(0, lt.jsx)(Mt.b, {
              difficulty: pt.difficulty,
              labelShown: !1
            }), ht]
          }),
          gains: et,
          description: `${(0,Ct.t)(tt,pt.scope)} \xb7 ${pt.description}`
        }
      }
      return {
        name: tt("achievements:toastMoreUnlocked", {
          count: bt
        }),
        happened: null,
        gains: et,
        description: null
      }
    }

    function ut(tt, pt) {
      return "claimed" !== tt.kind && et(tt).some((tt => pt.claimable.includes(tt)))
    }

    function Pt(tt) {
      const pt = function(tt, pt) {
        const ht = et(tt).flatMap((tt => {
          var ht;
          return pt.claimable.includes(tt) && null !== (ht = Xt(tt, pt)) && void 0 !== ht ? ht : []
        }));
        return ht.length > 0 ? st(ht).key : null
      }(tt, bt.achievementClientState.getSnapshot());
      null !== pt && (0, Yt.f)(pt), At.b.set({
        openEverythingMenuName: Rt.B
      })
    }
    var gt = ht(4112);
    (0, mt.g)({
      View: function(tt) {
        let {
          toastKey: pt,
          card: ht,
          showKeys: Rt,
          hide: At
        } = tt;
        const {
          t: bt,
          selectedLanguage: Gt
        } = (0, qt.A)(), kt = (0, Qt.h)(), mt = ut(ht, kt);
        (0, Lt.useEffect)((() => {
          Rt && mt && Ut.i.noteActionShown(pt, It.C)
        }), [pt, ht, Rt, mt]);
        const Tt = et(ht).flatMap((tt => {
          var pt;
          return null !== (pt = Xt(tt, kt)) && void 0 !== pt ? pt : []
        }));
        if (0 === Tt.length) return null;
        const rt = st(Tt),
          {
            name: ft,
            happened: Kt,
            gains: it,
            description: Yt
          } = Wt(bt, Gt.code, ht, Tt, kt, mt);
        return (0, lt.jsxs)("div", {
          className: Ot()("NotificationToast NotificationToastNamed AchievementNotificationToast", (0, Mt.e)(rt.difficulty)),
          children: [(0, lt.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, lt.jsx)(Dt.e, {
              className: "AchievementNotificationToastIcon",
              scope: rt.scope,
              id: rt.id,
              locked: !1
            })
          }), (0, lt.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== Yt && void 0 !== Yt ? Yt : void 0,
            children: [(0, lt.jsx)("div", {
              className: "NotificationToastName",
              children: ft
            }), [Kt, it].map(((tt, pt) => tt && (0, lt.jsx)("div", {
              className: "NotificationToastStatus",
              children: (0, lt.jsx)("span", {
                children: tt
              })
            }, pt)))]
          }), (0, lt.jsx)(ot.b, {
            action: mt ? {
              label: bt("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                Pt(ht), At()
              }
            } : null,
            showKeys: Rt,
            hide: At
          })]
        })
      },
      isClaimable: tt => ut(tt, bt.achievementClientState.getSnapshot()),
      show: Pt
    });
    const Ft = new class {
      constructor(tt) {
        this.options = tt, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(tt) {
        const pt = [tt.onUnlock((tt => {
          this.push(tt)
        })), tt.onBackfill((tt => {
          this.pushBackfill(tt)
        })), tt.onClaimed((tt => {
          this.pushClaimed(tt)
        })), tt.subscribe((() => {
          !0 === tt.getSnapshot().hidden && this.clear()
        })), Ut.i.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const tt of pt) tt();
          this.clear()
        }
      }
      setHeld(tt) {
        this.isHeld = tt, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((tt => "claimed" === tt.kind)), Ut.i.hideAchievements((tt => "claimed" !== tt.kind))
      }
      push(tt) {
        this.pending.push(tt), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(tt) {
        !this.options.isAchievementsMenuOpen() && tt.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: tt
        })
      }
      pushClaimed(tt) {
        tt.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: tt
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], Ut.i.hideAchievements((() => !0))
      }
      flush() {
        const tt = this.pending.filter((tt => {
          var pt, ht, Lt;
          return this.options.isAnnounceable(tt.key) && (null === (pt = null === (ht = (Lt = this.options).announcesUnlock) || void 0 === ht ? void 0 : ht.call(Lt, tt.key)) || void 0 === pt || pt)
        }));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const pt of tt) {
            const tt = this.getCards(),
              ht = tt.filter((tt => "unlock" === tt.kind)).length < 3 && !tt.some((tt => "moreUnlocks" === tt.kind));
            this.enqueue(ht ? {
              kind: "unlock",
              event: pt
            } : {
              kind: "moreUnlocks",
              events: [pt]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return Ut.i.getToasts().flatMap((tt => "achievement" === tt.kind ? [tt.card] : []))
      }
      enqueue(tt) {
        for (const [pt, ht] of this.waiting.entries()) {
          const Lt = kt(ht, tt);
          if (Lt) return void(this.waiting[pt] = Lt)
        }
        this.waiting.push(tt), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((tt => !Ut.i.joinAchievement((pt => kt(pt, tt))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && Ut.i.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [tt, ...pt] = this.waiting;
            this.waiting = pt, Ut.i.showAchievement("moreUnlocks" === tt.kind && 1 === tt.events.length ? {
              kind: "unlock",
              event: tt.events[0]
            } : tt)
          }
      }
    }({
      isAchievementsMenuOpen: () => At.b.get("openEverythingMenuName") === Rt.B,
      isAnnounceable: tt => null !== Xt(tt, bt.achievementClientState.getSnapshot()),
      announcesUnlock: gt.f,
      getShownLimit: () => At.b.get("isTouchScreen") ? 2 : 3
    });

    function nt() {
      const {
        openEverythingMenuName: tt,
        loadingOverlayVisible: pt
      } = (0, At.l)(["openEverythingMenuName", "loadingOverlayVisible"]), ht = tt === Rt.B;
      return (0, Lt.useEffect)((() => {
        Ft.setHeld(pt || ht)
      }), [pt, ht]), (0, Lt.useEffect)((() => Ft.attach(bt.achievementClientState)), []), (0, Lt.useEffect)((() => {
        ht && Ft.achievementsMenuOpened()
      }), [ht]), null
    }
  },
  45745: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => mt,
      h: () => et,
      i: () => Ot
    });
    var Lt = ht(64),
      Rt = ht(45720);

    function At(tt) {
      let {
        achRarities: pt
      } = tt;
      return new Map(Object.entries(pt).map((tt => {
        let [pt, {
          achPercent: ht,
          achTier: Lt
        }] = tt;
        return [pt, {
          percent: ht,
          tier: Lt
        }]
      })))
    }
    var bt = ht(1823),
      Ut = ht(1348),
      Gt = ht(22);

    function et() {
      const [tt, pt] = (0, Lt.useState)((() => Rt.achievementClientState.getSnapshot()));
      return (0, Lt.useEffect)((() => (pt(Rt.achievementClientState.getSnapshot()), Rt.achievementClientState.subscribe((() => {
        pt(Rt.achievementClientState.getSnapshot())
      })))), []), tt
    }
    const kt = new class {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = tt, this.now = pt, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      load() {
        const tt = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && tt - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = tt, this.fetchRarities().then((tt => {
          this.mocked || this.set(At(tt))
        }), (tt => {
          console.error("Failed to load achievement rarities", tt)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(tt) {
        this.mocked = !0, this.set(At(tt))
      }
      set(tt) {
        this.rarities = tt;
        for (const pt of this.listeners) pt()
      }
    }((async () => bt.d.makeSocialApiRequest("/social/get-achievement-rarity", await Ut.userContextManager.getCurrentUserContext())));

    function mt() {
      const [tt, pt] = (0, Lt.useState)((() => kt.get()));
      return (0, Lt.useEffect)((() => (kt.load(), pt(kt.get()), kt.subscribe((() => {
        pt(kt.get())
      })))), []), tt
    }
    const Tt = (0, Lt.createContext)(null);

    function Ot() {
      const tt = (0, Lt.useContext)(Tt),
        {
          gameState: pt
        } = (0, Gt.l)(["gameState"]),
        {
          hasRecord: ht
        } = et();
      return null !== tt && void 0 !== tt ? tt : "inGame" === pt && ht
    }
  },
  40239: (tt, pt, ht) => {
    ht.d(pt, {
      B: () => ft,
      C: () => et,
      G: () => Tt,
      K: () => Ot,
      L: () => mt,
      O: () => Dt,
      d: () => It,
      g: () => Qt,
      h: () => Gt,
      j: () => it,
      k: () => rt,
      m: () => Bt,
      n: () => qt,
      q: () => ot,
      t: () => bt,
      v: () => Kt,
      y: () => Yt
    });
    var Lt = ht(4137),
      Rt = ht(4129),
      At = ht(4659);

    function bt(tt, pt) {
      return tt(`achievements:set_${pt}`)
    }
    const Ut = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function Gt(tt, pt, ht) {
      let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const At = tt(Ut[pt], {
        game: bt(tt, ht),
        minutes: Lt.m
      });
      return null === Rt ? At : tt("achievements:countsInWithMaxPerMinute", {
        where: At,
        max: Rt
      })
    }

    function et(tt, pt, ht, At) {
      const Ut = At.filter((tt => {
        var pt;
        return (null === (pt = (0, Rt.k)(tt)) || void 0 === pt ? void 0 : pt.scope) === ht
      })).length;
      if (ht === Lt.db) return 1 === Ut ? tt("achievements:toastBackfillAccountOne") : tt("achievements:toastBackfillAccountMany", {
        count: Ut.toLocaleString(pt)
      });
      const Gt = bt(tt, ht);
      return 1 === Ut ? tt("achievements:toastBackfillOne", {
        game: Gt
      }) : tt("achievements:toastBackfillMany", {
        count: Ut.toLocaleString(pt),
        game: Gt
      })
    }

    function kt(tt, pt, ht) {
      const Lt = ht.amount.toLocaleString(pt);
      return 1 === ht.amount ? tt(`achievements:reward_${ht.currency}_one`, {
        count: Lt
      }) : tt(`achievements:reward_${ht.currency}_many`, {
        count: Lt
      })
    }

    function mt(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return ht <= 0 || null === (0, At.e)(Lt) ? null : tt("achievements:seasonPassXp", {
        xp: ht.toLocaleString(pt)
      })
    }

    function Tt(tt, pt, ht, Lt) {
      const Rt = mt(tt, pt, ht),
        At = null === Rt ? [] : [Rt];
      for (const bt of Lt) At.push(kt(tt, pt, bt));
      return At
    }

    function Ot(tt, pt, ht, Lt, Rt) {
      const At = Tt(tt, pt, ht, Lt);
      if (0 === At.length) return null;
      const Ut = 1 === At.length ? At[0] : tt("achievements:claimAnd", {
        first: At.slice(0, -1).join(", "),
        last: At.at(-1)
      });
      return null === Rt ? Ut : tt("achievements:toastClaimIn", {
        what: Ut,
        game: bt(tt, Rt)
      })
    }

    function rt(tt, pt) {
      return tt(`achievements:difficulty_${pt}`)
    }

    function ft(tt, pt) {
      return pt.hidden ? tt("achievements:secretTitle") : pt.definition.title
    }

    function Kt(tt, pt) {
      return tt("achievements:tier", {
        tier: `${pt.index}/${pt.count}`
      })
    }

    function it(tt, pt) {
      return pt.hidden ? pt.definition.hint ? tt("achievements:secretHint", {
        hint: pt.definition.hint
      }) : "" : pt.definition.description
    }

    function qt(tt, pt) {
      return null !== pt.unlockedAt || pt.hidden || null === pt.progressLimit ? null : tt(`achievements:progressLimit_${pt.progressLimit}`)
    }

    function ot(tt, pt, ht) {
      const Lt = tt(`achievements:rarity_${ht.tier}`);
      if (ht.percent > 0 && ht.percent < .1) return tt("achievements:rarityUnderTenth", {
        tier: Lt
      });
      const Rt = ht.percent < 1 ? 1 : 0;
      return tt("achievements:rarityLine", {
        tier: Lt,
        percent: (Math.floor(ht.percent * 10 ** Rt) / 10 ** Rt).toLocaleString(pt, {
          maximumFractionDigits: Rt
        })
      })
    }

    function It(tt, pt) {
      return new Date(1e3 * pt).toLocaleDateString(tt, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function Qt(tt, pt) {
      return new Date(pt).toLocaleDateString(tt, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function Yt(tt, pt, ht) {
      return tt(`achievements:timeLeft_${ht.unit}`, {
        count: ht.count.toLocaleString(pt)
      })
    }

    function Bt(tt, pt, ht) {
      return tt("achievements:endsIn", {
        time: Yt(tt, pt, ht)
      })
    }

    function Dt(tt, pt, ht) {
      return tt("achievements:levelProgress", {
        value: ht.xpIntoLevel.toLocaleString(pt),
        target: ht.xpForNextLevel.toLocaleString(pt),
        next: (ht.level + 1).toLocaleString(pt)
      })
    }
  },
  40208: (tt, pt, ht) => {
    const Lt = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, ht(1418).e)(Lt)
  },
  45833: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Ut,
      e: () => bt,
      f: () => At
    });
    const Lt = 5e3;
    let Rt = null;

    function At(tt) {
      Rt = {
        key: tt,
        atMs: performance.now()
      }
    }

    function bt() {
      return Rt && performance.now() - Rt.atMs < Lt ? Rt.key : null
    }

    function Ut() {
      Rt = null
    }
  },
  45817: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt,
      f: () => At
    });
    var Lt = ht(4129);

    function Rt(tt, pt) {
      let ht = 0;
      for (const At in tt.unlocks) {
        var Rt;
        (null === (Rt = (0, Lt.k)(At)) || void 0 === Rt ? void 0 : Rt.scope) === pt && ht++
      }
      return ht
    }

    function At(tt) {
      const {
        creatorSet: pt
      } = tt, ht = [];
      if (pt) {
        const {
          scope: At,
          name: bt
        } = pt.game, Ut = pt.achievements.map((pt => {
          const ht = (0, Lt.i)(At, pt.id),
            Rt = Object.hasOwn(tt.unlocks, ht) ? tt.unlocks[ht] : null,
            bt = Object.hasOwn(tt.counters, ht) ? tt.counters[ht] : 0;
          return {
            key: ht,
            scope: At,
            id: pt.id,
            title: pt.title,
            description: pt.description,
            unlockedAt: Rt,
            progress: null === Rt && void 0 !== pt.target ? {
              value: Math.min(bt, pt.target),
              target: pt.target
            } : null
          }
        }));
        ht.push({
          scope: At,
          name: bt,
          current: !0,
          unlocked: Rt(tt, At),
          total: Ut.length,
          achievements: [...Ut.filter((tt => null !== tt.unlockedAt)), ...Ut.filter((tt => null === tt.unlockedAt))]
        })
      }
      for (const Lt of tt.creatorGames) Lt.scope !== (null === pt || void 0 === pt ? void 0 : pt.game.scope) && ht.push({
        scope: Lt.scope,
        name: Lt.name,
        current: !1,
        unlocked: Rt(tt, Lt.scope),
        total: null,
        achievements: []
      });
      return ht
    }

    function bt(tt, pt) {
      const ht = (0, Lt.k)(pt);
      if (!ht || !(0, Lt.j)(ht.scope)) return null;
      const [Rt] = At(tt), bt = null !== Rt && void 0 !== Rt && Rt.current && Rt.scope === ht.scope ? Rt.achievements.find((tt => tt.key === pt)) : void 0;
      return bt ? {
        ...bt,
        gameName: Rt.name
      } : null
    }
  },
  37529: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt
    });
    const Lt = 10
  },
  45809: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);