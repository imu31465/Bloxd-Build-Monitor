export const id = 368;
export const ids = [368];
export const modules = {
  45721: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      LegacyLobbyManageView: () => mw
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
      ew = Uw(1853),
      Qw = Uw(1951),
      hw = Uw(5480),
      Ew = Uw(5074),
      Zw = Uw(44636);
    var gw = Uw(44643),
      Ww = Uw(44665),
      nw = Uw(44672),
      sw = Uw(44674),
      aw = Uw(1428);
    const Aw = {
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
      lw = 5,
      dw = (0, Fw.memo)((function(ww) {
        let {
          page: Pw,
          manage: Uw,
          leaderboard: Dw,
          focusRequest: uw,
          onFocused: jw,
          ruleRowsShown: pw
        } = ww;
        return "leaderboard" === Pw ? (0, aw.jsx)(Fw.Suspense, {
          fallback: (0, aw.jsx)("div", {
            className: "LobbyManageLoading",
            children: (0, aw.jsx)(Qw.d, {})
          }),
          children: Dw
        }) : "joining" === Pw ? (0, aw.jsx)(Ww.b, {
          manage: Uw
        }) : "rules" === Pw ? (0, aw.jsx)(nw.c, {
          manage: Uw,
          rowsShown: pw
        }) : (0, aw.jsx)(gw.c, {
          manage: Uw,
          focusRequest: uw,
          onFocused: jw
        })
      }));

    function Hw(ww) {
      let {
        page: Pw
      } = ww;
      const {
        t: Uw
      } = (0, tw.F)(), Fw = Aw[Pw];
      return (0, aw.jsxs)(aw.Fragment, {
        children: [(0, aw.jsx)(ew.b, {
          name: Fw.icon
        }), " ", (0, aw.jsx)("span", {
          className: "LobbyManagePageTitle",
          children: Uw(Fw.title)
        })]
      })
    }

    function qw(ww) {
      var Pw;
      const {
        t: Uw
      } = (0, tw.F)(), {
        pages: uw,
        landing: jw
      } = ww, pw = (0, Fw.useRef)(null), ow = (0, Fw.useRef)(null), Lw = (0, Fw.useRef)(null), ew = (0, Fw.useRef)(new Map), [Qw, gw] = (0, Fw.useState)(null), Ww = (0, Fw.useRef)(Qw), nw = (0, Fw.useRef)(0), [qw, Mw] = (0, Fw.useState)(uw[0]), mw = null !== Qw && void 0 !== Qw ? Qw : uw.includes(qw) ? qw : uw[0], [fw] = (0, Fw.useState)(null !== (Pw = null === jw || void 0 === jw ? void 0 : jw.page) && void 0 !== Pw ? Pw : null), Bw = null !== fw && uw.includes(fw) ? [fw, ...uw.filter((ww => ww !== fw))] : uw, [zw] = (0, Fw.useState)((() => {
        const Pw = (0, sw.e)((0, sw.h)(ww.manage.state.rules, (ww => ww.value)));
        return Math.max(1, Math.ceil(Pw.length / lw))
      })), Yw = Bw.flatMap((ww => "rules" === ww ? Array(zw).fill(ww) : [ww])), Sw = (0, Zw.e)(1, Yw.length), iw = Yw.slice(0, Sw), kw = new Set(iw), xw = Sw < Yw.length, Gw = xw ? iw.filter((ww => "rules" === ww)).length * lw : 1 / 0, vw = (0, Fw.useRef)(ww.focusRequest);
      vw.current = ww.focusRequest;
      const Cw = ww => {
          Ww.current = ww, gw(ww)
        },
        yw = () => {
          var ww, Pw;
          pw.current.style.scrollPaddingTop = `${null!==(ww=null===(Pw=Lw.current)||void 0===Pw?void 0:Pw.offsetHeight)&&void 0!==ww?ww:0}px`
        },
        Rw = ww => {
          const Pw = pw.current,
            Uw = ew.current.get(ww);
          if (void 0 === Uw) return;
          const Fw = document.activeElement,
            Dw = vw.current,
            uw = null === Dw ? null : Uw.querySelector(`[data-lobby-manage-row="${CSS.escape(Dw.name)}"]`);
          yw(), Fw instanceof HTMLElement && null !== uw && void 0 !== uw && uw.contains(Fw) ? Fw.scrollIntoView({
            block: "center"
          }) : null === Uw.previousElementSibling ? Pw.scrollTop = 0 : Uw.scrollIntoView({
            block: "start"
          }), nw.current = Pw.scrollTop
        },
        Ow = ww => {
          (0, Dw.reportAnalyticsClick)({
            id: "lobby_manage.page",
            value: ww
          }), Cw(ww), Rw(ww)
        },
        Tw = () => {
          var ww, Pw;
          const Uw = pw.current,
            Fw = Uw.getBoundingClientRect().top + (null !== (ww = null === (Pw = Lw.current) || void 0 === Pw ? void 0 : Pw.offsetHeight) && void 0 !== ww ? ww : 0),
            Dw = uw.map((ww => {
              var Pw, Uw;
              return (null !== (Pw = null === (Uw = ew.current.get(ww)) || void 0 === Uw ? void 0 : Uw.getBoundingClientRect().top) && void 0 !== Pw ? Pw : 1 / 0) - Fw
            })),
            jw = !xw && Uw.scrollTop + Uw.clientHeight >= Uw.scrollHeight - 1;
          Mw(uw[function(ww, Pw) {
            if (Pw) return ww.length - 1;
            const Uw = ww.findLastIndex((ww => ww <= 1));
            return Math.max(0, Uw)
          }(Dw, jw)])
        },
        Jw = () => {
          null !== Ww.current && (Cw(null), Tw())
        };
      (0, Fw.useLayoutEffect)((() => {
        null !== jw && uw.includes(jw.page) && Ow(jw.page)
      }), [null === jw || void 0 === jw ? void 0 : jw.seq]), (0, Fw.useLayoutEffect)((() => {
        null === Ww.current || uw.includes(Ww.current) || Jw()
      }));
      const {
        onFocused: Vw
      } = ww, rw = (0, Fw.useCallback)((ww => {
        null !== Ww.current && Rw(Ww.current), Vw(ww)
      }), [Vw]);
      (0, Fw.useLayoutEffect)((() => {
        const ww = Ww.current;
        null !== ww && (!xw || uw.indexOf(Yw[Sw - 1]) < uw.indexOf(ww)) && Rw(ww)
      }), [Sw]), (0, Fw.useEffect)((() => {
        const ww = new ResizeObserver((() => {
          null !== Ww.current ? Rw(Ww.current) : yw()
        }));
        return ww.observe(pw.current), ww.observe(ow.current), () => {
          ww.disconnect()
        }
      }), []), (0, Fw.useLayoutEffect)((() => {
        const ww = Lw.current,
          Pw = null === ww || void 0 === ww ? void 0 : ww.querySelector(".SegmentedToggleOptionSelected");
        Pw && (ww.scrollLeft = Math.min(Pw.offsetLeft, Math.max(ww.scrollLeft, Pw.offsetLeft + Pw.offsetWidth - ww.clientWidth)))
      }), [mw]);
      return (0, aw.jsxs)("div", {
        ref: pw,
        className: "MenuBody LobbyManageBody",
        onScroll: () => {
          null === Ww.current ? Tw() : Math.abs(pw.current.scrollTop - nw.current) > 1 && Jw()
        },
        onClick: ww => {
          var Pw;
          null !== (Pw = Lw.current) && void 0 !== Pw && Pw.contains(ww.target) || Jw()
        },
        onFocus: ww => {
          var Pw;
          const Uw = null === Ww.current ? null : ew.current.get(Ww.current);
          !Uw || Uw.contains(ww.target) || null !== (Pw = Lw.current) && void 0 !== Pw && Pw.contains(ww.target) || Jw()
        },
        children: [uw.length > 1 && (0, aw.jsx)("div", {
          ref: Lw,
          className: "LobbyManageChips",
          children: (0, aw.jsx)(Ew.c, {
            options: uw.map((ww => ({
              value: ww,
              label: (0, aw.jsx)(Hw, {
                page: ww
              }),
              ariaLabel: Uw(Aw[ww].title)
            }))),
            value: mw,
            padTabs: "2",
            ariaLabel: Uw("lobbyManageEntry:manageLobby"),
            reselectable: !0,
            onChange: Ow
          })
        }), (0, aw.jsx)("div", {
          ref: ow,
          className: Kw()("LobbyManageInner", {
            Staging: xw
          }),
          children: uw.filter((ww => kw.has(ww))).map((Pw => {
            const Uw = Pw === Qw;
            return (0, aw.jsxs)("section", {
              ref: ww => {
                ww ? ew.current.set(Pw, ww) : ew.current.delete(Pw)
              },
              className: "LobbyManageSection",
              "data-pad-initial-area": Uw || void 0,
              children: [uw.length > 1 && (0, aw.jsx)("div", {
                className: "LobbyManageSectionHeading",
                "data-pad-focusable": Uw || void 0,
                "data-pad-unavailable": Uw || void 0,
                children: (0, aw.jsx)(hw.e, {
                  label: (0, aw.jsx)(Hw, {
                    page: Pw
                  })
                })
              }), (0, aw.jsx)(dw, {
                page: Pw,
                manage: ww.manage,
                leaderboard: ww.leaderboard,
                focusRequest: ww.focusRequest,
                onFocused: rw,
                ruleRowsShown: "rules" === Pw ? Gw : 1 / 0
              })]
            }, Pw)
          }))
        })]
      })
    }

    function Mw(ww) {
      return void 0 === (null === ww || void 0 === ww ? void 0 : ww.page) ? null : {
        page: ww.page,
        seq: ww.seq
      }
    }

    function mw(ww) {
      let {
        leaderboard: Pw
      } = ww;
      const Uw = (0, ow.c)(),
        Lw = (0, pw.f)((0, uw.b)()),
        Kw = (0, jw.o)(),
        [tw, ew] = (0, Fw.useState)((() => Mw(Kw))),
        [Qw, hw] = (0, Fw.useState)(null);
      return (0, Fw.useEffect)((() => {
        null === Kw && (0, Dw.reportAnalyticsClick)({
          id: "lobby_manage.open",
          value: "menu_tab"
        })
      }), []), (0, Fw.useEffect)((() => {
        null !== Kw && (ew((ww => (null === ww || void 0 === ww ? void 0 : ww.seq) === Kw.seq ? ww : Mw(Kw))), void 0 !== Kw.focusName && "players" === Kw.page ? hw({
          name: Kw.focusName,
          seq: Kw.seq
        }) : (0, jw.k)(Kw.seq))
      }), [null === Kw || void 0 === Kw ? void 0 : Kw.seq]), null === Uw ? null : (0, aw.jsx)("div", {
        className: "LobbyManage Menu",
        children: (0, aw.jsx)(qw, {
          pages: (0, pw.e)(Uw.state, Lw),
          manage: Uw,
          leaderboard: Pw,
          focusRequest: Qw,
          onFocused: jw.k,
          landing: tw
        })
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);