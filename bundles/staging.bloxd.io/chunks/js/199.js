export const id = 199;
export const ids = [199, 260];
export const modules = {
  40005: (ff, tf, If) => {
    If.d(tf, {
      d: () => Cf,
      f: () => uf,
      g: () => of
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(4145),
      nf = If(40019),
      Ef = If(40044),
      af = If(1379),
      df = If(40014),
      sf = If(40035),
      Df = If(1474);

    function zf(ff) {
      let {
        achievementKey: tf,
        unlockedAt: If
      } = ff;
      const {
        t: bf,
        selectedLanguage: ef
      } = (0, af.B)(), Ef = (0, Lf.o)(tf), zf = nf.g.getDefinition(tf);
      if (!Ef || !zf) return null;
      const uf = null === If ? zf.title : `${zf.title}\n${bf("achievements:unlockedOn",{date:(0,sf.c)(ef.code,If)})}`;
      return (0, Df.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: uf,
        children: (0, Df.jsx)(df.e, {
          scope: Ef.scope,
          id: Ef.name,
          locked: !1
        })
      })
    }

    function uf(ff) {
      var tf;
      let {
        unlock: If,
        onPick: bf
      } = ff;
      const {
        t: ef
      } = (0, af.B)(), Lf = null === If.achKey ? null : nf.g.getDefinition(If.achKey);
      if (null !== If.achKey && !Lf) return null;
      const Ef = null !== If.achKey ? (0, Df.jsx)(zf, {
        achievementKey: If.achKey,
        unlockedAt: If.achUnlockedAt
      }) : (0, Df.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: ef("achievements:secretTitle"),
        children: (0, Df.jsx)(Xf, {
          scope: If.achScope
        })
      });
      return bf ? (0, Df.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (tf = null === Lf || void 0 === Lf ? void 0 : Lf.title) && void 0 !== tf ? tf : ef("achievements:secretTitle"),
        onClick: bf,
        children: Ef
      }) : Ef
    }

    function Xf(ff) {
      let {
        scope: tf
      } = ff;
      return (0, Df.jsx)(df.e, {
        scope: tf,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function of(ff) {
      return nf.g.getKnownKeys(ff)
    }

    function Cf(ff) {
      let {
        showcase: tf,
        compact: If = !1,
        showsEmptySlots: bf = !1,
        onPick: Lf
      } = ff;
      const af = of(tf);
      return (0, Df.jsx)("div", {
        className: ef()("AchievementShowcaseBanner", {
          Compact: If
        }),
        children: Array.from({
          length: bf ? Ef.e : af.length
        }, ((ff, tf) => {
          const bf = tf < af.length ? af[tf] : null,
            Ef = null === bf ? null : nf.g.getDefinition(bf),
            df = (0, Df.jsxs)(Df.Fragment, {
              children: [null !== bf && (0, Df.jsx)(zf, {
                achievementKey: bf,
                unlockedAt: null
              }), !If && Ef && (0, Df.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: Ef.title
              })]
            });
          return Lf && null !== bf && Ef ? (0, Df.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": Ef.title,
            onClick: () => {
              Lf(bf)
            },
            children: df
          }, bf) : (0, Df.jsx)("div", {
            className: ef()("AchievementShowcaseSlot", {
              Empty: null === Ef
            }),
            children: df
          }, null !== bf && void 0 !== bf ? bf : `empty${tf}`)
        }))
      })
    }
  },
  53199: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      PlayerProfileAchievements: () => Kf,
      default: () => kf
    });
    If(40001);
    var bf = If(77),
      ef = If(40063),
      Lf = If(1379),
      nf = If(42387),
      Ef = If(42402),
      af = If(42393),
      df = If(1641),
      sf = If(42309),
      Df = If(42312),
      zf = If(40050),
      uf = If(1474);

    function Xf(ff) {
      let {
        player: tf,
        own: If,
        openOnKey: bf
      } = ff;
      const ef = (0, zf.i)({
        ...(0, zf.e)(tf),
        achAll: !0
      });
      return (0, uf.jsx)(of, {
        name: tf.name,
        state: ef,
        own: If,
        openOnKey: bf
      })
    }

    function of(ff) {
      let {
        name: tf,
        state: If,
        own: bf = null,
        openOnKey: ef = null
      } = ff;
      const {
        t: Ef
      } = (0, Lf.B)(), df = (0, sf.b)(), zf = "loaded" === If.status ? If.response : null, Xf = (0, af.f)(zf, bf), {
        snapshot: of
      } = Xf, Cf = {
        claims: Xf.claims,
        saveShowcase: Xf.saveShowcase,
        rarities: df,
        friends: null
      };
      return (0, uf.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, uf.jsxs)("div", {
          className: "PlayerAchievementsCabinetHeader",
          children: [(0, uf.jsx)("span", {
            className: "PlayerAchievementsCabinetTitle",
            children: Ef("achievements:playerAchievements", {
              name: tf
            })
          }), of && (0, uf.jsx)(nf.c, {
            level: of.level
          })]
        }), "loading" === If.status && (0, uf.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === If.status || zf && !of) && (0, uf.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: Ef("achievements:loadFailed")
        }), of && (0, uf.jsx)(Df.c, {
          snapshot: of,
          context: Cf,
          openOnKey: ef
        })]
      })
    }
    var Cf = If(42354),
      wf = If(40005),
      Uf = If(40035),
      Jf = If(40055),
      rf = If(1768),
      Tf = If(42332);

    function Of(ff) {
      let {
        claim: tf,
        onClaim: If
      } = ff;
      const {
        t: bf,
        selectedLanguage: ef
      } = (0, Lf.B)(), nf = ef.code, Ef = (0, Tf.g)(tf.keys.join()), af = tf.keys.length, df = af > 0, sf = (0, Uf.M)(bf, nf, tf.xp);
      let Df = null;
      if (tf.inGames > 0) {
        const ff = {
          count: tf.inGames.toLocaleString(nf)
        };
        Df = null === tf.inGameScope ? bf(df ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", ff) : bf(df ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...ff,
          game: (0, Uf.u)(bf, tf.inGameScope)
        })
      }
      return (0, uf.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [af > 0 && (0, uf.jsx)(rf.q, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: Ef.claiming,
          onClick: () => {
            Ef.send((() => If(tf.keys)))
          },
          children: [1 === af ? bf("achievements:profileClaimOne") : bf("achievements:profileClaimMany", {
            count: af.toLocaleString(nf)
          }), ...null === sf ? [] : [sf]].join(" \xb7 ")
        }), Ef.failed && (0, uf.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: bf("achievements:claimFailed")
        }), null !== Df && (0, uf.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: Df
        })]
      })
    }

    function kf(ff) {
      let {
        player: tf,
        isOwnProfile: If
      } = ff;
      const bf = (0, zf.i)((0, zf.e)(tf));
      return (0, uf.jsx)(Kf, {
        state: bf,
        isOwnProfile: If,
        onClaim: Ef.e,
        onSeeAll: ff => {
          ! function(ff, tf) {
            let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            df.NotificationProvider.showCustomPopup({
              body: (0, uf.jsx)(Xf, {
                player: ff,
                own: tf,
                openOnKey: If
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(tf, If ? af.c : null, ff)
        }
      })
    }

    function Kf(ff) {
      var tf;
      let {
        state: If,
        isOwnProfile: bf,
        onClaim: ef,
        onSeeAll: nf
      } = ff;
      const {
        t: Ef
      } = (0, Lf.B)(), af = "loaded" === If.status ? If.response.achView : void 0;
      if (null === af || af && !(0, Jf.q)(af, bf)) return null;
      const df = "loaded" === If.status && bf ? If.response.achOwnClaimable : null;
      return (0, uf.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, uf.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: Ef("achievements:tab")
        }), "loading" === If.status && (0, uf.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === If.status && (0, uf.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: Ef("achievements:loadFailed")
        }), af && ((null !== (tf = af.achXp) && void 0 !== tf ? tf : 0) > 0 || (0, Jf.p)(af) ? (0, uf.jsx)(lf, {
          view: af,
          isOwnProfile: bf,
          claim: df && (0, Jf.h)(df),
          onClaim: ef,
          onSeeAll: nf
        }) : (0, uf.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: Ef("achievements:noRecordYet")
        }))]
      })
    }

    function lf(ff) {
      var tf;
      let {
        view: If,
        isOwnProfile: Ef,
        claim: af,
        onClaim: df,
        onSeeAll: sf
      } = ff;
      const {
        t: Df,
        selectedLanguage: zf
      } = (0, Lf.B)(), [Xf, of] = (0, bf.useState)(!1), rf = (0, wf.g)(If.achShowcase), Tf = (0, Jf.o)(If), kf = (0, Jf.k)(Tf.length), Kf = (0, Jf.d)(If);
      return (0, uf.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [ef.d && (0, uf.jsx)(nf.c, {
          level: (0, ef.f)(null !== (tf = If.achXp) && void 0 !== tf ? tf : 0),
          totalXp: Ef ? If.achXp : void 0
        }), af && (0, uf.jsx)(Of, {
          claim: af,
          onClaim: df
        }), (rf.length > 0 || Ef) && (0, uf.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, uf.jsx)(wf.d, {
            showcase: rf,
            showsEmptySlots: Ef,
            onPick: sf
          }), Ef && 0 === rf.length && (0, uf.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: Df("achievements:showcaseHint")
          })]
        }), Tf.length > 0 && (0, uf.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (Xf ? Tf : Tf.slice(0, kf)).map((ff => (0, uf.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, uf.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, Uf.u)(Df, ff.achScope)
            }), (0, uf.jsx)(Cf.b, {
              value: ff.achUnlocked,
              target: ff.achTotal,
              compact: !0
            })]
          }, ff.achScope)))
        }), kf < Tf.length && (0, uf.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": Xf,
          onClick: () => {
            of(!Xf)
          },
          children: Xf ? Df("achievements:showLess") : Df("achievements:moreGames", {
            count: (Tf.length - kf).toLocaleString(zf.code)
          })
        }), Kf.length > 0 && (0, uf.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, uf.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: Df("achievements:latest")
          }), Kf.map(((ff, tf) => {
            var If;
            return (0, uf.jsx)(wf.f, {
              unlock: ff,
              onPick: () => {
                sf(ff.achKey)
              }
            }, null !== (If = ff.achKey) && void 0 !== If ? If : `secret${tf}`)
          }))]
        }), (0, uf.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            sf(null)
          },
          children: Df("achievements:seeAll")
        })]
      })
    }
  },
  40055: (ff, tf, If) => {
    If.d(tf, {
      d: () => zf,
      h: () => af,
      k: () => Df,
      o: () => df,
      p: () => nf,
      q: () => Ef
    });
    var bf = If(40019),
      ef = If(4147),
      Lf = If(4145);

    function nf(ff) {
      return ff.achRecent.length > 0 || ff.achSets.some((ff => ff.achUnlocked > 0))
    }

    function Ef(ff, tf) {
      var If;
      return tf || (null !== (If = ff.achXp) && void 0 !== If ? If : 0) > 0 || nf(ff)
    }

    function af(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bf.g;
      const If = [],
        nf = [];
      let Ef = 0;
      for (const bf of ff) {
        const ff = tf.getDefinition(bf);
        ff && (tf.isClaimableIn(bf, []) ? (If.push(bf), Ef += (0, ef.$)(ff)) : nf.push((0, Lf.o)(bf).scope))
      }
      if (0 === If.length && 0 === nf.length) return null;
      const af = new Set(nf);
      return {
        keys: If,
        xp: Ef,
        inGames: nf.length,
        inGameScope: 1 === af.size ? [...af][0] : null
      }
    }

    function df(ff) {
      return ff.achSets.filter((ff => ff.achScope !== ef.bb && ff.achUnlocked > 0)).sort(((ff, tf) => tf.achUnlocked - ff.achUnlocked || tf.achUnlocked / tf.achTotal - ff.achUnlocked / ff.achTotal))
    }
    const sf = 4;

    function Df(ff) {
      return ff > sf + 1 ? sf : ff
    }

    function zf(ff) {
      return ff.achRecent.filter((tf => null === tf.achKey || !ff.achShowcase.includes(tf.achKey)))
    }
  },
  11398: (ff, tf, If) => {
    If.d(tf, {
      d: () => Ef,
      e: () => af
    });
    var bf = If(22),
      ef = If(1628),
      Lf = If(99);
    const nf = {
      blockMined: {
        pattern: [18],
        priority: 1,
        minGapMs: 120
      },
      hitLanded: {
        pattern: [20],
        priority: 2,
        minGapMs: 80
      },
      damageTaken: {
        pattern: [45],
        priority: 3,
        minGapMs: 250
      },
      fishBite: {
        pattern: null,
        priority: 3,
        minGapMs: 0
      },
      death: {
        pattern: [60, 70, 120],
        priority: 4,
        minGapMs: 0
      },
      lockReady: {
        pattern: [8],
        priority: 2,
        minGapMs: 0
      },
      lockLocked: {
        pattern: [15, 50, 15],
        priority: 2,
        minGapMs: 0
      },
      autorunLedgeStop: {
        pattern: [40],
        priority: 3,
        minGapMs: 0
      },
      badgePickedUp: {
        pattern: [10],
        priority: 1,
        minGapMs: 0
      }
    };

    function Ef() {
      return (0, Lf.isMobile)() && "function" === typeof navigator.vibrate
    }
    const af = new class {
      constructor(ff) {
        this.deps = ff, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ff, tf) {
        var If;
        if (!this.deps.enabled()) return;
        const bf = nf[ff],
          ef = null !== tf && void 0 !== tf ? tf : bf.pattern;
        if (null === ef) return void console.warn("No vibration pattern for", ff);
        const Lf = this.deps.now();
        Lf - this.lastAnyAt < 40 && bf.priority < this.playingPriority || Lf - (null !== (If = this.lastAt.get(ff)) && void 0 !== If ? If : -1 / 0) < bf.minGapMs || Lf < this.playingUntil && bf.priority < this.playingPriority || (this.lastAt.set(ff, Lf), this.lastAnyAt = Lf, this.playingUntil = Lf + ef.reduce(((ff, tf) => ff + tf), 0), this.playingPriority = bf.priority, this.deps.vibrate(ef))
      }
    }({
      vibrate: ff => {
        navigator.vibrate([...ff])
      },
      now: () => performance.now(),
      enabled: () => Ef() && bf.c.get("isTouchScreen") && bf.c.get("clientEscMenuOptions").vibration && !(0, ef.g)()
    })
  },
  37492: (ff, tf, If) => {
    If.d(tf, {
      e: () => bf
    });
    const bf = 10
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);