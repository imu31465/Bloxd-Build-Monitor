export const id = 347;
export const ids = [347];
export const modules = {
  44611: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      LegacyLobbyManageView: () => Jp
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
      bp = gp(1875),
      jp = gp(1962),
      qp = gp(5366),
      Cp = gp(4904),
      ip = gp(43506);
    var Up = gp(43510),
      rp = gp(43530),
      dp = gp(43539),
      Vp = gp(43542),
      vp = gp(1620);
    const Sp = {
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
      Rp = 5,
      Fp = (0, Zp.memo)((function(pp) {
        let {
          page: op,
          manage: gp,
          leaderboard: Tp,
          focusRequest: zp,
          onFocused: Op,
          ruleRowsShown: Dp
        } = pp;
        return "leaderboard" === op ? (0, vp.jsx)(Zp.Suspense, {
          fallback: (0, vp.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, vp.jsx)(jp.d, {})
          }),
          children: Tp
        }) : "joining" === op ? (0, vp.jsx)(rp.c, {
          manage: gp
        }) : "rules" === op ? (0, vp.jsx)(dp.c, {
          manage: gp,
          rowsShown: Dp
        }) : (0, vp.jsx)(Up.e, {
          manage: gp,
          focusRequest: zp,
          onFocused: Op
        })
      }));

    function Ap(pp) {
      let {
        page: op
      } = pp;
      const {
        t: gp
      } = (0, lp.D)(), Zp = Sp[op];
      return (0, vp.jsxs)(vp.Fragment, {
        children: [(0, vp.jsx)(bp.e, {
          name: Zp.icon
        }), " ", (0, vp.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: gp(Zp.title)
        })]
      })
    }

    function yp(pp) {
      var op;
      const {
        t: gp
      } = (0, lp.D)(), {
        pages: zp,
        landing: Op
      } = pp, Dp = (0, Zp.useRef)(null), ap = (0, Zp.useRef)(null), Bp = (0, Zp.useRef)(null), bp = (0, Zp.useRef)(new Map), [jp, Up] = (0, Zp.useState)(null), rp = (0, Zp.useRef)(jp), dp = (0, Zp.useRef)(0), [yp, sp] = (0, Zp.useState)(zp[0]), Jp = null !== jp && void 0 !== jp ? jp : zp.includes(yp) ? yp : zp[0], [Lp] = (0, Zp.useState)(null !== (op = null === Op || void 0 === Op ? void 0 : Op.page) && void 0 !== op ? op : null), kp = null !== Lp && zp.includes(Lp) ? [Lp, ...zp.filter((pp => pp !== Lp))] : zp, [Mp] = (0, Zp.useState)((() => {
        const op = (0, Vp.b)((0, Vp.e)(pp.manage.state.rules, (pp => pp.value)));
        return Math.max(1, Math.ceil(op.length / Rp))
      })), np = kp.flatMap((pp => "rules" === pp ? Array(Mp).fill(pp) : [pp])), Xp = (0, ip.c)(1, np.length), mp = np.slice(0, Xp), Wp = new Set(mp), cp = Xp < np.length, Gp = cp ? mp.filter((pp => "rules" === pp)).length * Rp : 1 / 0, wp = (0, Zp.useRef)(pp.focusRequest);
      wp.current = pp.focusRequest;
      const Pp = pp => {
          rp.current = pp, Up(pp)
        },
        Hp = () => {
          var pp, op;
          Dp.current.style.scrollPaddingTop = `${null!==(pp=null===(op=Bp.current)||void 0===op?void 0:op.offsetHeight)&&void 0!==pp?pp:0}px`
        },
        Yp = pp => {
          const op = Dp.current,
            gp = bp.current.get(pp);
          if (void 0 === gp) return;
          const Zp = document.activeElement,
            Tp = wp.current,
            zp = null === Tp ? null : gp.querySelector(`[data-lobby-manage-row="${CSS.escape(Tp.name)}"]`);
          Hp(), Zp instanceof HTMLElement && null !== zp && void 0 !== zp && zp.contains(Zp) ? Zp.scrollIntoView({
            block: "center"
          }) : null === gp.previousElementSibling ? op.scrollTop = 0 : gp.scrollIntoView({
            block: "start"
          }), dp.current = op.scrollTop
        },
        xp = pp => {
          (0, Tp.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: pp
          }), Pp(pp), Yp(pp)
        },
        Qp = () => {
          var pp, op;
          const gp = Dp.current,
            Zp = gp.getBoundingClientRect().top + (null !== (pp = null === (op = Bp.current) || void 0 === op ? void 0 : op.offsetHeight) && void 0 !== pp ? pp : 0),
            Tp = zp.map((pp => {
              var op, gp;
              return (null !== (op = null === (gp = bp.current.get(pp)) || void 0 === gp ? void 0 : gp.getBoundingClientRect().top) && void 0 !== op ? op : 1 / 0) - Zp
            })),
            Op = !cp && gp.scrollTop + gp.clientHeight >= gp.scrollHeight - 1;
          sp(zp[function(pp, op) {
            if (op) return pp.length - 1;
            const gp = pp.findLastIndex((pp => pp <= 1));
            return Math.max(0, gp)
          }(Tp, Op)])
        },
        Ep = () => {
          null !== rp.current && (Pp(null), Qp())
        };
      (0, Zp.useLayoutEffect)((() => {
        null !== Op && zp.includes(Op.page) && xp(Op.page)
      }), [null === Op || void 0 === Op ? void 0 : Op.seq]), (0, Zp.useLayoutEffect)((() => {
        null === rp.current || zp.includes(rp.current) || Ep()
      }));
      const {
        onFocused: hp
      } = pp, tp = (0, Zp.useCallback)((pp => {
        null !== rp.current && Yp(rp.current), hp(pp)
      }), [hp]);
      (0, Zp.useLayoutEffect)((() => {
        const pp = rp.current;
        null !== pp && (!cp || zp.indexOf(np[Xp - 1]) < zp.indexOf(pp)) && Yp(pp)
      }), [Xp]), (0, Zp.useEffect)((() => {
        const pp = new ResizeObserver((() => {
          null !== rp.current ? Yp(rp.current) : Hp()
        }));
        return pp.observe(Dp.current), pp.observe(ap.current), () => {
          pp.disconnect()
        }
      }), []), (0, Zp.useLayoutEffect)((() => {
        const pp = Bp.current,
          op = null === pp || void 0 === pp ? void 0 : pp.querySelector(".SegmentedToggleOptionSelected");
        op && (pp.scrollLeft = Math.min(op.offsetLeft, Math.max(pp.scrollLeft, op.offsetLeft + op.offsetWidth - pp.clientWidth)))
      }), [Jp]);
      return (0, vp.jsxs)("div", {
        ref: Dp,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === rp.current ? Qp() : Math.abs(Dp.current.scrollTop - dp.current) > 1 && Ep()
        },
        onClick: pp => {
          var op;
          null !== (op = Bp.current) && void 0 !== op && op.contains(pp.target) || Ep()
        },
        onFocus: pp => {
          var op;
          const gp = null === rp.current ? null : bp.current.get(rp.current);
          !gp || gp.contains(pp.target) || null !== (op = Bp.current) && void 0 !== op && op.contains(pp.target) || Ep()
        },
        children: [zp.length > 1 && (0, vp.jsx)("div", {
          ref: Bp,
          className: "LobbyManageChips",
          children: (0, vp.jsx)(Cp.d, {
            options: zp.map((pp => ({
              value: pp,
              label: (0, vp.jsx)(Ap, {
                page: pp
              }),
              ariaLabel: gp(Sp[pp].title)
            }))),
            value: Jp,
            padTabs: "2",
            ariaLabel: gp("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: xp
          })
        }), (0, vp.jsx)("div", {
          ref: ap,
          className: Ip()("LobbyManageInner", {
            Staging: cp
          }),
          children: zp.filter((pp => Wp.has(pp))).map((op => {
            const gp = op === jp;
            return (0, vp.jsxs)("section", {
              ref: pp => {
                pp ? bp.current.set(op, pp) : bp.current.delete(op)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": gp || void 0,
              children: [zp.length > 1 && (0, vp.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": gp || void 0,
                "data-pad-unavailable": gp || void 0,
                children: (0, vp.jsx)(qp.f, {
                  label: (0, vp.jsx)(Ap, {
                    page: op
                  })
                })
              }), (0, vp.jsx)(Fp, {
                page: op,
                manage: pp.manage,
                leaderboard: pp.leaderboard,
                focusRequest: pp.focusRequest,
                onFocused: tp,
                ruleRowsShown: "rules" === op ? Gp : 1 / 0
              })]
            }, op)
          }))
        })]
      })
    }

    function sp(pp) {
      return void 0 === (null === pp || void 0 === pp ? void 0 : pp.page) ? null : {
        page: pp.page,
        seq: pp.seq
      }
    }

    function Jp(pp) {
      let {
        leaderboard: op
      } = pp;
      const gp = (0, ap.b)(),
        Bp = (0, Dp.k)((0, zp.c)()),
        Ip = (0, Op.n)(),
        [lp, bp] = (0, Zp.useState)((() => sp(Ip))),
        [jp, qp] = (0, Zp.useState)(null);
      return (0, Zp.useEffect)((() => {
        null === Ip && (0, Tp.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, Zp.useEffect)((() => {
        null !== Ip && (bp((pp => (null === pp || void 0 === pp ? void 0 : pp.seq) === Ip.seq ? pp : sp(Ip))), void 0 !== Ip.focusName && "players" === Ip.page ? qp({
          name: Ip.focusName,
          seq: Ip.seq
        }) : (0, Op.m)(Ip.seq))
      }), [null === Ip || void 0 === Ip ? void 0 : Ip.seq]), null === gp ? null : (0, vp.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, vp.jsx)(yp, {
          pages: (0, Dp.h)(gp.state, Bp),
          manage: gp,
          leaderboard: op,
          focusRequest: jp,
          onFocused: Op.m,
          landing: lp
        })
      })
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);