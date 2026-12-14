export const id = 280;
export const ids = [279, 280];
export const modules = {
  41254: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => xY,
      f: () => CY,
      j: () => FY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(4334),
      qY = bY(41265),
      BY = bY(41285),
      VY = bY(1517),
      yY = bY(41260),
      pY = bY(41278),
      ZY = bY(1418);

    function fY(YY) {
      let {
        achievementKey: QY,
        unlockedAt: bY
      } = YY;
      const {
        t: lY,
        selectedLanguage: HY
      } = (0, VY.B)(), BY = (0, vY.l)(QY), fY = qY.f.getDefinition(QY);
      if (!BY || !fY) return null;
      const CY = null === bY ? fY.title : `${fY.title}\n${lY("achievements:unlockedOn",{date:(0,pY.d)(HY.code,bY)})}`;
      return (0, ZY.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: CY,
        children: (0, ZY.jsx)(yY.b, {
          scope: BY.scope,
          id: BY.name,
          locked: !1
        })
      })
    }

    function CY(YY) {
      var QY;
      let {
        unlock: bY,
        onPick: lY
      } = YY;
      const {
        t: HY
      } = (0, VY.B)(), vY = null === bY.achKey ? null : qY.f.getDefinition(bY.achKey);
      if (null !== bY.achKey && !vY) return null;
      const BY = null !== bY.achKey ? (0, ZY.jsx)(fY, {
        achievementKey: bY.achKey,
        unlockedAt: bY.achUnlockedAt
      }) : (0, ZY.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: HY("achievements:secretTitle"),
        children: (0, ZY.jsx)(oY, {
          scope: bY.achScope
        })
      });
      return lY ? (0, ZY.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (QY = null === vY || void 0 === vY ? void 0 : vY.title) && void 0 !== QY ? QY : HY("achievements:secretTitle"),
        onClick: lY,
        children: BY
      }) : BY
    }

    function oY(YY) {
      let {
        scope: QY
      } = YY;
      return (0, ZY.jsx)(yY.b, {
        scope: QY,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function FY(YY) {
      return qY.f.getKnownKeys(YY)
    }

    function xY(YY) {
      let {
        showcase: QY,
        compact: bY = !1,
        showsEmptySlots: lY = !1,
        onPick: vY
      } = YY;
      const VY = FY(QY);
      return (0, ZY.jsx)("div", {
        className: HY()("AchievementShowcaseBanner", {
          Compact: bY
        }),
        children: Array.from({
          length: lY ? BY.f : VY.length
        }, ((YY, QY) => {
          const lY = QY < VY.length ? VY[QY] : null,
            BY = null === lY ? null : qY.f.getDefinition(lY),
            yY = (0, ZY.jsxs)(ZY.Fragment, {
              children: [null !== lY && (0, ZY.jsx)(fY, {
                achievementKey: lY,
                unlockedAt: null
              }), !bY && BY && (0, ZY.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: BY.title
              })]
            });
          return vY && null !== lY && BY ? (0, ZY.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": BY.title,
            onClick: () => {
              vY(lY)
            },
            children: yY
          }, lY) : (0, ZY.jsx)("div", {
            className: HY()("AchievementShowcaseSlot", {
              Empty: null === BY
            }),
            children: yY
          }, null !== lY && void 0 !== lY ? lY : `empty${QY}`)
        }))
      })
    }
  },
  41247: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      ProfileCardAchievements: () => fY,
      default: () => ZY
    });
    bY(41250);
    var lY = bY(41301),
      HY = bY(1517),
      vY = bY(1813),
      qY = bY(41254),
      BY = bY(41278),
      VY = bY(41292),
      yY = bY(41294),
      pY = bY(1418);

    function ZY(YY) {
      let {
        player: QY
      } = YY;
      const bY = (0, VY.h)((0, VY.e)(QY));
      return "loaded" === bY.status && null !== bY.response.achView && (0, yY.n)(bY.response.achView, !1) ? (0, pY.jsx)(fY, {
        view: bY.response.achView
      }) : null
    }

    function fY(YY) {
      var QY;
      let {
        view: bY
      } = YY;
      const {
        t: VY,
        selectedLanguage: yY
      } = (0, HY.B)();
      if (!lY.c && 0 === bY.achShowcase.length) return null;
      const ZY = (0, lY.f)(null !== (QY = bY.achXp) && void 0 !== QY ? QY : 0);
      return (0, pY.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [lY.c && (0, pY.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, BY.V)(VY, yY.code, ZY),
          style: {
            color: (0, lY.e)(ZY.level)
          },
          children: [(0, pY.jsx)(vY.e, {
            name: "trophy"
          }), VY("achievements:accountLevel", {
            level: ZY.level.toLocaleString(yY.code)
          })]
        }), (0, pY.jsx)(qY.d, {
          showcase: bY.achShowcase,
          compact: !0
        })]
      })
    }
  },
  41294: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => fY,
      e: () => VY,
      f: () => ZY,
      h: () => yY,
      j: () => qY,
      n: () => BY
    });
    var lY = bY(41265),
      HY = bY(4343),
      vY = bY(4334);

    function qY(YY) {
      return YY.achRecent.length > 0 || YY.achSets.some((YY => YY.achUnlocked > 0))
    }

    function BY(YY, QY) {
      var bY;
      return QY || (null !== (bY = YY.achXp) && void 0 !== bY ? bY : 0) > 0 || qY(YY)
    }

    function VY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lY.f;
      const bY = [],
        qY = [];
      let BY = 0;
      for (const lY of YY) {
        const YY = QY.getDefinition(lY);
        YY && (QY.isClaimableIn(lY, []) ? (bY.push(lY), BY += (0, HY.Y)(YY)) : qY.push((0, vY.l)(lY).scope))
      }
      if (0 === bY.length && 0 === qY.length) return null;
      const VY = new Set(qY);
      return {
        keys: bY,
        xp: BY,
        inGames: qY.length,
        inGameScope: 1 === VY.size ? [...VY][0] : null
      }
    }

    function yY(YY) {
      return YY.achSets.filter((YY => YY.achScope !== HY.bb && YY.achUnlocked > 0)).sort(((YY, QY) => QY.achUnlocked - YY.achUnlocked || QY.achUnlocked / QY.achTotal - YY.achUnlocked / YY.achTotal))
    }
    const pY = 4;

    function ZY(YY) {
      return YY > pY + 1 ? pY : YY
    }

    function fY(YY) {
      return YY.achRecent.filter((QY => null === QY.achKey || !YY.achShowcase.includes(QY.achKey)))
    }
  },
  38588: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY
    });
    const lY = 10
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);