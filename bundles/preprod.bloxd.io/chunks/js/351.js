export const id = 351;
export const ids = [351];
export const modules = {
  44755: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      LobbyManageView: () => mD
    });
    var kD = FD(66),
      sD = FD(1902),
      UD = FD(42447),
      xD = FD(4173),
      dD = FD(4177),
      uD = FD(42306),
      pD = FD(1319),
      zD = FD.n(pD),
      jD = FD(1447),
      tD = FD(38795),
      eD = FD(1788),
      yD = FD(1875),
      hD = FD(44760),
      rD = FD(44768),
      GD = FD(44781),
      BD = FD(44790),
      LD = FD(44794),
      SD = FD(38277),
      fD = FD(38275),
      nD = FD(5340),
      qD = FD(1349);

    function ID(DD) {
      let {
        sectionRef: JD,
        held: FD,
        heading: kD,
        children: sD
      } = DD;
      return (0, qD.jsxs)("section", {
        ref: JD,
        className: "ScrollSection",
        "data-pad-initial-area": FD || void 0,
        children: [kD && (0, qD.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": FD || void 0,
          "data-pad-unavailable": FD || void 0,
          children: (0, qD.jsx)(nD.e, {
            label: kD
          })
        }), sD]
      })
    }
    var cD = FD(44609);
    const CD = {
        players: {
          icon: "user-group",
          title: "lobbyManage:players"
        },
        joining: {
          icon: "door-open",
          title: "lobbyManage:joining"
        },
        rules: {
          icon: "list",
          title: "lobbyManage:rules"
        },
        leaderboard: {
          icon: "trophy",
          title: "lobbyManage:leaderboard"
        }
      },
      ZD = 5,
      VD = (0, kD.memo)((function(DD) {
        let {
          page: JD,
          manage: FD,
          leaderboard: sD,
          focusRequest: UD,
          onFocused: xD,
          ruleRowsShown: dD
        } = DD;
        return "leaderboard" === JD ? (0, qD.jsx)(kD.Suspense, {
          fallback: (0, qD.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, qD.jsx)(yD.c, {})
          }),
          children: sD
        }) : "joining" === JD ? (0, qD.jsx)(GD.d, {
          manage: FD
        }) : "rules" === JD ? (0, qD.jsx)(BD.d, {
          manage: FD,
          rowsShown: dD
        }) : (0, qD.jsx)(rD.e, {
          manage: FD,
          focusRequest: UD,
          onFocused: xD
        })
      }));

    function bD(DD) {
      let {
        page: JD
      } = DD;
      const {
        t: FD
      } = (0, jD.I)(), kD = CD[JD];
      return (0, qD.jsxs)(qD.Fragment, {
        children: [(0, qD.jsx)(eD.e, {
          name: kD.icon
        }), " ", FD(kD.title)]
      })
    }

    function TD(DD) {
      var JD;
      const {
        t: FD
      } = (0, jD.I)(), {
        pages: UD,
        landing: xD
      } = DD, dD = (0, kD.useRef)(null), uD = (0, kD.useRef)(null), pD = (0, kD.useRef)(null), [eD] = (0, kD.useState)(null !== (JD = null === xD || void 0 === xD ? void 0 : xD.page) && void 0 !== JD ? JD : null), yD = null !== eD && UD.includes(eD) ? [eD, ...UD.filter((DD => DD !== eD))] : UD, [rD] = (0, kD.useState)((() => {
        const JD = (0, LD.b)((0, LD.d)(DD.manage.state.rules, (DD => DD.value)));
        return Math.max(1, Math.ceil(JD.length / ZD))
      })), GD = yD.flatMap((DD => "rules" === DD ? Array(rD).fill(DD) : [DD])), BD = (0, hD.e)(1, GD.length), nD = GD.slice(0, BD), TD = new Set(nD), iD = BD < GD.length, mD = iD ? nD.filter((DD => "rules" === DD)).length * ZD : 1 / 0, KD = (0, kD.useRef)(DD.focusRequest);
      KD.current = DD.focusRequest;
      const ED = (0, cD.b)({
          pages: UD,
          bodyRef: dD,
          innerRef: uD,
          tabsRef: pD,
          mountedCount: BD,
          lastMounted: iD ? GD[BD - 1] : null,
          placeFocused: DD => {
            const JD = document.activeElement,
              FD = KD.current,
              kD = null === FD ? null : DD.querySelector(`[data-lobby-manage-row="${CSS.escape(FD.name)}"]`);
            return !!(JD instanceof HTMLElement && null !== kD && void 0 !== kD && kD.contains(JD)) && (JD.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        YD = DD => {
          (0, sD.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: DD
          }), ED.jumpTo(DD)
        };
      (0, kD.useLayoutEffect)((() => {
        null !== xD && UD.includes(xD.page) && YD(xD.page)
      }), [null === xD || void 0 === xD ? void 0 : xD.seq]);
      const {
        onFocused: MD
      } = DD, {
        placeHeld: ND
      } = ED, aD = (0, kD.useCallback)((DD => {
        ND(), MD(DD)
      }), [MD]);
      return (0, qD.jsx)(fD.e, {
        children: (0, qD.jsxs)("div", {
          ref: dD,
          className: "LobbyManage",
          ...ED.scrollerProps,
          children: [UD.length > 1 && (0, qD.jsx)(SD.b, {
            tabs: UD.map((DD => ({
              value: DD,
              icon: CD[DD].icon,
              label: FD(CD[DD].title)
            }))),
            value: ED.lit,
            ariaLabel: FD("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: YD,
            rowRef: pD
          }), (0, qD.jsx)(tD.b, {}), (0, qD.jsx)("div", {
            ref: uD,
            className: zD()("ScrollSections", {
              Staging: iD
            }),
            children: UD.filter((DD => TD.has(DD))).map((JD => (0, qD.jsx)(ID, {
              sectionRef: ED.sectionRef(JD),
              held: JD === ED.held,
              heading: UD.length > 1 && (0, qD.jsx)(bD, {
                page: JD
              }),
              children: (0, qD.jsx)(VD, {
                page: JD,
                manage: DD.manage,
                leaderboard: DD.leaderboard,
                focusRequest: DD.focusRequest,
                onFocused: aD,
                ruleRowsShown: "rules" === JD ? mD : 1 / 0
              })
            }, JD)))
          })]
        })
      })
    }

    function iD(DD) {
      return void 0 === (null === DD || void 0 === DD ? void 0 : DD.page) ? null : {
        page: DD.page,
        seq: DD.seq
      }
    }

    function mD(DD) {
      let {
        leaderboard: JD
      } = DD;
      const FD = (0, uD.e)(),
        pD = (0, dD.f)((0, UD.c)()),
        zD = (0, xD.l)(),
        [jD, tD] = (0, kD.useState)((() => iD(zD))),
        [eD, yD] = (0, kD.useState)(null);
      return (0, kD.useEffect)((() => {
        null === zD && (0, sD.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, kD.useEffect)((() => {
        null !== zD && (tD((DD => (null === DD || void 0 === DD ? void 0 : DD.seq) === zD.seq ? DD : iD(zD))), void 0 !== zD.focusName && "players" === zD.page ? yD({
          name: zD.focusName,
          seq: zD.seq
        }) : (0, xD.i)(zD.seq))
      }), [null === zD || void 0 === zD ? void 0 : zD.seq]), null === FD ? null : (0, qD.jsx)(TD, {
        pages: (0, dD.e)(FD.state, pD),
        manage: FD,
        leaderboard: JD,
        focusRequest: eD,
        onFocused: xD.i,
        landing: jD
      })
    }
  },
  44609: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => sD
    });
    var kD = FD(66);

    function sD(DD) {
      let {
        pages: JD,
        bodyRef: FD,
        innerRef: sD,
        tabsRef: UD,
        mountedCount: xD,
        lastMounted: dD,
        placeFocused: uD
      } = DD;
      const pD = (0, kD.useRef)(new Map),
        [zD, jD] = (0, kD.useState)(null),
        tD = (0, kD.useRef)(zD),
        eD = (0, kD.useRef)(0),
        [yD, hD] = (0, kD.useState)(JD[0]),
        rD = null !== zD && void 0 !== zD ? zD : JD.includes(yD) ? yD : JD[0],
        GD = (0, kD.useRef)(uD);
      GD.current = uD;
      const BD = DD => {
          tD.current = DD, jD(DD)
        },
        LD = DD => {
          var JD;
          const kD = FD.current,
            sD = pD.current.get(DD);
          void 0 !== sD && (!0 !== (null === (JD = GD.current) || void 0 === JD ? void 0 : JD.call(GD, sD)) && (null === sD.previousElementSibling ? kD.scrollTop = 0 : sD.scrollIntoView({
            block: "start"
          })), eD.current = kD.scrollTop)
        },
        SD = () => {
          null !== tD.current && LD(tD.current)
        },
        fD = () => {
          const DD = FD.current,
            kD = DD.getBoundingClientRect().top,
            sD = JD.map((DD => {
              var JD, FD;
              return (null !== (JD = null === (FD = pD.current.get(DD)) || void 0 === FD ? void 0 : FD.getBoundingClientRect().top) && void 0 !== JD ? JD : 1 / 0) - kD
            })),
            UD = null === dD && DD.scrollTop + DD.clientHeight >= DD.scrollHeight - 1;
          hD(JD[function(DD, JD) {
            if (JD) return DD.length - 1;
            const FD = DD.findLastIndex((DD => DD <= 1));
            return Math.max(0, FD)
          }(sD, UD)])
        },
        nD = () => {
          null !== tD.current && (BD(null), fD())
        };
      (0, kD.useLayoutEffect)((() => {
        null === tD.current || JD.includes(tD.current) || nD()
      })), (0, kD.useLayoutEffect)((() => {
        const DD = tD.current;
        null !== DD && (null === dD || JD.indexOf(dD) < JD.indexOf(DD)) && LD(DD)
      }), [xD]), (0, kD.useEffect)((() => {
        const DD = new ResizeObserver(SD);
        return DD.observe(FD.current), DD.observe(sD.current), () => {
          DD.disconnect()
        }
      }), []);
      const qD = (0, kD.useRef)(new Map);
      return {
        lit: rD,
        held: zD,
        jumpTo: DD => {
          BD(DD), LD(DD)
        },
        placeHeld: SD,
        sectionRef: DD => {
          let JD = qD.current.get(DD);
          return void 0 === JD && (JD = JD => {
            JD ? pD.current.set(DD, JD) : pD.current.delete(DD)
          }, qD.current.set(DD, JD)), JD
        },
        scrollerProps: {
          onScroll: () => {
            null === tD.current ? fD() : Math.abs(FD.current.scrollTop - eD.current) > 1 && nD()
          },
          onClick: DD => {
            var JD;
            null !== (JD = UD.current) && void 0 !== JD && JD.contains(DD.target) || nD()
          },
          onFocus: DD => {
            var JD;
            const FD = null === tD.current ? null : pD.current.get(tD.current);
            !FD || FD.contains(DD.target) || null !== (JD = UD.current) && void 0 !== JD && JD.contains(DD.target) || nD()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);