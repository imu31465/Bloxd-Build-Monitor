export const id = 250;
export const ids = [247, 250];
export const modules = {
  44375: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => PU,
      h: () => TU
    });
    yU(44379);
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(1440),
      VU = yU(39105),
      kU = yU(44363),
      MU = yU(39149),
      ZU = yU(44387),
      nU = yU(1548);

    function TU() {
      const {
        t: UU
      } = (0, DU.J)();
      return (0, nU.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: UU("achievements:unverifiedHint"),
        children: UU("achievements:unverified")
      })
    }

    function hU(UU) {
      let {
        snapshot: oU
      } = UU;
      const {
        t: yU,
        selectedLanguage: qU
      } = (0, DU.J)(), VU = qU.code, kU = (0, ZU.d)(oU);
      return (0, nU.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, nU.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === kU.length ? yU("achievements:creatorGamesEmpty") : yU("achievements:creatorGamesNotice")
        }), kU.map((UU => (0, nU.jsxs)("section", {
          className: RU()("AchievementCreatorGame", {
            Current: UU.current
          }),
          children: [(0, nU.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, nU.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: UU.name
            }), (0, nU.jsx)(TU, {}), (0, nU.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === UU.total ? yU("achievements:creatorUnlockedCount", {
                count: UU.unlocked.toLocaleString(VU)
              }) : yU("achievements:unlockedCount", {
                unlocked: UU.unlocked.toLocaleString(VU),
                total: UU.total.toLocaleString(VU)
              })
            })]
          }), UU.achievements.map((UU => (0, nU.jsx)(pU, {
            view: UU
          }, UU.key)))]
        }, UU.scope)))]
      })
    }

    function PU(UU) {
      let {
        snapshot: oU
      } = UU;
      const {
        t: yU
      } = (0, DU.J)();
      return 0 === (0, ZU.d)(oU).length ? null : (0, nU.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, nU.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: yU("achievements:creatorGames")
        }), (0, nU.jsx)(hU, {
          snapshot: oU
        })]
      })
    }

    function pU(UU) {
      let {
        view: oU
      } = UU;
      const {
        t: yU,
        selectedLanguage: qU
      } = (0, DU.J)(), ZU = null === oU.unlockedAt;
      return (0, nU.jsxs)("div", {
        className: RU()("AchievementRow", {
          Locked: ZU
        }),
        children: [(0, nU.jsx)(VU.b, {
          className: "AchievementRowIcon",
          scope: oU.scope,
          id: oU.id,
          locked: ZU
        }), (0, nU.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, nU.jsx)("span", {
            className: "AchievementRowTitle",
            children: oU.title
          }), (0, nU.jsx)("span", {
            className: "AchievementRowDescription",
            children: oU.description
          }), (0, nU.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [oU.progress && (0, nU.jsx)(kU.e, {
              value: oU.progress.value,
              target: oU.progress.target
            }), null !== oU.unlockedAt && (0, nU.jsx)("span", {
              children: yU("achievements:unlockedOn", {
                date: (0, MU.d)(qU.code, oU.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44350: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => MU,
      e: () => kU
    });
    var qU = yU(39110),
      RU = yU(1440),
      DU = yU(39149),
      VU = yU(1548);

    function kU(UU) {
      return `AchievementDifficulty-${UU}`
    }

    function MU(UU) {
      let {
        difficulty: oU,
        labelShown: yU = !0
      } = UU;
      const {
        t: MU
      } = (0, RU.J)(), ZU = qU.h.indexOf(oU) + 1;
      return (0, VU.jsxs)("span", {
        className: `AchievementDifficultyPips ${kU(oU)}`,
        children: [(0, VU.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: qU.h.map(((UU, oU) => (0, VU.jsx)("span", {
            className: oU < ZU ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, UU)))
        }), (0, VU.jsx)("span", {
          className: yU ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, DU.k)(MU, oU)
        })]
      })
    }
  },
  44363: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => kU
    });
    var qU = yU(1350),
      RU = yU.n(qU),
      DU = yU(1440),
      VU = yU(1548);

    function kU(UU) {
      let {
        value: oU,
        target: yU,
        compact: qU = !1
      } = UU;
      const {
        t: kU,
        selectedLanguage: MU
      } = (0, DU.J)(), ZU = kU("achievements:progress", {
        value: oU.toLocaleString(MU.code),
        target: yU.toLocaleString(MU.code)
      });
      return (0, VU.jsxs)("div", {
        className: RU()("AchievementProgress", {
          Compact: qU
        }),
        children: [(0, VU.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": yU,
          "aria-valuenow": oU,
          "aria-valuetext": ZU,
          children: (0, VU.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*oU/yU)}%`
            }
          })
        }), (0, VU.jsx)("span", {
          className: "AchievementProgressLabel",
          children: ZU
        })]
      })
    }
  },
  55762: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => vU
    });
    var qU = yU(68),
      RU = yU(390),
      DU = yU(21),
      VU = yU(44273),
      kU = yU(2251),
      MU = yU(44281);

    function ZU(UU) {
      switch (UU.kind) {
        case "unlocks":
          return UU.events.map((UU => UU.key));
        case "backfill":
          return UU.backfill.keys;
        case "claimed":
          return UU.claimed.keys
      }
    }

    function nU(UU, oU) {
      return "unlocks" === UU.kind && "unlocks" === oU.kind ? {
        kind: "unlocks",
        events: [...UU.events, ...oU.events]
      } : "claimed" === UU.kind && "claimed" === oU.kind ? {
        kind: "claimed",
        claimed: (0, MU.d)(UU.claimed, oU.claimed)
      } : null
    }
    var TU = yU(2267),
      hU = (yU(39094), yU(1350)),
      PU = yU.n(hU),
      pU = yU(236),
      mU = yU(39140),
      CU = yU(39131),
      wU = yU(39110),
      KU = yU(1440),
      FU = yU(2731),
      eU = yU(5541),
      lU = yU(44314),
      sU = yU(44406),
      rU = yU(44375),
      aU = yU(39105),
      OU = yU(44350),
      JU = yU(39149),
      GU = yU(44387),
      YU = yU(1548);

    function QU(UU, oU) {
      var yU;
      const qU = null !== (yU = (0, pU.e)(oU.companions, UU)) && void 0 !== yU ? yU : null,
        RU = (0, GU.b)(oU, UU);
      if (RU) {
        const {
          scope: oU,
          id: yU,
          title: DU,
          description: VU,
          gameName: kU
        } = RU;
        return {
          key: UU,
          scope: oU,
          id: yU,
          title: DU,
          description: VU,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: kU,
          companion: qU
        }
      }
      const DU = (0, mU.k)(UU),
        VU = CU.g.getDefinition(UU);
      return DU && VU ? {
        key: UU,
        scope: DU.scope,
        id: DU.name,
        title: VU.title,
        description: VU.description,
        difficulty: (0, wU.I)(VU),
        claimXp: (0, wU.Z)(VU),
        reward: CU.g.getReward(UU),
        creatorGameName: null,
        companion: qU
      } : (console.warn(`No achievement ${UU} to announce`), null)
    }

    function AU(UU) {
      return UU.reduce(((UU, oU) => wU.h.indexOf(oU.difficulty) > wU.h.indexOf(UU.difficulty) ? oU : UU))
    }

    function HU(UU) {
      return UU.filter((UU => null !== UU && "" !== UU)).join(" \xb7 ")
    }

    function bU(UU, oU, yU, qU, RU, DU) {
      const VU = 1 === qU.length ? qU[0] : null;
      if ("claimed" === yU.kind) {
        const RU = HU((0, JU.z)(UU, oU, yU.claimed.xp, yU.claimed.rewards)),
          DU = "" === RU ? null : RU;
        return VU ? {
          name: VU.title,
          happened: UU("achievements:toastClaimedOne"),
          gains: DU,
          description: null
        } : {
          name: UU("achievements:toastClaimedMany", {
            count: qU.length.toLocaleString(oU)
          }),
          happened: null,
          gains: DU,
          description: null
        }
      }
      const kU = function(UU, oU, yU, qU) {
          const RU = yU.filter((UU => qU.unclaimed.includes(UU.key)));
          let DU = 0;
          for (const MU of RU) DU += MU.claimXp;
          const VU = UU => qU.rewardScopes.includes(UU.scope),
            [kU] = RU;
          if (1 === RU.length && kU.reward && !VU(kU)) return (0, JU.C)(UU, oU, DU, [kU.reward], kU.scope);
          const ZU = (0, MU.e)(RU.map((UU => VU(UU) ? UU.reward : null)));
          return (0, JU.C)(UU, oU, DU, ZU, null)
        }(UU, oU, qU, RU),
        ZU = DU && null !== kU ? UU("achievements:toastToClaim", {
          what: kU
        }) : kU;
      if ("backfill" === yU.kind) return {
        name: (0, JU.t)(UU, oU, yU.backfill.scope, yU.backfill.keys),
        happened: null,
        gains: ZU,
        description: null
      };
      if (VU) {
        if (null !== VU.creatorGameName) return {
          name: VU.title,
          happened: (0, YU.jsxs)(YU.Fragment, {
            children: [(0, YU.jsx)(rU.h, {}), HU([UU("achievements:toastCreator"), VU.creatorGameName])]
          }),
          gains: null,
          description: VU.description
        };
        const oU = null === VU.companion ? UU("achievements:toastUnlocked") : UU("achievements:toastUnlockedWith", {
          name: VU.companion
        });
        return {
          name: VU.title,
          happened: (0, YU.jsxs)(YU.Fragment, {
            children: [(0, YU.jsx)(OU.c, {
              difficulty: VU.difficulty,
              labelShown: !1
            }), oU]
          }),
          gains: ZU,
          description: `${(0,JU.q)(UU,VU.scope)} \xb7 ${VU.description}`
        }
      }
      const nU = (0, JU.x)(UU, oU, qU.map((UU => UU.title)));
      return {
        name: (0, YU.jsxs)("span", {
          className: "AchievementNotificationToastTitles",
          children: [(0, YU.jsx)("span", {
            className: "AchievementNotificationToastTitlesNamed",
            children: nU.named
          }), null !== nU.more && (0, YU.jsx)("span", {
            className: "AchievementNotificationToastTitlesMore",
            children: nU.more
          })]
        }),
        happened: UU("achievements:toastMany", {
          count: qU.length.toLocaleString(oU)
        }),
        gains: ZU,
        description: null
      }
    }

    function xU(UU, oU) {
      return "claimed" !== UU.kind && ZU(UU).some((UU => oU.claimable.includes(UU)))
    }

    function NU(UU) {
      const oU = function(UU, oU) {
        const yU = ZU(UU).flatMap((UU => {
          var yU;
          return oU.claimable.includes(UU) && null !== (yU = QU(UU, oU)) && void 0 !== yU ? yU : []
        }));
        return yU.length > 0 ? AU(yU).key : null
      }(UU, VU.achievementClientState.getSnapshot());
      null !== oU && (0, sU.i)(oU), DU.e.set({
        openEverythingMenuName: RU.B
      })
    }(0, TU.h)({
      View: function(UU) {
        let {
          toastKey: oU,
          card: yU,
          showKeys: RU,
          hide: DU
        } = UU;
        const {
          t: VU,
          selectedLanguage: MU
        } = (0, KU.J)(), nU = (0, lU.g)(), TU = xU(yU, nU);
        (0, qU.useEffect)((() => {
          RU && TU && kU.g.noteActionShown(oU, eU.z)
        }), [oU, yU, RU, TU]);
        const hU = ZU(yU).flatMap((UU => {
          var oU;
          return null !== (oU = QU(UU, nU)) && void 0 !== oU ? oU : []
        }));
        if (0 === hU.length) return null;
        const pU = AU(hU),
          {
            name: mU,
            happened: CU,
            gains: wU,
            description: sU
          } = bU(VU, MU.code, yU, hU, nU, TU);
        return (0, YU.jsxs)("div", {
          className: PU()("NotificationToast NotificationToastNamed AchievementNotificationToast", (0, OU.e)(pU.difficulty)),
          children: [(0, YU.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, YU.jsx)(aU.b, {
              className: "AchievementNotificationToastIcon",
              scope: pU.scope,
              id: pU.id,
              locked: !1
            })
          }), (0, YU.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== sU && void 0 !== sU ? sU : void 0,
            children: [(0, YU.jsx)("div", {
              className: "NotificationToastName",
              children: mU
            }), (CU || wU) && (0, YU.jsxs)("div", {
              className: "NotificationToastStatus",
              children: [CU && (0, YU.jsx)("span", {
                className: "AchievementNotificationToastStatusLine",
                children: CU
              }), wU && (0, YU.jsx)("span", {
                className: "AchievementNotificationToastStatusLine",
                children: wU
              })]
            })]
          }), (0, YU.jsx)(FU.e, {
            action: TU ? {
              label: VU("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                NU(yU), DU()
              }
            } : null,
            showKeys: RU,
            hide: DU
          })]
        })
      },
      isClaimable: UU => xU(UU, VU.achievementClientState.getSnapshot()),
      show: NU
    });
    const zU = new class {
      constructor(UU) {
        this.options = UU, this.pending = [], this.flushTimeout = null, this.AZ = [], this.isHeld = !1
      }
      attach(UU) {
        const oU = [UU.onUnlock((UU => {
          this.push(UU)
        })), UU.onBackfill((UU => {
          this.pushBackfill(UU)
        })), UU.onClaimed((UU => {
          this.pushClaimed(UU)
        })), UU.subscribe((() => {
          !0 === UU.getSnapshot().hidden && this.clear()
        }))];
        return () => {
          for (const UU of oU) UU();
          this.clear()
        }
      }
      setHeld(UU) {
        if (this.isHeld = UU, !UU) {
          const UU = this.AZ;
          this.AZ = [];
          for (const oU of UU) this.show(oU)
        }
      }
      achievementsMenuOpened() {
        this.pending = [], this.AZ = this.AZ.filter((UU => "claimed" === UU.kind)), kU.g.hideAchievements((UU => "claimed" !== UU.kind))
      }
      push(UU) {
        this.pending.push(UU), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(UU) {
        !this.options.isAchievementsMenuOpen() && UU.keys.some(this.options.isAnnounceable) && this.show({
          kind: "backfill",
          backfill: UU
        })
      }
      pushClaimed(UU) {
        UU.keys.some(this.options.isAnnounceable) && this.show({
          kind: "claimed",
          claimed: UU
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.AZ = [], kU.g.hideAchievements((() => !0))
      }
      flush() {
        const UU = this.pending.filter((UU => this.options.isAnnounceable(UU.key)));
        this.pending = [], UU.length > 0 && !this.options.isAchievementsMenuOpen() && this.show({
          kind: "unlocks",
          events: UU
        })
      }
      show(UU) {
        if (this.isHeld) {
          for (const [oU, yU] of this.AZ.entries()) {
            const qU = nU(yU, UU);
            if (qU) return void(this.AZ[oU] = qU)
          }
          this.AZ.push(UU)
        } else kU.g.showAchievement(UU, (oU => nU(oU, UU)))
      }
    }({
      isAchievementsMenuOpen: () => DU.e.get("openEverythingMenuName") === RU.B,
      isAnnounceable: UU => null !== QU(UU, VU.achievementClientState.getSnapshot())
    });

    function vU() {
      const {
        openEverythingMenuName: UU,
        loadingOverlayVisible: oU
      } = (0, DU.q)(["openEverythingMenuName", "loadingOverlayVisible"]), yU = UU === RU.B;
      return (0, qU.useEffect)((() => {
        zU.setHeld(oU || yU)
      }), [oU, yU]), (0, qU.useEffect)((() => zU.attach(VU.achievementClientState)), []), (0, qU.useEffect)((() => {
        yU && zU.achievementsMenuOpened()
      }), [yU]), null
    }
  },
  44314: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => TU,
      g: () => ZU,
      h: () => PU
    });
    var qU = yU(68),
      RU = yU(44273);

    function DU(UU) {
      let {
        achRarities: oU
      } = UU;
      return new Map(Object.entries(oU).map((UU => {
        let [oU, {
          achPercent: yU,
          achTier: qU
        }] = UU;
        return [oU, {
          percent: yU,
          tier: qU
        }]
      })))
    }
    var VU = yU(1860),
      kU = yU(1377),
      MU = yU(21);

    function ZU() {
      const [UU, oU] = (0, qU.useState)((() => RU.achievementClientState.getSnapshot()));
      return (0, qU.useEffect)((() => (oU(RU.achievementClientState.getSnapshot()), RU.achievementClientState.subscribe((() => {
        oU(RU.achievementClientState.getSnapshot())
      })))), []), UU
    }
    const nU = new class {
      constructor(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = UU, this.now = oU, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      load() {
        const UU = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && UU - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = UU, this.fetchRarities().then((UU => {
          this.mocked || this.set(DU(UU))
        }), (UU => {
          console.error("Failed to load achievement rarities", UU)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(UU) {
        this.mocked = !0, this.set(DU(UU))
      }
      set(UU) {
        this.rarities = UU;
        for (const oU of this.listeners) oU()
      }
    }((async () => VU.b.makeSocialApiRequest("/social/get-achievement-rarity", await kU.userContextManager.getCurrentUserContext())));

    function TU() {
      const [UU, oU] = (0, qU.useState)((() => nU.get()));
      return (0, qU.useEffect)((() => (nU.load(), oU(nU.get()), nU.subscribe((() => {
        oU(nU.get())
      })))), []), UU
    }
    const hU = (0, qU.createContext)(null);

    function PU() {
      const UU = (0, qU.useContext)(hU),
        {
          gameState: oU
        } = (0, MU.q)(["gameState"]),
        {
          hasRecord: yU
        } = ZU();
      return null !== UU && void 0 !== UU ? UU : "inGame" === oU && yU
    }
  },
  44406: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => kU,
      f: () => VU,
      i: () => DU
    });
    const qU = 5e3;
    let RU = null;

    function DU(UU) {
      RU = {
        key: UU,
        atMs: performance.now()
      }
    }

    function VU() {
      return RU && performance.now() - RU.atMs < qU ? RU.key : null
    }

    function kU() {
      RU = null
    }
  },
  44387: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => VU,
      d: () => DU
    });
    var qU = yU(39140);

    function RU(UU, oU) {
      let yU = 0;
      for (const DU in UU.unlocks) {
        var RU;
        (null === (RU = (0, qU.k)(DU)) || void 0 === RU ? void 0 : RU.scope) === oU && yU++
      }
      return yU
    }

    function DU(UU) {
      const {
        creatorSet: oU
      } = UU, yU = [];
      if (oU) {
        const {
          scope: DU,
          name: VU
        } = oU.game, kU = oU.achievements.map((oU => {
          const yU = (0, qU.f)(DU, oU.id),
            RU = Object.hasOwn(UU.unlocks, yU) ? UU.unlocks[yU] : null,
            VU = Object.hasOwn(UU.counters, yU) ? UU.counters[yU] : 0;
          return {
            key: yU,
            scope: DU,
            id: oU.id,
            title: oU.title,
            description: oU.description,
            unlockedAt: RU,
            progress: null === RU && void 0 !== oU.target ? {
              value: Math.min(VU, oU.target),
              target: oU.target
            } : null
          }
        }));
        yU.push({
          scope: DU,
          name: VU,
          current: !0,
          unlocked: RU(UU, DU),
          total: kU.length,
          achievements: [...kU.filter((UU => null !== UU.unlockedAt)), ...kU.filter((UU => null === UU.unlockedAt))]
        })
      }
      for (const qU of UU.creatorGames) qU.scope !== (null === oU || void 0 === oU ? void 0 : oU.game.scope) && yU.push({
        scope: qU.scope,
        name: qU.name,
        current: !1,
        unlocked: RU(UU, qU.scope),
        total: null,
        achievements: []
      });
      return yU
    }

    function VU(UU, oU) {
      const yU = (0, qU.k)(oU);
      if (!yU || !(0, qU.g)(yU.scope)) return null;
      const [RU] = DU(UU), VU = null !== RU && void 0 !== RU && RU.current && RU.scope === yU.scope ? RU.achievements.find((UU => UU.key === oU)) : void 0;
      return VU ? {
        ...VU,
        gameName: RU.name
      } : null
    }
  },
  36526: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => qU
    });
    const qU = 10
  },
  44379: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);