export const id = 262;
export const ids = [260, 262];
export const modules = {
  42367: (ff, tf, If) => {
    If.d(tf, {
      c: () => uf,
      d: () => Df
    });
    If(42374);
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(1379),
      nf = If(40014),
      Ef = If(42354),
      af = If(40035),
      df = If(42378),
      sf = If(1474);

    function Df() {
      const {
        t: ff
      } = (0, Lf.B)();
      return (0, sf.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: ff("achievements:unverifiedHint"),
        children: ff("achievements:unverified")
      })
    }

    function zf(ff) {
      let {
        snapshot: tf
      } = ff;
      const {
        t: If,
        selectedLanguage: bf
      } = (0, Lf.B)(), nf = bf.code, Ef = (0, df.e)(tf);
      return (0, sf.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, sf.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === Ef.length ? If("achievements:creatorGamesEmpty") : If("achievements:creatorGamesNotice")
        }), Ef.map((ff => (0, sf.jsxs)("section", {
          className: ef()("AchievementCreatorGame", {
            Current: ff.current
          }),
          children: [(0, sf.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, sf.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: ff.name
            }), (0, sf.jsx)(Df, {}), (0, sf.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === ff.total ? If("achievements:creatorUnlockedCount", {
                count: ff.unlocked.toLocaleString(nf)
              }) : If("achievements:unlockedCount", {
                unlocked: ff.unlocked.toLocaleString(nf),
                total: ff.total.toLocaleString(nf)
              })
            })]
          }), ff.achievements.map((ff => (0, sf.jsx)(Xf, {
            view: ff
          }, ff.key)))]
        }, ff.scope)))]
      })
    }

    function uf(ff) {
      let {
        snapshot: tf
      } = ff;
      const {
        t: If
      } = (0, Lf.B)();
      return 0 === (0, df.e)(tf).length ? null : (0, sf.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, sf.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: If("achievements:creatorGames")
        }), (0, sf.jsx)(zf, {
          snapshot: tf
        })]
      })
    }

    function Xf(ff) {
      let {
        view: tf
      } = ff;
      const {
        t: If,
        selectedLanguage: bf
      } = (0, Lf.B)(), df = null === tf.unlockedAt;
      return (0, sf.jsxs)("div", {
        className: ef()("AchievementRow", {
          Locked: df
        }),
        children: [(0, sf.jsx)(nf.e, {
          className: "AchievementRowIcon",
          scope: tf.scope,
          id: tf.id,
          locked: df
        }), (0, sf.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, sf.jsx)("span", {
            className: "AchievementRowTitle",
            children: tf.title
          }), (0, sf.jsx)("span", {
            className: "AchievementRowDescription",
            children: tf.description
          }), (0, sf.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [tf.progress && (0, sf.jsx)(Ef.b, {
              value: tf.progress.value,
              target: tf.progress.target
            }), null !== tf.unlockedAt && (0, sf.jsx)("span", {
              children: If("achievements:unlockedOn", {
                date: (0, af.c)(bf.code, tf.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  42334: (ff, tf, If) => {
    If.d(tf, {
      e: () => af,
      g: () => Ef
    });
    var bf = If(4147),
      ef = If(1379),
      Lf = If(40035),
      nf = If(1474);

    function Ef(ff) {
      return `AchievementDifficulty-${ff}`
    }

    function af(ff) {
      let {
        difficulty: tf,
        labelShown: If = !0
      } = ff;
      const {
        t: af
      } = (0, ef.B)(), df = bf.h.indexOf(tf) + 1;
      return (0, nf.jsxs)("span", {
        className: `AchievementDifficultyPips ${Ef(tf)}`,
        children: [(0, nf.jsx)("span", {
          className: "AchievementDifficultyPipRow",
          "aria-hidden": !0,
          children: bf.h.map(((ff, tf) => (0, nf.jsx)("span", {
            className: tf < df ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
          }, ff)))
        }), (0, nf.jsx)("span", {
          className: If ? "AchievementDifficultyLabel" : "VisuallyHidden",
          children: (0, Lf.j)(af, tf)
        })]
      })
    }
  },
  40014: (ff, tf, If) => {
    If.d(tf, {
      e: () => wf
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(40019),
      Ef = If(4145),
      af = If(4147);
    const df = new Map([
      [af.bb, () => If.e(320).then((() => If(52859))).then((ff => ff.default))]
    ]);
    var sf = If(1686),
      Df = If(1474);
    const zf = new Map;

    function uf(ff) {
      var tf;
      const [If, ef] = (0, bf.useState)(null);
      return (0, bf.useEffect)((() => {
        if (null === ff || zf.has(ff) || ! function(ff) {
            return df.has(ff)
          }(ff)) return;
        let tf = !0;
        return async function(ff) {
          const tf = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : df).get(ff);
          return tf ? tf().catch((tf => (console.error(`Failed to load achievement art for ${ff}`, tf), null))) : null
        }(ff).then((If => {
          null !== If && (zf.set(ff, If), tf && ef({
            scope: ff,
            art: If
          }))
        })), () => {
          tf = !1
        }
      }), [ff]), null === ff ? null : (null === If || void 0 === If ? void 0 : If.scope) === ff ? If.art : null !== (tf = zf.get(ff)) && void 0 !== tf ? tf : null
    }
    const Xf = 128;
    let of = 0;

    function Cf(ff) {
      let {
        src: tf,
        silhouette: If
      } = ff;
      const [ef] = (0, bf.useState)((() => of ++)), [Lf, nf] = (0, bf.useState)(!1);
      if (Lf) return null;
      const Ef = `AchievementArtOutline${ef}${If?"Silhouette":""}`;
      return (0, Df.jsxs)("svg", {
        className: "AchievementIconArt",
        viewBox: "-8 -8 144 144",
        children: [(0, Df.jsxs)("filter", {
          id: Ef,
          colorInterpolationFilters: "sRGB",
          children: [(0, Df.jsx)("feComponentTransfer", {
            in: If ? "SourceAlpha" : "SourceGraphic",
            result: "art",
            children: (0, Df.jsx)("feFuncA", {
              type: "table",
              tableValues: "0 1 1 1"
            })
          }), (0, Df.jsx)("feMorphology", {
            in: "SourceAlpha",
            operator: "dilate",
            radius: 8,
            result: "outline"
          }), If ? (0, Df.jsxs)(Df.Fragment, {
            children: [(0, Df.jsx)("feComposite", {
              in: "outline",
              in2: "art",
              operator: "out",
              result: "ring"
            }), (0, Df.jsx)("feComponentTransfer", {
              in: "art",
              children: (0, Df.jsx)("feFuncA", {
                type: "linear",
                slope: .55
              })
            }), (0, Df.jsx)("feComposite", {
              in2: "ring",
              operator: "over"
            })]
          }) : (0, Df.jsx)("feComposite", {
            in: "art",
            in2: "outline",
            operator: "over"
          })]
        }, Ef), (0, Df.jsx)("image", {
          href: tf,
          width: Xf,
          height: Xf,
          filter: `url(#${Ef})`,
          onError: () => {
            nf(!0)
          }
        })]
      })
    }
    const wf = (0, bf.memo)((function(ff) {
      let {
        scope: tf,
        id: If,
        locked: bf,
        hidden: ef = !1,
        lockBadge: af = !0,
        className: df
      } = ff;
      const zf = uf(ef ? null : tf),
        Xf = zf && Object.hasOwn(zf, If) ? zf[If] : null,
        of = ef ? null : function(ff, tf) {
          var If, bf;
          return null !== (If = null === (bf = nf.g.getDefinition((0, Ef.i)(ff, tf))) || void 0 === bf ? void 0 : bf.category) && void 0 !== If ? If : null
        }(tf, If);
      return (0, Df.jsxs)("span", {
        className: Lf()("AchievementIcon", of && `AchievementTile-${of}`, df, {
          AchievementIconLocked: bf
        }),
        "aria-hidden": "true",
        children: [(0, Df.jsxs)("span", {
          className: "AchievementIconFace",
          children: [ef && (0, Df.jsx)("span", {
            className: "AchievementIconSecretMark",
            children: "?"
          }), null !== Xf && (0, Df.jsx)(Cf, {
            src: Xf,
            silhouette: bf
          }, Xf)]
        }), bf && af && (0, Df.jsx)("span", {
          className: "AchievementIconLockBadge",
          children: (0, Df.jsx)(sf.b, {
            name: "lock"
          })
        })]
      })
    }))
  },
  42354: (ff, tf, If) => {
    If.d(tf, {
      b: () => Ef
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(1379),
      nf = If(1474);

    function Ef(ff) {
      let {
        value: tf,
        target: If,
        compact: bf = !1
      } = ff;
      const {
        t: Ef,
        selectedLanguage: af
      } = (0, Lf.B)(), df = Ef("achievements:progress", {
        value: tf.toLocaleString(af.code),
        target: If.toLocaleString(af.code)
      });
      return (0, nf.jsxs)("div", {
        className: ef()("AchievementProgress", {
          Compact: bf
        }),
        children: [(0, nf.jsx)("div", {
          className: "AchievementProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": If,
          "aria-valuenow": tf,
          "aria-valuetext": df,
          children: (0, nf.jsx)("div", {
            className: "AchievementProgressBarFill",
            style: {
              width: `${Math.min(100,100*tf/If)}%`
            }
          })
        }), (0, nf.jsx)("span", {
          className: "AchievementProgressLabel",
          children: df
        })]
      })
    }
  },
  53238: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => hf
    });
    var bf = If(77),
      ef = If(440),
      Lf = If(22),
      nf = If(42280),
      Ef = If(1990),
      af = If(42282);

    function df(ff) {
      switch (ff.kind) {
        case "unlock":
          return [ff.event.key];
        case "moreUnlocks":
          return ff.events.map((ff => ff.key));
        case "backfill":
          return ff.backfill.keys;
        case "claimed":
          return ff.claimed.keys
      }
    }

    function sf(ff, tf) {
      return "moreUnlocks" === ff.kind && "moreUnlocks" === tf.kind ? {
        kind: "moreUnlocks",
        events: [...ff.events, ...tf.events]
      } : "claimed" === ff.kind && "claimed" === tf.kind ? {
        kind: "claimed",
        claimed: (0, af.h)(ff.claimed, tf.claimed)
      } : null
    }
    var Df = If(2001),
      zf = (If(40001), If(1293)),
      uf = If.n(zf),
      Xf = If(125),
      of = If(4145),
      Cf = If(40019),
      wf = If(4147),
      Uf = If(1379),
      Jf = If(2770),
      rf = If(2773),
      Tf = If(42309),
      Of = If(42407),
      kf = If(42367),
      Kf = If(40014),
      lf = If(42334),
      Bf = If(40035),
      Qf = If(42378),
      Yf = If(1474);

    function Af(ff, tf) {
      var If;
      const bf = null !== (If = (0, Xf.c)(tf.companions, ff)) && void 0 !== If ? If : null,
        ef = (0, Qf.b)(tf, ff);
      if (ef) {
        const {
          scope: tf,
          id: If,
          title: Lf,
          description: nf,
          gameName: Ef
        } = ef;
        return {
          key: ff,
          scope: tf,
          id: If,
          title: Lf,
          description: nf,
          difficulty: "easy",
          claimXp: 0,
          reward: null,
          creatorGameName: Ef,
          companion: bf
        }
      }
      const Lf = (0, of.o)(ff),
        nf = Cf.g.getDefinition(ff);
      return Lf && nf ? {
        key: ff,
        scope: Lf.scope,
        id: Lf.name,
        title: nf.title,
        description: nf.description,
        difficulty: (0, wf.M)(nf),
        claimXp: (0, wf.$)(nf),
        reward: Cf.g.getReward(ff),
        creatorGameName: null,
        companion: bf
      } : (console.warn(`No achievement ${ff} to announce`), null)
    }

    function Sf(ff) {
      return ff.reduce(((ff, tf) => wf.h.indexOf(tf.difficulty) > wf.h.indexOf(ff.difficulty) ? tf : ff))
    }

    function Vf(ff) {
      return ff.filter((ff => null !== ff && "" !== ff)).join(" \xb7 ")
    }

    function jf(ff, tf, If, bf, ef, Lf) {
      const nf = bf.length.toLocaleString(tf);
      if ("claimed" === If.kind) {
        const ef = Vf((0, Bf.G)(ff, tf, If.claimed.xp, If.claimed.rewards)),
          Lf = "" === ef ? null : ef;
        return 1 === bf.length ? {
          name: bf[0].title,
          happened: ff("achievements:toastClaimedOne"),
          gains: Lf,
          description: null
        } : {
          name: ff("achievements:toastClaimedMany", {
            count: nf
          }),
          happened: null,
          gains: Lf,
          description: null
        }
      }
      const Ef = function(ff, tf, If, bf) {
          const ef = If.filter((ff => bf.unclaimed.includes(ff.key)));
          let Lf = 0;
          for (const af of ef) Lf += af.claimXp;
          const nf = ff => bf.rewardScopes.includes(ff.scope),
            [Ef] = ef;
          if (1 === ef.length && Ef.reward && !nf(Ef)) return (0, Bf.I)(ff, tf, Lf, [Ef.reward], Ef.scope);
          const df = (0, af.k)(ef.map((ff => nf(ff) ? ff.reward : null)));
          return (0, Bf.I)(ff, tf, Lf, df, null)
        }(ff, tf, bf, ef),
        df = Lf && null !== Ef ? ff("achievements:toastToClaim", {
          what: Ef
        }) : Ef;
      if ("backfill" === If.kind) return {
        name: (0, Bf.C)(ff, tf, If.backfill.scope, If.backfill.keys),
        happened: null,
        gains: df,
        description: null
      };
      if ("unlock" === If.kind || 1 === bf.length) {
        const [tf] = bf;
        if (null !== tf.creatorGameName) return {
          name: tf.title,
          happened: (0, Yf.jsxs)(Yf.Fragment, {
            children: [(0, Yf.jsx)(kf.d, {}), Vf([ff("achievements:toastCreator"), tf.creatorGameName])]
          }),
          gains: null,
          description: tf.description
        };
        const If = null === tf.companion ? ff("achievements:toastUnlocked") : ff("achievements:toastUnlockedWith", {
          name: tf.companion
        });
        return {
          name: tf.title,
          happened: (0, Yf.jsxs)(Yf.Fragment, {
            children: [(0, Yf.jsx)(lf.e, {
              difficulty: tf.difficulty,
              labelShown: !1
            }), If]
          }),
          gains: df,
          description: `${(0,Bf.u)(ff,tf.scope)} \xb7 ${tf.description}`
        }
      }
      return {
        name: ff("achievements:toastMoreUnlocked", {
          count: nf
        }),
        happened: null,
        gains: df,
        description: null
      }
    }

    function Rf(ff, tf) {
      return "claimed" !== ff.kind && df(ff).some((ff => tf.claimable.includes(ff)))
    }

    function Pf(ff) {
      const tf = function(ff, tf) {
        const If = df(ff).flatMap((ff => {
          var If;
          return tf.claimable.includes(ff) && null !== (If = Af(ff, tf)) && void 0 !== If ? If : []
        }));
        return If.length > 0 ? Sf(If).key : null
      }(ff, nf.achievementClientState.getSnapshot());
      null !== tf && (0, Of.f)(tf), Lf.c.set({
        openEverythingMenuName: ef.w
      })
    }
    var yf = If(4134);
    (0, Df.e)({
      View: function(ff) {
        let {
          toastKey: tf,
          card: If,
          showKeys: ef,
          hide: Lf
        } = ff;
        const {
          t: nf,
          selectedLanguage: af
        } = (0, Uf.B)(), sf = (0, Tf.f)(), Df = Rf(If, sf);
        (0, bf.useEffect)((() => {
          ef && Df && Ef.j.noteActionShown(tf, rf.A)
        }), [tf, If, ef, Df]);
        const zf = df(If).flatMap((ff => {
          var tf;
          return null !== (tf = Af(ff, sf)) && void 0 !== tf ? tf : []
        }));
        if (0 === zf.length) return null;
        const Xf = Sf(zf),
          {
            name: of,
            happened: Cf,
            gains: wf,
            description: Of
          } = jf(nf, af.code, If, zf, sf, Df);
        return (0, Yf.jsxs)("div", {
          className: uf()("NotificationToast NotificationToastNamed AchievementNotificationToast", (0, lf.g)(Xf.difficulty)),
          children: [(0, Yf.jsx)("div", {
            className: "NotificationToastIcon",
            children: (0, Yf.jsx)(Kf.e, {
              className: "AchievementNotificationToastIcon",
              scope: Xf.scope,
              id: Xf.id,
              locked: !1
            })
          }), (0, Yf.jsxs)("div", {
            className: "NotificationToastText",
            title: null !== Of && void 0 !== Of ? Of : void 0,
            children: [(0, Yf.jsx)("div", {
              className: "NotificationToastName",
              children: of
            }), [Cf, wf].map(((ff, tf) => ff && (0, Yf.jsx)("div", {
              className: "NotificationToastStatus",
              children: (0, Yf.jsx)("span", {
                children: ff
              })
            }, tf)))]
          }), (0, Yf.jsx)(Jf.d, {
            action: Df ? {
              label: nf("achievements:toastShow"),
              answersToY: !0,
              analyticsClick: {
                id: "achievements.toast_show",
                value: "click"
              },
              onClick: () => {
                Pf(If), Lf()
              }
            } : null,
            showKeys: ef,
            hide: Lf
          })]
        })
      },
      isClaimable: ff => Rf(ff, nf.achievementClientState.getSnapshot()),
      show: Pf
    });
    const mf = new class {
      constructor(ff) {
        this.options = ff, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
      }
      attach(ff) {
        const tf = [ff.onUnlock((ff => {
          this.push(ff)
        })), ff.onBackfill((ff => {
          this.pushBackfill(ff)
        })), ff.onClaimed((ff => {
          this.pushClaimed(ff)
        })), ff.subscribe((() => {
          !0 === ff.getSnapshot().hidden && this.clear()
        })), Ef.j.addListener((() => {
          this.scheduleFeed()
        }))];
        return () => {
          for (const ff of tf) ff();
          this.clear()
        }
      }
      setHeld(ff) {
        this.isHeld = ff, this.feed()
      }
      achievementsMenuOpened() {
        this.pending = [], this.waiting = this.waiting.filter((ff => "claimed" === ff.kind)), Ef.j.hideAchievements((ff => "claimed" !== ff.kind))
      }
      push(ff) {
        this.pending.push(ff), this.flushTimeout ??= setTimeout((() => {
          this.flushTimeout = null, this.flush()
        }), 250)
      }
      pushBackfill(ff) {
        !this.options.isAchievementsMenuOpen() && ff.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "backfill",
          backfill: ff
        })
      }
      pushClaimed(ff) {
        ff.keys.some(this.options.isAnnounceable) && this.enqueue({
          kind: "claimed",
          claimed: ff
        })
      }
      clear() {
        null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], Ef.j.hideAchievements((() => !0))
      }
      flush() {
        const ff = this.pending.filter((ff => {
          var tf, If, bf;
          return this.options.isAnnounceable(ff.key) && (null === (tf = null === (If = (bf = this.options).announcesUnlock) || void 0 === If ? void 0 : If.call(bf, ff.key)) || void 0 === tf || tf)
        }));
        if (this.pending = [], !this.options.isAchievementsMenuOpen())
          for (const tf of ff) {
            const ff = this.getCards(),
              If = ff.filter((ff => "unlock" === ff.kind)).length < 3 && !ff.some((ff => "moreUnlocks" === ff.kind));
            this.enqueue(If ? {
              kind: "unlock",
              event: tf
            } : {
              kind: "moreUnlocks",
              events: [tf]
            })
          }
      }
      getCards() {
        return [...this.getShownCards(), ...this.waiting]
      }
      getShownCards() {
        return Ef.j.getToasts().flatMap((ff => "achievement" === ff.kind ? [ff.card] : []))
      }
      enqueue(ff) {
        for (const [tf, If] of this.waiting.entries()) {
          const bf = sf(If, ff);
          if (bf) return void(this.waiting[tf] = bf)
        }
        this.waiting.push(ff), this.feed()
      }
      scheduleFeed() {
        this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
          this.isFeedScheduled = !1, this.feed()
        })))
      }
      feed() {
        if (!this.isHeld && (this.waiting = this.waiting.filter((ff => !Ef.j.joinAchievement((tf => sf(tf, ff))))), !this.options.isAchievementsMenuOpen()))
          for (; this.waiting.length > 0 && Ef.j.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
            const [ff, ...tf] = this.waiting;
            this.waiting = tf, Ef.j.showAchievement("moreUnlocks" === ff.kind && 1 === ff.events.length ? {
              kind: "unlock",
              event: ff.events[0]
            } : ff)
          }
      }
    }({
      isAchievementsMenuOpen: () => Lf.c.get("openEverythingMenuName") === ef.w,
      isAnnounceable: ff => null !== Af(ff, nf.achievementClientState.getSnapshot()),
      announcesUnlock: yf.h,
      getShownLimit: () => Lf.c.get("isTouchScreen") ? 2 : 3
    });

    function hf() {
      const {
        openEverythingMenuName: ff,
        loadingOverlayVisible: tf
      } = (0, Lf.m)(["openEverythingMenuName", "loadingOverlayVisible"]), If = ff === ef.w;
      return (0, bf.useEffect)((() => {
        mf.setHeld(tf || If)
      }), [tf, If]), (0, bf.useEffect)((() => mf.attach(nf.achievementClientState)), []), (0, bf.useEffect)((() => {
        If && mf.achievementsMenuOpened()
      }), [If]), null
    }
  },
  42309: (ff, tf, If) => {
    If.d(tf, {
      b: () => Df,
      f: () => df,
      g: () => uf
    });
    var bf = If(77),
      ef = If(42280);

    function Lf(ff) {
      let {
        achRarities: tf
      } = ff;
      return new Map(Object.entries(tf).map((ff => {
        let [tf, {
          achPercent: If,
          achTier: bf
        }] = ff;
        return [tf, {
          percent: If,
          tier: bf
        }]
      })))
    }
    var nf = If(1827),
      Ef = If(1303),
      af = If(22);

    function df() {
      const [ff, tf] = (0, bf.useState)((() => ef.achievementClientState.getSnapshot()));
      return (0, bf.useEffect)((() => (tf(ef.achievementClientState.getSnapshot()), ef.achievementClientState.subscribe((() => {
        tf(ef.achievementClientState.getSnapshot())
      })))), []), ff
    }
    const sf = new class {
      constructor(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.fetchRarities = ff, this.now = tf, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
      }
      get() {
        return this.rarities
      }
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
      load() {
        const ff = this.now();
        this.mocked || this.fetching || null !== this.fetchedAtMs && ff - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = ff, this.fetchRarities().then((ff => {
          this.mocked || this.set(Lf(ff))
        }), (ff => {
          console.error("Failed to load achievement rarities", ff)
        })).finally((() => {
          this.fetching = !1
        })))
      }
      setMock(ff) {
        this.mocked = !0, this.set(Lf(ff))
      }
      set(ff) {
        this.rarities = ff;
        for (const tf of this.listeners) tf()
      }
    }((async () => nf.d.makeSocialApiRequest("/social/get-achievement-rarity", await Ef.userContextManager.getCurrentUserContext())));

    function Df() {
      const [ff, tf] = (0, bf.useState)((() => sf.get()));
      return (0, bf.useEffect)((() => (sf.load(), tf(sf.get()), sf.subscribe((() => {
        tf(sf.get())
      })))), []), ff
    }
    const zf = (0, bf.createContext)(null);

    function uf() {
      const ff = (0, bf.useContext)(zf),
        {
          gameState: tf
        } = (0, af.m)(["gameState"]),
        {
          hasRecord: If
        } = df();
      return null !== ff && void 0 !== ff ? ff : "inGame" === tf && If
    }
  },
  40035: (ff, tf, If) => {
    If.d(tf, {
      B: () => of,
      C: () => df,
      G: () => zf,
      I: () => uf,
      M: () => Df,
      O: () => Kf,
      c: () => rf,
      d: () => Tf,
      e: () => af,
      h: () => wf,
      j: () => Xf,
      n: () => kf,
      r: () => Uf,
      s: () => Jf,
      u: () => nf,
      x: () => Cf,
      y: () => Of
    });
    var bf = If(4147),
      ef = If(4145),
      Lf = If(4657);

    function nf(ff, tf) {
      return ff(`achievements:set_${tf}`)
    }
    const Ef = {
      anyLobby: "achievements:countsInAnyLobby",
      publicLobbies: "achievements:countsInPublicLobbies",
      publicGames: "achievements:countsInPublicGames",
      publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
      publicGameVisits: "achievements:countsInPublicGameVisits",
      publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
      everywhere: "achievements:countsEverywhere"
    };

    function af(ff, tf, If) {
      let ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      const Lf = ff(Ef[tf], {
        game: nf(ff, If),
        minutes: bf.l
      });
      return null === ef ? Lf : ff("achievements:countsInWithMaxPerMinute", {
        where: Lf,
        max: ef
      })
    }

    function df(ff, tf, If, Lf) {
      const Ef = Lf.filter((ff => {
        var tf;
        return (null === (tf = (0, ef.o)(ff)) || void 0 === tf ? void 0 : tf.scope) === If
      })).length;
      if (If === bf.bb) return 1 === Ef ? ff("achievements:toastBackfillAccountOne") : ff("achievements:toastBackfillAccountMany", {
        count: Ef.toLocaleString(tf)
      });
      const af = nf(ff, If);
      return 1 === Ef ? ff("achievements:toastBackfillOne", {
        game: af
      }) : ff("achievements:toastBackfillMany", {
        count: Ef.toLocaleString(tf),
        game: af
      })
    }

    function sf(ff, tf, If) {
      const bf = If.amount.toLocaleString(tf);
      return 1 === If.amount ? ff(`achievements:reward_${If.currency}_one`, {
        count: bf
      }) : ff(`achievements:reward_${If.currency}_many`, {
        count: bf
      })
    }

    function Df(ff, tf, If) {
      let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
      return If <= 0 || null === (0, Lf.d)(bf) ? null : ff("achievements:seasonPassXp", {
        xp: If.toLocaleString(tf)
      })
    }

    function zf(ff, tf, If, bf) {
      const ef = Df(ff, tf, If),
        Lf = null === ef ? [] : [ef];
      for (const nf of bf) Lf.push(sf(ff, tf, nf));
      return Lf
    }

    function uf(ff, tf, If, bf, ef) {
      const Lf = zf(ff, tf, If, bf);
      if (0 === Lf.length) return null;
      const Ef = 1 === Lf.length ? Lf[0] : ff("achievements:claimAnd", {
        first: Lf.slice(0, -1).join(", "),
        last: Lf.at(-1)
      });
      return null === ef ? Ef : ff("achievements:toastClaimIn", {
        what: Ef,
        game: nf(ff, ef)
      })
    }

    function Xf(ff, tf) {
      return ff(`achievements:difficulty_${tf}`)
    }

    function of(ff, tf) {
      return tf.hidden ? ff("achievements:secretTitle") : tf.definition.title
    }

    function Cf(ff, tf) {
      return ff("achievements:tier", {
        tier: `${tf.index}/${tf.count}`
      })
    }

    function wf(ff, tf) {
      return tf.hidden ? tf.definition.hint ? ff("achievements:secretHint", {
        hint: tf.definition.hint
      }) : "" : tf.definition.description
    }

    function Uf(ff, tf) {
      return null !== tf.unlockedAt || tf.hidden || null === tf.progressLimit ? null : ff(`achievements:progressLimit_${tf.progressLimit}`)
    }

    function Jf(ff, tf, If) {
      const bf = ff(`achievements:rarity_${If.tier}`);
      if (If.percent > 0 && If.percent < .1) return ff("achievements:rarityUnderTenth", {
        tier: bf
      });
      const ef = If.percent < 1 ? 1 : 0;
      return ff("achievements:rarityLine", {
        tier: bf,
        percent: (Math.floor(If.percent * 10 ** ef) / 10 ** ef).toLocaleString(tf, {
          maximumFractionDigits: ef
        })
      })
    }

    function rf(ff, tf) {
      return new Date(1e3 * tf).toLocaleDateString(ff, {
        day: "numeric",
        month: "short",
        year: "numeric"
      })
    }

    function Tf(ff, tf) {
      return new Date(tf).toLocaleDateString(ff, {
        month: "short",
        year: "numeric",
        timeZone: "UTC"
      })
    }

    function Of(ff, tf, If) {
      return ff(`achievements:timeLeft_${If.unit}`, {
        count: If.count.toLocaleString(tf)
      })
    }

    function kf(ff, tf, If) {
      return ff("achievements:endsIn", {
        time: Of(ff, tf, If)
      })
    }

    function Kf(ff, tf, If) {
      return ff("achievements:levelProgress", {
        value: If.xpIntoLevel.toLocaleString(tf),
        target: If.xpForNextLevel.toLocaleString(tf),
        next: (If.level + 1).toLocaleString(tf)
      })
    }
  },
  40001: (ff, tf, If) => {
    const bf = JSON.parse('{"achievements":{"tab":"Achievements","accountLevel":"Account Level {{level}}","levelProgress":"{{value}}/{{target}} XP to Account Level {{next}}","xp":"{{xp}} XP","seasonPassXp":"+{{xp}} Block Pass XP","reward_coins_one":"{{count}} coin","reward_coins_many":"{{count}} coins","reward_diamonds_one":"{{count}} diamond","reward_diamonds_many":"{{count}} diamonds","claim":"Claim","claimIn":"Claim in {{game}}","claimAll":"Claim all ({{count}})","claimAnd":"{{first}} and {{last}}","claimFailed":"Couldn\'t claim. Try again.","toClaim":"{{count}} to claim","toClaimTag":"To claim","profileClaimOne":"Claim 1 achievement","profileClaimMany":"Claim {{count}} achievements","profileClaimInGame":"Claim {{count}} in {{game}}.","profileClaimMoreInGame":"Claim {{count}} more in {{game}}.","profileClaimInGames":"Claim {{count}} in their games.","profileClaimMoreInGames":"Claim {{count}} more in their games.","progress":"{{value}}/{{target}}","unlockedCount":"{{unlocked}}/{{total}}","difficulty_easy":"Easy","difficulty_medium":"Medium","difficulty_hard":"Hard","tier":"Tier {{tier}}","rarity_common":"Common","rarity_uncommon":"Uncommon","rarity_rare":"Rare","rarity_epic":"Epic","rarity_legendary":"Legendary","rarityLine":"{{tier}}: {{percent}}% of players","rarityUnderTenth":"{{tier}}: under 0.1% of players","secretTitle":"Secret achievement","secretCountOne":"1 secret achievement","secretCountMany":"{{count}} secret achievements","secretHint":"Hint: {{hint}}","secretHintShared":"Hint: {{hint}} (\xd7{{count}})","secretProgress":"Progress: ???","progressLimit_publicGames":"Public lobbies only","progressLimit_publicGamesNotCreative":"Public lobbies only, not creative","progressLimitDetail":"Counts in public lobbies of Bloxd\'s own games, not in private lobbies, your own worlds or custom games","countsInAnyLobby":"Any {{game}} lobby","countsInPublicLobbies":"Public {{game}} lobbies only","countsInPublicGames":"Public lobbies only, no custom games","countsInPublicNonCreativeGames":"Public lobbies only, no Creative, Plots, Doodle or custom games","countsInPublicGameVisits":"Public lobbies only, no custom games. A game counts after a match or {{minutes}} active minutes","countsInPublicGamesPlayed":"Public lobbies only, no custom games. Each match, or {{minutes}} active minutes in games without matches","countsEverywhere":"Everywhere","countsInWithMaxPerMinute":"{{where}}, up to {{max}} a minute","unlockedOn":"Unlocked {{date}}","showcaseLabel":"Your profile showcase","showcaseAdd":"Show on profile","showcaseRemove":"Remove from profile","showcaseFull":"Remove one from your profile to show this","showcaseFailed":"Couldn\'t save your profile. Try again.","readOnly":"Join a game to claim achievements.","noRecordYet":"Play a game to start earning achievements.","showcaseHint":"Pick badges to show here from See all achievements.","loadFailed":"Couldn\'t load achievements.","latest":"Latest","moreGames":"+{{count}} more","gameToEarn":"{{count}} to earn","showAll":"Show all {{count}}","showLess":"Show less","toastUnlocked":"Achievement unlocked","toastUnlockedWith":"Achievement unlocked with {{name}}","toastMoreUnlocked":"{{count}} more achievements unlocked","toastCreator":"Creator achievement","toastBackfillOne":"You already earned 1 achievement in {{game}}","toastBackfillMany":"You already earned {{count}} achievements in {{game}}","toastBackfillAccountOne":"You already earned 1 account achievement","toastBackfillAccountMany":"You already earned {{count}} account achievements","toastClaimIn":"Claim {{what}} in {{game}}","toastToClaim":"{{what}} to claim","toastShow":"Show","toastClaimedOne":"Achievement claimed","toastClaimedMany":"{{count}} achievements claimed","earnedWith":"with {{name}}","earned":"Earned","secretsEarnedOne":"+1 secret earned","secretsEarnedMany":"+{{count}} secrets earned","endsIn":"Ends in {{time}}","timeLeft_days":"{{count}}d","timeLeft_hours":"{{count}}h","timeLeft_minutes":"{{count}}m","limitedTime":"Limited time","limitedTimeOn":"Limited time, {{date}}","friendsHaveOne":"1 friend has this","friendsHaveMany":"{{count}} friends have this","otherFriendsHaveOne":"1 other friend has this","otherFriendsHaveMany":"{{count}} other friends have this","friendsMore":"+{{count}} more","friendsMoreFailed":"Couldn\'t load the rest of your friends. Try again in a moment.","seeAll":"See all achievements","playerAchievements":"{{name}}\'s achievements","creatorGames":"Creator games","setsBack":"Earlier games","setsMore":"More games","creatorGamesNotice":"Made by each game\'s creator. They aren\'t reviewed yet and give no XP.","creatorGamesEmpty":"Play custom games to earn achievements their creators made.","creatorUnlockedCount":"{{count}} unlocked","unverified":"Unverified","unverifiedHint":"Made by the game\'s creator and not reviewed yet","set_account":"Account"}}');
    (0, If(1379).b)(bf)
  },
  42407: (ff, tf, If) => {
    If.d(tf, {
      b: () => Ef,
      c: () => nf,
      f: () => Lf
    });
    const bf = 5e3;
    let ef = null;

    function Lf(ff) {
      ef = {
        key: ff,
        atMs: performance.now()
      }
    }

    function nf() {
      return ef && performance.now() - ef.atMs < bf ? ef.key : null
    }

    function Ef() {
      ef = null
    }
  },
  42378: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf,
      e: () => Lf
    });
    var bf = If(4145);

    function ef(ff, tf) {
      let If = 0;
      for (const Lf in ff.unlocks) {
        var ef;
        (null === (ef = (0, bf.o)(Lf)) || void 0 === ef ? void 0 : ef.scope) === tf && If++
      }
      return If
    }

    function Lf(ff) {
      const {
        creatorSet: tf
      } = ff, If = [];
      if (tf) {
        const {
          scope: Lf,
          name: nf
        } = tf.game, Ef = tf.achievements.map((tf => {
          const If = (0, bf.i)(Lf, tf.id),
            ef = Object.hasOwn(ff.unlocks, If) ? ff.unlocks[If] : null,
            nf = Object.hasOwn(ff.counters, If) ? ff.counters[If] : 0;
          return {
            key: If,
            scope: Lf,
            id: tf.id,
            title: tf.title,
            description: tf.description,
            unlockedAt: ef,
            progress: null === ef && void 0 !== tf.target ? {
              value: Math.min(nf, tf.target),
              target: tf.target
            } : null
          }
        }));
        If.push({
          scope: Lf,
          name: nf,
          current: !0,
          unlocked: ef(ff, Lf),
          total: Ef.length,
          achievements: [...Ef.filter((ff => null !== ff.unlockedAt)), ...Ef.filter((ff => null === ff.unlockedAt))]
        })
      }
      for (const bf of ff.creatorGames) bf.scope !== (null === tf || void 0 === tf ? void 0 : tf.game.scope) && If.push({
        scope: bf.scope,
        name: bf.name,
        current: !1,
        unlocked: ef(ff, bf.scope),
        total: null,
        achievements: []
      });
      return If
    }

    function nf(ff, tf) {
      const If = (0, bf.o)(tf);
      if (!If || !(0, bf.m)(If.scope)) return null;
      const [ef] = Lf(ff), nf = null !== ef && void 0 !== ef && ef.current && ef.scope === If.scope ? ef.achievements.find((ff => ff.key === tf)) : void 0;
      return nf ? {
        ...nf,
        gameName: ef.name
      } : null
    }
  },
  37492: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf
    });
    const bf = 10
  },
  42374: () => {}
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);