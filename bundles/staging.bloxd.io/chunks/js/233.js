export const id = 233;
export const ids = [233];
export const modules = {
  40260: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => Op
    });
    var Lt = ht(64),
      Rt = ht(1857),
      At = ht(432),
      bt = ht(750),
      Ut = ht(1964),
      Gt = ht(1479),
      et = ht(1880),
      kt = ht(1823),
      mt = ht(4957);
    const Tt = {
      retries: 2,
      minTimeout: 2e3
    };
    var Ot = ht(1339),
      rt = ht(1961),
      ft = ht(1345),
      Kt = ht(2353),
      it = ht(1418),
      qt = ht(417),
      ot = ht(4142),
      It = ht(5911),
      Qt = ht(1771),
      Yt = ht(1762),
      Bt = ht(1847),
      Dt = ht(4448),
      Mt = ht(4493),
      Ct = ht(16573),
      jt = ht(3748),
      lt = ht(1330),
      Xt = ht.n(lt),
      st = ht(1679),
      dt = ht(1504);

    function Wt(tt) {
      let {
        icon: pt,
        label: ht,
        value: Lt,
        tone: Rt
      } = tt;
      return (0, dt.jsxs)("div", {
        className: `PlayerProfileStat PlayerProfileStat--${Rt}`,
        children: [(0, dt.jsx)(st.e, {
          name: pt,
          className: "PlayerProfileStatIcon"
        }), (0, dt.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, dt.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: ht
          }), (0, dt.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: Lt
          })]
        })]
      })
    }
    var ut = ht(37285),
      Pt = ht(6295);
    var gt = ht(5494),
      Ft = ht(1646),
      nt = ht(6467),
      vt = ht(6472),
      Zt = ht(6462);

    function yt(tt, pt, ht) {
      const Lt = [];
      for (let Rt = ht - (0, Pt.u)(ht); Rt + Pt.d > pt; Rt -= Pt.d) {
        const At = [];
        for (let Lt = Rt; Lt < Rt + Pt.d; Lt++) At.push(Lt < pt || Lt > ht ? null : {
          day: Lt,
          played: tt.has(Lt)
        });
        Lt.push({
          start: Rt,
          days: At
        })
      }
      return Lt
    }
    const Nt = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function wt(tt) {
      return tt instanceof HTMLElement && void 0 !== tt.dataset.day ? {
        element: tt,
        day: Number(tt.dataset.day)
      } : null
    }
    const xt = (0, Lt.memo)((function(tt) {
        var pt, ht, Rt, bt;
        let {
          playDays: Ut,
          hidden: Gt,
          extraPlayedDay: et,
          visibility: kt,
          onVisibilityChange: mt,
          userContext: Tt,
          ownStreak: Ot,
          streakSaveWaitMs: rt,
          lastInGameDays: ft,
          onStreakSaved: Kt
        } = tt;
        const {
          t: qt,
          selectedLanguage: ot
        } = (0, it.A)(), [It, Qt] = (0, Lt.useState)("last12Months"), [Yt, Bt] = (0, Lt.useState)(null), [Dt, Mt] = (0, Lt.useState)(null), {
          played: Ct,
          lastDay: jt
        } = (0, Lt.useMemo)((() => {
          const tt = new Set((0, Pt.s)(Ut));
          return null !== et && tt.add(et), {
            played: tt,
            lastDay: Math.max((0, Pt.p)(), ...tt)
          }
        }), [Ut, et]), lt = (0, Lt.useMemo)((() => new Set(null === Ot || void 0 === Ot ? void 0 : Ot.savedPlayDays)), [null === Ot || void 0 === Ot ? void 0 : Ot.savedPlayDays]), st = (0, Lt.useMemo)((() => new Set(null === Ot || void 0 === Ot ? void 0 : Ot.frozenPlayDays)), [null === Ot || void 0 === Ot ? void 0 : Ot.frozenPlayDays]), Wt = null !== (pt = null === Ot || void 0 === Ot ? void 0 : Ot.streakSavePrice) && void 0 !== pt ? pt : null, ut = null !== (ht = null === Ot || void 0 === Ot ? void 0 : Ot.streakFreezePrice) && void 0 !== ht ? ht : null, xt = null !== Wt, Ht = (0, Lt.useMemo)((() => {
          if (!xt) return null;
          const tt = function(tt, pt) {
            let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let Lt = pt - 1; Lt >= pt - ht; Lt--)
              if (!tt.has(Lt)) return tt.has(Lt - 1) ? Lt : null;
            return null
          }(new Set((0, Pt.s)(Ut)), jt);
          return null !== tt && null !== ft && tt >= ft.first && tt <= ft.last ? null : tt
        }), [xt, Ut, jt, ft]), Vt = null !== Ht || null !== ut, [ct, zt] = (0, Lt.useState)(0), Et = (0, Lt.useMemo)((() => {
          var tt;
          const pt = null === ft ? null : null !== (tt = ft.endedAt) && void 0 !== tt ? tt : Date.now(),
            ht = Math.max(Date.now() + rt, null === pt ? 0 : pt + 3e5);
          return ht > Date.now() ? ht : null
        }), [rt, ft, Ut, ct]);
        (0, Lt.useEffect)((() => {
          if (null === Et || !Vt) return;
          const tt = setTimeout((() => {
            Kt().finally((() => {
              zt((tt => tt + 1))
            }))
          }), Et - Date.now());
          return () => {
            clearTimeout(tt)
          }
        }), [Et, Vt, Kt]);
        const St = (0, Lt.useCallback)(((tt, pt) => {
            Mt(null === tt ? null : {
              refusal: tt,
              day: pt
            })
          }), []),
          [Jt, tp] = (0, Lt.useState)(null),
          pp = null === Dt || null === Ht || Dt.day !== Ht && "dayChanged" !== Dt.refusal || "inGame" === Dt.refusal && null === Et ? null : Dt.refusal,
          hp = (0, Pt.x)(jt),
          {
            weeks: Lp,
            daysPlayed: Rp,
            streak: Ap
          } = (0, Lt.useMemo)((() => {
            const {
              first: tt,
              last: pt
            } = (0, Pt.m)(It, jt);
            let ht = 0;
            for (const Lt of Ct) Lt >= tt && Lt <= pt && !st.has(Lt) && ht++;
            return {
              weeks: yt(Ct, tt, pt),
              daysPlayed: ht,
              streak: (0, Pt.i)(Ct, jt)
            }
          }), [Ct, jt, It, st]),
          bp = (0, Lt.useMemo)((() => {
            const tt = [{
              value: "last12Months",
              label: qt("homePage:profileDaysPlayedLast12Months")
            }];
            for (let pt = hp; pt >= Pt.e; pt--) tt.push({
              value: String(pt),
              label: String(pt)
            });
            return tt
          }), [hp, qt]),
          Up = (0, Lt.useMemo)((() => new Intl.DateTimeFormat(ot.code, {
            month: "short",
            timeZone: "UTC"
          })), [ot.code]),
          Gp = (0, Lt.useMemo)((() => Pt.y.map((tt => ({
            value: tt,
            label: qt(Nt[tt])
          })))), [qt]),
          ep = (0, Lt.useCallback)((tt => {
            if ("mouse" !== tt.pointerType) return;
            const pt = wt(tt.target),
              ht = tt.target === tt.currentTarget || tt.target instanceof HTMLElement && tt.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === pt && ht || Bt(pt)
          }), []),
          kp = (0, Lt.useCallback)((tt => {
            "mouse" === tt.pointerType && Bt(null)
          }), []),
          mp = (0, Lt.useCallback)((tt => {
            Bt(wt(tt.target))
          }), []),
          Tp = (0, Lt.useCallback)((() => {
            Bt(null)
          }), []);
        return (0, dt.jsxs)("div", {
          className: "PlayerProfilePlayGraph",
          children: [Gt && (0, dt.jsxs)(dt.Fragment, {
            children: [(0, dt.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: qt("homePage:profileDaysPlayed")
            }), (0, dt.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: qt("homePage:profileDaysPlayedHidden")
            })]
          }), !Gt && (0, dt.jsxs)(dt.Fragment, {
            children: [(0, dt.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, dt.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === Rp ? qt("homePage:profileDaysPlayedCountOne") : qt("homePage:profileDaysPlayedCount", {
                  count: Rp.toLocaleString(ot.code)
                })
              }), Ap > 0 && (0, dt.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: qt("homePage:profileDaysPlayedStreak", {
                  count: Ap.toLocaleString(ot.code)
                })
              }), (null !== Wt || null !== ut) && (0, dt.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== Ht && null !== Wt && (0, dt.jsx)(vt.c, {
                  day: Ht,
                  today: jt,
                  played: Ct,
                  price: Wt,
                  disabled: null !== Et,
                  userContext: Tt,
                  onSaved: Kt,
                  onError: St
                }), null !== ut && (0, dt.jsx)(Zt.d, {
                  held: null !== (Rt = null === Ot || void 0 === Ot ? void 0 : Ot.streakFreezes) && void 0 !== Rt ? Rt : 0,
                  price: ut,
                  disabled: null !== Et,
                  userContext: Tt,
                  onBought: Kt,
                  onError: tp
                })]
              }), (0, dt.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, dt.jsx)(gt.c, {
                  options: bp,
                  value: null !== (bt = bp.find((tt => tt.value === String(It)))) && void 0 !== bt ? bt : bp[0],
                  onChange: tt => {
                    Bt(null), Qt("last12Months" === tt.value ? "last12Months" : Number(tt.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== kt && (0, dt.jsx)(gt.c, {
                  options: Gp,
                  value: kt,
                  label: qt("homePage:profileVisibility"),
                  onChange: tt => {
                    tt.value !== kt && mt(tt.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, dt.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: ep,
              onPointerLeave: kp,
              onClick: mp,
              children: Lp.map((tt => {
                let {
                  start: pt,
                  days: ht
                } = tt;
                const Lt = function(tt) {
                  for (const pt of tt)
                    if (null !== pt && 1 === new Date(pt.day * At.g).getUTCDate()) return pt.day;
                  return null
                }(ht);
                return (0, dt.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, dt.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === Lt ? null : Up.format(Lt * At.g)
                  }), ht.map(((tt, pt) => (0, dt.jsx)("div", {
                    className: Xt()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === tt || void 0 === tt ? void 0 : tt.played,
                      PlayerProfilePlayGraphSaved: null !== tt && lt.has(tt.day),
                      PlayerProfilePlayGraphFrozen: null !== tt && st.has(tt.day),
                      PlayerProfilePlayGraphOutside: null === tt,
                      PlayerProfilePlayGraphShown: null !== tt && tt.day === (null === Yt || void 0 === Yt ? void 0 : Yt.day)
                    }),
                    "data-day": null === tt ? void 0 : tt.day
                  }, pt)))]
                }, pt)
              }))
            }), null !== Yt && (0, dt.jsx)(Ft.e, {
              reference: Yt.element,
              placement: "top",
              className: "",
              onPressOutside: Tp,
              children: st.has(Yt.day) ? qt("streakSave:frozenDay", {
                day: (0, nt.b)(ot.code, Yt.day)
              }) : lt.has(Yt.day) ? qt("streakSave:savedDay", {
                day: (0, nt.b)(ot.code, Yt.day)
              }) : (0, nt.b)(ot.code, Yt.day)
            }), null !== pp && (0, dt.jsx)(vt.f, {
              refusal: pp
            }), null === pp && null !== Jt && (0, dt.jsx)(vt.f, {
              refusal: Jt
            }), null === pp && null === Jt && Vt && null !== Et && (0, dt.jsx)(vt.h, {})]
          })]
        })
      })),
      Ht = ["playDays", "timePlayed", "matchesPlayed"],
      Vt = Pt.y;
    var ct = ht(1631),
      zt = ht(40267),
      Et = ht(4587);
    const St = {
      playDays: "homePage:profileDaysPlayed",
      timePlayed: "homePage:profileTimePlayed",
      matchesPlayed: "homePage:profileMatchesPlayed"
    };

    function Jt(tt) {
      let {
        privacy: pt,
        setVisibility: ht
      } = tt;
      const {
        t: Rt
      } = (0, it.A)(), At = (0, zt.h)(pt), bt = (0, Lt.useMemo)((() => Vt.map((tt => ({
        value: tt,
        label: Rt(Nt[tt])
      })))), [Rt]);
      return (0, dt.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, dt.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: Rt("homePage:profilePrivacy")
        }), (0, dt.jsx)("div", {
          className: "PlayerProfilePrivacySections",
          children: Ht.map((tt => {
            var pt;
            return (0, dt.jsxs)("div", {
              className: "PlayerProfilePrivacySection",
              children: [(0, dt.jsx)("div", {
                className: "PlayerProfilePrivacySectionLabel SmallTextBold",
                children: Rt(St[tt])
              }), (0, dt.jsx)(Et.c, {
                options: bt,
                value: null !== (pt = null === At || void 0 === At ? void 0 : At[tt]) && void 0 !== pt ? pt : null,
                onChange: pt => {
                  ht(tt, pt)
                },
                ariaLabel: Rt(St[tt])
              })]
            }, tt)
          }))
        })]
      })
    }

    function tp(tt) {
      let {
        privacy: pt,
        setVisibility: ht
      } = tt;
      const {
        t: Rt
      } = (0, it.A)(), At = (0, Lt.useMemo)((() => new zt.d), []);
      (0, Lt.useEffect)((() => {
        At.set(pt)
      }), [At, pt]);
      const bt = (0, Lt.useRef)(ht);
      bt.current = ht;
      const Ut = (0, Lt.useRef)(null);
      return (0, Lt.useEffect)((() => () => {
        var tt;
        null === (tt = Ut.current) || void 0 === tt || tt.tearDownNotification()
      }), []), (0, dt.jsxs)("button", {
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var tt;
          null === (tt = Ut.current) || void 0 === tt || tt.tearDownNotification(), Ut.current = ct.NotificationProvider.showCustomPopup({
            body: (0, dt.jsx)(Jt, {
              privacy: At,
              setVisibility: (tt, pt) => {
                bt.current(tt, pt)
              }
            })
          })
        },
        children: [(0, dt.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, dt.jsx)(st.e, {
            name: "lock"
          })
        }), (0, dt.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, dt.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: Rt("homePage:profilePrivacy")
          }), (0, dt.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: Rt("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, dt.jsx)(st.e, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }

    function pp(tt, pt, ht, Rt) {
      const [At, bt] = (0, Lt.useState)(null), [Ut, Gt] = (0, Lt.useState)(pt);
      Ut !== pt && (Gt(pt), bt(null));
      const et = (0, Lt.useRef)({}),
        mt = (0, Lt.useRef)(0),
        Tt = (0, Lt.useRef)(null),
        Ot = (0, Lt.useRef)({}),
        rt = (0, Lt.useRef)(!0);
      (0, Lt.useEffect)((() => (rt.current = !0, () => {
        rt.current = !1
      })), []);
      const ft = (0, Lt.useCallback)(((tt, pt, ht) => {
          bt((Lt => {
            const Rt = (null === Lt || void 0 === Lt ? void 0 : Lt.userContext) === tt ? Lt.bySection : {};
            return {
              userContext: tt,
              bySection: {
                ...Rt,
                [pt]: ht
              }
            }
          }))
        }), []),
        Kt = (0, Lt.useCallback)(((pt, ht) => {
          var Lt;
          const At = ++mt.current;
          et.current[pt] = At, ft(tt, pt, ht);
          const bt = () => et.current[pt] === At;
          Ot.current[pt] = (null !== (Lt = Ot.current[pt]) && void 0 !== Lt ? Lt : Promise.resolve()).then((() => kt.d.setProfileVisibility(tt, pt, ht))).then((() => {
            var Lt;
            const At = (null === (Lt = Tt.current) || void 0 === Lt ? void 0 : Lt.userContext) === tt ? Tt.current.bySection : {};
            Tt.current = {
              userContext: tt,
              bySection: {
                ...At,
                [pt]: ht
              }
            }, bt() && Rt()
          }), (ht => {
            if (console.error("Failed to set profile visibility", pt, ht), bt()) {
              var Lt;
              if (rt.current) ft(tt, pt, (() => {
                var ht;
                return (null === (ht = Tt.current) || void 0 === ht ? void 0 : ht.userContext) === tt ? Tt.current.bySection[pt] : void 0
              })()), ct.NotificationProvider.showAlertPopup({
                title: null !== (Lt = null === ht || void 0 === ht ? void 0 : ht.errorMessageForUser) && void 0 !== Lt ? Lt : "general:error",
                confirmText: "general:ok"
              });
              Rt().then((ht => {
                ht && rt.current && bt() && ft(tt, pt, void 0)
              }))
            }
          }))
        }), [tt, Rt, ft]);
      return {
        privacy: (0, Lt.useMemo)((() => {
          if (null === ht) return null;
          const pt = {
              ...ht
            },
            Lt = (null === At || void 0 === At ? void 0 : At.userContext) === tt ? At.bySection : {};
          for (const [tt, ht] of Object.entries(Lt)) void 0 !== ht && (pt[tt] = ht);
          return pt
        }), [ht, At, tt]),
        setVisibility: Kt
      }
    }
    var hp = ht(6287),
      Lp = ht(22),
      Rp = ht(2391),
      Ap = ht(4640),
      bp = ht(2441),
      Up = ht(5995),
      Gp = ht(97),
      ep = ht(6481);
    const kp = [Ct],
      mp = (0, ot.e)() ? (0, Lt.lazy)((() => Promise.all([ht.e(287), ht.e(350), ht.e(286), ht.e(297), ht.e(351), ht.e(193)]).then((() => ht(55666))))) : null;

    function Tp(tt) {
      var pt;
      let {
        profile: ht
      } = tt;
      const {
        t: Lt,
        selectedLanguage: Rt
      } = (0, it.A)();
      let bt = Lt("homePage:profileUnknown");
      if (ht.lastOnline) {
        const tt = (0, it.p)(Rt.code, "homePage:profileTimeAgo");
        bt = Lt("homePage:profileTimeAgo", {
          time: (0, At.ib)(tt, ht.lastOnline, Date.now())
        })
      }
      let Ut = Lt("homePage:profileUnknown");
      ht.accountCreatedAt && (Ut = new Date(ht.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const Gt = null !== (pt = ht.matchesPlayed) && void 0 !== pt ? pt : 0;
      return (0, dt.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== ht.timePlayedHidden && (0, dt.jsx)(Wt, {
          tone: "indigo",
          icon: "hourglass",
          label: Lt("homePage:profileTimePlayed"),
          value: (0, Ap.e)(ht.totalPlayMinutes)
        }), (0, dt.jsx)(Wt, {
          tone: "teal",
          icon: "wifi",
          label: Lt("homePage:profileLastOnline"),
          value: bt
        }), (0, dt.jsx)(Wt, {
          tone: "pink",
          icon: "calendar",
          label: Lt("homePage:profileJoined"),
          value: Ut
        }), Gt > 0 && (0, dt.jsx)(Wt, {
          tone: "orange",
          icon: "swords",
          label: Lt("homePage:profileMatchesPlayed"),
          value: Gt.toLocaleString()
        })]
      })
    }

    function Op() {
      var tt, pt, ht;
      const {
        t: ot
      } = (0, it.A)(), Ct = (0, Bt.useNavigatePreserveSearch)(), lt = (0, Ot.t)(), {
        playerName: Wt,
        playerUrlName: Pt
      } = (0, Rt.w)(), gt = (0, Rt.p)(), Ft = (0, bt.h)(gt.pathname), nt = Ft && ("urlId" in Ft ? `urlId:${Ft.urlId}` : `name:${Ft.lowerCaseName}`), vt = (0, Lt.useRef)(nt);
      vt.current = nt;
      const {
        userContext: yt,
        isUserContextUpdating: Nt
      } = (0, ft.d)(), wt = (0, Lt.useRef)(null), Ht = (0, Lt.useRef)(null), Vt = (0, Lt.useRef)(null), ct = (0, Lt.useRef)(!1), zt = (0, Lt.useRef)(null), Et = (0, Lt.useRef)((0, At.qc)(kp)), [St, Jt] = (0, Lt.useState)((() => {
        const tt = Ft && Mt.d.peek(yt, Ft);
        return tt ? {
          status: "loaded",
          profile: tt,
          playerKey: nt
        } : {
          status: "loading"
        }
      })), [Ap, Op] = (0, Lt.useState)(0);
      (0, Lt.useEffect)(Dt.j, []), (0, Lt.useEffect)((() => {
        Rp.gameBridge.send("leaveGame", {
          reloadPath: null
        }), Lp.b.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [gt.key]);
      const rp = () => {
        const tt = (0, Bt.getPreviousLocation)();
        null === tt || tt.startsWith("/play") ? (0, Bt.navigateToHomePage)() : Ct(-1)
      };
      (0, ep.c)(rp), (0, Lt.useEffect)((() => {
        var tt;
        if (Nt) return;
        if (!Ft) return void Jt({
          status: "notFound",
          playerKey: nt
        });
        const pt = "urlId" in Ft && (null === (tt = Ht.current) || void 0 === tt ? void 0 : tt.urlId) === Ft.urlId && Vt.current === yt;
        if (pt && ct.current) return;
        const ht = pt ? null : Mt.d.peek(yt, Ft);
        let Lt = !1;
        const Rt = tt => "loaded" === tt.status && (tt.playerKey === nt || "urlId" in Ft && tt.profile.urlId === Ft.urlId);
        return ht ? (Vt.current = yt, ct.current = !1, Jt({
          status: "loaded",
          profile: ht,
          playerKey: nt
        }), Mt.d.invalidate(Ft)) : Jt((tt => Rt(tt) ? tt : {
          status: "loading"
        })), async function(tt, pt) {
          if ("lowerCaseName" in pt && pt.lowerCaseName.length > Gt.d) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await kt.d.getPlayerProfile(tt, pt, Tt)
            }
          } catch (ht) {
            return (0, mt.c)(ht) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", ht), {
              status: "failed"
            })
          }
        }(yt, Ft).then((tt => {
          Lt || ("loaded" === tt.status && (Vt.current = yt, ct.current = !0), Jt((pt => "failed" === tt.status && Rt(pt) ? pt : {
            ...tt,
            playerKey: nt
          })))
        })), () => {
          Lt = !0
        }
      }), [Nt, nt, yt, Ap]);
      const fp = "loading" === St.status || St.playerKey === nt || "loaded" === St.status && !!Ft && "urlId" in Ft && St.profile.urlId === Ft.urlId ? St : {
          status: "loading"
        },
        Kp = "loaded" === fp.status ? fp.profile : null,
        ip = "loading" === fp.status ? null : function(tt) {
          if ("loaded" === tt.status) {
            const {
              profile: pt
            } = tt;
            return (0, et.R)({
              urlId: pt.urlId,
              name: pt.player.name,
              ranks: pt.player.ranks,
              socialLinks: pt.socialLinks
            })
          }
          return "notFound" === tt.status ? (0, et.db)() : null
        }(fp),
        qp = null !== Kp && void 0 !== Kp && Kp.urlId ? (0, bt.k)({
          urlId: Kp.urlId,
          name: Kp.player.name
        }) : null;
      (0, rt.d)(qp);
      const op = null !== Kp && void 0 !== Kp && Kp.player.cosmetics.profileEffect ? jt.h[Kp.player.cosmetics.profileEffect] : void 0,
        Ip = null !== Kp && !Nt && yt.getPlayerName().toLowerCase() === Kp.player.name.toLowerCase(),
        Qp = (0, bp.c)(null === Kp || void 0 === Kp ? void 0 : Kp.player.name),
        Yp = Ip && yt.playerHasRank("youtuber");
      Ht.current = Kp;
      const Bp = (0, Lt.useCallback)((() => {
          if (!Ft) return Promise.resolve(!1);
          Mt.d.invalidate(Ft);
          const tt = Mt.d.get(yt, Ft).then((pt => {
            const ht = zt.current;
            return ht && ht !== tt ? ht : vt.current === nt && (ct.current = !0, Jt({
              status: "loaded",
              profile: pt,
              playerKey: nt
            }), !0)
          })).catch((pt => {
            console.error("Failed to refresh user profile", pt);
            const ht = zt.current;
            return !(!ht || ht === tt) && ht
          }));
          return zt.current = tt, tt
        }), [nt, yt]),
        Dp = (0, Lt.useMemo)((() => function(tt) {
          return null !== tt && void 0 !== tt && tt.privacy ? tt.privacy : void 0 === (null === tt || void 0 === tt ? void 0 : tt.playDaysVisibility) ? null : {
            playDays: tt.playDaysVisibility
          }
        }(Kp)), [Kp]),
        {
          privacy: Mp,
          setVisibility: Cp
        } = pp(yt, null !== (tt = null === Kp || void 0 === Kp ? void 0 : Kp.player.name) && void 0 !== tt ? tt : null, Dp, Bp),
        jp = (0, Lt.useCallback)((tt => {
          Cp("playDays", tt)
        }), [Cp]);
      (0, Zt.k)(Ip ? Kp : null, yt, Bp);
      const lp = (0, Lt.useCallback)((() => {
        var tt;
        const pt = Ht.current;
        return !(!pt || null === (tt = wt.current) || void 0 === tt || !tt.isReady()) && (wt.current.setAllCosmetics(pt.player.cosmetics), !0)
      }), []);
      return (0, Lt.useEffect)((() => {
        if (!Kp) return;
        let tt, pt = !1;
        const ht = () => {
          pt || lp() || (tt = setTimeout(ht, 100))
        };
        return ht(), () => {
          pt = !0, clearTimeout(tt)
        }
      }), [Kp, lp]), (0, dt.jsxs)("div", {
        className: Xt()("PlayerProfile", {
          PlayerProfilePortrait: lt
        }),
        children: [ip && (0, dt.jsx)(Ut.e, {
          meta: ip
        }), (0, dt.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [op && (0, dt.jsx)(op, {}), !op && (0, dt.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${Et.current})`
            }
          })]
        }), (0, dt.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, dt.jsx)(Yt.c, {
            onClick: rp,
            children: ot("general:back")
          }), Kp && !Nt && !Ip && Gp.featureFlags.useSocialFeatures && (0, dt.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, dt.jsx)(Up.c, {
              playerName: Kp.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === fp.status && (0, dt.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, dt.jsx)(Qt.b, {})
        }), ("notFound" === fp.status || "failed" === fp.status) && (0, dt.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, dt.jsx)(st.e, {
            name: "face-dizzy"
          }), (0, dt.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === fp.status ? ot("socialBar:playerNotFound", {
              playerName: null !== Pt && void 0 !== Pt ? Pt : Wt
            }) : ot("playerProfile:loadFailed")
          }), "failed" === fp.status && (0, dt.jsx)(Yt.e, {
            onClick: () => {
              Op((tt => tt + 1))
            },
            children: ot("general:tryAgain")
          })]
        }), Kp && (0, dt.jsxs)("div", {
          className: Xt()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== mp
          }),
          children: [(0, dt.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, dt.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, dt.jsx)(Kt.c, {
                text: (0, qt.x)(Kp.player.ranks, Kp.player.name, Kp.player.nameColour),
                friendBadgeFor: Qp ? Kp.player.name : void 0
              })
            }), (0, dt.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, dt.jsx)(Lt.Suspense, {
                fallback: (0, dt.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, dt.jsx)(Qt.b, {})
                }),
                children: (0, dt.jsx)(Dt.d, {
                  ref: wt,
                  onReady: () => {
                    lp()
                  }
                })
              })
            })]
          }), (0, dt.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, dt.jsx)(Tp, {
              profile: Kp
            }), void 0 !== Kp.playDays && (0, dt.jsx)(xt, {
              playDays: Kp.playDays,
              hidden: !0 === Kp.playDaysHidden,
              extraPlayedDay: Ip && void 0 !== Kp.playDaysVisibility ? (0, hp.d)(Kp.player.name) : null,
              visibility: null !== (pt = null === Mp || void 0 === Mp ? void 0 : Mp.playDays) && void 0 !== pt ? pt : null,
              onVisibilityChange: jp,
              userContext: yt,
              ownStreak: Ip ? Kp : null,
              streakSaveWaitMs: Ip && null !== (ht = Kp.streakSaveWaitMs) && void 0 !== ht ? ht : 0,
              lastInGameDays: Ip ? (0, hp.b)(Kp.player.name) : null,
              onStreakSaved: Bp
            }, Kp.player.name), mp && (0, dt.jsx)(Lt.Suspense, {
              fallback: null,
              children: (0, dt.jsx)(mp, {
                player: Kp.player,
                isOwnProfile: Ip
              })
            }), (Kp.socialLinks.length > 0 || Yp) && (0, dt.jsx)(ut.b, {
              socialLinks: Kp.socialLinks,
              editable: Yp,
              userContext: yt,
              onLinksUpdated: Bp
            }), (0, dt.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, dt.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: ot("homePage:profileReleasedGames")
              }), 0 === Kp.releasedGames.length && (0, dt.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: ot("homePage:profileNoReleasedGames")
              }), Kp.releasedGames.length > 0 && (0, dt.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: Kp.releasedGames.map((tt => (0, dt.jsx)(It.g, {
                  source: {
                    type: "preview",
                    preview: tt
                  },
                  gameWidth: "100%",
                  useLongRatio: !0,
                  hideFavourites: !0,
                  entrySource: "other"
                }, tt.schematicId)))
              })]
            }), Ip && void 0 !== Kp.privacy && null !== Mp && (0, dt.jsx)(tp, {
              privacy: Mp,
              setVisibility: Cp
            })]
          })]
        })]
      })
    }
  },
  37285: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Kt
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(6559),
      bt = ht(1418),
      Ut = ht(1679),
      Gt = ht(1762),
      et = ht(1823),
      kt = ht(1631),
      mt = ht(4102),
      Tt = ht(1504);
    const Ot = {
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

    function rt(tt) {
      let {
        platform: pt
      } = tt;
      const ht = "youtube" === pt;
      return (0, Tt.jsxs)("span", {
        className: Rt()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: ht
        }),
        children: [ht && (0, Tt.jsx)(mt.d, {
          variant: "white"
        }), !ht && (0, Tt.jsx)(Ut.e, {
          name: Ot[pt].icon,
          kit: "brands"
        })]
      })
    }

    function ft(tt) {
      let {
        platform: pt,
        link: ht,
        editable: Lt,
        userContext: Rt,
        onLinksUpdated: mt
      } = tt;
      const {
        t: ft
      } = (0, bt.A)(), Kt = Ot[pt];
      if (!ht && !Lt) return null;

      function it() {
        var tt;
        if (!Rt || !mt) return;
        kt.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Kt.name
            }
          },
          prefixText: At.r[pt],
          placeholderText: "playBloxd",
          initialValue: null !== (tt = null === ht || void 0 === ht ? void 0 : ht.handle) && void 0 !== tt ? tt : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: ht ? "general:remove" : void 0
        }).getResult().then((async tt => {
          if ("notificationTornDown" !== tt && null !== tt) try {
            "submit" === tt.type ? await et.d.setSocialLink(Rt, pt, tt.value) : await et.d.clearSocialLink(Rt, pt), mt()
          } catch (ht) {
            console.error("Failed to update social link", ht), kt.NotificationProvider.showAlertPopup({
              title: ht.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (ht) {
        const tt = `@${ht.handle}`;
        return (0, Tt.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: Kt.color
          },
          href: ht.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Tt.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Tt.jsx)(rt, {
              platform: pt
            }), (0, Tt.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Tt.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: tt
              })
            })]
          }), Lt && (0, Tt.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Gt._)({
              stopPropagation: !0
            }),
            onClick: tt => {
              tt.stopPropagation(), tt.preventDefault(), it()
            },
            children: (0, Tt.jsx)(Ut.e, {
              name: "pen-to-square"
            })
          }), !Lt && (0, Tt.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Tt.jsx)(Ut.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Tt.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: Kt.color
        },
        ...(0, Gt._)(),
        onClick: () => {
          it()
        },
        children: [(0, Tt.jsx)(rt, {
          platform: pt
        }), (0, Tt.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Tt.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Kt.name
          }), (0, Tt.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: ft("homePage:profileSocialLinkAdd")
          })]
        }), (0, Tt.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Tt.jsx)(Ut.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Kt(tt) {
      let {
        socialLinks: pt,
        editable: ht = !1,
        userContext: Lt,
        onLinksUpdated: Rt
      } = tt;
      if (!ht && 0 === pt.length) return null;
      const bt = new Map(pt.map((tt => [tt.platform, tt]))),
        Ut = ht ? At.o : pt.map((tt => tt.platform));
      return (0, Tt.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Tt.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Ut.map((tt => (0, Tt.jsx)(ft, {
            platform: tt,
            link: bt.get(tt),
            editable: ht,
            userContext: Lt,
            onLinksUpdated: Rt
          }, tt)))
        })
      })
    }
  },
  40267: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt,
      h: () => At
    });
    var Lt = ht(64);
    class Rt {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(tt) {
        if (tt !== this.value) {
          this.value = tt;
          for (const tt of this.listeners) tt()
        }
      }
      claim(tt) {
        return this.set(tt), () => {
          this.value === tt && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
    }

    function At(tt) {
      const [pt, ht] = (0, Lt.useState)((() => tt.get()));
      return (0, Lt.useEffect)((() => (ht(tt.get()), tt.subscribe((() => {
        ht(tt.get())
      })))), [tt]), pt
    }
  },
  16573: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);