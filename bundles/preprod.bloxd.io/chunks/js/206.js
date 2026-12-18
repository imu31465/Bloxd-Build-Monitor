export const id = 206;
export const ids = [206, 303];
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
  54997: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      PlayerProfileAchievements: () => ze,
      default: () => Ke
    });
    Ne(41603);
    var Me = Ne(64),
      qe = Ne(41202),
      ye = Ne(1535),
      Ye = Ne(44554),
      te = Ne(44563),
      le = Ne(44556),
      se = Ne(1834),
      Qe = Ne(44133),
      xe = Ne(44519),
      Re = Ne(1658),
      Le = Ne(41622),
      me = Ne(1411);

    function he(ee) {
      let {
        player: Pe,
        own: Ne,
        openOnKey: Me
      } = ee;
      const qe = (0, Le.h)({
        ...(0, Le.c)(Pe),
        achAll: !0
      });
      return (0, me.jsx)(ue, {
        name: Pe.name,
        state: qe,
        own: Ne,
        openOnKey: Me
      })
    }

    function ue(ee) {
      let {
        name: Pe,
        state: Ne,
        own: Me = null,
        openOnKey: qe = null
      } = ee;
      const {
        t: te
      } = (0, ye.D)(), se = (0, Qe.b)(), Le = "loaded" === Ne.status ? Ne.response : null, he = (0, le.h)(Le, Me), {
        snapshot: ue
      } = he, He = {
        claims: he.claims,
        saveShowcase: he.saveShowcase,
        rarities: se,
        friends: null
      };
      return (0, me.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, me.jsx)(Re.b, {
          children: te("achievements:playerAchievements", {
            name: Pe
          })
        }), ue && (0, me.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, me.jsx)(Ye.c, {
            level: ue.level
          })
        }), "loading" === Ne.status && (0, me.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === Ne.status || Le && !ue) && (0, me.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: te("achievements:loadFailed")
        }), ue && (0, me.jsx)(xe.b, {
          snapshot: ue,
          context: He,
          openOnKey: qe,
          tabsInMenuBar: !1
        })]
      })
    }
    var He = Ne(44157),
      Xe = Ne(41610),
      de = Ne(41614),
      Ve = Ne(44565),
      Fe = Ne(41629),
      Se = Ne(1974),
      Ze = Ne(44527);

    function je(ee) {
      let {
        claim: Pe,
        onClaim: Ne
      } = ee;
      const {
        t: Me,
        selectedLanguage: qe
      } = (0, ye.D)(), Ye = qe.code, te = (0, Ze.i)(Pe.keys.join()), le = Pe.keys.length, se = le > 0, Qe = (0, de.O)(Me, Ye, Pe.xp);
      let xe = null;
      if (Pe.inGames > 0) {
        const ee = {
          count: Pe.inGames.toLocaleString(Ye)
        };
        xe = null === Pe.inGameScope ? Me(se ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", ee) : Me(se ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...ee,
          game: (0, de.w)(Me, Pe.inGameScope)
        })
      }
      return (0, me.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [le > 0 && (0, me.jsx)(Se.m, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: te.claiming,
          onClick: () => {
            te.send((() => Ne(Pe.keys)))
          },
          children: [1 === le ? Me("achievements:profileClaimOne") : Me("achievements:profileClaimMany", {
            count: le.toLocaleString(Ye)
          }), ...null === Qe ? [] : [Qe]].join(" \xb7 ")
        }), te.failed && (0, me.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: Me("achievements:claimFailed")
        }), null !== xe && (0, me.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: xe
        })]
      })
    }

    function Ke(ee) {
      let {
        player: Pe,
        isOwnProfile: Ne
      } = ee;
      const Me = (0, Le.h)((0, Le.c)(Pe));
      return (0, me.jsx)(ze, {
        state: Me,
        isOwnProfile: Ne,
        onClaim: te.c,
        onSeeAll: ee => {
          ! function(ee, Pe) {
            let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            se.NotificationProvider.showCustomPopup({
              body: (0, me.jsx)(he, {
                player: ee,
                own: Pe,
                openOnKey: Ne
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(Pe, Ne ? le.e : null, ee)
        }
      })
    }

    function ze(ee) {
      var Pe;
      let {
        state: Ne,
        isOwnProfile: Me,
        onClaim: qe,
        onSeeAll: Ye
      } = ee;
      const {
        t: te
      } = (0, ye.D)(), le = (0, Ve.c)(), se = "loaded" === Ne.status ? Ne.response.achView : void 0;
      if (null === se || se && !(0, Fe.q)(se, Me)) return null;
      const Qe = "loaded" === Ne.status && Me ? Ne.response.achOwnClaimable : null;
      return (0, me.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, me.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: te("achievements:tab")
        }), "loading" === Ne.status && (0, me.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === Ne.status && (0, me.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: te("achievements:loadFailed")
        }), se && ((null !== (Pe = se.achXp) && void 0 !== Pe ? Pe : 0) > 0 || (0, Fe.o)(se) ? (0, me.jsx)(We, {
          view: se,
          isOwnProfile: Me,
          claim: Qe && (0, Fe.d)(Qe, le),
          onClaim: qe,
          onSeeAll: Ye
        }) : (0, me.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: te("achievements:noRecordYet")
        }))]
      })
    }

    function We(ee) {
      var Pe;
      let {
        view: Ne,
        isOwnProfile: te,
        claim: le,
        onClaim: se,
        onSeeAll: Qe
      } = ee;
      const {
        t: xe,
        selectedLanguage: Re
      } = (0, ye.D)(), [Le, he] = (0, Me.useState)(!1), ue = (0, Xe.i)(Ne.achShowcase), Ve = (0, Fe.l)(Ne), Se = (0, Fe.h)(Ve.length), Ze = (0, Fe.c)(Ne);
      return (0, me.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [qe.d && (0, me.jsx)(Ye.c, {
          level: (0, qe.n)(null !== (Pe = Ne.achXp) && void 0 !== Pe ? Pe : 0),
          totalXp: te ? Ne.achXp : void 0
        }), le && (0, me.jsx)(je, {
          claim: le,
          onClaim: se
        }), (ue.length > 0 || te) && (0, me.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, me.jsx)(Xe.d, {
            showcase: ue,
            showsEmptySlots: te,
            onPick: Qe
          }), te && 0 === ue.length && (0, me.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: xe("achievements:showcaseHint")
          })]
        }), Ve.length > 0 && (0, me.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (Le ? Ve : Ve.slice(0, Se)).map((ee => (0, me.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, me.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, de.w)(xe, ee.achScope)
            }), (0, me.jsx)(He.b, {
              value: ee.achUnlocked,
              target: ee.achTotal,
              compact: !0
            })]
          }, ee.achScope)))
        }), Se < Ve.length && (0, me.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": Le,
          onClick: () => {
            he(!Le)
          },
          children: Le ? xe("achievements:showLess") : xe("achievements:moreGames", {
            count: (Ve.length - Se).toLocaleString(Re.code)
          })
        }), Ze.length > 0 && (0, me.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, me.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: xe("achievements:latest")
          }), Ze.map(((ee, Pe) => {
            var Ne;
            return (0, me.jsx)(Xe.g, {
              unlock: ee,
              onPick: () => {
                Qe(ee.achKey)
              }
            }, null !== (Ne = ee.achKey) && void 0 !== Ne ? Ne : `secret${Pe}`)
          }))]
        }), (0, me.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            Qe(null)
          },
          children: xe("achievements:seeAll")
        })]
      })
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
  38682: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => He
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(64),
      Ye = Ne(80),
      te = Ne(38687),
      le = Ne(38667),
      se = Ne(10322),
      Qe = Ne(5255),
      xe = Ne(5060),
      Re = Ne(1449),
      Le = Ne(38695),
      me = Ne(1159),
      he = Ne(5260),
      ue = Ne(1411);

    function He(ee) {
      let {
        tabs: Pe,
        value: Ne,
        onChange: Me,
        ariaLabel: He,
        reselectable: Xe,
        rowRef: de,
        swipeable: Ve = !1,
        dropdown: Fe = !1
      } = ee;
      const Se = (0, ye.useRef)(null),
        Ze = null !== de && void 0 !== de ? de : Se,
        {
          tabs: je,
          body: Ke,
          pageTabs: ze
        } = (0, ye.useContext)(le.j);
      (0, se.d)(Ke, Ve && null !== je, (ee => {
        const qe = Pe.findIndex((ee => ee.value === Ne)),
          ye = Pe[qe + ee];
        void 0 !== ye && Me(ye.value)
      }));
      const We = (0, me.l)(Re.m) || Fe || ze,
        ke = ze && Pe.length < 2;
      if ((0, Le.d)(Ze, {
          attached: null !== je && !ke
        }), (0, ye.useLayoutEffect)((() => {
          const ee = Ze.current,
            Pe = null === ee || void 0 === ee ? void 0 : ee.querySelector(".SegmentedToggleOptionSelected");
          ee && Pe && (0, he.b)(ee, Pe, "x")
        }), [Ne, je, Ze, We]), null === je || ke) return null;
      const De = Pe.map((ee => ({
        value: ee.value,
        label: (0, ue.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": ee.value,
          children: [(0, ue.jsx)("span", {
            className: "MenuBarTabIcon",
            children: (0, ue.jsx)(te.e, {
              icon: ee.icon
            })
          }), (0, ue.jsx)("span", {
            className: "MenuBarTabLabel",
            children: ee.label
          })]
        }),
        ariaLabel: ee.label
      })));
      return (0, Ye.createPortal)((0, ue.jsxs)("div", {
        ref: Ze,
        className: qe()({
          MenuBarTabsDropdown: We,
          MenuBarTabs: !We
        }),
        children: [We && (0, ue.jsx)(Qe.d, {
          options: De,
          value: Ne,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: ee => {
            Me(ee.value)
          }
        }), !We && (0, ue.jsx)(xe.d, {
          options: De,
          value: Ne,
          padTabs: "2",
          ariaLabel: He,
          reselectable: Xe,
          onChange: Me
        })]
      }), je)
    }
  },
  38695: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => qe
    });
    var Me = Ne(64);

    function qe(ee) {
      let {
        attached: Pe = !0,
        onWheel: Ne
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const qe = (0, Me.useRef)(Ne);
      qe.current = Ne, (0, Me.useEffect)((() => {
        if (!Pe) return;
        const Ne = ee.current;

        function Me(ee) {
          var Pe;
          null === (Pe = qe.current) || void 0 === Pe || Pe.call(qe), Math.abs(ee.deltaY) <= Math.abs(ee.deltaX) || Ne.scrollWidth <= Ne.clientWidth || (ee.preventDefault(), Ne.scrollLeft += ee.deltaY)
        }
        return Ne.addEventListener("wheel", Me, {
          passive: !1
        }), () => {
          Ne.removeEventListener("wheel", Me)
        }
      }), [ee, Pe])
    }
  },
  38667: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      h: () => te,
      j: () => ye,
      l: () => le
    });
    var Me = Ne(64),
      qe = Ne(80);
    const ye = (0, Me.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        },
        pageTabs: !1
      }),
      Ye = (0, Me.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function te(ee) {
      let {
        children: Pe
      } = ee;
      const Ne = (0, Me.useContext)(ye).page;
      return null === Ne ? null : (0, qe.createPortal)(Pe, Ne)
    }

    function le(ee) {
      const Pe = (0, Me.useContext)(Ye);
      (0, Me.useLayoutEffect)((() => {
        if (ee) return Pe((ee => ee + 1)), () => {
          Pe((ee => ee - 1))
        }
      }), [ee, Pe])
    }
  },
  38687: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => ye
    });
    var Me = Ne(1874),
      qe = Ne(1411);

    function ye(ee) {
      let {
        icon: Pe
      } = ee;
      return "string" === typeof Pe ? (0, qe.jsx)(Me.b, {
        name: Pe
      }) : (0, qe.jsx)(Pe, {})
    }
  },
  10322: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye,
      d: () => xe
    });
    var Me = Ne(64);
    const qe = "data-tab-swipe-ignore",
      ye = {
        [qe]: ""
      },
      Ye = 60,
      te = 2.5,
      le = 700,
      se = 24,
      Qe = `input, textarea, select, [contenteditable], [${qe}]`;

    function xe(ee, Pe, Ne) {
      const qe = (0, Me.useRef)(Ne);
      qe.current = Ne, (0, Me.useEffect)((() => {
        const Ne = ee.current;
        if (!Pe || null === Ne) return;
        let Me = null;
        const ye = ee => {
            Me = null;
            const Pe = ee.touches[0];
            1 !== ee.touches.length || !(ee.target instanceof Element) || Pe.clientX < se || Pe.clientX > window.innerWidth - se || null !== ee.target.closest(Qe) || (Me = {
              x: Pe.clientX,
              y: Pe.clientY,
              time: ee.timeStamp,
              target: ee.target
            })
          },
          xe = ee => {
            const Pe = Me;
            if (Me = null, null === Pe || ee.touches.length > 0 || ee.timeStamp - Pe.time > le) return;
            const ye = ee.changedTouches[0],
              se = ye.clientX - Pe.x,
              Qe = ye.clientY - Pe.y;
            Math.abs(se) >= Ye && Math.abs(se) >= te * Math.abs(Qe) && ! function(ee, Pe) {
              for (let Ne = ee; null !== Ne && Ne !== Pe; Ne = Ne.parentElement)
                if (Ne.scrollWidth > Ne.clientWidth + 1) {
                  const ee = getComputedStyle(Ne).overflowX;
                  if ("auto" === ee || "scroll" === ee) return !0
                } return !1
            }(Pe.target, Ne) && qe.current(se < 0 ? 1 : -1)
          },
          Re = () => {
            Me = null
          };
        return Ne.addEventListener("touchstart", ye, {
          passive: !0
        }), Ne.addEventListener("touchend", xe, {
          passive: !0
        }), Ne.addEventListener("touchcancel", Re, {
          passive: !0
        }), () => {
          Ne.removeEventListener("touchstart", ye), Ne.removeEventListener("touchend", xe), Ne.removeEventListener("touchcancel", Re)
        }
      }), [ee, Pe])
    }
  },
  12887: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => te,
      e: () => le
    });
    var Me = Ne(23),
      qe = Ne(1818),
      ye = Ne(99);
    const Ye = {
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

    function te() {
      return (0, ye.isMobile)() && "function" === typeof navigator.vibrate
    }
    const le = new class {
      constructor(ee) {
        this.deps = ee, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(ee, Pe) {
        var Ne;
        if (!this.deps.enabled()) return;
        const Me = Ye[ee],
          qe = null !== Pe && void 0 !== Pe ? Pe : Me.pattern;
        if (null === qe) return void console.warn("No vibration pattern for", ee);
        const ye = this.deps.now();
        ye - this.lastAnyAt < 40 && Me.priority < this.playingPriority || ye - (null !== (Ne = this.lastAt.get(ee)) && void 0 !== Ne ? Ne : -1 / 0) < Me.minGapMs || ye < this.playingUntil && Me.priority < this.playingPriority || (this.lastAt.set(ee, ye), this.lastAnyAt = ye, this.playingUntil = ye + qe.reduce(((ee, Pe) => ee + Pe), 0), this.playingPriority = Me.priority, this.deps.vibrate(qe))
      }
    }({
      vibrate: ee => {
        navigator.vibrate([...ee])
      },
      now: () => performance.now(),
      enabled: () => te() && Me.d.get("isTouchScreen") && Me.d.get("clientEscMenuOptions").vibration && !(0, qe.f)()
    })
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