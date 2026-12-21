export const id = 305;
export const ids = [303, 305];
export const modules = {
  44310: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      GameAchievementsPanel: () => Hk,
      default: () => Fk
    });
    jk(41814);
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(1356),
      Tk = jk(38636),
      ck = jk(44335),
      yk = jk(1528),
      Uk = jk(44318),
      Ak = jk(1606),
      Ck = jk(1970),
      Ek = jk(1867),
      Gk = jk(44342),
      Lk = jk(44364),
      Dk = (jk(44370), jk(4490)),
      bk = jk(38625),
      Bk = jk(44372),
      Ik = jk(44375),
      dk = jk(44392),
      lk = jk(41826),
      Sk = jk(1413);

    function qk(kk) {
      let {
        view: Rk,
        className: jk
      } = kk;
      const {
        t: rk
      } = (0, yk.D)(), Yk = (0, lk.s)(rk, Rk);
      return null !== Yk && (0, Sk.jsx)("span", {
        className: Qk()("AchievementProgressNote", jk),
        title: rk("achievements:progressLimitDetail"),
        children: Yk
      })
    }
    var nk = jk(44390);

    function Kk(kk) {
      let {
        view: Rk,
        context: jk
      } = kk;
      const {
        t: rk,
        selectedLanguage: Yk
      } = (0, yk.D)(), wk = null === Rk.unlockedAt, Tk = (0, lk.n)(rk, Rk), ck = wk || Rk.toClaim ? (0, lk.N)(rk, Yk.code, Rk.xp) : null, Uk = jk.rarities.get(Rk.key), Ck = (0, Ik.l)(rk, Yk.code, Rk, Date.now()), Gk = null === jk.claims && Rk.scope !== Dk.V ? rk("achievements:claimIn", {
        game: (0, lk.v)(rk, Rk.scope)
      }) : rk("achievements:toClaimTag");
      return (0, Sk.jsxs)(Ak.b, {
        level: 2,
        surface: wk ? "panel" : "card",
        className: Qk()("AchievementRow", (0, Bk.g)(Rk.difficulty), {
          Locked: wk
        }),
        children: [(0, Sk.jsx)(bk.c, {
          className: "AchievementRowIcon",
          scope: Rk.scope,
          id: Rk.id,
          locked: wk,
          hidden: Rk.hidden
        }), (0, Sk.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Sk.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, Sk.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, lk.C)(rk, Rk), Rk.tier && (0, Sk.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, lk.x)(rk, Rk.tier),
                children: `${(0,nk.w)(Rk.tier.index)}/${(0,nk.w)(Rk.tier.count)}`
              })]
            }), null !== ck && (0, Sk.jsx)("span", {
              className: "AchievementRowXp",
              children: ck
            }), (0, Sk.jsx)(Bk.c, {
              difficulty: Rk.difficulty
            })]
          }), Tk && (0, Sk.jsx)("span", {
            className: "AchievementRowDescription",
            children: Tk
          }), (0, Sk.jsx)(qk, {
            view: Rk
          }), (0, Sk.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Rk.progress && (0, Sk.jsx)(Lk.c, {
              value: Rk.progress.value,
              target: Rk.progress.target
            }), !wk && (0, Sk.jsx)("span", {
              children: rk("achievements:unlockedOn", {
                date: (0, lk.e)(Yk.code, Rk.unlockedAt)
              })
            }), Rk.toClaim && (0, Sk.jsx)("span", {
              className: "AchievementRowToClaim",
              children: Gk
            }), null !== Ck && (0, Sk.jsx)("span", {
              children: Ck
            }), Uk && (0, Sk.jsx)(dk.e, {
              rarity: Uk
            }), null !== Rk.companion && (0, Sk.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, Sk.jsx)(Ek.e, {
                name: "user-group"
              }), rk("achievements:earnedWith", {
                name: Rk.companion
              })]
            })]
          })]
        })]
      })
    }

    function ak(kk) {
      let {
        secrets: Rk
      } = kk;
      const {
        t: jk,
        selectedLanguage: rk
      } = (0, yk.D)();
      return (0, Sk.jsxs)(Ak.b, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, Sk.jsx)(bk.c, {
          className: "AchievementRowIcon",
          scope: Rk[0].scope,
          id: Rk[0].id,
          locked: !0,
          hidden: !0
        }), (0, Sk.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Sk.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === Rk.length ? jk("achievements:secretCountOne") : jk("achievements:secretCountMany", {
              count: Rk.length.toLocaleString(rk.code)
            })
          }), (0, nk.l)(Rk).map((kk => {
            let [Rk, Yk] = kk;
            return (0, Sk.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === Yk ? jk("achievements:secretHint", {
                hint: Rk
              }) : jk("achievements:secretHintShared", {
                hint: Rk,
                count: Yk.toLocaleString(rk.code)
              })
            }, Rk)
          }))]
        })]
      })
    }
    var pk = jk(41837);
    const zk = 6;

    function Fk(kk) {
      var Rk;
      let {
        gameNameWithVariation: jk,
        inEventPanel: rk
      } = kk;
      const Yk = function(kk) {
          var Rk;
          return null !== (Rk = Tk.f.getAchievementSetsForGame((0, wk.g)(kk, !0))[0]) && void 0 !== Rk ? Rk : null
        }(jk),
        Qk = (0, pk.e)(Yk && {
          achScope: Yk.scope
        }),
        yk = "loaded" === Qk.status ? Qk.response : null;
      return Yk && null !== (null === yk || void 0 === yk ? void 0 : yk.achView) && (0, ck.g)(null !== (Rk = null === yk || void 0 === yk ? void 0 : yk.achReleasedScopes) && void 0 !== Rk ? Rk : ck.e.releasedSets, Yk.scope) ? (0, Sk.jsx)(Hk, {
        set: Yk,
        response: yk,
        inEventPanel: rk
      }) : null
    }

    function Hk(kk) {
      let {
        set: Rk,
        response: jk,
        inEventPanel: Yk
      } = kk;
      const {
        t: wk,
        selectedLanguage: Tk
      } = (0, yk.D)(), [Dk, bk] = (0, rk.useState)(!1), Bk = (0, rk.useMemo)((() => function(kk) {
        var Rk, jk, rk, Yk, Qk, wk, Tk, yk;
        return (0, Uk.d)({
          hasRecord: null !== kk,
          releasedScopes: null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.achReleasedScopes) && void 0 !== Rk ? Rk : ck.e.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (jk = null === kk || void 0 === kk || null === (rk = kk.achOwnSet) || void 0 === rk ? void 0 : rk.achUnlocks) && void 0 !== jk ? jk : {},
          claims: null !== (Yk = null === kk || void 0 === kk || null === (Qk = kk.achOwnSet) || void 0 === Qk ? void 0 : Qk.achClaims) && void 0 !== Yk ? Yk : {},
          counters: null !== (wk = null === kk || void 0 === kk || null === (Tk = kk.achOwnSet) || void 0 === Tk ? void 0 : Tk.achCounters) && void 0 !== wk ? wk : {},
          showcase: null !== (yk = null === kk || void 0 === kk ? void 0 : kk.achView.achShowcase) && void 0 !== yk ? yk : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(jk)), [jk]), Ik = (0, nk.o)(Bk, Rk), dk = Ik.filter((kk => !kk.hidden)), lk = Ik.filter((kk => kk.hidden)), qk = (0, nk.u)(Bk, Rk), pk = {
        claims: null,
        saveShowcase: null,
        rarities: (0, Gk.d)(),
        friends: null
      }, Fk = dk.length > zk || lk.length > 0;
      return 0 === Ik.length ? null : (0, Sk.jsx)("section", {
        className: Qk()("GameAchievementsPanel", {
          InEventPanel: Yk
        }),
        children: (0, Sk.jsxs)(Ak.b, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, Sk.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, Sk.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, Sk.jsx)(Ek.e, {
                name: "trophy"
              }), wk("achievements:tab")]
            }), null !== jk && qk.total > 0 && (0, Sk.jsx)(Lk.c, {
              value: qk.unlocked,
              target: qk.total,
              compact: !0
            }), null === jk && qk.total > 0 && (0, Sk.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: wk("achievements:gameToEarn", {
                count: qk.total.toLocaleString(Tk.code)
              })
            })]
          }), (0, Sk.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(Dk ? dk : dk.slice(0, zk)).map((kk => (0, Sk.jsx)(Kk, {
              view: kk,
              context: pk
            }, kk.key))), Dk && lk.length > 0 && (0, Sk.jsx)(ak, {
              secrets: lk
            })]
          }), Fk && (0, Sk.jsx)(Ck._, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              bk(!Dk)
            },
            children: Dk ? wk("achievements:showLess") : wk("achievements:showAll", {
              count: Ik.length.toLocaleString(Tk.code)
            })
          })]
        })
      })
    }
  },
  39237: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => rk
    });
    const rk = 10
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);