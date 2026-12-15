export const id = 362;
export const ids = [362];
export const modules = {
  45800: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      LegacyLobbyManageView: () => VD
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
      tD = FD(1788),
      eD = FD(1875),
      yD = FD(5340),
      hD = FD(4850),
      rD = FD(44760);
    var GD = FD(44768),
      BD = FD(44781),
      LD = FD(44790),
      SD = FD(44794),
      fD = FD(1349);
    const nD = {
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
      qD = 5,
      ID = (0, kD.memo)((function(DD) {
        let {
          page: JD,
          manage: FD,
          leaderboard: sD,
          focusRequest: UD,
          onFocused: xD,
          ruleRowsShown: dD
        } = DD;
        return "leaderboard" === JD ? (0, fD.jsx)(kD.Suspense, {
          fallback: (0, fD.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, fD.jsx)(eD.c, {})
          }),
          children: sD
        }) : "joining" === JD ? (0, fD.jsx)(BD.d, {
          manage: FD
        }) : "rules" === JD ? (0, fD.jsx)(LD.d, {
          manage: FD,
          rowsShown: dD
        }) : (0, fD.jsx)(GD.e, {
          manage: FD,
          focusRequest: UD,
          onFocused: xD
        })
      }));

    function cD(DD) {
      let {
        page: JD
      } = DD;
      const {
        t: FD
      } = (0, jD.I)(), kD = nD[JD];
      return (0, fD.jsxs)(fD.Fragment, {
        children: [(0, fD.jsx)(tD.e, {
          name: kD.icon
        }), " ", (0, fD.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: FD(kD.title)
        })]
      })
    }

    function CD(DD) {
      var JD;
      const {
        t: FD
      } = (0, jD.I)(), {
        pages: UD,
        landing: xD
      } = DD, dD = (0, kD.useRef)(null), uD = (0, kD.useRef)(null), pD = (0, kD.useRef)(null), tD = (0, kD.useRef)(new Map), [eD, GD] = (0, kD.useState)(null), BD = (0, kD.useRef)(eD), LD = (0, kD.useRef)(0), [CD, ZD] = (0, kD.useState)(UD[0]), VD = null !== eD && void 0 !== eD ? eD : UD.includes(CD) ? CD : UD[0], [bD] = (0, kD.useState)(null !== (JD = null === xD || void 0 === xD ? void 0 : xD.page) && void 0 !== JD ? JD : null), TD = null !== bD && UD.includes(bD) ? [bD, ...UD.filter((DD => DD !== bD))] : UD, [iD] = (0, kD.useState)((() => {
        const JD = (0, SD.b)((0, SD.d)(DD.manage.state.rules, (DD => DD.value)));
        return Math.max(1, Math.ceil(JD.length / qD))
      })), mD = TD.flatMap((DD => "rules" === DD ? Array(iD).fill(DD) : [DD])), KD = (0, rD.e)(1, mD.length), ED = mD.slice(0, KD), YD = new Set(ED), MD = KD < mD.length, ND = MD ? ED.filter((DD => "rules" === DD)).length * qD : 1 / 0, aD = (0, kD.useRef)(DD.focusRequest);
      aD.current = DD.focusRequest;
      const RD = DD => {
          BD.current = DD, GD(DD)
        },
        HD = () => {
          var DD, JD;
          dD.current.style.scrollPaddingTop = `${null!==(DD=null===(JD=pD.current)||void 0===JD?void 0:JD.offsetHeight)&&void 0!==DD?DD:0}px`
        },
        oD = DD => {
          const JD = dD.current,
            FD = tD.current.get(DD);
          if (void 0 === FD) return;
          const kD = document.activeElement,
            sD = aD.current,
            UD = null === sD ? null : FD.querySelector(`[data-lobby-manage-row="${CSS.escape(sD.name)}"]`);
          HD(), kD instanceof HTMLElement && null !== UD && void 0 !== UD && UD.contains(kD) ? kD.scrollIntoView({
            block: "center"
          }) : null === FD.previousElementSibling ? JD.scrollTop = 0 : FD.scrollIntoView({
            block: "start"
          }), LD.current = JD.scrollTop
        },
        gD = DD => {
          (0, sD.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: DD
          }), RD(DD), oD(DD)
        },
        vD = () => {
          var DD, JD;
          const FD = dD.current,
            kD = FD.getBoundingClientRect().top + (null !== (DD = null === (JD = pD.current) || void 0 === JD ? void 0 : JD.offsetHeight) && void 0 !== DD ? DD : 0),
            sD = UD.map((DD => {
              var JD, FD;
              return (null !== (JD = null === (FD = tD.current.get(DD)) || void 0 === FD ? void 0 : FD.getBoundingClientRect().top) && void 0 !== JD ? JD : 1 / 0) - kD
            })),
            xD = !MD && FD.scrollTop + FD.clientHeight >= FD.scrollHeight - 1;
          ZD(UD[function(DD, JD) {
            if (JD) return DD.length - 1;
            const FD = DD.findLastIndex((DD => DD <= 1));
            return Math.max(0, FD)
          }(sD, xD)])
        },
        PD = () => {
          null !== BD.current && (RD(null), vD())
        };
      (0, kD.useLayoutEffect)((() => {
        null !== xD && UD.includes(xD.page) && gD(xD.page)
      }), [null === xD || void 0 === xD ? void 0 : xD.seq]), (0, kD.useLayoutEffect)((() => {
        null === BD.current || UD.includes(BD.current) || PD()
      }));
      const {
        onFocused: lD
      } = DD, OD = (0, kD.useCallback)((DD => {
        null !== BD.current && oD(BD.current), lD(DD)
      }), [lD]);
      (0, kD.useLayoutEffect)((() => {
        const DD = BD.current;
        null !== DD && (!MD || UD.indexOf(mD[KD - 1]) < UD.indexOf(DD)) && oD(DD)
      }), [KD]), (0, kD.useEffect)((() => {
        const DD = new ResizeObserver((() => {
          null !== BD.current ? oD(BD.current) : HD()
        }));
        return DD.observe(dD.current), DD.observe(uD.current), () => {
          DD.disconnect()
        }
      }), []), (0, kD.useLayoutEffect)((() => {
        const DD = pD.current,
          JD = null === DD || void 0 === DD ? void 0 : DD.querySelector(".SegmentedToggleOptionSelected");
        JD && (DD.scrollLeft = Math.min(JD.offsetLeft, Math.max(DD.scrollLeft, JD.offsetLeft + JD.offsetWidth - DD.clientWidth)))
      }), [VD]);
      return (0, fD.jsxs)("div", {
        ref: dD,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === BD.current ? vD() : Math.abs(dD.current.scrollTop - LD.current) > 1 && PD()
        },
        onClick: DD => {
          var JD;
          null !== (JD = pD.current) && void 0 !== JD && JD.contains(DD.target) || PD()
        },
        onFocus: DD => {
          var JD;
          const FD = null === BD.current ? null : tD.current.get(BD.current);
          !FD || FD.contains(DD.target) || null !== (JD = pD.current) && void 0 !== JD && JD.contains(DD.target) || PD()
        },
        children: [UD.length > 1 && (0, fD.jsx)("div", {
          ref: pD,
          className: "LobbyManageChips",
          children: (0, fD.jsx)(hD.c, {
            options: UD.map((DD => ({
              value: DD,
              label: (0, fD.jsx)(cD, {
                page: DD
              }),
              ariaLabel: FD(nD[DD].title)
            }))),
            value: VD,
            padTabs: "2",
            ariaLabel: FD("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: gD
          })
        }), (0, fD.jsx)("div", {
          ref: uD,
          className: zD()("LobbyManageInner", {
            Staging: MD
          }),
          children: UD.filter((DD => YD.has(DD))).map((JD => {
            const FD = JD === eD;
            return (0, fD.jsxs)("section", {
              ref: DD => {
                DD ? tD.current.set(JD, DD) : tD.current.delete(JD)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": FD || void 0,
              children: [UD.length > 1 && (0, fD.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": FD || void 0,
                "data-pad-unavailable": FD || void 0,
                children: (0, fD.jsx)(yD.e, {
                  label: (0, fD.jsx)(cD, {
                    page: JD
                  })
                })
              }), (0, fD.jsx)(ID, {
                page: JD,
                manage: DD.manage,
                leaderboard: DD.leaderboard,
                focusRequest: DD.focusRequest,
                onFocused: OD,
                ruleRowsShown: "rules" === JD ? ND : 1 / 0
              })]
            }, JD)
          }))
        })]
      })
    }

    function ZD(DD) {
      return void 0 === (null === DD || void 0 === DD ? void 0 : DD.page) ? null : {
        page: DD.page,
        seq: DD.seq
      }
    }

    function VD(DD) {
      let {
        leaderboard: JD
      } = DD;
      const FD = (0, uD.e)(),
        pD = (0, dD.f)((0, UD.c)()),
        zD = (0, xD.l)(),
        [jD, tD] = (0, kD.useState)((() => ZD(zD))),
        [eD, yD] = (0, kD.useState)(null);
      return (0, kD.useEffect)((() => {
        null === zD && (0, sD.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, kD.useEffect)((() => {
        null !== zD && (tD((DD => (null === DD || void 0 === DD ? void 0 : DD.seq) === zD.seq ? DD : ZD(zD))), void 0 !== zD.focusName && "players" === zD.page ? yD({
          name: zD.focusName,
          seq: zD.seq
        }) : (0, xD.i)(zD.seq))
      }), [null === zD || void 0 === zD ? void 0 : zD.seq]), null === FD ? null : (0, fD.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, fD.jsx)(CD, {
          pages: (0, dD.e)(FD.state, pD),
          manage: FD,
          leaderboard: JD,
          focusRequest: eD,
          onFocused: xD.i,
          landing: jD
        })
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);