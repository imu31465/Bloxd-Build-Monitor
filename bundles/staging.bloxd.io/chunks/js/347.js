export const id = 347;
export const ids = [347];
export const modules = {
  44499: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      LegacyLobbyManageView: () => pO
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
      VO = EO(1674),
      tO = EO(1772),
      gO = EO(5161),
      wO = EO(4740),
      bO = EO(43438);
    var DO = EO(43447),
      UO = EO(43464),
      RO = EO(43470),
      KO = EO(43478),
      cO = EO(1265);
    const FO = {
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
      fO = 5,
      GO = (0, kO.memo)((function(OO) {
        let {
          page: yO,
          manage: EO,
          leaderboard: LO,
          focusRequest: zO,
          onFocused: nO,
          ruleRowsShown: dO
        } = OO;
        return "leaderboard" === yO ? (0, cO.jsx)(kO.Suspense, {
          fallback: (0, cO.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, cO.jsx)(tO.d, {})
          }),
          children: LO
        }) : "joining" === yO ? (0, cO.jsx)(UO.b, {
          manage: EO
        }) : "rules" === yO ? (0, cO.jsx)(RO.c, {
          manage: EO,
          rowsShown: dO
        }) : (0, cO.jsx)(DO.c, {
          manage: EO,
          focusRequest: zO,
          onFocused: nO
        })
      }));

    function ZO(OO) {
      let {
        page: yO
      } = OO;
      const {
        t: EO
      } = (0, hO.B)(), kO = FO[yO];
      return (0, cO.jsxs)(cO.Fragment, {
        children: [(0, cO.jsx)(VO.c, {
          name: kO.icon
        }), " ", (0, cO.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: EO(kO.title)
        })]
      })
    }

    function vO(OO) {
      var yO;
      const {
        t: EO
      } = (0, hO.B)(), {
        pages: zO,
        landing: nO
      } = OO, dO = (0, kO.useRef)(null), BO = (0, kO.useRef)(null), HO = (0, kO.useRef)(null), VO = (0, kO.useRef)(new Map), [tO, DO] = (0, kO.useState)(null), UO = (0, kO.useRef)(tO), RO = (0, kO.useRef)(0), [vO, JO] = (0, kO.useState)(zO[0]), pO = null !== tO && void 0 !== tO ? tO : zO.includes(vO) ? vO : zO[0], [mO] = (0, kO.useState)(null !== (yO = null === nO || void 0 === nO ? void 0 : nO.page) && void 0 !== yO ? yO : null), jO = null !== mO && zO.includes(mO) ? [mO, ...zO.filter((OO => OO !== mO))] : zO, [sO] = (0, kO.useState)((() => {
        const yO = (0, KO.c)((0, KO.g)(OO.manage.state.rules, (OO => OO.value)));
        return Math.max(1, Math.ceil(yO.length / fO))
      })), oO = jO.flatMap((OO => "rules" === OO ? Array(sO).fill(OO) : [OO])), iO = (0, bO.e)(1, oO.length), lO = oO.slice(0, iO), TO = new Set(lO), uO = iO < oO.length, qO = uO ? lO.filter((OO => "rules" === OO)).length * fO : 1 / 0, xO = (0, kO.useRef)(OO.focusRequest);
      xO.current = OO.focusRequest;
      const NO = OO => {
          UO.current = OO, DO(OO)
        },
        IO = () => {
          var OO, yO;
          dO.current.style.scrollPaddingTop = `${null!==(OO=null===(yO=HO.current)||void 0===yO?void 0:yO.offsetHeight)&&void 0!==OO?OO:0}px`
        },
        YO = OO => {
          const yO = dO.current,
            EO = VO.current.get(OO);
          if (void 0 === EO) return;
          const kO = document.activeElement,
            LO = xO.current,
            zO = null === LO ? null : EO.querySelector(`[data-lobby-manage-row="${CSS.escape(LO.name)}"]`);
          IO(), kO instanceof HTMLElement && null !== zO && void 0 !== zO && zO.contains(kO) ? kO.scrollIntoView({
            block: "center"
          }) : null === EO.previousElementSibling ? yO.scrollTop = 0 : EO.scrollIntoView({
            block: "start"
          }), RO.current = yO.scrollTop
        },
        XO = OO => {
          (0, LO.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: OO
          }), NO(OO), YO(OO)
        },
        aO = () => {
          var OO, yO;
          const EO = dO.current,
            kO = EO.getBoundingClientRect().top + (null !== (OO = null === (yO = HO.current) || void 0 === yO ? void 0 : yO.offsetHeight) && void 0 !== OO ? OO : 0),
            LO = zO.map((OO => {
              var yO, EO;
              return (null !== (yO = null === (EO = VO.current.get(OO)) || void 0 === EO ? void 0 : EO.getBoundingClientRect().top) && void 0 !== yO ? yO : 1 / 0) - kO
            })),
            nO = !uO && EO.scrollTop + EO.clientHeight >= EO.scrollHeight - 1;
          JO(zO[function(OO, yO) {
            if (yO) return OO.length - 1;
            const EO = OO.findLastIndex((OO => OO <= 1));
            return Math.max(0, EO)
          }(LO, nO)])
        },
        CO = () => {
          null !== UO.current && (NO(null), aO())
        };
      (0, kO.useLayoutEffect)((() => {
        null !== nO && zO.includes(nO.page) && XO(nO.page)
      }), [null === nO || void 0 === nO ? void 0 : nO.seq]), (0, kO.useLayoutEffect)((() => {
        null === UO.current || zO.includes(UO.current) || CO()
      }));
      const {
        onFocused: PO
      } = OO, rO = (0, kO.useCallback)((OO => {
        null !== UO.current && YO(UO.current), PO(OO)
      }), [PO]);
      (0, kO.useLayoutEffect)((() => {
        const OO = UO.current;
        null !== OO && (!uO || zO.indexOf(oO[iO - 1]) < zO.indexOf(OO)) && YO(OO)
      }), [iO]), (0, kO.useEffect)((() => {
        const OO = new ResizeObserver((() => {
          null !== UO.current ? YO(UO.current) : IO()
        }));
        return OO.observe(dO.current), OO.observe(BO.current), () => {
          OO.disconnect()
        }
      }), []), (0, kO.useLayoutEffect)((() => {
        const OO = HO.current,
          yO = null === OO || void 0 === OO ? void 0 : OO.querySelector(".SegmentedToggleOptionSelected");
        yO && (OO.scrollLeft = Math.min(yO.offsetLeft, Math.max(OO.scrollLeft, yO.offsetLeft + yO.offsetWidth - OO.clientWidth)))
      }), [pO]);
      return (0, cO.jsxs)("div", {
        ref: dO,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === UO.current ? aO() : Math.abs(dO.current.scrollTop - RO.current) > 1 && CO()
        },
        onClick: OO => {
          var yO;
          null !== (yO = HO.current) && void 0 !== yO && yO.contains(OO.target) || CO()
        },
        onFocus: OO => {
          var yO;
          const EO = null === UO.current ? null : VO.current.get(UO.current);
          !EO || EO.contains(OO.target) || null !== (yO = HO.current) && void 0 !== yO && yO.contains(OO.target) || CO()
        },
        children: [zO.length > 1 && (0, cO.jsx)("div", {
          ref: HO,
          className: "LobbyManageChips",
          children: (0, cO.jsx)(wO.c, {
            options: zO.map((OO => ({
              value: OO,
              label: (0, cO.jsx)(ZO, {
                page: OO
              }),
              ariaLabel: EO(FO[OO].title)
            }))),
            value: pO,
            padTabs: "2",
            ariaLabel: EO("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: XO
          })
        }), (0, cO.jsx)("div", {
          ref: BO,
          className: QO()("LobbyManageInner", {
            Staging: uO
          }),
          children: zO.filter((OO => TO.has(OO))).map((yO => {
            const EO = yO === tO;
            return (0, cO.jsxs)("section", {
              ref: OO => {
                OO ? VO.current.set(yO, OO) : VO.current.delete(yO)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": EO || void 0,
              children: [zO.length > 1 && (0, cO.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": EO || void 0,
                "data-pad-unavailable": EO || void 0,
                children: (0, cO.jsx)(gO.i, {
                  label: (0, cO.jsx)(ZO, {
                    page: yO
                  })
                })
              }), (0, cO.jsx)(GO, {
                page: yO,
                manage: OO.manage,
                leaderboard: OO.leaderboard,
                focusRequest: OO.focusRequest,
                onFocused: rO,
                ruleRowsShown: "rules" === yO ? qO : 1 / 0
              })]
            }, yO)
          }))
        })]
      })
    }

    function JO(OO) {
      return void 0 === (null === OO || void 0 === OO ? void 0 : OO.page) ? null : {
        page: OO.page,
        seq: OO.seq
      }
    }

    function pO(OO) {
      let {
        leaderboard: yO
      } = OO;
      const EO = (0, BO.d)(),
        HO = (0, dO.g)((0, zO.e)()),
        QO = (0, nO.m)(),
        [hO, VO] = (0, kO.useState)((() => JO(QO))),
        [tO, gO] = (0, kO.useState)(null);
      return (0, kO.useEffect)((() => {
        null === QO && (0, LO.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, kO.useEffect)((() => {
        null !== QO && (VO((OO => (null === OO || void 0 === OO ? void 0 : OO.seq) === QO.seq ? OO : JO(QO))), void 0 !== QO.focusName && "players" === QO.page ? gO({
          name: QO.focusName,
          seq: QO.seq
        }) : (0, nO.k)(QO.seq))
      }), [null === QO || void 0 === QO ? void 0 : QO.seq]), null === EO ? null : (0, cO.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, cO.jsx)(vO, {
          pages: (0, dO.f)(EO.state, HO),
          manage: EO,
          leaderboard: yO,
          focusRequest: tO,
          onFocused: nO.k,
          landing: hO
        })
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);