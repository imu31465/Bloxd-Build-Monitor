export const id = 256;
export const ids = [254, 256];
export const modules = {
  45436: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ae,
      h: () => Ke
    });
    je(45444);
    var le = je(1315),
      Me = je.n(le),
      ae = je(1412),
      Re = je(39885),
      ne = je(45424),
      Ye = je(39898),
      re = je(45452),
      oe = je(1515);

    function Ke() {
      const {
        t: ee
      } = (0, ae.F)();
      return (0, oe.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: ee("achievements:unverifiedHint"),
        children: ee("achievements:unverified")
      })
    }

    function ie(ee) {
      let {
        snapshot: Qe
      } = ee;
      const {
        t: je,
        selectedLanguage: le
      } = (0, ae.F)(), Re = le.code, ne = (0, re.f)(Qe);
      return (0, oe.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, oe.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === ne.length ? je("achievements:creatorGamesEmpty") : je("achievements:creatorGamesNotice")
        }), ne.map((ee => (0, oe.jsxs)("section", {
          className: Me()("AchievementCreatorGame", {
            Current: ee.current
          }),
          children: [(0, oe.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, oe.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: ee.name
            }), (0, oe.jsx)(Ke, {}), (0, oe.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === ee.total ? je("achievements:creatorUnlockedCount", {
                count: ee.unlocked.toLocaleString(Re)
              }) : je("achievements:unlockedCount", {
                unlocked: ee.unlocked.toLocaleString(Re),
                total: ee.total.toLocaleString(Re)
              })
            })]
          }), ee.achievements.map((ee => (0, oe.jsx)(we, {
            view: ee
          }, ee.key)))]
        }, ee.scope)))]
      })
    }

    function Ae(ee) {
      let {
        snapshot: Qe
      } = ee;
      const {
        t: je
      } = (0, ae.F)();
      return 0 === (0, re.f)(Qe).length ? null : (0, oe.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, oe.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: je("achievements:creatorGames")
        }), (0, oe.jsx)(ie, {
          snapshot: Qe
        })]
      })
    }

    function we(ee) {
      let {
        view: Qe
      } = ee;
      const {
        t: je,
        selectedLanguage: le
      } = (0, ae.F)(), re = null === Qe.unlockedAt;
      return (0, oe.jsxs)("div", {
        className: Me()("AchievementRow", {
          Locked: re
        }),
        children: [(0, oe.jsx)(Re.d, {
          className: "AchievementRowIcon",
          scope: Qe.scope,
          id: Qe.id,
          locked: re
        }), (0, oe.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, oe.jsx)("span", {
            className: "AchievementRowTitle",
            children: Qe.title
          }), (0, oe.jsx)("span", {
            className: "AchievementRowDescription",
            children: Qe.description
          }), (0, oe.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Qe.progress && (0, oe.jsx)(ne.b, {
              value: Qe.progress.value,
              target: Qe.progress.target
            }), null !== Qe.unlockedAt && (0, oe.jsx)("span", {
              children: je("achievements:unlockedOn", {
                date: (0, Ye.d)(le.code, Qe.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45399: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ye,
      d: () => ne
    });
    var le = je(4058),
      Me = je(1412),
      ae = je(39898),
      Re = je(1515);

    function ne(ee) {
      return `AchievementDifficulty-${ee}`
    }

    function Ye(ee) {
      let {
        difficulty: Qe,
        labelShown: je = !0
      } = ee;
      const {
        t: Ye
      } = (0, Me.F)(), re = le.g.indexOf(Qe) + 1;
      return (0, Re.jsxs)("span", {
        className: `AchievementDifficultyPips ${ne(Qe)}`,
        children: [(0, Re.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: le.g.map(((ee, Qe) => (0, Re.jsx)("span", {
            className: Qe < re ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, ee)))
        }), (0, Re.jsx)("span", {
          className: je ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, ae.m)(Ye, Qe)
        })]
      })
    }
  },
  39885: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Pe
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(39888),
      ne = je(4056),
      Ye = je(4058);
    const re = new Map([
      [Ye.cb, () => je.e(351).then((() => je(54910))).then((ee => ee.default))]
    ]);
    var oe = je(1676),
      Ke = je(1515);
    const ie = new Map;

    function Ae(ee) {
      var Qe;
      const [je, Me] = (0, le.useState)(null);
      return (0, le.useEffect)((() => {
        if (null === ee || ie.has(ee) || ! function(ee) {
            return re.has(ee)
          }(ee)) return;
        let Qe = !0;
        return async function(ee) {
          const Qe = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : re).get(ee);
          return Qe ? Qe().catch((Qe => (console.error(`Failed to load achievement art for ${ee}`, Qe), null))) : null
        }(ee).then((je => {
          null !== je && (ie.set(ee, je), Qe && Me({
            scope: ee,
            art: je
          }))
        })), () => {
          Qe = !1
        }
      }), [ee]), null === ee ? null : (null === je || void 0 === je ? void 0 : je.scope) === ee ? je.art : null !== (Qe = ie.get(ee)) && void 0 !== Qe ? Qe : null
    }
    const we = 128;
    let fe = 0;

    function Ne(ee) {
      let {
        src: Qe,
        silhouette: je
      } = ee;
      const [Me] = (0, le.useState)((() => fe++)), [ae, Re] = (0, le.useState)(!1);
      if (ae) return null;
      const ne = `AchievementArtOutline${Me}${je?"Silhouette":""}`;
      return (0, Ke.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, Ke.jsxs)("filter", {
          id: ne,
          colorInterpolationFilters: "sRGB",
          children: [(0, Ke.jsx)("feComponentTransfer", {
            in: je ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, Ke.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, Ke.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), je ? (0, Ke.jsxs)(Ke.Fragment, {
            children: [(0, Ke.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, Ke.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, Ke.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, Ke.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, Ke.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, ne), (0, Ke.jsx)("image", {
          href: Qe,
          width: we,
          height: we,
          filter: `url(#${ne})`,
          onError: () => {
            Re(!0)
          }
        })]
      })
    }
    const Pe = (0, le.memo)((function(ee) {
      let {
        scope: Qe,
        id: je,
        locked: le,
        hidden: Me = !1,
        lockBadge: Ye = !0,
        className: re
      } = ee;
      const ie = Ae(Me ? null : Qe),
        we = ie && Object.hasOwn(ie, je) ? ie[je] : null,
        fe = Me ? null : function(ee, Qe) {
          var je, le;
          return null !== (je = null === (le = Re.d.getDefinition((0, ne.g)(ee, Qe))) || void 0 === le ? void 0 : le.category) && void 0 !== je ? je : null
        }(Qe, je);
      return (0, Ke.jsxs)("span", {
        className: ae()("AchievementIcon", fe && `AchievementTile-${fe}`, re, {
          AchievementIconLocked: le
        }),
        "aria-hidden": "true",
        children: [(0, Ke.jsxs)("span", {
          className: "AchievementIconFace",
          children: [Me && (0, Ke.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== we && (0, Ke.jsx)(Ne, {
            src: we,
            silhouette: le
          }, we)]
        }), le && Ye && (0, Ke.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, Ke.jsx)(oe.e, {
            name: "lock"
          })
        })]
      })
    }))
  },
  45424: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ne
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(1412),
      Re = je(1515);

    function ne(ee) {
      let {
        value: Qe,
        target: je,
        compact: le = !1
      } = ee;
      const {
        t: ne,
        selectedLanguage: Ye
      } = (0, ae.F)(), re = ne("achievements:progress", {
        value: Qe.toLocaleString(Ye.code),
        target: je.toLocaleString(Ye.code)
      });
      return (0, Re.jsxs)("div", {
        className: Me()("AchievementProgress", {
          Compact: le
        }),
        children: [(0, Re.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": je,
          "aria-valuenow": Qe,
          "aria-valuetext": re,
          children: (0, Re.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*Qe/je)}%`
            }
          })
        }), (0, Re.jsx)("span", {
          className: "AchievementProgressLabel",
          children: re
        })]
      })
    }
  },
  56919: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => ye
    });
    var le = je(69),
      Me = je(439),
      ae = je(20),
      Re = je(45334),
      ne = je(1987),
      Ye = je(45339);

    function re(ee) {
      switch (ee.kind) {
        case "unlock":
          return [ee.event.key];
        case "moreUnlocks":
          return ee.events.map((ee => ee.key));
        case "backfill":
          return ee.backfill.keys;
        case "claimed":
          return ee.claimed.keys
      }
    }

    function oe(ee, Qe) {
      return "moreUnlocks" === ee.kind && "moreUnlocks" === Qe.kind ? {
        kind: "moreUnlocks",
        events: [...ee.events, ...Qe.events]
      } : "claimed" === ee.kind && "claimed" === Qe.kind ? {
        kind: "claimed",
        claimed: (0, Ye.g)(ee.claimed, Qe.claimed)
      } : null
    }
    var Ke = je(1997),
      ie = (je(39875), je(1315)),
      Ae = je.n(ie),
      we = je(151),
      fe = je(4056),
      Ne = je(39888),
      Pe = je(4058),
      me = je(1412),
      pe = je(2748),
      ce = je(2757),
      ve = je(45373),
      Se = je(45471),
      he = je(45436),
      Ge = je(39885),
      Fe = je(45399),
      ge = je(39898),
      te = je(45452),
      Be = je(1515);

    function ze(ee, Qe) {
      var je;
      const le = null !== (je = (0, we.c)(Qe.companions, ee)) && void 0 !== je ? je : null,
        Me = (0, te.b)(Qe, ee);
      if (Me) {
        const {
          scope: Qe,
          id: je,
          title: ae,
          description: Re,
          gameName: ne
        } = Me;
        return {
          key: ee,
          scope: Qe,
          id: je,
          title: ae,
          description: Re,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: ne,
          companion: le
        }
      }
      const ae = (0, fe.j)(ee),
        Re = Ne.d.getDefinition(ee);
      return ae && Re ? {
        key: ee,
        scope: ae.scope,
        id: ae.name,
        title: Re.title,
        description: Re.description,
        difficulty: (0, Pe.L)(Re),
        claimXp: (0, Pe._)(Re),
        reward: Ne.d.getReward(ee),
        creatorGameName: null,
        companion: le
      } : (console.warn(`No achievement ${ee} to announce`), null)
    }

    function Le(ee) {
      return ee.reduce(((ee, Qe) => Pe.g.indexOf(Qe.difficulty) > Pe.g.indexOf(ee.difficulty) ? Qe : ee))
    }

    function Te(ee) {
      return ee.filter((ee => null !== ee && "" !== ee)).join(" \xb7 ")
    }

    function Ue(ee, Qe, je, le, Me, ae) {
      const Re = le.length.toLocaleString(Qe);
      if ("claimed" === je.kind) {
        const Me = Te((0, ge.M)(ee, Qe, je.claimed.xp, je.claimed.rewards)),
          ae = "" === Me ? null : Me;
        return 1 === le.length ? {
          name: le[0].title,
          happened: ee("achievements:toastClaimedOne"),
          gains: ae,
          description: null
        } : {
          name: ee("achievements:toastClaimedMany", {
            count: Re
          }),
          happened: null,
          gains: ae,
          description: null
        }
      }
      const ne = function(ee, Qe, je, le) {
          const Me = je.filter((ee => le.unclaimed.includes(ee.key)));
          let ae = 0;
          for (const Ye of Me) ae += Ye.claimXp;
          const Re = ee => le.rewardScopes.includes(ee.scope),
            [ne] = Me;
          if (1 === Me.length && ne.reward && !Re(ne)) return (0, ge.O)(ee, Qe, ae, [ne.reward], ne.scope);
          const re = (0, Ye.i)(Me.map((ee => Re(ee) ? ee.reward : null)));
          return (0, ge.O)(ee, Qe, ae, re, null)
        }(ee, Qe, le, Me),
        re = ae && null !== ne ? ee("achievements:toastToClaim", {
          what: ne
        }) : ne;
      if ("backfill" === je.kind) return {
        name: (0, ge.K)(ee, Qe, je.backfill.scope, je.backfill.keys),
        happened: null,
        gains: re,
        description: null
      };
      if ("unlock" === je.kind || 1 === le.length) {
        const [Qe] = le;
        if (null !== Qe.creatorGameName) return {
          name: Qe.title,
          happened: (0, Be.jsxs)(Be.Fragment, {
            children: [(0, Be.jsx)(he.h, {}), Te([ee("achievements:toastCreator"), Qe.creatorGameName])]
          }),
          gains: null,
          description: Qe.description
        };
        const je = null === Qe.companion ? ee("achievements:toastUnlocked") : ee("achievements:toastUnlockedWith", {
          name: Qe.companion
        });
        return {
          name: Qe.title,
          happened: (0, Be.jsxs)(Be.Fragment, {
            children: [(0, Be.jsx)(Fe.c, {
              difficulty: Qe.difficulty,
              labelShown: !1
            }), je]
          }),
          gains: re,
          description: `${(0,ge.v)(ee,Qe.scope)} \xb7 ${Qe.description}`
        }
      }
      return {
        name: ee("achievements:toastMoreUnlocked", {
          count: Re
        }),
        happened: null,
        gains: re,
        description: null
      }
    }

    function qe(ee, Qe) {
      return "claimed" !== ee.kind && re(ee).some((ee => Qe.claimable.includes(ee)))
    }

    function Je(ee) {
      const Qe = function(ee, Qe) {
        const je = re(ee).flatMap((ee => {
          var je;
          return Qe.claimable.includes(ee) && null !== (je = ze(ee, Qe)) && void 0 !== je ? je : []
        }));
        return je.length > 0 ? Le(je).key : null
      }(ee, Re.achievementClientState.getSnapshot());
      null !== Qe && (0, Se.k)(Qe), ae.d.set({
        openEverythingMenuName: Me.A
      })
    }
    var We = je(4046);
    (0, Ke.i)({
      View: function(ee) {
        let {
          toastKey: Qe,
          card: je,
          showKeys: Me,
          hide: ae
        } = ee;
        const {
          t: Re,
          selectedLanguage: Ye
        } = (0, me.F)(), oe = (0, ve.f)(), Ke = qe(je, oe);
        (0, le.useEffect)((() => {
          Me && Ke && ne.h.noteActionShown(Qe, ce.A)
        }), [Qe, je, Me, Ke]);
        const ie = re(je).flatMap((ee => {
          var Qe;
          return null !== (Qe = ze(ee, oe)) && void 0 !== Qe ? Qe : []
        }));
        if (0 === ie.length) return null;
        const we = Le(ie),
          {
            name: fe,
            happened: Ne,
            gains: Pe,
            description: Se
          } = Ue(Re, Ye.code, je, ie, oe, Ke);
        return (0, Be.jsxs)("div", {
          className: Ae()("NotificationToast NotificationToastNamed AchievementNotificationToast", (0, Fe.d)(we.difficulty)),
          children: [(0, Be.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, Be.jsx)(Ge.d, {
              className: "AchievementNotificationToastIcon",
              scope: we.scope,
              id: we.id,
              locked: !1
            })
          }), (0, Be.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== Se && void 0 !== Se ? Se : void 0,
            children: [(0, Be.jsx)("div", {
              className: "NotificationToastName",
              children: fe
            }), [Ne, Pe].map(((ee, Qe) => ee && (0, Be.jsx)("div", {
              className: "NotificationToastStatus",
              children: (0, Be.jsx)("span", {
                children: ee
              })
            }, Qe)))]
          }), (0, Be.jsx)(pe.d, {
            action: Ke ? {
              label: Re("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                Je(je), ae()
              }
            } : null,
            showKeys: Me,
            hide: ae
          })]
        })
      },
      isClaimable: ee => qe(ee, Re.achievementClientState.getSnapshot()),
      show: Je
    });
    const Ce = new class {
      constructor(ee) {
        this.options = ee, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(ee) {
        const Qe = [ee.onUnlock((ee => {
          this.push(ee)
        })), ee.onBackfill((ee => {
          this.pushBackfill(ee)
        })), ee.onClaimed((ee => {
          this.pushClaimed(ee)
        })), ee.subscribe((() => {
          !0 === ee.getSnapshot().hidden && this.clear()
        })), ne.h.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const ee of Qe) ee();
          this.clear()
        }
      }
      setHeld(ee) {
        this.isHeld = ee, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((ee => "claimed" === ee.kind)), ne.h.hideAchievements((ee => "claimed" !== ee.kind))
      }
      push(ee) {
        this.pending.push(ee), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(ee) {
        !this.options.isAchievementsMenuOpen() && ee.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: ee
        })
      }
      pushClaimed(ee) {
        ee.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: ee
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], ne.h.hideAchievements((() => !0))
      }
      flush() {
        const ee = this.pending.filter((ee => {
          var Qe, je, le;
          return this.options.isAnnounceable(ee.key) && (null === (Qe = null === (je = (le = this.options).announcesUnlock) || void 0 === je ? void 0 : je.call(le, ee.key)) || void 0 === Qe || Qe)
        }));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const Qe of ee) {
            const ee = this.getCards(),
              je = ee.filter((ee => "unlock" === ee.kind)).length < 3 && !ee.some((ee => "moreUnlocks" === ee.kind));
            this.enqueue(je ? {
              kind: "unlock",
              event: Qe
            } : {
              kind: "moreUnlocks",
              events: [Qe]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return ne.h.getToasts().flatMap((ee => "achievement" === ee.kind ? [ee.card] : []))
      }
      enqueue(ee) {
        for (const [Qe, je] of this.waiting.entries()) {
          const le = oe(je, ee);
          if (le) return void(this.waiting[Qe] = le)
        }
        this.waiting.push(ee), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((ee => !ne.h.joinAchievement((Qe => oe(Qe, ee))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && ne.h.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [ee, ...Qe] = this.waiting;
            this.waiting = Qe, ne.h.showAchievement("moreUnlocks" === ee.kind && 1 === ee.events.length ? {
              kind: "unlock",
              event: ee.events[0]
            } : ee)
          }
      }
    }({
      isAchievementsMenuOpen: () => ae.d.get("openEverythingMenuName") === Me.A,
      isAnnounceable: ee => null !== ze(ee, Re.achievementClientState.getSnapshot()),
      announcesUnlock: We.d,
      getShownLimit: () => ae.d.get("isTouchScreen") ? 2 : 3
    });

    function ye() {
      const {
        openEverythingMenuName: ee,
        loadingOverlayVisible: Qe
      } = (0, ae.n)(["openEverythingMenuName", "loadingOverlayVisible"]), je = ee === Me.A;
      return (0, le.useEffect)((() => {
        Ce.setHeld(Qe || je)
      }), [Qe, je]), (0, le.useEffect)((() => Ce.attach(Re.achievementClientState)), []), (0, le.useEffect)((() => {
        je && Ce.achievementsMenuOpened()
      }), [je]), null
    }
  },
  45373: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ke,
      f: () => re,
      j: () => Ae
    });
    var le = je(69),
      Me = je(45334);

    function ae(ee) {
      let {
        achRarities: Qe
      } = ee;
      return new Map(Object.entries(Qe).map((ee => {
        let [Qe, {
          achPercent: je,
          achTier: le
        }] = ee;
        return [Qe, {
          percent: je,
          tier: le
        }]
      })))
    }
    var Re = je(1837),
      ne = je(1336),
      Ye = je(20);

    function re() {
      const [ee, Qe] = (0, le.useState)((() => Me.achievementClientState.getSnapshot()));
      return (0, le.useEffect)((() => (Qe(Me.achievementClientState.getSnapshot()), Me.achievementClientState.subscribe((() => {
        Qe(Me.achievementClientState.getSnapshot())
      })))), []), ee
    }
    const oe = new class {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = ee, this.now = Qe, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      load() {
        const ee = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && ee - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = ee, this.fetchRarities().then((ee => {
          this.mocked || this.set(ae(ee))
        }), (ee => {
          console.error("Failed to load achievement rarities", ee)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(ee) {
        this.mocked = !0, this.set(ae(ee))
      }
      set(ee) {
        this.rarities = ee;
        for (const Qe of this.listeners) Qe()
      }
    }((async () => Re.b.makeSocialApiRequest("/social/get-achievement-rarity", await ne.userContextManager.getCurrentUserContext())));

    function Ke() {
      const [ee, Qe] = (0, le.useState)((() => oe.get()));
      return (0, le.useEffect)((() => (oe.load(), Qe(oe.get()), oe.subscribe((() => {
        Qe(oe.get())
      })))), []), ee
    }
    const ie = (0, le.createContext)(null);

    function Ae() {
      const ee = (0, le.useContext)(ie),
        {
          gameState: Qe
        } = (0, Ye.n)(["gameState"]),
        {
          hasRecord: je
        } = re();
      return null !== ee && void 0 !== ee ? ee : "inGame" === Qe && je
    }
  },
  39898: (ee, Qe, je) => {
    je.d(Qe, {
      C: () => Se,
      G: () => fe,
      K: () => re,
      M: () => ie,
      O: () => Ae,
      R: () => Ke,
      S: () => Ge,
      d: () => ce,
      g: () => ve,
      i: () => Ye,
      k: () => Pe,
      m: () => we,
      n: () => he,
      r: () => me,
      u: () => pe,
      v: () => Re,
      y: () => Ne
    });
    var le = je(1910),
      Me = je(4058),
      ae = je(4056);

    function Re(ee, Qe) {
      return ee(`achievements:set_${Qe}`)
    }
    const ne = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function Ye(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const ae = ee(ne[Qe], {
        game: Re(ee, je),
        minutes: Me.o
      });
      return null === le ? ae : ee("achievements:countsInWithMaxPerMinute", {
        where: ae,
        max: le
      })
    }

    function re(ee, Qe, je, le) {
      const ne = le.filter((ee => {
        var Qe;
        return (null === (Qe = (0, ae.j)(ee)) || void 0 === Qe ? void 0 : Qe.scope) === je
      })).length;
      if (je === Me.cb) return 1 === ne ? ee("achievements:toastBackfillAccountOne") : ee("achievements:toastBackfillAccountMany", {
        count: ne.toLocaleString(Qe)
      });
      const Ye = Re(ee, je);
      return 1 === ne ? ee("achievements:toastBackfillOne", {
        game: Ye
      }) : ee("achievements:toastBackfillMany", {
        count: ne.toLocaleString(Qe),
        game: Ye
      })
    }

    function oe(ee, Qe, je) {
      const le = je.amount.toLocaleString(Qe);
      return 1 === je.amount ? ee(`achievements:reward_${je.currency}_one`, {
        count: le
      }) : ee(`achievements:reward_${je.currency}_many`, {
        count: le
      })
    }

    function Ke(ee, Qe, je) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return je <= 0 || null === (0, le.g)(Me) ? null : ee("achievements:seasonPassXp", {
        xp: je.toLocaleString(Qe)
      })
    }

    function ie(ee, Qe, je, le) {
      const Me = Ke(ee, Qe, je),
        ae = null === Me ? [] : [Me];
      for (const Re of le) ae.push(oe(ee, Qe, Re));
      return ae
    }

    function Ae(ee, Qe, je, le, Me) {
      const ae = ie(ee, Qe, je, le);
      if (0 === ae.length) return null;
      const ne = 1 === ae.length ? ae[0] : ee("achievements:claimAnd", {
        first: ae.slice(0, -1).join(", "),
        last: ae.at(-1)
      });
      return null === Me ? ne : ee("achievements:toastClaimIn", {
        what: ne,
        game: Re(ee, Me)
      })
    }

    function we(ee, Qe) {
      return ee(`achievements:difficulty_${Qe}`)
    }

    function fe(ee, Qe) {
      return Qe.hidden ? ee("achievements:secretTitle") : Qe.definition.title
    }

    function Ne(ee, Qe) {
      return ee("achievements:tier", {
        tier: `${Qe.index}/${Qe.count}`
      })
    }

    function Pe(ee, Qe) {
      return Qe.hidden ? Qe.definition.hint ? ee("achievements:secretHint", {
        hint: Qe.definition.hint
      }) : "" : Qe.definition.description
    }

    function me(ee, Qe) {
      return null !== Qe.unlockedAt || Qe.hidden || null === Qe.progressLimit ? null : ee(`achievements:progressLimit_${Qe.progressLimit}`)
    }

    function pe(ee, Qe, je) {
      const le = ee(`achievements:rarity_${je.tier}`);
      if (je.percent > 0 && je.percent < .1) return ee("achievements:rarityUnderTenth", {
        tier: le
      });
      const Me = je.percent < 1 ? 1 : 0;
      return ee("achievements:rarityLine", {
        tier: le,
        percent: (Math.floor(je.percent * 10 ** Me) / 10 ** Me).toLocaleString(Qe, {
          maximumFractionDigits: Me
        })
      })
    }

    function ce(ee, Qe) {
      return new Date(1e3 * Qe).toLocaleDateString(ee, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function ve(ee, Qe) {
      return new Date(Qe).toLocaleDateString(ee, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function Se(ee, Qe, je) {
      return ee(`achievements:timeLeft_${je.unit}`, {
        count: je.count.toLocaleString(Qe)
      })
    }

    function he(ee, Qe, je) {
      return ee("achievements:endsIn", {
        time: Se(ee, Qe, je)
      })
    }

    function Ge(ee, Qe, je) {
      return ee("achievements:levelProgress", {
        value: je.xpIntoLevel.toLocaleString(Qe),
        target: je.xpForNextLevel.toLocaleString(Qe),
        next: (je.level + 1).toLocaleString(Qe)
      })
    }
  },
  39875: (ee, Qe, je) => {
    const le = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, je(1412).c)(le)
  },
  45471: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne,
      g: () => Re,
      k: () => ae
    });
    const le = 5e3;
    let Me = null;

    function ae(ee) {
      Me = {
        key: ee,
        atMs: performance.now()
      }
    }

    function Re() {
      return Me && performance.now() - Me.atMs < le ? Me.key : null
    }

    function ne() {
      Me = null
    }
  },
  45452: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Re,
      f: () => ae
    });
    var le = je(4056);

    function Me(ee, Qe) {
      let je = 0;
      for (const ae in ee.unlocks) {
        var Me;
        (null === (Me = (0, le.j)(ae)) || void 0 === Me ? void 0 : Me.scope) === Qe && je++
      }
      return je
    }

    function ae(ee) {
      const {
        creatorSet: Qe
      } = ee, je = [];
      if (Qe) {
        const {
          scope: ae,
          name: Re
        } = Qe.game, ne = Qe.achievements.map((Qe => {
          const je = (0, le.g)(ae, Qe.id),
            Me = Object.hasOwn(ee.unlocks, je) ? ee.unlocks[je] : null,
            Re = Object.hasOwn(ee.counters, je) ? ee.counters[je] : 0;
          return {
            key: je,
            scope: ae,
            id: Qe.id,
            title: Qe.title,
            description: Qe.description,
            unlockedAt: Me,
            progress: null === Me && void 0 !== Qe.target ? {
              value: Math.min(Re, Qe.target),
              target: Qe.target
            } : null
          }
        }));
        je.push({
          scope: ae,
          name: Re,
          current: !0,
          unlocked: Me(ee, ae),
          total: ne.length,
          achievements: [...ne.filter((ee => null !== ee.unlockedAt)), ...ne.filter((ee => null === ee.unlockedAt))]
        })
      }
      for (const le of ee.creatorGames) le.scope !== (null === Qe || void 0 === Qe ? void 0 : Qe.game.scope) && je.push({
        scope: le.scope,
        name: le.name,
        current: !1,
        unlocked: Me(ee, le.scope),
        total: null,
        achievements: []
      });
      return je
    }

    function Re(ee, Qe) {
      const je = (0, le.j)(Qe);
      if (!je || !(0, le.i)(je.scope)) return null;
      const [Me] = ae(ee), Re = null !== Me && void 0 !== Me && Me.current && Me.scope === je.scope ? Me.achievements.find((ee => ee.key === Qe)) : void 0;
      return Re ? {
        ...Re,
        gameName: Me.name
      } : null
    }
  },
  37218: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le
    });
    const le = 10
  },
  45444: () => {}
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);