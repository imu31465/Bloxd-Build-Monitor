export const id = 357;
export const ids = [357];
export const modules = {
  45178: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      LobbyManageView: () => WI
    });
    var pI = iI(66),
      rI = iI(2048),
      mI = iI(42792),
      EI = iI(4398),
      gI = iI(4405),
      wI = iI(42649),
      MI = iI(1427),
      uI = iI.n(MI),
      xI = iI(1566),
      kI = iI(39137),
      eI = iI(1908),
      PI = iI(2021),
      DI = iI(45180),
      LI = iI(45185),
      XI = iI(45207),
      HI = iI(45215),
      qI = iI(45223),
      hI = iI(38629),
      ZI = iI(38624),
      KI = iI(5605),
      yI = iI(1453);

    function cI(II) {
      let {
        sectionRef: JI,
        held: iI,
        heading: pI,
        children: rI
      } = II;
      return (0, yI.jsxs)("section", {
        ref: JI,
        className: "ScrollSection",
        "data-pad-initial-area": iI || void 0,
        children: [pI && (0, yI.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": iI || void 0,
          "data-pad-unavailable": iI || void 0,
          children: (0, yI.jsx)(KI.e, {
            label: pI
          })
        }), rI]
      })
    }
    var nI = iI(45015);
    const CI = {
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
      FI = 5,
      NI = (0, pI.memo)((function(II) {
        let {
          page: JI,
          manage: iI,
          leaderboard: rI,
          focusRequest: mI,
          onFocused: EI,
          ruleRowsShown: gI
        } = II;
        return "leaderboard" === JI ? (0, yI.jsx)(pI.Suspense, {
          fallback: (0, yI.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, yI.jsx)(PI.d, {})
          }),
          children: rI
        }) : "joining" === JI ? (0, yI.jsx)(XI.b, {
          manage: iI
        }) : "rules" === JI ? (0, yI.jsx)(HI.b, {
          manage: iI,
          rowsShown: gI
        }) : (0, yI.jsx)(LI.b, {
          manage: iI,
          focusRequest: mI,
          onFocused: EI
        })
      }));

    function AI(II) {
      let {
        page: JI
      } = II;
      const {
        t: iI
      } = (0, xI.D)(), pI = CI[JI];
      return (0, yI.jsxs)(yI.Fragment, {
        children: [(0, yI.jsx)(eI.d, {
          name: pI.icon
        }), " ", iI(pI.title)]
      })
    }

    function VI(II) {
      var JI;
      const {
        t: iI
      } = (0, xI.D)(), {
        pages: mI,
        landing: EI
      } = II, gI = (0, pI.useRef)(null), wI = (0, pI.useRef)(null), MI = (0, pI.useRef)(null), [eI] = (0, pI.useState)(null !== (JI = null === EI || void 0 === EI ? void 0 : EI.page) && void 0 !== JI ? JI : null), PI = null !== eI && mI.includes(eI) ? [eI, ...mI.filter((II => II !== eI))] : mI, [LI] = (0, pI.useState)((() => {
        const JI = (0, qI.b)((0, qI.c)(II.manage.state.rules, (II => II.value)));
        return Math.max(1, Math.ceil(JI.length / FI))
      })), XI = PI.flatMap((II => "rules" === II ? Array(LI).fill(II) : [II])), HI = (0, DI.b)(1, XI.length), KI = XI.slice(0, HI), VI = new Set(KI), bI = HI < XI.length, WI = bI ? KI.filter((II => "rules" === II)).length * FI : 1 / 0, GI = (0, pI.useRef)(II.focusRequest);
      GI.current = II.focusRequest;
      const jI = (0, nI.c)({
          pages: mI,
          bodyRef: gI,
          innerRef: wI,
          tabsRef: MI,
          mountedCount: HI,
          lastMounted: bI ? XI[HI - 1] : null,
          placeFocused: II => {
            const JI = document.activeElement,
              iI = GI.current,
              pI = null === iI ? null : II.querySelector(`[data-lobby-manage-row="${CSS.escape(iI.name)}"]`);
            return !!(JI instanceof HTMLElement && null !== pI && void 0 !== pI && pI.contains(JI)) && (JI.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        oI = II => {
          (0, rI.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: II
          }), jI.jumpTo(II)
        };
      (0, pI.useLayoutEffect)((() => {
        null !== EI && mI.includes(EI.page) && oI(EI.page)
      }), [null === EI || void 0 === EI ? void 0 : EI.seq]);
      const {
        onFocused: fI
      } = II, {
        placeHeld: sI
      } = jI, tI = (0, pI.useCallback)((II => {
        sI(), fI(II)
      }), [fI]);
      return (0, yI.jsx)(ZI.e, {
        children: (0, yI.jsxs)("div", {
          ref: gI,
          className: "LobbyManage",
          ...jI.scrollerProps,
          children: [mI.length > 1 && (0, yI.jsx)(hI.c, {
            tabs: mI.map((II => ({
              value: II,
              icon: CI[II].icon,
              label: iI(CI[II].title)
            }))),
            value: jI.lit,
            ariaLabel: iI("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: oI,
            rowRef: MI
          }), (0, yI.jsx)(kI.d, {}), (0, yI.jsx)("div", {
            ref: wI,
            className: uI()("ScrollSections", {
              Staging: bI
            }),
            children: mI.filter((II => VI.has(II))).map((JI => (0, yI.jsx)(cI, {
              sectionRef: jI.sectionRef(JI),
              held: JI === jI.held,
              heading: mI.length > 1 && (0, yI.jsx)(AI, {
                page: JI
              }),
              children: (0, yI.jsx)(NI, {
                page: JI,
                manage: II.manage,
                leaderboard: II.leaderboard,
                focusRequest: II.focusRequest,
                onFocused: tI,
                ruleRowsShown: "rules" === JI ? WI : 1 / 0
              })
            }, JI)))
          })]
        })
      })
    }

    function bI(II) {
      return void 0 === (null === II || void 0 === II ? void 0 : II.page) ? null : {
        page: II.page,
        seq: II.seq
      }
    }

    function WI(II) {
      let {
        leaderboard: JI
      } = II;
      const iI = (0, wI.b)(),
        MI = (0, gI.g)((0, mI.d)()),
        uI = (0, EI.l)(),
        [xI, kI] = (0, pI.useState)((() => bI(uI))),
        [eI, PI] = (0, pI.useState)(null);
      return (0, pI.useEffect)((() => {
        null === uI && (0, rI.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, pI.useEffect)((() => {
        null !== uI && (kI((II => (null === II || void 0 === II ? void 0 : II.seq) === uI.seq ? II : bI(uI))), void 0 !== uI.focusName && "players" === uI.page ? PI({
          name: uI.focusName,
          seq: uI.seq
        }) : (0, EI.h)(uI.seq))
      }), [null === uI || void 0 === uI ? void 0 : uI.seq]), null === iI ? null : (0, yI.jsx)(VI, {
        pages: (0, gI.c)(iI.state, MI),
        manage: iI,
        leaderboard: JI,
        focusRequest: eI,
        onFocused: EI.h,
        landing: xI
      })
    }
  },
  45015: (II, JI, iI) => {
    iI.d(JI, {
      c: () => rI
    });
    var pI = iI(66);

    function rI(II) {
      let {
        pages: JI,
        bodyRef: iI,
        innerRef: rI,
        tabsRef: mI,
        mountedCount: EI,
        lastMounted: gI,
        placeFocused: wI
      } = II;
      const MI = (0, pI.useRef)(new Map),
        [uI, xI] = (0, pI.useState)(null),
        kI = (0, pI.useRef)(uI),
        eI = (0, pI.useRef)(0),
        [PI, DI] = (0, pI.useState)(JI[0]),
        LI = null !== uI && void 0 !== uI ? uI : JI.includes(PI) ? PI : JI[0],
        XI = (0, pI.useRef)(wI);
      XI.current = wI;
      const HI = II => {
          kI.current = II, xI(II)
        },
        qI = II => {
          var JI;
          const pI = iI.current,
            rI = MI.current.get(II);
          void 0 !== rI && (!0 !== (null === (JI = XI.current) || void 0 === JI ? void 0 : JI.call(XI, rI)) && (null === rI.previousElementSibling ? pI.scrollTop = 0 : rI.scrollIntoView({
            block: "start"
          })), eI.current = pI.scrollTop)
        },
        hI = () => {
          null !== kI.current && qI(kI.current)
        },
        ZI = () => {
          const II = iI.current,
            pI = II.getBoundingClientRect().top,
            rI = JI.map((II => {
              var JI, iI;
              return (null !== (JI = null === (iI = MI.current.get(II)) || void 0 === iI ? void 0 : iI.getBoundingClientRect().top) && void 0 !== JI ? JI : 1 / 0) - pI
            })),
            mI = null === gI && II.scrollTop + II.clientHeight >= II.scrollHeight - 1;
          DI(JI[function(II, JI) {
            if (JI) return II.length - 1;
            const iI = II.findLastIndex((II => II <= 1));
            return Math.max(0, iI)
          }(rI, mI)])
        },
        KI = () => {
          null !== kI.current && (HI(null), ZI())
        };
      (0, pI.useLayoutEffect)((() => {
        null === kI.current || JI.includes(kI.current) || KI()
      })), (0, pI.useLayoutEffect)((() => {
        const II = kI.current;
        null !== II && (null === gI || JI.indexOf(gI) < JI.indexOf(II)) && qI(II)
      }), [EI]), (0, pI.useEffect)((() => {
        const II = new ResizeObserver(hI);
        return II.observe(iI.current), II.observe(rI.current), () => {
          II.disconnect()
        }
      }), []);
      const yI = (0, pI.useRef)(new Map);
      return {
        lit: LI,
        held: uI,
        jumpTo: II => {
          HI(II), qI(II)
        },
        placeHeld: hI,
        sectionRef: II => {
          let JI = yI.current.get(II);
          return void 0 === JI && (JI = JI => {
            JI ? MI.current.set(II, JI) : MI.current.delete(II)
          }, yI.current.set(II, JI)), JI
        },
        scrollerProps: {
          onScroll: () => {
            null === kI.current ? ZI() : Math.abs(iI.current.scrollTop - eI.current) > 1 && KI()
          },
          onClick: II => {
            var JI;
            null !== (JI = mI.current) && void 0 !== JI && JI.contains(II.target) || KI()
          },
          onFocus: II => {
            var JI;
            const iI = null === kI.current ? null : MI.current.get(kI.current);
            !iI || iI.contains(II.target) || null !== (JI = mI.current) && void 0 !== JI && JI.contains(II.target) || KI()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);