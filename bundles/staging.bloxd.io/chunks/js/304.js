export const id = 304;
export const ids = [303, 304];
export const modules = {
  41610: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ue,
      g: () => Le,
      i: () => he
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(4450),
      Ye = Ne(38434),
      te = Ne(41616),
      le = Ne(1535),
      se = Ne(38421),
      Qe = Ne(41614),
      xe = Ne(1411);

    function Re(ee) {
      let {
        achievementKey: Pe,
        unlockedAt: Ne
      } = ee;
      const {
        t: Me,
        selectedLanguage: qe
      } = (0, le.D)(), te = (0, ye.j)(Pe), Re = Ye.c.getDefinition(Pe);
      if (!te || !Re) return null;
      const Le = null === Ne ? Re.title : `${Re.title}\n${Me("achievements:unlockedOn",{date:(0,Qe.d)(qe.code,Ne)})}`;
      return (0, xe.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Le,
        children: (0, xe.jsx)(se.e, {
          scope: te.scope,
          id: te.name,
          locked: !1
        })
      })
    }

    function Le(ee) {
      var Pe;
      let {
        unlock: Ne,
        onPick: Me
      } = ee;
      const {
        t: qe
      } = (0, le.D)(), ye = null === Ne.achKey ? null : Ye.c.getDefinition(Ne.achKey);
      if (null !== Ne.achKey && !ye) return null;
      const te = null !== Ne.achKey ? (0, xe.jsx)(Re, {
        achievementKey: Ne.achKey,
        unlockedAt: Ne.achUnlockedAt
      }) : (0, xe.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: qe("achievements:secretTitle"),
        children: (0, xe.jsx)(me, {
          scope: Ne.achScope
        })
      });
      return Me ? (0, xe.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (Pe = null === ye || void 0 === ye ? void 0 : ye.title) && void 0 !== Pe ? Pe : qe("achievements:secretTitle"),
        onClick: Me,
        children: te
      }) : te
    }

    function me(ee) {
      let {
        scope: Pe
      } = ee;
      return (0, xe.jsx)(se.e, {
        scope: Pe,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function he(ee) {
      return Ye.c.getKnownKeys(ee)
    }

    function ue(ee) {
      let {
        showcase: Pe,
        compact: Ne = !1,
        showsEmptySlots: Me = !1,
        onPick: ye
      } = ee;
      const le = he(Pe);
      return (0, xe.jsx)("div", {
        className: qe()("AchievementShowcaseBanner", {
          Compact: Ne
        }),
        children: Array.from({
          length: Me ? te.d : le.length
        }, ((ee, Pe) => {
          const Me = Pe < le.length ? le[Pe] : null,
            te = null === Me ? null : Ye.c.getDefinition(Me),
            se = (0, xe.jsxs)(xe.Fragment, {
              children: [null !== Me && (0, xe.jsx)(Re, {
                achievementKey: Me,
                unlockedAt: null
              }), !Ne && te && (0, xe.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: te.title
              })]
            });
          return ye && null !== Me && te ? (0, xe.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": te.title,
            onClick: () => {
              ye(Me)
            },
            children: se
          }, Me) : (0, xe.jsx)("div", {
            className: qe()("AchievementShowcaseSlot", {
              Empty: null === te
            }),
            children: se
          }, null !== Me && void 0 !== Me ? Me : `empty${Pe}`)
        }))
      })
    }
  },
  41594: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      ProfileCardAchievements: () => Re,
      default: () => xe
    });
    Ne(41603);
    var Me = Ne(41202),
      qe = Ne(1535),
      ye = Ne(1874),
      Ye = Ne(41610),
      te = Ne(41614),
      le = Ne(41622),
      se = Ne(41629),
      Qe = Ne(1411);

    function xe(ee) {
      let {
        player: Pe
      } = ee;
      const Ne = (0, le.h)((0, le.c)(Pe));
      return "loaded" === Ne.status && null !== Ne.response.achView && (0, se.q)(Ne.response.achView, !1) ? (0, Qe.jsx)(Re, {
        view: Ne.response.achView
      }) : null
    }

    function Re(ee) {
      var Pe;
      let {
        view: Ne
      } = ee;
      const {
        t: le,
        selectedLanguage: se
      } = (0, qe.D)();
      if (!Me.d && 0 === Ne.achShowcase.length) return null;
      const xe = (0, Me.n)(null !== (Pe = Ne.achXp) && void 0 !== Pe ? Pe : 0);
      return (0, Qe.jsxs)("div", {
        className: "ProfileCardAchievements",
        children: [Me.d && (0, Qe.jsxs)("span", {
          className: "ProfileCardAchievementsLevel SmallTextBold",
          title: (0, te.Q)(le, se.code, xe),
          style: {
            color: (0, Me.k)(xe.level)
          },
          children: [(0, Qe.jsx)(ye.b, {
            name: "trophy"
          }), le("achievements:accountLevel", {
            level: xe.level.toLocaleString(se.code)
          })]
        }), (0, Qe.jsx)(Ye.d, {
          showcase: Ne.achShowcase,
          compact: !0
        })]
      })
    }
  },
  41622: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Fe,
      g: () => he,
      h: () => Se
    });
    var Me = Ne(64),
      qe = Ne(2261),
      ye = Ne.n(qe),
      Ye = Ne(742),
      te = Ne(755),
      le = Ne(2429),
      se = Ne(2006),
      Qe = Ne(2281),
      xe = Ne(2275),
      Re = Ne(1458);
    const Le = new(ye())({
        ttl: 6e4,
        max: 100
      }),
      me = new Set;

    function he() {
      Le.clear();
      for (const ee of me) ee()
    }

    function ue(ee) {
      var Pe, Ne, Me;
      return `${null!==(Pe=ee.playerUrlId)&&void 0!==Pe?Pe:""}|${null!==(Ne=ee.playerLowerCaseName)&&void 0!==Ne?Ne:""}|${null!==(Me=ee.achScope)&&void 0!==Me?Me:""}|${!0===ee.achAll}`
    }
    const He = new Set([420, 435]),
      Xe = new WeakSet;
    const de = 1500;

    function Ve(ee, Pe) {
      const Ne = ue(Pe),
        Me = Le.get(Ne);
      if ((null === Me || void 0 === Me ? void 0 : Me.userContext) === ee) return Me.response;
      const qe = async function(ee, Pe) {
        try {
          return await ee()
        } catch (Me) {
          var Ne;
          if (!(Me instanceof Ye.b) || 429 !== Me.httpCode) throw Me;
          if (await (0, te.E)((0, Qe.k)(Math.max(de, null !== (Ne = Me.retryAfterMs) && void 0 !== Ne ? Ne : 0))), !Pe()) throw Xe.add(Me), Me;
          return ee()
        }
      }((() => se.c.makeSocialApiRequest("/social/get-player-achievements", ee, Pe)), (() => {
        var ee;
        return (null === (ee = Le.get(Ne)) || void 0 === ee ? void 0 : ee.response) === qe
      })).then((ee => function(ee) {
        var Pe, Ne;
        return null === ee.achView ? ee : {
          ...ee,
          achReleasedScopes: null !== (Pe = ee.achReleasedScopes) && void 0 !== Pe ? Pe : [],
          achOwnAll: null !== (Ne = ee.achOwnAll) && void 0 !== Ne ? Ne : null
        }
      }(ee)));
      return Le.set(Ne, {
        userContext: ee,
        response: qe
      }), qe.catch((ee => {
        var Pe;
        ! function(ee) {
          ee instanceof Ye.b && He.has(ee.httpCode) || ee instanceof Error && Xe.has(ee) || (0, le.reportClientError)("uncaught", ee, `achievements_${(0,xe.h)(ee)}`)
        }(ee), (null === (Pe = Le.get(Ne)) || void 0 === Pe ? void 0 : Pe.response) === qe && Le.delete(Ne)
      })), qe
    }

    function Fe(ee) {
      return ee.urlId ? {
        playerUrlId: ee.urlId
      } : {
        playerLowerCaseName: ee.name.toLowerCase()
      }
    }

    function Se(ee) {
      const {
        userContext: Pe,
        isUserContextUpdating: Ne
      } = (0, Re.d)(), qe = null === ee || void 0 === ee ? void 0 : ee.playerUrlId, ye = null === ee || void 0 === ee ? void 0 : ee.playerLowerCaseName, Ye = null === ee || void 0 === ee ? void 0 : ee.achScope, te = null === ee || void 0 === ee ? void 0 : ee.achAll, le = ee && ue(ee), [se, Qe] = (0, Me.useState)({
        key: null,
        userContext: null,
        state: {
          status: "loading"
        }
      }), [xe, Le] = (0, Me.useState)(0);
      return (0, Me.useEffect)((() => {
        const ee = () => {
          Le((ee => ee + 1))
        };
        return me.add(ee), () => {
          me.delete(ee)
        }
      }), []), (0, Me.useEffect)((() => {
        if (null === le || Ne) return;
        let ee = !0;
        return Qe((ee => ee.key === le && ee.userContext === Pe && "loaded" === ee.state.status ? ee : {
          key: le,
          userContext: Pe,
          state: {
            status: "loading"
          }
        })), Ve(Pe, {
          playerUrlId: qe,
          playerLowerCaseName: ye,
          achScope: Ye,
          achAll: te
        }).then((Ne => {
          ee && Qe({
            key: le,
            userContext: Pe,
            state: {
              status: "loaded",
              response: Ne
            }
          })
        })).catch((Ne => {
          console.error("Failed to load player achievements", Ne), ee && Qe({
            key: le,
            userContext: Pe,
            state: {
              status: "failed"
            }
          })
        })), () => {
          ee = !1
        }
      }), [le, Ne, Pe, xe]), se.key === le ? se.state : {
        status: "loading"
      }
    }
  },
  41629: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Re,
      d: () => le,
      h: () => xe,
      l: () => se,
      o: () => Ye,
      q: () => te
    });
    var Me = Ne(38434),
      qe = Ne(4456),
      ye = Ne(4450);

    function Ye(ee) {
      return ee.achRecent.length > 0 || ee.achSets.some((ee => ee.achUnlocked > 0))
    }

    function te(ee, Pe) {
      var Ne;
      return Pe || (null !== (Ne = ee.achXp) && void 0 !== Ne ? Ne : 0) > 0 || Ye(ee)
    }

    function le(ee, Pe) {
      let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Me.c;
      const Ye = [],
        te = [];
      let le = 0;
      for (const Me of ee) {
        const ee = Ne.getDefinition(Me);
        ee && Ne.givesClaimAt(Me, Pe) && (Ne.isClaimableIn(Me, []) ? (Ye.push(Me), le += (0, qe.jb)(ee)) : te.push((0, ye.j)(Me).scope))
      }
      if (0 === Ye.length && 0 === te.length) return null;
      const se = new Set(te);
      return {
        keys: Ye,
        xp: le,
        inGames: te.length,
        inGameScope: 1 === se.size ? [...se][0] : null
      }
    }

    function se(ee) {
      return ee.achSets.filter((ee => ee.achScope !== qe.ob && ee.achUnlocked > 0)).sort(((ee, Pe) => Pe.achUnlocked - ee.achUnlocked || Pe.achUnlocked / Pe.achTotal - ee.achUnlocked / ee.achTotal))
    }
    const Qe = 4;

    function xe(ee) {
      return ee > Qe + 1 ? Qe : ee
    }

    function Re(ee) {
      return ee.achRecent.filter((Pe => null === Pe.achKey || !ee.achShowcase.includes(Pe.achKey)))
    }
  },
  41202: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => qe,
      g: () => he,
      k: () => me,
      n: () => xe
    });
    var Me = Ne(39051);
    const qe = !1,
      ye = 12e3,
      Ye = 101,
      te = Me.c,
      le = (() => {
        const ee = (ye / 1e3) ** (1 / (Ye - 2)),
          Pe = 1e3 / te,
          Ne = [0, 0];
        for (let Me = 2; Me <= Ye; Me++) Ne.push(Ne[Me - 1] + Math.round(Pe * ee ** (Me - 2)) * te);
        return Ne
      })();

    function se(ee) {
      return ee < Ye ? le[ee + 1] - le[ee] : ye
    }

    function Qe(ee) {
      return ee <= Ye ? le[Math.max(ee, 1)] : le[Ye] + (ee - Ye) * ye
    }

    function xe(ee) {
      let Pe;
      if (ee >= le[Ye]) Pe = Ye + Math.floor((ee - le[Ye]) / ye);
      else
        for (Pe = 1; le[Pe + 1] <= ee;) Pe++;
      return {
        level: Pe,
        xpIntoLevel: ee - Qe(Pe),
        xpForNextLevel: se(Pe)
      }
    }
    const Re = [
        ["plain", 1],
        ["bronze", 10],
        ["silver", 20],
        ["gold", 30],
        ["diamond", 40],
        ["emerald", 60],
        ["amethyst", 80],
        ["ruby", 100]
      ],
      Le = {
        plain: "#959eab",
        bronze: "#e3965a",
        silver: "#aac6ea",
        gold: "#f5d142",
        diamond: "#66e6f5",
        emerald: "#5fe08a",
        amethyst: "#c79bff",
        ruby: "#ff6b81"
      };

    function me(ee) {
      return Le[function(ee) {
        var Pe;
        return (null !== (Pe = Re.findLast((Pe => {
          let [, Ne] = Pe;
          return ee >= Ne
        }))) && void 0 !== Pe ? Pe : Re[0])[0]
      }(ee)]
    }
    const he = "trophy"
  },
  41616: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => le,
      d: () => te,
      f: () => Re,
      i: () => se,
      m: () => Le
    });
    var Me = Ne(141),
      qe = Ne(4450),
      ye = Ne(4456),
      Ye = Ne(4442);
    const te = 3,
      le = 64,
      se = 20,
      Qe = 64,
      xe = 1;
    new Set(["unlocks", "claims", "counters", "modesPlayed", "showcase", "showcaseChosenAt", "creatorGames", "seeds", "companions", "announcedOutOfGame", "schema"]), new Set(["equippedTitle", "levelRewardsClaimed", "playXpRate", "pinned"]);

    function Re() {
      return {
        unlocks: (0, Me.k)(),
        claims: (0, Me.k)(),
        counters: (0, Me.k)(),
        modesPlayed: [],
        showcase: [],
        showcaseChosenAt: 0,
        creatorGames: [],
        seeds: (0, Me.k)(),
        companions: (0, Me.k)(),
        announcedOutOfGame: [],
        schema: xe,
        unknownFields: (0, Me.k)()
      }
    }

    function Le(ee) {
      const Pe = new Set(ee.filter((ee => {
          var Pe;
          return "string" === typeof ee && (null === (Pe = (0, qe.j)(ee)) || void 0 === Pe ? void 0 : Pe.scope) === ye.ob
        }))),
        Ne = Ye.g.filter((ee => Pe.has(ee)));
      return [...new Set([...Ne, ...Pe])].slice(0, Qe)
    }
  },
  39051: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Me
    });
    const Me = 10
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);