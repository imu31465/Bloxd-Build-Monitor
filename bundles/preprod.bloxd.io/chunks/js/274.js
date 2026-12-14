export const id = 274;
export const ids = [272, 274];
export const modules = {
  42348: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => FT,
      i: () => WT
    });
    NT(42354);
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(1414),
      YT = NT(1501),
      GT = NT(40041),
      oT = NT(42333),
      VT = NT(40056),
      hT = NT(42356),
      mT = NT(1513);

    function WT() {
      const {
        t: TT
      } = (0, xT.G)();
      return (0, mT.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: TT("achievements:unverifiedHint"),
        children: TT("achievements:unverified")
      })
    }

    function BT(TT) {
      let {
        snapshot: wT
      } = TT;
      const {
        t: NT,
        selectedLanguage: dT
      } = (0, xT.G)(), yT = dT.code, YT = (0, hT.h)(wT);
      return (0, mT.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, mT.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === YT.length ? NT("achievements:creatorGamesEmpty") : NT("achievements:creatorGamesNotice")
        }), YT.map((TT => (0, mT.jsxs)("section", {
          className: rT()("AchievementCreatorGame", {
            Current: TT.current
          }),
          children: [(0, mT.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, mT.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: TT.name
            }), (0, mT.jsx)(WT, {}), (0, mT.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === TT.total ? NT("achievements:creatorUnlockedCount", {
                count: TT.unlocked.toLocaleString(yT)
              }) : NT("achievements:unlockedCount", {
                unlocked: TT.unlocked.toLocaleString(yT),
                total: TT.total.toLocaleString(yT)
              })
            })]
          }), TT.achievements.map((TT => (0, mT.jsx)(RT, {
            view: TT
          }, TT.key)))]
        }, TT.scope)))]
      })
    }
    const FT = (0, dT.memo)((function(TT) {
      let {
        snapshot: wT
      } = TT;
      const {
        t: NT
      } = (0, xT.G)();
      return 0 === (0, hT.h)(wT).length ? null : (0, mT.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, mT.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: NT("achievements:creatorGames")
        }), (0, mT.jsx)(BT, {
          snapshot: wT
        })]
      })
    }));

    function RT(TT) {
      let {
        view: wT
      } = TT;
      const {
        t: NT,
        selectedLanguage: dT
      } = (0, xT.G)(), yT = null === wT.unlockedAt;
      return (0, mT.jsxs)(YT.d, {
        level: 2,
        surface: yT ? "panel" : "card",
        className: rT()("AchievementRow", {
          Locked: yT
        }),
        children: [(0, mT.jsx)(GT.d, {
          className: "AchievementRowIcon",
          scope: wT.scope,
          id: wT.id,
          locked: yT
        }), (0, mT.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, mT.jsx)("span", {
            className: "AchievementRowTitle",
            children: wT.title
          }), (0, mT.jsx)("span", {
            className: "AchievementRowDescription",
            children: wT.description
          }), (0, mT.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [wT.progress && (0, mT.jsx)(oT.e, {
              value: wT.progress.value,
              target: wT.progress.target
            }), null !== wT.unlockedAt && (0, mT.jsx)("span", {
              children: NT("achievements:unlockedOn", {
                date: (0, VT.c)(dT.code, wT.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  42315: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => GT,
      h: () => YT
    });
    var dT = NT(4260),
      yT = NT(1414),
      rT = NT(40056),
      xT = NT(1513);

    function YT(TT) {
      return `AchievementDifficulty-${TT}`
    }

    function GT(TT) {
      let {
        difficulty: wT,
        labelShown: NT = !0
      } = TT;
      const {
        t: GT
      } = (0, yT.G)(), oT = dT.f.indexOf(wT) + 1;
      return (0, xT.jsxs)("span", {
        className: `AchievementDifficultyPips ${YT(wT)}`,
        children: [(0, xT.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: dT.f.map(((TT, wT) => (0, xT.jsx)("span", {
            className: wT < oT ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, TT)))
        }), (0, xT.jsx)("span", {
          className: NT ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, rT.l)(GT, wT)
        })]
      })
    }
  },
  40041: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => ST
    });
    var dT = NT(78),
      yT = NT(1318),
      rT = NT.n(yT),
      xT = NT(40043),
      YT = NT(4253),
      GT = NT(4260);
    const oT = new Map([
      [GT.cb, () => NT.e(334).then((() => NT(53022))).then((TT => TT.default))]
    ]);
    var VT = NT(1763),
      hT = NT(1513);
    const mT = new Map;

    function WT(TT) {
      var wT;
      const [NT, yT] = (0, dT.useState)(null);
      return (0, dT.useEffect)((() => {
        if (null === TT || mT.has(TT) || ! function(TT) {
            return oT.has(TT)
          }(TT)) return;
        let wT = !0;
        return async function(TT) {
          const wT = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oT).get(TT);
          return wT ? wT().catch((wT => (console.error(`Failed to load achievement art for ${TT}`, wT), null))) : null
        }(TT).then((NT => {
          null !== NT && (mT.set(TT, NT), wT && yT({
            scope: TT,
            art: NT
          }))
        })), () => {
          wT = !1
        }
      }), [TT]), null === TT ? null : (null === NT || void 0 === NT ? void 0 : NT.scope) === TT ? NT.art : null !== (wT = mT.get(TT)) && void 0 !== wT ? wT : null
    }
    const BT = 128;
    let FT = 0;

    function RT(TT) {
      let {
        src: wT,
        silhouette: NT
      } = TT;
      const [yT] = (0, dT.useState)((() => FT++)), [rT, xT] = (0, dT.useState)(!1);
      if (rT) return null;
      const YT = `AchievementArtOutline${yT}${NT?"Silhouette":""}`;
      return (0, hT.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, hT.jsxs)("filter", {
          id: YT,
          colorInterpolationFilters: "sRGB",
          children: [(0, hT.jsx)("feComponentTransfer", {
            in: NT ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, hT.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, hT.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), NT ? (0, hT.jsxs)(hT.Fragment, {
            children: [(0, hT.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, hT.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, hT.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, hT.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, hT.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, YT), (0, hT.jsx)("image", {
          href: wT,
          width: BT,
          height: BT,
          filter: `url(#${YT})`,
          onError: () => {
            xT(!0)
          }
        })]
      })
    }
    const ST = (0, dT.memo)((function(TT) {
      let {
        scope: wT,
        id: NT,
        locked: dT,
        hidden: yT = !1,
        lockBadge: GT = !0,
        className: oT
      } = TT;
      const mT = WT(yT ? null : wT),
        BT = mT && Object.hasOwn(mT, NT) ? mT[NT] : null,
        FT = yT ? null : function(TT, wT) {
          var NT, dT;
          return null !== (NT = null === (dT = xT.f.getDefinition((0, YT.f)(TT, wT))) || void 0 === dT ? void 0 : dT.category) && void 0 !== NT ? NT : null
        }(wT, NT);
      return (0, hT.jsxs)("span", {
        className: rT()("AchievementIcon", FT && `AchievementTile-${FT}`, oT, {
          AchievementIconLocked: dT
        }),
        "aria-hidden": "true",
        children: [(0, hT.jsxs)("span", {
          className: "AchievementIconFace",
          children: [yT && (0, hT.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== BT && (0, hT.jsx)(RT, {
            src: BT,
            silhouette: dT
          }, BT)]
        }), dT && GT && (0, hT.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, hT.jsx)(VT.d, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42333: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(1414),
      xT = NT(1513);

    function YT(TT) {
      let {
        value: wT,
        target: NT,
        compact: dT = !1
      } = TT;
      const {
        t: YT,
        selectedLanguage: GT
      } = (0, rT.G)(), oT = YT("achievements:progress", {
        value: wT.toLocaleString(GT.code),
        target: NT.toLocaleString(GT.code)
      });
      return (0, xT.jsxs)("div", {
        className: yT()("AchievementProgress", {
          Compact: dT
        }),
        children: [(0, xT.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": NT,
          "aria-valuenow": wT,
          "aria-valuetext": oT,
          children: (0, xT.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*wT/NT)}%`
            }
          })
        }), (0, xT.jsx)("span", {
          className: "AchievementProgressLabel",
          children: oT
        })]
      })
    }
  },
  53342: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => zT
    });
    var dT = NT(78),
      yT = NT(425),
      rT = NT(26),
      xT = NT(42247),
      YT = NT(2051),
      GT = NT(42255);

    function oT(TT) {
      switch (TT.kind) {
        case "unlock":
          return [TT.event.key];
        case "moreUnlocks":
          return TT.events.map((TT => TT.key));
        case "backfill":
          return TT.backfill.keys;
        case "claimed":
          return TT.claimed.keys
      }
    }

    function VT(TT, wT) {
      return "moreUnlocks" === TT.kind && "moreUnlocks" === wT.kind ? {
        kind: "moreUnlocks",
        events: [...TT.events, ...wT.events]
      } : "claimed" === TT.kind && "claimed" === wT.kind ? {
        kind: "claimed",
        claimed: (0, GT.e)(TT.claimed, wT.claimed)
      } : null
    }
    var hT = NT(2066),
      mT = (NT(40036), NT(1318)),
      WT = NT.n(mT),
      BT = NT(147),
      FT = NT(4253),
      RT = NT(40043),
      ST = NT(4260),
      AT = NT(1414),
      DT = NT(2874),
      MT = NT(2881),
      uT = NT(42285),
      fT = NT(42371),
      kT = NT(42348),
      XT = NT(40041),
      UT = NT(42315),
      lT = NT(40056),
      bT = NT(42356),
      gT = NT(3859),
      eT = NT(1513);

    function LT(TT, wT) {
      var NT;
      const dT = null !== (NT = (0, BT.b)(wT.companions, TT)) && void 0 !== NT ? NT : null,
        yT = (0, bT.d)(wT, TT);
      if (yT) {
        const {
          scope: wT,
          id: NT,
          title: rT,
          description: xT,
          gameName: YT
        } = yT;
        return {
          key: TT,
          scope: wT,
          id: NT,
          title: rT,
          description: xT,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: YT,
          companion: dT
        }
      }
      const rT = (0, FT.l)(TT),
        xT = RT.f.getDefinition(TT);
      return rT && xT ? {
        key: TT,
        scope: rT.scope,
        id: rT.name,
        title: xT.title,
        description: xT.description,
        difficulty: (0, ST.I)(xT),
        claimXp: (0, ST.Y)(xT),
        reward: RT.f.getReward(TT),
        creatorGameName: null,
        companion: dT
      } : (console.warn(`No achievement ${TT} to announce`), null)
    }

    function ET(TT) {
      return TT.reduce(((TT, wT) => ST.f.indexOf(wT.difficulty) > ST.f.indexOf(TT.difficulty) ? wT : TT))
    }

    function iT(TT) {
      return TT.filter((TT => null !== TT && "" !== TT)).join(" \xb7 ")
    }

    function cT(TT, wT, NT, dT, yT, rT) {
      const xT = dT.length.toLocaleString(wT);
      if ("claimed" === NT.kind) {
        const yT = iT((0, lT.H)(TT, wT, NT.claimed.xp, NT.claimed.rewards)),
          rT = "" === yT ? null : yT;
        return 1 === dT.length ? {
          name: dT[0].title,
          happened: TT("achievements:toastClaimedOne"),
          gains: rT,
          description: null
        } : {
          name: TT("achievements:toastClaimedMany", {
            count: xT
          }),
          happened: null,
          gains: rT,
          description: null
        }
      }
      const YT = function(TT, wT, NT, dT) {
          const yT = NT.filter((TT => dT.unclaimed.includes(TT.key)));
          let rT = 0;
          for (const GT of yT) rT += GT.claimXp;
          const xT = TT => dT.rewardScopes.includes(TT.scope),
            [YT] = yT;
          if (1 === yT.length && YT.reward && !xT(YT)) return (0, lT.K)(TT, wT, rT, [YT.reward], YT.scope);
          const oT = (0, GT.g)(yT.map((TT => xT(TT) ? TT.reward : null)));
          return (0, lT.K)(TT, wT, rT, oT, null)
        }(TT, wT, dT, yT),
        oT = rT && null !== YT ? TT("achievements:toastToClaim", {
          what: YT
        }) : YT;
      if ("backfill" === NT.kind) return {
        name: (0, lT.F)(TT, wT, NT.backfill.scope, NT.backfill.keys),
        happened: null,
        gains: oT,
        description: null
      };
      if ("unlock" === NT.kind || 1 === dT.length) {
        const [wT] = dT;
        if (null !== wT.creatorGameName) return {
          name: wT.title,
          happened: (0, eT.jsxs)(eT.Fragment, {
            children: [(0, eT.jsx)(kT.i, {}), iT([TT("achievements:toastCreator"), wT.creatorGameName])]
          }),
          gains: null,
          description: wT.description
        };
        const NT = null === wT.companion ? TT("achievements:toastUnlocked") : TT("achievements:toastUnlockedWith", {
          name: wT.companion
        });
        return {
          name: wT.title,
          happened: (0, eT.jsxs)(eT.Fragment, {
            children: [(0, eT.jsx)(UT.e, {
              difficulty: wT.difficulty,
              labelShown: !1
            }), NT]
          }),
          gains: oT,
          description: `${(0,lT.u)(TT,wT.scope)} \xb7 ${wT.description}`
        }
      }
      return {
        name: TT("achievements:toastMoreUnlocked", {
          count: xT
        }),
        happened: null,
        gains: oT,
        description: null
      }
    }

    function KT(TT, wT) {
      return "claimed" !== TT.kind && oT(TT).some((TT => wT.claimable.includes(TT)))
    }

    function jT(TT) {
      const wT = function(TT, wT) {
        const NT = oT(TT).flatMap((TT => {
          var NT;
          return wT.claimable.includes(TT) && null !== (NT = LT(TT, wT)) && void 0 !== NT ? NT : []
        }));
        return NT.length > 0 ? ET(NT).key : null
      }(TT, xT.achievementClientState.getSnapshot());
      null !== wT && (0, fT.i)(wT), rT.b.set({
        openEverythingMenuName: yT.q
      })
    }
    var PT = NT(4242);
    (0, hT.i)({
      View: function(TT) {
        let {
          toastKey: wT,
          card: NT,
          showKeys: yT,
          hide: rT
        } = TT;
        const {
          t: xT,
          selectedLanguage: GT
        } = (0, AT.G)(), VT = (0, uT.f)(), hT = KT(NT, VT);
        (0, dT.useEffect)((() => {
          yT && hT && YT.f.noteActionShown(wT, MT.K)
        }), [wT, NT, yT, hT]);
        const mT = oT(NT).flatMap((TT => {
          var wT;
          return null !== (wT = LT(TT, VT)) && void 0 !== wT ? wT : []
        }));
        if (0 === mT.length) return null;
        const BT = ET(mT),
          {
            name: FT,
            happened: RT,
            gains: ST,
            description: fT
          } = cT(xT, GT.code, NT, mT, VT, hT);
        return (0, eT.jsxs)(gT.b, {
          className: WT()("NotificationToastNamed AchievementNotificationToast", (0, UT.h)(BT.difficulty)),
          children: [(0, eT.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, eT.jsx)(XT.d, {
              className: "AchievementNotificationToastIcon",
              scope: BT.scope,
              id: BT.id,
              locked: !1
            })
          }), (0, eT.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== fT && void 0 !== fT ? fT : void 0,
            children: [(0, eT.jsx)("div", {
              className: "NotificationToastName",
              children: FT
            }), [RT, ST].map(((TT, wT) => TT && (0, eT.jsx)("div", {
              className: "NotificationToastStatus",
              children: (0, eT.jsx)("span", {
                children: TT
              })
            }, wT)))]
          }), (0, eT.jsx)(DT.e, {
            action: hT ? {
              label: xT("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                jT(NT), rT()
              }
            } : null,
            showKeys: yT,
            hide: rT
          })]
        })
      },
      isClaimable: TT => KT(TT, xT.achievementClientState.getSnapshot()),
      show: jT
    });
    const qT = new class {
      constructor(TT) {
        this.options = TT, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(TT) {
        const wT = [TT.onUnlock((TT => {
          this.push(TT)
        })), TT.onBackfill((TT => {
          this.pushBackfill(TT)
        })), TT.onClaimed((TT => {
          this.pushClaimed(TT)
        })), TT.subscribe((() => {
          !0 === TT.getSnapshot().hidden && this.clear()
        })), YT.f.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const TT of wT) TT();
          this.clear()
        }
      }
      setHeld(TT) {
        this.isHeld = TT, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((TT => "claimed" === TT.kind)), YT.f.hideAchievements((TT => "claimed" !== TT.kind))
      }
      push(TT) {
        this.pending.push(TT), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(TT) {
        !this.options.isAchievementsMenuOpen() && TT.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: TT
        })
      }
      pushClaimed(TT) {
        TT.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: TT
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], YT.f.hideAchievements((() => !0))
      }
      flush() {
        const TT = this.pending.filter((TT => {
          var wT, NT, dT;
          return this.options.isAnnounceable(TT.key) && (null === (wT = null === (NT = (dT = this.options).announcesUnlock) || void 0 === NT ? void 0 : NT.call(dT, TT.key)) || void 0 === wT || wT)
        }));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const wT of TT) {
            const TT = this.getCards(),
              NT = TT.filter((TT => "unlock" === TT.kind)).length < 3 && !TT.some((TT => "moreUnlocks" === TT.kind));
            this.enqueue(NT ? {
              kind: "unlock",
              event: wT
            } : {
              kind: "moreUnlocks",
              events: [wT]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return YT.f.getToasts().flatMap((TT => "achievement" === TT.kind ? [TT.card] : []))
      }
      enqueue(TT) {
        for (const [wT, NT] of this.waiting.entries()) {
          const dT = VT(NT, TT);
          if (dT) return void(this.waiting[wT] = dT)
        }
        this.waiting.push(TT), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((TT => !YT.f.joinAchievement((wT => VT(wT, TT))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && YT.f.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [TT, ...wT] = this.waiting;
            this.waiting = wT, YT.f.showAchievement("moreUnlocks" === TT.kind && 1 === TT.events.length ? {
              kind: "unlock",
              event: TT.events[0]
            } : TT)
          }
      }
    }({
      isAchievementsMenuOpen: () => rT.b.get("openEverythingMenuName") === yT.q,
      isAnnounceable: TT => null !== LT(TT, xT.achievementClientState.getSnapshot()),
      announcesUnlock: PT.g,
      getShownLimit: () => rT.b.get("isTouchScreen") ? 2 : 3
    });

    function zT() {
      const {
        openEverythingMenuName: TT,
        loadingOverlayVisible: wT
      } = (0, rT.i)(["openEverythingMenuName", "loadingOverlayVisible"]), NT = TT === yT.q;
      return (0, dT.useEffect)((() => {
        qT.setHeld(wT || NT)
      }), [wT, NT]), (0, dT.useEffect)((() => qT.attach(xT.achievementClientState)), []), (0, dT.useEffect)((() => {
        NT && qT.achievementsMenuOpened()
      }), [NT]), null
    }
  },
  42285: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => hT,
      f: () => oT,
      h: () => WT
    });
    var dT = NT(78),
      yT = NT(42247);

    function rT(TT) {
      let {
        achRarities: wT
      } = TT;
      return new Map(Object.entries(wT).map((TT => {
        let [wT, {
          achPercent: NT,
          achTier: dT
        }] = TT;
        return [wT, {
          percent: NT,
          tier: dT
        }]
      })))
    }
    var xT = NT(1876),
      YT = NT(1345),
      GT = NT(26);

    function oT() {
      const [TT, wT] = (0, dT.useState)((() => yT.achievementClientState.getSnapshot()));
      return (0, dT.useEffect)((() => (wT(yT.achievementClientState.getSnapshot()), yT.achievementClientState.subscribe((() => {
        wT(yT.achievementClientState.getSnapshot())
      })))), []), TT
    }
    const VT = new class {
      constructor(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = TT, this.now = wT, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
      load() {
        const TT = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && TT - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = TT, this.fetchRarities().then((TT => {
          this.mocked || this.set(rT(TT))
        }), (TT => {
          console.error("Failed to load achievement rarities", TT)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(TT) {
        this.mocked = !0, this.set(rT(TT))
      }
      set(TT) {
        this.rarities = TT;
        for (const wT of this.listeners) wT()
      }
    }((async () => xT.e.makeSocialApiRequest("/social/get-achievement-rarity", await YT.userContextManager.getCurrentUserContext())));

    function hT() {
      const [TT, wT] = (0, dT.useState)((() => VT.get()));
      return (0, dT.useEffect)((() => (VT.load(), wT(VT.get()), VT.subscribe((() => {
        wT(VT.get())
      })))), []), TT
    }
    const mT = (0, dT.createContext)(null);

    function WT() {
      const TT = (0, dT.useContext)(mT),
        {
          gameState: wT
        } = (0, GT.i)(["gameState"]),
        {
          hasRecord: NT
        } = oT();
      return null !== TT && void 0 !== TT ? TT : "inGame" === wT && NT
    }
  },
  40056: (TT, wT, NT) => {
    NT.d(wT, {
      B: () => FT,
      F: () => oT,
      H: () => mT,
      K: () => WT,
      N: () => hT,
      P: () => XT,
      c: () => MT,
      d: () => uT,
      e: () => GT,
      i: () => ST,
      l: () => BT,
      o: () => kT,
      q: () => AT,
      r: () => DT,
      u: () => xT,
      y: () => RT,
      z: () => fT
    });
    var dT = NT(4260),
      yT = NT(4253),
      rT = NT(4835);

    function xT(TT, wT) {
      return TT(`achievements:set_${wT}`)
    }
    const YT = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function GT(TT, wT, NT) {
      let yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const rT = TT(YT[wT], {
        game: xT(TT, NT),
        minutes: dT.n
      });
      return null === yT ? rT : TT("achievements:countsInWithMaxPerMinute", {
        where: rT,
        max: yT
      })
    }

    function oT(TT, wT, NT, rT) {
      const YT = rT.filter((TT => {
        var wT;
        return (null === (wT = (0, yT.l)(TT)) || void 0 === wT ? void 0 : wT.scope) === NT
      })).length;
      if (NT === dT.cb) return 1 === YT ? TT("achievements:toastBackfillAccountOne") : TT("achievements:toastBackfillAccountMany", {
        count: YT.toLocaleString(wT)
      });
      const GT = xT(TT, NT);
      return 1 === YT ? TT("achievements:toastBackfillOne", {
        game: GT
      }) : TT("achievements:toastBackfillMany", {
        count: YT.toLocaleString(wT),
        game: GT
      })
    }

    function VT(TT, wT, NT) {
      const dT = NT.amount.toLocaleString(wT);
      return 1 === NT.amount ? TT(`achievements:reward_${NT.currency}_one`, {
        count: dT
      }) : TT(`achievements:reward_${NT.currency}_many`, {
        count: dT
      })
    }

    function hT(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return NT <= 0 || null === (0, rT.e)(dT) ? null : TT("achievements:seasonPassXp", {
        xp: NT.toLocaleString(wT)
      })
    }

    function mT(TT, wT, NT, dT) {
      const yT = hT(TT, wT, NT),
        rT = null === yT ? [] : [yT];
      for (const xT of dT) rT.push(VT(TT, wT, xT));
      return rT
    }

    function WT(TT, wT, NT, dT, yT) {
      const rT = mT(TT, wT, NT, dT);
      if (0 === rT.length) return null;
      const YT = 1 === rT.length ? rT[0] : TT("achievements:claimAnd", {
        first: rT.slice(0, -1).join(", "),
        last: rT.at(-1)
      });
      return null === yT ? YT : TT("achievements:toastClaimIn", {
        what: YT,
        game: xT(TT, yT)
      })
    }

    function BT(TT, wT) {
      return TT(`achievements:difficulty_${wT}`)
    }

    function FT(TT, wT) {
      return wT.hidden ? TT("achievements:secretTitle") : wT.definition.title
    }

    function RT(TT, wT) {
      return TT("achievements:tier", {
        tier: `${wT.index}/${wT.count}`
      })
    }

    function ST(TT, wT) {
      return wT.hidden ? wT.definition.hint ? TT("achievements:secretHint", {
        hint: wT.definition.hint
      }) : "" : wT.definition.description
    }

    function AT(TT, wT) {
      return null !== wT.unlockedAt || wT.hidden || null === wT.progressLimit ? null : TT(`achievements:progressLimit_${wT.progressLimit}`)
    }

    function DT(TT, wT, NT) {
      const dT = TT(`achievements:rarity_${NT.tier}`);
      if (NT.percent > 0 && NT.percent < .1) return TT("achievements:rarityUnderTenth", {
        tier: dT
      });
      const yT = NT.percent < 1 ? 1 : 0;
      return TT("achievements:rarityLine", {
        tier: dT,
        percent: (Math.floor(NT.percent * 10 ** yT) / 10 ** yT).toLocaleString(wT, {
          maximumFractionDigits: yT
        })
      })
    }

    function MT(TT, wT) {
      return new Date(1e3 * wT).toLocaleDateString(TT, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function uT(TT, wT) {
      return new Date(wT).toLocaleDateString(TT, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function fT(TT, wT, NT) {
      return TT(`achievements:timeLeft_${NT.unit}`, {
        count: NT.count.toLocaleString(wT)
      })
    }

    function kT(TT, wT, NT) {
      return TT("achievements:endsIn", {
        time: fT(TT, wT, NT)
      })
    }

    function XT(TT, wT, NT) {
      return TT("achievements:levelProgress", {
        value: NT.xpIntoLevel.toLocaleString(wT),
        target: NT.xpForNextLevel.toLocaleString(wT),
        next: (NT.level + 1).toLocaleString(wT)
      })
    }
  },
  40036: (TT, wT, NT) => {
    const dT = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, NT(1414).d)(dT)
  },
  42371: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => YT,
      g: () => xT,
      i: () => rT
    });
    const dT = 5e3;
    let yT = null;

    function rT(TT) {
      yT = {
        key: TT,
        atMs: performance.now()
      }
    }

    function xT() {
      return yT && performance.now() - yT.atMs < dT ? yT.key : null
    }

    function YT() {
      yT = null
    }
  },
  42356: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT,
      h: () => rT
    });
    var dT = NT(4253);

    function yT(TT, wT) {
      let NT = 0;
      for (const rT in TT.unlocks) {
        var yT;
        (null === (yT = (0, dT.l)(rT)) || void 0 === yT ? void 0 : yT.scope) === wT && NT++
      }
      return NT
    }

    function rT(TT) {
      const {
        creatorSet: wT
      } = TT, NT = [];
      if (wT) {
        const {
          scope: rT,
          name: xT
        } = wT.game, YT = wT.achievements.map((wT => {
          const NT = (0, dT.f)(rT, wT.id),
            yT = Object.hasOwn(TT.unlocks, NT) ? TT.unlocks[NT] : null,
            xT = Object.hasOwn(TT.counters, NT) ? TT.counters[NT] : 0;
          return {
            key: NT,
            scope: rT,
            id: wT.id,
            title: wT.title,
            description: wT.description,
            unlockedAt: yT,
            progress: null === yT && void 0 !== wT.target ? {
              value: Math.min(xT, wT.target),
              target: wT.target
            } : null
          }
        }));
        NT.push({
          scope: rT,
          name: xT,
          current: !0,
          unlocked: yT(TT, rT),
          total: YT.length,
          achievements: [...YT.filter((TT => null !== TT.unlockedAt)), ...YT.filter((TT => null === TT.unlockedAt))]
        })
      }
      for (const dT of TT.creatorGames) dT.scope !== (null === wT || void 0 === wT ? void 0 : wT.game.scope) && NT.push({
        scope: dT.scope,
        name: dT.name,
        current: !1,
        unlocked: yT(TT, dT.scope),
        total: null,
        achievements: []
      });
      return NT
    }

    function xT(TT, wT) {
      const NT = (0, dT.l)(wT);
      if (!NT || !(0, dT.h)(NT.scope)) return null;
      const [yT] = rT(TT), xT = null !== yT && void 0 !== yT && yT.current && yT.scope === NT.scope ? yT.achievements.find((TT => TT.key === wT)) : void 0;
      return xT ? {
        ...xT,
        gameName: yT.name
      } : null
    }
  },
  37467: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => dT
    });
    const dT = 10
  },
  42354: () => {}
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);