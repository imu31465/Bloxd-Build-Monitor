export const id = 336;
export const ids = [336];
export const modules = {
  43492: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      LobbyManageView: () => np
    });
    var Zp = gp(64),
      Tp = gp(1981),
      zp = gp(41785),
      Op = gp(4260),
      Dp = gp(4264),
      ap = gp(43498),
      Bp = gp(1396),
      Ip = gp.n(Bp),
      lp = gp(1521),
      bp = gp(38307),
      jp = gp(1875),
      qp = gp(1962),
      Cp = gp(43506),
      ip = gp(43510),
      Up = gp(43530),
      rp = gp(43539),
      dp = gp(43542),
      Vp = gp(37855),
      vp = gp(37850),
      Sp = gp(5366),
      Rp = gp(1620);

    function Fp(pp) {
      let {
        sectionRef: op,
        held: gp,
        heading: Zp,
        children: Tp
      } = pp;
      return (0, Rp.jsxs)("section", {
        ref: op,
        className: "ScrollSection",
        "data-pad-initial-area": gp || void 0,
        children: [Zp && (0, Rp.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": gp || void 0,
          "data-pad-unavailable": gp || void 0,
          children: (0, Rp.jsx)(Sp.f, {
            label: Zp
          })
        }), Tp]
      })
    }
    var Ap = gp(43332);
    const yp = {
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
      sp = 5,
      Jp = (0, Zp.memo)((function(pp) {
        let {
          page: op,
          manage: gp,
          leaderboard: Tp,
          focusRequest: zp,
          onFocused: Op,
          ruleRowsShown: Dp
        } = pp;
        return "leaderboard" === op ? (0, Rp.jsx)(Zp.Suspense, {
          fallback: (0, Rp.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, Rp.jsx)(qp.d, {})
          }),
          children: Tp
        }) : "joining" === op ? (0, Rp.jsx)(Up.c, {
          manage: gp
        }) : "rules" === op ? (0, Rp.jsx)(rp.c, {
          manage: gp,
          rowsShown: Dp
        }) : (0, Rp.jsx)(ip.e, {
          manage: gp,
          focusRequest: zp,
          onFocused: Op
        })
      }));

    function Lp(pp) {
      let {
        page: op
      } = pp;
      const {
        t: gp
      } = (0, lp.D)(), Zp = yp[op];
      return (0, Rp.jsxs)(Rp.Fragment, {
        children: [(0, Rp.jsx)(jp.e, {
          name: Zp.icon
        }), " ", gp(Zp.title)]
      })
    }

    function kp(pp) {
      var op;
      const {
        t: gp
      } = (0, lp.D)(), {
        pages: zp,
        landing: Op
      } = pp, Dp = (0, Zp.useRef)(null), ap = (0, Zp.useRef)(null), Bp = (0, Zp.useRef)(null), [jp] = (0, Zp.useState)(null !== (op = null === Op || void 0 === Op ? void 0 : Op.page) && void 0 !== op ? op : null), qp = null !== jp && zp.includes(jp) ? [jp, ...zp.filter((pp => pp !== jp))] : zp, [ip] = (0, Zp.useState)((() => {
        const op = (0, dp.b)((0, dp.e)(pp.manage.state.rules, (pp => pp.value)));
        return Math.max(1, Math.ceil(op.length / sp))
      })), Up = qp.flatMap((pp => "rules" === pp ? Array(ip).fill(pp) : [pp])), rp = (0, Cp.c)(1, Up.length), Sp = Up.slice(0, rp), kp = new Set(Sp), Mp = rp < Up.length, np = Mp ? Sp.filter((pp => "rules" === pp)).length * sp : 1 / 0, Xp = (0, Zp.useRef)(pp.focusRequest);
      Xp.current = pp.focusRequest;
      const mp = (0, Ap.b)({
          pages: zp,
          bodyRef: Dp,
          innerRef: ap,
          tabsRef: Bp,
          mountedCount: rp,
          lastMounted: Mp ? Up[rp - 1] : null,
          placeFocused: pp => {
            const op = document.activeElement,
              gp = Xp.current,
              Zp = null === gp ? null : pp.querySelector(`[data-lobby-manage-row="${CSS.escape(gp.name)}"]`);
            return !!(op instanceof HTMLElement && null !== Zp && void 0 !== Zp && Zp.contains(op)) && (op.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        Wp = pp => {
          (0, Tp.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: pp
          }), mp.jumpTo(pp)
        };
      (0, Zp.useLayoutEffect)((() => {
        null !== Op && zp.includes(Op.page) && Wp(Op.page)
      }), [null === Op || void 0 === Op ? void 0 : Op.seq]);
      const {
        onFocused: cp
      } = pp, {
        placeHeld: Gp
      } = mp, wp = (0, Zp.useCallback)((pp => {
        Gp(), cp(pp)
      }), [cp]);
      return (0, Rp.jsx)(vp.d, {
        children: (0, Rp.jsxs)("div", {
          ref: Dp,
          className: "LobbyManage",
          ...mp.scrollerProps,
          children: [zp.length > 1 && (0, Rp.jsx)(Vp.b, {
            tabs: zp.map((pp => ({
              value: pp,
              icon: yp[pp].icon,
              label: gp(yp[pp].title)
            }))),
            value: mp.lit,
            ariaLabel: gp("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: Wp,
            rowRef: Bp
          }), (0, Rp.jsx)(bp.d, {}), (0, Rp.jsx)("div", {
            ref: ap,
            className: Ip()("ScrollSections", {
              Staging: Mp
            }),
            children: zp.filter((pp => kp.has(pp))).map((op => (0, Rp.jsx)(Fp, {
              sectionRef: mp.sectionRef(op),
              held: op === mp.held,
              heading: zp.length > 1 && (0, Rp.jsx)(Lp, {
                page: op
              }),
              children: (0, Rp.jsx)(Jp, {
                page: op,
                manage: pp.manage,
                leaderboard: pp.leaderboard,
                focusRequest: pp.focusRequest,
                onFocused: wp,
                ruleRowsShown: "rules" === op ? np : 1 / 0
              })
            }, op)))
          })]
        })
      })
    }

    function Mp(pp) {
      return void 0 === (null === pp || void 0 === pp ? void 0 : pp.page) ? null : {
        page: pp.page,
        seq: pp.seq
      }
    }

    function np(pp) {
      let {
        leaderboard: op
      } = pp;
      const gp = (0, ap.b)(),
        Bp = (0, Dp.k)((0, zp.c)()),
        Ip = (0, Op.n)(),
        [lp, bp] = (0, Zp.useState)((() => Mp(Ip))),
        [jp, qp] = (0, Zp.useState)(null);
      return (0, Zp.useEffect)((() => {
        null === Ip && (0, Tp.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, Zp.useEffect)((() => {
        null !== Ip && (bp((pp => (null === pp || void 0 === pp ? void 0 : pp.seq) === Ip.seq ? pp : Mp(Ip))), void 0 !== Ip.focusName && "players" === Ip.page ? qp({
          name: Ip.focusName,
          seq: Ip.seq
        }) : (0, Op.m)(Ip.seq))
      }), [null === Ip || void 0 === Ip ? void 0 : Ip.seq]), null === gp ? null : (0, Rp.jsx)(kp, {
        pages: (0, Dp.h)(gp.state, Bp),
        manage: gp,
        leaderboard: op,
        focusRequest: jp,
        onFocused: Op.m,
        landing: lp
      })
    }
  },
  43332: (pp, op, gp) => {
    gp.d(op, {
      b: () => Tp
    });
    var Zp = gp(64);

    function Tp(pp) {
      let {
        pages: op,
        bodyRef: gp,
        innerRef: Tp,
        tabsRef: zp,
        mountedCount: Op,
        lastMounted: Dp,
        placeFocused: ap
      } = pp;
      const Bp = (0, Zp.useRef)(new Map),
        [Ip, lp] = (0, Zp.useState)(null),
        bp = (0, Zp.useRef)(Ip),
        jp = (0, Zp.useRef)(0),
        [qp, Cp] = (0, Zp.useState)(op[0]),
        ip = null !== Ip && void 0 !== Ip ? Ip : op.includes(qp) ? qp : op[0],
        Up = (0, Zp.useRef)(ap);
      Up.current = ap;
      const rp = pp => {
          bp.current = pp, lp(pp)
        },
        dp = pp => {
          var op;
          const Zp = gp.current,
            Tp = Bp.current.get(pp);
          void 0 !== Tp && (!0 !== (null === (op = Up.current) || void 0 === op ? void 0 : op.call(Up, Tp)) && (null === Tp.previousElementSibling ? Zp.scrollTop = 0 : Tp.scrollIntoView({
            block: "start"
          })), jp.current = Zp.scrollTop)
        },
        Vp = () => {
          null !== bp.current && dp(bp.current)
        },
        vp = () => {
          const pp = gp.current,
            Zp = pp.getBoundingClientRect().top,
            Tp = op.map((pp => {
              var op, gp;
              return (null !== (op = null === (gp = Bp.current.get(pp)) || void 0 === gp ? void 0 : gp.getBoundingClientRect().top) && void 0 !== op ? op : 1 / 0) - Zp
            })),
            zp = null === Dp && pp.scrollTop + pp.clientHeight >= pp.scrollHeight - 1;
          Cp(op[function(pp, op) {
            if (op) return pp.length - 1;
            const gp = pp.findLastIndex((pp => pp <= 1));
            return Math.max(0, gp)
          }(Tp, zp)])
        },
        Sp = () => {
          null !== bp.current && (rp(null), vp())
        };
      (0, Zp.useLayoutEffect)((() => {
        null === bp.current || op.includes(bp.current) || Sp()
      })), (0, Zp.useLayoutEffect)((() => {
        const pp = bp.current;
        null !== pp && (null === Dp || op.indexOf(Dp) < op.indexOf(pp)) && dp(pp)
      }), [Op]), (0, Zp.useEffect)((() => {
        const pp = new ResizeObserver(Vp);
        return pp.observe(gp.current), pp.observe(Tp.current), () => {
          pp.disconnect()
        }
      }), []);
      const Rp = (0, Zp.useRef)(new Map);
      return {
        lit: ip,
        held: Ip,
        jumpTo: pp => {
          rp(pp), dp(pp)
        },
        placeHeld: Vp,
        sectionRef: pp => {
          let op = Rp.current.get(pp);
          return void 0 === op && (op = op => {
            op ? Bp.current.set(pp, op) : Bp.current.delete(pp)
          }, Rp.current.set(pp, op)), op
        },
        scrollerProps: {
          onScroll: () => {
            null === bp.current ? vp() : Math.abs(gp.current.scrollTop - jp.current) > 1 && Sp()
          },
          onClick: pp => {
            var op;
            null !== (op = zp.current) && void 0 !== op && op.contains(pp.target) || Sp()
          },
          onFocus: pp => {
            var op;
            const gp = null === bp.current ? null : Bp.current.get(bp.current);
            !gp || gp.contains(pp.target) || null !== (op = zp.current) && void 0 !== op && op.contains(pp.target) || Sp()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);