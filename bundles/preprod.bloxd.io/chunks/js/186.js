export const id = 186;
export const ids = [186, 279];
export const modules = {
  41048: (pp, op, gp) => {
    gp.d(op, {
      d: () => ip,
      f: () => jp,
      j: () => Cp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(4400),
      Op = gp(41060),
      Dp = gp(41080),
      ap = gp(1521),
      Bp = gp(41056),
      Ip = gp(41077),
      lp = gp(1620);

    function bp(pp) {
      let {
        achievementKey: op,
        unlockedAt: gp
      } = pp;
      const {
        t: Zp,
        selectedLanguage: Tp
      } = (0, ap.D)(), Dp = (0, zp.o)(op), bp = Op.f.getDefinition(op);
      if (!Dp || !bp) return null;
      const jp = null === gp ? bp.title : `${bp.title}\n${Zp("achievements:unlockedOn",{date:(0,Ip.d)(Tp.code,gp)})}`;
      return (0, lp.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: jp,
        children: (0, lp.jsx)(Bp.b, {
          scope: Dp.scope,
          id: Dp.name,
          locked: !1
        })
      })
    }

    function jp(pp) {
      var op;
      let {
        unlock: gp,
        onPick: Zp
      } = pp;
      const {
        t: Tp
      } = (0, ap.D)(), zp = null === gp.achKey ? null : Op.f.getDefinition(gp.achKey);
      if (null !== gp.achKey && !zp) return null;
      const Dp = null !== gp.achKey ? (0, lp.jsx)(bp, {
        achievementKey: gp.achKey,
        unlockedAt: gp.achUnlockedAt
      }) : (0, lp.jsx)("span", {
        className: "UnlockedAchievementIcon",
        title: Tp("achievements:secretTitle"),
        children: (0, lp.jsx)(qp, {
          scope: gp.achScope
        })
      });
      return Zp ? (0, lp.jsx)("button", {
        type: "button",
        className: "RecentAchievementButton",
        "aria-label": null !== (op = null === zp || void 0 === zp ? void 0 : zp.title) && void 0 !== op ? op : Tp("achievements:secretTitle"),
        onClick: Zp,
        children: Dp
      }) : Dp
    }

    function qp(pp) {
      let {
        scope: op
      } = pp;
      return (0, lp.jsx)(Bp.b, {
        scope: op,
        id: "",
        locked: !1,
        hidden: !0
      })
    }

    function Cp(pp) {
      return Op.f.getKnownKeys(pp)
    }

    function ip(pp) {
      let {
        showcase: op,
        compact: gp = !1,
        showsEmptySlots: Zp = !1,
        onPick: zp
      } = pp;
      const ap = Cp(op);
      return (0, lp.jsx)("div", {
        className: Tp()("AchievementShowcaseBanner", {
          Compact: gp
        }),
        children: Array.from({
          length: Zp ? Dp.h : ap.length
        }, ((pp, op) => {
          const Zp = op < ap.length ? ap[op] : null,
            Dp = null === Zp ? null : Op.f.getDefinition(Zp),
            Bp = (0, lp.jsxs)(lp.Fragment, {
              children: [null !== Zp && (0, lp.jsx)(bp, {
                achievementKey: Zp,
                unlockedAt: null
              }), !gp && Dp && (0, lp.jsx)("span", {
                className: "AchievementShowcaseSlotTitle",
                children: Dp.title
              })]
            });
          return zp && null !== Zp && Dp ? (0, lp.jsx)("button", {
            type: "button",
            className: "AchievementShowcaseSlot Pickable",
            "aria-label": Dp.title,
            onClick: () => {
              zp(Zp)
            },
            children: Bp
          }, Zp) : (0, lp.jsx)("div", {
            className: Tp()("AchievementShowcaseSlot", {
              Empty: null === Dp
            }),
            children: Bp
          }, null !== Zp && void 0 !== Zp ? Zp : `empty${op}`)
        }))
      })
    }
  },
  54522: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      PlayerProfileAchievements: () => Rp,
      default: () => Sp
    });
    gp(54530), gp(41039);
    var Zp = gp(64),
      Tp = gp(41099),
      zp = gp(1521),
      Op = gp(43423),
      Dp = gp(43435),
      ap = gp(43430),
      Bp = (gp(54539), gp(1840)),
      Ip = gp(43322),
      lp = gp(43326),
      bp = gp(1655),
      jp = gp(41085),
      qp = gp(1620);

    function Cp(pp) {
      let {
        player: op,
        own: gp,
        openOnKey: Zp
      } = pp;
      const Tp = (0, jp.i)({
        ...(0, jp.b)(op),
        achAll: !0
      });
      return (0, qp.jsx)(ip, {
        name: op.name,
        state: Tp,
        own: gp,
        openOnKey: Zp
      })
    }

    function ip(pp) {
      let {
        name: op,
        state: gp,
        own: Zp = null,
        openOnKey: Tp = null
      } = pp;
      const {
        t: Dp
      } = (0, zp.D)(), Bp = (0, Ip.e)(), jp = "loaded" === gp.status ? gp.response : null, Cp = (0, ap.g)(jp, Zp), {
        snapshot: ip
      } = Cp, Up = {
        claims: Cp.claims,
        saveShowcase: Cp.saveShowcase,
        rarities: Bp,
        friends: null
      };
      return (0, qp.jsxs)("div", {
        className: "PlayerAchievementsCabinet",
        children: [(0, qp.jsx)(bp.b, {
          children: Dp("achievements:playerAchievements", {
            name: op
          })
        }), ip && (0, qp.jsx)("div", {
          className: "PlayerAchievementsCabinetLevel",
          children: (0, qp.jsx)(Op.e, {
            level: ip.level
          })
        }), "loading" === gp.status && (0, qp.jsx)("div", {
          className: "PlayerAchievementsCabinetLoading"
        }), ("failed" === gp.status || jp && !ip) && (0, qp.jsx)("div", {
          className: "PlayerAchievementsCabinetNote",
          children: Dp("achievements:loadFailed")
        }), ip && (0, qp.jsx)(lp.b, {
          snapshot: ip,
          context: Up,
          openOnKey: Tp,
          tabsInMenuBar: !1
        })]
      })
    }
    var Up = gp(43388),
      rp = gp(41048),
      dp = gp(41077),
      Vp = gp(41094),
      vp = gp(54548);

    function Sp(pp) {
      let {
        player: op,
        isOwnProfile: gp
      } = pp;
      const Zp = (0, jp.i)((0, jp.b)(op));
      return (0, qp.jsx)(Rp, {
        state: Zp,
        isOwnProfile: gp,
        onClaim: Dp.c,
        onSeeAll: pp => {
          ! function(pp, op) {
            let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
            Bp.NotificationProvider.showCustomPopup({
              body: (0, qp.jsx)(Cp, {
                player: pp,
                own: op,
                openOnKey: gp
              }),
              middleScreenPopupClassName: "PlayerAchievementsCabinetPopup"
            })
          }(op, gp ? ap.c : null, pp)
        }
      })
    }

    function Rp(pp) {
      var op;
      let {
        state: gp,
        isOwnProfile: Zp,
        onClaim: Tp,
        onSeeAll: Op
      } = pp;
      const {
        t: Dp
      } = (0, zp.D)(), ap = "loaded" === gp.status ? gp.response.achView : void 0;
      if (null === ap || ap && !(0, Vp.o)(ap, Zp)) return null;
      const Bp = "loaded" === gp.status && Zp ? gp.response.achOwnClaimable : null;
      return (0, qp.jsxs)("section", {
        className: "PlayerProfileAchievements",
        children: [(0, qp.jsx)("h2", {
          className: "PlayerProfileAchievementsTitle SmallTextBold",
          children: Dp("achievements:tab")
        }), "loading" === gp.status && (0, qp.jsx)("div", {
          className: "PlayerProfileAchievementsLoading"
        }), "failed" === gp.status && (0, qp.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: Dp("achievements:loadFailed")
        }), ap && ((null !== (op = ap.achXp) && void 0 !== op ? op : 0) > 0 || (0, Vp.n)(ap) ? (0, qp.jsx)(Fp, {
          view: ap,
          isOwnProfile: Zp,
          claim: Bp && (0, Vp.f)(Bp),
          onClaim: Tp,
          onSeeAll: Op
        }) : (0, qp.jsx)("div", {
          className: "PlayerProfileAchievementsNote",
          children: Dp("achievements:noRecordYet")
        }))]
      })
    }

    function Fp(pp) {
      var op;
      let {
        view: gp,
        isOwnProfile: Dp,
        claim: ap,
        onClaim: Bp,
        onSeeAll: Ip
      } = pp;
      const {
        t: lp,
        selectedLanguage: bp
      } = (0, zp.D)(), [jp, Cp] = (0, Zp.useState)(!1), ip = (0, rp.j)(gp.achShowcase), Sp = (0, Vp.k)(gp), Rp = (0, Vp.j)(Sp.length), Fp = (0, Vp.c)(gp);
      return (0, qp.jsxs)("div", {
        className: "PlayerProfileAchievementsBody",
        children: [Tp.c && (0, qp.jsx)(Op.e, {
          level: (0, Tp.g)(null !== (op = gp.achXp) && void 0 !== op ? op : 0),
          totalXp: Dp ? gp.achXp : void 0
        }), ap && (0, qp.jsx)(vp.b, {
          claim: ap,
          onClaim: Bp
        }), (ip.length > 0 || Dp) && (0, qp.jsxs)("div", {
          className: "PlayerProfileAchievementsPennant",
          children: [(0, qp.jsx)(rp.d, {
            showcase: ip,
            showsEmptySlots: Dp,
            onPick: Ip
          }), Dp && 0 === ip.length && (0, qp.jsx)("div", {
            className: "PlayerProfileAchievementsNote",
            children: lp("achievements:showcaseHint")
          })]
        }), Sp.length > 0 && (0, qp.jsx)("div", {
          className: "PlayerProfileAchievementsSets",
          children: (jp ? Sp : Sp.slice(0, Rp)).map((pp => (0, qp.jsxs)("div", {
            className: "PlayerProfileAchievementsSet",
            children: [(0, qp.jsx)("span", {
              className: "PlayerProfileAchievementsSetName",
              children: (0, dp.v)(lp, pp.achScope)
            }), (0, qp.jsx)(Up.c, {
              value: pp.achUnlocked,
              target: pp.achTotal,
              compact: !0
            })]
          }, pp.achScope)))
        }), Rp < Sp.length && (0, qp.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsMore",
          "aria-expanded": jp,
          onClick: () => {
            Cp(!jp)
          },
          children: jp ? lp("achievements:showLess") : lp("achievements:moreGames", {
            count: (Sp.length - Rp).toLocaleString(bp.code)
          })
        }), Fp.length > 0 && (0, qp.jsxs)("div", {
          className: "PlayerProfileAchievementsRecent",
          children: [(0, qp.jsx)("span", {
            className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
            children: lp("achievements:latest")
          }), Fp.map(((pp, op) => {
            var gp;
            return (0, qp.jsx)(rp.f, {
              unlock: pp,
              onPick: () => {
                Ip(pp.achKey)
              }
            }, null !== (gp = pp.achKey) && void 0 !== gp ? gp : `secret${op}`)
          }))]
        }), (0, qp.jsx)("button", {
          type: "button",
          className: "PlayerProfileAchievementsSeeAll",
          onClick: () => {
            Ip(null)
          },
          children: lp("achievements:seeAll")
        })]
      })
    }
  },
  54548: (pp, op, gp) => {
    gp.d(op, {
      b: () => ap
    });
    var Zp = gp(1521),
      Tp = gp(1954),
      zp = gp(43348),
      Op = gp(41077),
      Dp = gp(1620);

    function ap(pp) {
      let {
        claim: op,
        onClaim: gp
      } = pp;
      const {
        t: ap,
        selectedLanguage: Bp
      } = (0, Zp.D)(), Ip = Bp.code, lp = (0, zp.h)(op.keys.join()), bp = op.keys.length, jp = bp > 0, qp = (0, Op.L)(ap, Ip, op.xp);
      let Cp = null;
      if (op.inGames > 0) {
        const pp = {
          count: op.inGames.toLocaleString(Ip)
        };
        Cp = null === op.inGameScope ? ap(jp ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", pp) : ap(jp ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
          ...pp,
          game: (0, Op.v)(ap, op.inGameScope)
        })
      }
      return (0, Dp.jsxs)("div", {
        className: "PlayerProfileAchievementsClaim",
        children: [bp > 0 && (0, Dp.jsx)(Tp.m, {
          className: "PlayerProfileAchievementsClaimButton",
          disabled: lp.claiming,
          onClick: () => {
            lp.send((() => gp(op.keys)))
          },
          children: [1 === bp ? ap("achievements:profileClaimOne") : ap("achievements:profileClaimMany", {
            count: bp.toLocaleString(Ip)
          }), ...null === qp ? [] : [qp]].join(" \xb7 ")
        }), lp.failed && (0, Dp.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: ap("achievements:claimFailed")
        }), null !== Cp && (0, Dp.jsx)("span", {
          className: "PlayerProfileAchievementsNote",
          children: Cp
        })]
      })
    }
  },
  41094: (pp, op, gp) => {
    gp.d(op, {
      c: () => bp,
      f: () => ap,
      j: () => lp,
      k: () => Bp,
      n: () => Op,
      o: () => Dp
    });
    var Zp = gp(41060),
      Tp = gp(4406),
      zp = gp(4400);

    function Op(pp) {
      return pp.achRecent.length > 0 || pp.achSets.some((pp => pp.achUnlocked > 0))
    }

    function Dp(pp, op) {
      var gp;
      return op || (null !== (gp = pp.achXp) && void 0 !== gp ? gp : 0) > 0 || Op(pp)
    }

    function ap(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zp.f;
      const gp = [],
        Op = [];
      let Dp = 0;
      for (const Zp of pp) {
        const pp = op.getDefinition(Zp);
        pp && (op.isClaimableIn(Zp, []) ? (gp.push(Zp), Dp += (0, Tp.fb)(pp)) : Op.push((0, zp.o)(Zp).scope))
      }
      if (0 === gp.length && 0 === Op.length) return null;
      const ap = new Set(Op);
      return {
        keys: gp,
        xp: Dp,
        inGames: Op.length,
        inGameScope: 1 === ap.size ? [...ap][0] : null
      }
    }

    function Bp(pp) {
      return pp.achSets.filter((pp => pp.achScope !== Tp.kb && pp.achUnlocked > 0)).sort(((pp, op) => op.achUnlocked - pp.achUnlocked || op.achUnlocked / op.achTotal - pp.achUnlocked / pp.achTotal))
    }
    const Ip = 4;

    function lp(pp) {
      return pp > Ip + 1 ? Ip : pp
    }

    function bp(pp) {
      return pp.achRecent.filter((op => null === op.achKey || !pp.achShowcase.includes(op.achKey)))
    }
  },
  37855: (pp, op, gp) => {
    gp.d(op, {
      b: () => Up
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(64),
      Op = gp(79),
      Dp = gp(37864),
      ap = gp(37845),
      Bp = gp(9364),
      Ip = gp(5319),
      lp = gp(4904),
      bp = gp(1432),
      jp = gp(37868),
      qp = gp(1205),
      Cp = gp(37874),
      ip = gp(1620);

    function Up(pp) {
      let {
        tabs: op,
        value: gp,
        onChange: Zp,
        ariaLabel: Up,
        reselectable: rp,
        rowRef: dp,
        swipeable: Vp = !1,
        dropdown: vp = !1
      } = pp;
      const Sp = (0, zp.useRef)(null),
        Rp = null !== dp && void 0 !== dp ? dp : Sp,
        {
          tabs: Fp,
          body: Ap
        } = (0, zp.useContext)(ap.l);
      (0, Bp.h)(Ap, Vp && null !== Fp, (pp => {
        const Tp = op.findIndex((pp => pp.value === gp)),
          zp = op[Tp + pp];
        void 0 !== zp && Zp(zp.value)
      }));
      const yp = (0, qp.p)(bp.g) || vp;
      if ((0, jp.e)(Rp, {
          attached: null !== Fp
        }), (0, zp.useLayoutEffect)((() => {
          const pp = Rp.current,
            op = null === pp || void 0 === pp ? void 0 : pp.querySelector(".SegmentedToggleOptionSelected");
          pp && op && (0, Cp.d)(pp, op, "x")
        }), [gp, Fp, Rp, yp]), null === Fp) return null;
      const sp = op.map((pp => ({
        value: pp.value,
        label: (0, ip.jsxs)("span", {
          className: "MenuBarTab",
          "data-menu-tab": pp.value,
          children: [(0, ip.jsx)(Dp.c, {
            icon: pp.icon
          }), (0, ip.jsx)("span", {
            className: "MenuBarTabLabel",
            children: pp.label
          })]
        }),
        ariaLabel: pp.label
      })));
      return (0, Op.createPortal)((0, ip.jsxs)("div", {
        ref: Rp,
        className: Tp()({
          MenuBarTabsDropdown: yp,
          MenuBarTabs: !yp
        }),
        children: [yp && (0, ip.jsx)(Ip.d, {
          options: sp,
          value: gp,
          menuClassName: "MenuBarTabsDropdownMenu",
          keyboard: !0,
          onChange: pp => {
            Zp(pp.value)
          }
        }), !yp && (0, ip.jsx)(lp.d, {
          options: sp,
          value: gp,
          padTabs: "2",
          ariaLabel: Up,
          reselectable: rp,
          onChange: Zp
        })]
      }), Fp)
    }
  },
  37868: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp
    });
    var Zp = gp(64);

    function Tp(pp) {
      let {
        attached: op = !0,
        onWheel: gp
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const Tp = (0, Zp.useRef)(gp);
      Tp.current = gp, (0, Zp.useEffect)((() => {
        if (!op) return;
        const gp = pp.current;

        function Zp(pp) {
          var op;
          null === (op = Tp.current) || void 0 === op || op.call(Tp), Math.abs(pp.deltaY) <= Math.abs(pp.deltaX) || gp.scrollWidth <= gp.clientWidth || (pp.preventDefault(), gp.scrollLeft += pp.deltaY)
        }
        return gp.addEventListener("wheel", Zp, {
          passive: !1
        }), () => {
          gp.removeEventListener("wheel", Zp)
        }
      }), [pp, op])
    }
  },
  37845: (pp, op, gp) => {
    gp.d(op, {
      c: () => Dp,
      f: () => Op,
      j: () => ap,
      l: () => zp,
      m: () => Ip,
      o: () => Bp
    });
    var Zp = gp(64),
      Tp = gp(79);
    const zp = (0, Zp.createContext)({
        page: null,
        tabs: null,
        body: {
          current: null
        }
      }),
      Op = (0, Zp.createContext)((() => {
        console.warn("useMenuBarPlayer outside EverythingMenu")
      })),
      Dp = (0, Zp.createContext)((() => {
        console.warn("useMenuBarHidden outside EverythingMenu")
      }));

    function ap(pp) {
      let {
        children: op
      } = pp;
      const gp = (0, Zp.useContext)(zp).page;
      return null === gp ? null : (0, Tp.createPortal)(op, gp)
    }

    function Bp(pp) {
      lp((0, Zp.useContext)(Op), pp)
    }

    function Ip(pp) {
      lp((0, Zp.useContext)(Dp), pp)
    }

    function lp(pp, op) {
      (0, Zp.useLayoutEffect)((() => {
        if (op) return pp((pp => pp + 1)), () => {
          pp((pp => pp - 1))
        }
      }), [op, pp])
    }
  },
  37864: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp
    });
    var Zp = gp(1875),
      Tp = gp(1620);

    function zp(pp) {
      let {
        icon: op
      } = pp;
      return "string" === typeof op ? (0, Tp.jsx)(Zp.e, {
        name: op
      }) : (0, Tp.jsx)(op, {})
    }
  },
  9364: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      h: () => lp
    });
    var Zp = gp(64);
    const Tp = "data-tab-swipe-ignore",
      zp = {
        [Tp]: ""
      },
      Op = 60,
      Dp = 2.5,
      ap = 700,
      Bp = 24,
      Ip = `input, textarea, select, [contenteditable], [${Tp}]`;

    function lp(pp, op, gp) {
      const Tp = (0, Zp.useRef)(gp);
      Tp.current = gp, (0, Zp.useEffect)((() => {
        const gp = pp.current;
        if (!op || null === gp) return;
        let Zp = null;
        const zp = pp => {
            Zp = null;
            const op = pp.touches[0];
            1 !== pp.touches.length || !(pp.target instanceof Element) || op.clientX < Bp || op.clientX > window.innerWidth - Bp || null !== pp.target.closest(Ip) || (Zp = {
              x: op.clientX,
              y: op.clientY,
              time: pp.timeStamp,
              target: pp.target
            })
          },
          lp = pp => {
            const op = Zp;
            if (Zp = null, null === op || pp.touches.length > 0 || pp.timeStamp - op.time > ap) return;
            const zp = pp.changedTouches[0],
              Bp = zp.clientX - op.x,
              Ip = zp.clientY - op.y;
            Math.abs(Bp) >= Op && Math.abs(Bp) >= Dp * Math.abs(Ip) && ! function(pp, op) {
              for (let gp = pp; null !== gp && gp !== op; gp = gp.parentElement)
                if (gp.scrollWidth > gp.clientWidth + 1) {
                  const pp = getComputedStyle(gp).overflowX;
                  if ("auto" === pp || "scroll" === pp) return !0
                } return !1
            }(op.target, gp) && Tp.current(Bp < 0 ? 1 : -1)
          },
          bp = () => {
            Zp = null
          };
        return gp.addEventListener("touchstart", zp, {
          passive: !0
        }), gp.addEventListener("touchend", lp, {
          passive: !0
        }), gp.addEventListener("touchcancel", bp, {
          passive: !0
        }), () => {
          gp.removeEventListener("touchstart", zp), gp.removeEventListener("touchend", lp), gp.removeEventListener("touchcancel", bp)
        }
      }), [pp, op])
    }
  },
  11882: (pp, op, gp) => {
    gp.d(op, {
      b: () => Dp,
      c: () => ap
    });
    var Zp = gp(18),
      Tp = gp(1817),
      zp = gp(106);
    const Op = {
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

    function Dp() {
      return (0, zp.isMobile)() && "function" === typeof navigator.vibrate
    }
    const ap = new class {
      constructor(pp) {
        this.deps = pp, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
      }
      play(pp, op) {
        var gp;
        if (!this.deps.enabled()) return;
        const Zp = Op[pp],
          Tp = null !== op && void 0 !== op ? op : Zp.pattern;
        if (null === Tp) return void console.warn("No vibration pattern for", pp);
        const zp = this.deps.now();
        zp - this.lastAnyAt < 40 && Zp.priority < this.playingPriority || zp - (null !== (gp = this.lastAt.get(pp)) && void 0 !== gp ? gp : -1 / 0) < Zp.minGapMs || zp < this.playingUntil && Zp.priority < this.playingPriority || (this.lastAt.set(pp, zp), this.lastAnyAt = zp, this.playingUntil = zp + Tp.reduce(((pp, op) => pp + op), 0), this.playingPriority = Zp.priority, this.deps.vibrate(Tp))
      }
    }({
      vibrate: pp => {
        navigator.vibrate([...pp])
      },
      now: () => performance.now(),
      enabled: () => Dp() && Zp.b.get("isTouchScreen") && Zp.b.get("clientEscMenuOptions").vibration && !(0, Tp.f)()
    })
  },
  37874: (pp, op, gp) => {
    function Zp(pp, op, gp) {
      "x" === gp ? pp.scrollLeft = Math.min(op.offsetLeft, Math.max(pp.scrollLeft, op.offsetLeft + op.offsetWidth - pp.clientWidth)) : pp.scrollTop = Math.min(op.offsetTop, Math.max(pp.scrollTop, op.offsetTop + op.offsetHeight - pp.clientHeight))
    }
    gp.d(op, {
      d: () => Zp
    })
  },
  38460: (pp, op, gp) => {
    gp.d(op, {
      c: () => Zp
    });
    const Zp = 10
  },
  54539: () => {},
  54530: () => {}
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);