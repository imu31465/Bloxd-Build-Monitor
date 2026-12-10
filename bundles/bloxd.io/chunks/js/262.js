export const id = 262;
export const ids = [260, 262];
export const modules = {
  42405: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Er,
      d: () => nr
    });
    or(42408);
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(1329),
      Zr = or(40013),
      dr = or(42388),
      Rr = or(40026),
      gr = or(42417),
      Xr = or(1425);

    function nr() {
      const {
        t: rr
      } = (0, Vr.v)();
      return (0, Xr.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: rr("achievements:unverifiedHint"),
        children: rr("achievements:unverified")
      })
    }

    function Sr(rr) {
      let {
        snapshot: Wr
      } = rr;
      const {
        t: or,
        selectedLanguage: mr
      } = (0, Vr.v)(), Zr = mr.code, dr = (0, gr.d)(Wr);
      return (0, Xr.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, Xr.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === dr.length ? or("achievements:creatorGamesEmpty") : or("achievements:creatorGamesNotice")
        }), dr.map((rr => (0, Xr.jsxs)("section", {
          className: xr()("AchievementCreatorGame", {
            Current: rr.current
          }),
          children: [(0, Xr.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, Xr.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: rr.name
            }), (0, Xr.jsx)(nr, {}), (0, Xr.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === rr.total ? or("achievements:creatorUnlockedCount", {
                count: rr.unlocked.toLocaleString(Zr)
              }) : or("achievements:unlockedCount", {
                unlocked: rr.unlocked.toLocaleString(Zr),
                total: rr.total.toLocaleString(Zr)
              })
            })]
          }), rr.achievements.map((rr => (0, Xr.jsx)(Br, {
            view: rr
          }, rr.key)))]
        }, rr.scope)))]
      })
    }

    function Er(rr) {
      let {
        snapshot: Wr
      } = rr;
      const {
        t: or
      } = (0, Vr.v)();
      return 0 === (0, gr.d)(Wr).length ? null : (0, Xr.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, Xr.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: or("achievements:creatorGames")
        }), (0, Xr.jsx)(Sr, {
          snapshot: Wr
        })]
      })
    }

    function Br(rr) {
      let {
        view: Wr
      } = rr;
      const {
        t: or,
        selectedLanguage: mr
      } = (0, Vr.v)(), gr = null === Wr.unlockedAt;
      return (0, Xr.jsxs)("div", {
        className: xr()("AchievementRow", {
          Locked: gr
        }),
        children: [(0, Xr.jsx)(Zr.c, {
          className: "AchievementRowIcon",
          scope: Wr.scope,
          id: Wr.id,
          locked: gr
        }), (0, Xr.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Xr.jsx)("span", {
            className: "AchievementRowTitle",
            children: Wr.title
          }), (0, Xr.jsx)("span", {
            className: "AchievementRowDescription",
            children: Wr.description
          }), (0, Xr.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Wr.progress && (0, Xr.jsx)(dr.b, {
              value: Wr.progress.value,
              target: Wr.progress.target
            }), null !== Wr.unlockedAt && (0, Xr.jsx)("span", {
              children: or("achievements:unlockedOn", {
                date: (0, Rr.d)(mr.code, Wr.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  42374: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Rr,
      d: () => dr
    });
    var mr = or(4129),
      xr = or(1329),
      Vr = or(40026),
      Zr = or(1425);

    function dr(rr) {
      return `AchievementDifficulty-${rr}`
    }

    function Rr(rr) {
      let {
        difficulty: Wr,
        labelShown: or = !0
      } = rr;
      const {
        t: Rr
      } = (0, xr.v)(), gr = mr.e.indexOf(Wr) + 1;
      return (0, Zr.jsxs)("span", {
        className: `AchievementDifficultyPips ${dr(Wr)}`,
        children: [(0, Zr.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: mr.e.map(((rr, Wr) => (0, Zr.jsx)("span", {
            className: Wr < gr ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, rr)))
        }), (0, Zr.jsx)("span", {
          className: or ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, Vr.j)(Rr, Wr)
        })]
      })
    }
  },
  40013: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => zr
    });
    var mr = or(68),
      xr = or(1247),
      Vr = or.n(xr),
      Zr = or(40019),
      dr = or(4122),
      Rr = or(4129);
    const gr = new Map([
      [Rr.lb, () => or.e(320).then((() => or(52857))).then((rr => rr.default))]
    ]);
    var Xr = or(1644),
      nr = or(1425);
    const Sr = new Map;

    function Er(rr) {
      var Wr;
      const [or, xr] = (0, mr.useState)(null);
      return (0, mr.useEffect)((() => {
        if (null === rr || Sr.has(rr) || ! function(rr) {
            return gr.has(rr)
          }(rr)) return;
        let Wr = !0;
        return async function(rr) {
          const Wr = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gr).get(rr);
          return Wr ? Wr().catch((Wr => (console.error(`Failed to load achievement art for ${rr}`, Wr), null))) : null
        }(rr).then((or => {
          null !== or && (Sr.set(rr, or), Wr && xr({
            scope: rr,
            art: or
          }))
        })), () => {
          Wr = !1
        }
      }), [rr]), null === rr ? null : (null === or || void 0 === or ? void 0 : or.scope) === rr ? or.art : null !== (Wr = Sr.get(rr)) && void 0 !== Wr ? Wr : null
    }
    const Br = 128;
    let Nr = 0;

    function Ur(rr) {
      let {
        src: Wr,
        silhouette: or
      } = rr;
      const [xr] = (0, mr.useState)((() => Nr++)), [Vr, Zr] = (0, mr.useState)(!1);
      if (Vr) return null;
      const dr = `AchievementArtOutline${xr}${or?"Silhouette":""}`;
      return (0, nr.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, nr.jsxs)("filter", {
          id: dr,
          colorInterpolationFilters: "sRGB",
          children: [(0, nr.jsx)("feComponentTransfer", {
            in: or ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, nr.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, nr.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), or ? (0, nr.jsxs)(nr.Fragment, {
            children: [(0, nr.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, nr.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, nr.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, nr.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, nr.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, dr), (0, nr.jsx)("image", {
          href: Wr,
          width: Br,
          height: Br,
          filter: `url(#${dr})`,
          onError: () => {
            Zr(!0)
          }
        })]
      })
    }
    const zr = (0, mr.memo)((function(rr) {
      let {
        scope: Wr,
        id: or,
        locked: mr,
        hidden: xr = !1,
        lockBadge: Rr = !0,
        className: gr
      } = rr;
      const Sr = Er(xr ? null : Wr),
        Br = Sr && Object.hasOwn(Sr, or) ? Sr[or] : null,
        Nr = xr ? null : function(rr, Wr) {
          var or, mr;
          return null !== (or = null === (mr = Zr.h.getDefinition((0, dr.f)(rr, Wr))) || void 0 === mr ? void 0 : mr.category) && void 0 !== or ? or : null
        }(Wr, or);
      return (0, nr.jsxs)("span", {
        className: Vr()("AchievementIcon", Nr && `AchievementTile-${Nr}`, gr, {
          AchievementIconLocked: mr
        }),
        "aria-hidden": "true",
        children: [(0, nr.jsxs)("span", {
          className: "AchievementIconFace",
          children: [xr && (0, nr.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== Br && (0, nr.jsx)(Ur, {
            src: Br,
            silhouette: mr
          }, Br)]
        }), mr && Rr && (0, nr.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, nr.jsx)(Xr.e, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42388: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => dr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(1329),
      Zr = or(1425);

    function dr(rr) {
      let {
        value: Wr,
        target: or,
        compact: mr = !1
      } = rr;
      const {
        t: dr,
        selectedLanguage: Rr
      } = (0, Vr.v)(), gr = dr("achievements:progress", {
        value: Wr.toLocaleString(Rr.code),
        target: or.toLocaleString(Rr.code)
      });
      return (0, Zr.jsxs)("div", {
        className: xr()("AchievementProgress", {
          Compact: mr
        }),
        children: [(0, Zr.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": or,
          "aria-valuenow": Wr,
          "aria-valuetext": gr,
          children: (0, Zr.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*Wr/or)}%`
            }
          })
        }), (0, Zr.jsx)("span", {
          className: "AchievementProgressLabel",
          children: gr
        })]
      })
    }
  },
  53213: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => er
    });
    var mr = or(68),
      xr = or(412),
      Vr = or(20),
      Zr = or(42313),
      dr = or(1933),
      Rr = or(42317);

    function gr(rr) {
      switch (rr.kind) {
        case "unlock":
          return [rr.event.key];
        case "moreUnlocks":
          return rr.events.map((rr => rr.key));
        case "backfill":
          return rr.backfill.keys;
        case "claimed":
          return rr.claimed.keys
      }
    }

    function Xr(rr, Wr) {
      return "moreUnlocks" === rr.kind && "moreUnlocks" === Wr.kind ? {
        kind: "moreUnlocks",
        events: [...rr.events, ...Wr.events]
      } : "claimed" === rr.kind && "claimed" === Wr.kind ? {
        kind: "claimed",
        claimed: (0, Rr.g)(rr.claimed, Wr.claimed)
      } : null
    }
    var nr = or(1947),
      Sr = (or(39999), or(1247)),
      Er = or.n(Sr),
      Br = or(128),
      Nr = or(4122),
      Ur = or(40019),
      zr = or(4129),
      Dr = or(1329),
      pr = or(2677),
      Kr = or(2680),
      Lr = or(42345),
      lr = or(42437),
      Qr = or(42405),
      Fr = or(40013),
      ar = or(42374),
      Cr = or(40026),
      Ar = or(42417),
      fr = or(1425);

    function wr(rr, Wr) {
      var or;
      const mr = null !== (or = (0, Br.d)(Wr.companions, rr)) && void 0 !== or ? or : null,
        xr = (0, Ar.c)(Wr, rr);
      if (xr) {
        const {
          scope: Wr,
          id: or,
          title: Vr,
          description: Zr,
          gameName: dr
        } = xr;
        return {
          key: rr,
          scope: Wr,
          id: or,
          title: Vr,
          description: Zr,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: dr,
          companion: mr
        }
      }
      const Vr = (0, Nr.k)(rr),
        Zr = Ur.h.getDefinition(rr);
      return Vr && Zr ? {
        key: rr,
        scope: Vr.scope,
        id: Vr.name,
        title: Zr.title,
        description: Zr.description,
        difficulty: (0, zr.P)(Zr),
        claimXp: (0, zr.ib)(Zr),
        reward: Ur.h.getReward(rr),
        creatorGameName: null,
        companion: mr
      } : (console.warn(`No achievement ${rr} to announce`), null)
    }

    function Or(rr) {
      return rr.reduce(((rr, Wr) => zr.e.indexOf(Wr.difficulty) > zr.e.indexOf(rr.difficulty) ? Wr : rr))
    }

    function kr(rr) {
      return rr.filter((rr => null !== rr && "" !== rr)).join(" \xb7 ")
    }

    function hr(rr, Wr, or, mr, xr, Vr) {
      const Zr = mr.length.toLocaleString(Wr);
      if ("claimed" === or.kind) {
        const xr = kr((0, Cr.H)(rr, Wr, or.claimed.xp, or.claimed.rewards)),
          Vr = "" === xr ? null : xr;
        return 1 === mr.length ? {
          name: mr[0].title,
          happened: rr("achievements:toastClaimedOne"),
          gains: Vr,
          description: null
        } : {
          name: rr("achievements:toastClaimedMany", {
            count: Zr
          }),
          happened: null,
          gains: Vr,
          description: null
        }
      }
      const dr = function(rr, Wr, or, mr) {
          const xr = or.filter((rr => mr.unclaimed.includes(rr.key)));
          let Vr = 0;
          for (const Rr of xr) Vr += Rr.claimXp;
          const Zr = rr => mr.rewardScopes.includes(rr.scope),
            [dr] = xr;
          if (1 === xr.length && dr.reward && !Zr(dr)) return (0, Cr.L)(rr, Wr, Vr, [dr.reward], dr.scope);
          const gr = (0, Rr.h)(xr.map((rr => Zr(rr) ? rr.reward : null)));
          return (0, Cr.L)(rr, Wr, Vr, gr, null)
        }(rr, Wr, mr, xr),
        gr = Vr && null !== dr ? rr("achievements:toastToClaim", {
          what: dr
        }) : dr;
      if ("backfill" === or.kind) return {
        name: (0, Cr.D)(rr, Wr, or.backfill.scope, or.backfill.keys),
        happened: null,
        gains: gr,
        description: null
      };
      if ("unlock" === or.kind || 1 === mr.length) {
        const [Wr] = mr;
        if (null !== Wr.creatorGameName) return {
          name: Wr.title,
          happened: (0, fr.jsxs)(fr.Fragment, {
            children: [(0, fr.jsx)(Qr.d, {}), kr([rr("achievements:toastCreator"), Wr.creatorGameName])]
          }),
          gains: null,
          description: Wr.description
        };
        const or = null === Wr.companion ? rr("achievements:toastUnlocked") : rr("achievements:toastUnlockedWith", {
          name: Wr.companion
        });
        return {
          name: Wr.title,
          happened: (0, fr.jsxs)(fr.Fragment, {
            children: [(0, fr.jsx)(ar.c, {
              difficulty: Wr.difficulty,
              labelShown: !1
            }), or]
          }),
          gains: gr,
          description: `${(0,Cr.r)(rr,Wr.scope)} \xb7 ${Wr.description}`
        }
      }
      return {
        name: rr("achievements:toastMoreUnlocked", {
          count: Zr
        }),
        happened: null,
        gains: gr,
        description: null
      }
    }

    function cr(rr, Wr) {
      return "claimed" !== rr.kind && gr(rr).some((rr => Wr.claimable.includes(rr)))
    }

    function br(rr) {
      const Wr = function(rr, Wr) {
        const or = gr(rr).flatMap((rr => {
          var or;
          return Wr.claimable.includes(rr) && null !== (or = wr(rr, Wr)) && void 0 !== or ? or : []
        }));
        return or.length > 0 ? Or(or).key : null
      }(rr, Zr.achievementClientState.getSnapshot());
      null !== Wr && (0, lr.g)(Wr), Vr.d.set({
        openEverythingMenuName: xr.w
      })
    }
    var Gr = or(4115);
    (0, nr.g)({
      View: function(rr) {
        let {
          toastKey: Wr,
          card: or,
          showKeys: xr,
          hide: Vr
        } = rr;
        const {
          t: Zr,
          selectedLanguage: Rr
        } = (0, Dr.v)(), Xr = (0, Lr.f)(), nr = cr(or, Xr);
        (0, mr.useEffect)((() => {
          xr && nr && dr.i.noteActionShown(Wr, Kr.D)
        }), [Wr, or, xr, nr]);
        const Sr = gr(or).flatMap((rr => {
          var Wr;
          return null !== (Wr = wr(rr, Xr)) && void 0 !== Wr ? Wr : []
        }));
        if (0 === Sr.length) return null;
        const Br = Or(Sr),
          {
            name: Nr,
            happened: Ur,
            gains: zr,
            description: lr
          } = hr(Zr, Rr.code, or, Sr, Xr, nr);
        return (0, fr.jsxs)("div", {
          className: Er()("NotificationToast NotificationToastNamed AchievementNotificationToast", (0, ar.d)(Br.difficulty)),
          children: [(0, fr.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, fr.jsx)(Fr.c, {
              className: "AchievementNotificationToastIcon",
              scope: Br.scope,
              id: Br.id,
              locked: !1
            })
          }), (0, fr.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== lr && void 0 !== lr ? lr : void 0,
            children: [(0, fr.jsx)("div", {
              className: "NotificationToastName",
              children: Nr
            }), [Ur, zr].map(((rr, Wr) => rr && (0, fr.jsx)("div", {
              className: "NotificationToastStatus",
              children: (0, fr.jsx)("span", {
                children: rr
              })
            }, Wr)))]
          }), (0, fr.jsx)(pr.d, {
            action: nr ? {
              label: Zr("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                br(or), Vr()
              }
            } : null,
            showKeys: xr,
            hide: Vr
          })]
        })
      },
      isClaimable: rr => cr(rr, Zr.achievementClientState.getSnapshot()),
      show: br
    });
    const tr = new class {
      constructor(rr) {
        this.options = rr, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(rr) {
        const Wr = [rr.onUnlock((rr => {
          this.push(rr)
        })), rr.onBackfill((rr => {
          this.pushBackfill(rr)
        })), rr.onClaimed((rr => {
          this.pushClaimed(rr)
        })), rr.subscribe((() => {
          !0 === rr.getSnapshot().hidden && this.clear()
        })), dr.i.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const rr of Wr) rr();
          this.clear()
        }
      }
      setHeld(rr) {
        this.isHeld = rr, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((rr => "claimed" === rr.kind)), dr.i.hideAchievements((rr => "claimed" !== rr.kind))
      }
      push(rr) {
        this.pending.push(rr), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(rr) {
        !this.options.isAchievementsMenuOpen() && rr.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: rr
        })
      }
      pushClaimed(rr) {
        rr.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: rr
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], dr.i.hideAchievements((() => !0))
      }
      flush() {
        const rr = this.pending.filter((rr => {
          var Wr, or, mr;
          return this.options.isAnnounceable(rr.key) && (null === (Wr = null === (or = (mr = this.options).announcesUnlock) || void 0 === or ? void 0 : or.call(mr, rr.key)) || void 0 === Wr || Wr)
        }));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const Wr of rr) {
            const rr = this.getCards(),
              or = rr.filter((rr => "unlock" === rr.kind)).length < 3 && !rr.some((rr => "moreUnlocks" === rr.kind));
            this.enqueue(or ? {
              kind: "unlock",
              event: Wr
            } : {
              kind: "moreUnlocks",
              events: [Wr]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return dr.i.getToasts().flatMap((rr => "achievement" === rr.kind ? [rr.card] : []))
      }
      enqueue(rr) {
        for (const [Wr, or] of this.waiting.entries()) {
          const mr = Xr(or, rr);
          if (mr) return void(this.waiting[Wr] = mr)
        }
        this.waiting.push(rr), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((rr => !dr.i.joinAchievement((Wr => Xr(Wr, rr))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && dr.i.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [rr, ...Wr] = this.waiting;
            this.waiting = Wr, dr.i.showAchievement("moreUnlocks" === rr.kind && 1 === rr.events.length ? {
              kind: "unlock",
              event: rr.events[0]
            } : rr)
          }
      }
    }({
      isAchievementsMenuOpen: () => Vr.d.get("openEverythingMenuName") === xr.w,
      isAnnounceable: rr => null !== wr(rr, Zr.achievementClientState.getSnapshot()),
      announcesUnlock: Gr.i,
      getShownLimit: () => Vr.d.get("isTouchScreen") ? 2 : 3
    });

    function er() {
      const {
        openEverythingMenuName: rr,
        loadingOverlayVisible: Wr
      } = (0, Vr.s)(["openEverythingMenuName", "loadingOverlayVisible"]), or = rr === xr.w;
      return (0, mr.useEffect)((() => {
        tr.setHeld(Wr || or)
      }), [Wr, or]), (0, mr.useEffect)((() => tr.attach(Zr.achievementClientState)), []), (0, mr.useEffect)((() => {
        or && tr.achievementsMenuOpened()
      }), [or]), null
    }
  },
  42345: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => nr,
      f: () => gr,
      g: () => Er
    });
    var mr = or(68),
      xr = or(42313);

    function Vr(rr) {
      let {
        achRarities: Wr
      } = rr;
      return new Map(Object.entries(Wr).map((rr => {
        let [Wr, {
          achPercent: or,
          achTier: mr
        }] = rr;
        return [Wr, {
          percent: or,
          tier: mr
        }]
      })))
    }
    var Zr = or(1793),
      dr = or(1270),
      Rr = or(20);

    function gr() {
      const [rr, Wr] = (0, mr.useState)((() => xr.achievementClientState.getSnapshot()));
      return (0, mr.useEffect)((() => (Wr(xr.achievementClientState.getSnapshot()), xr.achievementClientState.subscribe((() => {
        Wr(xr.achievementClientState.getSnapshot())
      })))), []), rr
    }
    const Xr = new class {
      constructor(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = rr, this.now = Wr, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      load() {
        const rr = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && rr - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = rr, this.fetchRarities().then((rr => {
          this.mocked || this.set(Vr(rr))
        }), (rr => {
          console.error("Failed to load achievement rarities", rr)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(rr) {
        this.mocked = !0, this.set(Vr(rr))
      }
      set(rr) {
        this.rarities = rr;
        for (const Wr of this.listeners) Wr()
      }
    }((async () => Zr.e.makeSocialApiRequest("/social/get-achievement-rarity", await dr.userContextManager.getCurrentUserContext())));

    function nr() {
      const [rr, Wr] = (0, mr.useState)((() => Xr.get()));
      return (0, mr.useEffect)((() => (Xr.load(), Wr(Xr.get()), Xr.subscribe((() => {
        Wr(Xr.get())
      })))), []), rr
    }
    const Sr = (0, mr.createContext)(null);

    function Er() {
      const rr = (0, mr.useContext)(Sr),
        {
          gameState: Wr
        } = (0, Rr.s)(["gameState"]),
        {
          hasRecord: or
        } = gr();
      return null !== rr && void 0 !== rr ? rr : "inGame" === Wr && or
    }
  },
  40026: (rr, Wr, or) => {
    or.d(Wr, {
      B: () => Nr,
      D: () => gr,
      H: () => Sr,
      L: () => Er,
      P: () => nr,
      T: () => Fr,
      d: () => Kr,
      e: () => Lr,
      f: () => Rr,
      h: () => zr,
      j: () => Br,
      l: () => Qr,
      m: () => Dr,
      n: () => pr,
      r: () => Zr,
      u: () => Ur,
      x: () => lr
    });
    var mr = or(4129),
      xr = or(4122),
      Vr = or(4692);

    function Zr(rr, Wr) {
      return rr(`achievements:set_${Wr}`)
    }
    const dr = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function Rr(rr, Wr, or) {
      let xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Vr = rr(dr[Wr], {
        game: Zr(rr, or),
        minutes: mr.l
      });
      return null === xr ? Vr : rr("achievements:countsInWithMaxPerMinute", {
        where: Vr,
        max: xr
      })
    }

    function gr(rr, Wr, or, Vr) {
      const dr = Vr.filter((rr => {
        var Wr;
        return (null === (Wr = (0, xr.k)(rr)) || void 0 === Wr ? void 0 : Wr.scope) === or
      })).length;
      if (or === mr.lb) return 1 === dr ? rr("achievements:toastBackfillAccountOne") : rr("achievements:toastBackfillAccountMany", {
        count: dr.toLocaleString(Wr)
      });
      const Rr = Zr(rr, or);
      return 1 === dr ? rr("achievements:toastBackfillOne", {
        game: Rr
      }) : rr("achievements:toastBackfillMany", {
        count: dr.toLocaleString(Wr),
        game: Rr
      })
    }

    function Xr(rr, Wr, or) {
      const mr = or.amount.toLocaleString(Wr);
      return 1 === or.amount ? rr(`achievements:reward_${or.currency}_one`, {
        count: mr
      }) : rr(`achievements:reward_${or.currency}_many`, {
        count: mr
      })
    }

    function nr(rr, Wr, or) {
      let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return or <= 0 || null === (0, Vr.e)(mr) ? null : rr("achievements:seasonPassXp", {
        xp: or.toLocaleString(Wr)
      })
    }

    function Sr(rr, Wr, or, mr) {
      const xr = nr(rr, Wr, or),
        Vr = null === xr ? [] : [xr];
      for (const Zr of mr) Vr.push(Xr(rr, Wr, Zr));
      return Vr
    }

    function Er(rr, Wr, or, mr, xr) {
      const Vr = Sr(rr, Wr, or, mr);
      if (0 === Vr.length) return null;
      const dr = 1 === Vr.length ? Vr[0] : rr("achievements:claimAnd", {
        first: Vr.slice(0, -1).join(", "),
        last: Vr.at(-1)
      });
      return null === xr ? dr : rr("achievements:toastClaimIn", {
        what: dr,
        game: Zr(rr, xr)
      })
    }

    function Br(rr, Wr) {
      return rr(`achievements:difficulty_${Wr}`)
    }

    function Nr(rr, Wr) {
      return Wr.hidden ? rr("achievements:secretTitle") : Wr.definition.title
    }

    function Ur(rr, Wr) {
      return rr("achievements:tier", {
        tier: `${Wr.index}/${Wr.count}`
      })
    }

    function zr(rr, Wr) {
      return Wr.hidden ? Wr.definition.hint ? rr("achievements:secretHint", {
        hint: Wr.definition.hint
      }) : "" : Wr.definition.description
    }

    function Dr(rr, Wr) {
      return null !== Wr.unlockedAt || Wr.hidden || null === Wr.progressLimit ? null : rr(`achievements:progressLimit_${Wr.progressLimit}`)
    }

    function pr(rr, Wr, or) {
      const mr = rr(`achievements:rarity_${or.tier}`);
      if (or.percent > 0 && or.percent < .1) return rr("achievements:rarityUnderTenth", {
        tier: mr
      });
      const xr = or.percent < 1 ? 1 : 0;
      return rr("achievements:rarityLine", {
        tier: mr,
        percent: (Math.floor(or.percent * 10 ** xr) / 10 ** xr).toLocaleString(Wr, {
          maximumFractionDigits: xr
        })
      })
    }

    function Kr(rr, Wr) {
      return new Date(1e3 * Wr).toLocaleDateString(rr, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function Lr(rr, Wr) {
      return new Date(Wr).toLocaleDateString(rr, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function lr(rr, Wr, or) {
      return rr(`achievements:timeLeft_${or.unit}`, {
        count: or.count.toLocaleString(Wr)
      })
    }

    function Qr(rr, Wr, or) {
      return rr("achievements:endsIn", {
        time: lr(rr, Wr, or)
      })
    }

    function Fr(rr, Wr, or) {
      return rr("achievements:levelProgress", {
        value: or.xpIntoLevel.toLocaleString(Wr),
        target: or.xpForNextLevel.toLocaleString(Wr),
        next: (or.level + 1).toLocaleString(Wr)
      })
    }
  },
  39999: (rr, Wr, or) => {
    const mr = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, or(1329).b)(mr)
  },
  42437: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => dr,
      f: () => Zr,
      g: () => Vr
    });
    const mr = 5e3;
    let xr = null;

    function Vr(rr) {
      xr = {
        key: rr,
        atMs: performance.now()
      }
    }

    function Zr() {
      return xr && performance.now() - xr.atMs < mr ? xr.key : null
    }

    function dr() {
      xr = null
    }
  },
  42417: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr,
      d: () => Vr
    });
    var mr = or(4122);

    function xr(rr, Wr) {
      let or = 0;
      for (const Vr in rr.unlocks) {
        var xr;
        (null === (xr = (0, mr.k)(Vr)) || void 0 === xr ? void 0 : xr.scope) === Wr && or++
      }
      return or
    }

    function Vr(rr) {
      const {
        creatorSet: Wr
      } = rr, or = [];
      if (Wr) {
        const {
          scope: Vr,
          name: Zr
        } = Wr.game, dr = Wr.achievements.map((Wr => {
          const or = (0, mr.f)(Vr, Wr.id),
            xr = Object.hasOwn(rr.unlocks, or) ? rr.unlocks[or] : null,
            Zr = Object.hasOwn(rr.counters, or) ? rr.counters[or] : 0;
          return {
            key: or,
            scope: Vr,
            id: Wr.id,
            title: Wr.title,
            description: Wr.description,
            unlockedAt: xr,
            progress: null === xr && void 0 !== Wr.target ? {
              value: Math.min(Zr, Wr.target),
              target: Wr.target
            } : null
          }
        }));
        or.push({
          scope: Vr,
          name: Zr,
          current: !0,
          unlocked: xr(rr, Vr),
          total: dr.length,
          achievements: [...dr.filter((rr => null !== rr.unlockedAt)), ...dr.filter((rr => null === rr.unlockedAt))]
        })
      }
      for (const mr of rr.creatorGames) mr.scope !== (null === Wr || void 0 === Wr ? void 0 : Wr.game.scope) && or.push({
        scope: mr.scope,
        name: mr.name,
        current: !1,
        unlocked: xr(rr, mr.scope),
        total: null,
        achievements: []
      });
      return or
    }

    function Zr(rr, Wr) {
      const or = (0, mr.k)(Wr);
      if (!or || !(0, mr.j)(or.scope)) return null;
      const [xr] = Vr(rr), Zr = null !== xr && void 0 !== xr && xr.current && xr.scope === or.scope ? xr.achievements.find((rr => rr.key === Wr)) : void 0;
      return Zr ? {
        ...Zr,
        gameName: xr.name
      } : null
    }
  },
  37512: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => mr
    });
    const mr = 10
  },
  42408: () => {}
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);