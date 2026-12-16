export const id = 300;
export const ids = [298, 300];
export const modules = {
  44530: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Ew,
      e: () => Qw
    });
    Uw(44536);
    var Fw = Uw(76),
      Dw = Uw(1390),
      uw = Uw.n(Dw),
      jw = Uw(1527),
      pw = Uw(1597),
      ow = Uw(38027),
      Lw = Uw(44524),
      Kw = Uw(41606),
      tw = Uw(44542),
      ew = Uw(1428);

    function Qw() {
      const {
        t: ww
      } = (0, jw.F)();
      return (0, ew.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: ww("achievements:unverifiedHint"),
        children: ww("achievements:unverified")
      })
    }

    function hw(ww) {
      let {
        snapshot: Pw
      } = ww;
      const {
        t: Uw,
        selectedLanguage: Fw
      } = (0, jw.F)(), Dw = Fw.code, pw = (0, tw.g)(Pw);
      return (0, ew.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, ew.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === pw.length ? Uw("achievements:creatorGamesEmpty") : Uw((0, Kw.bb)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), pw.map((ww => (0, ew.jsxs)("section", {
          className: uw()("AchievementCreatorGame", {
            Current: ww.current
          }),
          children: [(0, ew.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, ew.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: ww.name
            }), (0, ew.jsx)(Qw, {}), (0, ew.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === ww.total ? Uw("achievements:creatorUnlockedCount", {
                count: ww.unlocked.toLocaleString(Dw)
              }) : Uw("achievements:unlockedCount", {
                unlocked: ww.unlocked.toLocaleString(Dw),
                total: ww.total.toLocaleString(Dw)
              })
            })]
          }), ww.achievements.map((ww => (0, ew.jsx)(Zw, {
            view: ww
          }, ww.key)))]
        }, ww.scope)))]
      })
    }
    const Ew = (0, Fw.memo)((function(ww) {
      let {
        snapshot: Pw
      } = ww;
      const {
        t: Uw
      } = (0, jw.F)();
      return 0 === (0, tw.g)(Pw).length ? null : (0, ew.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, ew.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: Uw("achievements:creatorGames")
        }), (0, ew.jsx)(hw, {
          snapshot: Pw
        })]
      })
    }));

    function Zw(ww) {
      let {
        view: Pw
      } = ww;
      const {
        t: Uw,
        selectedLanguage: Fw
      } = (0, jw.F)(), Dw = null === Pw.unlockedAt;
      return (0, ew.jsxs)(pw.d, {
        level: 2,
        surface: Dw ? "panel" : "card",
        className: uw()("AchievementRow", {
          Locked: Dw
        }),
        children: [(0, ew.jsx)(ow.d, {
          className: "AchievementRowIcon",
          scope: Pw.scope,
          id: Pw.id,
          locked: Dw
        }), (0, ew.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, ew.jsx)("span", {
            className: "AchievementRowTitle",
            children: Pw.title
          }), (0, ew.jsx)("span", {
            className: "AchievementRowDescription",
            children: Pw.description
          }), (0, ew.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Pw.progress && (0, ew.jsx)(Lw.d, {
              value: Pw.progress.value,
              target: Pw.progress.target
            }), null !== Pw.unlockedAt && (0, ew.jsx)("span", {
              children: Uw("achievements:unlockedOn", {
                date: (0, Kw.e)(Fw.code, Pw.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44488: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => ow,
      d: () => pw
    });
    var Fw = Uw(4506),
      Dw = Uw(1527),
      uw = Uw(41606),
      jw = Uw(1428);

    function pw(ww) {
      return `AchievementDifficulty-${ww}`
    }

    function ow(ww) {
      let {
        difficulty: Pw,
        labelShown: Uw = !0
      } = ww;
      const {
        t: ow
      } = (0, Dw.F)(), Lw = Fw.h.indexOf(Pw) + 1;
      return (0, jw.jsxs)("span", {
        className: `AchievementDifficultyPips ${pw(Pw)}`,
        children: [(0, jw.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: Fw.h.map(((ww, Pw) => (0, jw.jsx)("span", {
            className: Pw < Lw ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, ww)))
        }), (0, jw.jsx)("span", {
          className: Uw ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, uw.l)(ow, Pw)
        })]
      })
    }
  },
  44524: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => pw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(1527),
      jw = Uw(1428);

    function pw(ww) {
      let {
        value: Pw,
        target: Uw,
        compact: Fw = !1
      } = ww;
      const {
        t: pw,
        selectedLanguage: ow
      } = (0, uw.F)(), Lw = pw("achievements:progress", {
        value: Pw.toLocaleString(ow.code),
        target: Uw.toLocaleString(ow.code)
      });
      return (0, jw.jsxs)("div", {
        className: Dw()("AchievementProgress", {
          Compact: Fw
        }),
        children: [(0, jw.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Uw,
          "aria-valuenow": Pw,
          "aria-valuetext": Lw,
          children: (0, jw.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*Pw/Uw)}%`
            }
          })
        }), (0, jw.jsx)("span", {
          className: "AchievementProgressLabel",
          children: Lw
        })]
      })
    }
  },
  55365: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => yw
    });
    var Fw = Uw(76),
      Dw = Uw(459),
      uw = Uw(18),
      jw = Uw(1392),
      pw = Uw(1409),
      ow = Uw(44422),
      Lw = Uw(2191),
      Kw = Uw(44431);

    function tw(ww) {
      switch (ww.kind) {
        case "unlock":
          return [ww.event.key];
        case "moreUnlocks":
          return ww.events.map((ww => ww.key));
        case "backfill":
          return ww.backfill.keys;
        case "claimed":
          return ww.claimed.keys
      }
    }

    function ew(ww, Pw) {
      return "moreUnlocks" === ww.kind && "moreUnlocks" === Pw.kind ? {
        kind: "moreUnlocks",
        events: [...ww.events, ...Pw.events]
      } : "claimed" === ww.kind && "claimed" === Pw.kind ? {
        kind: "claimed",
        claimed: (0, Kw.d)(ww.claimed, Pw.claimed)
      } : null
    }
    var Qw = Uw(2208),
      hw = (Uw(41600), Uw(1390)),
      Ew = Uw.n(hw),
      Zw = Uw(166),
      gw = Uw(4498),
      Ww = Uw(38034),
      nw = Uw(4506),
      sw = Uw(1527),
      aw = Uw(3052),
      Aw = Uw(3055),
      lw = Uw(44468),
      dw = Uw(44570),
      Hw = Uw(44530),
      qw = Uw(38027),
      Mw = Uw(44488),
      mw = Uw(41606),
      fw = Uw(44542),
      Bw = Uw(4100),
      zw = Uw(1428);

    function Yw(ww, Pw) {
      var Uw;
      const Fw = null !== (Uw = (0, Zw.e)(Pw.companions, ww)) && void 0 !== Uw ? Uw : null,
        Dw = (0, fw.e)(Pw, ww);
      if (Dw) {
        const {
          scope: Pw,
          id: Uw,
          title: uw,
          description: jw,
          gameName: pw
        } = Dw;
        return {
          key: ww,
          scope: Pw,
          id: Uw,
          title: uw,
          description: jw,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: pw,
          companion: Fw
        }
      }
      const uw = (0, gw.l)(ww),
        jw = Ww.f.getDefinition(ww);
      return uw && jw ? {
        key: ww,
        scope: uw.scope,
        id: uw.name,
        title: jw.title,
        description: jw.description,
        difficulty: (0, nw.H)(jw),
        claimXp: (0, nw.$)(jw),
        reward: Ww.f.getReward(ww),
        creatorGameName: null,
        companion: Fw
      } : (console.warn(`No achievement ${ww} to announce`), null)
    }

    function Sw(ww) {
      return ww.reduce(((ww, Pw) => nw.h.indexOf(Pw.difficulty) > nw.h.indexOf(ww.difficulty) ? Pw : ww))
    }

    function iw(ww) {
      return ww.filter((ww => null !== ww && "" !== ww)).join(" \xb7 ")
    }

    function kw(ww, Pw, Uw, Fw, Dw, uw) {
      const jw = Fw.length.toLocaleString(Pw);
      if ("claimed" === Uw.kind) {
        const Dw = iw((0, mw.X)(ww, Pw, Uw.claimed.xp, Uw.claimed.rewards)),
          uw = "" === Dw ? null : Dw;
        return 1 === Fw.length ? {
          name: Fw[0].title,
          happened: ww("achievements:toastClaimedOne"),
          gains: uw,
          description: null
        } : {
          name: ww("achievements:toastClaimedMany", {
            count: jw
          }),
          happened: null,
          gains: uw,
          description: null
        }
      }
      const pw = function(ww, Pw, Uw, Fw) {
          const Dw = Uw.filter((ww => Fw.unclaimed.includes(ww.key)));
          let uw = 0;
          for (const Lw of Dw) uw += Lw.claimXp;
          const jw = ww => Fw.rewardScopes.includes(ww.scope),
            [pw] = Dw;
          if (1 === Dw.length && pw.reward && !jw(pw)) return (0, mw.Q)(ww, Pw, uw, [pw.reward], pw.scope);
          const ow = (0, Kw.g)(Dw.map((ww => jw(ww) ? ww.reward : null)));
          return (0, mw.Q)(ww, Pw, uw, ow, null)
        }(ww, Pw, Fw, Dw),
        ow = uw && null !== pw ? ww("achievements:toastToClaim", {
          what: pw
        }) : pw;
      if ("backfill" === Uw.kind) return {
        name: (0, mw.J)(ww, Pw, Uw.backfill.scope, Uw.backfill.keys),
        happened: null,
        gains: ow,
        description: null
      };
      if ("unlock" === Uw.kind || 1 === Fw.length) {
        const [Pw] = Fw;
        if (null !== Pw.creatorGameName) return {
          name: Pw.title,
          happened: (0, zw.jsxs)(zw.Fragment, {
            children: [(0, zw.jsx)(Hw.e, {}), iw([ww("achievements:toastCreator"), Pw.creatorGameName])]
          }),
          gains: null,
          description: Pw.description
        };
        const Uw = null === Pw.companion ? ww("achievements:toastUnlocked") : ww("achievements:toastUnlockedWith", {
          name: Pw.companion
        });
        return {
          name: Pw.title,
          happened: (0, zw.jsxs)(zw.Fragment, {
            children: [(0, zw.jsx)(Mw.b, {
              difficulty: Pw.difficulty,
              labelShown: !1
            }), Uw]
          }),
          gains: ow,
          description: `${(0,mw.y)(ww,Pw.scope)} \xb7 ${Pw.description}`
        }
      }
      return {
        name: ww("achievements:toastMoreUnlocked", {
          count: jw
        }),
        happened: null,
        gains: ow,
        description: null
      }
    }

    function xw(ww, Pw) {
      return "claimed" !== ww.kind && tw(ww).some((ww => Pw.claimable.includes(ww)))
    }

    function Gw(ww) {
      const Pw = function(ww, Pw) {
        const Uw = tw(ww).flatMap((ww => {
          var Uw;
          return Pw.claimable.includes(ww) && null !== (Uw = Yw(ww, Pw)) && void 0 !== Uw ? Uw : []
        }));
        return Uw.length > 0 ? Sw(Uw).key : null
      }(ww, ow.achievementClientState.getSnapshot());
      null !== Pw && (0, dw.h)(Pw), jw.b.openPage(Dw.A)
    }
    var vw = Uw(4482);
    (0, Qw.m)({
      View: function(ww) {
        let {
          toastKey: Pw,
          card: Uw,
          showKeys: Dw,
          hide: uw
        } = ww;
        const {
          t: jw,
          selectedLanguage: pw
        } = (0, sw.F)(), ow = (0, lw.e)(), Kw = xw(Uw, ow);
        (0, Fw.useEffect)((() => {
          Dw && Kw && Lw.d.noteActionShown(Pw, Aw.H)
        }), [Pw, Uw, Dw, Kw]);
        const ew = tw(Uw).flatMap((ww => {
          var Pw;
          return null !== (Pw = Yw(ww, ow)) && void 0 !== Pw ? Pw : []
        }));
        if (0 === ew.length) return null;
        const Qw = Sw(ew),
          {
            name: hw,
            happened: Zw,
            gains: gw,
            description: Ww
          } = kw(jw, pw.code, Uw, ew, ow, Kw);
        return (0, zw.jsxs)(Bw.c, {
          className: Ew()("NotificationToastNamed AchievementNotificationToast", (0, Mw.d)(Qw.difficulty)),
          children: [(0, zw.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, zw.jsx)(qw.d, {
              className: "AchievementNotificationToastIcon",
              scope: Qw.scope,
              id: Qw.id,
              locked: !1
            })
          }), (0, zw.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== Ww && void 0 !== Ww ? Ww : void 0,
            children: [(0, zw.jsx)("div", {
              className: "NotificationToastName",
              children: hw
            }), [{
              line: Zw,
              phoneHidden: !1
            }, {
              line: gw,
              phoneHidden: null !== Zw
            }].map(((ww, Pw) => {
              let {
                line: Uw,
                phoneHidden: Fw
              } = ww;
              return Uw && (0, zw.jsx)("div", {
                className: Ew()("NotificationToastStatus", {
                  AchievementNotificationToastPhoneHidden: Fw
                }),
                children: (0, zw.jsx)("span", {
                  children: Uw
                })
              }, Pw)
            }))]
          }), (0, zw.jsx)(aw.d, {
            action: Kw ? {
              label: jw("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                Gw(Uw), uw()
              }
            } : null,
            showKeys: Dw,
            hide: uw
          })]
        })
      },
      isClaimable: ww => xw(ww, ow.achievementClientState.getSnapshot()),
      show: Gw
    });
    const Cw = new class {
      constructor(ww) {
        this.options = ww, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(ww) {
        const Pw = [ww.onUnlock((ww => {
          this.push(ww)
        })), ww.onBackfill((ww => {
          this.pushBackfill(ww)
        })), ww.onClaimed((ww => {
          this.pushClaimed(ww)
        })), ww.subscribe((() => {
          !0 === ww.getSnapshot().hidden && this.clear()
        })), Lw.d.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const ww of Pw) ww();
          this.clear()
        }
      }
      setHeld(ww) {
        this.isHeld = ww, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((ww => "claimed" === ww.kind)), Lw.d.hideAchievements((ww => "claimed" !== ww.kind))
      }
      push(ww) {
        this.pending.push(ww), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(ww) {
        !this.options.isAchievementsMenuOpen() && ww.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: ww
        })
      }
      pushClaimed(ww) {
        ww.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: ww
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], Lw.d.hideAchievements((() => !0))
      }
      flush() {
        const ww = this.pending.filter((ww => {
          var Pw, Uw, Fw;
          return this.options.isAnnounceable(ww.key) && (null === (Pw = null === (Uw = (Fw = this.options).announcesUnlock) || void 0 === Uw ? void 0 : Uw.call(Fw, ww.key)) || void 0 === Pw || Pw)
        }));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const Pw of ww) {
            const ww = this.getCards(),
              Uw = ww.filter((ww => "unlock" === ww.kind)).length < 3 && !ww.some((ww => "moreUnlocks" === ww.kind));
            this.enqueue(Uw ? {
              kind: "unlock",
              event: Pw
            } : {
              kind: "moreUnlocks",
              events: [Pw]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return Lw.d.getToasts().flatMap((ww => "achievement" === ww.kind ? [ww.card] : []))
      }
      enqueue(ww) {
        for (const [Pw, Uw] of this.waiting.entries()) {
          const Fw = ew(Uw, ww);
          if (Fw) return void(this.waiting[Pw] = Fw)
        }
        this.waiting.push(ww), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((ww => !Lw.d.joinAchievement((Pw => ew(Pw, ww))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && Lw.d.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [ww, ...Pw] = this.waiting;
            this.waiting = Pw, Lw.d.showAchievement("moreUnlocks" === ww.kind && 1 === ww.events.length ? {
              kind: "unlock",
              event: ww.events[0]
            } : ww)
          }
      }
    }({
      isAchievementsMenuOpen: () => (0, pw.i)(jw.b.stack(), Dw.A),
      isAnnounceable: ww => null !== Yw(ww, ow.achievementClientState.getSnapshot()),
      announcesUnlock: vw.d,
      getShownLimit: () => uw.d.get("isTouchScreen") ? 2 : 3
    });

    function yw() {
      const {
        loadingOverlayVisible: ww,
        menuStack: Pw
      } = (0, uw.p)(["loadingOverlayVisible", "menuStack"]), Uw = (0, pw.i)(Pw, Dw.A);
      return (0, Fw.useEffect)((() => {
        Cw.setHeld(ww || Uw)
      }), [ww, Uw]), (0, Fw.useEffect)((() => Cw.attach(ow.achievementClientState)), []), (0, Fw.useEffect)((() => {
        Uw && Cw.achievementsMenuOpened()
      }), [Uw]), null
    }
  },
  44468: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => tw,
      e: () => Lw,
      h: () => Qw
    });
    var Fw = Uw(76),
      Dw = Uw(44422);

    function uw(ww) {
      let {
        achRarities: Pw
      } = ww;
      return new Map(Object.entries(Pw).map((ww => {
        let [Pw, {
          achPercent: Uw,
          achTier: Fw
        }] = ww;
        return [Pw, {
          percent: Uw,
          tier: Fw
        }]
      })))
    }
    var jw = Uw(1998),
      pw = Uw(1462),
      ow = Uw(18);

    function Lw() {
      const [ww, Pw] = (0, Fw.useState)((() => Dw.achievementClientState.getSnapshot()));
      return (0, Fw.useEffect)((() => (Pw(Dw.achievementClientState.getSnapshot()), Dw.achievementClientState.subscribe((() => {
        Pw(Dw.achievementClientState.getSnapshot())
      })))), []), ww
    }
    const Kw = new class {
      constructor(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = ww, this.now = Pw, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      load() {
        const ww = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && ww - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = ww, this.fetchRarities().then((ww => {
          this.mocked || this.set(uw(ww))
        }), (ww => {
          console.error("Failed to load achievement rarities", ww)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(ww) {
        this.mocked = !0, this.set(uw(ww))
      }
      set(ww) {
        this.rarities = ww;
        for (const Pw of this.listeners) Pw()
      }
    }((async () => jw.e.makeSocialApiRequest("/social/get-achievement-rarity", await pw.userContextManager.getCurrentUserContext())));

    function tw() {
      const [ww, Pw] = (0, Fw.useState)((() => Kw.get()));
      return (0, Fw.useEffect)((() => (Kw.load(), Pw(Kw.get()), Kw.subscribe((() => {
        Pw(Kw.get())
      })))), []), ww
    }
    const ew = (0, Fw.createContext)(null);

    function Qw() {
      const ww = (0, Fw.useContext)(ew),
        {
          gameState: Pw
        } = (0, ow.p)(["gameState"]),
        {
          hasRecord: Uw
        } = Lw();
      return null !== ww && void 0 !== ww ? ww : "inGame" === Pw && Uw
    }
  },
  44570: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => pw,
      d: () => jw,
      h: () => uw
    });
    const Fw = 5e3;
    let Dw = null;

    function uw(ww) {
      Dw = {
        key: ww,
        atMs: performance.now()
      }
    }

    function jw() {
      return Dw && performance.now() - Dw.atMs < Fw ? Dw.key : null
    }

    function pw() {
      Dw = null
    }
  },
  44542: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw,
      g: () => uw
    });
    var Fw = Uw(4498);

    function Dw(ww, Pw) {
      let Uw = 0;
      for (const uw in ww.unlocks) {
        var Dw;
        (null === (Dw = (0, Fw.l)(uw)) || void 0 === Dw ? void 0 : Dw.scope) === Pw && Uw++
      }
      return Uw
    }

    function uw(ww) {
      const {
        creatorSet: Pw
      } = ww, Uw = [];
      if (Pw) {
        const {
          scope: uw,
          name: jw
        } = Pw.game, pw = Pw.achievements.map((Pw => {
          const Uw = (0, Fw.f)(uw, Pw.id),
            Dw = Object.hasOwn(ww.unlocks, Uw) ? ww.unlocks[Uw] : null,
            jw = Object.hasOwn(ww.counters, Uw) ? ww.counters[Uw] : 0;
          return {
            key: Uw,
            scope: uw,
            id: Pw.id,
            title: Pw.title,
            description: Pw.description,
            unlockedAt: Dw,
            progress: null === Dw && void 0 !== Pw.target ? {
              value: Math.min(jw, Pw.target),
              target: Pw.target
            } : null
          }
        }));
        Uw.push({
          scope: uw,
          name: jw,
          current: !0,
          unlocked: Dw(ww, uw),
          total: pw.length,
          achievements: [...pw.filter((ww => null !== ww.unlockedAt)), ...pw.filter((ww => null === ww.unlockedAt))]
        })
      }
      for (const Fw of ww.creatorGames) Fw.scope !== (null === Pw || void 0 === Pw ? void 0 : Pw.game.scope) && Uw.push({
        scope: Fw.scope,
        name: Fw.name,
        current: !1,
        unlocked: Dw(ww, Fw.scope),
        total: null,
        achievements: []
      });
      return Uw
    }

    function jw(ww, Pw) {
      const Uw = (0, Fw.l)(Pw);
      if (!Uw || !(0, Fw.j)(Uw.scope)) return null;
      const [Dw] = uw(ww), jw = null !== Dw && void 0 !== Dw && Dw.current && Dw.scope === Uw.scope ? Dw.achievements.find((ww => ww.key === Pw)) : void 0;
      return jw ? {
        ...jw,
        gameName: Dw.name
      } : null
    }
  },
  38945: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => Fw
    });
    const Fw = 10
  },
  44536: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);