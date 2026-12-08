export const id = 256;
export const ids = [254, 256];
export const modules = {
  45535: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => vP,
      e: () => gP
    });
    RP(45539);
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1442),
      SP = RP(39917),
      GP = RP(45524),
      lP = RP(39930),
      wP = RP(45545),
      IP = RP(1536);

    function gP() {
      const {
        t: PP
      } = (0, sP.A)();
      return (0, IP.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: PP("achievements:unverifiedHint"),
        children: PP("achievements:unverified")
      })
    }

    function jP(PP) {
      let {
        snapshot: JP
      } = PP;
      const {
        t: RP,
        selectedLanguage: AP
      } = (0, sP.A)(), SP = AP.code, GP = (0, wP.e)(JP);
      return (0, IP.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, IP.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === GP.length ? RP("achievements:creatorGamesEmpty") : RP("achievements:creatorGamesNotice")
        }), GP.map((PP => (0, IP.jsxs)("section", {
          className: fP()("AchievementCreatorGame", {
            Current: PP.current
          }),
          children: [(0, IP.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, IP.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: PP.name
            }), (0, IP.jsx)(gP, {}), (0, IP.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === PP.total ? RP("achievements:creatorUnlockedCount", {
                count: PP.unlocked.toLocaleString(SP)
              }) : RP("achievements:unlockedCount", {
                unlocked: PP.unlocked.toLocaleString(SP),
                total: PP.total.toLocaleString(SP)
              })
            })]
          }), PP.achievements.map((PP => (0, IP.jsx)(yP, {
            view: PP
          }, PP.key)))]
        }, PP.scope)))]
      })
    }

    function vP(PP) {
      let {
        snapshot: JP
      } = PP;
      const {
        t: RP
      } = (0, sP.A)();
      return 0 === (0, wP.e)(JP).length ? null : (0, IP.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, IP.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: RP("achievements:creatorGames")
        }), (0, IP.jsx)(jP, {
          snapshot: JP
        })]
      })
    }

    function yP(PP) {
      let {
        view: JP
      } = PP;
      const {
        t: RP,
        selectedLanguage: AP
      } = (0, sP.A)(), wP = null === JP.unlockedAt;
      return (0, IP.jsxs)("div", {
        className: fP()("AchievementRow", {
          Locked: wP
        }),
        children: [(0, IP.jsx)(SP.b, {
          className: "AchievementRowIcon",
          scope: JP.scope,
          id: JP.id,
          locked: wP
        }), (0, IP.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, IP.jsx)("span", {
            className: "AchievementRowTitle",
            children: JP.title
          }), (0, IP.jsx)("span", {
            className: "AchievementRowDescription",
            children: JP.description
          }), (0, IP.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [JP.progress && (0, IP.jsx)(GP.b, {
              value: JP.progress.value,
              target: JP.progress.target
            }), null !== JP.unlockedAt && (0, IP.jsx)("span", {
              children: RP("achievements:unlockedOn", {
                date: (0, lP.c)(AP.code, JP.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45504: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => lP,
      e: () => GP
    });
    var AP = RP(4067),
      fP = RP(1442),
      sP = RP(39930),
      SP = RP(1536);

    function GP(PP) {
      return `AchievementDifficulty-${PP}`
    }

    function lP(PP) {
      let {
        difficulty: JP,
        labelShown: RP = !0
      } = PP;
      const {
        t: lP
      } = (0, fP.A)(), wP = AP.i.indexOf(JP) + 1;
      return (0, SP.jsxs)("span", {
        className: `AchievementDifficultyPips ${GP(JP)}`,
        children: [(0, SP.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: AP.i.map(((PP, JP) => (0, SP.jsx)("span", {
            className: JP < wP ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, PP)))
        }), (0, SP.jsx)("span", {
          className: RP ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, sP.m)(lP, JP)
        })]
      })
    }
  },
  39917: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => xP
    });
    var AP = RP(71),
      fP = RP(1337),
      sP = RP.n(fP),
      SP = RP(39921),
      GP = RP(4063),
      lP = RP(4067);
    const wP = new Map([
      [lP.nb, () => RP.e(351).then((() => RP(55260))).then((PP => PP.default))]
    ]);
    var IP = RP(1706),
      gP = RP(1536);
    const jP = new Map;

    function vP(PP) {
      var JP;
      const [RP, fP] = (0, AP.useState)(null);
      return (0, AP.useEffect)((() => {
        if (null === PP || jP.has(PP) || ! function(PP) {
            return wP.has(PP)
          }(PP)) return;
        let JP = !0;
        return async function(PP) {
          const JP = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wP).get(PP);
          return JP ? JP().catch((JP => (console.error(`Failed to load achievement art for ${PP}`, JP), null))) : null
        }(PP).then((RP => {
          null !== RP && (jP.set(PP, RP), JP && fP({
            scope: PP,
            art: RP
          }))
        })), () => {
          JP = !1
        }
      }), [PP]), null === PP ? null : (null === RP || void 0 === RP ? void 0 : RP.scope) === PP ? RP.art : null !== (JP = jP.get(PP)) && void 0 !== JP ? JP : null
    }
    const yP = 128;
    let zP = 0;

    function pP(PP) {
      let {
        src: JP,
        silhouette: RP
      } = PP;
      const [fP] = (0, AP.useState)((() => zP++)), [sP, SP] = (0, AP.useState)(!1);
      if (sP) return null;
      const GP = `AchievementArtOutline${fP}${RP?"Silhouette":""}`;
      return (0, gP.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, gP.jsxs)("filter", {
          id: GP,
          colorInterpolationFilters: "sRGB",
          children: [(0, gP.jsx)("feComponentTransfer", {
            in: RP ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, gP.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, gP.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), RP ? (0, gP.jsxs)(gP.Fragment, {
            children: [(0, gP.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, gP.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, gP.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, gP.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, gP.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, GP), (0, gP.jsx)("image", {
          href: JP,
          width: yP,
          height: yP,
          filter: `url(#${GP})`,
          onError: () => {
            SP(!0)
          }
        })]
      })
    }
    const xP = (0, AP.memo)((function(PP) {
      let {
        scope: JP,
        id: RP,
        locked: AP,
        hidden: fP = !1,
        lockBadge: lP = !0,
        className: wP
      } = PP;
      const jP = vP(fP ? null : JP),
        yP = jP && Object.hasOwn(jP, RP) ? jP[RP] : null,
        zP = fP ? null : function(PP, JP) {
          var RP, AP;
          return null !== (RP = null === (AP = SP.g.getDefinition((0, GP.d)(PP, JP))) || void 0 === AP ? void 0 : AP.category) && void 0 !== RP ? RP : null
        }(JP, RP);
      return (0, gP.jsxs)("span", {
        className: sP()("AchievementIcon", zP && `AchievementTile-${zP}`, wP, {
          AchievementIconLocked: AP
        }),
        "aria-hidden": "true",
        children: [(0, gP.jsxs)("span", {
          className: "AchievementIconFace",
          children: [fP && (0, gP.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== yP && (0, gP.jsx)(pP, {
            src: yP,
            silhouette: AP
          }, yP)]
        }), AP && lP && (0, gP.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, gP.jsx)(IP.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  45524: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => GP
    });
    var AP = RP(1337),
      fP = RP.n(AP),
      sP = RP(1442),
      SP = RP(1536);

    function GP(PP) {
      let {
        value: JP,
        target: RP,
        compact: AP = !1
      } = PP;
      const {
        t: GP,
        selectedLanguage: lP
      } = (0, sP.A)(), wP = GP("achievements:progress", {
        value: JP.toLocaleString(lP.code),
        target: RP.toLocaleString(lP.code)
      });
      return (0, SP.jsxs)("div", {
        className: fP()("AchievementProgress", {
          Compact: AP
        }),
        children: [(0, SP.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": RP,
          "aria-valuenow": JP,
          "aria-valuetext": wP,
          children: (0, SP.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*JP/RP)}%`
            }
          })
        }), (0, SP.jsx)("span", {
          className: "AchievementProgressLabel",
          children: wP
        })]
      })
    }
  },
  57194: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => kP
    });
    var AP = RP(71),
      fP = RP(445),
      sP = RP(16),
      SP = RP(45433),
      GP = RP(2e3),
      lP = RP(45440);

    function wP(PP) {
      switch (PP.kind) {
        case "unlock":
          return [PP.event.key];
        case "moreUnlocks":
          return PP.events.map((PP => PP.key));
        case "backfill":
          return PP.backfill.keys;
        case "claimed":
          return PP.claimed.keys
      }
    }

    function IP(PP, JP) {
      return "moreUnlocks" === PP.kind && "moreUnlocks" === JP.kind ? {
        kind: "moreUnlocks",
        events: [...PP.events, ...JP.events]
      } : "claimed" === PP.kind && "claimed" === JP.kind ? {
        kind: "claimed",
        claimed: (0, lP.c)(PP.claimed, JP.claimed)
      } : null
    }
    var gP = RP(2015),
      jP = (RP(39906), RP(1337)),
      vP = RP.n(jP),
      yP = RP(151),
      zP = RP(4063),
      pP = RP(39921),
      xP = RP(4067),
      LP = RP(1442),
      HP = RP(2789),
      ZP = RP(2798),
      nP = RP(45476),
      DP = RP(45563),
      TP = RP(45535),
      hP = RP(39917),
      aP = RP(45504),
      YP = RP(39930),
      iP = RP(45545),
      WP = RP(1536);

    function mP(PP, JP) {
      var RP;
      const AP = null !== (RP = (0, yP.b)(JP.companions, PP)) && void 0 !== RP ? RP : null,
        fP = (0, iP.d)(JP, PP);
      if (fP) {
        const {
          scope: JP,
          id: RP,
          title: sP,
          description: SP,
          gameName: GP
        } = fP;
        return {
          key: PP,
          scope: JP,
          id: RP,
          title: sP,
          description: SP,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: GP,
          companion: AP
        }
      }
      const sP = (0, zP.i)(PP),
        SP = pP.g.getDefinition(PP);
      return sP && SP ? {
        key: PP,
        scope: sP.scope,
        id: sP.name,
        title: SP.title,
        description: SP.description,
        difficulty: (0, xP.R)(SP),
        claimXp: (0, xP.hb)(SP),
        reward: pP.g.getReward(PP),
        creatorGameName: null,
        companion: AP
      } : (console.warn(`No achievement ${PP} to announce`), null)
    }

    function OP(PP) {
      return PP.reduce(((PP, JP) => xP.i.indexOf(JP.difficulty) > xP.i.indexOf(PP.difficulty) ? JP : PP))
    }

    function rP(PP) {
      return PP.filter((PP => null !== PP && "" !== PP)).join(" \xb7 ")
    }

    function XP(PP, JP, RP, AP, fP, sP) {
      const SP = AP.length.toLocaleString(JP);
      if ("claimed" === RP.kind) {
        const fP = rP((0, YP.M)(PP, JP, RP.claimed.xp, RP.claimed.rewards)),
          sP = "" === fP ? null : fP;
        return 1 === AP.length ? {
          name: AP[0].title,
          happened: PP("achievements:toastClaimedOne"),
          gains: sP,
          description: null
        } : {
          name: PP("achievements:toastClaimedMany", {
            count: SP
          }),
          happened: null,
          gains: sP,
          description: null
        }
      }
      const GP = function(PP, JP, RP, AP) {
          const fP = RP.filter((PP => AP.unclaimed.includes(PP.key)));
          let sP = 0;
          for (const lP of fP) sP += lP.claimXp;
          const SP = PP => AP.rewardScopes.includes(PP.scope),
            [GP] = fP;
          if (1 === fP.length && GP.reward && !SP(GP)) return (0, YP.N)(PP, JP, sP, [GP.reward], GP.scope);
          const wP = (0, lP.g)(fP.map((PP => SP(PP) ? PP.reward : null)));
          return (0, YP.N)(PP, JP, sP, wP, null)
        }(PP, JP, AP, fP),
        wP = sP && null !== GP ? PP("achievements:toastToClaim", {
          what: GP
        }) : GP;
      if ("backfill" === RP.kind) return {
        name: (0, YP.K)(PP, JP, RP.backfill.scope, RP.backfill.keys),
        happened: null,
        gains: wP,
        description: null
      };
      if ("unlock" === RP.kind || 1 === AP.length) {
        const [JP] = AP;
        if (null !== JP.creatorGameName) return {
          name: JP.title,
          happened: (0, WP.jsxs)(WP.Fragment, {
            children: [(0, WP.jsx)(TP.e, {}), rP([PP("achievements:toastCreator"), JP.creatorGameName])]
          }),
          gains: null,
          description: JP.description
        };
        const RP = null === JP.companion ? PP("achievements:toastUnlocked") : PP("achievements:toastUnlockedWith", {
          name: JP.companion
        });
        return {
          name: JP.title,
          happened: (0, WP.jsxs)(WP.Fragment, {
            children: [(0, WP.jsx)(aP.d, {
              difficulty: JP.difficulty,
              labelShown: !1
            }), RP]
          }),
          gains: wP,
          description: `${(0,YP.A)(PP,JP.scope)} \xb7 ${JP.description}`
        }
      }
      return {
        name: PP("achievements:toastMoreUnlocked", {
          count: SP
        }),
        happened: null,
        gains: wP,
        description: null
      }
    }

    function oP(PP, JP) {
      return "claimed" !== PP.kind && wP(PP).some((PP => JP.claimable.includes(PP)))
    }

    function NP(PP) {
      const JP = function(PP, JP) {
        const RP = wP(PP).flatMap((PP => {
          var RP;
          return JP.claimable.includes(PP) && null !== (RP = mP(PP, JP)) && void 0 !== RP ? RP : []
        }));
        return RP.length > 0 ? OP(RP).key : null
      }(PP, SP.achievementClientState.getSnapshot());
      null !== JP && (0, DP.f)(JP), sP.e.set({
        openEverythingMenuName: fP.B
      })
    }
    var cP = RP(4049);
    (0, gP.j)({
      View: function(PP) {
        let {
          toastKey: JP,
          card: RP,
          showKeys: fP,
          hide: sP
        } = PP;
        const {
          t: SP,
          selectedLanguage: lP
        } = (0, LP.A)(), IP = (0, nP.d)(), gP = oP(RP, IP);
        (0, AP.useEffect)((() => {
          fP && gP && GP.i.noteActionShown(JP, ZP.D)
        }), [JP, RP, fP, gP]);
        const jP = wP(RP).flatMap((PP => {
          var JP;
          return null !== (JP = mP(PP, IP)) && void 0 !== JP ? JP : []
        }));
        if (0 === jP.length) return null;
        const yP = OP(jP),
          {
            name: zP,
            happened: pP,
            gains: xP,
            description: DP
          } = XP(SP, lP.code, RP, jP, IP, gP);
        return (0, WP.jsxs)("div", {
          className: vP()("NotificationToast NotificationToastNamed AchievementNotificationToast", (0, aP.e)(yP.difficulty)),
          children: [(0, WP.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, WP.jsx)(hP.b, {
              className: "AchievementNotificationToastIcon",
              scope: yP.scope,
              id: yP.id,
              locked: !1
            })
          }), (0, WP.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== DP && void 0 !== DP ? DP : void 0,
            children: [(0, WP.jsx)("div", {
              className: "NotificationToastName",
              children: zP
            }), [pP, xP].map(((PP, JP) => PP && (0, WP.jsx)("div", {
              className: "NotificationToastStatus",
              children: (0, WP.jsx)("span", {
                children: PP
              })
            }, JP)))]
          }), (0, WP.jsx)(HP.e, {
            action: gP ? {
              label: SP("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                NP(RP), sP()
              }
            } : null,
            showKeys: fP,
            hide: sP
          })]
        })
      },
      isClaimable: PP => oP(PP, SP.achievementClientState.getSnapshot()),
      show: NP
    });
    const FP = new class {
      constructor(PP) {
        this.options = PP, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(PP) {
        const JP = [PP.onUnlock((PP => {
          this.push(PP)
        })), PP.onBackfill((PP => {
          this.pushBackfill(PP)
        })), PP.onClaimed((PP => {
          this.pushClaimed(PP)
        })), PP.subscribe((() => {
          !0 === PP.getSnapshot().hidden && this.clear()
        })), GP.i.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const PP of JP) PP();
          this.clear()
        }
      }
      setHeld(PP) {
        this.isHeld = PP, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((PP => "claimed" === PP.kind)), GP.i.hideAchievements((PP => "claimed" !== PP.kind))
      }
      push(PP) {
        this.pending.push(PP), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(PP) {
        !this.options.isAchievementsMenuOpen() && PP.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: PP
        })
      }
      pushClaimed(PP) {
        PP.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: PP
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], GP.i.hideAchievements((() => !0))
      }
      flush() {
        const PP = this.pending.filter((PP => {
          var JP, RP, AP;
          return this.options.isAnnounceable(PP.key) && (null === (JP = null === (RP = (AP = this.options).announcesUnlock) || void 0 === RP ? void 0 : RP.call(AP, PP.key)) || void 0 === JP || JP)
        }));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const JP of PP) {
            const PP = this.getCards(),
              RP = PP.filter((PP => "unlock" === PP.kind)).length < 3 && !PP.some((PP => "moreUnlocks" === PP.kind));
            this.enqueue(RP ? {
              kind: "unlock",
              event: JP
            } : {
              kind: "moreUnlocks",
              events: [JP]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return GP.i.getToasts().flatMap((PP => "achievement" === PP.kind ? [PP.card] : []))
      }
      enqueue(PP) {
        for (const [JP, RP] of this.waiting.entries()) {
          const AP = IP(RP, PP);
          if (AP) return void(this.waiting[JP] = AP)
        }
        this.waiting.push(PP), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((PP => !GP.i.joinAchievement((JP => IP(JP, PP))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && GP.i.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [PP, ...JP] = this.waiting;
            this.waiting = JP, GP.i.showAchievement("moreUnlocks" === PP.kind && 1 === PP.events.length ? {
              kind: "unlock",
              event: PP.events[0]
            } : PP)
          }
      }
    }({
      isAchievementsMenuOpen: () => sP.e.get("openEverythingMenuName") === fP.B,
      isAnnounceable: PP => null !== mP(PP, SP.achievementClientState.getSnapshot()),
      announcesUnlock: cP.f,
      getShownLimit: () => sP.e.get("isTouchScreen") ? 2 : 3
    });

    function kP() {
      const {
        openEverythingMenuName: PP,
        loadingOverlayVisible: JP
      } = (0, sP.q)(["openEverythingMenuName", "loadingOverlayVisible"]), RP = PP === fP.B;
      return (0, AP.useEffect)((() => {
        FP.setHeld(JP || RP)
      }), [JP, RP]), (0, AP.useEffect)((() => FP.attach(SP.achievementClientState)), []), (0, AP.useEffect)((() => {
        RP && FP.achievementsMenuOpened()
      }), [RP]), null
    }
  },
  45476: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => gP,
      d: () => wP,
      g: () => vP
    });
    var AP = RP(71),
      fP = RP(45433);

    function sP(PP) {
      let {
        achRarities: JP
      } = PP;
      return new Map(Object.entries(JP).map((PP => {
        let [JP, {
          achPercent: RP,
          achTier: AP
        }] = PP;
        return [JP, {
          percent: RP,
          tier: AP
        }]
      })))
    }
    var SP = RP(1843),
      GP = RP(1364),
      lP = RP(16);

    function wP() {
      const [PP, JP] = (0, AP.useState)((() => fP.achievementClientState.getSnapshot()));
      return (0, AP.useEffect)((() => (JP(fP.achievementClientState.getSnapshot()), fP.achievementClientState.subscribe((() => {
        JP(fP.achievementClientState.getSnapshot())
      })))), []), PP
    }
    const IP = new class {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = PP, this.now = JP, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
      load() {
        const PP = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && PP - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = PP, this.fetchRarities().then((PP => {
          this.mocked || this.set(sP(PP))
        }), (PP => {
          console.error("Failed to load achievement rarities", PP)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(PP) {
        this.mocked = !0, this.set(sP(PP))
      }
      set(PP) {
        this.rarities = PP;
        for (const JP of this.listeners) JP()
      }
    }((async () => SP.e.makeSocialApiRequest("/social/get-achievement-rarity", await GP.userContextManager.getCurrentUserContext())));

    function gP() {
      const [PP, JP] = (0, AP.useState)((() => IP.get()));
      return (0, AP.useEffect)((() => (IP.load(), JP(IP.get()), IP.subscribe((() => {
        JP(IP.get())
      })))), []), PP
    }
    const jP = (0, AP.createContext)(null);

    function vP() {
      const PP = (0, AP.useContext)(jP),
        {
          gameState: JP
        } = (0, lP.q)(["gameState"]),
        {
          hasRecord: RP
        } = wP();
      return null !== PP && void 0 !== PP ? PP : "inGame" === JP && RP
    }
  },
  39930: (PP, JP, RP) => {
    RP.d(JP, {
      A: () => SP,
      E: () => pP,
      G: () => DP,
      J: () => zP,
      K: () => wP,
      M: () => jP,
      N: () => vP,
      P: () => gP,
      Q: () => hP,
      c: () => ZP,
      d: () => nP,
      h: () => lP,
      l: () => xP,
      m: () => yP,
      p: () => TP,
      s: () => LP,
      w: () => HP
    });
    var AP = RP(1930),
      fP = RP(4067),
      sP = RP(4063);

    function SP(PP, JP) {
      return PP(`achievements:set_${JP}`)
    }
    const GP = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function lP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const sP = PP(GP[JP], {
        game: SP(PP, RP),
        minutes: fP.n
      });
      return null === AP ? sP : PP("achievements:countsInWithMaxPerMinute", {
        where: sP,
        max: AP
      })
    }

    function wP(PP, JP, RP, AP) {
      const GP = AP.filter((PP => {
        var JP;
        return (null === (JP = (0, sP.i)(PP)) || void 0 === JP ? void 0 : JP.scope) === RP
      })).length;
      if (RP === fP.nb) return 1 === GP ? PP("achievements:toastBackfillAccountOne") : PP("achievements:toastBackfillAccountMany", {
        count: GP.toLocaleString(JP)
      });
      const lP = SP(PP, RP);
      return 1 === GP ? PP("achievements:toastBackfillOne", {
        game: lP
      }) : PP("achievements:toastBackfillMany", {
        count: GP.toLocaleString(JP),
        game: lP
      })
    }

    function IP(PP, JP, RP) {
      const AP = RP.amount.toLocaleString(JP);
      return 1 === RP.amount ? PP(`achievements:reward_${RP.currency}_one`, {
        count: AP
      }) : PP(`achievements:reward_${RP.currency}_many`, {
        count: AP
      })
    }

    function gP(PP, JP, RP) {
      let fP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return RP <= 0 || null === (0, AP.h)(fP) ? null : PP("achievements:seasonPassXp", {
        xp: RP.toLocaleString(JP)
      })
    }

    function jP(PP, JP, RP, AP) {
      const fP = gP(PP, JP, RP),
        sP = null === fP ? [] : [fP];
      for (const SP of AP) sP.push(IP(PP, JP, SP));
      return sP
    }

    function vP(PP, JP, RP, AP, fP) {
      const sP = jP(PP, JP, RP, AP);
      if (0 === sP.length) return null;
      const GP = 1 === sP.length ? sP[0] : PP("achievements:claimAnd", {
        first: sP.slice(0, -1).join(", "),
        last: sP.at(-1)
      });
      return null === fP ? GP : PP("achievements:toastClaimIn", {
        what: GP,
        game: SP(PP, fP)
      })
    }

    function yP(PP, JP) {
      return PP(`achievements:difficulty_${JP}`)
    }

    function zP(PP, JP) {
      return JP.hidden ? PP("achievements:secretTitle") : JP.definition.title
    }

    function pP(PP, JP) {
      return PP("achievements:tier", {
        tier: `${JP.index}/${JP.count}`
      })
    }

    function xP(PP, JP) {
      return JP.hidden ? JP.definition.hint ? PP("achievements:secretHint", {
        hint: JP.definition.hint
      }) : "" : JP.definition.description
    }

    function LP(PP, JP) {
      return null !== JP.unlockedAt || JP.hidden || null === JP.progressLimit ? null : PP(`achievements:progressLimit_${JP.progressLimit}`)
    }

    function HP(PP, JP, RP) {
      const AP = PP(`achievements:rarity_${RP.tier}`);
      if (RP.percent > 0 && RP.percent < .1) return PP("achievements:rarityUnderTenth", {
        tier: AP
      });
      const fP = RP.percent < 1 ? 1 : 0;
      return PP("achievements:rarityLine", {
        tier: AP,
        percent: (Math.floor(RP.percent * 10 ** fP) / 10 ** fP).toLocaleString(JP, {
          maximumFractionDigits: fP
        })
      })
    }

    function ZP(PP, JP) {
      return new Date(1e3 * JP).toLocaleDateString(PP, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function nP(PP, JP) {
      return new Date(JP).toLocaleDateString(PP, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function DP(PP, JP, RP) {
      return PP(`achievements:timeLeft_${RP.unit}`, {
        count: RP.count.toLocaleString(JP)
      })
    }

    function TP(PP, JP, RP) {
      return PP("achievements:endsIn", {
        time: DP(PP, JP, RP)
      })
    }

    function hP(PP, JP, RP) {
      return PP("achievements:levelProgress", {
        value: RP.xpIntoLevel.toLocaleString(JP),
        target: RP.xpForNextLevel.toLocaleString(JP),
        next: (RP.level + 1).toLocaleString(JP)
      })
    }
  },
  39906: (PP, JP, RP) => {
    const AP = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, RP(1442).b)(AP)
  },
  45563: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => GP,
      e: () => SP,
      f: () => sP
    });
    const AP = 5e3;
    let fP = null;

    function sP(PP) {
      fP = {
        key: PP,
        atMs: performance.now()
      }
    }

    function SP() {
      return fP && performance.now() - fP.atMs < AP ? fP.key : null
    }

    function GP() {
      fP = null
    }
  },
  45545: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP,
      e: () => sP
    });
    var AP = RP(4063);

    function fP(PP, JP) {
      let RP = 0;
      for (const sP in PP.unlocks) {
        var fP;
        (null === (fP = (0, AP.i)(sP)) || void 0 === fP ? void 0 : fP.scope) === JP && RP++
      }
      return RP
    }

    function sP(PP) {
      const {
        creatorSet: JP
      } = PP, RP = [];
      if (JP) {
        const {
          scope: sP,
          name: SP
        } = JP.game, GP = JP.achievements.map((JP => {
          const RP = (0, AP.d)(sP, JP.id),
            fP = Object.hasOwn(PP.unlocks, RP) ? PP.unlocks[RP] : null,
            SP = Object.hasOwn(PP.counters, RP) ? PP.counters[RP] : 0;
          return {
            key: RP,
            scope: sP,
            id: JP.id,
            title: JP.title,
            description: JP.description,
            unlockedAt: fP,
            progress: null === fP && void 0 !== JP.target ? {
              value: Math.min(SP, JP.target),
              target: JP.target
            } : null
          }
        }));
        RP.push({
          scope: sP,
          name: SP,
          current: !0,
          unlocked: fP(PP, sP),
          total: GP.length,
          achievements: [...GP.filter((PP => null !== PP.unlockedAt)), ...GP.filter((PP => null === PP.unlockedAt))]
        })
      }
      for (const AP of PP.creatorGames) AP.scope !== (null === JP || void 0 === JP ? void 0 : JP.game.scope) && RP.push({
        scope: AP.scope,
        name: AP.name,
        current: !1,
        unlocked: fP(PP, AP.scope),
        total: null,
        achievements: []
      });
      return RP
    }

    function SP(PP, JP) {
      const RP = (0, AP.i)(JP);
      if (!RP || !(0, AP.g)(RP.scope)) return null;
      const [fP] = sP(PP), SP = null !== fP && void 0 !== fP && fP.current && fP.scope === RP.scope ? fP.achievements.find((PP => PP.key === JP)) : void 0;
      return SP ? {
        ...SP,
        gameName: fP.name
      } : null
    }
  },
  37218: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    const AP = 10
  },
  45539: () => {}
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);