export const id = 252;
export const ids = [250, 252];
export const modules = {
  44388: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => QF,
      g: () => GF
    });
    IF(44392);
    var KF = IF(1294),
      sF = IF.n(KF),
      AF = IF(1393),
      uF = IF(39237),
      iF = IF(44372),
      bF = IF(39262),
      oF = IF(44394),
      rF = IF(1490);

    function GF() {
      const {
        t: FF
      } = (0, AF.F)();
      return (0, rF.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: FF("achievements:unverifiedHint"),
        children: FF("achievements:unverified")
      })
    }

    function kF(FF) {
      let {
        snapshot: cF
      } = FF;
      const {
        t: IF,
        selectedLanguage: KF
      } = (0, AF.F)(), uF = KF.code, iF = (0, oF.h)(cF);
      return (0, rF.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, rF.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === iF.length ? IF("achievements:creatorGamesEmpty") : IF("achievements:creatorGamesNotice")
        }), iF.map((FF => (0, rF.jsxs)("section", {
          className: sF()("AchievementCreatorGame", {
            Current: FF.current
          }),
          children: [(0, rF.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, rF.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: FF.name
            }), (0, rF.jsx)(GF, {}), (0, rF.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === FF.total ? IF("achievements:creatorUnlockedCount", {
                count: FF.unlocked.toLocaleString(uF)
              }) : IF("achievements:unlockedCount", {
                unlocked: FF.unlocked.toLocaleString(uF),
                total: FF.total.toLocaleString(uF)
              })
            })]
          }), FF.achievements.map((FF => (0, rF.jsx)(YF, {
            view: FF
          }, FF.key)))]
        }, FF.scope)))]
      })
    }

    function QF(FF) {
      let {
        snapshot: cF
      } = FF;
      const {
        t: IF
      } = (0, AF.F)();
      return 0 === (0, oF.h)(cF).length ? null : (0, rF.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, rF.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: IF("achievements:creatorGames")
        }), (0, rF.jsx)(kF, {
          snapshot: cF
        })]
      })
    }

    function YF(FF) {
      let {
        view: cF
      } = FF;
      const {
        t: IF,
        selectedLanguage: KF
      } = (0, AF.F)(), oF = null === cF.unlockedAt;
      return (0, rF.jsxs)("div", {
        className: sF()("AchievementRow", {
          Locked: oF
        }),
        children: [(0, rF.jsx)(uF.d, {
          className: "AchievementRowIcon",
          scope: cF.scope,
          id: cF.id,
          locked: oF
        }), (0, rF.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, rF.jsx)("span", {
            className: "AchievementRowTitle",
            children: cF.title
          }), (0, rF.jsx)("span", {
            className: "AchievementRowDescription",
            children: cF.description
          }), (0, rF.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [cF.progress && (0, rF.jsx)(iF.b, {
              value: cF.progress.value,
              target: cF.progress.target
            }), null !== cF.unlockedAt && (0, rF.jsx)("span", {
              children: IF("achievements:unlockedOn", {
                date: (0, bF.c)(KF.code, cF.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  55912: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => yF
    });
    var KF = IF(83),
      sF = IF(440),
      AF = IF(26),
      uF = IF(44299),
      iF = IF(2196),
      bF = IF(44303);

    function oF(FF) {
      switch (FF.kind) {
        case "unlock":
          return [FF.event.key];
        case "moreUnlocks":
          return FF.events.map((FF => FF.key));
        case "backfill":
          return FF.backfill.keys;
        case "claimed":
          return FF.claimed.keys
      }
    }

    function rF(FF, cF) {
      return "moreUnlocks" === FF.kind && "moreUnlocks" === cF.kind ? {
        kind: "moreUnlocks",
        events: [...FF.events, ...cF.events]
      } : "claimed" === FF.kind && "claimed" === cF.kind ? {
        kind: "claimed",
        claimed: (0, bF.d)(FF.claimed, cF.claimed)
      } : null
    }
    var GF = IF(2204),
      kF = (IF(39227), IF(1294)),
      QF = IF.n(kF),
      YF = IF(147),
      zF = IF(39251),
      BF = IF(39247),
      JF = IF(39241),
      SF = IF(1393),
      VF = IF(2654),
      tF = IF(5468),
      RF = IF(44323),
      pF = IF(44412),
      fF = IF(44388),
      MF = IF(39237),
      eF = IF(44353),
      DF = IF(39262),
      LF = IF(44394),
      CF = IF(1490);

    function xF(FF, cF) {
      var IF;
      const KF = null !== (IF = (0, YF.d)(cF.companions, FF)) && void 0 !== IF ? IF : null,
        sF = (0, LF.d)(cF, FF);
      if (sF) {
        const {
          scope: cF,
          id: IF,
          title: AF,
          description: uF,
          gameName: iF
        } = sF;
        return {
          key: FF,
          scope: cF,
          id: IF,
          title: AF,
          description: uF,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: iF,
          companion: KF
        }
      }
      const AF = (0, zF.l)(FF),
        uF = BF.e.getDefinition(FF);
      return AF && uF ? {
        key: FF,
        scope: AF.scope,
        id: AF.name,
        title: uF.title,
        description: uF.description,
        difficulty: (0, JF.K)(uF),
        claimXp: (0, JF.Z)(uF),
        reward: BF.e.getReward(FF),
        creatorGameName: null,
        companion: KF
      } : (console.warn(`No achievement ${FF} to announce`), null)
    }

    function aF(FF) {
      return FF.reduce(((FF, cF) => JF.e.indexOf(cF.difficulty) > JF.e.indexOf(FF.difficulty) ? cF : FF))
    }

    function qF(FF) {
      return FF.filter((FF => null !== FF && "" !== FF)).join(" \xb7 ")
    }

    function PF(FF, cF, IF, KF, sF, AF) {
      const uF = KF.length.toLocaleString(cF);
      if ("claimed" === IF.kind) {
        const sF = qF((0, DF.F)(FF, cF, IF.claimed.xp, IF.claimed.rewards)),
          AF = "" === sF ? null : sF;
        return 1 === KF.length ? {
          name: KF[0].title,
          happened: FF("achievements:toastClaimedOne"),
          gains: AF,
          description: null
        } : {
          name: FF("achievements:toastClaimedMany", {
            count: uF
          }),
          happened: null,
          gains: AF,
          description: null
        }
      }
      const iF = function(FF, cF, IF, KF) {
          const sF = IF.filter((FF => KF.unclaimed.includes(FF.key)));
          let AF = 0;
          for (const bF of sF) AF += bF.claimXp;
          const uF = FF => KF.rewardScopes.includes(FF.scope),
            [iF] = sF;
          if (1 === sF.length && iF.reward && !uF(iF)) return (0, DF.G)(FF, cF, AF, [iF.reward], iF.scope);
          const oF = (0, bF.g)(sF.map((FF => uF(FF) ? FF.reward : null)));
          return (0, DF.G)(FF, cF, AF, oF, null)
        }(FF, cF, KF, sF),
        oF = AF && null !== iF ? FF("achievements:toastToClaim", {
          what: iF
        }) : iF;
      if ("backfill" === IF.kind) return {
        name: (0, DF.D)(FF, cF, IF.backfill.scope, IF.backfill.keys),
        happened: null,
        gains: oF,
        description: null
      };
      if ("unlock" === IF.kind || 1 === KF.length) {
        const [cF] = KF;
        if (null !== cF.creatorGameName) return {
          name: cF.title,
          happened: (0, CF.jsxs)(CF.Fragment, {
            children: [(0, CF.jsx)(fF.g, {}), qF([FF("achievements:toastCreator"), cF.creatorGameName])]
          }),
          gains: null,
          description: cF.description
        };
        const IF = null === cF.companion ? FF("achievements:toastUnlocked") : FF("achievements:toastUnlockedWith", {
          name: cF.companion
        });
        return {
          name: cF.title,
          happened: (0, CF.jsxs)(CF.Fragment, {
            children: [(0, CF.jsx)(eF.d, {
              difficulty: cF.difficulty,
              labelShown: !1
            }), IF]
          }),
          gains: oF,
          description: `${(0,DF.t)(FF,cF.scope)} \xb7 ${cF.description}`
        }
      }
      return {
        name: FF("achievements:toastMoreUnlocked", {
          count: uF
        }),
        happened: null,
        gains: oF,
        description: null
      }
    }

    function TF(FF, cF) {
      return "claimed" !== FF.kind && oF(FF).some((FF => cF.claimable.includes(FF)))
    }

    function dF(FF) {
      const cF = function(FF, cF) {
        const IF = oF(FF).flatMap((FF => {
          var IF;
          return cF.claimable.includes(FF) && null !== (IF = xF(FF, cF)) && void 0 !== IF ? IF : []
        }));
        return IF.length > 0 ? aF(IF).key : null
      }(FF, uF.achievementClientState.getSnapshot());
      null !== cF && (0, pF.i)(cF), AF.c.set({
        openEverythingMenuName: sF.B
      })
    }(0, GF.f)({
      View: function(FF) {
        let {
          toastKey: cF,
          card: IF,
          showKeys: sF,
          hide: AF
        } = FF;
        const {
          t: uF,
          selectedLanguage: bF
        } = (0, SF.F)(), rF = (0, RF.g)(), GF = TF(IF, rF);
        (0, KF.useEffect)((() => {
          sF && GF && iF.j.noteActionShown(cF, tF.A)
        }), [cF, IF, sF, GF]);
        const kF = oF(IF).flatMap((FF => {
          var cF;
          return null !== (cF = xF(FF, rF)) && void 0 !== cF ? cF : []
        }));
        if (0 === kF.length) return null;
        const YF = aF(kF),
          {
            name: zF,
            happened: BF,
            gains: JF,
            description: pF
          } = PF(uF, bF.code, IF, kF, rF, GF);
        return (0, CF.jsxs)("div", {
          className: QF()("NotificationToast NotificationToastNamed AchievementNotificationToast", (0, eF.g)(YF.difficulty)),
          children: [(0, CF.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, CF.jsx)(MF.d, {
              className: "AchievementNotificationToastIcon",
              scope: YF.scope,
              id: YF.id,
              locked: !1
            })
          }), (0, CF.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== pF && void 0 !== pF ? pF : void 0,
            children: [(0, CF.jsx)("div", {
              className: "NotificationToastName",
              children: zF
            }), [BF, JF].map(((FF, cF) => FF && (0, CF.jsx)("div", {
              className: "NotificationToastStatus",
              children: (0, CF.jsx)("span", {
                children: FF
              })
            }, cF)))]
          }), (0, CF.jsx)(VF.d, {
            action: GF ? {
              label: uF("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                dF(IF), AF()
              }
            } : null,
            showKeys: sF,
            hide: AF
          })]
        })
      },
      isClaimable: FF => TF(FF, uF.achievementClientState.getSnapshot()),
      show: dF
    });
    const XF = new class {
      constructor(FF) {
        this.options = FF, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(FF) {
        const cF = [FF.onUnlock((FF => {
          this.push(FF)
        })), FF.onBackfill((FF => {
          this.pushBackfill(FF)
        })), FF.onClaimed((FF => {
          this.pushClaimed(FF)
        })), FF.subscribe((() => {
          !0 === FF.getSnapshot().hidden && this.clear()
        })), iF.j.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const FF of cF) FF();
          this.clear()
        }
      }
      setHeld(FF) {
        this.isHeld = FF, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((FF => "claimed" === FF.kind)), iF.j.hideAchievements((FF => "claimed" !== FF.kind))
      }
      push(FF) {
        this.pending.push(FF), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(FF) {
        !this.options.isAchievementsMenuOpen() && FF.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: FF
        })
      }
      pushClaimed(FF) {
        FF.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: FF
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], iF.j.hideAchievements((() => !0))
      }
      flush() {
        const FF = this.pending.filter((FF => this.options.isAnnounceable(FF.key)));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const cF of FF) {
            const FF = this.getCards(),
              IF = FF.filter((FF => "unlock" === FF.kind)).length < 3 && !FF.some((FF => "moreUnlocks" === FF.kind));
            this.enqueue(IF ? {
              kind: "unlock",
              event: cF
            } : {
              kind: "moreUnlocks",
              events: [cF]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return iF.j.getToasts().flatMap((FF => "achievement" === FF.kind ? [FF.card] : []))
      }
      enqueue(FF) {
        for (const [cF, IF] of this.waiting.entries()) {
          const KF = rF(IF, FF);
          if (KF) return void(this.waiting[cF] = KF)
        }
        this.waiting.push(FF), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((FF => !iF.j.joinAchievement((cF => rF(cF, FF))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && iF.j.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [FF, ...cF] = this.waiting;
            this.waiting = cF, iF.j.showAchievement("moreUnlocks" === FF.kind && 1 === FF.events.length ? {
              kind: "unlock",
              event: FF.events[0]
            } : FF)
          }
      }
    }({
      isAchievementsMenuOpen: () => AF.c.get("openEverythingMenuName") === sF.B,
      isAnnounceable: FF => null !== xF(FF, uF.achievementClientState.getSnapshot()),
      getShownLimit: () => AF.c.get("isTouchScreen") ? 2 : 3
    });

    function yF() {
      const {
        openEverythingMenuName: FF,
        loadingOverlayVisible: cF
      } = (0, AF.n)(["openEverythingMenuName", "loadingOverlayVisible"]), IF = FF === sF.B;
      return (0, KF.useEffect)((() => {
        XF.setHeld(cF || IF)
      }), [cF, IF]), (0, KF.useEffect)((() => XF.attach(uF.achievementClientState)), []), (0, KF.useEffect)((() => {
        IF && XF.achievementsMenuOpened()
      }), [IF]), null
    }
  },
  44412: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      e: () => uF,
      i: () => AF
    });
    const KF = 5e3;
    let sF = null;

    function AF(FF) {
      sF = {
        key: FF,
        atMs: performance.now()
      }
    }

    function uF() {
      return sF && performance.now() - sF.atMs < KF ? sF.key : null
    }

    function iF() {
      sF = null
    }
  },
  44394: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF,
      h: () => AF
    });
    var KF = IF(39251);

    function sF(FF, cF) {
      let IF = 0;
      for (const AF in FF.unlocks) {
        var sF;
        (null === (sF = (0, KF.l)(AF)) || void 0 === sF ? void 0 : sF.scope) === cF && IF++
      }
      return IF
    }

    function AF(FF) {
      const {
        creatorSet: cF
      } = FF, IF = [];
      if (cF) {
        const {
          scope: AF,
          name: uF
        } = cF.game, iF = cF.achievements.map((cF => {
          const IF = (0, KF.d)(AF, cF.id),
            sF = Object.hasOwn(FF.unlocks, IF) ? FF.unlocks[IF] : null,
            uF = Object.hasOwn(FF.counters, IF) ? FF.counters[IF] : 0;
          return {
            key: IF,
            scope: AF,
            id: cF.id,
            title: cF.title,
            description: cF.description,
            unlockedAt: sF,
            progress: null === sF && void 0 !== cF.target ? {
              value: Math.min(uF, cF.target),
              target: cF.target
            } : null
          }
        }));
        IF.push({
          scope: AF,
          name: uF,
          current: !0,
          unlocked: sF(FF, AF),
          total: iF.length,
          achievements: [...iF.filter((FF => null !== FF.unlockedAt)), ...iF.filter((FF => null === FF.unlockedAt))]
        })
      }
      for (const KF of FF.creatorGames) KF.scope !== (null === cF || void 0 === cF ? void 0 : cF.game.scope) && IF.push({
        scope: KF.scope,
        name: KF.name,
        current: !1,
        unlocked: sF(FF, KF.scope),
        total: null,
        achievements: []
      });
      return IF
    }

    function uF(FF, cF) {
      const IF = (0, KF.l)(cF);
      if (!IF || !(0, KF.h)(IF.scope)) return null;
      const [sF] = AF(FF), uF = null !== sF && void 0 !== sF && sF.current && sF.scope === IF.scope ? sF.achievements.find((FF => FF.key === cF)) : void 0;
      return uF ? {
        ...uF,
        gameName: sF.name
      } : null
    }
  },
  36578: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => KF
    });
    const KF = 10
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);