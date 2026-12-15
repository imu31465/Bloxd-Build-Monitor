export const id = 280;
export const ids = [279, 280];
export const modules = {
  40932: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => bO,
      i: () => tO,
      m: () => wO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(4226),
      nO = EO(40942),
      dO = EO(40964),
      BO = EO(1358),
      HO = EO(40940),
      QO = EO(40957),
      hO = EO(1265);

    function VO(OO) {
      let {
        achievementKey: yO,
        unlockedAt: EO
      } = OO;
      const {
        t: kO,
        selectedLanguage: LO
      } = (0, BO.B)(), dO = (0, zO.e)(yO), VO = nO.f.getDefinition(yO);
      if (!dO || !VO) return null;
      const tO = null === EO ? VO.title : `${VO.title}\n${kO("achievements:unlockedOn",{date:(0,QO.d)(LO.code,EO)})}`;
      return (0, hO.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: tO,
        children: (0, hO.jsx)(HO.d, {
          scope: dO.scope,
          id: dO.name,
          locked: !1
        })
      })
    }

    function tO(OO) {
      var yO;
      let {
        unlock: EO,
        onPick: kO
      } = OO;
      const {
        t: LO
      } = (0, BO.B)(), zO = null === EO.achKey ? null : nO.f.getDefinition(EO.achKey);
      if (null !== EO.achKey && !zO) return null;
      const dO = null !== EO.achKey ? (0, hO.jsx)(VO, {
        achievementKey: EO.achKey,
        unlockedAt: EO.achUnlockedAt
      }) : (0, hO.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: LO("achievements:secretTitle"),
        children: (0, hO.jsx)(gO, {
          scope: EO.achScope
        })
      });
      return kO ? (0, hO.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (yO = null === zO || void 0 === zO ? void 0 : zO.title) && void 0 !== yO ? yO : LO("achievements:secretTitle"),
        onClick: kO,
        children: dO
      }) : dO
    }

    function gO(OO) {
      let {
        scope: yO
      } = OO;
      return (0, hO.jsx)(HO.d, {
        scope: yO,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function wO(OO) {
      return nO.f.getKnownKeys(OO)
    }

    function bO(OO) {
      let {
        showcase: yO,
        compact: EO = !1,
        showsEmptySlots: kO = !1,
        onPick: zO
      } = OO;
      const BO = wO(yO);
      return (0, hO.jsx)("div", {
        className: LO()("AchievementShowcaseBanner", {
          Compact: EO
        }),
        children: Array.from({
          length: kO ? dO.d : BO.length
        }, ((OO, yO) => {
          const kO = yO < BO.length ? BO[yO] : null,
            dO = null === kO ? null : nO.f.getDefinition(kO),
            HO = (0, hO.jsxs)(hO.Fragment, {
              children: [null !== kO && (0, hO.jsx)(VO, {
                achievementKey: kO,
                unlockedAt: null
              }), !EO && dO && (0, hO.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: dO.title
              })]
            });
          return zO && null !== kO && dO ? (0, hO.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": dO.title,
            onClick: () => {
              zO(kO)
            },
            children: HO
          }, kO) : (0, hO.jsx)("div", {
            className: LO()("AchievementShowcaseSlot", {
              Empty: null === dO
            }),
            children: HO
          }, null !== kO && void 0 !== kO ? kO : `empty${yO}`)
        }))
      })
    }
  },
  40919: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      ProfileCardAchievements: () => VO,
      default: () => hO
    });
    EO(40928);
    var kO = EO(40977),
      LO = EO(1358),
      zO = EO(1674),
      nO = EO(40932),
      dO = EO(40957),
      BO = EO(40967),
      HO = EO(40973),
      QO = EO(1265);

    function hO(OO) {
      let {
        player: yO
      } = OO;
      const EO = (0, BO.f)((0, BO.c)(yO));
      return "loaded" === EO.status && null !== EO.response.achView && (0, HO.n)(EO.response.achView, !1) ? (0, QO.jsx)(VO, {
        view: EO.response.achView
      }) : null
    }

    function VO(OO) {
      var yO;
      let {
        view: EO
      } = OO;
      const {
        t: BO,
        selectedLanguage: HO
      } = (0, LO.B)();
      if (!kO.b && 0 === EO.achShowcase.length) return null;
      const hO = (0, kO.j)(null !== (yO = EO.achXp) && void 0 !== yO ? yO : 0);
      return (0, QO.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [kO.b && (0, QO.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, dO.W)(BO, HO.code, hO),
          style: {
            color: (0, kO.f)(hO.level)
          },
          children: [(0, QO.jsx)(zO.c, {
            name: "trophy"
          }), BO("achievements:accountLevel", {
            level: hO.level.toLocaleString(HO.code)
          })]
        }), (0, QO.jsx)(nO.e, {
          showcase: EO.achShowcase,
          compact: !0
        })]
      })
    }
  },
  40973: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => VO,
      f: () => BO,
      i: () => hO,
      j: () => HO,
      l: () => nO,
      n: () => dO
    });
    var kO = EO(40942),
      LO = EO(4230),
      zO = EO(4226);

    function nO(OO) {
      return OO.achRecent.length > 0 || OO.achSets.some((OO => OO.achUnlocked > 0))
    }

    function dO(OO, yO) {
      var EO;
      return yO || (null !== (EO = OO.achXp) && void 0 !== EO ? EO : 0) > 0 || nO(OO)
    }

    function BO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kO.f;
      const EO = [],
        nO = [];
      let dO = 0;
      for (const kO of OO) {
        const OO = yO.getDefinition(kO);
        OO && (yO.isClaimableIn(kO, []) ? (EO.push(kO), dO += (0, LO.eb)(OO)) : nO.push((0, zO.e)(kO).scope))
      }
      if (0 === EO.length && 0 === nO.length) return null;
      const BO = new Set(nO);
      return {
        keys: EO,
        xp: dO,
        inGames: nO.length,
        inGameScope: 1 === BO.size ? [...BO][0] : null
      }
    }

    function HO(OO) {
      return OO.achSets.filter((OO => OO.achScope !== LO.ib && OO.achUnlocked > 0)).sort(((OO, yO) => yO.achUnlocked - OO.achUnlocked || yO.achUnlocked / yO.achTotal - OO.achUnlocked / OO.achTotal))
    }
    const QO = 4;

    function hO(OO) {
      return OO > QO + 1 ? QO : OO
    }

    function VO(OO) {
      return OO.achRecent.filter((yO => null === yO.achKey || !OO.achShowcase.includes(yO.achKey)))
    }
  },
  38300: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO
    });
    const kO = 10
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);