export const id = 255;
export const ids = [254, 255];
export const modules = {
  39883: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ne,
      h: () => Ae,
      j: () => fe
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(4056),
      Re = je(39888),
      ne = je(39906),
      Ye = je(1412),
      re = je(39885),
      oe = je(39898),
      Ke = je(1515);

    function ie(ee) {
      let {
        achievementKey: Qe,
        unlockedAt: je
      } = ee;
      const {
        t: le,
        selectedLanguage: Me
      } = (0, Ye.F)(), ne = (0, ae.j)(Qe), ie = Re.d.getDefinition(Qe);
      if (!ne || !ie) return null;
      const Ae = null === je ? ie.title : `${ie.title}\n${le("achievements:unlockedOn",{date:(0,oe.d)(Me.code,je)})}`;
      return (0, Ke.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Ae,
        children: (0, Ke.jsx)(re.d, {
          scope: ne.scope,
          id: ne.name,
          locked: !1
        })
      })
    }

    function Ae(ee) {
      var Qe;
      let {
        unlock: je,
        onPick: le
      } = ee;
      const {
        t: Me
      } = (0, Ye.F)(), ae = null === je.achKey ? null : Re.d.getDefinition(je.achKey);
      if (null !== je.achKey && !ae) return null;
      const ne = null !== je.achKey ? (0, Ke.jsx)(ie, {
        achievementKey: je.achKey,
        unlockedAt: je.achUnlockedAt
      }) : (0, Ke.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Me("achievements:secretTitle"),
        children: (0, Ke.jsx)(we, {
          scope: je.achScope
        })
      });
      return le ? (0, Ke.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (Qe = null === ae || void 0 === ae ? void 0 : ae.title) && void 0 !== Qe ? Qe : Me("achievements:secretTitle"),
        onClick: le,
        children: ne
      }) : ne
    }

    function we(ee) {
      let {
        scope: Qe
      } = ee;
      return (0, Ke.jsx)(re.d, {
        scope: Qe,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function fe(ee) {
      return Re.d.getKnownKeys(ee)
    }

    function Ne(ee) {
      let {
        showcase: Qe,
        compact: je = !1,
        showsEmptySlots: le = !1,
        onPick: ae
      } = ee;
      const Ye = fe(Qe);
      return (0, Ke.jsx)("div", {
        className: Me()("AchievementShowcaseBanner", {
          Compact: je
        }),
        children: Array.from({
          length: le ? ne.f : Ye.length
        }, ((ee, Qe) => {
          const le = Qe < Ye.length ? Ye[Qe] : null,
            ne = null === le ? null : Re.d.getDefinition(le),
            re = (0, Ke.jsxs)(Ke.Fragment, {
              children: [null !== le && (0, Ke.jsx)(ie, {
                achievementKey: le,
                unlockedAt: null
              }), !je && ne && (0, Ke.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: ne.title
              })]
            });
          return ae && null !== le && ne ? (0, Ke.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": ne.title,
            onClick: () => {
              ae(le)
            },
            children: re
          }, le) : (0, Ke.jsx)("div", {
            className: Me()("AchievementShowcaseSlot", {
              Empty: null === ne
            }),
            children: re
          }, null !== le && void 0 !== le ? le : `empty${Qe}`)
        }))
      })
    }
  },
  39869: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      ProfileCardAchievements: () => ie,
      default: () => Ke
    });
    je(39875);
    var le = je(39922),
      Me = je(1412),
      ae = je(1676),
      Re = je(39883),
      ne = je(39898),
      Ye = je(39909),
      re = je(39916),
      oe = je(1515);

    function Ke(ee) {
      let {
        player: Qe
      } = ee;
      const je = (0, Ye.h)((0, Ye.c)(Qe));
      return "loaded" === je.status && null !== je.response.achView && (0, re.l)(je.response.achView, !1) ? (0, oe.jsx)(ie, {
        view: je.response.achView
      }) : null
    }

    function ie(ee) {
      var Qe;
      let {
        view: je
      } = ee;
      const {
        t: Ye,
        selectedLanguage: re
      } = (0, Me.F)();
      if (!le.c && 0 === je.achShowcase.length) return null;
      const Ke = (0, le.h)(null !== (Qe = je.achXp) && void 0 !== Qe ? Qe : 0);
      return (0, oe.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [le.c && (0, oe.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, ne.S)(Ye, re.code, Ke),
          style: {
            color: (0, le.f)(Ke.level)
          },
          children: [(0, oe.jsx)(ae.e, {
            name: "trophy"
          }), Ye("achievements:accountLevel", {
            level: Ke.level.toLocaleString(re.code)
          })]
        }), (0, oe.jsx)(Re.d, {
          showcase: je.achShowcase,
          compact: !0
        })]
      })
    }
  },
  39916: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ie,
      f: () => Ye,
      g: () => Ke,
      h: () => re,
      k: () => Re,
      l: () => ne
    });
    var le = je(39888),
      Me = je(4058),
      ae = je(4056);

    function Re(ee) {
      return ee.achRecent.length > 0 || ee.achSets.some((ee => ee.achUnlocked > 0))
    }

    function ne(ee, Qe) {
      var je;
      return Qe || (null !== (je = ee.achXp) && void 0 !== je ? je : 0) > 0 || Re(ee)
    }

    function Ye(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : le.d;
      const je = [],
        Re = [];
      let ne = 0;
      for (const le of ee) {
        const ee = Qe.getDefinition(le);
        ee && (Qe.isClaimableIn(le, []) ? (je.push(le), ne += (0, Me._)(ee)) : Re.push((0, ae.j)(le).scope))
      }
      if (0 === je.length && 0 === Re.length) return null;
      const Ye = new Set(Re);
      return {
        keys: je,
        xp: ne,
        inGames: Re.length,
        inGameScope: 1 === Ye.size ? [...Ye][0] : null
      }
    }

    function re(ee) {
      return ee.achSets.filter((ee => ee.achScope !== Me.cb && ee.achUnlocked > 0)).sort(((ee, Qe) => Qe.achUnlocked - ee.achUnlocked || Qe.achUnlocked / Qe.achTotal - ee.achUnlocked / ee.achTotal))
    }
    const oe = 4;

    function Ke(ee) {
      return ee > oe + 1 ? oe : ee
    }

    function ie(ee) {
      return ee.achRecent.filter((Qe => null === Qe.achKey || !ee.achShowcase.includes(Qe.achKey)))
    }
  },
  37218: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => le
    });
    const le = 10
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);