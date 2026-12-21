export const id = 306;
export const ids = [303, 306];
export const modules = {
  44702: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Lk,
      f: () => Ek
    });
    jk(44370);
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(1528),
      Tk = jk(1606),
      ck = jk(38625),
      yk = jk(44364),
      Uk = jk(41826),
      Ak = jk(44705),
      Ck = jk(1413);

    function Ek() {
      const {
        t: kk
      } = (0, wk.D)();
      return (0, Ck.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: kk("achievements:unverifiedHint"),
        children: kk("achievements:unverified")
      })
    }

    function Gk(kk) {
      let {
        snapshot: Rk
      } = kk;
      const {
        t: jk,
        selectedLanguage: rk
      } = (0, wk.D)(), Yk = rk.code, Tk = (0, Ak.g)(Rk);
      return (0, Ck.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, Ck.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === Tk.length ? jk("achievements:creatorGamesEmpty") : jk((0, Uk.V)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), Tk.map((kk => (0, Ck.jsxs)("section", {
          className: Qk()("AchievementCreatorGame", {
            Current: kk.current
          }),
          children: [(0, Ck.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, Ck.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: kk.name
            }), (0, Ck.jsx)(Ek, {}), (0, Ck.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === kk.total ? jk("achievements:creatorUnlockedCount", {
                count: kk.unlocked.toLocaleString(Yk)
              }) : jk("achievements:unlockedCount", {
                unlocked: kk.unlocked.toLocaleString(Yk),
                total: kk.total.toLocaleString(Yk)
              })
            })]
          }), kk.achievements.map((kk => (0, Ck.jsx)(Dk, {
            view: kk
          }, kk.key)))]
        }, kk.scope)))]
      })
    }
    const Lk = (0, rk.memo)((function(kk) {
      let {
        snapshot: Rk
      } = kk;
      const {
        t: jk
      } = (0, wk.D)();
      return 0 === (0, Ak.g)(Rk).length ? null : (0, Ck.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, Ck.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: jk("achievements:creatorGames")
        }), (0, Ck.jsx)(Gk, {
          snapshot: Rk
        })]
      })
    }));

    function Dk(kk) {
      let {
        view: Rk
      } = kk;
      const {
        t: jk,
        selectedLanguage: rk
      } = (0, wk.D)(), Yk = null === Rk.unlockedAt;
      return (0, Ck.jsxs)(Tk.b, {
        level: 2,
        surface: Yk ? "panel" : "card",
        className: Qk()("AchievementRow", {
          Locked: Yk
        }),
        children: [(0, Ck.jsx)(ck.c, {
          className: "AchievementRowIcon",
          scope: Rk.scope,
          id: Rk.id,
          locked: Yk
        }), (0, Ck.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Ck.jsx)("span", {
            className: "AchievementRowTitle",
            children: Rk.title
          }), (0, Ck.jsx)("span", {
            className: "AchievementRowDescription",
            children: Rk.description
          }), (0, Ck.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Rk.progress && (0, Ck.jsx)(yk.c, {
              value: Rk.progress.value,
              target: Rk.progress.target
            }), null !== Rk.unlockedAt && (0, Ck.jsx)("span", {
              children: jk("achievements:unlockedOn", {
                date: (0, Uk.e)(rk.code, Rk.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44372: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => ck,
      g: () => Tk
    });
    var rk = jk(4490),
      Yk = jk(1528),
      Qk = jk(41826),
      wk = jk(1413);

    function Tk(kk) {
      return `AchievementDifficulty-${kk}`
    }

    function ck(kk) {
      let {
        difficulty: Rk,
        labelShown: jk = !0
      } = kk;
      const {
        t: ck
      } = (0, Yk.D)(), yk = rk.f.indexOf(Rk) + 1;
      return (0, wk.jsxs)("span", {
        className: `AchievementDifficultyPips ${Tk(Rk)}`,
        children: [(0, wk.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: rk.f.map(((kk, Rk) => (0, wk.jsx)("span", {
            className: Rk < yk ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, kk)))
        }), (0, wk.jsx)("span", {
          className: jk ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, Qk.o)(ck, Rk)
        })]
      })
    }
  },
  44364: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Tk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(1528),
      wk = jk(1413);

    function Tk(kk) {
      let {
        value: Rk,
        target: jk,
        compact: rk = !1
      } = kk;
      const {
        t: Tk,
        selectedLanguage: ck
      } = (0, Qk.D)(), yk = Tk("achievements:progress", {
        value: Rk.toLocaleString(ck.code),
        target: jk.toLocaleString(ck.code)
      });
      return (0, wk.jsxs)("div", {
        className: Yk()("AchievementProgress", {
          Compact: rk
        }),
        children: [(0, wk.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": jk,
          "aria-valuenow": Rk,
          "aria-valuetext": yk,
          children: (0, wk.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*Rk/jk)}%`
            }
          })
        }), (0, wk.jsx)("span", {
          className: "AchievementProgressLabel",
          children: yk
        })]
      })
    }
  },
  55270: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => Vk
    });
    var rk = jk(76),
      Yk = jk(460),
      Qk = jk(21),
      wk = jk(1386),
      Tk = jk(1397),
      ck = jk(44349),
      yk = jk(2220),
      Uk = jk(44351);

    function Ak(kk) {
      switch (kk.kind) {
        case "unlock":
          return [kk.event.key];
        case "moreUnlocks":
          return kk.events.map((kk => kk.key));
        case "backfill":
          return kk.backfill.keys;
        case "claimed":
          return kk.claimed.keys
      }
    }

    function Ck(kk, Rk) {
      return "moreUnlocks" === kk.kind && "moreUnlocks" === Rk.kind ? {
        kind: "moreUnlocks",
        events: [...kk.events, ...Rk.events]
      } : "claimed" === kk.kind && "claimed" === Rk.kind ? {
        kind: "claimed",
        claimed: (0, Uk.f)(kk.claimed, Rk.claimed)
      } : null
    }
    var Ek = jk(2236),
      Gk = (jk(41814), jk(1383)),
      Lk = jk.n(Gk),
      Dk = jk(163),
      bk = jk(4484),
      Bk = jk(38636),
      Ik = jk(4490),
      dk = jk(1528),
      lk = jk(3060),
      Sk = jk(3062),
      qk = jk(44342),
      nk = jk(44735),
      Kk = jk(44702),
      ak = jk(38625),
      pk = jk(44372),
      zk = jk(41826),
      Fk = jk(44705),
      Hk = jk(4065),
      Zk = jk(1413);

    function tk(kk, Rk) {
      var jk;
      const rk = null !== (jk = (0, Dk.b)(Rk.companions, kk)) && void 0 !== jk ? jk : null,
        Yk = (0, Fk.c)(Rk, kk);
      if (Yk) {
        const {
          scope: Rk,
          id: jk,
          title: Qk,
          description: wk,
          gameName: Tk
        } = Yk;
        return {
          key: kk,
          scope: Rk,
          id: jk,
          title: Qk,
          description: wk,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: Tk,
          companion: rk
        }
      }
      const Qk = (0, bk.i)(kk),
        wk = Bk.f.getDefinition(kk);
      return Qk && wk ? {
        key: kk,
        scope: Qk.scope,
        id: Qk.name,
        title: wk.title,
        description: wk.description,
        difficulty: (0, Ik.C)(wk),
        claimXp: (0, Ik.S)(wk),
        reward: Bk.f.getReward(kk),
        creatorGameName: null,
        companion: rk
      } : (console.warn(`No achievement ${kk} to announce`), null)
    }

    function Xk(kk) {
      return kk.reduce(((kk, Rk) => Ik.f.indexOf(Rk.difficulty) > Ik.f.indexOf(kk.difficulty) ? Rk : kk))
    }

    function xk(kk) {
      return kk.filter((kk => null !== kk && "" !== kk)).join(" \xb7 ")
    }

    function Jk(kk, Rk, jk, rk, Yk, Qk) {
      const wk = rk.length.toLocaleString(Rk);
      if ("claimed" === jk.kind) {
        const Yk = xk((0, zk.P)(kk, Rk, jk.claimed.xp, jk.claimed.rewards)),
          Qk = "" === Yk ? null : Yk;
        return 1 === rk.length ? {
          name: rk[0].title,
          happened: kk("achievements:toastClaimedOne"),
          gains: Qk,
          description: null
        } : {
          name: kk("achievements:toastClaimedMany", {
            count: wk
          }),
          happened: null,
          gains: Qk,
          description: null
        }
      }
      const Tk = function(kk, Rk, jk, rk) {
          const Yk = jk.filter((kk => rk.unclaimed.includes(kk.key)));
          let Qk = 0;
          for (const yk of Yk) Qk += yk.claimXp;
          const wk = kk => rk.rewardScopes.includes(kk.scope),
            [Tk] = Yk;
          if (1 === Yk.length && Tk.reward && !wk(Tk)) return (0, zk.J)(kk, Rk, Qk, [Tk.reward], Tk.scope);
          const ck = (0, Uk.i)(Yk.map((kk => wk(kk) ? kk.reward : null)));
          return (0, zk.J)(kk, Rk, Qk, ck, null)
        }(kk, Rk, rk, Yk),
        ck = Qk && null !== Tk ? kk("achievements:toastToClaim", {
          what: Tk
        }) : Tk;
      if ("backfill" === jk.kind) return {
        name: (0, zk.D)(kk, Rk, jk.backfill.scope, jk.backfill.keys),
        happened: null,
        gains: ck,
        description: null
      };
      if ("unlock" === jk.kind || 1 === rk.length) {
        const [Rk] = rk;
        if (null !== Rk.creatorGameName) return {
          name: Rk.title,
          happened: (0, Zk.jsxs)(Zk.Fragment, {
            children: [(0, Zk.jsx)(Kk.f, {}), xk([kk("achievements:toastCreator"), Rk.creatorGameName])]
          }),
          gains: null,
          description: Rk.description
        };
        const jk = null === Rk.companion ? kk("achievements:toastUnlocked") : kk("achievements:toastUnlockedWith", {
          name: Rk.companion
        });
        return {
          name: Rk.title,
          happened: (0, Zk.jsxs)(Zk.Fragment, {
            children: [(0, Zk.jsx)(pk.c, {
              difficulty: Rk.difficulty,
              labelShown: !1
            }), jk]
          }),
          gains: ck,
          description: `${(0,zk.v)(kk,Rk.scope)} \xb7 ${Rk.description}`
        }
      }
      return {
        name: kk("achievements:toastMoreUnlocked", {
          count: wk
        }),
        happened: null,
        gains: ck,
        description: null
      }
    }

    function Nk(kk, Rk) {
      return "claimed" !== kk.kind && Ak(kk).some((kk => Rk.claimable.includes(kk)))
    }

    function vk(kk) {
      const Rk = function(kk, Rk) {
        const jk = Ak(kk).flatMap((kk => {
          var jk;
          return Rk.claimable.includes(kk) && null !== (jk = tk(kk, Rk)) && void 0 !== jk ? jk : []
        }));
        return jk.length > 0 ? Xk(jk).key : null
      }(kk, ck.achievementClientState.getSnapshot());
      null !== Rk && (0, nk.l)(Rk), wk.g.openPage(Yk.C)
    }
    var fk = jk(4470);
    (0, Ek.i)({
      View: function(kk) {
        let {
          toastKey: Rk,
          card: jk,
          showKeys: Yk,
          hide: Qk
        } = kk;
        const {
          t: wk,
          selectedLanguage: Tk
        } = (0, dk.D)(), ck = (0, qk.h)(), Uk = Nk(jk, ck);
        (0, rk.useEffect)((() => {
          Yk && Uk && yk.e.noteActionShown(Rk, Sk.H)
        }), [Rk, jk, Yk, Uk]);
        const Ck = Ak(jk).flatMap((kk => {
          var Rk;
          return null !== (Rk = tk(kk, ck)) && void 0 !== Rk ? Rk : []
        }));
        if (0 === Ck.length) return null;
        const Ek = Xk(Ck),
          {
            name: Gk,
            happened: Dk,
            gains: bk,
            description: Bk
          } = Jk(wk, Tk.code, jk, Ck, ck, Uk);
        return (0, Zk.jsxs)(Hk.c, {
          className: Lk()("NotificationToastNamed AchievementNotificationToast", (0, pk.g)(Ek.difficulty)),
          children: [(0, Zk.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, Zk.jsx)(ak.c, {
              className: "AchievementNotificationToastIcon",
              scope: Ek.scope,
              id: Ek.id,
              locked: !1
            })
          }), (0, Zk.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== Bk && void 0 !== Bk ? Bk : void 0,
            children: [(0, Zk.jsx)("div", {
              className: "NotificationToastName",
              children: Gk
            }), [{
              line: Dk,
              phoneHidden: !1
            }, {
              line: bk,
              phoneHidden: null !== Dk
            }].map(((kk, Rk) => {
              let {
                line: jk,
                phoneHidden: rk
              } = kk;
              return jk && (0, Zk.jsx)("div", {
                className: Lk()("NotificationToastStatus", {
                  AchievementNotificationToastPhoneHidden: rk
                }),
                children: (0, Zk.jsx)("span", {
                  children: jk
                })
              }, Rk)
            }))]
          }), (0, Zk.jsx)(lk.c, {
            action: Uk ? {
              label: wk("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                vk(jk), Qk()
              }
            } : null,
            showKeys: Yk,
            hide: Qk
          })]
        })
      },
      isClaimable: kk => Nk(kk, ck.achievementClientState.getSnapshot()),
      show: vk
    });
    const ik = new class {
      constructor(kk) {
        this.options = kk, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(kk) {
        const Rk = [kk.onUnlock((kk => {
          this.push(kk)
        })), kk.onBackfill((kk => {
          this.pushBackfill(kk)
        })), kk.onClaimed((kk => {
          this.pushClaimed(kk)
        })), kk.subscribe((() => {
          !0 === kk.getSnapshot().hidden && this.clear()
        })), yk.e.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const kk of Rk) kk();
          this.clear()
        }
      }
      setHeld(kk) {
        this.isHeld = kk, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((kk => "claimed" === kk.kind)), yk.e.hideAchievements((kk => "claimed" !== kk.kind))
      }
      push(kk) {
        this.pending.push(kk), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(kk) {
        !this.options.isAchievementsMenuOpen() && kk.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: kk
        })
      }
      pushClaimed(kk) {
        kk.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: kk
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], yk.e.hideAchievements((() => !0))
      }
      flush() {
        const kk = this.pending.filter((kk => {
          var Rk, jk, rk;
          return this.options.isAnnounceable(kk.key) && (null === (Rk = null === (jk = (rk = this.options).announcesUnlock) || void 0 === jk ? void 0 : jk.call(rk, kk.key)) || void 0 === Rk || Rk)
        }));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const Rk of kk) {
            const kk = this.getCards(),
              jk = kk.filter((kk => "unlock" === kk.kind)).length < 3 && !kk.some((kk => "moreUnlocks" === kk.kind));
            this.enqueue(jk ? {
              kind: "unlock",
              event: Rk
            } : {
              kind: "moreUnlocks",
              events: [Rk]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return yk.e.getToasts().flatMap((kk => "achievement" === kk.kind ? [kk.card] : []))
      }
      enqueue(kk) {
        for (const [Rk, jk] of this.waiting.entries()) {
          const rk = Ck(jk, kk);
          if (rk) return void(this.waiting[Rk] = rk)
        }
        this.waiting.push(kk), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((kk => !yk.e.joinAchievement((Rk => Ck(Rk, kk))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && yk.e.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [kk, ...Rk] = this.waiting;
            this.waiting = Rk, yk.e.showAchievement("moreUnlocks" === kk.kind && 1 === kk.events.length ? {
              kind: "unlock",
              event: kk.events[0]
            } : kk)
          }
      }
    }({
      isAchievementsMenuOpen: () => (0, Tk.h)(wk.g.stack(), Yk.C),
      isAnnounceable: kk => null !== tk(kk, ck.achievementClientState.getSnapshot()),
      announcesUnlock: fk.d,
      getShownLimit: () => Qk.c.get("isTouchScreen") ? 2 : 3
    });

    function Vk() {
      const {
        loadingOverlayVisible: kk,
        menuStack: Rk
      } = (0, Qk.p)(["loadingOverlayVisible", "menuStack"]), jk = (0, Tk.h)(Rk, Yk.C);
      return (0, rk.useEffect)((() => {
        ik.setHeld(kk || jk)
      }), [kk, jk]), (0, rk.useEffect)((() => ik.attach(ck.achievementClientState)), []), (0, rk.useEffect)((() => {
        jk && ik.achievementsMenuOpened()
      }), [jk]), null
    }
  },
  44342: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ak,
      h: () => yk,
      l: () => Ek
    });
    var rk = jk(76),
      Yk = jk(44349);

    function Qk(kk) {
      let {
        achRarities: Rk
      } = kk;
      return new Map(Object.entries(Rk).map((kk => {
        let [Rk, {
          achPercent: jk,
          achTier: rk
        }] = kk;
        return [Rk, {
          percent: jk,
          tier: rk
        }]
      })))
    }
    var wk = jk(2015),
      Tk = jk(1463),
      ck = jk(21);

    function yk() {
      const [kk, Rk] = (0, rk.useState)((() => Yk.achievementClientState.getSnapshot()));
      return (0, rk.useEffect)((() => (Rk(Yk.achievementClientState.getSnapshot()), Yk.achievementClientState.subscribe((() => {
        Rk(Yk.achievementClientState.getSnapshot())
      })))), []), kk
    }
    const Uk = new class {
      constructor(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = kk, this.now = Rk, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      load() {
        const kk = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && kk - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = kk, this.fetchRarities().then((kk => {
          this.mocked || this.set(Qk(kk))
        }), (kk => {
          console.error("Failed to load achievement rarities", kk)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(kk) {
        this.mocked = !0, this.set(Qk(kk))
      }
      set(kk) {
        this.rarities = kk;
        for (const Rk of this.listeners) Rk()
      }
    }((async () => wk.d.makeSocialApiRequest("/social/get-achievement-rarity", await Tk.userContextManager.getCurrentUserContext())));

    function Ak() {
      const [kk, Rk] = (0, rk.useState)((() => Uk.get()));
      return (0, rk.useEffect)((() => (Uk.load(), Rk(Uk.get()), Uk.subscribe((() => {
        Rk(Uk.get())
      })))), []), kk
    }
    const Ck = (0, rk.createContext)(null);

    function Ek() {
      const kk = (0, rk.useContext)(Ck),
        {
          gameState: Rk
        } = (0, ck.p)(["gameState"]),
        {
          hasRecord: jk
        } = yk();
      return null !== kk && void 0 !== kk ? kk : "inGame" === Rk && jk
    }
  },
  44735: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Tk,
      h: () => wk,
      l: () => Qk
    });
    const rk = 5e3;
    let Yk = null;

    function Qk(kk) {
      Yk = {
        key: kk,
        atMs: performance.now()
      }
    }

    function wk() {
      return Yk && performance.now() - Yk.atMs < rk ? Yk.key : null
    }

    function Tk() {
      Yk = null
    }
  },
  44705: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      g: () => Qk
    });
    var rk = jk(4484);

    function Yk(kk, Rk) {
      let jk = 0;
      for (const Qk in kk.unlocks) {
        var Yk;
        (null === (Yk = (0, rk.i)(Qk)) || void 0 === Yk ? void 0 : Yk.scope) === Rk && jk++
      }
      return jk
    }

    function Qk(kk) {
      const {
        creatorSet: Rk
      } = kk, jk = [];
      if (Rk) {
        const {
          scope: Qk,
          name: wk
        } = Rk.game, Tk = Rk.achievements.map((Rk => {
          const jk = (0, rk.g)(Qk, Rk.id),
            Yk = Object.hasOwn(kk.unlocks, jk) ? kk.unlocks[jk] : null,
            wk = Object.hasOwn(kk.counters, jk) ? kk.counters[jk] : 0;
          return {
            key: jk,
            scope: Qk,
            id: Rk.id,
            title: Rk.title,
            description: Rk.description,
            unlockedAt: Yk,
            progress: null === Yk && void 0 !== Rk.target ? {
              value: Math.min(wk, Rk.target),
              target: Rk.target
            } : null
          }
        }));
        jk.push({
          scope: Qk,
          name: wk,
          current: !0,
          unlocked: Yk(kk, Qk),
          total: Tk.length,
          achievements: [...Tk.filter((kk => null !== kk.unlockedAt)), ...Tk.filter((kk => null === kk.unlockedAt))]
        })
      }
      for (const rk of kk.creatorGames) rk.scope !== (null === Rk || void 0 === Rk ? void 0 : Rk.game.scope) && jk.push({
        scope: rk.scope,
        name: rk.name,
        current: !1,
        unlocked: Yk(kk, rk.scope),
        total: null,
        achievements: []
      });
      return jk
    }

    function wk(kk, Rk) {
      const jk = (0, rk.i)(Rk);
      if (!jk || !(0, rk.h)(jk.scope)) return null;
      const [Yk] = Qk(kk), wk = null !== Yk && void 0 !== Yk && Yk.current && Yk.scope === jk.scope ? Yk.achievements.find((kk => kk.key === Rk)) : void 0;
      return wk ? {
        ...wk,
        gameName: Yk.name
      } : null
    }
  },
  39237: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk
    });
    const rk = 10
  },
  44370: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);