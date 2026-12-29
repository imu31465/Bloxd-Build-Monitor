export const id = 298;
export const ids = [296, 298];
export const modules = {
  45120: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      GameAchievementsPanel: () => bk,
      default: () => qk
    });
    Ck(42730);
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(1340),
      ik = Ck(42752),
      Gk = Ck(45135),
      Vk = Ck(1510),
      Yk = Ck(45123),
      dk = Ck(1579),
      uk = Ck(2007),
      Kk = Ck(1917),
      Qk = Ck(45151),
      Jk = Ck(45172),
      Pk = (Ck(45176), Ck(4981)),
      xk = Ck(42737),
      ck = Ck(45184),
      Ak = Ck(45188),
      yk = Ck(45210),
      Uk = Ck(42769),
      Rk = Ck(1402);

    function lk(kk) {
      let {
        view: ek,
        className: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)(), Sk = (0, Uk.s)(Xk, ek);
      return null !== Sk && (0, Rk.jsx)("span", {
        className: Tk()("AchievementProgressNote", Ck),
        title: Xk("achievements:progressLimitDetail"),
        children: Sk
      })
    }
    var pk = Ck(45202);

    function nk(kk) {
      let {
        view: ek,
        context: Ck
      } = kk;
      const {
        t: Xk,
        selectedLanguage: Sk
      } = (0, Vk.D)(), wk = null === ek.unlockedAt, ik = (0, Uk.n)(Xk, ek), Gk = wk || ek.toClaim ? (0, Uk.M)(Xk, Sk.code, ek.xp) : null, Yk = Ck.rarities.get(ek.key), uk = (0, Ak.l)(Xk, Sk.code, ek, Date.now()), Qk = null === Ck.claims && ek.scope !== Pk.ib ? Xk("achievements:claimIn", {
        game: (0, Uk.x)(Xk, ek.scope)
      }) : Xk("achievements:toClaimTag");
      return (0, Rk.jsxs)(dk.e, {
        level: 2,
        surface: wk ? "panel" : "card",
        className: Tk()("AchievementRow", (0, ck.f)(ek.difficulty), {
          Locked: wk
        }),
        children: [(0, Rk.jsx)(xk.c, {
          className: "AchievementRowIcon",
          scope: ek.scope,
          id: ek.id,
          locked: wk,
          hidden: ek.hidden
        }), (0, Rk.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Rk.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, Rk.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, Uk.C)(Xk, ek), ek.tier && (0, Rk.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, Uk.A)(Xk, ek.tier),
                children: `${(0,pk.A)(ek.tier.index)}/${(0,pk.A)(ek.tier.count)}`
              })]
            }), null !== Gk && (0, Rk.jsx)("span", {
              className: "AchievementRowXp",
              children: Gk
            }), (0, Rk.jsx)(ck.e, {
              difficulty: ek.difficulty
            })]
          }), ik && (0, Rk.jsx)("span", {
            className: "AchievementRowDescription",
            children: ik
          }), (0, Rk.jsx)(lk, {
            view: ek
          }), (0, Rk.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [ek.progress && (0, Rk.jsx)(Jk.b, {
              value: ek.progress.value,
              target: ek.progress.target
            }), !wk && (0, Rk.jsx)("span", {
              children: Xk("achievements:unlockedOn", {
                date: (0, Uk.d)(Sk.code, ek.unlockedAt)
              })
            }), ek.toClaim && (0, Rk.jsx)("span", {
              className: "AchievementRowToClaim",
              children: Qk
            }), null !== uk && (0, Rk.jsx)("span", {
              children: uk
            }), Yk && (0, Rk.jsx)(yk.b, {
              rarity: Yk
            }), null !== ek.companion && (0, Rk.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, Rk.jsx)(Kk.c, {
                name: "user-group"
              }), Xk("achievements:earnedWith", {
                name: ek.companion
              })]
            })]
          })]
        })]
      })
    }

    function fk(kk) {
      let {
        secrets: ek
      } = kk;
      const {
        t: Ck,
        selectedLanguage: Xk
      } = (0, Vk.D)();
      return (0, Rk.jsxs)(dk.e, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, Rk.jsx)(xk.c, {
          className: "AchievementRowIcon",
          scope: ek[0].scope,
          id: ek[0].id,
          locked: !0,
          hidden: !0
        }), (0, Rk.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Rk.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === ek.length ? Ck("achievements:secretCountOne") : Ck("achievements:secretCountMany", {
              count: ek.length.toLocaleString(Xk.code)
            })
          }), (0, pk.p)(ek).map((kk => {
            let [ek, Sk] = kk;
            return (0, Rk.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === Sk ? Ck("achievements:secretHint", {
                hint: ek
              }) : Ck("achievements:secretHintShared", {
                hint: ek,
                count: Sk.toLocaleString(Xk.code)
              })
            }, ek)
          }))]
        })]
      })
    }
    var Zk = Ck(42782);
    const ak = 6;

    function qk(kk) {
      var ek;
      let {
        gameNameWithVariation: Ck,
        inEventPanel: Xk
      } = kk;
      const Sk = function(kk) {
          var ek;
          return null !== (ek = ik.g.getAchievementSetsForGame((0, wk.c)(kk, !0))[0]) && void 0 !== ek ? ek : null
        }(Ck),
        Tk = (0, Zk.usePlayerAchievements)(Sk && {
          achScope: Sk.scope
        }),
        Vk = "loaded" === Tk.status ? Tk.response : null;
      return Sk && null !== (null === Vk || void 0 === Vk ? void 0 : Vk.achView) && (0, Gk.h)(null !== (ek = null === Vk || void 0 === Vk ? void 0 : Vk.achReleasedScopes) && void 0 !== ek ? ek : Gk.b.releasedSets, Sk.scope) ? (0, Rk.jsx)(bk, {
        set: Sk,
        response: Vk,
        inEventPanel: Xk
      }) : null
    }

    function bk(kk) {
      let {
        set: ek,
        response: Ck,
        inEventPanel: Sk
      } = kk;
      const {
        t: wk,
        selectedLanguage: ik
      } = (0, Vk.D)(), [Pk, xk] = (0, Xk.useState)(!1), ck = (0, Xk.useMemo)((() => function(kk) {
        var ek, Ck, Xk, Sk, Tk, wk, ik, Vk;
        return (0, Yk.c)({
          hasRecord: null !== kk,
          releasedScopes: null !== (ek = null === kk || void 0 === kk ? void 0 : kk.achReleasedScopes) && void 0 !== ek ? ek : Gk.b.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (Ck = null === kk || void 0 === kk || null === (Xk = kk.achOwnSet) || void 0 === Xk ? void 0 : Xk.achUnlocks) && void 0 !== Ck ? Ck : {},
          claims: null !== (Sk = null === kk || void 0 === kk || null === (Tk = kk.achOwnSet) || void 0 === Tk ? void 0 : Tk.achClaims) && void 0 !== Sk ? Sk : {},
          counters: null !== (wk = null === kk || void 0 === kk || null === (ik = kk.achOwnSet) || void 0 === ik ? void 0 : ik.achCounters) && void 0 !== wk ? wk : {},
          showcase: null !== (Vk = null === kk || void 0 === kk ? void 0 : kk.achView.achShowcase) && void 0 !== Vk ? Vk : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(Ck)), [Ck]), Ak = (0, pk.q)(ck, ek), yk = Ak.filter((kk => !kk.hidden)), Uk = Ak.filter((kk => kk.hidden)), lk = (0, pk.w)(ck, ek), Zk = {
        claims: null,
        saveShowcase: null,
        rarities: (0, Qk.b)(),
        friends: null
      }, qk = yk.length > ak || Uk.length > 0;
      return 0 === Ak.length ? null : (0, Rk.jsx)("section", {
        className: Tk()("GameAchievementsPanel", {
          InEventPanel: Sk
        }),
        children: (0, Rk.jsxs)(dk.e, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, Rk.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, Rk.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, Rk.jsx)(Kk.c, {
                name: "trophy"
              }), wk("achievementsTab:name")]
            }), null !== Ck && lk.total > 0 && (0, Rk.jsx)(Jk.b, {
              value: lk.unlocked,
              target: lk.total,
              compact: !0
            }), null === Ck && lk.total > 0 && (0, Rk.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: wk("achievements:gameToEarn", {
                count: lk.total.toLocaleString(ik.code)
              })
            })]
          }), (0, Rk.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(Pk ? yk : yk.slice(0, ak)).map((kk => (0, Rk.jsx)(nk, {
              view: kk,
              context: Zk
            }, kk.key))), Pk && Uk.length > 0 && (0, Rk.jsx)(fk, {
              secrets: Uk
            })]
          }), qk && (0, Rk.jsx)(uk._, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              xk(!Pk)
            },
            children: Pk ? wk("achievements:showLess") : wk("achievements:showAll", {
              count: Ak.length.toLocaleString(ik.code)
            })
          })]
        })
      })
    }
  },
  40283: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Xk
    });
    const Xk = 10
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);