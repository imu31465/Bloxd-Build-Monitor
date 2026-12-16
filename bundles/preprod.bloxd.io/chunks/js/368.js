export const id = 368;
export const ids = [368];
export const modules = {
  46272: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      LegacyLobbyManageView: () => NI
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
      kI = iI(1908),
      eI = iI(2021),
      PI = iI(5605),
      DI = iI(5158),
      LI = iI(45180);
    var XI = iI(45185),
      HI = iI(45207),
      qI = iI(45215),
      hI = iI(45223),
      ZI = iI(1453);
    const KI = {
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
      yI = 5,
      cI = (0, pI.memo)((function(II) {
        let {
          page: JI,
          manage: iI,
          leaderboard: rI,
          focusRequest: mI,
          onFocused: EI,
          ruleRowsShown: gI
        } = II;
        return "leaderboard" === JI ? (0, ZI.jsx)(pI.Suspense, {
          fallback: (0, ZI.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, ZI.jsx)(eI.d, {})
          }),
          children: rI
        }) : "joining" === JI ? (0, ZI.jsx)(HI.b, {
          manage: iI
        }) : "rules" === JI ? (0, ZI.jsx)(qI.b, {
          manage: iI,
          rowsShown: gI
        }) : (0, ZI.jsx)(XI.b, {
          manage: iI,
          focusRequest: mI,
          onFocused: EI
        })
      }));

    function nI(II) {
      let {
        page: JI
      } = II;
      const {
        t: iI
      } = (0, xI.D)(), pI = KI[JI];
      return (0, ZI.jsxs)(ZI.Fragment, {
        children: [(0, ZI.jsx)(kI.d, {
          name: pI.icon
        }), " ", (0, ZI.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: iI(pI.title)
        })]
      })
    }

    function CI(II) {
      var JI;
      const {
        t: iI
      } = (0, xI.D)(), {
        pages: mI,
        landing: EI
      } = II, gI = (0, pI.useRef)(null), wI = (0, pI.useRef)(null), MI = (0, pI.useRef)(null), kI = (0, pI.useRef)(new Map), [eI, XI] = (0, pI.useState)(null), HI = (0, pI.useRef)(eI), qI = (0, pI.useRef)(0), [CI, FI] = (0, pI.useState)(mI[0]), NI = null !== eI && void 0 !== eI ? eI : mI.includes(CI) ? CI : mI[0], [AI] = (0, pI.useState)(null !== (JI = null === EI || void 0 === EI ? void 0 : EI.page) && void 0 !== JI ? JI : null), VI = null !== AI && mI.includes(AI) ? [AI, ...mI.filter((II => II !== AI))] : mI, [bI] = (0, pI.useState)((() => {
        const JI = (0, hI.b)((0, hI.c)(II.manage.state.rules, (II => II.value)));
        return Math.max(1, Math.ceil(JI.length / yI))
      })), WI = VI.flatMap((II => "rules" === II ? Array(bI).fill(II) : [II])), GI = (0, LI.b)(1, WI.length), jI = WI.slice(0, GI), oI = new Set(jI), fI = GI < WI.length, sI = fI ? jI.filter((II => "rules" === II)).length * yI : 1 / 0, tI = (0, pI.useRef)(II.focusRequest);
      tI.current = II.focusRequest;
      const SI = II => {
          HI.current = II, XI(II)
        },
        TI = () => {
          var II, JI;
          gI.current.style.scrollPaddingTop = `${null!==(II=null===(JI=MI.current)||void 0===JI?void 0:JI.offsetHeight)&&void 0!==II?II:0}px`
        },
        dI = II => {
          const JI = gI.current,
            iI = kI.current.get(II);
          if (void 0 === iI) return;
          const pI = document.activeElement,
            rI = tI.current,
            mI = null === rI ? null : iI.querySelector(`[data-lobby-manage-row="${CSS.escape(rI.name)}"]`);
          TI(), pI instanceof HTMLElement && null !== mI && void 0 !== mI && mI.contains(pI) ? pI.scrollIntoView({
            block: "center"
          }) : null === iI.previousElementSibling ? JI.scrollTop = 0 : iI.scrollIntoView({
            block: "start"
          }), qI.current = JI.scrollTop
        },
        aI = II => {
          (0, rI.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: II
          }), SI(II), dI(II)
        },
        OI = () => {
          var II, JI;
          const iI = gI.current,
            pI = iI.getBoundingClientRect().top + (null !== (II = null === (JI = MI.current) || void 0 === JI ? void 0 : JI.offsetHeight) && void 0 !== II ? II : 0),
            rI = mI.map((II => {
              var JI, iI;
              return (null !== (JI = null === (iI = kI.current.get(II)) || void 0 === iI ? void 0 : iI.getBoundingClientRect().top) && void 0 !== JI ? JI : 1 / 0) - pI
            })),
            EI = !fI && iI.scrollTop + iI.clientHeight >= iI.scrollHeight - 1;
          FI(mI[function(II, JI) {
            if (JI) return II.length - 1;
            const iI = II.findLastIndex((II => II <= 1));
            return Math.max(0, iI)
          }(rI, EI)])
        },
        YI = () => {
          null !== HI.current && (SI(null), OI())
        };
      (0, pI.useLayoutEffect)((() => {
        null !== EI && mI.includes(EI.page) && aI(EI.page)
      }), [null === EI || void 0 === EI ? void 0 : EI.seq]), (0, pI.useLayoutEffect)((() => {
        null === HI.current || mI.includes(HI.current) || YI()
      }));
      const {
        onFocused: RI
      } = II, QI = (0, pI.useCallback)((II => {
        null !== HI.current && dI(HI.current), RI(II)
      }), [RI]);
      (0, pI.useLayoutEffect)((() => {
        const II = HI.current;
        null !== II && (!fI || mI.indexOf(WI[GI - 1]) < mI.indexOf(II)) && dI(II)
      }), [GI]), (0, pI.useEffect)((() => {
        const II = new ResizeObserver((() => {
          null !== HI.current ? dI(HI.current) : TI()
        }));
        return II.observe(gI.current), II.observe(wI.current), () => {
          II.disconnect()
        }
      }), []), (0, pI.useLayoutEffect)((() => {
        const II = MI.current,
          JI = null === II || void 0 === II ? void 0 : II.querySelector(".SegmentedToggleOptionSelected");
        JI && (II.scrollLeft = Math.min(JI.offsetLeft, Math.max(II.scrollLeft, JI.offsetLeft + JI.offsetWidth - II.clientWidth)))
      }), [NI]);
      return (0, ZI.jsxs)("div", {
        ref: gI,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === HI.current ? OI() : Math.abs(gI.current.scrollTop - qI.current) > 1 && YI()
        },
        onClick: II => {
          var JI;
          null !== (JI = MI.current) && void 0 !== JI && JI.contains(II.target) || YI()
        },
        onFocus: II => {
          var JI;
          const iI = null === HI.current ? null : kI.current.get(HI.current);
          !iI || iI.contains(II.target) || null !== (JI = MI.current) && void 0 !== JI && JI.contains(II.target) || YI()
        },
        children: [mI.length > 1 && (0, ZI.jsx)("div", {
          ref: MI,
          className: "LobbyManageChips",
          children: (0, ZI.jsx)(DI.c, {
            options: mI.map((II => ({
              value: II,
              label: (0, ZI.jsx)(nI, {
                page: II
              }),
              ariaLabel: iI(KI[II].title)
            }))),
            value: NI,
            padTabs: "2",
            ariaLabel: iI("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: aI
          })
        }), (0, ZI.jsx)("div", {
          ref: wI,
          className: uI()("LobbyManageInner", {
            Staging: fI
          }),
          children: mI.filter((II => oI.has(II))).map((JI => {
            const iI = JI === eI;
            return (0, ZI.jsxs)("section", {
              ref: II => {
                II ? kI.current.set(JI, II) : kI.current.delete(JI)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": iI || void 0,
              children: [mI.length > 1 && (0, ZI.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": iI || void 0,
                "data-pad-unavailable": iI || void 0,
                children: (0, ZI.jsx)(PI.e, {
                  label: (0, ZI.jsx)(nI, {
                    page: JI
                  })
                })
              }), (0, ZI.jsx)(cI, {
                page: JI,
                manage: II.manage,
                leaderboard: II.leaderboard,
                focusRequest: II.focusRequest,
                onFocused: QI,
                ruleRowsShown: "rules" === JI ? sI : 1 / 0
              })]
            }, JI)
          }))
        })]
      })
    }

    function FI(II) {
      return void 0 === (null === II || void 0 === II ? void 0 : II.page) ? null : {
        page: II.page,
        seq: II.seq
      }
    }

    function NI(II) {
      let {
        leaderboard: JI
      } = II;
      const iI = (0, wI.b)(),
        MI = (0, gI.g)((0, mI.d)()),
        uI = (0, EI.l)(),
        [xI, kI] = (0, pI.useState)((() => FI(uI))),
        [eI, PI] = (0, pI.useState)(null);
      return (0, pI.useEffect)((() => {
        null === uI && (0, rI.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, pI.useEffect)((() => {
        null !== uI && (kI((II => (null === II || void 0 === II ? void 0 : II.seq) === uI.seq ? II : FI(uI))), void 0 !== uI.focusName && "players" === uI.page ? PI({
          name: uI.focusName,
          seq: uI.seq
        }) : (0, EI.h)(uI.seq))
      }), [null === uI || void 0 === uI ? void 0 : uI.seq]), null === iI ? null : (0, ZI.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, ZI.jsx)(CI, {
          pages: (0, gI.c)(iI.state, MI),
          manage: iI,
          leaderboard: JI,
          focusRequest: eI,
          onFocused: EI.h,
          landing: xI
        })
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);