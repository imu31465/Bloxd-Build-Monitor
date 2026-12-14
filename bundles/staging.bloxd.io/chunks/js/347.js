export const id = 347;
export const ids = [347];
export const modules = {
  44848: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      LegacyLobbyManageView: () => hY
    });
    var lY = bY(64),
      HY = bY(1932),
      vY = bY(42036),
      qY = bY(4186),
      BY = bY(4193),
      VY = bY(43749),
      yY = bY(1391),
      pY = bY.n(yY),
      ZY = bY(1517),
      fY = bY(1813),
      CY = bY(1914),
      oY = bY(5275),
      FY = bY(4846),
      xY = bY(43757);
    var KY = bY(43760),
      eY = bY(43783),
      DY = bY(43792),
      GY = bY(43796),
      AY = bY(1418);
    const LY = {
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
      mY = 5,
      PY = (0, lY.memo)((function(YY) {
        let {
          page: QY,
          manage: bY,
          leaderboard: HY,
          focusRequest: vY,
          onFocused: qY,
          ruleRowsShown: BY
        } = YY;
        return "leaderboard" === QY ? (0, AY.jsx)(lY.Suspense, {
          fallback: (0, AY.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, AY.jsx)(CY.d, {})
          }),
          children: HY
        }) : "joining" === QY ? (0, AY.jsx)(eY.d, {
          manage: bY
        }) : "rules" === QY ? (0, AY.jsx)(DY.d, {
          manage: bY,
          rowsShown: BY
        }) : (0, AY.jsx)(KY.c, {
          manage: bY,
          focusRequest: vY,
          onFocused: qY
        })
      }));

    function rY(YY) {
      let {
        page: QY
      } = YY;
      const {
        t: bY
      } = (0, ZY.B)(), lY = LY[QY];
      return (0, AY.jsxs)(AY.Fragment, {
        children: [(0, AY.jsx)(fY.e, {
          name: lY.icon
        }), " ", (0, AY.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: bY(lY.title)
        })]
      })
    }

    function jY(YY) {
      var QY;
      const {
        t: bY
      } = (0, ZY.B)(), {
        pages: vY,
        landing: qY
      } = YY, BY = (0, lY.useRef)(null), VY = (0, lY.useRef)(null), yY = (0, lY.useRef)(null), fY = (0, lY.useRef)(new Map), [CY, KY] = (0, lY.useState)(null), eY = (0, lY.useRef)(CY), DY = (0, lY.useRef)(0), [jY, cY] = (0, lY.useState)(vY[0]), hY = null !== CY && void 0 !== CY ? CY : vY.includes(jY) ? jY : vY[0], [wY] = (0, lY.useState)(null !== (QY = null === qY || void 0 === qY ? void 0 : qY.page) && void 0 !== QY ? QY : null), dY = null !== wY && vY.includes(wY) ? [wY, ...vY.filter((YY => YY !== wY))] : vY, [gY] = (0, lY.useState)((() => {
        const QY = (0, GY.b)((0, GY.d)(YY.manage.state.rules, (YY => YY.value)));
        return Math.max(1, Math.ceil(QY.length / mY))
      })), zY = dY.flatMap((YY => "rules" === YY ? Array(gY).fill(YY) : [YY])), iY = (0, xY.c)(1, zY.length), uY = zY.slice(0, iY), OY = new Set(uY), WY = iY < zY.length, tY = WY ? uY.filter((YY => "rules" === YY)).length * mY : 1 / 0, EY = (0, lY.useRef)(YY.focusRequest);
      EY.current = YY.focusRequest;
      const UY = YY => {
          eY.current = YY, KY(YY)
        },
        NY = () => {
          var YY, QY;
          BY.current.style.scrollPaddingTop = `${null!==(YY=null===(QY=yY.current)||void 0===QY?void 0:QY.offsetHeight)&&void 0!==YY?YY:0}px`
        },
        IY = YY => {
          const QY = BY.current,
            bY = fY.current.get(YY);
          if (void 0 === bY) return;
          const lY = document.activeElement,
            HY = EY.current,
            vY = null === HY ? null : bY.querySelector(`[data-lobby-manage-row="${CSS.escape(HY.name)}"]`);
          NY(), lY instanceof HTMLElement && null !== vY && void 0 !== vY && vY.contains(lY) ? lY.scrollIntoView({
            block: "center"
          }) : null === bY.previousElementSibling ? QY.scrollTop = 0 : bY.scrollIntoView({
            block: "start"
          }), DY.current = QY.scrollTop
        },
        sY = YY => {
          (0, HY.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: YY
          }), UY(YY), IY(YY)
        },
        nY = () => {
          var YY, QY;
          const bY = BY.current,
            lY = bY.getBoundingClientRect().top + (null !== (YY = null === (QY = yY.current) || void 0 === QY ? void 0 : QY.offsetHeight) && void 0 !== YY ? YY : 0),
            HY = vY.map((YY => {
              var QY, bY;
              return (null !== (QY = null === (bY = fY.current.get(YY)) || void 0 === bY ? void 0 : bY.getBoundingClientRect().top) && void 0 !== QY ? QY : 1 / 0) - lY
            })),
            qY = !WY && bY.scrollTop + bY.clientHeight >= bY.scrollHeight - 1;
          cY(vY[function(YY, QY) {
            if (QY) return YY.length - 1;
            const bY = YY.findLastIndex((YY => YY <= 1));
            return Math.max(0, bY)
          }(HY, qY)])
        },
        MY = () => {
          null !== eY.current && (UY(null), nY())
        };
      (0, lY.useLayoutEffect)((() => {
        null !== qY && vY.includes(qY.page) && sY(qY.page)
      }), [null === qY || void 0 === qY ? void 0 : qY.seq]), (0, lY.useLayoutEffect)((() => {
        null === eY.current || vY.includes(eY.current) || MY()
      }));
      const {
        onFocused: aY
      } = YY, XY = (0, lY.useCallback)((YY => {
        null !== eY.current && IY(eY.current), aY(YY)
      }), [aY]);
      (0, lY.useLayoutEffect)((() => {
        const YY = eY.current;
        null !== YY && (!WY || vY.indexOf(zY[iY - 1]) < vY.indexOf(YY)) && IY(YY)
      }), [iY]), (0, lY.useEffect)((() => {
        const YY = new ResizeObserver((() => {
          null !== eY.current ? IY(eY.current) : NY()
        }));
        return YY.observe(BY.current), YY.observe(VY.current), () => {
          YY.disconnect()
        }
      }), []), (0, lY.useLayoutEffect)((() => {
        const YY = yY.current,
          QY = null === YY || void 0 === YY ? void 0 : YY.querySelector(".SegmentedToggleOptionSelected");
        QY && (YY.scrollLeft = Math.min(QY.offsetLeft, Math.max(YY.scrollLeft, QY.offsetLeft + QY.offsetWidth - YY.clientWidth)))
      }), [hY]);
      return (0, AY.jsxs)("div", {
        ref: BY,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === eY.current ? nY() : Math.abs(BY.current.scrollTop - DY.current) > 1 && MY()
        },
        onClick: YY => {
          var QY;
          null !== (QY = yY.current) && void 0 !== QY && QY.contains(YY.target) || MY()
        },
        onFocus: YY => {
          var QY;
          const bY = null === eY.current ? null : fY.current.get(eY.current);
          !bY || bY.contains(YY.target) || null !== (QY = yY.current) && void 0 !== QY && QY.contains(YY.target) || MY()
        },
        children: [vY.length > 1 && (0, AY.jsx)("div", {
          ref: yY,
          className: "LobbyManageChips",
          children: (0, AY.jsx)(FY.e, {
            options: vY.map((YY => ({
              value: YY,
              label: (0, AY.jsx)(rY, {
                page: YY
              }),
              ariaLabel: bY(LY[YY].title)
            }))),
            value: hY,
            padTabs: "2",
            ariaLabel: bY("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: sY
          })
        }), (0, AY.jsx)("div", {
          ref: VY,
          className: pY()("LobbyManageInner", {
            Staging: WY
          }),
          children: vY.filter((YY => OY.has(YY))).map((QY => {
            const bY = QY === CY;
            return (0, AY.jsxs)("section", {
              ref: YY => {
                YY ? fY.current.set(QY, YY) : fY.current.delete(QY)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": bY || void 0,
              children: [vY.length > 1 && (0, AY.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": bY || void 0,
                "data-pad-unavailable": bY || void 0,
                children: (0, AY.jsx)(oY.e, {
                  label: (0, AY.jsx)(rY, {
                    page: QY
                  })
                })
              }), (0, AY.jsx)(PY, {
                page: QY,
                manage: YY.manage,
                leaderboard: YY.leaderboard,
                focusRequest: YY.focusRequest,
                onFocused: XY,
                ruleRowsShown: "rules" === QY ? tY : 1 / 0
              })]
            }, QY)
          }))
        })]
      })
    }

    function cY(YY) {
      return void 0 === (null === YY || void 0 === YY ? void 0 : YY.page) ? null : {
        page: YY.page,
        seq: YY.seq
      }
    }

    function hY(YY) {
      let {
        leaderboard: QY
      } = YY;
      const bY = (0, VY.b)(),
        yY = (0, BY.k)((0, vY.e)()),
        pY = (0, qY.l)(),
        [ZY, fY] = (0, lY.useState)((() => cY(pY))),
        [CY, oY] = (0, lY.useState)(null);
      return (0, lY.useEffect)((() => {
        null === pY && (0, HY.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, lY.useEffect)((() => {
        null !== pY && (fY((YY => (null === YY || void 0 === YY ? void 0 : YY.seq) === pY.seq ? YY : cY(pY))), void 0 !== pY.focusName && "players" === pY.page ? oY({
          name: pY.focusName,
          seq: pY.seq
        }) : (0, qY.k)(pY.seq))
      }), [null === pY || void 0 === pY ? void 0 : pY.seq]), null === bY ? null : (0, AY.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, AY.jsx)(jY, {
          pages: (0, BY.g)(bY.state, yY),
          manage: bY,
          leaderboard: QY,
          focusRequest: CY,
          onFocused: qY.k,
          landing: ZY
        })
      })
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);