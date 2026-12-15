export const id = 336;
export const ids = [336];
export const modules = {
  43431: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      LobbyManageView: () => oO
    });
    var kO = EO(58),
      LO = EO(1787),
      zO = EO(41691),
      nO = EO(4102),
      dO = EO(4109),
      BO = EO(43433),
      HO = EO(1230),
      QO = EO.n(HO),
      hO = EO(1358),
      VO = EO(38151),
      tO = EO(1674),
      gO = EO(1772),
      wO = EO(43438),
      bO = EO(43447),
      DO = EO(43464),
      UO = EO(43470),
      RO = EO(43478),
      KO = EO(37724),
      cO = EO(37715),
      FO = EO(5161),
      fO = EO(1265);

    function GO(OO) {
      let {
        sectionRef: yO,
        held: EO,
        heading: kO,
        children: LO
      } = OO;
      return (0, fO.jsxs)("section", {
        ref: yO,
        className: "ScrollSection",
        "data-pad-initial-area": EO || void 0,
        children: [kO && (0, fO.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": EO || void 0,
          "data-pad-unavailable": EO || void 0,
          children: (0, fO.jsx)(FO.i, {
            label: kO
          })
        }), LO]
      })
    }
    var ZO = EO(43285);
    const vO = {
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
      JO = 5,
      pO = (0, kO.memo)((function(OO) {
        let {
          page: yO,
          manage: EO,
          leaderboard: LO,
          focusRequest: zO,
          onFocused: nO,
          ruleRowsShown: dO
        } = OO;
        return "leaderboard" === yO ? (0, fO.jsx)(kO.Suspense, {
          fallback: (0, fO.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, fO.jsx)(gO.d, {})
          }),
          children: LO
        }) : "joining" === yO ? (0, fO.jsx)(DO.b, {
          manage: EO
        }) : "rules" === yO ? (0, fO.jsx)(UO.c, {
          manage: EO,
          rowsShown: dO
        }) : (0, fO.jsx)(bO.c, {
          manage: EO,
          focusRequest: zO,
          onFocused: nO
        })
      }));

    function mO(OO) {
      let {
        page: yO
      } = OO;
      const {
        t: EO
      } = (0, hO.B)(), kO = vO[yO];
      return (0, fO.jsxs)(fO.Fragment, {
        children: [(0, fO.jsx)(tO.c, {
          name: kO.icon
        }), " ", EO(kO.title)]
      })
    }

    function jO(OO) {
      var yO;
      const {
        t: EO
      } = (0, hO.B)(), {
        pages: zO,
        landing: nO
      } = OO, dO = (0, kO.useRef)(null), BO = (0, kO.useRef)(null), HO = (0, kO.useRef)(null), [tO] = (0, kO.useState)(null !== (yO = null === nO || void 0 === nO ? void 0 : nO.page) && void 0 !== yO ? yO : null), gO = null !== tO && zO.includes(tO) ? [tO, ...zO.filter((OO => OO !== tO))] : zO, [bO] = (0, kO.useState)((() => {
        const yO = (0, RO.c)((0, RO.g)(OO.manage.state.rules, (OO => OO.value)));
        return Math.max(1, Math.ceil(yO.length / JO))
      })), DO = gO.flatMap((OO => "rules" === OO ? Array(bO).fill(OO) : [OO])), UO = (0, wO.e)(1, DO.length), FO = DO.slice(0, UO), jO = new Set(FO), sO = UO < DO.length, oO = sO ? FO.filter((OO => "rules" === OO)).length * JO : 1 / 0, iO = (0, kO.useRef)(OO.focusRequest);
      iO.current = OO.focusRequest;
      const lO = (0, ZO.e)({
          pages: zO,
          bodyRef: dO,
          innerRef: BO,
          tabsRef: HO,
          mountedCount: UO,
          lastMounted: sO ? DO[UO - 1] : null,
          placeFocused: OO => {
            const yO = document.activeElement,
              EO = iO.current,
              kO = null === EO ? null : OO.querySelector(`[data-lobby-manage-row="${CSS.escape(EO.name)}"]`);
            return !!(yO instanceof HTMLElement && null !== kO && void 0 !== kO && kO.contains(yO)) && (yO.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        TO = OO => {
          (0, LO.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: OO
          }), lO.jumpTo(OO)
        };
      (0, kO.useLayoutEffect)((() => {
        null !== nO && zO.includes(nO.page) && TO(nO.page)
      }), [null === nO || void 0 === nO ? void 0 : nO.seq]);
      const {
        onFocused: uO
      } = OO, {
        placeHeld: qO
      } = lO, xO = (0, kO.useCallback)((OO => {
        qO(), uO(OO)
      }), [uO]);
      return (0, fO.jsx)(cO.c, {
        children: (0, fO.jsxs)("div", {
          ref: dO,
          className: "LobbyManage",
          ...lO.scrollerProps,
          children: [zO.length > 1 && (0, fO.jsx)(KO.e, {
            tabs: zO.map((OO => ({
              value: OO,
              icon: vO[OO].icon,
              label: EO(vO[OO].title)
            }))),
            value: lO.lit,
            ariaLabel: EO("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: TO,
            rowRef: HO
          }), (0, fO.jsx)(VO.b, {}), (0, fO.jsx)("div", {
            ref: BO,
            className: QO()("ScrollSections", {
              Staging: sO
            }),
            children: zO.filter((OO => jO.has(OO))).map((yO => (0, fO.jsx)(GO, {
              sectionRef: lO.sectionRef(yO),
              held: yO === lO.held,
              heading: zO.length > 1 && (0, fO.jsx)(mO, {
                page: yO
              }),
              children: (0, fO.jsx)(pO, {
                page: yO,
                manage: OO.manage,
                leaderboard: OO.leaderboard,
                focusRequest: OO.focusRequest,
                onFocused: xO,
                ruleRowsShown: "rules" === yO ? oO : 1 / 0
              })
            }, yO)))
          })]
        })
      })
    }

    function sO(OO) {
      return void 0 === (null === OO || void 0 === OO ? void 0 : OO.page) ? null : {
        page: OO.page,
        seq: OO.seq
      }
    }

    function oO(OO) {
      let {
        leaderboard: yO
      } = OO;
      const EO = (0, BO.d)(),
        HO = (0, dO.g)((0, zO.e)()),
        QO = (0, nO.m)(),
        [hO, VO] = (0, kO.useState)((() => sO(QO))),
        [tO, gO] = (0, kO.useState)(null);
      return (0, kO.useEffect)((() => {
        null === QO && (0, LO.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, kO.useEffect)((() => {
        null !== QO && (VO((OO => (null === OO || void 0 === OO ? void 0 : OO.seq) === QO.seq ? OO : sO(QO))), void 0 !== QO.focusName && "players" === QO.page ? gO({
          name: QO.focusName,
          seq: QO.seq
        }) : (0, nO.k)(QO.seq))
      }), [null === QO || void 0 === QO ? void 0 : QO.seq]), null === EO ? null : (0, fO.jsx)(jO, {
        pages: (0, dO.f)(EO.state, HO),
        manage: EO,
        leaderboard: yO,
        focusRequest: tO,
        onFocused: nO.k,
        landing: hO
      })
    }
  },
  43285: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => LO
    });
    var kO = EO(58);

    function LO(OO) {
      let {
        pages: yO,
        bodyRef: EO,
        innerRef: LO,
        tabsRef: zO,
        mountedCount: nO,
        lastMounted: dO,
        placeFocused: BO
      } = OO;
      const HO = (0, kO.useRef)(new Map),
        [QO, hO] = (0, kO.useState)(null),
        VO = (0, kO.useRef)(QO),
        tO = (0, kO.useRef)(0),
        [gO, wO] = (0, kO.useState)(yO[0]),
        bO = null !== QO && void 0 !== QO ? QO : yO.includes(gO) ? gO : yO[0],
        DO = (0, kO.useRef)(BO);
      DO.current = BO;
      const UO = OO => {
          VO.current = OO, hO(OO)
        },
        RO = OO => {
          var yO;
          const kO = EO.current,
            LO = HO.current.get(OO);
          void 0 !== LO && (!0 !== (null === (yO = DO.current) || void 0 === yO ? void 0 : yO.call(DO, LO)) && (null === LO.previousElementSibling ? kO.scrollTop = 0 : LO.scrollIntoView({
            block: "start"
          })), tO.current = kO.scrollTop)
        },
        KO = () => {
          null !== VO.current && RO(VO.current)
        },
        cO = () => {
          const OO = EO.current,
            kO = OO.getBoundingClientRect().top,
            LO = yO.map((OO => {
              var yO, EO;
              return (null !== (yO = null === (EO = HO.current.get(OO)) || void 0 === EO ? void 0 : EO.getBoundingClientRect().top) && void 0 !== yO ? yO : 1 / 0) - kO
            })),
            zO = null === dO && OO.scrollTop + OO.clientHeight >= OO.scrollHeight - 1;
          wO(yO[function(OO, yO) {
            if (yO) return OO.length - 1;
            const EO = OO.findLastIndex((OO => OO <= 1));
            return Math.max(0, EO)
          }(LO, zO)])
        },
        FO = () => {
          null !== VO.current && (UO(null), cO())
        };
      (0, kO.useLayoutEffect)((() => {
        null === VO.current || yO.includes(VO.current) || FO()
      })), (0, kO.useLayoutEffect)((() => {
        const OO = VO.current;
        null !== OO && (null === dO || yO.indexOf(dO) < yO.indexOf(OO)) && RO(OO)
      }), [nO]), (0, kO.useEffect)((() => {
        const OO = new ResizeObserver(KO);
        return OO.observe(EO.current), OO.observe(LO.current), () => {
          OO.disconnect()
        }
      }), []);
      const fO = (0, kO.useRef)(new Map);
      return {
        lit: bO,
        held: QO,
        jumpTo: OO => {
          UO(OO), RO(OO)
        },
        placeHeld: KO,
        sectionRef: OO => {
          let yO = fO.current.get(OO);
          return void 0 === yO && (yO = yO => {
            yO ? HO.current.set(OO, yO) : HO.current.delete(OO)
          }, fO.current.set(OO, yO)), yO
        },
        scrollerProps: {
          onScroll: () => {
            null === VO.current ? cO() : Math.abs(EO.current.scrollTop - tO.current) > 1 && FO()
          },
          onClick: OO => {
            var yO;
            null !== (yO = zO.current) && void 0 !== yO && yO.contains(OO.target) || FO()
          },
          onFocus: OO => {
            var yO;
            const EO = null === VO.current ? null : HO.current.get(VO.current);
            !EO || EO.contains(OO.target) || null !== (yO = zO.current) && void 0 !== yO && yO.contains(OO.target) || FO()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);