export const id = 357;
export const ids = [357];
export const modules = {
  44629: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      LobbyManageView: () => Yw
    });
    var Fw = Uw(76),
      Dw = Uw(1972),
      uw = Uw(42349),
      jw = Uw(4341),
      pw = Uw(4344),
      ow = Uw(42186),
      Lw = Uw(1390),
      Kw = Uw.n(Lw),
      tw = Uw(1527),
      ew = Uw(38765),
      Qw = Uw(1853),
      hw = Uw(1951),
      Ew = Uw(44636),
      Zw = Uw(44643),
      gw = Uw(44665),
      Ww = Uw(44672),
      nw = Uw(44674),
      sw = Uw(38293),
      aw = Uw(38285),
      Aw = Uw(5480),
      lw = Uw(1428);

    function dw(ww) {
      let {
        sectionRef: Pw,
        held: Uw,
        heading: Fw,
        children: Dw
      } = ww;
      return (0, lw.jsxs)("section", {
        ref: Pw,
        className: "ScrollSection",
        "data-pad-initial-area": Uw || void 0,
        children: [Fw && (0, lw.jsx)("div", {
          className: "ScrollSectionHeading",
          "data-pad-focusable": Uw || void 0,
          "data-pad-unavailable": Uw || void 0,
          children: (0, lw.jsx)(Aw.e, {
            label: Fw
          })
        }), Dw]
      })
    }
    var Hw = Uw(44478);
    const qw = {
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
      Mw = 5,
      mw = (0, Fw.memo)((function(ww) {
        let {
          page: Pw,
          manage: Uw,
          leaderboard: Dw,
          focusRequest: uw,
          onFocused: jw,
          ruleRowsShown: pw
        } = ww;
        return "leaderboard" === Pw ? (0, lw.jsx)(Fw.Suspense, {
          fallback: (0, lw.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, lw.jsx)(hw.d, {})
          }),
          children: Dw
        }) : "joining" === Pw ? (0, lw.jsx)(gw.b, {
          manage: Uw
        }) : "rules" === Pw ? (0, lw.jsx)(Ww.c, {
          manage: Uw,
          rowsShown: pw
        }) : (0, lw.jsx)(Zw.c, {
          manage: Uw,
          focusRequest: uw,
          onFocused: jw
        })
      }));

    function fw(ww) {
      let {
        page: Pw
      } = ww;
      const {
        t: Uw
      } = (0, tw.F)(), Fw = qw[Pw];
      return (0, lw.jsxs)(lw.Fragment, {
        children: [(0, lw.jsx)(Qw.b, {
          name: Fw.icon
        }), " ", Uw(Fw.title)]
      })
    }

    function Bw(ww) {
      var Pw;
      const {
        t: Uw
      } = (0, tw.F)(), {
        pages: uw,
        landing: jw
      } = ww, pw = (0, Fw.useRef)(null), ow = (0, Fw.useRef)(null), Lw = (0, Fw.useRef)(null), [Qw] = (0, Fw.useState)(null !== (Pw = null === jw || void 0 === jw ? void 0 : jw.page) && void 0 !== Pw ? Pw : null), hw = null !== Qw && uw.includes(Qw) ? [Qw, ...uw.filter((ww => ww !== Qw))] : uw, [Zw] = (0, Fw.useState)((() => {
        const Pw = (0, nw.e)((0, nw.h)(ww.manage.state.rules, (ww => ww.value)));
        return Math.max(1, Math.ceil(Pw.length / Mw))
      })), gw = hw.flatMap((ww => "rules" === ww ? Array(Zw).fill(ww) : [ww])), Ww = (0, Ew.e)(1, gw.length), Aw = gw.slice(0, Ww), Bw = new Set(Aw), zw = Ww < gw.length, Yw = zw ? Aw.filter((ww => "rules" === ww)).length * Mw : 1 / 0, Sw = (0, Fw.useRef)(ww.focusRequest);
      Sw.current = ww.focusRequest;
      const iw = (0, Hw.c)({
          pages: uw,
          bodyRef: pw,
          innerRef: ow,
          tabsRef: Lw,
          mountedCount: Ww,
          lastMounted: zw ? gw[Ww - 1] : null,
          placeFocused: ww => {
            const Pw = document.activeElement,
              Uw = Sw.current,
              Fw = null === Uw ? null : ww.querySelector(`[data-lobby-manage-row="${CSS.escape(Uw.name)}"]`);
            return !!(Pw instanceof HTMLElement && null !== Fw && void 0 !== Fw && Fw.contains(Pw)) && (Pw.scrollIntoView({
              block: "center"
            }), !0)
          }
        }),
        kw = ww => {
          (0, Dw.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: ww
          }), iw.jumpTo(ww)
        };
      (0, Fw.useLayoutEffect)((() => {
        null !== jw && uw.includes(jw.page) && kw(jw.page)
      }), [null === jw || void 0 === jw ? void 0 : jw.seq]);
      const {
        onFocused: xw
      } = ww, {
        placeHeld: Gw
      } = iw, vw = (0, Fw.useCallback)((ww => {
        Gw(), xw(ww)
      }), [xw]);
      return (0, lw.jsx)(aw.b, {
        children: (0, lw.jsxs)("div", {
          ref: pw,
          className: "LobbyManage",
          ...iw.scrollerProps,
          children: [uw.length > 1 && (0, lw.jsx)(sw.e, {
            tabs: uw.map((ww => ({
              value: ww,
              icon: qw[ww].icon,
              label: Uw(qw[ww].title)
            }))),
            value: iw.lit,
            ariaLabel: Uw("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: kw,
            rowRef: Lw
          }), (0, lw.jsx)(ew.b, {}), (0, lw.jsx)("div", {
            ref: ow,
            className: Kw()("ScrollSections", {
              Staging: zw
            }),
            children: uw.filter((ww => Bw.has(ww))).map((Pw => (0, lw.jsx)(dw, {
              sectionRef: iw.sectionRef(Pw),
              held: Pw === iw.held,
              heading: uw.length > 1 && (0, lw.jsx)(fw, {
                page: Pw
              }),
              children: (0, lw.jsx)(mw, {
                page: Pw,
                manage: ww.manage,
                leaderboard: ww.leaderboard,
                focusRequest: ww.focusRequest,
                onFocused: vw,
                ruleRowsShown: "rules" === Pw ? Yw : 1 / 0
              })
            }, Pw)))
          })]
        })
      })
    }

    function zw(ww) {
      return void 0 === (null === ww || void 0 === ww ? void 0 : ww.page) ? null : {
        page: ww.page,
        seq: ww.seq
      }
    }

    function Yw(ww) {
      let {
        leaderboard: Pw
      } = ww;
      const Uw = (0, ow.c)(),
        Lw = (0, pw.f)((0, uw.b)()),
        Kw = (0, jw.o)(),
        [tw, ew] = (0, Fw.useState)((() => zw(Kw))),
        [Qw, hw] = (0, Fw.useState)(null);
      return (0, Fw.useEffect)((() => {
        null === Kw && (0, Dw.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, Fw.useEffect)((() => {
        null !== Kw && (ew((ww => (null === ww || void 0 === ww ? void 0 : ww.seq) === Kw.seq ? ww : zw(Kw))), void 0 !== Kw.focusName && "players" === Kw.page ? hw({
          name: Kw.focusName,
          seq: Kw.seq
        }) : (0, jw.k)(Kw.seq))
      }), [null === Kw || void 0 === Kw ? void 0 : Kw.seq]), null === Uw ? null : (0, lw.jsx)(Bw, {
        pages: (0, pw.e)(Uw.state, Lw),
        manage: Uw,
        leaderboard: Pw,
        focusRequest: Qw,
        onFocused: jw.k,
        landing: tw
      })
    }
  },
  44478: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw
    });
    var Fw = Uw(76);

    function Dw(ww) {
      let {
        pages: Pw,
        bodyRef: Uw,
        innerRef: Dw,
        tabsRef: uw,
        mountedCount: jw,
        lastMounted: pw,
        placeFocused: ow
      } = ww;
      const Lw = (0, Fw.useRef)(new Map),
        [Kw, tw] = (0, Fw.useState)(null),
        ew = (0, Fw.useRef)(Kw),
        Qw = (0, Fw.useRef)(0),
        [hw, Ew] = (0, Fw.useState)(Pw[0]),
        Zw = null !== Kw && void 0 !== Kw ? Kw : Pw.includes(hw) ? hw : Pw[0],
        gw = (0, Fw.useRef)(ow);
      gw.current = ow;
      const Ww = ww => {
          ew.current = ww, tw(ww)
        },
        nw = ww => {
          var Pw;
          const Fw = Uw.current,
            Dw = Lw.current.get(ww);
          void 0 !== Dw && (!0 !== (null === (Pw = gw.current) || void 0 === Pw ? void 0 : Pw.call(gw, Dw)) && (null === Dw.previousElementSibling ? Fw.scrollTop = 0 : Dw.scrollIntoView({
            block: "start"
          })), Qw.current = Fw.scrollTop)
        },
        sw = () => {
          null !== ew.current && nw(ew.current)
        },
        aw = () => {
          const ww = Uw.current,
            Fw = ww.getBoundingClientRect().top,
            Dw = Pw.map((ww => {
              var Pw, Uw;
              return (null !== (Pw = null === (Uw = Lw.current.get(ww)) || void 0 === Uw ? void 0 : Uw.getBoundingClientRect().top) && void 0 !== Pw ? Pw : 1 / 0) - Fw
            })),
            uw = null === pw && ww.scrollTop + ww.clientHeight >= ww.scrollHeight - 1;
          Ew(Pw[function(ww, Pw) {
            if (Pw) return ww.length - 1;
            const Uw = ww.findLastIndex((ww => ww <= 1));
            return Math.max(0, Uw)
          }(Dw, uw)])
        },
        Aw = () => {
          null !== ew.current && (Ww(null), aw())
        };
      (0, Fw.useLayoutEffect)((() => {
        null === ew.current || Pw.includes(ew.current) || Aw()
      })), (0, Fw.useLayoutEffect)((() => {
        const ww = ew.current;
        null !== ww && (null === pw || Pw.indexOf(pw) < Pw.indexOf(ww)) && nw(ww)
      }), [jw]), (0, Fw.useEffect)((() => {
        const ww = new ResizeObserver(sw);
        return ww.observe(Uw.current), ww.observe(Dw.current), () => {
          ww.disconnect()
        }
      }), []);
      const lw = (0, Fw.useRef)(new Map);
      return {
        lit: Zw,
        held: Kw,
        jumpTo: ww => {
          Ww(ww), nw(ww)
        },
        placeHeld: sw,
        sectionRef: ww => {
          let Pw = lw.current.get(ww);
          return void 0 === Pw && (Pw = Pw => {
            Pw ? Lw.current.set(ww, Pw) : Lw.current.delete(ww)
          }, lw.current.set(ww, Pw)), Pw
        },
        scrollerProps: {
          onScroll: () => {
            null === ew.current ? aw() : Math.abs(Uw.current.scrollTop - Qw.current) > 1 && Aw()
          },
          onClick: ww => {
            var Pw;
            null !== (Pw = uw.current) && void 0 !== Pw && Pw.contains(ww.target) || Aw()
          },
          onFocus: ww => {
            var Pw;
            const Uw = null === ew.current ? null : Lw.current.get(ew.current);
            !Uw || Uw.contains(ww.target) || null !== (Pw = uw.current) && void 0 !== Pw && Pw.contains(ww.target) || Aw()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);