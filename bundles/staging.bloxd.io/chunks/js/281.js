export const id = 281;
export const ids = [279, 281];
export const modules = {
  43341: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => wO,
      f: () => tO
    });
    EO(43346);
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(1358),
      dO = EO(1431),
      BO = EO(40940),
      HO = EO(43330),
      QO = EO(40957),
      hO = EO(43355),
      VO = EO(1265);

    function tO() {
      const {
        t: OO
      } = (0, nO.B)();
      return (0, VO.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: OO("achievements:unverifiedHint"),
        children: OO("achievements:unverified")
      })
    }

    function gO(OO) {
      let {
        snapshot: yO
      } = OO;
      const {
        t: EO,
        selectedLanguage: kO
      } = (0, nO.B)(), LO = kO.code, dO = (0, hO.f)(yO);
      return (0, VO.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, VO.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === dO.length ? EO("achievements:creatorGamesEmpty") : EO("achievements:creatorGamesNotice")
        }), dO.map((OO => (0, VO.jsxs)("section", {
          className: zO()("AchievementCreatorGame", {
            Current: OO.current
          }),
          children: [(0, VO.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, VO.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: OO.name
            }), (0, VO.jsx)(tO, {}), (0, VO.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === OO.total ? EO("achievements:creatorUnlockedCount", {
                count: OO.unlocked.toLocaleString(LO)
              }) : EO("achievements:unlockedCount", {
                unlocked: OO.unlocked.toLocaleString(LO),
                total: OO.total.toLocaleString(LO)
              })
            })]
          }), OO.achievements.map((OO => (0, VO.jsx)(bO, {
            view: OO
          }, OO.key)))]
        }, OO.scope)))]
      })
    }
    const wO = (0, kO.memo)((function(OO) {
      let {
        snapshot: yO
      } = OO;
      const {
        t: EO
      } = (0, nO.B)();
      return 0 === (0, hO.f)(yO).length ? null : (0, VO.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, VO.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: EO("achievements:creatorGames")
        }), (0, VO.jsx)(gO, {
          snapshot: yO
        })]
      })
    }));

    function bO(OO) {
      let {
        view: yO
      } = OO;
      const {
        t: EO,
        selectedLanguage: kO
      } = (0, nO.B)(), LO = null === yO.unlockedAt;
      return (0, VO.jsxs)(dO.b, {
        level: 2,
        surface: LO ? "panel" : "card",
        className: zO()("AchievementRow", {
          Locked: LO
        }),
        children: [(0, VO.jsx)(BO.d, {
          className: "AchievementRowIcon",
          scope: yO.scope,
          id: yO.id,
          locked: LO
        }), (0, VO.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, VO.jsx)("span", {
            className: "AchievementRowTitle",
            children: yO.title
          }), (0, VO.jsx)("span", {
            className: "AchievementRowDescription",
            children: yO.description
          }), (0, VO.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [yO.progress && (0, VO.jsx)(HO.b, {
              value: yO.progress.value,
              target: yO.progress.target
            }), null !== yO.unlockedAt && (0, VO.jsx)("span", {
              children: EO("achievements:unlockedOn", {
                date: (0, QO.d)(kO.code, yO.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  43301: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => BO,
      i: () => dO
    });
    var kO = EO(4230),
      LO = EO(1358),
      zO = EO(40957),
      nO = EO(1265);

    function dO(OO) {
      return `AchievementDifficulty-${OO}`
    }

    function BO(OO) {
      let {
        difficulty: yO,
        labelShown: EO = !0
      } = OO;
      const {
        t: BO
      } = (0, LO.B)(), HO = kO.e.indexOf(yO) + 1;
      return (0, nO.jsxs)("span", {
        className: `AchievementDifficultyPips ${dO(yO)}`,
        children: [(0, nO.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: kO.e.map(((OO, yO) => (0, nO.jsx)("span", {
            className: yO < HO ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, OO)))
        }), (0, nO.jsx)("span", {
          className: EO ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, zO.o)(BO, yO)
        })]
      })
    }
  },
  40940: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => DO
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(40942),
      dO = EO(4226),
      BO = EO(4230);
    const HO = new Map([
      [BO.ib, () => EO.e(348).then((() => EO(54031))).then((OO => OO.default))]
    ]);
    var QO = EO(1674),
      hO = EO(1265);
    const VO = new Map;

    function tO(OO) {
      var yO;
      const [EO, LO] = (0, kO.useState)(null);
      return (0, kO.useEffect)((() => {
        if (null === OO || VO.has(OO) || ! function(OO) {
            return HO.has(OO)
          }(OO)) return;
        let yO = !0;
        return async function(OO) {
          const yO = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HO).get(OO);
          return yO ? yO().catch((yO => (console.error(`Failed to load achievement art for ${OO}`, yO), null))) : null
        }(OO).then((EO => {
          null !== EO && (VO.set(OO, EO), yO && LO({
            scope: OO,
            art: EO
          }))
        })), () => {
          yO = !1
        }
      }), [OO]), null === OO ? null : (null === EO || void 0 === EO ? void 0 : EO.scope) === OO ? EO.art : null !== (yO = VO.get(OO)) && void 0 !== yO ? yO : null
    }
    const gO = 128;
    let wO = 0;

    function bO(OO) {
      let {
        src: yO,
        silhouette: EO
      } = OO;
      const [LO] = (0, kO.useState)((() => wO++)), [zO, nO] = (0, kO.useState)(!1);
      if (zO) return null;
      const dO = `AchievementArtOutline${LO}${EO?"Silhouette":""}`;
      return (0, hO.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, hO.jsxs)("filter", {
          id: dO,
          colorInterpolationFilters: "sRGB",
          children: [(0, hO.jsx)("feComponentTransfer", {
            in: EO ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, hO.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, hO.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), EO ? (0, hO.jsxs)(hO.Fragment, {
            children: [(0, hO.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, hO.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, hO.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, hO.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, hO.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, dO), (0, hO.jsx)("image", {
          href: yO,
          width: gO,
          height: gO,
          filter: `url(#${dO})`,
          onError: () => {
            nO(!0)
          }
        })]
      })
    }
    const DO = (0, kO.memo)((function(OO) {
      let {
        scope: yO,
        id: EO,
        locked: kO,
        hidden: LO = !1,
        lockBadge: BO = !0,
        className: HO
      } = OO;
      const VO = tO(LO ? null : yO),
        gO = VO && Object.hasOwn(VO, EO) ? VO[EO] : null,
        wO = LO ? null : function(OO, yO) {
          var EO, kO;
          return null !== (EO = null === (kO = nO.f.getDefinition((0, dO.c)(OO, yO))) || void 0 === kO ? void 0 : kO.category) && void 0 !== EO ? EO : null
        }(yO, EO);
      return (0, hO.jsxs)("span", {
        className: zO()("AchievementIcon", wO && `AchievementTile-${wO}`, HO, {
          AchievementIconLocked: kO
        }),
        "aria-hidden": "true",
        children: [(0, hO.jsxs)("span", {
          className: "AchievementIconFace",
          children: [LO && (0, hO.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== gO && (0, hO.jsx)(bO, {
            src: gO,
            silhouette: kO
          }, gO)]
        }), kO && BO && (0, hO.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, hO.jsx)(QO.c, {
            name: "lock"
          })
        })]
      })
    }))
  },
  43330: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => dO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(1358),
      nO = EO(1265);

    function dO(OO) {
      let {
        value: yO,
        target: EO,
        compact: kO = !1
      } = OO;
      const {
        t: dO,
        selectedLanguage: BO
      } = (0, zO.B)(), HO = dO("achievements:progress", {
        value: yO.toLocaleString(BO.code),
        target: EO.toLocaleString(BO.code)
      });
      return (0, nO.jsxs)("div", {
        className: LO()("AchievementProgress", {
          Compact: kO
        }),
        children: [(0, nO.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": EO,
          "aria-valuenow": yO,
          "aria-valuetext": HO,
          children: (0, nO.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*yO/EO)}%`
            }
          })
        }), (0, nO.jsx)("span", {
          className: "AchievementProgressLabel",
          children: HO
        })]
      })
    }
  },
  54411: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => IO
    });
    var kO = EO(58),
      LO = EO(399),
      zO = EO(21),
      nO = EO(1235),
      dO = EO(1245),
      BO = EO(43237),
      HO = EO(1986),
      QO = EO(43243);

    function hO(OO) {
      switch (OO.kind) {
        case "unlock":
          return [OO.event.key];
        case "moreUnlocks":
          return OO.events.map((OO => OO.key));
        case "backfill":
          return OO.backfill.keys;
        case "claimed":
          return OO.claimed.keys
      }
    }

    function VO(OO, yO) {
      return "moreUnlocks" === OO.kind && "moreUnlocks" === yO.kind ? {
        kind: "moreUnlocks",
        events: [...OO.events, ...yO.events]
      } : "claimed" === OO.kind && "claimed" === yO.kind ? {
        kind: "claimed",
        claimed: (0, QO.h)(OO.claimed, yO.claimed)
      } : null
    }
    var tO = EO(2003),
      gO = (EO(40928), EO(1230)),
      wO = EO.n(gO),
      bO = EO(118),
      DO = EO(4226),
      UO = EO(40942),
      RO = EO(4230),
      KO = EO(1358),
      cO = EO(2811),
      FO = EO(2817),
      fO = EO(43279),
      GO = EO(43380),
      ZO = EO(43341),
      vO = EO(40940),
      JO = EO(43301),
      pO = EO(40957),
      mO = EO(43355),
      jO = EO(3866),
      sO = EO(1265);

    function oO(OO, yO) {
      var EO;
      const kO = null !== (EO = (0, bO.e)(yO.companions, OO)) && void 0 !== EO ? EO : null,
        LO = (0, mO.d)(yO, OO);
      if (LO) {
        const {
          scope: yO,
          id: EO,
          title: zO,
          description: nO,
          gameName: dO
        } = LO;
        return {
          key: OO,
          scope: yO,
          id: EO,
          title: zO,
          description: nO,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: dO,
          companion: kO
        }
      }
      const zO = (0, DO.e)(OO),
        nO = UO.f.getDefinition(OO);
      return zO && nO ? {
        key: OO,
        scope: zO.scope,
        id: zO.name,
        title: nO.title,
        description: nO.description,
        difficulty: (0, RO.N)(nO),
        claimXp: (0, RO.eb)(nO),
        reward: UO.f.getReward(OO),
        creatorGameName: null,
        companion: kO
      } : (console.warn(`No achievement ${OO} to announce`), null)
    }

    function iO(OO) {
      return OO.reduce(((OO, yO) => RO.e.indexOf(yO.difficulty) > RO.e.indexOf(OO.difficulty) ? yO : OO))
    }

    function lO(OO) {
      return OO.filter((OO => null !== OO && "" !== OO)).join(" \xb7 ")
    }

    function TO(OO, yO, EO, kO, LO, zO) {
      const nO = kO.length.toLocaleString(yO);
      if ("claimed" === EO.kind) {
        const LO = lO((0, pO.O)(OO, yO, EO.claimed.xp, EO.claimed.rewards)),
          zO = "" === LO ? null : LO;
        return 1 === kO.length ? {
          name: kO[0].title,
          happened: OO("achievements:toastClaimedOne"),
          gains: zO,
          description: null
        } : {
          name: OO("achievements:toastClaimedMany", {
            count: nO
          }),
          happened: null,
          gains: zO,
          description: null
        }
      }
      const dO = function(OO, yO, EO, kO) {
          const LO = EO.filter((OO => kO.unclaimed.includes(OO.key)));
          let zO = 0;
          for (const HO of LO) zO += HO.claimXp;
          const nO = OO => kO.rewardScopes.includes(OO.scope),
            [dO] = LO;
          if (1 === LO.length && dO.reward && !nO(dO)) return (0, pO.R)(OO, yO, zO, [dO.reward], dO.scope);
          const BO = (0, QO.i)(LO.map((OO => nO(OO) ? OO.reward : null)));
          return (0, pO.R)(OO, yO, zO, BO, null)
        }(OO, yO, kO, LO),
        BO = zO && null !== dO ? OO("achievements:toastToClaim", {
          what: dO
        }) : dO;
      if ("backfill" === EO.kind) return {
        name: (0, pO.L)(OO, yO, EO.backfill.scope, EO.backfill.keys),
        happened: null,
        gains: BO,
        description: null
      };
      if ("unlock" === EO.kind || 1 === kO.length) {
        const [yO] = kO;
        if (null !== yO.creatorGameName) return {
          name: yO.title,
          happened: (0, sO.jsxs)(sO.Fragment, {
            children: [(0, sO.jsx)(ZO.f, {}), lO([OO("achievements:toastCreator"), yO.creatorGameName])]
          }),
          gains: null,
          description: yO.description
        };
        const EO = null === yO.companion ? OO("achievements:toastUnlocked") : OO("achievements:toastUnlockedWith", {
          name: yO.companion
        });
        return {
          name: yO.title,
          happened: (0, sO.jsxs)(sO.Fragment, {
            children: [(0, sO.jsx)(JO.e, {
              difficulty: yO.difficulty,
              labelShown: !1
            }), EO]
          }),
          gains: BO,
          description: `${(0,pO.x)(OO,yO.scope)} \xb7 ${yO.description}`
        }
      }
      return {
        name: OO("achievements:toastMoreUnlocked", {
          count: nO
        }),
        happened: null,
        gains: BO,
        description: null
      }
    }

    function uO(OO, yO) {
      return "claimed" !== OO.kind && hO(OO).some((OO => yO.claimable.includes(OO)))
    }

    function qO(OO) {
      const yO = function(OO, yO) {
        const EO = hO(OO).flatMap((OO => {
          var EO;
          return yO.claimable.includes(OO) && null !== (EO = oO(OO, yO)) && void 0 !== EO ? EO : []
        }));
        return EO.length > 0 ? iO(EO).key : null
      }(OO, BO.achievementClientState.getSnapshot());
      null !== yO && (0, GO.i)(yO), nO.c.openPage(LO.u)
    }
    var xO = EO(4213);
    (0, tO.i)({
      View: function(OO) {
        let {
          toastKey: yO,
          card: EO,
          showKeys: LO,
          hide: zO
        } = OO;
        const {
          t: nO,
          selectedLanguage: dO
        } = (0, KO.B)(), BO = (0, fO.f)(), QO = uO(EO, BO);
        (0, kO.useEffect)((() => {
          LO && QO && HO.k.noteActionShown(yO, FO.O)
        }), [yO, EO, LO, QO]);
        const VO = hO(EO).flatMap((OO => {
          var yO;
          return null !== (yO = oO(OO, BO)) && void 0 !== yO ? yO : []
        }));
        if (0 === VO.length) return null;
        const tO = iO(VO),
          {
            name: gO,
            happened: bO,
            gains: DO,
            description: UO
          } = TO(nO, dO.code, EO, VO, BO, QO);
        return (0, sO.jsxs)(jO.b, {
          className: wO()("NotificationToastNamed AchievementNotificationToast", (0, JO.i)(tO.difficulty)),
          children: [(0, sO.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, sO.jsx)(vO.d, {
              className: "AchievementNotificationToastIcon",
              scope: tO.scope,
              id: tO.id,
              locked: !1
            })
          }), (0, sO.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== UO && void 0 !== UO ? UO : void 0,
            children: [(0, sO.jsx)("div", {
              className: "NotificationToastName",
              children: gO
            }), [bO, DO].map(((OO, yO) => OO && (0, sO.jsx)("div", {
              className: "NotificationToastStatus",
              children: (0, sO.jsx)("span", {
                children: OO
              })
            }, yO)))]
          }), (0, sO.jsx)(cO.d, {
            action: QO ? {
              label: nO("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                qO(EO), zO()
              }
            } : null,
            showKeys: LO,
            hide: zO
          })]
        })
      },
      isClaimable: OO => uO(OO, BO.achievementClientState.getSnapshot()),
      show: qO
    });
    const NO = new class {
      constructor(OO) {
        this.options = OO, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(OO) {
        const yO = [OO.onUnlock((OO => {
          this.push(OO)
        })), OO.onBackfill((OO => {
          this.pushBackfill(OO)
        })), OO.onClaimed((OO => {
          this.pushClaimed(OO)
        })), OO.subscribe((() => {
          !0 === OO.getSnapshot().hidden && this.clear()
        })), HO.k.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const OO of yO) OO();
          this.clear()
        }
      }
      setHeld(OO) {
        this.isHeld = OO, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((OO => "claimed" === OO.kind)), HO.k.hideAchievements((OO => "claimed" !== OO.kind))
      }
      push(OO) {
        this.pending.push(OO), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(OO) {
        !this.options.isAchievementsMenuOpen() && OO.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: OO
        })
      }
      pushClaimed(OO) {
        OO.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: OO
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], HO.k.hideAchievements((() => !0))
      }
      flush() {
        const OO = this.pending.filter((OO => {
          var yO, EO, kO;
          return this.options.isAnnounceable(OO.key) && (null === (yO = null === (EO = (kO = this.options).announcesUnlock) || void 0 === EO ? void 0 : EO.call(kO, OO.key)) || void 0 === yO || yO)
        }));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const yO of OO) {
            const OO = this.getCards(),
              EO = OO.filter((OO => "unlock" === OO.kind)).length < 3 && !OO.some((OO => "moreUnlocks" === OO.kind));
            this.enqueue(EO ? {
              kind: "unlock",
              event: yO
            } : {
              kind: "moreUnlocks",
              events: [yO]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return HO.k.getToasts().flatMap((OO => "achievement" === OO.kind ? [OO.card] : []))
      }
      enqueue(OO) {
        for (const [yO, EO] of this.waiting.entries()) {
          const kO = VO(EO, OO);
          if (kO) return void(this.waiting[yO] = kO)
        }
        this.waiting.push(OO), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((OO => !HO.k.joinAchievement((yO => VO(yO, OO))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && HO.k.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [OO, ...yO] = this.waiting;
            this.waiting = yO, HO.k.showAchievement("moreUnlocks" === OO.kind && 1 === OO.events.length ? {
              kind: "unlock",
              event: OO.events[0]
            } : OO)
          }
      }
    }({
      isAchievementsMenuOpen: () => (0, dO.l)(nO.c.stack(), LO.u),
      isAnnounceable: OO => null !== oO(OO, BO.achievementClientState.getSnapshot()),
      announcesUnlock: xO.g,
      getShownLimit: () => zO.e.get("isTouchScreen") ? 2 : 3
    });

    function IO() {
      const {
        loadingOverlayVisible: OO,
        menuStack: yO
      } = (0, zO.r)(["loadingOverlayVisible", "menuStack"]), EO = (0, dO.l)(yO, LO.u);
      return (0, kO.useEffect)((() => {
        NO.setHeld(OO || EO)
      }), [OO, EO]), (0, kO.useEffect)((() => NO.attach(BO.achievementClientState)), []), (0, kO.useEffect)((() => {
        EO && NO.achievementsMenuOpened()
      }), [EO]), null
    }
  },
  43279: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => hO,
      f: () => HO,
      i: () => tO
    });
    var kO = EO(58),
      LO = EO(43237);

    function zO(OO) {
      let {
        achRarities: yO
      } = OO;
      return new Map(Object.entries(yO).map((OO => {
        let [yO, {
          achPercent: EO,
          achTier: kO
        }] = OO;
        return [yO, {
          percent: EO,
          tier: kO
        }]
      })))
    }
    var nO = EO(1812),
      dO = EO(1286),
      BO = EO(21);

    function HO() {
      const [OO, yO] = (0, kO.useState)((() => LO.achievementClientState.getSnapshot()));
      return (0, kO.useEffect)((() => (yO(LO.achievementClientState.getSnapshot()), LO.achievementClientState.subscribe((() => {
        yO(LO.achievementClientState.getSnapshot())
      })))), []), OO
    }
    const QO = new class {
      constructor(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = OO, this.now = yO, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      load() {
        const OO = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && OO - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = OO, this.fetchRarities().then((OO => {
          this.mocked || this.set(zO(OO))
        }), (OO => {
          console.error("Failed to load achievement rarities", OO)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(OO) {
        this.mocked = !0, this.set(zO(OO))
      }
      set(OO) {
        this.rarities = OO;
        for (const yO of this.listeners) yO()
      }
    }((async () => nO.d.makeSocialApiRequest("/social/get-achievement-rarity", await dO.userContextManager.getCurrentUserContext())));

    function hO() {
      const [OO, yO] = (0, kO.useState)((() => QO.get()));
      return (0, kO.useEffect)((() => (QO.load(), yO(QO.get()), QO.subscribe((() => {
        yO(QO.get())
      })))), []), OO
    }
    const VO = (0, kO.createContext)(null);

    function tO() {
      const OO = (0, kO.useContext)(VO),
        {
          gameState: yO
        } = (0, BO.r)(["gameState"]),
        {
          hasRecord: EO
        } = HO();
      return null !== OO && void 0 !== OO ? OO : "inGame" === yO && EO
    }
  },
  40957: (OO, yO, EO) => {
    EO.d(yO, {
      B: () => bO,
      F: () => FO,
      J: () => wO,
      L: () => HO,
      O: () => VO,
      R: () => tO,
      V: () => hO,
      W: () => GO,
      d: () => KO,
      e: () => cO,
      i: () => BO,
      l: () => DO,
      o: () => gO,
      p: () => fO,
      r: () => UO,
      v: () => RO,
      x: () => nO
    });
    var kO = EO(4230),
      LO = EO(4226),
      zO = EO(4819);

    function nO(OO, yO) {
      return OO(`achievements:set_${yO}`)
    }
    const dO = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function BO(OO, yO, EO) {
      let LO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const zO = OO(dO[yO], {
        game: nO(OO, EO),
        minutes: kO.j
      });
      return null === LO ? zO : OO("achievements:countsInWithMaxPerMinute", {
        where: zO,
        max: LO
      })
    }

    function HO(OO, yO, EO, zO) {
      const dO = zO.filter((OO => {
        var yO;
        return (null === (yO = (0, LO.e)(OO)) || void 0 === yO ? void 0 : yO.scope) === EO
      })).length;
      if (EO === kO.ib) return 1 === dO ? OO("achievements:toastBackfillAccountOne") : OO("achievements:toastBackfillAccountMany", {
        count: dO.toLocaleString(yO)
      });
      const BO = nO(OO, EO);
      return 1 === dO ? OO("achievements:toastBackfillOne", {
        game: BO
      }) : OO("achievements:toastBackfillMany", {
        count: dO.toLocaleString(yO),
        game: BO
      })
    }

    function QO(OO, yO, EO) {
      const kO = EO.amount.toLocaleString(yO);
      return 1 === EO.amount ? OO(`achievements:reward_${EO.currency}_one`, {
        count: kO
      }) : OO(`achievements:reward_${EO.currency}_many`, {
        count: kO
      })
    }

    function hO(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return EO <= 0 || null === (0, zO.d)(kO) ? null : OO("achievements:seasonPassXp", {
        xp: EO.toLocaleString(yO)
      })
    }

    function VO(OO, yO, EO, kO) {
      const LO = hO(OO, yO, EO),
        zO = null === LO ? [] : [LO];
      for (const nO of kO) zO.push(QO(OO, yO, nO));
      return zO
    }

    function tO(OO, yO, EO, kO, LO) {
      const zO = VO(OO, yO, EO, kO);
      if (0 === zO.length) return null;
      const dO = 1 === zO.length ? zO[0] : OO("achievements:claimAnd", {
        first: zO.slice(0, -1).join(", "),
        last: zO.at(-1)
      });
      return null === LO ? dO : OO("achievements:toastClaimIn", {
        what: dO,
        game: nO(OO, LO)
      })
    }

    function gO(OO, yO) {
      return OO(`achievements:difficulty_${yO}`)
    }

    function wO(OO, yO) {
      return yO.hidden ? OO("achievements:secretTitle") : yO.definition.title
    }

    function bO(OO, yO) {
      return OO("achievements:tier", {
        tier: `${yO.index}/${yO.count}`
      })
    }

    function DO(OO, yO) {
      return yO.hidden ? yO.definition.hint ? OO("achievements:secretHint", {
        hint: yO.definition.hint
      }) : "" : yO.definition.description
    }

    function UO(OO, yO) {
      return null !== yO.unlockedAt || yO.hidden || null === yO.progressLimit ? null : OO(`achievements:progressLimit_${yO.progressLimit}`)
    }

    function RO(OO, yO, EO) {
      const kO = OO(`achievements:rarity_${EO.tier}`);
      if (EO.percent > 0 && EO.percent < .1) return OO("achievements:rarityUnderTenth", {
        tier: kO
      });
      const LO = EO.percent < 1 ? 1 : 0;
      return OO("achievements:rarityLine", {
        tier: kO,
        percent: (Math.floor(EO.percent * 10 ** LO) / 10 ** LO).toLocaleString(yO, {
          maximumFractionDigits: LO
        })
      })
    }

    function KO(OO, yO) {
      return new Date(1e3 * yO).toLocaleDateString(OO, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function cO(OO, yO) {
      return new Date(yO).toLocaleDateString(OO, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function FO(OO, yO, EO) {
      return OO(`achievements:timeLeft_${EO.unit}`, {
        count: EO.count.toLocaleString(yO)
      })
    }

    function fO(OO, yO, EO) {
      return OO("achievements:endsIn", {
        time: FO(OO, yO, EO)
      })
    }

    function GO(OO, yO, EO) {
      return OO("achievements:levelProgress", {
        value: EO.xpIntoLevel.toLocaleString(yO),
        target: EO.xpForNextLevel.toLocaleString(yO),
        next: (EO.level + 1).toLocaleString(yO)
      })
    }
  },
  40928: (OO, yO, EO) => {
    const kO = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, EO(1358).d)(kO)
  },
  43380: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => dO,
      f: () => nO,
      i: () => zO
    });
    const kO = 5e3;
    let LO = null;

    function zO(OO) {
      LO = {
        key: OO,
        atMs: performance.now()
      }
    }

    function nO() {
      return LO && performance.now() - LO.atMs < kO ? LO.key : null
    }

    function dO() {
      LO = null
    }
  },
  43355: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO,
      f: () => zO
    });
    var kO = EO(4226);

    function LO(OO, yO) {
      let EO = 0;
      for (const zO in OO.unlocks) {
        var LO;
        (null === (LO = (0, kO.e)(zO)) || void 0 === LO ? void 0 : LO.scope) === yO && EO++
      }
      return EO
    }

    function zO(OO) {
      const {
        creatorSet: yO
      } = OO, EO = [];
      if (yO) {
        const {
          scope: zO,
          name: nO
        } = yO.game, dO = yO.achievements.map((yO => {
          const EO = (0, kO.c)(zO, yO.id),
            LO = Object.hasOwn(OO.unlocks, EO) ? OO.unlocks[EO] : null,
            nO = Object.hasOwn(OO.counters, EO) ? OO.counters[EO] : 0;
          return {
            key: EO,
            scope: zO,
            id: yO.id,
            title: yO.title,
            description: yO.description,
            unlockedAt: LO,
            progress: null === LO && void 0 !== yO.target ? {
              value: Math.min(nO, yO.target),
              target: yO.target
            } : null
          }
        }));
        EO.push({
          scope: zO,
          name: nO,
          current: !0,
          unlocked: LO(OO, zO),
          total: dO.length,
          achievements: [...dO.filter((OO => null !== OO.unlockedAt)), ...dO.filter((OO => null === OO.unlockedAt))]
        })
      }
      for (const kO of OO.creatorGames) kO.scope !== (null === yO || void 0 === yO ? void 0 : yO.game.scope) && EO.push({
        scope: kO.scope,
        name: kO.name,
        current: !1,
        unlocked: LO(OO, kO.scope),
        total: null,
        achievements: []
      });
      return EO
    }

    function nO(OO, yO) {
      const EO = (0, kO.e)(yO);
      if (!EO || !(0, kO.d)(EO.scope)) return null;
      const [LO] = zO(OO), nO = null !== LO && void 0 !== LO && LO.current && LO.scope === EO.scope ? LO.achievements.find((OO => OO.key === yO)) : void 0;
      return nO ? {
        ...nO,
        gameName: LO.name
      } : null
    }
  },
  38300: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO
    });
    const kO = 10
  },
  43346: () => {}
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);