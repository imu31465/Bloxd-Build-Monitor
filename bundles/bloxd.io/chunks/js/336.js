export const id = 336;
export const ids = [336];
export const modules = {
  43740: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      LobbyManageView: () => zY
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
      fY = bY(38449),
      CY = bY(1813),
      oY = bY(1914),
      FY = bY(43757),
      xY = bY(43760),
      KY = bY(43783),
      eY = bY(43792),
      DY = bY(43796),
      GY = bY(38046),
      AY = bY(38038),
      LY = bY(5275),
      mY = bY(1418);

    function PY(YY) {
      let {
        sectionRef: QY,
        held: bY,
        heading: lY,
        children: HY
      } = YY;
      return (0, mY.jsxs)("section", {
        ref: QY,
        className: "ScrollSection",
        "data-pad-initial-area": bY || void 0,
        children: [lY && (0, mY.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": bY || void 0,
          "data-pad-unavailable": bY || void 0,
          children: (0, mY.jsx)(LY.e, {
            label: lY
          })
        }), HY]
      })
    }
    var rY = bY(43577);
    const jY = {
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
      cY = 5,
      hY = (0, lY.memo)((function(YY) {
        let {
          page: QY,
          manage: bY,
          leaderboard: HY,
          focusRequest: vY,
          onFocused: qY,
          ruleRowsShown: BY
        } = YY;
        return "leaderboard" === QY ? (0, mY.jsx)(lY.Suspense, {
          fallback: (0, mY.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, mY.jsx)(oY.d, {})
          }),
          children: HY
        }) : "joining" === QY ? (0, mY.jsx)(KY.d, {
          manage: bY
        }) : "rules" === QY ? (0, mY.jsx)(eY.d, {
          manage: bY,
          rowsShown: BY
        }) : (0, mY.jsx)(xY.c, {
          manage: bY,
          focusRequest: vY,
          onFocused: qY
        })
      }));

    function wY(YY) {
      let {
        page: QY
      } = YY;
      const {
        t: bY
      } = (0, ZY.B)(), lY = jY[QY];
      return (0, mY.jsxs)(mY.Fragment, {
        children: [(0, mY.jsx)(CY.e, {
          name: lY.icon
        }), " ", bY(lY.title)]
      })
    }

    function dY(YY) {
      var QY;
      const {
        t: bY
      } = (0, ZY.B)(), {
        pages: vY,
        landing: qY
      } = YY, BY = (0, lY.useRef)(null), VY = (0, lY.useRef)(null), yY = (0, lY.useRef)(null), [CY] = (0, lY.useState)(null !== (QY = null === qY || void 0 === qY ? void 0 : qY.page) && void 0 !== QY ? QY : null), oY = null !== CY && vY.includes(CY) ? [CY, ...vY.filter((YY => YY !== CY))] : vY, [xY] = (0, lY.useState)((() => {
        const QY = (0, DY.b)((0, DY.d)(YY.manage.state.rules, (YY => YY.value)));
        return Math.max(1, Math.ceil(QY.length / cY))
      })), KY = oY.flatMap((YY => "rules" === YY ? Array(xY).fill(YY) : [YY])), eY = (0, FY.c)(1, KY.length), LY = KY.slice(0, eY), dY = new Set(LY), gY = eY < KY.length, zY = gY ? LY.filter((YY => "rules" === YY)).length * cY : 1 / 0, iY = (0, lY.useRef)(YY.focusRequest);
      iY.current = YY.focusRequest;
      const uY = (0, rY.e)({
          pages: vY,
          bodyRef: BY,
          innerRef: VY,
          tabsRef: yY,
          mountedCount: eY,
          lastMounted: gY ? KY[eY - 1] : null,
          placeFocused: YY => {
            const QY = document.activeElement,
              bY = iY.current,
              lY = null === bY ? null : YY.querySelector(`[data-lobby-manage-row="${CSS.escape(bY.name)}"]`);
            return !!(QY instanceof HTMLElement && null !== lY && void 0 !== lY && lY.contains(QY)) && (QY.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        OY = YY => {
          (0, HY.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: YY
          }), uY.jumpTo(YY)
        };
      (0, lY.useLayoutEffect)((() => {
        null !== qY && vY.includes(qY.page) && OY(qY.page)
      }), [null === qY || void 0 === qY ? void 0 : qY.seq]);
      const {
        onFocused: WY
      } = YY, {
        placeHeld: tY
      } = uY, EY = (0, lY.useCallback)((YY => {
        tY(), WY(YY)
      }), [WY]);
      return (0, mY.jsx)(AY.b, {
        children: (0, mY.jsxs)("div", {
          ref: BY,
          className: "LobbyManage",
          ...uY.scrollerProps,
          children: [vY.length > 1 && (0, mY.jsx)(GY.c, {
            tabs: vY.map((YY => ({
              value: YY,
              icon: jY[YY].icon,
              label: bY(jY[YY].title)
            }))),
            value: uY.lit,
            ariaLabel: bY("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: OY,
            rowRef: yY
          }), (0, mY.jsx)(fY.b, {}), (0, mY.jsx)("div", {
            ref: VY,
            className: pY()("ScrollSections", {
              Staging: gY
            }),
            children: vY.filter((YY => dY.has(YY))).map((QY => (0, mY.jsx)(PY, {
              sectionRef: uY.sectionRef(QY),
              held: QY === uY.held,
              heading: vY.length > 1 && (0, mY.jsx)(wY, {
                page: QY
              }),
              children: (0, mY.jsx)(hY, {
                page: QY,
                manage: YY.manage,
                leaderboard: YY.leaderboard,
                focusRequest: YY.focusRequest,
                onFocused: EY,
                ruleRowsShown: "rules" === QY ? zY : 1 / 0
              })
            }, QY)))
          })]
        })
      })
    }

    function gY(YY) {
      return void 0 === (null === YY || void 0 === YY ? void 0 : YY.page) ? null : {
        page: YY.page,
        seq: YY.seq
      }
    }

    function zY(YY) {
      let {
        leaderboard: QY
      } = YY;
      const bY = (0, VY.b)(),
        yY = (0, BY.k)((0, vY.e)()),
        pY = (0, qY.l)(),
        [ZY, fY] = (0, lY.useState)((() => gY(pY))),
        [CY, oY] = (0, lY.useState)(null);
      return (0, lY.useEffect)((() => {
        null === pY && (0, HY.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, lY.useEffect)((() => {
        null !== pY && (fY((YY => (null === YY || void 0 === YY ? void 0 : YY.seq) === pY.seq ? YY : gY(pY))), void 0 !== pY.focusName && "players" === pY.page ? oY({
          name: pY.focusName,
          seq: pY.seq
        }) : (0, qY.k)(pY.seq))
      }), [null === pY || void 0 === pY ? void 0 : pY.seq]), null === bY ? null : (0, mY.jsx)(dY, {
        pages: (0, BY.g)(bY.state, yY),
        manage: bY,
        leaderboard: QY,
        focusRequest: CY,
        onFocused: qY.k,
        landing: ZY
      })
    }
  },
  43577: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => HY
    });
    var lY = bY(64);

    function HY(YY) {
      let {
        pages: QY,
        bodyRef: bY,
        innerRef: HY,
        tabsRef: vY,
        mountedCount: qY,
        lastMounted: BY,
        placeFocused: VY
      } = YY;
      const yY = (0, lY.useRef)(new Map),
        [pY, ZY] = (0, lY.useState)(null),
        fY = (0, lY.useRef)(pY),
        CY = (0, lY.useRef)(0),
        [oY, FY] = (0, lY.useState)(QY[0]),
        xY = null !== pY && void 0 !== pY ? pY : QY.includes(oY) ? oY : QY[0],
        KY = (0, lY.useRef)(VY);
      KY.current = VY;
      const eY = YY => {
          fY.current = YY, ZY(YY)
        },
        DY = YY => {
          var QY;
          const lY = bY.current,
            HY = yY.current.get(YY);
          void 0 !== HY && (!0 !== (null === (QY = KY.current) || void 0 === QY ? void 0 : QY.call(KY, HY)) && (null === HY.previousElementSibling ? lY.scrollTop = 0 : HY.scrollIntoView({
            block: "start"
          })), CY.current = lY.scrollTop)
        },
        GY = () => {
          null !== fY.current && DY(fY.current)
        },
        AY = () => {
          const YY = bY.current,
            lY = YY.getBoundingClientRect().top,
            HY = QY.map((YY => {
              var QY, bY;
              return (null !== (QY = null === (bY = yY.current.get(YY)) || void 0 === bY ? void 0 : bY.getBoundingClientRect().top) && void 0 !== QY ? QY : 1 / 0) - lY
            })),
            vY = null === BY && YY.scrollTop + YY.clientHeight >= YY.scrollHeight - 1;
          FY(QY[function(YY, QY) {
            if (QY) return YY.length - 1;
            const bY = YY.findLastIndex((YY => YY <= 1));
            return Math.max(0, bY)
          }(HY, vY)])
        },
        LY = () => {
          null !== fY.current && (eY(null), AY())
        };
      (0, lY.useLayoutEffect)((() => {
        null === fY.current || QY.includes(fY.current) || LY()
      })), (0, lY.useLayoutEffect)((() => {
        const YY = fY.current;
        null !== YY && (null === BY || QY.indexOf(BY) < QY.indexOf(YY)) && DY(YY)
      }), [qY]), (0, lY.useEffect)((() => {
        const YY = new ResizeObserver(GY);
        return YY.observe(bY.current), YY.observe(HY.current), () => {
          YY.disconnect()
        }
      }), []);
      const mY = (0, lY.useRef)(new Map);
      return {
        lit: xY,
        held: pY,
        jumpTo: YY => {
          eY(YY), DY(YY)
        },
        placeHeld: GY,
        sectionRef: YY => {
          let QY = mY.current.get(YY);
          return void 0 === QY && (QY = QY => {
            QY ? yY.current.set(YY, QY) : yY.current.delete(YY)
          }, mY.current.set(YY, QY)), QY
        },
        scrollerProps: {
          onScroll: () => {
            null === fY.current ? AY() : Math.abs(bY.current.scrollTop - CY.current) > 1 && LY()
          },
          onClick: YY => {
            var QY;
            null !== (QY = vY.current) && void 0 !== QY && QY.contains(YY.target) || LY()
          },
          onFocus: YY => {
            var QY;
            const bY = null === fY.current ? null : yY.current.get(fY.current);
            !bY || bY.contains(YY.target) || null !== (QY = vY.current) && void 0 !== QY && QY.contains(YY.target) || LY()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);