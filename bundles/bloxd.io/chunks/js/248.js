export const id = 248;
export const ids = [248, 293];
export const modules = {
  44670: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => hD,
      f: () => eD
    });
    FD(44679);
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(1447),
      dD = FD(1530),
      uD = FD(12636),
      pD = FD(44657),
      zD = FD(41669),
      jD = FD(44685),
      tD = FD(1349);

    function eD() {
      const {
        t: DD
      } = (0, xD.I)();
      return (0, tD.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: DD("achievements:unverifiedHint"),
        children: DD("achievements:unverified")
      })
    }

    function yD(DD) {
      let {
        snapshot: JD
      } = DD;
      const {
        t: FD,
        selectedLanguage: kD
      } = (0, xD.I)(), sD = kD.code, dD = (0, jD.e)(JD);
      return (0, tD.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, tD.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === dD.length ? FD("achievements:creatorGamesEmpty") : FD("achievements:creatorGamesNotice")
        }), dD.map((DD => (0, tD.jsxs)("section", {
          className: UD()("AchievementCreatorGame", {
            Current: DD.current
          }),
          children: [(0, tD.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, tD.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: DD.name
            }), (0, tD.jsx)(eD, {}), (0, tD.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === DD.total ? FD("achievements:creatorUnlockedCount", {
                count: DD.unlocked.toLocaleString(sD)
              }) : FD("achievements:unlockedCount", {
                unlocked: DD.unlocked.toLocaleString(sD),
                total: DD.total.toLocaleString(sD)
              })
            })]
          }), DD.achievements.map((DD => (0, tD.jsx)(rD, {
            view: DD
          }, DD.key)))]
        }, DD.scope)))]
      })
    }
    const hD = (0, kD.memo)((function(DD) {
      let {
        snapshot: JD
      } = DD;
      const {
        t: FD
      } = (0, xD.I)();
      return 0 === (0, jD.e)(JD).length ? null : (0, tD.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, tD.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: FD("achievements:creatorGames")
        }), (0, tD.jsx)(yD, {
          snapshot: JD
        })]
      })
    }));

    function rD(DD) {
      let {
        view: JD
      } = DD;
      const {
        t: FD,
        selectedLanguage: kD
      } = (0, xD.I)(), sD = null === JD.unlockedAt;
      return (0, tD.jsxs)(dD.e, {
        level: 2,
        surface: sD ? "panel" : "card",
        className: UD()("AchievementRow", {
          Locked: sD
        }),
        children: [(0, tD.jsx)(uD.d, {
          className: "AchievementRowIcon",
          scope: JD.scope,
          id: JD.id,
          locked: sD
        }), (0, tD.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, tD.jsx)("span", {
            className: "AchievementRowTitle",
            children: JD.title
          }), (0, tD.jsx)("span", {
            className: "AchievementRowDescription",
            children: JD.description
          }), (0, tD.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [JD.progress && (0, tD.jsx)(pD.c, {
              value: JD.progress.value,
              target: JD.progress.target
            }), null !== JD.unlockedAt && (0, tD.jsx)("span", {
              children: FD("achievements:unlockedOn", {
                date: (0, zD.c)(kD.code, JD.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44634: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => uD,
      h: () => dD
    });
    var kD = FD(4323),
      sD = FD(1447),
      UD = FD(41669),
      xD = FD(1349);

    function dD(DD) {
      return `AchievementDifficulty-${DD}`
    }

    function uD(DD) {
      let {
        difficulty: JD,
        labelShown: FD = !0
      } = DD;
      const {
        t: uD
      } = (0, sD.I)(), pD = kD.h.indexOf(JD) + 1;
      return (0, xD.jsxs)("span", {
        className: `AchievementDifficultyPips ${dD(JD)}`,
        children: [(0, xD.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: kD.h.map(((DD, JD) => (0, xD.jsx)("span", {
            className: JD < pD ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, DD)))
        }), (0, xD.jsx)("span", {
          className: FD ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, UD.l)(uD, JD)
        })]
      })
    }
  },
  12636: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => SD,
      h: () => hD
    });
    var kD = FD(66),
      sD = FD(1319),
      UD = FD.n(sD),
      xD = FD(12639),
      dD = FD(4316),
      uD = FD(4323);
    const pD = new Map([
      [uD.W, () => FD.e(348).then((() => FD(44235))).then((DD => DD.default))]
    ]);
    async function zD(DD) {
      const JD = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pD).get(DD);
      return JD ? JD().catch((JD => (console.error(`Failed to load achievement art for ${DD}`, JD), null))) : null
    }
    var jD = FD(1788),
      tD = FD(2374),
      eD = FD(1349);
    const yD = new Map;

    function hD(DD) {
      return zD(DD).then((JD => {
        if (null !== JD) {
          yD.set(DD, JD);
          for (const DD of Object.values(JD))(0, tD.f)(DD)
        }
      }))
    }

    function rD(DD) {
      var JD;
      const [FD, sD] = (0, kD.useState)(null);
      return (0, kD.useEffect)((() => {
        if (null === DD || yD.has(DD) || ! function(DD) {
            return pD.has(DD)
          }(DD)) return;
        let JD = !0;
        return zD(DD).then((FD => {
          null !== FD && (yD.set(DD, FD), JD && sD({
            scope: DD,
            art: FD
          }))
        })), () => {
          JD = !1
        }
      }), [DD]), null === DD ? null : (null === FD || void 0 === FD ? void 0 : FD.scope) === DD ? FD.art : null !== (JD = yD.get(DD)) && void 0 !== JD ? JD : null
    }
    const GD = 128;
    let BD = 0;

    function LD(DD) {
      let {
        src: JD,
        silhouette: FD
      } = DD;
      const [sD] = (0, kD.useState)((() => BD++)), [UD, xD] = (0, kD.useState)(!1);
      if (UD) return null;
      const dD = `AchievementArtOutline${sD}${FD?"Silhouette":""}`;
      return (0, eD.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, eD.jsxs)("filter", {
          id: dD,
          colorInterpolationFilters: "sRGB",
          children: [(0, eD.jsx)("feComponentTransfer", {
            in: FD ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, eD.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, eD.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), FD ? (0, eD.jsxs)(eD.Fragment, {
            children: [(0, eD.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, eD.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, eD.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, eD.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, eD.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, dD), (0, eD.jsx)("image", {
          href: JD,
          width: GD,
          height: GD,
          filter: `url(#${dD})`,
          onError: () => {
            xD(!0)
          }
        })]
      })
    }
    const SD = (0, kD.memo)((function(DD) {
      let {
        scope: JD,
        id: FD,
        locked: kD,
        hidden: sD = !1,
        lockBadge: uD = !0,
        className: pD
      } = DD;
      const zD = rD(sD ? null : JD),
        tD = zD && Object.hasOwn(zD, FD) ? zD[FD] : null,
        yD = sD ? null : function(DD, JD) {
          var FD, kD;
          return null !== (FD = null === (kD = xD.f.getDefinition((0, dD.f)(DD, JD))) || void 0 === kD ? void 0 : kD.category) && void 0 !== FD ? FD : null
        }(JD, FD);
      return (0, eD.jsxs)("span", {
        className: UD()("AchievementIcon", yD && `AchievementTile-${yD}`, pD, {
          AchievementIconLocked: kD
        }),
        "aria-hidden": "true",
        children: [(0, eD.jsxs)("span", {
          className: "AchievementIconFace",
          children: [sD && (0, eD.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== tD && (0, eD.jsx)(LD, {
            src: tD,
            silhouette: kD
          }, tD)]
        }), kD && uD && (0, eD.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, eD.jsx)(jD.e, {
            name: "lock"
          })
        })]
      })
    }))
  },
  44657: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => dD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(1447),
      xD = FD(1349);

    function dD(DD) {
      let {
        value: JD,
        target: FD,
        compact: kD = !1
      } = DD;
      const {
        t: dD,
        selectedLanguage: uD
      } = (0, UD.I)(), pD = dD("achievements:progress", {
        value: JD.toLocaleString(uD.code),
        target: FD.toLocaleString(uD.code)
      });
      return (0, xD.jsxs)("div", {
        className: sD()("AchievementProgress", {
          Compact: kD
        }),
        children: [(0, xD.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": FD,
          "aria-valuenow": JD,
          "aria-valuetext": pD,
          children: (0, xD.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*JD/FD)}%`
            }
          })
        }), (0, xD.jsx)("span", {
          className: "AchievementProgressLabel",
          children: pD
        })]
      })
    }
  },
  55406: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => HD
    });
    var kD = FD(66),
      sD = FD(414),
      UD = FD(18),
      xD = FD(1324),
      dD = FD(1334),
      uD = FD(44559),
      pD = FD(2114),
      zD = FD(44567);

    function jD(DD) {
      switch (DD.kind) {
        case "unlock":
          return [DD.event.key];
        case "moreUnlocks":
          return DD.events.map((DD => DD.key));
        case "backfill":
          return DD.backfill.keys;
        case "claimed":
          return DD.claimed.keys
      }
    }

    function tD(DD, JD) {
      return "moreUnlocks" === DD.kind && "moreUnlocks" === JD.kind ? {
        kind: "moreUnlocks",
        events: [...DD.events, ...JD.events]
      } : "claimed" === DD.kind && "claimed" === JD.kind ? {
        kind: "claimed",
        claimed: (0, zD.f)(DD.claimed, JD.claimed)
      } : null
    }
    var eD = FD(2133),
      yD = (FD(41656), FD(1319)),
      hD = FD.n(yD),
      rD = FD(132),
      GD = FD(4316),
      BD = FD(12639),
      LD = FD(4323),
      SD = FD(1447),
      fD = FD(3057),
      nD = FD(3062),
      qD = FD(44600),
      ID = FD(44719),
      cD = FD(44670),
      CD = FD(12636),
      ZD = FD(44634),
      VD = FD(41669),
      bD = FD(44685),
      TD = FD(3935),
      iD = FD(1349);

    function mD(DD, JD) {
      var FD;
      const kD = null !== (FD = (0, rD.b)(JD.companions, DD)) && void 0 !== FD ? FD : null,
        sD = (0, bD.d)(JD, DD);
      if (sD) {
        const {
          scope: JD,
          id: FD,
          title: UD,
          description: xD,
          gameName: dD
        } = sD;
        return {
          key: DD,
          scope: JD,
          id: FD,
          title: UD,
          description: xD,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: dD,
          companion: kD
        }
      }
      const UD = (0, GD.j)(DD),
        xD = BD.f.getDefinition(DD);
      return UD && xD ? {
        key: DD,
        scope: UD.scope,
        id: UD.name,
        title: xD.title,
        description: xD.description,
        difficulty: (0, LD.I)(xD),
        claimXp: (0, LD.Q)(xD),
        reward: BD.f.getReward(DD),
        creatorGameName: null,
        companion: kD
      } : (console.warn(`No achievement ${DD} to announce`), null)
    }

    function KD(DD) {
      return DD.reduce(((DD, JD) => LD.h.indexOf(JD.difficulty) > LD.h.indexOf(DD.difficulty) ? JD : DD))
    }

    function ED(DD) {
      return DD.filter((DD => null !== DD && "" !== DD)).join(" \xb7 ")
    }

    function YD(DD, JD, FD, kD, sD, UD) {
      const xD = kD.length.toLocaleString(JD);
      if ("claimed" === FD.kind) {
        const sD = ED((0, VD.M)(DD, JD, FD.claimed.xp, FD.claimed.rewards)),
          UD = "" === sD ? null : sD;
        return 1 === kD.length ? {
          name: kD[0].title,
          happened: DD("achievements:toastClaimedOne"),
          gains: UD,
          description: null
        } : {
          name: DD("achievements:toastClaimedMany", {
            count: xD
          }),
          happened: null,
          gains: UD,
          description: null
        }
      }
      const dD = function(DD, JD, FD, kD) {
          const sD = FD.filter((DD => kD.unclaimed.includes(DD.key)));
          let UD = 0;
          for (const pD of sD) UD += pD.claimXp;
          const xD = DD => kD.rewardScopes.includes(DD.scope),
            [dD] = sD;
          if (1 === sD.length && dD.reward && !xD(dD)) return (0, VD.Q)(DD, JD, UD, [dD.reward], dD.scope);
          const uD = (0, zD.j)(sD.map((DD => xD(DD) ? DD.reward : null)));
          return (0, VD.Q)(DD, JD, UD, uD, null)
        }(DD, JD, kD, sD),
        uD = UD && null !== dD ? DD("achievements:toastToClaim", {
          what: dD
        }) : dD;
      if ("backfill" === FD.kind) return {
        name: (0, VD.I)(DD, JD, FD.backfill.scope, FD.backfill.keys),
        happened: null,
        gains: uD,
        description: null
      };
      if ("unlock" === FD.kind || 1 === kD.length) {
        const [JD] = kD;
        if (null !== JD.creatorGameName) return {
          name: JD.title,
          happened: (0, iD.jsxs)(iD.Fragment, {
            children: [(0, iD.jsx)(cD.f, {}), ED([DD("achievements:toastCreator"), JD.creatorGameName])]
          }),
          gains: null,
          description: JD.description
        };
        const FD = null === JD.companion ? DD("achievements:toastUnlocked") : DD("achievements:toastUnlockedWith", {
          name: JD.companion
        });
        return {
          name: JD.title,
          happened: (0, iD.jsxs)(iD.Fragment, {
            children: [(0, iD.jsx)(ZD.d, {
              difficulty: JD.difficulty,
              labelShown: !1
            }), FD]
          }),
          gains: uD,
          description: `${(0,VD.u)(DD,JD.scope)} \xb7 ${JD.description}`
        }
      }
      return {
        name: DD("achievements:toastMoreUnlocked", {
          count: xD
        }),
        happened: null,
        gains: uD,
        description: null
      }
    }

    function MD(DD, JD) {
      return "claimed" !== DD.kind && jD(DD).some((DD => JD.claimable.includes(DD)))
    }

    function ND(DD) {
      const JD = function(DD, JD) {
        const FD = jD(DD).flatMap((DD => {
          var FD;
          return JD.claimable.includes(DD) && null !== (FD = mD(DD, JD)) && void 0 !== FD ? FD : []
        }));
        return FD.length > 0 ? KD(FD).key : null
      }(DD, uD.achievementClientState.getSnapshot());
      null !== JD && (0, ID.g)(JD), xD.d.openPage(sD.u)
    }
    var aD = FD(4299);
    (0, eD.h)({
      View: function(DD) {
        let {
          toastKey: JD,
          card: FD,
          showKeys: sD,
          hide: UD
        } = DD;
        const {
          t: xD,
          selectedLanguage: dD
        } = (0, SD.I)(), uD = (0, qD.c)(), zD = MD(FD, uD);
        (0, kD.useEffect)((() => {
          sD && zD && pD.h.noteActionShown(JD, nD.H)
        }), [JD, FD, sD, zD]);
        const tD = jD(FD).flatMap((DD => {
          var JD;
          return null !== (JD = mD(DD, uD)) && void 0 !== JD ? JD : []
        }));
        if (0 === tD.length) return null;
        const eD = KD(tD),
          {
            name: yD,
            happened: rD,
            gains: GD,
            description: BD
          } = YD(xD, dD.code, FD, tD, uD, zD);
        return (0, iD.jsxs)(TD.e, {
          className: hD()("NotificationToastNamed AchievementNotificationToast", (0, ZD.h)(eD.difficulty)),
          children: [(0, iD.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, iD.jsx)(CD.d, {
              className: "AchievementNotificationToastIcon",
              scope: eD.scope,
              id: eD.id,
              locked: !1
            })
          }), (0, iD.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== BD && void 0 !== BD ? BD : void 0,
            children: [(0, iD.jsx)("div", {
              className: "NotificationToastName",
              children: yD
            }), [rD, GD].map(((DD, JD) => DD && (0, iD.jsx)("div", {
              className: "NotificationToastStatus",
              children: (0, iD.jsx)("span", {
                children: DD
              })
            }, JD)))]
          }), (0, iD.jsx)(fD.e, {
            action: zD ? {
              label: xD("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                ND(FD), UD()
              }
            } : null,
            showKeys: sD,
            hide: UD
          })]
        })
      },
      isClaimable: DD => MD(DD, uD.achievementClientState.getSnapshot()),
      show: ND
    });
    const RD = new class {
      constructor(DD) {
        this.options = DD, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(DD) {
        const JD = [DD.onUnlock((DD => {
          this.push(DD)
        })), DD.onBackfill((DD => {
          this.pushBackfill(DD)
        })), DD.onClaimed((DD => {
          this.pushClaimed(DD)
        })), DD.subscribe((() => {
          !0 === DD.getSnapshot().hidden && this.clear()
        })), pD.h.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const DD of JD) DD();
          this.clear()
        }
      }
      setHeld(DD) {
        this.isHeld = DD, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((DD => "claimed" === DD.kind)), pD.h.hideAchievements((DD => "claimed" !== DD.kind))
      }
      push(DD) {
        this.pending.push(DD), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(DD) {
        !this.options.isAchievementsMenuOpen() && DD.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: DD
        })
      }
      pushClaimed(DD) {
        DD.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: DD
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], pD.h.hideAchievements((() => !0))
      }
      flush() {
        const DD = this.pending.filter((DD => {
          var JD, FD, kD;
          return this.options.isAnnounceable(DD.key) && (null === (JD = null === (FD = (kD = this.options).announcesUnlock) || void 0 === FD ? void 0 : FD.call(kD, DD.key)) || void 0 === JD || JD)
        }));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const JD of DD) {
            const DD = this.getCards(),
              FD = DD.filter((DD => "unlock" === DD.kind)).length < 3 && !DD.some((DD => "moreUnlocks" === DD.kind));
            this.enqueue(FD ? {
              kind: "unlock",
              event: JD
            } : {
              kind: "moreUnlocks",
              events: [JD]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return pD.h.getToasts().flatMap((DD => "achievement" === DD.kind ? [DD.card] : []))
      }
      enqueue(DD) {
        for (const [JD, FD] of this.waiting.entries()) {
          const kD = tD(FD, DD);
          if (kD) return void(this.waiting[JD] = kD)
        }
        this.waiting.push(DD), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((DD => !pD.h.joinAchievement((JD => tD(JD, DD))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && pD.h.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [DD, ...JD] = this.waiting;
            this.waiting = JD, pD.h.showAchievement("moreUnlocks" === DD.kind && 1 === DD.events.length ? {
              kind: "unlock",
              event: DD.events[0]
            } : DD)
          }
      }
    }({
      isAchievementsMenuOpen: () => (0, dD.l)(xD.d.stack(), sD.u),
      isAnnounceable: DD => null !== mD(DD, uD.achievementClientState.getSnapshot()),
      announcesUnlock: aD.e,
      getShownLimit: () => UD.e.get("isTouchScreen") ? 2 : 3
    });

    function HD() {
      const {
        loadingOverlayVisible: DD,
        menuStack: JD
      } = (0, UD.p)(["loadingOverlayVisible", "menuStack"]), FD = (0, dD.l)(JD, sD.u);
      return (0, kD.useEffect)((() => {
        RD.setHeld(DD || FD)
      }), [DD, FD]), (0, kD.useEffect)((() => RD.attach(uD.achievementClientState)), []), (0, kD.useEffect)((() => {
        FD && RD.achievementsMenuOpened()
      }), [FD]), null
    }
  },
  44600: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => jD,
      c: () => pD,
      f: () => eD
    });
    var kD = FD(66),
      sD = FD(44559);

    function UD(DD) {
      let {
        achRarities: JD
      } = DD;
      return new Map(Object.entries(JD).map((DD => {
        let [JD, {
          achPercent: FD,
          achTier: kD
        }] = DD;
        return [JD, {
          percent: FD,
          tier: kD
        }]
      })))
    }
    var xD = FD(1927),
      dD = FD(1393),
      uD = FD(18);

    function pD() {
      const [DD, JD] = (0, kD.useState)((() => sD.achievementClientState.getSnapshot()));
      return (0, kD.useEffect)((() => (JD(sD.achievementClientState.getSnapshot()), sD.achievementClientState.subscribe((() => {
        JD(sD.achievementClientState.getSnapshot())
      })))), []), DD
    }
    const zD = new class {
      constructor(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = DD, this.now = JD, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      load() {
        const DD = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && DD - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = DD, this.fetchRarities().then((DD => {
          this.mocked || this.set(UD(DD))
        }), (DD => {
          console.error("Failed to load achievement rarities", DD)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(DD) {
        this.mocked = !0, this.set(UD(DD))
      }
      set(DD) {
        this.rarities = DD;
        for (const JD of this.listeners) JD()
      }
    }((async () => xD.b.makeSocialApiRequest("/social/get-achievement-rarity", await dD.userContextManager.getCurrentUserContext())));

    function jD() {
      const [DD, JD] = (0, kD.useState)((() => zD.get()));
      return (0, kD.useEffect)((() => (zD.load(), JD(zD.get()), zD.subscribe((() => {
        JD(zD.get())
      })))), []), DD
    }
    const tD = (0, kD.createContext)(null);

    function eD() {
      const DD = (0, kD.useContext)(tD),
        {
          gameState: JD
        } = (0, uD.p)(["gameState"]),
        {
          hasRecord: FD
        } = pD();
      return null !== DD && void 0 !== DD ? DD : "inGame" === JD && FD
    }
  },
  41669: (DD, JD, FD) => {
    FD.d(JD, {
      A: () => nD,
      E: () => hD,
      I: () => pD,
      M: () => tD,
      Q: () => eD,
      S: () => jD,
      W: () => ID,
      c: () => SD,
      f: () => fD,
      g: () => uD,
      k: () => GD,
      l: () => yD,
      n: () => qD,
      q: () => BD,
      t: () => LD,
      u: () => xD,
      x: () => rD
    });
    var kD = FD(4323),
      sD = FD(4316),
      UD = FD(4941);

    function xD(DD, JD) {
      return DD(`achievements:set_${JD}`)
    }
    const dD = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function uD(DD, JD, FD) {
      let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const UD = DD(dD[JD], {
        game: xD(DD, FD),
        minutes: kD.o
      });
      return null === sD ? UD : DD("achievements:countsInWithMaxPerMinute", {
        where: UD,
        max: sD
      })
    }

    function pD(DD, JD, FD, UD) {
      const dD = UD.filter((DD => {
        var JD;
        return (null === (JD = (0, sD.j)(DD)) || void 0 === JD ? void 0 : JD.scope) === FD
      })).length;
      if (FD === kD.W) return 1 === dD ? DD("achievements:toastBackfillAccountOne") : DD("achievements:toastBackfillAccountMany", {
        count: dD.toLocaleString(JD)
      });
      const uD = xD(DD, FD);
      return 1 === dD ? DD("achievements:toastBackfillOne", {
        game: uD
      }) : DD("achievements:toastBackfillMany", {
        count: dD.toLocaleString(JD),
        game: uD
      })
    }

    function zD(DD, JD, FD) {
      const kD = FD.amount.toLocaleString(JD);
      return 1 === FD.amount ? DD(`achievements:reward_${FD.currency}_one`, {
        count: kD
      }) : DD(`achievements:reward_${FD.currency}_many`, {
        count: kD
      })
    }

    function jD(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return FD <= 0 || null === (0, UD.c)(kD) ? null : DD("achievements:seasonPassXp", {
        xp: FD.toLocaleString(JD)
      })
    }

    function tD(DD, JD, FD, kD) {
      const sD = jD(DD, JD, FD),
        UD = null === sD ? [] : [sD];
      for (const xD of kD) UD.push(zD(DD, JD, xD));
      return UD
    }

    function eD(DD, JD, FD, kD, sD) {
      const UD = tD(DD, JD, FD, kD);
      if (0 === UD.length) return null;
      const dD = 1 === UD.length ? UD[0] : DD("achievements:claimAnd", {
        first: UD.slice(0, -1).join(", "),
        last: UD.at(-1)
      });
      return null === sD ? dD : DD("achievements:toastClaimIn", {
        what: dD,
        game: xD(DD, sD)
      })
    }

    function yD(DD, JD) {
      return DD(`achievements:difficulty_${JD}`)
    }

    function hD(DD, JD) {
      return JD.hidden ? DD("achievements:secretTitle") : JD.definition.title
    }

    function rD(DD, JD) {
      return DD("achievements:tier", {
        tier: `${JD.index}/${JD.count}`
      })
    }

    function GD(DD, JD) {
      return JD.hidden ? JD.definition.hint ? DD("achievements:secretHint", {
        hint: JD.definition.hint
      }) : "" : JD.definition.description
    }

    function BD(DD, JD) {
      return null !== JD.unlockedAt || JD.hidden || null === JD.progressLimit ? null : DD(`achievements:progressLimit_${JD.progressLimit}`)
    }

    function LD(DD, JD, FD) {
      const kD = DD(`achievements:rarity_${FD.tier}`);
      if (FD.percent > 0 && FD.percent < .1) return DD("achievements:rarityUnderTenth", {
        tier: kD
      });
      const sD = FD.percent < 1 ? 1 : 0;
      return DD("achievements:rarityLine", {
        tier: kD,
        percent: (Math.floor(FD.percent * 10 ** sD) / 10 ** sD).toLocaleString(JD, {
          maximumFractionDigits: sD
        })
      })
    }

    function SD(DD, JD) {
      return new Date(1e3 * JD).toLocaleDateString(DD, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function fD(DD, JD) {
      return new Date(JD).toLocaleDateString(DD, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function nD(DD, JD, FD) {
      return DD(`achievements:timeLeft_${FD.unit}`, {
        count: FD.count.toLocaleString(JD)
      })
    }

    function qD(DD, JD, FD) {
      return DD("achievements:endsIn", {
        time: nD(DD, JD, FD)
      })
    }

    function ID(DD, JD, FD) {
      return DD("achievements:levelProgress", {
        value: FD.xpIntoLevel.toLocaleString(JD),
        target: FD.xpForNextLevel.toLocaleString(JD),
        next: (FD.level + 1).toLocaleString(JD)
      })
    }
  },
  41656: (DD, JD, FD) => {
    const kD = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, FD(1447).e)(kD)
  },
  44719: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => dD,
      e: () => xD,
      g: () => UD
    });
    const kD = 5e3;
    let sD = null;

    function UD(DD) {
      sD = {
        key: DD,
        atMs: performance.now()
      }
    }

    function xD() {
      return sD && performance.now() - sD.atMs < kD ? sD.key : null
    }

    function dD() {
      sD = null
    }
  },
  44685: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD,
      e: () => UD
    });
    var kD = FD(4316);

    function sD(DD, JD) {
      let FD = 0;
      for (const UD in DD.unlocks) {
        var sD;
        (null === (sD = (0, kD.j)(UD)) || void 0 === sD ? void 0 : sD.scope) === JD && FD++
      }
      return FD
    }

    function UD(DD) {
      const {
        creatorSet: JD
      } = DD, FD = [];
      if (JD) {
        const {
          scope: UD,
          name: xD
        } = JD.game, dD = JD.achievements.map((JD => {
          const FD = (0, kD.f)(UD, JD.id),
            sD = Object.hasOwn(DD.unlocks, FD) ? DD.unlocks[FD] : null,
            xD = Object.hasOwn(DD.counters, FD) ? DD.counters[FD] : 0;
          return {
            key: FD,
            scope: UD,
            id: JD.id,
            title: JD.title,
            description: JD.description,
            unlockedAt: sD,
            progress: null === sD && void 0 !== JD.target ? {
              value: Math.min(xD, JD.target),
              target: JD.target
            } : null
          }
        }));
        FD.push({
          scope: UD,
          name: xD,
          current: !0,
          unlocked: sD(DD, UD),
          total: dD.length,
          achievements: [...dD.filter((DD => null !== DD.unlockedAt)), ...dD.filter((DD => null === DD.unlockedAt))]
        })
      }
      for (const kD of DD.creatorGames) kD.scope !== (null === JD || void 0 === JD ? void 0 : JD.game.scope) && FD.push({
        scope: kD.scope,
        name: kD.name,
        current: !1,
        unlocked: sD(DD, kD.scope),
        total: null,
        achievements: []
      });
      return FD
    }

    function xD(DD, JD) {
      const FD = (0, kD.j)(JD);
      if (!FD || !(0, kD.g)(FD.scope)) return null;
      const [sD] = UD(DD), xD = null !== sD && void 0 !== sD && sD.current && sD.scope === FD.scope ? sD.achievements.find((DD => DD.key === JD)) : void 0;
      return xD ? {
        ...xD,
        gameName: sD.name
      } : null
    }
  },
  38950: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => kD
    });
    const kD = 10
  },
  44679: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);