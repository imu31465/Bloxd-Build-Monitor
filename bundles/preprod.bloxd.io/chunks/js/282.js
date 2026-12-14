export const id = 282;
export const ids = [279, 282];
export const modules = {
  54237: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      GameAchievementsPanel: () => kp,
      default: () => Lp
    });
    gp(41039);
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(1362),
      Dp = gp(41060),
      ap = gp(43315),
      Bp = gp(1521),
      Ip = gp(43301),
      lp = gp(1607),
      bp = gp(1954),
      jp = gp(1875),
      qp = gp(43322),
      Cp = gp(43388),
      ip = (gp(43406), gp(4406)),
      Up = gp(41056),
      rp = gp(43356),
      dp = gp(43374),
      Vp = gp(43396),
      vp = gp(41077),
      Sp = gp(1620);

    function Rp(pp) {
      let {
        view: op,
        className: gp
      } = pp;
      const {
        t: Zp
      } = (0, Bp.D)(), Tp = (0, vp.q)(Zp, op);
      return null !== Tp && (0, Sp.jsx)("span", {
        className: zp()("AchievementProgressNote", gp),
        title: Zp("achievements:progressLimitDetail"),
        children: Tp
      })
    }
    var Fp = gp(43343);

    function Ap(pp) {
      let {
        view: op,
        context: gp
      } = pp;
      const {
        t: Zp,
        selectedLanguage: Tp
      } = (0, Bp.D)(), Op = null === op.unlockedAt, Dp = (0, vp.l)(Zp, op), ap = Op || op.toClaim ? (0, vp.L)(Zp, Tp.code, op.xp) : null, Ip = gp.rarities.get(op.key), bp = (0, dp.h)(Zp, Tp.code, op, Date.now()), qp = null === gp.claims && op.scope !== ip.kb ? Zp("achievements:claimIn", {
        game: (0, vp.v)(Zp, op.scope)
      }) : Zp("achievements:toClaimTag");
      return (0, Sp.jsxs)(lp.b, {
        level: 2,
        surface: Op ? "panel" : "card",
        className: zp()("AchievementRow", (0, rp.h)(op.difficulty), {
          Locked: Op
        }),
        children: [(0, Sp.jsx)(Up.b, {
          className: "AchievementRowIcon",
          scope: op.scope,
          id: op.id,
          locked: Op,
          hidden: op.hidden
        }), (0, Sp.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Sp.jsxs)("div", {
            className: "AchievementRowHeading",
            children: [(0, Sp.jsxs)("span", {
              className: "AchievementRowTitle",
              children: [(0, vp.C)(Zp, op), op.tier && (0, Sp.jsx)("span", {
                className: "AchievementRowTier",
                title: (0, vp.z)(Zp, op.tier),
                children: `${(0,Fp.z)(op.tier.index)}/${(0,Fp.z)(op.tier.count)}`
              })]
            }), null !== ap && (0, Sp.jsx)("span", {
              className: "AchievementRowXp",
              children: ap
            }), (0, Sp.jsx)(rp.e, {
              difficulty: op.difficulty
            })]
          }), Dp && (0, Sp.jsx)("span", {
            className: "AchievementRowDescription",
            children: Dp
          }), (0, Sp.jsx)(Rp, {
            view: op
          }), (0, Sp.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [op.progress && (0, Sp.jsx)(Cp.c, {
              value: op.progress.value,
              target: op.progress.target
            }), !Op && (0, Sp.jsx)("span", {
              children: Zp("achievements:unlockedOn", {
                date: (0, vp.d)(Tp.code, op.unlockedAt)
              })
            }), op.toClaim && (0, Sp.jsx)("span", {
              className: "AchievementRowToClaim",
              children: qp
            }), null !== bp && (0, Sp.jsx)("span", {
              children: bp
            }), Ip && (0, Sp.jsx)(Vp.c, {
              rarity: Ip
            }), null !== op.companion && (0, Sp.jsxs)("span", {
              className: "AchievementRowCompanion",
              children: [(0, Sp.jsx)(jp.e, {
                name: "user-group"
              }), Zp("achievements:earnedWith", {
                name: op.companion
              })]
            })]
          })]
        })]
      })
    }

    function yp(pp) {
      let {
        secrets: op
      } = pp;
      const {
        t: gp,
        selectedLanguage: Zp
      } = (0, Bp.D)();
      return (0, Sp.jsxs)(lp.b, {
        level: 2,
        surface: "panel",
        className: "AchievementRow Locked AchievementSecretsRow",
        children: [(0, Sp.jsx)(Up.b, {
          className: "AchievementRowIcon",
          scope: op[0].scope,
          id: op[0].id,
          locked: !0,
          hidden: !0
        }), (0, Sp.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Sp.jsx)("span", {
            className: "AchievementRowTitle",
            children: 1 === op.length ? gp("achievements:secretCountOne") : gp("achievements:secretCountMany", {
              count: op.length.toLocaleString(Zp.code)
            })
          }), (0, Fp.o)(op).map((pp => {
            let [op, Tp] = pp;
            return (0, Sp.jsx)("span", {
              className: "AchievementRowDescription",
              children: 1 === Tp ? gp("achievements:secretHint", {
                hint: op
              }) : gp("achievements:secretHintShared", {
                hint: op,
                count: Tp.toLocaleString(Zp.code)
              })
            }, op)
          }))]
        })]
      })
    }
    var sp = gp(41085);
    const Jp = 6;

    function Lp(pp) {
      var op;
      let {
        gameNameWithVariation: gp,
        inEventPanel: Zp
      } = pp;
      const Tp = function(pp) {
          var op;
          return null !== (op = Dp.f.getAchievementSetsForGame((0, Op.e)(pp, !0))[0]) && void 0 !== op ? op : null
        }(gp),
        zp = (0, sp.i)(Tp && {
          achScope: Tp.scope
        }),
        Bp = "loaded" === zp.status ? zp.response : null;
      return Tp && null !== (null === Bp || void 0 === Bp ? void 0 : Bp.achView) && (0, ap.h)(null !== (op = null === Bp || void 0 === Bp ? void 0 : Bp.achReleasedScopes) && void 0 !== op ? op : ap.e.releasedSets, Tp.scope) ? (0, Sp.jsx)(kp, {
        set: Tp,
        response: Bp,
        inEventPanel: Zp
      }) : null
    }

    function kp(pp) {
      let {
        set: op,
        response: gp,
        inEventPanel: Tp
      } = pp;
      const {
        t: Op,
        selectedLanguage: Dp
      } = (0, Bp.D)(), [ip, Up] = (0, Zp.useState)(!1), rp = (0, Zp.useMemo)((() => function(pp) {
        var op, gp, Zp, Tp, zp, Op, Dp, Bp;
        return (0, Ip.c)({
          hasRecord: null !== pp,
          releasedScopes: null !== (op = null === pp || void 0 === pp ? void 0 : pp.achReleasedScopes) && void 0 !== op ? op : ap.e.releasedSets,
          scopes: [],
          rewardScopes: [],
          unlocks: null !== (gp = null === pp || void 0 === pp || null === (Zp = pp.achOwnSet) || void 0 === Zp ? void 0 : Zp.achUnlocks) && void 0 !== gp ? gp : {},
          claims: null !== (Tp = null === pp || void 0 === pp || null === (zp = pp.achOwnSet) || void 0 === zp ? void 0 : zp.achClaims) && void 0 !== Tp ? Tp : {},
          counters: null !== (Op = null === pp || void 0 === pp || null === (Dp = pp.achOwnSet) || void 0 === Dp ? void 0 : Dp.achCounters) && void 0 !== Op ? Op : {},
          showcase: null !== (Bp = null === pp || void 0 === pp ? void 0 : pp.achView.achShowcase) && void 0 !== Bp ? Bp : [],
          creatorGames: [],
          creatorSet: null,
          companions: {}
        })
      }(gp)), [gp]), dp = (0, Fp.r)(rp, op), Vp = dp.filter((pp => !pp.hidden)), vp = dp.filter((pp => pp.hidden)), Rp = (0, Fp.y)(rp, op), sp = {
        claims: null,
        saveShowcase: null,
        rarities: (0, qp.e)(),
        friends: null
      }, Lp = Vp.length > Jp || vp.length > 0;
      return 0 === dp.length ? null : (0, Sp.jsx)("section", {
        className: zp()("GameAchievementsPanel", {
          InEventPanel: Tp
        }),
        children: (0, Sp.jsxs)(lp.b, {
          level: 3,
          size: "medium",
          surface: "panel",
          className: "GameAchievementsPanelCard",
          children: [(0, Sp.jsxs)("div", {
            className: "GameAchievementsPanelHeader",
            children: [(0, Sp.jsxs)("h2", {
              className: "GameAchievementsPanelTitle",
              children: [(0, Sp.jsx)(jp.e, {
                name: "trophy"
              }), Op("achievements:tab")]
            }), null !== gp && Rp.total > 0 && (0, Sp.jsx)(Cp.c, {
              value: Rp.unlocked,
              target: Rp.total,
              compact: !0
            }), null === gp && Rp.total > 0 && (0, Sp.jsx)("span", {
              className: "GameAchievementsPanelCount",
              children: Op("achievements:gameToEarn", {
                count: Rp.total.toLocaleString(Dp.code)
              })
            })]
          }), (0, Sp.jsxs)("div", {
            className: "GameAchievementsPanelList",
            children: [(ip ? Vp : Vp.slice(0, Jp)).map((pp => (0, Sp.jsx)(Ap, {
              view: pp,
              context: sp
            }, pp.key))), ip && vp.length > 0 && (0, Sp.jsx)(yp, {
              secrets: vp
            })]
          }), Lp && (0, Sp.jsx)(bp.Y, {
            className: "GameAchievementsPanelMore SmallTextLight",
            onClick: () => {
              Up(!ip)
            },
            children: ip ? Op("achievements:showLess") : Op("achievements:showAll", {
              count: dp.length.toLocaleString(Dp.code)
            })
          })]
        })
      })
    }
  },
  38460: (pp, op, gp) => {
    gp.d(op, {
      c: () => Zp
    });
    const Zp = 10
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);