export const id = 281;
export const ids = [279, 281];
export const modules = {
  43638: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => FY,
      i: () => CY
    });
    bY(43645);
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(1517),
      BY = bY(1587),
      VY = bY(41260),
      yY = bY(43628),
      pY = bY(41278),
      ZY = bY(43654),
      fY = bY(1418);

    function CY() {
      const {
        t: YY
      } = (0, qY.B)();
      return (0, fY.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: YY("achievements:unverifiedHint"),
        children: YY("achievements:unverified")
      })
    }

    function oY(YY) {
      let {
        snapshot: QY
      } = YY;
      const {
        t: bY,
        selectedLanguage: lY
      } = (0, qY.B)(), HY = lY.code, BY = (0, ZY.f)(QY);
      return (0, fY.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, fY.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === BY.length ? bY("achievements:creatorGamesEmpty") : bY("achievements:creatorGamesNotice")
        }), BY.map((YY => (0, fY.jsxs)("section", {
          className: vY()("AchievementCreatorGame", {
            Current: YY.current
          }),
          children: [(0, fY.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, fY.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: YY.name
            }), (0, fY.jsx)(CY, {}), (0, fY.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === YY.total ? bY("achievements:creatorUnlockedCount", {
                count: YY.unlocked.toLocaleString(HY)
              }) : bY("achievements:unlockedCount", {
                unlocked: YY.unlocked.toLocaleString(HY),
                total: YY.total.toLocaleString(HY)
              })
            })]
          }), YY.achievements.map((YY => (0, fY.jsx)(xY, {
            view: YY
          }, YY.key)))]
        }, YY.scope)))]
      })
    }
    const FY = (0, lY.memo)((function(YY) {
      let {
        snapshot: QY
      } = YY;
      const {
        t: bY
      } = (0, qY.B)();
      return 0 === (0, ZY.f)(QY).length ? null : (0, fY.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, fY.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: bY("achievements:creatorGames")
        }), (0, fY.jsx)(oY, {
          snapshot: QY
        })]
      })
    }));

    function xY(YY) {
      let {
        view: QY
      } = YY;
      const {
        t: bY,
        selectedLanguage: lY
      } = (0, qY.B)(), HY = null === QY.unlockedAt;
      return (0, fY.jsxs)(BY.c, {
        level: 2,
        surface: HY ? "panel" : "card",
        className: vY()("AchievementRow", {
          Locked: HY
        }),
        children: [(0, fY.jsx)(VY.b, {
          className: "AchievementRowIcon",
          scope: QY.scope,
          id: QY.id,
          locked: HY
        }), (0, fY.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, fY.jsx)("span", {
            className: "AchievementRowTitle",
            children: QY.title
          }), (0, fY.jsx)("span", {
            className: "AchievementRowDescription",
            children: QY.description
          }), (0, fY.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [QY.progress && (0, fY.jsx)(yY.c, {
              value: QY.progress.value,
              target: QY.progress.target
            }), null !== QY.unlockedAt && (0, fY.jsx)("span", {
              children: bY("achievements:unlockedOn", {
                date: (0, pY.d)(lY.code, QY.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  43601: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => VY,
      d: () => BY
    });
    var lY = bY(4343),
      HY = bY(1517),
      vY = bY(41278),
      qY = bY(1418);

    function BY(YY) {
      return `AchievementDifficulty-${YY}`
    }

    function VY(YY) {
      let {
        difficulty: QY,
        labelShown: bY = !0
      } = YY;
      const {
        t: VY
      } = (0, HY.B)(), yY = lY.g.indexOf(QY) + 1;
      return (0, qY.jsxs)("span", {
        className: `AchievementDifficultyPips ${BY(QY)}`,
        children: [(0, qY.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: lY.g.map(((YY, QY) => (0, qY.jsx)("span", {
            className: QY < yY ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, YY)))
        }), (0, qY.jsx)("span", {
          className: bY ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, vY.n)(VY, QY)
        })]
      })
    }
  },
  41260: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => KY
    });
    var lY = bY(64),
      HY = bY(1391),
      vY = bY.n(HY),
      qY = bY(41265),
      BY = bY(4334),
      VY = bY(4343);
    const yY = new Map([
      [VY.bb, () => bY.e(348).then((() => bY(54422))).then((YY => YY.default))]
    ]);
    var pY = bY(1813),
      ZY = bY(1418);
    const fY = new Map;

    function CY(YY) {
      var QY;
      const [bY, HY] = (0, lY.useState)(null);
      return (0, lY.useEffect)((() => {
        if (null === YY || fY.has(YY) || ! function(YY) {
            return yY.has(YY)
          }(YY)) return;
        let QY = !0;
        return async function(YY) {
          const QY = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yY).get(YY);
          return QY ? QY().catch((QY => (console.error(`Failed to load achievement art for ${YY}`, QY), null))) : null
        }(YY).then((bY => {
          null !== bY && (fY.set(YY, bY), QY && HY({
            scope: YY,
            art: bY
          }))
        })), () => {
          QY = !1
        }
      }), [YY]), null === YY ? null : (null === bY || void 0 === bY ? void 0 : bY.scope) === YY ? bY.art : null !== (QY = fY.get(YY)) && void 0 !== QY ? QY : null
    }
    const oY = 128;
    let FY = 0;

    function xY(YY) {
      let {
        src: QY,
        silhouette: bY
      } = YY;
      const [HY] = (0, lY.useState)((() => FY++)), [vY, qY] = (0, lY.useState)(!1);
      if (vY) return null;
      const BY = `AchievementArtOutline${HY}${bY?"Silhouette":""}`;
      return (0, ZY.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, ZY.jsxs)("filter", {
          id: BY,
          colorInterpolationFilters: "sRGB",
          children: [(0, ZY.jsx)("feComponentTransfer", {
            in: bY ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, ZY.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, ZY.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), bY ? (0, ZY.jsxs)(ZY.Fragment, {
            children: [(0, ZY.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, ZY.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, ZY.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, ZY.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, ZY.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, BY), (0, ZY.jsx)("image", {
          href: QY,
          width: oY,
          height: oY,
          filter: `url(#${BY})`,
          onError: () => {
            qY(!0)
          }
        })]
      })
    }
    const KY = (0, lY.memo)((function(YY) {
      let {
        scope: QY,
        id: bY,
        locked: lY,
        hidden: HY = !1,
        lockBadge: VY = !0,
        className: yY
      } = YY;
      const fY = CY(HY ? null : QY),
        oY = fY && Object.hasOwn(fY, bY) ? fY[bY] : null,
        FY = HY ? null : function(YY, QY) {
          var bY, lY;
          return null !== (bY = null === (lY = qY.f.getDefinition((0, BY.f)(YY, QY))) || void 0 === lY ? void 0 : lY.category) && void 0 !== bY ? bY : null
        }(QY, bY);
      return (0, ZY.jsxs)("span", {
        className: vY()("AchievementIcon", FY && `AchievementTile-${FY}`, yY, {
          AchievementIconLocked: lY
        }),
        "aria-hidden": "true",
        children: [(0, ZY.jsxs)("span", {
          className: "AchievementIconFace",
          children: [HY && (0, ZY.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== oY && (0, ZY.jsx)(xY, {
            src: oY,
            silhouette: lY
          }, oY)]
        }), lY && VY && (0, ZY.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, ZY.jsx)(pY.e, {
            name: "lock"
          })
        })]
      })
    }))
  },
  43628: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(1517),
      qY = bY(1418);

    function BY(YY) {
      let {
        value: QY,
        target: bY,
        compact: lY = !1
      } = YY;
      const {
        t: BY,
        selectedLanguage: VY
      } = (0, vY.B)(), yY = BY("achievements:progress", {
        value: QY.toLocaleString(VY.code),
        target: bY.toLocaleString(VY.code)
      });
      return (0, qY.jsxs)("div", {
        className: HY()("AchievementProgress", {
          Compact: lY
        }),
        children: [(0, qY.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": bY,
          "aria-valuenow": QY,
          "aria-valuetext": yY,
          children: (0, qY.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*QY/bY)}%`
            }
          })
        }), (0, qY.jsx)("span", {
          className: "AchievementProgressLabel",
          children: yY
        })]
      })
    }
  },
  54777: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => NY
    });
    var lY = bY(64),
      HY = bY(438),
      vY = bY(16),
      qY = bY(1393),
      BY = bY(1406),
      VY = bY(43530),
      yY = bY(2116),
      pY = bY(43537);

    function ZY(YY) {
      switch (YY.kind) {
        case "unlock":
          return [YY.event.key];
        case "moreUnlocks":
          return YY.events.map((YY => YY.key));
        case "backfill":
          return YY.backfill.keys;
        case "claimed":
          return YY.claimed.keys
      }
    }

    function fY(YY, QY) {
      return "moreUnlocks" === YY.kind && "moreUnlocks" === QY.kind ? {
        kind: "moreUnlocks",
        events: [...YY.events, ...QY.events]
      } : "claimed" === YY.kind && "claimed" === QY.kind ? {
        kind: "claimed",
        claimed: (0, pY.h)(YY.claimed, QY.claimed)
      } : null
    }
    var CY = bY(2131),
      oY = (bY(41250), bY(1391)),
      FY = bY.n(oY),
      xY = bY(139),
      KY = bY(4334),
      eY = bY(41265),
      DY = bY(4343),
      GY = bY(1517),
      AY = bY(2910),
      LY = bY(2916),
      mY = bY(43572),
      PY = bY(43685),
      rY = bY(43638),
      jY = bY(41260),
      cY = bY(43601),
      hY = bY(41278),
      wY = bY(43654),
      dY = bY(3922),
      gY = bY(1418);

    function zY(YY, QY) {
      var bY;
      const lY = null !== (bY = (0, xY.e)(QY.companions, YY)) && void 0 !== bY ? bY : null,
        HY = (0, wY.d)(QY, YY);
      if (HY) {
        const {
          scope: QY,
          id: bY,
          title: vY,
          description: qY,
          gameName: BY
        } = HY;
        return {
          key: YY,
          scope: QY,
          id: bY,
          title: vY,
          description: qY,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: BY,
          companion: lY
        }
      }
      const vY = (0, KY.l)(YY),
        qY = eY.f.getDefinition(YY);
      return vY && qY ? {
        key: YY,
        scope: vY.scope,
        id: vY.name,
        title: qY.title,
        description: qY.description,
        difficulty: (0, DY.I)(qY),
        claimXp: (0, DY.Y)(qY),
        reward: eY.f.getReward(YY),
        creatorGameName: null,
        companion: lY
      } : (console.warn(`No achievement ${YY} to announce`), null)
    }

    function iY(YY) {
      return YY.reduce(((YY, QY) => DY.g.indexOf(QY.difficulty) > DY.g.indexOf(YY.difficulty) ? QY : YY))
    }

    function uY(YY) {
      return YY.filter((YY => null !== YY && "" !== YY)).join(" \xb7 ")
    }

    function OY(YY, QY, bY, lY, HY, vY) {
      const qY = lY.length.toLocaleString(QY);
      if ("claimed" === bY.kind) {
        const HY = uY((0, hY.N)(YY, QY, bY.claimed.xp, bY.claimed.rewards)),
          vY = "" === HY ? null : HY;
        return 1 === lY.length ? {
          name: lY[0].title,
          happened: YY("achievements:toastClaimedOne"),
          gains: vY,
          description: null
        } : {
          name: YY("achievements:toastClaimedMany", {
            count: qY
          }),
          happened: null,
          gains: vY,
          description: null
        }
      }
      const BY = function(YY, QY, bY, lY) {
          const HY = bY.filter((YY => lY.unclaimed.includes(YY.key)));
          let vY = 0;
          for (const yY of HY) vY += yY.claimXp;
          const qY = YY => lY.rewardScopes.includes(YY.scope),
            [BY] = HY;
          if (1 === HY.length && BY.reward && !qY(BY)) return (0, hY.Q)(YY, QY, vY, [BY.reward], BY.scope);
          const VY = (0, pY.k)(HY.map((YY => qY(YY) ? YY.reward : null)));
          return (0, hY.Q)(YY, QY, vY, VY, null)
        }(YY, QY, lY, HY),
        VY = vY && null !== BY ? YY("achievements:toastToClaim", {
          what: BY
        }) : BY;
      if ("backfill" === bY.kind) return {
        name: (0, hY.M)(YY, QY, bY.backfill.scope, bY.backfill.keys),
        happened: null,
        gains: VY,
        description: null
      };
      if ("unlock" === bY.kind || 1 === lY.length) {
        const [QY] = lY;
        if (null !== QY.creatorGameName) return {
          name: QY.title,
          happened: (0, gY.jsxs)(gY.Fragment, {
            children: [(0, gY.jsx)(rY.i, {}), uY([YY("achievements:toastCreator"), QY.creatorGameName])]
          }),
          gains: null,
          description: QY.description
        };
        const bY = null === QY.companion ? YY("achievements:toastUnlocked") : YY("achievements:toastUnlockedWith", {
          name: QY.companion
        });
        return {
          name: QY.title,
          happened: (0, gY.jsxs)(gY.Fragment, {
            children: [(0, gY.jsx)(cY.b, {
              difficulty: QY.difficulty,
              labelShown: !1
            }), bY]
          }),
          gains: VY,
          description: `${(0,hY.B)(YY,QY.scope)} \xb7 ${QY.description}`
        }
      }
      return {
        name: YY("achievements:toastMoreUnlocked", {
          count: qY
        }),
        happened: null,
        gains: VY,
        description: null
      }
    }

    function WY(YY, QY) {
      return "claimed" !== YY.kind && ZY(YY).some((YY => QY.claimable.includes(YY)))
    }

    function tY(YY) {
      const QY = function(YY, QY) {
        const bY = ZY(YY).flatMap((YY => {
          var bY;
          return QY.claimable.includes(YY) && null !== (bY = zY(YY, QY)) && void 0 !== bY ? bY : []
        }));
        return bY.length > 0 ? iY(bY).key : null
      }(YY, VY.achievementClientState.getSnapshot());
      null !== QY && (0, PY.e)(QY), qY.c.openPage(HY.w)
    }
    var EY = bY(4322);
    (0, CY.i)({
      View: function(YY) {
        let {
          toastKey: QY,
          card: bY,
          showKeys: HY,
          hide: vY
        } = YY;
        const {
          t: qY,
          selectedLanguage: BY
        } = (0, GY.B)(), VY = (0, mY.g)(), pY = WY(bY, VY);
        (0, lY.useEffect)((() => {
          HY && pY && yY.j.noteActionShown(QY, LY.F)
        }), [QY, bY, HY, pY]);
        const fY = ZY(bY).flatMap((YY => {
          var QY;
          return null !== (QY = zY(YY, VY)) && void 0 !== QY ? QY : []
        }));
        if (0 === fY.length) return null;
        const CY = iY(fY),
          {
            name: oY,
            happened: xY,
            gains: KY,
            description: eY
          } = OY(qY, BY.code, bY, fY, VY, pY);
        return (0, gY.jsxs)(dY.b, {
          className: FY()("NotificationToastNamed AchievementNotificationToast", (0, cY.d)(CY.difficulty)),
          children: [(0, gY.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, gY.jsx)(jY.b, {
              className: "AchievementNotificationToastIcon",
              scope: CY.scope,
              id: CY.id,
              locked: !1
            })
          }), (0, gY.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== eY && void 0 !== eY ? eY : void 0,
            children: [(0, gY.jsx)("div", {
              className: "NotificationToastName",
              children: oY
            }), [xY, KY].map(((YY, QY) => YY && (0, gY.jsx)("div", {
              className: "NotificationToastStatus",
              children: (0, gY.jsx)("span", {
                children: YY
              })
            }, QY)))]
          }), (0, gY.jsx)(AY.c, {
            action: pY ? {
              label: qY("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                tY(bY), vY()
              }
            } : null,
            showKeys: HY,
            hide: vY
          })]
        })
      },
      isClaimable: YY => WY(YY, VY.achievementClientState.getSnapshot()),
      show: tY
    });
    const UY = new class {
      constructor(YY) {
        this.options = YY, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(YY) {
        const QY = [YY.onUnlock((YY => {
          this.push(YY)
        })), YY.onBackfill((YY => {
          this.pushBackfill(YY)
        })), YY.onClaimed((YY => {
          this.pushClaimed(YY)
        })), YY.subscribe((() => {
          !0 === YY.getSnapshot().hidden && this.clear()
        })), yY.j.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const YY of QY) YY();
          this.clear()
        }
      }
      setHeld(YY) {
        this.isHeld = YY, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((YY => "claimed" === YY.kind)), yY.j.hideAchievements((YY => "claimed" !== YY.kind))
      }
      push(YY) {
        this.pending.push(YY), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(YY) {
        !this.options.isAchievementsMenuOpen() && YY.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: YY
        })
      }
      pushClaimed(YY) {
        YY.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: YY
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], yY.j.hideAchievements((() => !0))
      }
      flush() {
        const YY = this.pending.filter((YY => {
          var QY, bY, lY;
          return this.options.isAnnounceable(YY.key) && (null === (QY = null === (bY = (lY = this.options).announcesUnlock) || void 0 === bY ? void 0 : bY.call(lY, YY.key)) || void 0 === QY || QY)
        }));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const QY of YY) {
            const YY = this.getCards(),
              bY = YY.filter((YY => "unlock" === YY.kind)).length < 3 && !YY.some((YY => "moreUnlocks" === YY.kind));
            this.enqueue(bY ? {
              kind: "unlock",
              event: QY
            } : {
              kind: "moreUnlocks",
              events: [QY]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return yY.j.getToasts().flatMap((YY => "achievement" === YY.kind ? [YY.card] : []))
      }
      enqueue(YY) {
        for (const [QY, bY] of this.waiting.entries()) {
          const lY = fY(bY, YY);
          if (lY) return void(this.waiting[QY] = lY)
        }
        this.waiting.push(YY), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((YY => !yY.j.joinAchievement((QY => fY(QY, YY))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && yY.j.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [YY, ...QY] = this.waiting;
            this.waiting = QY, yY.j.showAchievement("moreUnlocks" === YY.kind && 1 === YY.events.length ? {
              kind: "unlock",
              event: YY.events[0]
            } : YY)
          }
      }
    }({
      isAchievementsMenuOpen: () => (0, BY.k)(qY.c.stack(), HY.w),
      isAnnounceable: YY => null !== zY(YY, VY.achievementClientState.getSnapshot()),
      announcesUnlock: EY.g,
      getShownLimit: () => vY.d.get("isTouchScreen") ? 2 : 3
    });

    function NY() {
      const {
        loadingOverlayVisible: YY,
        menuStack: QY
      } = (0, vY.o)(["loadingOverlayVisible", "menuStack"]), bY = (0, BY.k)(QY, HY.w);
      return (0, lY.useEffect)((() => {
        UY.setHeld(YY || bY)
      }), [YY, bY]), (0, lY.useEffect)((() => UY.attach(VY.achievementClientState)), []), (0, lY.useEffect)((() => {
        bY && UY.achievementsMenuOpened()
      }), [bY]), null
    }
  },
  43572: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => ZY,
      g: () => yY,
      j: () => CY
    });
    var lY = bY(64),
      HY = bY(43530);

    function vY(YY) {
      let {
        achRarities: QY
      } = YY;
      return new Map(Object.entries(QY).map((YY => {
        let [QY, {
          achPercent: bY,
          achTier: lY
        }] = YY;
        return [QY, {
          percent: bY,
          tier: lY
        }]
      })))
    }
    var qY = bY(1956),
      BY = bY(1447),
      VY = bY(16);

    function yY() {
      const [YY, QY] = (0, lY.useState)((() => HY.achievementClientState.getSnapshot()));
      return (0, lY.useEffect)((() => (QY(HY.achievementClientState.getSnapshot()), HY.achievementClientState.subscribe((() => {
        QY(HY.achievementClientState.getSnapshot())
      })))), []), YY
    }
    const pY = new class {
      constructor(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = YY, this.now = QY, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
      load() {
        const YY = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && YY - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = YY, this.fetchRarities().then((YY => {
          this.mocked || this.set(vY(YY))
        }), (YY => {
          console.error("Failed to load achievement rarities", YY)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(YY) {
        this.mocked = !0, this.set(vY(YY))
      }
      set(YY) {
        this.rarities = YY;
        for (const QY of this.listeners) QY()
      }
    }((async () => qY.c.makeSocialApiRequest("/social/get-achievement-rarity", await BY.userContextManager.getCurrentUserContext())));

    function ZY() {
      const [YY, QY] = (0, lY.useState)((() => pY.get()));
      return (0, lY.useEffect)((() => (pY.load(), QY(pY.get()), pY.subscribe((() => {
        QY(pY.get())
      })))), []), YY
    }
    const fY = (0, lY.createContext)(null);

    function CY() {
      const YY = (0, lY.useContext)(fY),
        {
          gameState: QY
        } = (0, VY.o)(["gameState"]),
        {
          hasRecord: bY
        } = yY();
      return null !== YY && void 0 !== YY ? YY : "inGame" === QY && bY
    }
  },
  41278: (YY, QY, bY) => {
    bY.d(QY, {
      B: () => qY,
      F: () => xY,
      H: () => LY,
      J: () => FY,
      M: () => yY,
      N: () => fY,
      Q: () => CY,
      R: () => ZY,
      V: () => PY,
      d: () => GY,
      e: () => AY,
      f: () => VY,
      j: () => KY,
      n: () => oY,
      r: () => mY,
      u: () => eY,
      x: () => DY
    });
    var lY = bY(4343),
      HY = bY(4334),
      vY = bY(4929);

    function qY(YY, QY) {
      return YY(`achievements:set_${QY}`)
    }
    const BY = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function VY(YY, QY, bY) {
      let HY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const vY = YY(BY[QY], {
        game: qY(YY, bY),
        minutes: lY.n
      });
      return null === HY ? vY : YY("achievements:countsInWithMaxPerMinute", {
        where: vY,
        max: HY
      })
    }

    function yY(YY, QY, bY, vY) {
      const BY = vY.filter((YY => {
        var QY;
        return (null === (QY = (0, HY.l)(YY)) || void 0 === QY ? void 0 : QY.scope) === bY
      })).length;
      if (bY === lY.bb) return 1 === BY ? YY("achievements:toastBackfillAccountOne") : YY("achievements:toastBackfillAccountMany", {
        count: BY.toLocaleString(QY)
      });
      const VY = qY(YY, bY);
      return 1 === BY ? YY("achievements:toastBackfillOne", {
        game: VY
      }) : YY("achievements:toastBackfillMany", {
        count: BY.toLocaleString(QY),
        game: VY
      })
    }

    function pY(YY, QY, bY) {
      const lY = bY.amount.toLocaleString(QY);
      return 1 === bY.amount ? YY(`achievements:reward_${bY.currency}_one`, {
        count: lY
      }) : YY(`achievements:reward_${bY.currency}_many`, {
        count: lY
      })
    }

    function ZY(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return bY <= 0 || null === (0, vY.d)(lY) ? null : YY("achievements:seasonPassXp", {
        xp: bY.toLocaleString(QY)
      })
    }

    function fY(YY, QY, bY, lY) {
      const HY = ZY(YY, QY, bY),
        vY = null === HY ? [] : [HY];
      for (const qY of lY) vY.push(pY(YY, QY, qY));
      return vY
    }

    function CY(YY, QY, bY, lY, HY) {
      const vY = fY(YY, QY, bY, lY);
      if (0 === vY.length) return null;
      const BY = 1 === vY.length ? vY[0] : YY("achievements:claimAnd", {
        first: vY.slice(0, -1).join(", "),
        last: vY.at(-1)
      });
      return null === HY ? BY : YY("achievements:toastClaimIn", {
        what: BY,
        game: qY(YY, HY)
      })
    }

    function oY(YY, QY) {
      return YY(`achievements:difficulty_${QY}`)
    }

    function FY(YY, QY) {
      return QY.hidden ? YY("achievements:secretTitle") : QY.definition.title
    }

    function xY(YY, QY) {
      return YY("achievements:tier", {
        tier: `${QY.index}/${QY.count}`
      })
    }

    function KY(YY, QY) {
      return QY.hidden ? QY.definition.hint ? YY("achievements:secretHint", {
        hint: QY.definition.hint
      }) : "" : QY.definition.description
    }

    function eY(YY, QY) {
      return null !== QY.unlockedAt || QY.hidden || null === QY.progressLimit ? null : YY(`achievements:progressLimit_${QY.progressLimit}`)
    }

    function DY(YY, QY, bY) {
      const lY = YY(`achievements:rarity_${bY.tier}`);
      if (bY.percent > 0 && bY.percent < .1) return YY("achievements:rarityUnderTenth", {
        tier: lY
      });
      const HY = bY.percent < 1 ? 1 : 0;
      return YY("achievements:rarityLine", {
        tier: lY,
        percent: (Math.floor(bY.percent * 10 ** HY) / 10 ** HY).toLocaleString(QY, {
          maximumFractionDigits: HY
        })
      })
    }

    function GY(YY, QY) {
      return new Date(1e3 * QY).toLocaleDateString(YY, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function AY(YY, QY) {
      return new Date(QY).toLocaleDateString(YY, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function LY(YY, QY, bY) {
      return YY(`achievements:timeLeft_${bY.unit}`, {
        count: bY.count.toLocaleString(QY)
      })
    }

    function mY(YY, QY, bY) {
      return YY("achievements:endsIn", {
        time: LY(YY, QY, bY)
      })
    }

    function PY(YY, QY, bY) {
      return YY("achievements:levelProgress", {
        value: bY.xpIntoLevel.toLocaleString(QY),
        target: bY.xpForNextLevel.toLocaleString(QY),
        next: (bY.level + 1).toLocaleString(QY)
      })
    }
  },
  41250: (YY, QY, bY) => {
    const lY = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, bY(1517).b)(lY)
  },
  43685: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      d: () => qY,
      e: () => vY
    });
    const lY = 5e3;
    let HY = null;

    function vY(YY) {
      HY = {
        key: YY,
        atMs: performance.now()
      }
    }

    function qY() {
      return HY && performance.now() - HY.atMs < lY ? HY.key : null
    }

    function BY() {
      HY = null
    }
  },
  43654: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => qY,
      f: () => vY
    });
    var lY = bY(4334);

    function HY(YY, QY) {
      let bY = 0;
      for (const vY in YY.unlocks) {
        var HY;
        (null === (HY = (0, lY.l)(vY)) || void 0 === HY ? void 0 : HY.scope) === QY && bY++
      }
      return bY
    }

    function vY(YY) {
      const {
        creatorSet: QY
      } = YY, bY = [];
      if (QY) {
        const {
          scope: vY,
          name: qY
        } = QY.game, BY = QY.achievements.map((QY => {
          const bY = (0, lY.f)(vY, QY.id),
            HY = Object.hasOwn(YY.unlocks, bY) ? YY.unlocks[bY] : null,
            qY = Object.hasOwn(YY.counters, bY) ? YY.counters[bY] : 0;
          return {
            key: bY,
            scope: vY,
            id: QY.id,
            title: QY.title,
            description: QY.description,
            unlockedAt: HY,
            progress: null === HY && void 0 !== QY.target ? {
              value: Math.min(qY, QY.target),
              target: QY.target
            } : null
          }
        }));
        bY.push({
          scope: vY,
          name: qY,
          current: !0,
          unlocked: HY(YY, vY),
          total: BY.length,
          achievements: [...BY.filter((YY => null !== YY.unlockedAt)), ...BY.filter((YY => null === YY.unlockedAt))]
        })
      }
      for (const lY of YY.creatorGames) lY.scope !== (null === QY || void 0 === QY ? void 0 : QY.game.scope) && bY.push({
        scope: lY.scope,
        name: lY.name,
        current: !1,
        unlocked: HY(YY, lY.scope),
        total: null,
        achievements: []
      });
      return bY
    }

    function qY(YY, QY) {
      const bY = (0, lY.l)(QY);
      if (!bY || !(0, lY.i)(bY.scope)) return null;
      const [HY] = vY(YY), qY = null !== HY && void 0 !== HY && HY.current && HY.scope === bY.scope ? HY.achievements.find((YY => YY.key === QY)) : void 0;
      return qY ? {
        ...qY,
        gameName: HY.name
      } : null
    }
  },
  38588: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY
    });
    const lY = 10
  },
  43645: () => {}
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);