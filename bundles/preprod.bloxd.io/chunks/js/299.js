export const id = 299;
export const ids = [296, 299];
export const modules = {
  45286: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Jk,
      f: () => Kk
    });
    Ck(45176);
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(1510),
      ik = Ck(1579),
      Gk = Ck(42737),
      Vk = Ck(45172),
      Yk = Ck(42769),
      dk = Ck(45292),
      uk = Ck(1402);

    function Kk() {
      const {
        t: kk
      } = (0, wk.D)();
      return (0, uk.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: kk("achievements:unverifiedHint"),
        children: kk("achievements:unverified")
      })
    }

    function Qk(kk) {
      let {
        snapshot: ek
      } = kk;
      const {
        t: Ck,
        selectedLanguage: Xk
      } = (0, wk.D)(), Sk = Xk.code, ik = (0, dk.e)(ek);
      return (0, uk.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, uk.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === ik.length ? Ck("achievements:creatorGamesEmpty") : Ck((0, Yk.S)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), ik.map((kk => (0, uk.jsxs)("section", {
          className: Tk()("AchievementCreatorGame", {
            Current: kk.current
          }),
          children: [(0, uk.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, uk.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: kk.name
            }), (0, uk.jsx)(Kk, {}), (0, uk.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === kk.total ? Ck("achievements:creatorUnlockedCount", {
                count: kk.unlocked.toLocaleString(Sk)
              }) : Ck("achievements:unlockedCount", {
                unlocked: kk.unlocked.toLocaleString(Sk),
                total: kk.total.toLocaleString(Sk)
              })
            })]
          }), kk.achievements.map((kk => (0, uk.jsx)(Pk, {
            view: kk
          }, kk.key)))]
        }, kk.scope)))]
      })
    }
    const Jk = (0, Xk.memo)((function(kk) {
      let {
        snapshot: ek
      } = kk;
      const {
        t: Ck
      } = (0, wk.D)();
      return 0 === (0, dk.e)(ek).length ? null : (0, uk.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, uk.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: Ck("achievements:creatorGames")
        }), (0, uk.jsx)(Qk, {
          snapshot: ek
        })]
      })
    }));

    function Pk(kk) {
      let {
        view: ek
      } = kk;
      const {
        t: Ck,
        selectedLanguage: Xk
      } = (0, wk.D)(), Sk = null === ek.unlockedAt;
      return (0, uk.jsxs)(ik.e, {
        level: 2,
        surface: Sk ? "panel" : "card",
        className: Tk()("AchievementRow", {
          Locked: Sk
        }),
        children: [(0, uk.jsx)(Gk.c, {
          className: "AchievementRowIcon",
          scope: ek.scope,
          id: ek.id,
          locked: Sk
        }), (0, uk.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, uk.jsx)("span", {
            className: "AchievementRowTitle",
            children: ek.title
          }), (0, uk.jsx)("span", {
            className: "AchievementRowDescription",
            children: ek.description
          }), (0, uk.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [ek.progress && (0, uk.jsx)(Vk.b, {
              value: ek.progress.value,
              target: ek.progress.target
            }), null !== ek.unlockedAt && (0, uk.jsx)("span", {
              children: Ck("achievements:unlockedOn", {
                date: (0, Yk.d)(Xk.code, ek.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45184: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Gk,
      f: () => ik
    });
    var Xk = Ck(4981),
      Sk = Ck(1510),
      Tk = Ck(42769),
      wk = Ck(1402);

    function ik(kk) {
      return `AchievementDifficulty-${kk}`
    }

    function Gk(kk) {
      let {
        difficulty: ek,
        labelShown: Ck = !0
      } = kk;
      const {
        t: Gk
      } = (0, Sk.D)(), Vk = Xk.e.indexOf(ek) + 1;
      return (0, wk.jsxs)("span", {
        className: `AchievementDifficultyPips ${ik(ek)}`,
        children: [(0, wk.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: Xk.e.map(((kk, ek) => (0, wk.jsx)("span", {
            className: ek < Vk ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, kk)))
        }), (0, wk.jsx)("span", {
          className: Ck ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, Tk.o)(Gk, ek)
        })]
      })
    }
  },
  45172: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ik
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(1510),
      wk = Ck(1402);

    function ik(kk) {
      let {
        value: ek,
        target: Ck,
        compact: Xk = !1
      } = kk;
      const {
        t: ik,
        selectedLanguage: Gk
      } = (0, Tk.D)(), Vk = ik("achievements:progress", {
        value: ek.toLocaleString(Gk.code),
        target: Ck.toLocaleString(Gk.code)
      });
      return (0, wk.jsxs)("div", {
        className: Sk()("AchievementProgress", {
          Compact: Xk
        }),
        children: [(0, wk.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Ck,
          "aria-valuenow": ek,
          "aria-valuetext": Vk,
          children: (0, wk.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*ek/Ck)}%`
            }
          })
        }), (0, wk.jsx)("span", {
          className: "AchievementProgressLabel",
          children: Vk
        })]
      })
    }
  },
  55336: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => Hk
    });
    var Xk = Ck(62),
      Sk = Ck(447),
      Tk = Ck(21),
      wk = Ck(1369),
      ik = Ck(1386),
      Gk = Ck(45155),
      Vk = Ck(2278),
      Yk = Ck(45159);

    function dk(kk) {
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

    function uk(kk, ek) {
      return "moreUnlocks" === kk.kind && "moreUnlocks" === ek.kind ? {
        kind: "moreUnlocks",
        events: [...kk.events, ...ek.events]
      } : "claimed" === kk.kind && "claimed" === ek.kind ? {
        kind: "claimed",
        claimed: (0, Yk.h)(kk.claimed, ek.claimed)
      } : null
    }
    var Kk = Ck(2298),
      Qk = (Ck(42730), Ck(1363)),
      Jk = Ck.n(Qk),
      Pk = Ck(145),
      xk = Ck(4974),
      ck = Ck(42752),
      Ak = Ck(4981),
      yk = Ck(1510),
      Uk = Ck(3219),
      Rk = Ck(3225),
      lk = Ck(45151),
      pk = Ck(45302),
      nk = Ck(45286),
      fk = Ck(42737),
      Zk = Ck(45184),
      ak = Ck(42769),
      qk = Ck(45292),
      bk = Ck(4266),
      rk = Ck(1402);

    function Mk(kk, ek) {
      var Ck;
      const Xk = null !== (Ck = (0, Pk.e)(ek.companions, kk)) && void 0 !== Ck ? Ck : null,
        Sk = (0, qk.c)(ek, kk);
      if (Sk) {
        const {
          scope: ek,
          id: Ck,
          title: Tk,
          description: wk,
          gameName: ik
        } = Sk;
        return {
          key: kk,
          scope: ek,
          id: Ck,
          title: Tk,
          description: wk,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: ik,
          companion: Xk
        }
      }
      const Tk = (0, xk.m)(kk),
        wk = ck.g.getDefinition(kk);
      return Tk && wk ? {
        key: kk,
        scope: Tk.scope,
        id: Tk.name,
        title: wk.title,
        description: wk.description,
        difficulty: (0, Ak.L)(wk),
        claimXp: (0, Ak.bb)(wk),
        reward: ck.g.getReward(kk),
        creatorGameName: null,
        companion: Xk
      } : (console.warn(`No achievement ${kk} to announce`), null)
    }

    function jk(kk) {
      return kk.reduce(((kk, ek) => Ak.e.indexOf(ek.difficulty) > Ak.e.indexOf(kk.difficulty) ? ek : kk))
    }

    function Lk(kk) {
      return kk.filter((kk => null !== kk && "" !== kk)).join(" \xb7 ")
    }

    function zk(kk, ek, Ck, Xk, Sk, Tk) {
      const wk = Xk.length.toLocaleString(ek);
      if ("claimed" === Ck.kind) {
        const Sk = Lk((0, ak.N)(kk, ek, Ck.claimed.xp, Ck.claimed.rewards)),
          Tk = "" === Sk ? null : Sk;
        return 1 === Xk.length ? {
          name: Xk[0].title,
          happened: kk("achievements:toastClaimedOne"),
          gains: Tk,
          description: null
        } : {
          name: kk("achievements:toastClaimedMany", {
            count: wk
          }),
          happened: null,
          gains: Tk,
          description: null
        }
      }
      const ik = function(kk, ek, Ck, Xk) {
          const Sk = Ck.filter((kk => Xk.unclaimed.includes(kk.key)));
          let Tk = 0;
          for (const Vk of Sk) Tk += Vk.claimXp;
          const wk = kk => Xk.rewardScopes.includes(kk.scope),
            [ik] = Sk;
          if (1 === Sk.length && ik.reward && !wk(ik)) return (0, ak.L)(kk, ek, Tk, [ik.reward], ik.scope);
          const Gk = (0, Yk.k)(Sk.map((kk => wk(kk) ? kk.reward : null)));
          return (0, ak.L)(kk, ek, Tk, Gk, null)
        }(kk, ek, Xk, Sk),
        Gk = Tk && null !== ik ? kk("achievements:toastToClaim", {
          what: ik
        }) : ik;
      if ("backfill" === Ck.kind) return {
        name: (0, ak.G)(kk, ek, Ck.backfill.scope, Ck.backfill.keys),
        happened: null,
        gains: Gk,
        description: null
      };
      if ("unlock" === Ck.kind || 1 === Xk.length) {
        const [ek] = Xk;
        if (null !== ek.creatorGameName) return {
          name: ek.title,
          happened: (0, rk.jsxs)(rk.Fragment, {
            children: [(0, rk.jsx)(nk.f, {}), Lk([kk("achievements:toastCreator"), ek.creatorGameName])]
          }),
          gains: null,
          description: ek.description
        };
        const Ck = null === ek.companion ? kk("achievements:toastUnlocked") : kk("achievements:toastUnlockedWith", {
          name: ek.companion
        });
        return {
          name: ek.title,
          happened: (0, rk.jsxs)(rk.Fragment, {
            children: [(0, rk.jsx)(Zk.e, {
              difficulty: ek.difficulty,
              labelShown: !1
            }), Ck]
          }),
          gains: Gk,
          description: `${(0,ak.x)(kk,ek.scope)} \xb7 ${ek.description}`
        }
      }
      return {
        name: kk("achievements:toastMoreUnlocked", {
          count: wk
        }),
        happened: null,
        gains: Gk,
        description: null
      }
    }

    function hk(kk, ek) {
      return "claimed" !== kk.kind && dk(kk).some((kk => ek.claimable.includes(kk)))
    }

    function Dk(kk) {
      const ek = function(kk, ek) {
        const Ck = dk(kk).flatMap((kk => {
          var Ck;
          return ek.claimable.includes(kk) && null !== (Ck = Mk(kk, ek)) && void 0 !== Ck ? Ck : []
        }));
        return Ck.length > 0 ? jk(Ck).key : null
      }(kk, Gk.achievementClientState.getSnapshot());
      null !== ek && (0, pk.h)(ek), wk.g.openPageOver(Sk.G)
    }
    var Ek = Ck(1411),
      sk = Ck(1168),
      Ik = Ck(4962);
    (0, Kk.i)({
      View: function(kk) {
        let {
          toastKey: ek,
          card: Ck,
          showKeys: Sk,
          hide: Tk
        } = kk;
        const {
          t: wk,
          selectedLanguage: ik
        } = (0, yk.D)(), Gk = (0, lk.f)(), Yk = hk(Ck, Gk);
        (0, Xk.useEffect)((() => {
          Sk && Yk && Vk.i.noteActionShown(ek, Rk.J)
        }), [ek, Ck, Sk, Yk]);
        const uk = dk(Ck).flatMap((kk => {
          var ek;
          return null !== (ek = Mk(kk, Gk)) && void 0 !== ek ? ek : []
        }));
        if (0 === uk.length) return null;
        const Kk = jk(uk),
          {
            name: Qk,
            happened: Pk,
            gains: xk,
            description: ck
          } = zk(wk, ik.code, Ck, uk, Gk, Yk);
        return (0, rk.jsxs)(bk.d, {
          className: Jk()("NotificationToastNamed AchievementNotificationToast", (0, Zk.f)(Kk.difficulty)),
          children: [(0, rk.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, rk.jsx)(fk.c, {
              className: "AchievementNotificationToastIcon",
              scope: Kk.scope,
              id: Kk.id,
              locked: !1
            })
          }), (0, rk.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== ck && void 0 !== ck ? ck : void 0,
            children: [(0, rk.jsx)("div", {
              className: "NotificationToastName",
              children: Qk
            }), [{
              line: Pk,
              phoneHidden: !1
            }, {
              line: xk,
              phoneHidden: null !== Pk
            }].map(((kk, ek) => {
              let {
                line: Ck,
                phoneHidden: Xk
              } = kk;
              return Ck && (0, rk.jsx)("div", {
                className: Jk()("NotificationToastStatus", {
                  AchievementNotificationToastPhoneHidden: Xk
                }),
                children: (0, rk.jsx)("span", {
                  children: Ck
                })
              }, ek)
            }))]
          }), (0, rk.jsx)(Uk.c, {
            action: Yk ? {
              label: wk("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                Dk(Ck), Tk()
              }
            } : null,
            showKeys: Sk,
            hide: Tk
          })]
        })
      },
      isClaimable: kk => hk(kk, Gk.achievementClientState.getSnapshot()),
      show: Dk
    });
    const tk = 5e3,
      Wk = new class {
        constructor(kk) {
          this.options = kk, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.xK = [], this.isFeedScheduled = !1
        }
        attach(kk) {
          var ek = this;
          const Ck = [kk.onUnlock((kk => {
              this.push(kk)
            })), kk.onBackfill((kk => {
              this.pushBackfill(kk)
            })), kk.onClaimed((kk => {
              this.pushClaimed(kk)
            })), kk.subscribe((() => {
              !0 === kk.getSnapshot().hidden && this.clear()
            })), Vk.i.addListener((() => {
              this.scheduleFeed()
            }))],
            Xk = this.xK.splice(0);
          if (!0 !== kk.getSnapshot().hidden)
            for (const Sk of Xk) this.announceAgain(Sk);
          return function() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            for (const ek of Ck) ek();
            const Xk = [...ek.waiting, ...ek.pending.map((kk => ({
              kind: "unlock",
              event: kk
            })))];
            ek.clear(), ek.xK = kk ? Xk : []
          }
        }
        setHeld(kk) {
          this.isHeld = kk, this.feed()
        }
        achievementsMenuOpened() {
          this.pending = [], this.waiting = this.waiting.filter((kk => "claimed" === kk.kind)), Vk.i.hideAchievements((kk => "claimed" !== kk.kind))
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
        announceAgain(kk) {
          switch (kk.kind) {
            case "unlock":
              this.push(kk.event);
              break;
            case "moreUnlocks":
              for (const ek of kk.events) this.push(ek);
              break;
            case "backfill":
              this.pushBackfill(kk.backfill);
              break;
            case "claimed":
              this.pushClaimed(kk.claimed)
          }
        }
        clear() {
          null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], Vk.i.hideAchievements((() => !0))
        }
        flush() {
          const kk = this.pending.filter((kk => {
            var ek, Ck, Xk;
            return this.options.isAnnounceable(kk.key) && (null === (ek = null === (Ck = (Xk = this.options).announcesUnlock) || void 0 === Ck ? void 0 : Ck.call(Xk, kk.key)) || void 0 === ek || ek)
          }));
          if (this.pending = [], !this.options.isAchievementsMenuOpen())
            for (const ek of kk) {
              const kk = this.getCards(),
                Ck = kk.filter((kk => "unlock" === kk.kind)).length < 3 && !kk.some((kk => "moreUnlocks" === kk.kind));
              this.enqueue(Ck ? {
                kind: "unlock",
                event: ek
              } : {
                kind: "moreUnlocks",
                events: [ek]
              })
            }
        }
        getCards() {
          return [...this.getShownCards(), ...this.waiting]
        }
        getShownCards() {
          return Vk.i.getToasts().flatMap((kk => "achievement" === kk.kind ? [kk.card] : []))
        }
        enqueue(kk) {
          for (const [ek, Ck] of this.waiting.entries()) {
            const Xk = uk(Ck, kk);
            if (Xk) return void(this.waiting[ek] = Xk)
          }
          this.waiting.push(kk), this.feed()
        }
        scheduleFeed() {
          this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
            this.isFeedScheduled = !1, this.feed()
          })))
        }
        feed() {
          if (!this.isHeld && (this.waiting = this.waiting.filter((kk => !!dk(kk).some(this.options.isAnnounceable) && !Vk.i.joinAchievement((ek => uk(ek, kk))))), !this.options.isAchievementsMenuOpen()))
            for (; this.waiting.length > 0 && Vk.i.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
              const [kk, ...ek] = this.waiting;
              this.waiting = ek, Vk.i.showAchievement("moreUnlocks" === kk.kind && 1 === kk.events.length ? {
                kind: "unlock",
                event: kk.events[0]
              } : kk)
            }
        }
      }({
        isAchievementsMenuOpen: () => (0, ik.k)(wk.g.stack(), Sk.G),
        isAnnounceable: kk => null !== Mk(kk, Gk.achievementClientState.getSnapshot()),
        announcesUnlock: Ik.e,
        getShownLimit: () => Tk.b.get("isTouchScreen") ? 2 : 3
      });

    function Hk() {
      const {
        loadingOverlayVisible: kk,
        menuStack: ek,
        deathScreenShown: Ck
      } = (0, Tk.r)(["loadingOverlayVisible", "menuStack", "deathScreenShown"]), wk = function(kk) {
        const ek = (0, sk.m)(Ek.o) && kk,
          [Ck, Sk] = (0, Xk.useState)(!1);
        return (0, Xk.useEffect)((() => {
          if (!ek) return void Sk(!1);
          const kk = setTimeout((() => {
            Sk(!0)
          }), tk);
          return () => {
            clearTimeout(kk)
          }
        }), [ek]), ek && !Ck
      }(Ck), Vk = (0, ik.k)(ek, Sk.G);
      (0, Xk.useEffect)((() => {
        Wk.setHeld(kk || Vk || wk)
      }), [kk, Vk, wk]);
      const Yk = (0, Xk.useRef)(wk);
      return Yk.current = wk, (0, Xk.useEffect)((() => {
        const kk = Wk.attach(Gk.achievementClientState);
        return () => {
          kk(Yk.current)
        }
      }), []), (0, Xk.useEffect)((() => {
        Vk && Wk.achievementsMenuOpened()
      }), [Vk]), null
    }
  },
  45151: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => dk,
      f: () => Vk,
      i: () => Kk
    });
    var Xk = Ck(62),
      Sk = Ck(45155);

    function Tk(kk) {
      let {
        achRarities: ek
      } = kk;
      return new Map(Object.entries(ek).map((kk => {
        let [ek, {
          achPercent: Ck,
          achTier: Xk
        }] = kk;
        return [ek, {
          percent: Ck,
          tier: Xk
        }]
      })))
    }
    var wk = Ck(2058),
      ik = Ck(1420),
      Gk = Ck(21);

    function Vk() {
      const [kk, ek] = (0, Xk.useState)((() => Sk.achievementClientState.getSnapshot()));
      return (0, Xk.useEffect)((() => (ek(Sk.achievementClientState.getSnapshot()), Sk.achievementClientState.subscribe((() => {
        ek(Sk.achievementClientState.getSnapshot())
      })))), []), kk
    }
    const Yk = new class {
      constructor(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = kk, this.now = ek, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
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
          this.mocked || this.set(Tk(kk))
        }), (kk => {
          console.error("Failed to load achievement rarities", kk)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(kk) {
        this.mocked = !0, this.set(Tk(kk))
      }
      set(kk) {
        this.rarities = kk;
        for (const ek of this.listeners) ek()
      }
    }((async () => wk.c.makeSocialApiRequest("/social/get-achievement-rarity", await ik.userContextManager.getCurrentUserContext())));

    function dk() {
      const [kk, ek] = (0, Xk.useState)((() => Yk.get()));
      return (0, Xk.useEffect)((() => (Yk.load(), ek(Yk.get()), Yk.subscribe((() => {
        ek(Yk.get())
      })))), []), kk
    }
    const uk = (0, Xk.createContext)(null);

    function Kk() {
      const kk = (0, Xk.useContext)(uk),
        {
          gameState: ek
        } = (0, Gk.r)(["gameState"]),
        {
          hasRecord: Ck
        } = Vk();
      return null !== kk && void 0 !== kk ? kk : "inGame" === ek && Ck
    }
  },
  45302: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => ik,
      f: () => wk,
      h: () => Tk
    });
    const Xk = 5e3;
    let Sk = null;

    function Tk(kk) {
      Sk = {
        key: kk,
        atMs: performance.now()
      }
    }

    function wk() {
      return Sk && performance.now() - Sk.atMs < Xk ? Sk.key : null
    }

    function ik() {
      Sk = null
    }
  },
  45292: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk,
      e: () => Tk
    });
    var Xk = Ck(4974);

    function Sk(kk, ek) {
      let Ck = 0;
      for (const Tk in kk.unlocks) {
        var Sk;
        (null === (Sk = (0, Xk.m)(Tk)) || void 0 === Sk ? void 0 : Sk.scope) === ek && Ck++
      }
      return Ck
    }

    function Tk(kk) {
      const {
        creatorSet: ek
      } = kk, Ck = [];
      if (ek) {
        const {
          scope: Tk,
          name: wk
        } = ek.game, ik = ek.achievements.map((ek => {
          const Ck = (0, Xk.h)(Tk, ek.id),
            Sk = Object.hasOwn(kk.unlocks, Ck) ? kk.unlocks[Ck] : null,
            wk = Object.hasOwn(kk.counters, Ck) ? kk.counters[Ck] : 0;
          return {
            key: Ck,
            scope: Tk,
            id: ek.id,
            title: ek.title,
            description: ek.description,
            unlockedAt: Sk,
            progress: null === Sk && void 0 !== ek.target ? {
              value: Math.min(wk, ek.target),
              target: ek.target
            } : null
          }
        }));
        Ck.push({
          scope: Tk,
          name: wk,
          current: !0,
          unlocked: Sk(kk, Tk),
          total: ik.length,
          achievements: [...ik.filter((kk => null !== kk.unlockedAt)), ...ik.filter((kk => null === kk.unlockedAt))]
        })
      }
      for (const Xk of kk.creatorGames) Xk.scope !== (null === ek || void 0 === ek ? void 0 : ek.game.scope) && Ck.push({
        scope: Xk.scope,
        name: Xk.name,
        current: !1,
        unlocked: Sk(kk, Xk.scope),
        total: null,
        achievements: []
      });
      return Ck
    }

    function wk(kk, ek) {
      const Ck = (0, Xk.m)(ek);
      if (!Ck || !(0, Xk.k)(Ck.scope)) return null;
      const [Sk] = Tk(kk), wk = null !== Sk && void 0 !== Sk && Sk.current && Sk.scope === Ck.scope ? Sk.achievements.find((kk => kk.key === ek)) : void 0;
      return wk ? {
        ...wk,
        gameName: Sk.name
      } : null
    }
  },
  40283: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk
    });
    const Xk = 10
  },
  45176: () => {}
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);