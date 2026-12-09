export const id = 193;
export const ids = [193, 254];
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
  55243: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      PlayerProfileAchievements: () => Ge,
      default: () => he
    });
    je(39875);
    var le = je(69),
      Me = je(39922),
      ae = je(1412),
      Re = je(45458),
      ne = je(45466),
      Ye = je(45460),
      re = je(1638),
      oe = je(45373),
      Ke = je(45379),
      ie = je(39909),
      Ae = je(1515);

    function we(ee) {
      let {
        player: Qe,
        own: je,
        openOnKey: le
      } = ee;
      const Me = (0, ie.h)({
        ...(0, ie.c)(Qe),
        achAll: !0
      });
      return (0, Ae.jsx)(fe, {
        name: Qe.name,
        state: Me,
        own: je,
        openOnKey: le
      })
    }

    function fe(ee) {
      let {
        name: Qe,
        state: je,
        own: le = null,
        openOnKey: Me = null
      } = ee;
      const {
        t: ne
      } = (0, ae.F)(), re = (0, oe.e)(), ie = "loaded" === je.status ? je.response : null, we = (0, Ye.f)(ie, le), {
        snapshot: fe
      } = we, Ne = {
        claims: we.claims,
        saveShowcase: we.saveShowcase,
        rarities: re,
        friends: null
      };
      return (0, Ae.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, Ae.jsxs)("div", {
          className: "PlayerAchievementsCabinetHeader",
          children: [(0, Ae.jsx)("span", {
            className: "PlayerAchievementsCabinetTitle",
            children: ne("achievements:playerAchievements", {
              name: Qe
            })
          }), fe && (0, Ae.jsx)(Re.d, {
            level: fe.level
          })]
        }), "loading" === je.status && (0, Ae.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === je.status || ie && !fe) && (0, Ae.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: ne("achievements:loadFailed")
        }), fe && (0, Ae.jsx)(Ke.b, {
          snapshot: fe,
          context: Ne,
          openOnKey: Me
        })]
      })
    }
    var Ne = je(45424),
      Pe = je(39883),
      me = je(39898),
      pe = je(39916),
      ce = je(1768),
      ve = je(45395);

    function Se(ee) {
      let {
        claim: Qe,
        onClaim: je
      } = ee;
      const {
        t: le,
        selectedLanguage: Me
      } = (0, ae.F)(), Re = Me.code, ne = (0, ve.e)(Qe.keys.join()), Ye = Qe.keys.length, re = Ye > 0, oe = (0, me.R)(le, Re, Qe.xp);
      let Ke = null;
      if (Qe.inGames > 0) {
        const ee = {
          count: Qe.inGames.toLocaleString(Re)
        };
        Ke = null === Qe.inGameScope ? le(re ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", ee) : le(re ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...ee,
          game: (0, me.v)(le, Qe.inGameScope)
        })
      }
      return (0, Ae.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [Ye > 0 && (0, Ae.jsx)(ce.t, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: ne.claiming,
          onClick: () => {
            ne.send((() => je(Qe.keys)))
          },
          children: [1 === Ye ? le("achievements:profileClaimOne") : le("achievements:profileClaimMany", {
            count: Ye.toLocaleString(Re)
          }), ...null === oe ? [] : [oe]].join(" \xb7 ")
        }), ne.failed && (0, Ae.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: le("achievements:claimFailed")
        }), null !== Ke && (0, Ae.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: Ke
        })]
      })
    }

    function he(ee) {
      let {
        player: Qe,
        isOwnProfile: je
      } = ee;
      const le = (0, ie.h)((0, ie.c)(Qe));
      return (0, Ae.jsx)(Ge, {
        state: le,
        isOwnProfile: je,
        onClaim: ne.b,
        onSeeAll: ee => {
          ! function(ee, Qe) {
            let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            re.NotificationProvider.showCustomPopup({
              body: (0, Ae.jsx)(we, {
                player: ee,
                own: Qe,
                openOnKey: je
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(Qe, je ? Ye.b : null, ee)
        }
      })
    }

    function Ge(ee) {
      var Qe;
      let {
        state: je,
        isOwnProfile: le,
        onClaim: Me,
        onSeeAll: Re
      } = ee;
      const {
        t: ne
      } = (0, ae.F)(), Ye = "loaded" === je.status ? je.response.achView : void 0;
      if (null === Ye || Ye && !(0, pe.l)(Ye, le)) return null;
      const re = "loaded" === je.status && le ? je.response.achOwnClaimable : null;
      return (0, Ae.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, Ae.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: ne("achievements:tab")
        }), "loading" === je.status && (0, Ae.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === je.status && (0, Ae.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: ne("achievements:loadFailed")
        }), Ye && ((null !== (Qe = Ye.achXp) && void 0 !== Qe ? Qe : 0) > 0 || (0, pe.k)(Ye) ? (0, Ae.jsx)(Fe, {
          view: Ye,
          isOwnProfile: le,
          claim: re && (0, pe.f)(re),
          onClaim: Me,
          onSeeAll: Re
        }) : (0, Ae.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: ne("achievements:noRecordYet")
        }))]
      })
    }

    function Fe(ee) {
      var Qe;
      let {
        view: je,
        isOwnProfile: ne,
        claim: Ye,
        onClaim: re,
        onSeeAll: oe
      } = ee;
      const {
        t: Ke,
        selectedLanguage: ie
      } = (0, ae.F)(), [we, fe] = (0, le.useState)(!1), ce = (0, Pe.j)(je.achShowcase), ve = (0, pe.h)(je), he = (0, pe.g)(ve.length), Ge = (0, pe.d)(je);
      return (0, Ae.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [Me.c && (0, Ae.jsx)(Re.d, {
          level: (0, Me.h)(null !== (Qe = je.achXp) && void 0 !== Qe ? Qe : 0),
          totalXp: ne ? je.achXp : void 0
        }), Ye && (0, Ae.jsx)(Se, {
          claim: Ye,
          onClaim: re
        }), (ce.length > 0 || ne) && (0, Ae.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, Ae.jsx)(Pe.d, {
            showcase: ce,
            showsEmptySlots: ne,
            onPick: oe
          }), ne && 0 === ce.length && (0, Ae.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: Ke("achievements:showcaseHint")
          })]
        }), ve.length > 0 && (0, Ae.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (we ? ve : ve.slice(0, he)).map((ee => (0, Ae.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, Ae.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, me.v)(Ke, ee.achScope)
            }), (0, Ae.jsx)(Ne.b, {
              value: ee.achUnlocked,
              target: ee.achTotal,
              compact: !0
            })]
          }, ee.achScope)))
        }), he < ve.length && (0, Ae.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": we,
          onClick: () => {
            fe(!we)
          },
          children: we ? Ke("achievements:showLess") : Ke("achievements:moreGames", {
            count: (ve.length - he).toLocaleString(ie.code)
          })
        }), Ge.length > 0 && (0, Ae.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, Ae.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: Ke("achievements:latest")
          }), Ge.map(((ee, Qe) => {
            var je;
            return (0, Ae.jsx)(Pe.h, {
              unlock: ee,
              onPick: () => {
                oe(ee.achKey)
              }
            }, null !== (je = ee.achKey) && void 0 !== je ? je : `secret${Qe}`)
          }))]
        }), (0, Ae.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            oe(null)
          },
          children: Ke("achievements:seeAll")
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
  11222: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne,
      e: () => Ye
    });
    var le = je(20),
      Me = je(1624),
      ae = je(117);
    const Re = {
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

    function ne() {
      return (0, ae.isMobile)() && "function" === typeof navigator.vibrate
    }
    const Ye = new class {
      constructor(ee) {
        this.deps = ee, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ee, Qe) {
        var je;
        if (!this.deps.enabled()) return;
        const le = Re[ee],
          Me = null !== Qe && void 0 !== Qe ? Qe : le.pattern;
        if (null === Me) return void console.warn("No vibration pattern for", ee);
        const ae = this.deps.now();
        ae - this.lastAnyAt < 40 && le.priority < this.playingPriority || ae - (null !== (je = this.lastAt.get(ee)) && void 0 !== je ? je : -1 / 0) < le.minGapMs || ae < this.playingUntil && le.priority < this.playingPriority || (this.lastAt.set(ee, ae), this.lastAnyAt = ae, this.playingUntil = ae + Me.reduce(((ee, Qe) => ee + Qe), 0), this.playingPriority = le.priority, this.deps.vibrate(Me))
      }
    }({
      vibrate: ee => {
        navigator.vibrate([...ee])
      },
      now: () => performance.now(),
      enabled: () => ne() && le.d.get("isTouchScreen") && le.d.get("clientEscMenuOptions").vibration && !(0, Me.h)()
    })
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