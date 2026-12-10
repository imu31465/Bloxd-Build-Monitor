export const id = 261;
export const ids = [259, 261];
export const modules = {
  45734: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => LN,
      e: () => rN
    });
    eN(45739);
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(1441),
      uN = eN(40221),
      KN = eN(45717),
      HN = eN(40242),
      FN = eN(45741),
      fN = eN(1521);

    function rN() {
      const {
        t: NN
      } = (0, VN.D)();
      return (0, fN.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: NN("achievements:unverifiedHint"),
        children: NN("achievements:unverified")
      })
    }

    function dN(NN) {
      let {
        snapshot: nN
      } = NN;
      const {
        t: eN,
        selectedLanguage: tN
      } = (0, VN.D)(), uN = tN.code, KN = (0, FN.f)(nN);
      return (0, fN.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, fN.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === KN.length ? eN("achievements:creatorGamesEmpty") : eN("achievements:creatorGamesNotice")
        }), KN.map((NN => (0, fN.jsxs)("section", {
          className: ON()("AchievementCreatorGame", {
            Current: NN.current
          }),
          children: [(0, fN.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, fN.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: NN.name
            }), (0, fN.jsx)(rN, {}), (0, fN.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === NN.total ? eN("achievements:creatorUnlockedCount", {
                count: NN.unlocked.toLocaleString(uN)
              }) : eN("achievements:unlockedCount", {
                unlocked: NN.unlocked.toLocaleString(uN),
                total: NN.total.toLocaleString(uN)
              })
            })]
          }), NN.achievements.map((NN => (0, fN.jsx)(BN, {
            view: NN
          }, NN.key)))]
        }, NN.scope)))]
      })
    }

    function LN(NN) {
      let {
        snapshot: nN
      } = NN;
      const {
        t: eN
      } = (0, VN.D)();
      return 0 === (0, FN.f)(nN).length ? null : (0, fN.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, fN.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: eN("achievements:creatorGames")
        }), (0, fN.jsx)(dN, {
          snapshot: nN
        })]
      })
    }

    function BN(NN) {
      let {
        view: nN
      } = NN;
      const {
        t: eN,
        selectedLanguage: tN
      } = (0, VN.D)(), FN = null === nN.unlockedAt;
      return (0, fN.jsxs)("div", {
        className: ON()("AchievementRow", {
          Locked: FN
        }),
        children: [(0, fN.jsx)(uN.d, {
          className: "AchievementRowIcon",
          scope: nN.scope,
          id: nN.id,
          locked: FN
        }), (0, fN.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, fN.jsx)("span", {
            className: "AchievementRowTitle",
            children: nN.title
          }), (0, fN.jsx)("span", {
            className: "AchievementRowDescription",
            children: nN.description
          }), (0, fN.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [nN.progress && (0, fN.jsx)(KN.d, {
              value: nN.progress.value,
              target: nN.progress.target
            }), null !== nN.unlockedAt && (0, fN.jsx)("span", {
              children: eN("achievements:unlockedOn", {
                date: (0, HN.d)(tN.code, nN.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45697: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => HN,
      h: () => KN
    });
    var tN = eN(4183),
      ON = eN(1441),
      VN = eN(40242),
      uN = eN(1521);

    function KN(NN) {
      return `AchievementDifficulty-${NN}`
    }

    function HN(NN) {
      let {
        difficulty: nN,
        labelShown: eN = !0
      } = NN;
      const {
        t: HN
      } = (0, ON.D)(), FN = tN.e.indexOf(nN) + 1;
      return (0, uN.jsxs)("span", {
        className: `AchievementDifficultyPips ${KN(nN)}`,
        children: [(0, uN.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: tN.e.map(((NN, nN) => (0, uN.jsx)("span", {
            className: nN < FN ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, NN)))
        }), (0, uN.jsx)("span", {
          className: eN ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, VN.l)(HN, nN)
        })]
      })
    }
  },
  40221: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => hN
    });
    var tN = eN(77),
      ON = eN(1354),
      VN = eN.n(ON),
      uN = eN(40229),
      KN = eN(4177),
      HN = eN(4183);
    const FN = new Map([
      [HN.bb, () => eN.e(355).then((() => eN(55363))).then((NN => NN.default))]
    ]);
    var fN = eN(1709),
      rN = eN(1521);
    const dN = new Map;

    function LN(NN) {
      var nN;
      const [eN, ON] = (0, tN.useState)(null);
      return (0, tN.useEffect)((() => {
        if (null === NN || dN.has(NN) || ! function(NN) {
            return FN.has(NN)
          }(NN)) return;
        let nN = !0;
        return async function(NN) {
          const nN = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FN).get(NN);
          return nN ? nN().catch((nN => (console.error(`Failed to load achievement art for ${NN}`, nN), null))) : null
        }(NN).then((eN => {
          null !== eN && (dN.set(NN, eN), nN && ON({
            scope: NN,
            art: eN
          }))
        })), () => {
          nN = !1
        }
      }), [NN]), null === NN ? null : (null === eN || void 0 === eN ? void 0 : eN.scope) === NN ? eN.art : null !== (nN = dN.get(NN)) && void 0 !== nN ? nN : null
    }
    const BN = 128;
    let jN = 0;

    function TN(NN) {
      let {
        src: nN,
        silhouette: eN
      } = NN;
      const [ON] = (0, tN.useState)((() => jN++)), [VN, uN] = (0, tN.useState)(!1);
      if (VN) return null;
      const KN = `AchievementArtOutline${ON}${eN?"Silhouette":""}`;
      return (0, rN.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, rN.jsxs)("filter", {
          id: KN,
          colorInterpolationFilters: "sRGB",
          children: [(0, rN.jsx)("feComponentTransfer", {
            in: eN ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, rN.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, rN.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), eN ? (0, rN.jsxs)(rN.Fragment, {
            children: [(0, rN.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, rN.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, rN.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, rN.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, rN.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, KN), (0, rN.jsx)("image", {
          href: nN,
          width: BN,
          height: BN,
          filter: `url(#${KN})`,
          onError: () => {
            uN(!0)
          }
        })]
      })
    }
    const hN = (0, tN.memo)((function(NN) {
      let {
        scope: nN,
        id: eN,
        locked: tN,
        hidden: ON = !1,
        lockBadge: HN = !0,
        className: FN
      } = NN;
      const dN = LN(ON ? null : nN),
        BN = dN && Object.hasOwn(dN, eN) ? dN[eN] : null,
        jN = ON ? null : function(NN, nN) {
          var eN, tN;
          return null !== (eN = null === (tN = uN.c.getDefinition((0, KN.h)(NN, nN))) || void 0 === tN ? void 0 : tN.category) && void 0 !== eN ? eN : null
        }(nN, eN);
      return (0, rN.jsxs)("span", {
        className: VN()("AchievementIcon", jN && `AchievementTile-${jN}`, FN, {
          AchievementIconLocked: tN
        }),
        "aria-hidden": "true",
        children: [(0, rN.jsxs)("span", {
          className: "AchievementIconFace",
          children: [ON && (0, rN.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== BN && (0, rN.jsx)(TN, {
            src: BN,
            silhouette: tN
          }, BN)]
        }), tN && HN && (0, rN.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, rN.jsx)(fN.d, {
            name: "lock"
          })
        })]
      })
    }))
  },
  45717: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => KN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(1441),
      uN = eN(1521);

    function KN(NN) {
      let {
        value: nN,
        target: eN,
        compact: tN = !1
      } = NN;
      const {
        t: KN,
        selectedLanguage: HN
      } = (0, VN.D)(), FN = KN("achievements:progress", {
        value: nN.toLocaleString(HN.code),
        target: eN.toLocaleString(HN.code)
      });
      return (0, uN.jsxs)("div", {
        className: ON()("AchievementProgress", {
          Compact: tN
        }),
        children: [(0, uN.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": eN,
          "aria-valuenow": nN,
          "aria-valuetext": FN,
          children: (0, uN.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*nN/eN)}%`
            }
          })
        }), (0, uN.jsx)("span", {
          className: "AchievementProgressLabel",
          children: FN
        })]
      })
    }
  },
  57389: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => IN
    });
    var tN = eN(77),
      ON = eN(435),
      VN = eN(21),
      uN = eN(45633),
      KN = eN(2017),
      HN = eN(45641);

    function FN(NN) {
      switch (NN.kind) {
        case "unlock":
          return [NN.event.key];
        case "moreUnlocks":
          return NN.events.map((NN => NN.key));
        case "backfill":
          return NN.backfill.keys;
        case "claimed":
          return NN.claimed.keys
      }
    }

    function fN(NN, nN) {
      return "moreUnlocks" === NN.kind && "moreUnlocks" === nN.kind ? {
        kind: "moreUnlocks",
        events: [...NN.events, ...nN.events]
      } : "claimed" === NN.kind && "claimed" === nN.kind ? {
        kind: "claimed",
        claimed: (0, HN.d)(NN.claimed, nN.claimed)
      } : null
    }
    var rN = eN(2035),
      dN = (eN(40208), eN(1354)),
      LN = eN.n(dN),
      BN = eN(145),
      jN = eN(4177),
      TN = eN(40229),
      hN = eN(4183),
      RN = eN(1441),
      XN = eN(2805),
      YN = eN(2814),
      gN = eN(45674),
      JN = eN(45755),
      iN = eN(45734),
      wN = eN(40221),
      ZN = eN(45697),
      bN = eN(40242),
      GN = eN(45741),
      sN = eN(1521);

    function cN(NN, nN) {
      var eN;
      const tN = null !== (eN = (0, BN.c)(nN.companions, NN)) && void 0 !== eN ? eN : null,
        ON = (0, GN.d)(nN, NN);
      if (ON) {
        const {
          scope: nN,
          id: eN,
          title: VN,
          description: uN,
          gameName: KN
        } = ON;
        return {
          key: NN,
          scope: nN,
          id: eN,
          title: VN,
          description: uN,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: KN,
          companion: tN
        }
      }
      const VN = (0, jN.l)(NN),
        uN = TN.c.getDefinition(NN);
      return VN && uN ? {
        key: NN,
        scope: VN.scope,
        id: VN.name,
        title: uN.title,
        description: uN.description,
        difficulty: (0, hN.I)(uN),
        claimXp: (0, hN.$)(uN),
        reward: TN.c.getReward(NN),
        creatorGameName: null,
        companion: tN
      } : (console.warn(`No achievement ${NN} to announce`), null)
    }

    function oN(NN) {
      return NN.reduce(((NN, nN) => hN.e.indexOf(nN.difficulty) > hN.e.indexOf(NN.difficulty) ? nN : NN))
    }

    function yN(NN) {
      return NN.filter((NN => null !== NN && "" !== NN)).join(" \xb7 ")
    }

    function CN(NN, nN, eN, tN, ON, VN) {
      const uN = tN.length.toLocaleString(nN);
      if ("claimed" === eN.kind) {
        const ON = yN((0, bN.L)(NN, nN, eN.claimed.xp, eN.claimed.rewards)),
          VN = "" === ON ? null : ON;
        return 1 === tN.length ? {
          name: tN[0].title,
          happened: NN("achievements:toastClaimedOne"),
          gains: VN,
          description: null
        } : {
          name: NN("achievements:toastClaimedMany", {
            count: uN
          }),
          happened: null,
          gains: VN,
          description: null
        }
      }
      const KN = function(NN, nN, eN, tN) {
          const ON = eN.filter((NN => tN.unclaimed.includes(NN.key)));
          let VN = 0;
          for (const HN of ON) VN += HN.claimXp;
          const uN = NN => tN.rewardScopes.includes(NN.scope),
            [KN] = ON;
          if (1 === ON.length && KN.reward && !uN(KN)) return (0, bN.P)(NN, nN, VN, [KN.reward], KN.scope);
          const FN = (0, HN.g)(ON.map((NN => uN(NN) ? NN.reward : null)));
          return (0, bN.P)(NN, nN, VN, FN, null)
        }(NN, nN, tN, ON),
        FN = VN && null !== KN ? NN("achievements:toastToClaim", {
          what: KN
        }) : KN;
      if ("backfill" === eN.kind) return {
        name: (0, bN.H)(NN, nN, eN.backfill.scope, eN.backfill.keys),
        happened: null,
        gains: FN,
        description: null
      };
      if ("unlock" === eN.kind || 1 === tN.length) {
        const [nN] = tN;
        if (null !== nN.creatorGameName) return {
          name: nN.title,
          happened: (0, sN.jsxs)(sN.Fragment, {
            children: [(0, sN.jsx)(iN.e, {}), yN([NN("achievements:toastCreator"), nN.creatorGameName])]
          }),
          gains: null,
          description: nN.description
        };
        const eN = null === nN.companion ? NN("achievements:toastUnlocked") : NN("achievements:toastUnlockedWith", {
          name: nN.companion
        });
        return {
          name: nN.title,
          happened: (0, sN.jsxs)(sN.Fragment, {
            children: [(0, sN.jsx)(ZN.d, {
              difficulty: nN.difficulty,
              labelShown: !1
            }), eN]
          }),
          gains: FN,
          description: `${(0,bN.w)(NN,nN.scope)} \xb7 ${nN.description}`
        }
      }
      return {
        name: NN("achievements:toastMoreUnlocked", {
          count: uN
        }),
        happened: null,
        gains: FN,
        description: null
      }
    }

    function MN(NN, nN) {
      return "claimed" !== NN.kind && FN(NN).some((NN => nN.claimable.includes(NN)))
    }

    function DN(NN) {
      const nN = function(NN, nN) {
        const eN = FN(NN).flatMap((NN => {
          var eN;
          return nN.claimable.includes(NN) && null !== (eN = cN(NN, nN)) && void 0 !== eN ? eN : []
        }));
        return eN.length > 0 ? oN(eN).key : null
      }(NN, uN.achievementClientState.getSnapshot());
      null !== nN && (0, JN.h)(nN), VN.d.set({
        openEverythingMenuName: ON.w
      })
    }
    var pN = eN(4169);
    (0, rN.j)({
      View: function(NN) {
        let {
          toastKey: nN,
          card: eN,
          showKeys: ON,
          hide: VN
        } = NN;
        const {
          t: uN,
          selectedLanguage: HN
        } = (0, RN.D)(), fN = (0, gN.e)(), rN = MN(eN, fN);
        (0, tN.useEffect)((() => {
          ON && rN && KN.i.noteActionShown(nN, YN.H)
        }), [nN, eN, ON, rN]);
        const dN = FN(eN).flatMap((NN => {
          var nN;
          return null !== (nN = cN(NN, fN)) && void 0 !== nN ? nN : []
        }));
        if (0 === dN.length) return null;
        const BN = oN(dN),
          {
            name: jN,
            happened: TN,
            gains: hN,
            description: JN
          } = CN(uN, HN.code, eN, dN, fN, rN);
        return (0, sN.jsxs)("div", {
          className: LN()("NotificationToast NotificationToastNamed AchievementNotificationToast", (0, ZN.h)(BN.difficulty)),
          children: [(0, sN.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, sN.jsx)(wN.d, {
              className: "AchievementNotificationToastIcon",
              scope: BN.scope,
              id: BN.id,
              locked: !1
            })
          }), (0, sN.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== JN && void 0 !== JN ? JN : void 0,
            children: [(0, sN.jsx)("div", {
              className: "NotificationToastName",
              children: jN
            }), [TN, hN].map(((NN, nN) => NN && (0, sN.jsx)("div", {
              className: "NotificationToastStatus",
              children: (0, sN.jsx)("span", {
                children: NN
              })
            }, nN)))]
          }), (0, sN.jsx)(XN.b, {
            action: rN ? {
              label: uN("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                DN(eN), VN()
              }
            } : null,
            showKeys: ON,
            hide: VN
          })]
        })
      },
      isClaimable: NN => MN(NN, uN.achievementClientState.getSnapshot()),
      show: DN
    });
    const vN = new class {
      constructor(NN) {
        this.options = NN, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(NN) {
        const nN = [NN.onUnlock((NN => {
          this.push(NN)
        })), NN.onBackfill((NN => {
          this.pushBackfill(NN)
        })), NN.onClaimed((NN => {
          this.pushClaimed(NN)
        })), NN.subscribe((() => {
          !0 === NN.getSnapshot().hidden && this.clear()
        })), KN.i.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const NN of nN) NN();
          this.clear()
        }
      }
      setHeld(NN) {
        this.isHeld = NN, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((NN => "claimed" === NN.kind)), KN.i.hideAchievements((NN => "claimed" !== NN.kind))
      }
      push(NN) {
        this.pending.push(NN), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(NN) {
        !this.options.isAchievementsMenuOpen() && NN.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: NN
        })
      }
      pushClaimed(NN) {
        NN.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: NN
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], KN.i.hideAchievements((() => !0))
      }
      flush() {
        const NN = this.pending.filter((NN => {
          var nN, eN, tN;
          return this.options.isAnnounceable(NN.key) && (null === (nN = null === (eN = (tN = this.options).announcesUnlock) || void 0 === eN ? void 0 : eN.call(tN, NN.key)) || void 0 === nN || nN)
        }));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const nN of NN) {
            const NN = this.getCards(),
              eN = NN.filter((NN => "unlock" === NN.kind)).length < 3 && !NN.some((NN => "moreUnlocks" === NN.kind));
            this.enqueue(eN ? {
              kind: "unlock",
              event: nN
            } : {
              kind: "moreUnlocks",
              events: [nN]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return KN.i.getToasts().flatMap((NN => "achievement" === NN.kind ? [NN.card] : []))
      }
      enqueue(NN) {
        for (const [nN, eN] of this.waiting.entries()) {
          const tN = fN(eN, NN);
          if (tN) return void(this.waiting[nN] = tN)
        }
        this.waiting.push(NN), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((NN => !KN.i.joinAchievement((nN => fN(nN, NN))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && KN.i.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [NN, ...nN] = this.waiting;
            this.waiting = nN, KN.i.showAchievement("moreUnlocks" === NN.kind && 1 === NN.events.length ? {
              kind: "unlock",
              event: NN.events[0]
            } : NN)
          }
      }
    }({
      isAchievementsMenuOpen: () => VN.d.get("openEverythingMenuName") === ON.w,
      isAnnounceable: NN => null !== cN(NN, uN.achievementClientState.getSnapshot()),
      announcesUnlock: pN.h,
      getShownLimit: () => VN.d.get("isTouchScreen") ? 2 : 3
    });

    function IN() {
      const {
        openEverythingMenuName: NN,
        loadingOverlayVisible: nN
      } = (0, VN.s)(["openEverythingMenuName", "loadingOverlayVisible"]), eN = NN === ON.w;
      return (0, tN.useEffect)((() => {
        vN.setHeld(nN || eN)
      }), [nN, eN]), (0, tN.useEffect)((() => vN.attach(uN.achievementClientState)), []), (0, tN.useEffect)((() => {
        eN && vN.achievementsMenuOpened()
      }), [eN]), null
    }
  },
  45674: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => rN,
      e: () => FN,
      h: () => LN
    });
    var tN = eN(77),
      ON = eN(45633);

    function VN(NN) {
      let {
        achRarities: nN
      } = NN;
      return new Map(Object.entries(nN).map((NN => {
        let [nN, {
          achPercent: eN,
          achTier: tN
        }] = NN;
        return [nN, {
          percent: eN,
          tier: tN
        }]
      })))
    }
    var uN = eN(1862),
      KN = eN(1375),
      HN = eN(21);

    function FN() {
      const [NN, nN] = (0, tN.useState)((() => ON.achievementClientState.getSnapshot()));
      return (0, tN.useEffect)((() => (nN(ON.achievementClientState.getSnapshot()), ON.achievementClientState.subscribe((() => {
        nN(ON.achievementClientState.getSnapshot())
      })))), []), NN
    }
    const fN = new class {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = NN, this.now = nN, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
      load() {
        const NN = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && NN - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = NN, this.fetchRarities().then((NN => {
          this.mocked || this.set(VN(NN))
        }), (NN => {
          console.error("Failed to load achievement rarities", NN)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(NN) {
        this.mocked = !0, this.set(VN(NN))
      }
      set(NN) {
        this.rarities = NN;
        for (const nN of this.listeners) nN()
      }
    }((async () => uN.d.makeSocialApiRequest("/social/get-achievement-rarity", await KN.userContextManager.getCurrentUserContext())));

    function rN() {
      const [NN, nN] = (0, tN.useState)((() => fN.get()));
      return (0, tN.useEffect)((() => (fN.load(), nN(fN.get()), fN.subscribe((() => {
        nN(fN.get())
      })))), []), NN
    }
    const dN = (0, tN.createContext)(null);

    function LN() {
      const NN = (0, tN.useContext)(dN),
        {
          gameState: nN
        } = (0, HN.s)(["gameState"]),
        {
          hasRecord: eN
        } = FN();
      return null !== NN && void 0 !== NN ? NN : "inGame" === nN && eN
    }
  },
  40242: (NN, nN, eN) => {
    eN.d(nN, {
      D: () => JN,
      F: () => jN,
      H: () => FN,
      L: () => dN,
      P: () => LN,
      S: () => rN,
      W: () => wN,
      d: () => YN,
      g: () => gN,
      i: () => HN,
      k: () => hN,
      l: () => BN,
      m: () => iN,
      q: () => RN,
      s: () => XN,
      w: () => uN,
      z: () => TN
    });
    var tN = eN(4183),
      ON = eN(4177),
      VN = eN(4758);

    function uN(NN, nN) {
      return NN(`achievements:set_${nN}`)
    }
    const KN = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function HN(NN, nN, eN) {
      let ON = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const VN = NN(KN[nN], {
        game: uN(NN, eN),
        minutes: tN.l
      });
      return null === ON ? VN : NN("achievements:countsInWithMaxPerMinute", {
        where: VN,
        max: ON
      })
    }

    function FN(NN, nN, eN, VN) {
      const KN = VN.filter((NN => {
        var nN;
        return (null === (nN = (0, ON.l)(NN)) || void 0 === nN ? void 0 : nN.scope) === eN
      })).length;
      if (eN === tN.bb) return 1 === KN ? NN("achievements:toastBackfillAccountOne") : NN("achievements:toastBackfillAccountMany", {
        count: KN.toLocaleString(nN)
      });
      const HN = uN(NN, eN);
      return 1 === KN ? NN("achievements:toastBackfillOne", {
        game: HN
      }) : NN("achievements:toastBackfillMany", {
        count: KN.toLocaleString(nN),
        game: HN
      })
    }

    function fN(NN, nN, eN) {
      const tN = eN.amount.toLocaleString(nN);
      return 1 === eN.amount ? NN(`achievements:reward_${eN.currency}_one`, {
        count: tN
      }) : NN(`achievements:reward_${eN.currency}_many`, {
        count: tN
      })
    }

    function rN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return eN <= 0 || null === (0, VN.e)(tN) ? null : NN("achievements:seasonPassXp", {
        xp: eN.toLocaleString(nN)
      })
    }

    function dN(NN, nN, eN, tN) {
      const ON = rN(NN, nN, eN),
        VN = null === ON ? [] : [ON];
      for (const uN of tN) VN.push(fN(NN, nN, uN));
      return VN
    }

    function LN(NN, nN, eN, tN, ON) {
      const VN = dN(NN, nN, eN, tN);
      if (0 === VN.length) return null;
      const KN = 1 === VN.length ? VN[0] : NN("achievements:claimAnd", {
        first: VN.slice(0, -1).join(", "),
        last: VN.at(-1)
      });
      return null === ON ? KN : NN("achievements:toastClaimIn", {
        what: KN,
        game: uN(NN, ON)
      })
    }

    function BN(NN, nN) {
      return NN(`achievements:difficulty_${nN}`)
    }

    function jN(NN, nN) {
      return nN.hidden ? NN("achievements:secretTitle") : nN.definition.title
    }

    function TN(NN, nN) {
      return NN("achievements:tier", {
        tier: `${nN.index}/${nN.count}`
      })
    }

    function hN(NN, nN) {
      return nN.hidden ? nN.definition.hint ? NN("achievements:secretHint", {
        hint: nN.definition.hint
      }) : "" : nN.definition.description
    }

    function RN(NN, nN) {
      return null !== nN.unlockedAt || nN.hidden || null === nN.progressLimit ? null : NN(`achievements:progressLimit_${nN.progressLimit}`)
    }

    function XN(NN, nN, eN) {
      const tN = NN(`achievements:rarity_${eN.tier}`);
      if (eN.percent > 0 && eN.percent < .1) return NN("achievements:rarityUnderTenth", {
        tier: tN
      });
      const ON = eN.percent < 1 ? 1 : 0;
      return NN("achievements:rarityLine", {
        tier: tN,
        percent: (Math.floor(eN.percent * 10 ** ON) / 10 ** ON).toLocaleString(nN, {
          maximumFractionDigits: ON
        })
      })
    }

    function YN(NN, nN) {
      return new Date(1e3 * nN).toLocaleDateString(NN, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function gN(NN, nN) {
      return new Date(nN).toLocaleDateString(NN, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function JN(NN, nN, eN) {
      return NN(`achievements:timeLeft_${eN.unit}`, {
        count: eN.count.toLocaleString(nN)
      })
    }

    function iN(NN, nN, eN) {
      return NN("achievements:endsIn", {
        time: JN(NN, nN, eN)
      })
    }

    function wN(NN, nN, eN) {
      return NN("achievements:levelProgress", {
        value: eN.xpIntoLevel.toLocaleString(nN),
        target: eN.xpForNextLevel.toLocaleString(nN),
        next: (eN.level + 1).toLocaleString(nN)
      })
    }
  },
  40208: (NN, nN, eN) => {
    const tN = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, eN(1441).b)(tN)
  },
  45755: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => KN,
      f: () => uN,
      h: () => VN
    });
    const tN = 5e3;
    let ON = null;

    function VN(NN) {
      ON = {
        key: NN,
        atMs: performance.now()
      }
    }

    function uN() {
      return ON && performance.now() - ON.atMs < tN ? ON.key : null
    }

    function KN() {
      ON = null
    }
  },
  45741: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => uN,
      f: () => VN
    });
    var tN = eN(4177);

    function ON(NN, nN) {
      let eN = 0;
      for (const VN in NN.unlocks) {
        var ON;
        (null === (ON = (0, tN.l)(VN)) || void 0 === ON ? void 0 : ON.scope) === nN && eN++
      }
      return eN
    }

    function VN(NN) {
      const {
        creatorSet: nN
      } = NN, eN = [];
      if (nN) {
        const {
          scope: VN,
          name: uN
        } = nN.game, KN = nN.achievements.map((nN => {
          const eN = (0, tN.h)(VN, nN.id),
            ON = Object.hasOwn(NN.unlocks, eN) ? NN.unlocks[eN] : null,
            uN = Object.hasOwn(NN.counters, eN) ? NN.counters[eN] : 0;
          return {
            key: eN,
            scope: VN,
            id: nN.id,
            title: nN.title,
            description: nN.description,
            unlockedAt: ON,
            progress: null === ON && void 0 !== nN.target ? {
              value: Math.min(uN, nN.target),
              target: nN.target
            } : null
          }
        }));
        eN.push({
          scope: VN,
          name: uN,
          current: !0,
          unlocked: ON(NN, VN),
          total: KN.length,
          achievements: [...KN.filter((NN => null !== NN.unlockedAt)), ...KN.filter((NN => null === NN.unlockedAt))]
        })
      }
      for (const tN of NN.creatorGames) tN.scope !== (null === nN || void 0 === nN ? void 0 : nN.game.scope) && eN.push({
        scope: tN.scope,
        name: tN.name,
        current: !1,
        unlocked: ON(NN, tN.scope),
        total: null,
        achievements: []
      });
      return eN
    }

    function uN(NN, nN) {
      const eN = (0, tN.l)(nN);
      if (!eN || !(0, tN.j)(eN.scope)) return null;
      const [ON] = VN(NN), uN = null !== ON && void 0 !== ON && ON.current && ON.scope === eN.scope ? ON.achievements.find((NN => NN.key === nN)) : void 0;
      return uN ? {
        ...uN,
        gameName: ON.name
      } : null
    }
  },
  37522: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => tN
    });
    const tN = 10
  },
  45739: () => {}
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);