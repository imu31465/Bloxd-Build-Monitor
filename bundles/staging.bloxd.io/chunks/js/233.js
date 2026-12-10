export const id = 233;
export const ids = [233];
export const modules = {
  40138: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => xw
    });
    var us = Gs(67),
      ns = Gs(1826),
      cs = Gs(418),
      Es = Gs(734),
      Ks = Gs(1914),
      bs = Gs(1454),
      os = Gs(1842),
      Zs = Gs(1798),
      Us = Gs(4914);
    const Ps = {
      retries: 2,
      minTimeout: 2e3
    };
    var xs = Gs(1307),
      qs = Gs(1910),
      ks = Gs(1311),
      Qs = Gs(2277),
      Ms = Gs(1389),
      ls = Gs(394),
      Cs = Gs(4096),
      ms = Gs(5850),
      gs = Gs(1749),
      rs = Gs(1733),
      Ds = Gs(1817),
      ys = Gs(4416),
      Fs = Gs(4459),
      zs = Gs(16570),
      Os = Gs(3681),
      Is = Gs(1294),
      es = Gs.n(Is),
      Bs = Gs(1656),
      Hs = Gs(1481);

    function Ts(ss) {
      let {
        icon: ws,
        label: Gs,
        value: us,
        tone: ns
      } = ss;
      return (0, Hs.jsxs)("div", {
        className: `PlayerProfileStat PlayerProfileStat--${ns}`,
        children: [(0, Hs.jsx)(Bs.e, {
          name: ws,
          className: "PlayerProfileStatIcon"
        }), (0, Hs.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, Hs.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: Gs
          }), (0, Hs.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: us
          })]
        })]
      })
    }
    var hs = Gs(37162),
      Ss = Gs(6203);
    var ts = Gs(5450),
      Rs = Gs(1629),
      Ws = Gs(6361),
      Vs = Gs(6367),
      Ls = Gs(6352);

    function ps(ss, ws, Gs) {
      const us = [];
      for (let ns = Gs - (0, Ss.v)(Gs); ns + Ss.d > ws; ns -= Ss.d) {
        const cs = [];
        for (let us = ns; us < ns + Ss.d; us++) cs.push(us < ws || us > Gs ? null : {
          day: us,
          played: ss.has(us)
        });
        us.push({
          start: ns,
          days: cs
        })
      }
      return us
    }
    const vs = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function Ys(ss) {
      return ss instanceof HTMLElement && void 0 !== ss.dataset.day ? {
        element: ss,
        day: Number(ss.dataset.day)
      } : null
    }
    const as = (0, us.memo)((function(ss) {
        var ws, Gs, ns, Es;
        let {
          playDays: Ks,
          hidden: bs,
          extraPlayedDay: os,
          visibility: Zs,
          onVisibilityChange: Us,
          userContext: Ps,
          ownStreak: xs,
          streakSaveWaitMs: qs,
          lastInGameDays: ks,
          onStreakSaved: Qs
        } = ss;
        const {
          t: ls,
          selectedLanguage: Cs
        } = (0, Ms.B)(), [ms, gs] = (0, us.useState)("last12Months"), [rs, Ds] = (0, us.useState)(null), [ys, Fs] = (0, us.useState)(null), {
          played: zs,
          lastDay: Os
        } = (0, us.useMemo)((() => {
          const ss = new Set((0, Ss.r)(Ks));
          return null !== os && ss.add(os), {
            played: ss,
            lastDay: Math.max((0, Ss.o)(), ...ss)
          }
        }), [Ks, os]), Is = (0, us.useMemo)((() => new Set(null === xs || void 0 === xs ? void 0 : xs.savedPlayDays)), [null === xs || void 0 === xs ? void 0 : xs.savedPlayDays]), Bs = (0, us.useMemo)((() => new Set(null === xs || void 0 === xs ? void 0 : xs.frozenPlayDays)), [null === xs || void 0 === xs ? void 0 : xs.frozenPlayDays]), Ts = null !== (ws = null === xs || void 0 === xs ? void 0 : xs.streakSavePrice) && void 0 !== ws ? ws : null, hs = null !== (Gs = null === xs || void 0 === xs ? void 0 : xs.streakFreezePrice) && void 0 !== Gs ? Gs : null, as = null !== Ts, fs = (0, us.useMemo)((() => {
          if (!as) return null;
          const ss = function(ss, ws) {
            let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let us = ws - 1; us >= ws - Gs; us--)
              if (!ss.has(us)) return ss.has(us - 1) ? us : null;
            return null
          }(new Set((0, Ss.r)(Ks)), Os);
          return null !== ss && null !== ks && ss >= ks.first && ss <= ks.last ? null : ss
        }), [as, Ks, Os, ks]), Ns = null !== fs || null !== hs, [Xs, As] = (0, us.useState)(0), ds = (0, us.useMemo)((() => {
          var ss;
          const ws = null === ks ? null : null !== (ss = ks.endedAt) && void 0 !== ss ? ss : Date.now(),
            Gs = Math.max(Date.now() + qs, null === ws ? 0 : ws + 3e5);
          return Gs > Date.now() ? Gs : null
        }), [qs, ks, Ks, Xs]);
        (0, us.useEffect)((() => {
          if (null === ds || !Ns) return;
          const ss = setTimeout((() => {
            Qs().finally((() => {
              As((ss => ss + 1))
            }))
          }), ds - Date.now());
          return () => {
            clearTimeout(ss)
          }
        }), [ds, Ns, Qs]);
        const is = (0, us.useCallback)(((ss, ws) => {
            Fs(null === ss ? null : {
              refusal: ss,
              day: ws
            })
          }), []),
          [sw, ww] = (0, us.useState)(null),
          Gw = null === ys || null === fs || ys.day !== fs && "dayChanged" !== ys.refusal || "inGame" === ys.refusal && null === ds ? null : ys.refusal,
          uw = (0, Ss.w)(Os),
          {
            weeks: nw,
            daysPlayed: Ew,
            streak: Jw
          } = (0, us.useMemo)((() => {
            const {
              first: ss,
              last: ws
            } = (0, Ss.n)(ms, Os);
            let Gs = 0;
            for (const us of zs) us >= ss && us <= ws && !Bs.has(us) && Gs++;
            return {
              weeks: ps(zs, ss, ws),
              daysPlayed: Gs,
              streak: (0, Ss.j)(zs, Os)
            }
          }), [zs, Os, ms, Bs]),
          Kw = (0, us.useMemo)((() => {
            const ss = [{
              value: "last12Months",
              label: ls("homePage:profileDaysPlayedLast12Months")
            }];
            for (let ws = uw; ws >= Ss.g; ws--) ss.push({
              value: String(ws),
              label: String(ws)
            });
            return ss
          }), [uw, ls]),
          jw = (0, us.useMemo)((() => new Intl.DateTimeFormat(Cs.code, {
            month: "short",
            timeZone: "UTC"
          })), [Cs.code]),
          bw = (0, us.useMemo)((() => Ss.A.map((ss => ({
            value: ss,
            label: ls(vs[ss])
          })))), [ls]),
          ow = (0, us.useCallback)((ss => {
            if ("mouse" !== ss.pointerType) return;
            const ws = Ys(ss.target),
              Gs = ss.target === ss.currentTarget || ss.target instanceof HTMLElement && ss.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === ws && Gs || Ds(ws)
          }), []),
          Zw = (0, us.useCallback)((ss => {
            "mouse" === ss.pointerType && Ds(null)
          }), []),
          Uw = (0, us.useCallback)((ss => {
            Ds(Ys(ss.target))
          }), []),
          Pw = (0, us.useCallback)((() => {
            Ds(null)
          }), []);
        return (0, Hs.jsxs)("div", {
          className: "PlayerProfilePlayGraph",
          children: [bs && (0, Hs.jsxs)(Hs.Fragment, {
            children: [(0, Hs.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: ls("homePage:profileDaysPlayed")
            }), (0, Hs.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: ls("homePage:profileDaysPlayedHidden")
            })]
          }), !bs && (0, Hs.jsxs)(Hs.Fragment, {
            children: [(0, Hs.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, Hs.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === Ew ? ls("homePage:profileDaysPlayedCountOne") : ls("homePage:profileDaysPlayedCount", {
                  count: Ew.toLocaleString(Cs.code)
                })
              }), Jw > 0 && (0, Hs.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: ls("homePage:profileDaysPlayedStreak", {
                  count: Jw.toLocaleString(Cs.code)
                })
              }), (null !== Ts || null !== hs) && (0, Hs.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== fs && null !== Ts && (0, Hs.jsx)(Vs.e, {
                  day: fs,
                  today: Os,
                  played: zs,
                  price: Ts,
                  disabled: null !== ds,
                  userContext: Ps,
                  onSaved: Qs,
                  onError: is
                }), null !== hs && (0, Hs.jsx)(Ls.d, {
                  held: null !== (ns = null === xs || void 0 === xs ? void 0 : xs.streakFreezes) && void 0 !== ns ? ns : 0,
                  price: hs,
                  disabled: null !== ds,
                  userContext: Ps,
                  onBought: Qs,
                  onError: ww
                })]
              }), (0, Hs.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, Hs.jsx)(ts.b, {
                  options: Kw,
                  value: null !== (Es = Kw.find((ss => ss.value === String(ms)))) && void 0 !== Es ? Es : Kw[0],
                  onChange: ss => {
                    Ds(null), gs("last12Months" === ss.value ? "last12Months" : Number(ss.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== Zs && (0, Hs.jsx)(ts.b, {
                  options: bw,
                  value: Zs,
                  label: ls("homePage:profileVisibility"),
                  onChange: ss => {
                    ss.value !== Zs && Us(ss.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, Hs.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: ow,
              onPointerLeave: Zw,
              onClick: Uw,
              children: nw.map((ss => {
                let {
                  start: ws,
                  days: Gs
                } = ss;
                const us = function(ss) {
                  for (const ws of ss)
                    if (null !== ws && 1 === new Date(ws.day * cs.g).getUTCDate()) return ws.day;
                  return null
                }(Gs);
                return (0, Hs.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, Hs.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === us ? null : jw.format(us * cs.g)
                  }), Gs.map(((ss, ws) => (0, Hs.jsx)("div", {
                    className: es()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === ss || void 0 === ss ? void 0 : ss.played,
                      PlayerProfilePlayGraphSaved: null !== ss && Is.has(ss.day),
                      PlayerProfilePlayGraphFrozen: null !== ss && Bs.has(ss.day),
                      PlayerProfilePlayGraphOutside: null === ss,
                      PlayerProfilePlayGraphShown: null !== ss && ss.day === (null === rs || void 0 === rs ? void 0 : rs.day)
                    }),
                    "data-day": null === ss ? void 0 : ss.day
                  }, ws)))]
                }, ws)
              }))
            }), null !== rs && (0, Hs.jsx)(Rs.h, {
              reference: rs.element,
              placement: "top",
              className: "",
              onPressOutside: Pw,
              children: Bs.has(rs.day) ? ls("streakSave:frozenDay", {
                day: (0, Ws.d)(Cs.code, rs.day)
              }) : Is.has(rs.day) ? ls("streakSave:savedDay", {
                day: (0, Ws.d)(Cs.code, rs.day)
              }) : (0, Ws.d)(Cs.code, rs.day)
            }), null !== Gw && (0, Hs.jsx)(Vs.f, {
              refusal: Gw
            }), null === Gw && null !== sw && (0, Hs.jsx)(Vs.f, {
              refusal: sw
            }), null === Gw && null === sw && Ns && null !== ds && (0, Hs.jsx)(Vs.h, {})]
          })]
        })
      })),
      fs = ["playDays", "timePlayed", "matchesPlayed"],
      Ns = Ss.A;
    var Xs = Gs(1618),
      As = Gs(40146),
      ds = Gs(4546);
    const is = {
      playDays: "homePage:profileDaysPlayed",
      timePlayed: "homePage:profileTimePlayed",
      matchesPlayed: "homePage:profileMatchesPlayed"
    };

    function sw(ss) {
      let {
        privacy: ws,
        setVisibility: Gs
      } = ss;
      const {
        t: ns
      } = (0, Ms.B)(), cs = (0, As.i)(ws), Es = (0, us.useMemo)((() => Ns.map((ss => ({
        value: ss,
        label: ns(vs[ss])
      })))), [ns]);
      return (0, Hs.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, Hs.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: ns("homePage:profilePrivacy")
        }), (0, Hs.jsx)("div", {
          className: "PlayerProfilePrivacySections",
          children: fs.map((ss => {
            var ws;
            return (0, Hs.jsxs)("div", {
              className: "PlayerProfilePrivacySection",
              children: [(0, Hs.jsx)("div", {
                className: "PlayerProfilePrivacySectionLabel SmallTextBold",
                children: ns(is[ss])
              }), (0, Hs.jsx)(ds.e, {
                options: Es,
                value: null !== (ws = null === cs || void 0 === cs ? void 0 : cs[ss]) && void 0 !== ws ? ws : null,
                onChange: ws => {
                  Gs(ss, ws)
                },
                ariaLabel: ns(is[ss])
              })]
            }, ss)
          }))
        })]
      })
    }

    function ww(ss) {
      let {
        privacy: ws,
        setVisibility: Gs
      } = ss;
      const {
        t: ns
      } = (0, Ms.B)(), cs = (0, us.useMemo)((() => new As.e), []);
      (0, us.useEffect)((() => {
        cs.set(ws)
      }), [cs, ws]);
      const Es = (0, us.useRef)(Gs);
      Es.current = Gs;
      const Ks = (0, us.useRef)(null);
      return (0, us.useEffect)((() => () => {
        var ss;
        null === (ss = Ks.current) || void 0 === ss || ss.tearDownNotification()
      }), []), (0, Hs.jsxs)("button", {
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var ss;
          null === (ss = Ks.current) || void 0 === ss || ss.tearDownNotification(), Ks.current = Xs.NotificationProvider.showCustomPopup({
            body: (0, Hs.jsx)(sw, {
              privacy: cs,
              setVisibility: (ss, ws) => {
                Es.current(ss, ws)
              }
            })
          })
        },
        children: [(0, Hs.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, Hs.jsx)(Bs.e, {
            name: "lock"
          })
        }), (0, Hs.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, Hs.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: ns("homePage:profilePrivacy")
          }), (0, Hs.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: ns("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, Hs.jsx)(Bs.e, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }

    function Gw(ss, ws, Gs, ns) {
      const [cs, Es] = (0, us.useState)(null), [Ks, bs] = (0, us.useState)(ws);
      Ks !== ws && (bs(ws), Es(null));
      const os = (0, us.useRef)({}),
        Us = (0, us.useRef)(0),
        Ps = (0, us.useRef)(null),
        xs = (0, us.useRef)({}),
        qs = (0, us.useRef)(!0);
      (0, us.useEffect)((() => (qs.current = !0, () => {
        qs.current = !1
      })), []);
      const ks = (0, us.useCallback)(((ss, ws, Gs) => {
          Es((us => {
            const ns = (null === us || void 0 === us ? void 0 : us.userContext) === ss ? us.bySection : {};
            return {
              userContext: ss,
              bySection: {
                ...ns,
                [ws]: Gs
              }
            }
          }))
        }), []),
        Qs = (0, us.useCallback)(((ws, Gs) => {
          var us;
          const cs = ++Us.current;
          os.current[ws] = cs, ks(ss, ws, Gs);
          const Es = () => os.current[ws] === cs;
          xs.current[ws] = (null !== (us = xs.current[ws]) && void 0 !== us ? us : Promise.resolve()).then((() => Zs.e.setProfileVisibility(ss, ws, Gs))).then((() => {
            var us;
            const cs = (null === (us = Ps.current) || void 0 === us ? void 0 : us.userContext) === ss ? Ps.current.bySection : {};
            Ps.current = {
              userContext: ss,
              bySection: {
                ...cs,
                [ws]: Gs
              }
            }, Es() && ns()
          }), (Gs => {
            if (console.error("Failed to set profile visibility", ws, Gs), Es()) {
              var us;
              if (qs.current) ks(ss, ws, (() => {
                var Gs;
                return (null === (Gs = Ps.current) || void 0 === Gs ? void 0 : Gs.userContext) === ss ? Ps.current.bySection[ws] : void 0
              })()), Xs.NotificationProvider.showAlertPopup({
                title: null !== (us = null === Gs || void 0 === Gs ? void 0 : Gs.errorMessageForUser) && void 0 !== us ? us : "general:error",
                confirmText: "general:ok"
              });
              ns().then((Gs => {
                Gs && qs.current && Es() && ks(ss, ws, void 0)
              }))
            }
          }))
        }), [ss, ns, ks]);
      return {
        privacy: (0, us.useMemo)((() => {
          if (null === Gs) return null;
          const ws = {
              ...Gs
            },
            us = (null === cs || void 0 === cs ? void 0 : cs.userContext) === ss ? cs.bySection : {};
          for (const [ss, Gs] of Object.entries(us)) void 0 !== Gs && (ws[ss] = Gs);
          return ws
        }), [Gs, cs, ss]),
        setVisibility: Qs
      }
    }
    var uw = Gs(6198),
      nw = Gs(22),
      Ew = Gs(2309),
      Jw = Gs(4589),
      Kw = Gs(2359),
      jw = Gs(5935),
      bw = Gs(100),
      ow = Gs(6376);
    const Zw = [zs],
      Uw = (0, Cs.d)() ? (0, us.lazy)((() => Promise.all([Gs.e(287), Gs.e(350), Gs.e(286), Gs.e(297), Gs.e(351), Gs.e(193)]).then((() => Gs(55318))))) : null;

    function Pw(ss) {
      var ws;
      let {
        profile: Gs
      } = ss;
      const {
        t: us,
        selectedLanguage: ns
      } = (0, Ms.B)();
      let Es = us("homePage:profileUnknown");
      if (Gs.lastOnline) {
        const ss = (0, Ms.s)(ns.code, "homePage:profileTimeAgo");
        Es = us("homePage:profileTimeAgo", {
          time: (0, cs.jb)(ss, Gs.lastOnline, Date.now())
        })
      }
      let Ks = us("homePage:profileUnknown");
      Gs.accountCreatedAt && (Ks = new Date(Gs.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const bs = null !== (ws = Gs.matchesPlayed) && void 0 !== ws ? ws : 0;
      return (0, Hs.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== Gs.timePlayedHidden && (0, Hs.jsx)(Ts, {
          tone: "indigo",
          icon: "hourglass",
          label: us("homePage:profileTimePlayed"),
          value: (0, Jw.c)(Gs.totalPlayMinutes)
        }), (0, Hs.jsx)(Ts, {
          tone: "teal",
          icon: "wifi",
          label: us("homePage:profileLastOnline"),
          value: Es
        }), (0, Hs.jsx)(Ts, {
          tone: "pink",
          icon: "calendar",
          label: us("homePage:profileJoined"),
          value: Ks
        }), bs > 0 && (0, Hs.jsx)(Ts, {
          tone: "orange",
          icon: "swords",
          label: us("homePage:profileMatchesPlayed"),
          value: bs.toLocaleString()
        })]
      })
    }

    function xw() {
      var ss, ws, Gs;
      const {
        t: Cs
      } = (0, Ms.B)(), zs = (0, Ds.useNavigatePreserveSearch)(), Is = (0, xs.m)(), {
        playerName: Ts,
        playerUrlName: Ss
      } = (0, ns.y)(), ts = (0, ns.p)(), Rs = (0, Es.c)(ts.pathname), Ws = Rs && ("urlId" in Rs ? `urlId:${Rs.urlId}` : `name:${Rs.lowerCaseName}`), Vs = (0, us.useRef)(Ws);
      Vs.current = Ws;
      const {
        userContext: ps,
        isUserContextUpdating: vs
      } = (0, ks.d)(), Ys = (0, us.useRef)(null), fs = (0, us.useRef)(null), Ns = (0, us.useRef)(null), Xs = (0, us.useRef)(!1), As = (0, us.useRef)(null), ds = (0, us.useRef)((0, cs.oc)(Zw)), [is, sw] = (0, us.useState)((() => {
        const ss = Rs && Fs.b.peek(ps, Rs);
        return ss ? {
          status: "loaded",
          profile: ss,
          playerKey: Ws
        } : {
          status: "loading"
        }
      })), [Jw, xw] = (0, us.useState)(0);
      (0, us.useEffect)(ys.j, []), (0, us.useEffect)((() => {
        Ew.gameBridge.send("leaveGame", {
          reloadPath: null
        }), nw.e.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [ts.key]);
      const qw = () => {
        const ss = (0, Ds.getPreviousLocation)();
        null === ss || ss.startsWith("/play") ? (0, Ds.navigateToHomePage)() : zs(-1)
      };
      (0, ow.d)(qw), (0, us.useEffect)((() => {
        var ss;
        if (vs) return;
        if (!Rs) return void sw({
          status: "notFound",
          playerKey: Ws
        });
        const ws = "urlId" in Rs && (null === (ss = fs.current) || void 0 === ss ? void 0 : ss.urlId) === Rs.urlId && Ns.current === ps;
        if (ws && Xs.current) return;
        const Gs = ws ? null : Fs.b.peek(ps, Rs);
        let us = !1;
        const ns = ss => "loaded" === ss.status && (ss.playerKey === Ws || "urlId" in Rs && ss.profile.urlId === Rs.urlId);
        return Gs ? (Ns.current = ps, Xs.current = !1, sw({
          status: "loaded",
          profile: Gs,
          playerKey: Ws
        }), Fs.b.invalidate(Rs)) : sw((ss => ns(ss) ? ss : {
          status: "loading"
        })), async function(ss, ws) {
          if ("lowerCaseName" in ws && ws.lowerCaseName.length > bs.i) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await Zs.e.getPlayerProfile(ss, ws, Ps)
            }
          } catch (Gs) {
            return (0, Us.d)(Gs) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", Gs), {
              status: "failed"
            })
          }
        }(ps, Rs).then((ss => {
          us || ("loaded" === ss.status && (Ns.current = ps, Xs.current = !0), sw((ws => "failed" === ss.status && ns(ws) ? ws : {
            ...ss,
            playerKey: Ws
          })))
        })), () => {
          us = !0
        }
      }), [vs, Ws, ps, Jw]);
      const kw = "loading" === is.status || is.playerKey === Ws || "loaded" === is.status && !!Rs && "urlId" in Rs && is.profile.urlId === Rs.urlId ? is : {
          status: "loading"
        },
        Qw = "loaded" === kw.status ? kw.profile : null,
        Mw = "loading" === kw.status ? null : function(ss) {
          if ("loaded" === ss.status) {
            const {
              profile: ws
            } = ss;
            return (0, os.M)({
              urlId: ws.urlId,
              name: ws.player.name,
              ranks: ws.player.ranks,
              socialLinks: ws.socialLinks
            })
          }
          return "notFound" === ss.status ? (0, os.U)() : null
        }(kw),
        lw = null !== Qw && void 0 !== Qw && Qw.urlId ? (0, Es.f)({
          urlId: Qw.urlId,
          name: Qw.player.name
        }) : null;
      (0, qs.e)(lw);
      const Cw = null !== Qw && void 0 !== Qw && Qw.player.cosmetics.profileEffect ? Os.g[Qw.player.cosmetics.profileEffect] : void 0,
        mw = null !== Qw && !vs && ps.getPlayerName().toLowerCase() === Qw.player.name.toLowerCase(),
        gw = (0, Kw.d)(null === Qw || void 0 === Qw ? void 0 : Qw.player.name),
        rw = mw && ps.playerHasRank("youtuber");
      fs.current = Qw;
      const Dw = (0, us.useCallback)((() => {
          if (!Rs) return Promise.resolve(!1);
          Fs.b.invalidate(Rs);
          const ss = Fs.b.get(ps, Rs).then((ws => {
            const Gs = As.current;
            return Gs && Gs !== ss ? Gs : Vs.current === Ws && (Xs.current = !0, sw({
              status: "loaded",
              profile: ws,
              playerKey: Ws
            }), !0)
          })).catch((ws => {
            console.error("Failed to refresh user profile", ws);
            const Gs = As.current;
            return !(!Gs || Gs === ss) && Gs
          }));
          return As.current = ss, ss
        }), [Ws, ps]),
        yw = (0, us.useMemo)((() => function(ss) {
          return null !== ss && void 0 !== ss && ss.privacy ? ss.privacy : void 0 === (null === ss || void 0 === ss ? void 0 : ss.playDaysVisibility) ? null : {
            playDays: ss.playDaysVisibility
          }
        }(Qw)), [Qw]),
        {
          privacy: Fw,
          setVisibility: zw
        } = Gw(ps, null !== (ss = null === Qw || void 0 === Qw ? void 0 : Qw.player.name) && void 0 !== ss ? ss : null, yw, Dw),
        Ow = (0, us.useCallback)((ss => {
          zw("playDays", ss)
        }), [zw]);
      (0, Ls.j)(mw ? Qw : null, ps, Dw);
      const Iw = (0, us.useCallback)((() => {
        var ss;
        const ws = fs.current;
        return !(!ws || null === (ss = Ys.current) || void 0 === ss || !ss.isReady()) && (Ys.current.setAllCosmetics(ws.player.cosmetics), !0)
      }), []);
      return (0, us.useEffect)((() => {
        if (!Qw) return;
        let ss, ws = !1;
        const Gs = () => {
          ws || Iw() || (ss = setTimeout(Gs, 100))
        };
        return Gs(), () => {
          ws = !0, clearTimeout(ss)
        }
      }), [Qw, Iw]), (0, Hs.jsxs)("div", {
        className: es()("PlayerProfile", {
          PlayerProfilePortrait: Is
        }),
        children: [Mw && (0, Hs.jsx)(Ks.d, {
          meta: Mw
        }), (0, Hs.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [Cw && (0, Hs.jsx)(Cw, {}), !Cw && (0, Hs.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${ds.current})`
            }
          })]
        }), (0, Hs.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, Hs.jsx)(rs.d, {
            onClick: qw,
            children: Cs("general:back")
          }), Qw && !vs && !mw && bw.featureFlags.useSocialFeatures && (0, Hs.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, Hs.jsx)(jw.b, {
              playerName: Qw.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === kw.status && (0, Hs.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, Hs.jsx)(gs.d, {})
        }), ("notFound" === kw.status || "failed" === kw.status) && (0, Hs.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, Hs.jsx)(Bs.e, {
            name: "face-dizzy"
          }), (0, Hs.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === kw.status ? Cs("socialBar:playerNotFound", {
              playerName: null !== Ss && void 0 !== Ss ? Ss : Ts
            }) : Cs("playerProfile:loadFailed")
          }), "failed" === kw.status && (0, Hs.jsx)(rs.h, {
            onClick: () => {
              xw((ss => ss + 1))
            },
            children: Cs("general:tryAgain")
          })]
        }), Qw && (0, Hs.jsxs)("div", {
          className: es()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== Uw
          }),
          children: [(0, Hs.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, Hs.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, Hs.jsx)(Qs.b, {
                text: (0, ls.r)(Qw.player.ranks, Qw.player.name, Qw.player.nameColour),
                friendBadgeFor: gw ? Qw.player.name : void 0
              })
            }), (0, Hs.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, Hs.jsx)(us.Suspense, {
                fallback: (0, Hs.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, Hs.jsx)(gs.d, {})
                }),
                children: (0, Hs.jsx)(ys.e, {
                  ref: Ys,
                  onReady: () => {
                    Iw()
                  }
                })
              })
            })]
          }), (0, Hs.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, Hs.jsx)(Pw, {
              profile: Qw
            }), void 0 !== Qw.playDays && (0, Hs.jsx)(as, {
              playDays: Qw.playDays,
              hidden: !0 === Qw.playDaysHidden,
              extraPlayedDay: mw && void 0 !== Qw.playDaysVisibility ? (0, uw.d)(Qw.player.name) : null,
              visibility: null !== (ws = null === Fw || void 0 === Fw ? void 0 : Fw.playDays) && void 0 !== ws ? ws : null,
              onVisibilityChange: Ow,
              userContext: ps,
              ownStreak: mw ? Qw : null,
              streakSaveWaitMs: mw && null !== (Gs = Qw.streakSaveWaitMs) && void 0 !== Gs ? Gs : 0,
              lastInGameDays: mw ? (0, uw.c)(Qw.player.name) : null,
              onStreakSaved: Dw
            }, Qw.player.name), Uw && (0, Hs.jsx)(us.Suspense, {
              fallback: null,
              children: (0, Hs.jsx)(Uw, {
                player: Qw.player,
                isOwnProfile: mw
              })
            }), (Qw.socialLinks.length > 0 || rw) && (0, Hs.jsx)(hs.c, {
              socialLinks: Qw.socialLinks,
              editable: rw,
              userContext: ps,
              onLinksUpdated: Dw
            }), (0, Hs.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, Hs.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: Cs("homePage:profileReleasedGames")
              }), 0 === Qw.releasedGames.length && (0, Hs.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: Cs("homePage:profileNoReleasedGames")
              }), Qw.releasedGames.length > 0 && (0, Hs.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: Qw.releasedGames.map((ss => (0, Hs.jsx)(ms.h, {
                  source: {
                    type: "preview",
                    preview: ss
                  },
                  gameWidth: "100%",
                  useLongRatio: !0,
                  hideFavourites: !0,
                  entrySource: "other"
                }, ss.schematicId)))
              })]
            }), mw && void 0 !== Qw.privacy && null !== Fw && (0, Hs.jsx)(ww, {
              privacy: Fw,
              setVisibility: zw
            })]
          })]
        })]
      })
    }
  },
  37162: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Qs
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(6452),
      Es = Gs(1389),
      Ks = Gs(1656),
      bs = Gs(1733),
      os = Gs(1798),
      Zs = Gs(1618),
      Us = Gs(4056),
      Ps = Gs(1481);
    const xs = {
      youtube: {
        icon: "youtube",
        color: "#FF0033",
        name: "YouTube"
      },
      tiktok: {
        icon: "tiktok",
        color: "#0F0F0F",
        name: "TikTok"
      },
      instagram: {
        icon: "instagram",
        color: "#E1306C",
        name: "Instagram"
      },
      twitter: {
        icon: "x-twitter",
        color: "#0F0F0F",
        name: "X"
      },
      twitch: {
        icon: "twitch",
        color: "#9146FF",
        name: "Twitch"
      }
    };

    function qs(ss) {
      let {
        platform: ws
      } = ss;
      const Gs = "youtube" === ws;
      return (0, Ps.jsxs)("span", {
        className: ns()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Gs
        }),
        children: [Gs && (0, Ps.jsx)(Us.e, {
          variant: "white"
        }), !Gs && (0, Ps.jsx)(Ks.e, {
          name: xs[ws].icon,
          kit: "brands"
        })]
      })
    }

    function ks(ss) {
      let {
        platform: ws,
        link: Gs,
        editable: us,
        userContext: ns,
        onLinksUpdated: Us
      } = ss;
      const {
        t: ks
      } = (0, Es.B)(), Qs = xs[ws];
      if (!Gs && !us) return null;

      function Ms() {
        var ss;
        if (!ns || !Us) return;
        Zs.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Qs.name
            }
          },
          prefixText: cs.u[ws],
          placeholderText: "playBloxd",
          initialValue: null !== (ss = null === Gs || void 0 === Gs ? void 0 : Gs.handle) && void 0 !== ss ? ss : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Gs ? "general:remove" : void 0
        }).getResult().then((async ss => {
          if ("notificationTornDown" !== ss && null !== ss) try {
            "submit" === ss.type ? await os.e.setSocialLink(ns, ws, ss.value) : await os.e.clearSocialLink(ns, ws), Us()
          } catch (Gs) {
            console.error("Failed to update social link", Gs), Zs.NotificationProvider.showAlertPopup({
              title: Gs.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Gs) {
        const ss = `@${Gs.handle}`;
        return (0, Ps.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: Qs.color
          },
          href: Gs.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Ps.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Ps.jsx)(qs, {
              platform: ws
            }), (0, Ps.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Ps.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ss
              })
            })]
          }), us && (0, Ps.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, bs.lb)({
              stopPropagation: !0
            }),
            onClick: ss => {
              ss.stopPropagation(), ss.preventDefault(), Ms()
            },
            children: (0, Ps.jsx)(Ks.e, {
              name: "pen-to-square"
            })
          }), !us && (0, Ps.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Ps.jsx)(Ks.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Ps.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: Qs.color
        },
        ...(0, bs.lb)(),
        onClick: () => {
          Ms()
        },
        children: [(0, Ps.jsx)(qs, {
          platform: ws
        }), (0, Ps.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Ps.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Qs.name
          }), (0, Ps.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: ks("homePage:profileSocialLinkAdd")
          })]
        }), (0, Ps.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Ps.jsx)(Ks.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Qs(ss) {
      let {
        socialLinks: ws,
        editable: Gs = !1,
        userContext: us,
        onLinksUpdated: ns
      } = ss;
      if (!Gs && 0 === ws.length) return null;
      const Es = new Map(ws.map((ss => [ss.platform, ss]))),
        Ks = Gs ? cs.r : ws.map((ss => ss.platform));
      return (0, Ps.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Ps.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Ks.map((ss => (0, Ps.jsx)(ks, {
            platform: ss,
            link: Es.get(ss),
            editable: Gs,
            userContext: us,
            onLinksUpdated: ns
          }, ss)))
        })
      })
    }
  },
  40146: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      i: () => cs
    });
    var us = Gs(67);
    class ns {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(ss) {
        if (ss !== this.value) {
          this.value = ss;
          for (const ss of this.listeners) ss()
        }
      }
      claim(ss) {
        return this.set(ss), () => {
          this.value === ss && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
    }

    function cs(ss) {
      const [ws, Gs] = (0, us.useState)((() => ss.get()));
      return (0, us.useEffect)((() => (Gs(ss.get()), ss.subscribe((() => {
        Gs(ss.get())
      })))), [ss]), ws
    }
  },
  16570: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);