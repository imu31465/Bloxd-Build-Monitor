export const id = 236;
export const ids = [236];
export const modules = {
  40052: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => SW
    });
    var mr = or(68),
      xr = or(1820),
      Vr = or(423),
      Zr = or(721),
      dr = or(1904),
      Rr = or(1398),
      gr = or(1842),
      Xr = or(1793),
      nr = or(4988);
    const Sr = {
      retries: 2,
      minTimeout: 2e3
    };
    var Er = or(1259),
      Br = or(1902),
      Nr = or(1267),
      Ur = or(2286),
      zr = or(1329),
      Dr = or(400),
      pr = or(4133),
      Kr = or(5832),
      Lr = or(1743),
      lr = or(1733),
      Qr = or(1806),
      Fr = or(4475),
      ar = or(4512),
      Cr = or(16553),
      Ar = or(3749),
      fr = or(1247),
      wr = or.n(fr),
      Or = or(1644),
      kr = or(1425);

    function hr(rr) {
      let {
        icon: Wr,
        label: or,
        value: mr,
        tone: xr
      } = rr;
      return (0, kr.jsxs)("div", {
        className: `PlayerProfileStat PlayerProfileStat--${xr}`,
        children: [(0, kr.jsx)(Or.e, {
          name: Wr,
          className: "PlayerProfileStatIcon"
        }), (0, kr.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, kr.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: or
          }), (0, kr.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: mr
          })]
        })]
      })
    }
    var cr = or(37228),
      br = or(6234);
    var Gr = or(5452),
      tr = or(1618),
      er = or(6291),
      Ir = or(6297),
      vr = or(6289);

    function Mr(rr, Wr, or) {
      const mr = [];
      for (let xr = or - (0, br.v)(or); xr + br.e > Wr; xr -= br.e) {
        const Vr = [];
        for (let mr = xr; mr < xr + br.e; mr++) Vr.push(mr < Wr || mr > or ? null : {
          day: mr,
          played: rr.has(mr)
        });
        mr.push({
          start: xr,
          days: Vr
        })
      }
      return mr
    }
    const Jr = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function qr(rr) {
      return rr instanceof HTMLElement && void 0 !== rr.dataset.day ? {
        element: rr,
        day: Number(rr.dataset.day)
      } : null
    }
    const Hr = (0, mr.memo)((function(rr) {
        var Wr, or, xr, Zr;
        let {
          playDays: dr,
          hidden: Rr,
          extraPlayedDay: gr,
          visibility: Xr,
          onVisibilityChange: nr,
          userContext: Sr,
          ownStreak: Er,
          streakSaveWaitMs: Br,
          lastInGameDays: Nr,
          onStreakSaved: Ur
        } = rr;
        const {
          t: Dr,
          selectedLanguage: pr
        } = (0, zr.v)(), [Kr, Lr] = (0, mr.useState)("last12Months"), [lr, Qr] = (0, mr.useState)(null), [Fr, ar] = (0, mr.useState)(null), {
          played: Cr,
          lastDay: Ar
        } = (0, mr.useMemo)((() => {
          const rr = new Set((0, br.u)(dr));
          return null !== gr && rr.add(gr), {
            played: rr,
            lastDay: Math.max((0, br.s)(), ...rr)
          }
        }), [dr, gr]), fr = (0, mr.useMemo)((() => new Set(null === Er || void 0 === Er ? void 0 : Er.savedPlayDays)), [null === Er || void 0 === Er ? void 0 : Er.savedPlayDays]), Or = (0, mr.useMemo)((() => new Set(null === Er || void 0 === Er ? void 0 : Er.frozenPlayDays)), [null === Er || void 0 === Er ? void 0 : Er.frozenPlayDays]), hr = null !== (Wr = null === Er || void 0 === Er ? void 0 : Er.streakSavePrice) && void 0 !== Wr ? Wr : null, cr = null !== (or = null === Er || void 0 === Er ? void 0 : Er.streakFreezePrice) && void 0 !== or ? or : null, Hr = null !== hr, ur = (0, mr.useMemo)((() => {
          if (!Hr) return null;
          const rr = function(rr, Wr) {
            let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let mr = Wr - 1; mr >= Wr - or; mr--)
              if (!rr.has(mr)) return rr.has(mr - 1) ? mr : null;
            return null
          }(new Set((0, br.u)(dr)), Ar);
          return null !== rr && null !== Nr && rr >= Nr.first && rr <= Nr.last ? null : rr
        }), [Hr, dr, Ar, Nr]), Tr = null !== ur || null !== cr, [Yr, sr] = (0, mr.useState)(0), yr = (0, mr.useMemo)((() => {
          var rr;
          const Wr = null === Nr ? null : null !== (rr = Nr.endedAt) && void 0 !== rr ? rr : Date.now(),
            or = Math.max(Date.now() + Br, null === Wr ? 0 : Wr + 3e5);
          return or > Date.now() ? or : null
        }), [Br, Nr, dr, Yr]);
        (0, mr.useEffect)((() => {
          if (null === yr || !Tr) return;
          const rr = setTimeout((() => {
            Ur().finally((() => {
              sr((rr => rr + 1))
            }))
          }), yr - Date.now());
          return () => {
            clearTimeout(rr)
          }
        }), [yr, Tr, Ur]);
        const ir = (0, mr.useCallback)(((rr, Wr) => {
            ar(null === rr ? null : {
              refusal: rr,
              day: Wr
            })
          }), []),
          [Pr, jr] = (0, mr.useState)(null),
          rW = null === Fr || null === ur || Fr.day !== ur && "dayChanged" !== Fr.refusal || "inGame" === Fr.refusal && null === yr ? null : Fr.refusal,
          WW = (0, br.z)(Ar),
          {
            weeks: oW,
            daysPlayed: mW,
            streak: xW
          } = (0, mr.useMemo)((() => {
            const {
              first: rr,
              last: Wr
            } = (0, br.p)(Kr, Ar);
            let or = 0;
            for (const mr of Cr) mr >= rr && mr <= Wr && !Or.has(mr) && or++;
            return {
              weeks: Mr(Cr, rr, Wr),
              daysPlayed: or,
              streak: (0, br.m)(Cr, Ar)
            }
          }), [Cr, Ar, Kr, Or]),
          VW = (0, mr.useMemo)((() => {
            const rr = [{
              value: "last12Months",
              label: Dr("homePage:profileDaysPlayedLast12Months")
            }];
            for (let Wr = WW; Wr >= br.i; Wr--) rr.push({
              value: String(Wr),
              label: String(Wr)
            });
            return rr
          }), [WW, Dr]),
          ZW = (0, mr.useMemo)((() => new Intl.DateTimeFormat(pr.code, {
            month: "short",
            timeZone: "UTC"
          })), [pr.code]),
          dW = (0, mr.useMemo)((() => br.D.map((rr => ({
            value: rr,
            label: Dr(Jr[rr])
          })))), [Dr]),
          RW = (0, mr.useCallback)((rr => {
            if ("mouse" !== rr.pointerType) return;
            const Wr = qr(rr.target),
              or = rr.target === rr.currentTarget || rr.target instanceof HTMLElement && rr.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === Wr && or || Qr(Wr)
          }), []),
          gW = (0, mr.useCallback)((rr => {
            "mouse" === rr.pointerType && Qr(null)
          }), []),
          XW = (0, mr.useCallback)((rr => {
            Qr(qr(rr.target))
          }), []),
          nW = (0, mr.useCallback)((() => {
            Qr(null)
          }), []);
        return (0, kr.jsxs)("div", {
          className: "PlayerProfilePlayGraph",
          children: [Rr && (0, kr.jsxs)(kr.Fragment, {
            children: [(0, kr.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: Dr("homePage:profileDaysPlayed")
            }), (0, kr.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: Dr("homePage:profileDaysPlayedHidden")
            })]
          }), !Rr && (0, kr.jsxs)(kr.Fragment, {
            children: [(0, kr.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, kr.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === mW ? Dr("homePage:profileDaysPlayedCountOne") : Dr("homePage:profileDaysPlayedCount", {
                  count: mW.toLocaleString(pr.code)
                })
              }), xW > 0 && (0, kr.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: Dr("homePage:profileDaysPlayedStreak", {
                  count: xW.toLocaleString(pr.code)
                })
              }), (null !== hr || null !== cr) && (0, kr.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== ur && null !== hr && (0, kr.jsx)(Ir.d, {
                  day: ur,
                  today: Ar,
                  played: Cr,
                  price: hr,
                  disabled: null !== yr,
                  userContext: Sr,
                  onSaved: Ur,
                  onError: ir
                }), null !== cr && (0, kr.jsx)(vr.d, {
                  held: null !== (xr = null === Er || void 0 === Er ? void 0 : Er.streakFreezes) && void 0 !== xr ? xr : 0,
                  price: cr,
                  disabled: null !== yr,
                  userContext: Sr,
                  onBought: Ur,
                  onError: jr
                })]
              }), (0, kr.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, kr.jsx)(Gr.e, {
                  options: VW,
                  value: null !== (Zr = VW.find((rr => rr.value === String(Kr)))) && void 0 !== Zr ? Zr : VW[0],
                  onChange: rr => {
                    Qr(null), Lr("last12Months" === rr.value ? "last12Months" : Number(rr.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== Xr && (0, kr.jsx)(Gr.e, {
                  options: dW,
                  value: Xr,
                  label: Dr("homePage:profileVisibility"),
                  onChange: rr => {
                    rr.value !== Xr && nr(rr.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, kr.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: RW,
              onPointerLeave: gW,
              onClick: XW,
              children: oW.map((rr => {
                let {
                  start: Wr,
                  days: or
                } = rr;
                const mr = function(rr) {
                  for (const Wr of rr)
                    if (null !== Wr && 1 === new Date(Wr.day * Vr.i).getUTCDate()) return Wr.day;
                  return null
                }(or);
                return (0, kr.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, kr.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === mr ? null : ZW.format(mr * Vr.i)
                  }), or.map(((rr, Wr) => (0, kr.jsx)("div", {
                    className: wr()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === rr || void 0 === rr ? void 0 : rr.played,
                      PlayerProfilePlayGraphSaved: null !== rr && fr.has(rr.day),
                      PlayerProfilePlayGraphFrozen: null !== rr && Or.has(rr.day),
                      PlayerProfilePlayGraphOutside: null === rr,
                      PlayerProfilePlayGraphShown: null !== rr && rr.day === (null === lr || void 0 === lr ? void 0 : lr.day)
                    }),
                    "data-day": null === rr ? void 0 : rr.day
                  }, Wr)))]
                }, Wr)
              }))
            }), null !== lr && (0, kr.jsx)(tr.i, {
              reference: lr.element,
              placement: "top",
              className: "",
              onPressOutside: nW,
              children: Or.has(lr.day) ? Dr("streakSave:frozenDay", {
                day: (0, er.d)(pr.code, lr.day)
              }) : fr.has(lr.day) ? Dr("streakSave:savedDay", {
                day: (0, er.d)(pr.code, lr.day)
              }) : (0, er.d)(pr.code, lr.day)
            }), null !== rW && (0, kr.jsx)(Ir.e, {
              refusal: rW
            }), null === rW && null !== Pr && (0, kr.jsx)(Ir.e, {
              refusal: Pr
            }), null === rW && null === Pr && Tr && null !== yr && (0, kr.jsx)(Ir.i, {})]
          })]
        })
      })),
      ur = ["playDays", "timePlayed", "matchesPlayed"],
      Tr = br.D;
    var Yr = or(1604),
      sr = or(40055),
      yr = or(4618);
    const ir = {
      playDays: "homePage:profileDaysPlayed",
      timePlayed: "homePage:profileTimePlayed",
      matchesPlayed: "homePage:profileMatchesPlayed"
    };

    function Pr(rr) {
      let {
        privacy: Wr,
        setVisibility: or
      } = rr;
      const {
        t: xr
      } = (0, zr.v)(), Vr = (0, sr.h)(Wr), Zr = (0, mr.useMemo)((() => Tr.map((rr => ({
        value: rr,
        label: xr(Jr[rr])
      })))), [xr]);
      return (0, kr.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, kr.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: xr("homePage:profilePrivacy")
        }), (0, kr.jsx)("div", {
          className: "PlayerProfilePrivacySections",
          children: ur.map((rr => {
            var Wr;
            return (0, kr.jsxs)("div", {
              className: "PlayerProfilePrivacySection",
              children: [(0, kr.jsx)("div", {
                className: "PlayerProfilePrivacySectionLabel SmallTextBold",
                children: xr(ir[rr])
              }), (0, kr.jsx)(yr.e, {
                options: Zr,
                value: null !== (Wr = null === Vr || void 0 === Vr ? void 0 : Vr[rr]) && void 0 !== Wr ? Wr : null,
                onChange: Wr => {
                  or(rr, Wr)
                },
                ariaLabel: xr(ir[rr])
              })]
            }, rr)
          }))
        })]
      })
    }

    function jr(rr) {
      let {
        privacy: Wr,
        setVisibility: or
      } = rr;
      const {
        t: xr
      } = (0, zr.v)(), Vr = (0, mr.useMemo)((() => new sr.d), []);
      (0, mr.useEffect)((() => {
        Vr.set(Wr)
      }), [Vr, Wr]);
      const Zr = (0, mr.useRef)(or);
      Zr.current = or;
      const dr = (0, mr.useRef)(null);
      return (0, mr.useEffect)((() => () => {
        var rr;
        null === (rr = dr.current) || void 0 === rr || rr.tearDownNotification()
      }), []), (0, kr.jsxs)("button", {
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var rr;
          null === (rr = dr.current) || void 0 === rr || rr.tearDownNotification(), dr.current = Yr.NotificationProvider.showCustomPopup({
            body: (0, kr.jsx)(Pr, {
              privacy: Vr,
              setVisibility: (rr, Wr) => {
                Zr.current(rr, Wr)
              }
            })
          })
        },
        children: [(0, kr.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, kr.jsx)(Or.e, {
            name: "lock"
          })
        }), (0, kr.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, kr.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: xr("homePage:profilePrivacy")
          }), (0, kr.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: xr("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, kr.jsx)(Or.e, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }

    function rW(rr, Wr, or, xr) {
      const [Vr, Zr] = (0, mr.useState)(null), [dr, Rr] = (0, mr.useState)(Wr);
      dr !== Wr && (Rr(Wr), Zr(null));
      const gr = (0, mr.useRef)({}),
        nr = (0, mr.useRef)(0),
        Sr = (0, mr.useRef)(null),
        Er = (0, mr.useRef)({}),
        Br = (0, mr.useRef)(!0);
      (0, mr.useEffect)((() => (Br.current = !0, () => {
        Br.current = !1
      })), []);
      const Nr = (0, mr.useCallback)(((rr, Wr, or) => {
          Zr((mr => {
            const xr = (null === mr || void 0 === mr ? void 0 : mr.userContext) === rr ? mr.bySection : {};
            return {
              userContext: rr,
              bySection: {
                ...xr,
                [Wr]: or
              }
            }
          }))
        }), []),
        Ur = (0, mr.useCallback)(((Wr, or) => {
          var mr;
          const Vr = ++nr.current;
          gr.current[Wr] = Vr, Nr(rr, Wr, or);
          const Zr = () => gr.current[Wr] === Vr;
          Er.current[Wr] = (null !== (mr = Er.current[Wr]) && void 0 !== mr ? mr : Promise.resolve()).then((() => Xr.e.setProfileVisibility(rr, Wr, or))).then((() => {
            var mr;
            const Vr = (null === (mr = Sr.current) || void 0 === mr ? void 0 : mr.userContext) === rr ? Sr.current.bySection : {};
            Sr.current = {
              userContext: rr,
              bySection: {
                ...Vr,
                [Wr]: or
              }
            }, Zr() && xr()
          }), (or => {
            if (console.error("Failed to set profile visibility", Wr, or), Zr()) {
              var mr;
              if (Br.current) Nr(rr, Wr, (() => {
                var or;
                return (null === (or = Sr.current) || void 0 === or ? void 0 : or.userContext) === rr ? Sr.current.bySection[Wr] : void 0
              })()), Yr.NotificationProvider.showAlertPopup({
                title: null !== (mr = null === or || void 0 === or ? void 0 : or.errorMessageForUser) && void 0 !== mr ? mr : "general:error",
                confirmText: "general:ok"
              });
              xr().then((or => {
                or && Br.current && Zr() && Nr(rr, Wr, void 0)
              }))
            }
          }))
        }), [rr, xr, Nr]);
      return {
        privacy: (0, mr.useMemo)((() => {
          if (null === or) return null;
          const Wr = {
              ...or
            },
            mr = (null === Vr || void 0 === Vr ? void 0 : Vr.userContext) === rr ? Vr.bySection : {};
          for (const [rr, or] of Object.entries(mr)) void 0 !== or && (Wr[rr] = or);
          return Wr
        }), [or, Vr, rr]),
        setVisibility: Ur
      }
    }
    var WW = or(6228),
      oW = or(20),
      mW = or(2321),
      xW = or(4679),
      VW = or(2373),
      ZW = or(5919),
      dW = or(103),
      RW = or(6299);
    const gW = [Cr],
      XW = (0, pr.d)() ? (0, mr.lazy)((() => Promise.all([or.e(281), or.e(313), or.e(280), or.e(293), or.e(314), or.e(199)]).then((() => or(53181))))) : null;

    function nW(rr) {
      var Wr;
      let {
        profile: or
      } = rr;
      const {
        t: mr,
        selectedLanguage: xr
      } = (0, zr.v)();
      let Zr = mr("homePage:profileUnknown");
      if (or.lastOnline) {
        const rr = (0, zr.l)(xr.code, "homePage:profileTimeAgo");
        Zr = mr("homePage:profileTimeAgo", {
          time: (0, Vr.hb)(rr, or.lastOnline, Date.now())
        })
      }
      let dr = mr("homePage:profileUnknown");
      or.accountCreatedAt && (dr = new Date(or.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const Rr = null !== (Wr = or.matchesPlayed) && void 0 !== Wr ? Wr : 0;
      return (0, kr.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== or.timePlayedHidden && (0, kr.jsx)(hr, {
          tone: "indigo",
          icon: "hourglass",
          label: mr("homePage:profileTimePlayed"),
          value: (0, xW.c)(or.totalPlayMinutes)
        }), (0, kr.jsx)(hr, {
          tone: "teal",
          icon: "wifi",
          label: mr("homePage:profileLastOnline"),
          value: Zr
        }), (0, kr.jsx)(hr, {
          tone: "pink",
          icon: "calendar",
          label: mr("homePage:profileJoined"),
          value: dr
        }), Rr > 0 && (0, kr.jsx)(hr, {
          tone: "orange",
          icon: "swords",
          label: mr("homePage:profileMatchesPlayed"),
          value: Rr.toLocaleString()
        })]
      })
    }

    function SW() {
      var rr, Wr, or;
      const {
        t: pr
      } = (0, zr.v)(), Cr = (0, Qr.useNavigatePreserveSearch)(), fr = (0, Er.h)(), {
        playerName: hr,
        playerUrlName: br
      } = (0, xr.q)(), Gr = (0, xr.n)(), tr = (0, Zr.e)(Gr.pathname), er = tr && ("urlId" in tr ? `urlId:${tr.urlId}` : `name:${tr.lowerCaseName}`), Ir = (0, mr.useRef)(er);
      Ir.current = er;
      const {
        userContext: Mr,
        isUserContextUpdating: Jr
      } = (0, Nr.d)(), qr = (0, mr.useRef)(null), ur = (0, mr.useRef)(null), Tr = (0, mr.useRef)(null), Yr = (0, mr.useRef)(!1), sr = (0, mr.useRef)(null), yr = (0, mr.useRef)((0, Vr.mc)(gW)), [ir, Pr] = (0, mr.useState)((() => {
        const rr = tr && ar.e.peek(Mr, tr);
        return rr ? {
          status: "loaded",
          profile: rr,
          playerKey: er
        } : {
          status: "loading"
        }
      })), [xW, SW] = (0, mr.useState)(0);
      (0, mr.useEffect)(Fr.h, []), (0, mr.useEffect)((() => {
        mW.gameBridge.send("leaveGame", {
          reloadPath: null
        }), oW.d.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [Gr.key]);
      const EW = () => {
        const rr = (0, Qr.getPreviousLocation)();
        null === rr || rr.startsWith("/play") ? (0, Qr.navigateToHomePage)() : Cr(-1)
      };
      (0, RW.c)(EW), (0, mr.useEffect)((() => {
        var rr;
        if (Jr) return;
        if (!tr) return void Pr({
          status: "notFound",
          playerKey: er
        });
        const Wr = "urlId" in tr && (null === (rr = ur.current) || void 0 === rr ? void 0 : rr.urlId) === tr.urlId && Tr.current === Mr;
        if (Wr && Yr.current) return;
        const or = Wr ? null : ar.e.peek(Mr, tr);
        let mr = !1;
        const xr = rr => "loaded" === rr.status && (rr.playerKey === er || "urlId" in tr && rr.profile.urlId === tr.urlId);
        return or ? (Tr.current = Mr, Yr.current = !1, Pr({
          status: "loaded",
          profile: or,
          playerKey: er
        }), ar.e.invalidate(tr)) : Pr((rr => xr(rr) ? rr : {
          status: "loading"
        })), async function(rr, Wr) {
          if ("lowerCaseName" in Wr && Wr.lowerCaseName.length > Rr.l) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await Xr.e.getPlayerProfile(rr, Wr, Sr)
            }
          } catch (or) {
            return (0, nr.d)(or) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", or), {
              status: "failed"
            })
          }
        }(Mr, tr).then((rr => {
          mr || ("loaded" === rr.status && (Tr.current = Mr, Yr.current = !0), Pr((Wr => "failed" === rr.status && xr(Wr) ? Wr : {
            ...rr,
            playerKey: er
          })))
        })), () => {
          mr = !0
        }
      }), [Jr, er, Mr, xW]);
      const BW = "loading" === ir.status || ir.playerKey === er || "loaded" === ir.status && !!tr && "urlId" in tr && ir.profile.urlId === tr.urlId ? ir : {
          status: "loading"
        },
        NW = "loaded" === BW.status ? BW.profile : null,
        UW = "loading" === BW.status ? null : function(rr) {
          if ("loaded" === rr.status) {
            const {
              profile: Wr
            } = rr;
            return (0, gr.Q)({
              urlId: Wr.urlId,
              name: Wr.player.name,
              ranks: Wr.player.ranks,
              socialLinks: Wr.socialLinks
            })
          }
          return "notFound" === rr.status ? (0, gr.$)() : null
        }(BW),
        zW = null !== NW && void 0 !== NW && NW.urlId ? (0, Zr.f)({
          urlId: NW.urlId,
          name: NW.player.name
        }) : null;
      (0, Br.d)(zW);
      const DW = null !== NW && void 0 !== NW && NW.player.cosmetics.profileEffect ? Ar.h[NW.player.cosmetics.profileEffect] : void 0,
        pW = null !== NW && !Jr && Mr.getPlayerName().toLowerCase() === NW.player.name.toLowerCase(),
        KW = (0, VW.d)(null === NW || void 0 === NW ? void 0 : NW.player.name),
        LW = pW && Mr.playerHasRank("youtuber");
      ur.current = NW;
      const lW = (0, mr.useCallback)((() => {
          if (!tr) return Promise.resolve(!1);
          ar.e.invalidate(tr);
          const rr = ar.e.get(Mr, tr).then((Wr => {
            const or = sr.current;
            return or && or !== rr ? or : Ir.current === er && (Yr.current = !0, Pr({
              status: "loaded",
              profile: Wr,
              playerKey: er
            }), !0)
          })).catch((Wr => {
            console.error("Failed to refresh user profile", Wr);
            const or = sr.current;
            return !(!or || or === rr) && or
          }));
          return sr.current = rr, rr
        }), [er, Mr]),
        QW = (0, mr.useMemo)((() => function(rr) {
          return null !== rr && void 0 !== rr && rr.privacy ? rr.privacy : void 0 === (null === rr || void 0 === rr ? void 0 : rr.playDaysVisibility) ? null : {
            playDays: rr.playDaysVisibility
          }
        }(NW)), [NW]),
        {
          privacy: FW,
          setVisibility: aW
        } = rW(Mr, null !== (rr = null === NW || void 0 === NW ? void 0 : NW.player.name) && void 0 !== rr ? rr : null, QW, lW),
        CW = (0, mr.useCallback)((rr => {
          aW("playDays", rr)
        }), [aW]);
      (0, vr.i)(pW ? NW : null, Mr, lW);
      const AW = (0, mr.useCallback)((() => {
        var rr;
        const Wr = ur.current;
        return !(!Wr || null === (rr = qr.current) || void 0 === rr || !rr.isReady()) && (qr.current.setAllCosmetics(Wr.player.cosmetics), !0)
      }), []);
      return (0, mr.useEffect)((() => {
        if (!NW) return;
        let rr, Wr = !1;
        const or = () => {
          Wr || AW() || (rr = setTimeout(or, 100))
        };
        return or(), () => {
          Wr = !0, clearTimeout(rr)
        }
      }), [NW, AW]), (0, kr.jsxs)("div", {
        className: wr()("PlayerProfile", {
          PlayerProfilePortrait: fr
        }),
        children: [UW && (0, kr.jsx)(dr.d, {
          meta: UW
        }), (0, kr.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [DW && (0, kr.jsx)(DW, {}), !DW && (0, kr.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${yr.current})`
            }
          })]
        }), (0, kr.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, kr.jsx)(lr.b, {
            onClick: EW,
            children: pr("general:back")
          }), NW && !Jr && !pW && dW.featureFlags.useSocialFeatures && (0, kr.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, kr.jsx)(ZW.e, {
              playerName: NW.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === BW.status && (0, kr.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, kr.jsx)(Lr.d, {})
        }), ("notFound" === BW.status || "failed" === BW.status) && (0, kr.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, kr.jsx)(Or.e, {
            name: "face-dizzy"
          }), (0, kr.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === BW.status ? pr("socialBar:playerNotFound", {
              playerName: null !== br && void 0 !== br ? br : hr
            }) : pr("playerProfile:loadFailed")
          }), "failed" === BW.status && (0, kr.jsx)(lr.e, {
            onClick: () => {
              SW((rr => rr + 1))
            },
            children: pr("general:tryAgain")
          })]
        }), NW && (0, kr.jsxs)("div", {
          className: wr()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== XW
          }),
          children: [(0, kr.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, kr.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, kr.jsx)(Ur.d, {
                text: (0, Dr.o)(NW.player.ranks, NW.player.name, NW.player.nameColour),
                friendBadgeFor: KW ? NW.player.name : void 0
              })
            }), (0, kr.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, kr.jsx)(mr.Suspense, {
                fallback: (0, kr.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, kr.jsx)(Lr.d, {})
                }),
                children: (0, kr.jsx)(Fr.b, {
                  ref: qr,
                  onReady: () => {
                    AW()
                  }
                })
              })
            })]
          }), (0, kr.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, kr.jsx)(nW, {
              profile: NW
            }), void 0 !== NW.playDays && (0, kr.jsx)(Hr, {
              playDays: NW.playDays,
              hidden: !0 === NW.playDaysHidden,
              extraPlayedDay: pW && void 0 !== NW.playDaysVisibility ? (0, WW.f)(NW.player.name) : null,
              visibility: null !== (Wr = null === FW || void 0 === FW ? void 0 : FW.playDays) && void 0 !== Wr ? Wr : null,
              onVisibilityChange: CW,
              userContext: Mr,
              ownStreak: pW ? NW : null,
              streakSaveWaitMs: pW && null !== (or = NW.streakSaveWaitMs) && void 0 !== or ? or : 0,
              lastInGameDays: pW ? (0, WW.d)(NW.player.name) : null,
              onStreakSaved: lW
            }, NW.player.name), XW && (0, kr.jsx)(mr.Suspense, {
              fallback: null,
              children: (0, kr.jsx)(XW, {
                player: NW.player,
                isOwnProfile: pW
              })
            }), (NW.socialLinks.length > 0 || LW) && (0, kr.jsx)(cr.d, {
              socialLinks: NW.socialLinks,
              editable: LW,
              userContext: Mr,
              onLinksUpdated: lW
            }), (0, kr.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, kr.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: pr("homePage:profileReleasedGames")
              }), 0 === NW.releasedGames.length && (0, kr.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: pr("homePage:profileNoReleasedGames")
              }), NW.releasedGames.length > 0 && (0, kr.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: NW.releasedGames.map((rr => (0, kr.jsx)(Kr.e, {
                  source: {
                    type: "preview",
                    preview: rr
                  },
                  gameWidth: "100%",
                  useLongRatio: !0,
                  hideFavourites: !0,
                  entrySource: "other"
                }, rr.schematicId)))
              })]
            }), pW && void 0 !== NW.privacy && null !== FW && (0, kr.jsx)(jr, {
              privacy: FW,
              setVisibility: aW
            })]
          })]
        })]
      })
    }
  },
  37228: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Ur
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(6367),
      Zr = or(1329),
      dr = or(1644),
      Rr = or(1733),
      gr = or(1793),
      Xr = or(1604),
      nr = or(4107),
      Sr = or(1425);
    const Er = {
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

    function Br(rr) {
      let {
        platform: Wr
      } = rr;
      const or = "youtube" === Wr;
      return (0, Sr.jsxs)("span", {
        className: xr()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: or
        }),
        children: [or && (0, Sr.jsx)(nr.d, {
          variant: "white"
        }), !or && (0, Sr.jsx)(dr.e, {
          name: Er[Wr].icon,
          kit: "brands"
        })]
      })
    }

    function Nr(rr) {
      let {
        platform: Wr,
        link: or,
        editable: mr,
        userContext: xr,
        onLinksUpdated: nr
      } = rr;
      const {
        t: Nr
      } = (0, Zr.v)(), Ur = Er[Wr];
      if (!or && !mr) return null;

      function zr() {
        var rr;
        if (!xr || !nr) return;
        Xr.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Ur.name
            }
          },
          prefixText: Vr.t[Wr],
          placeholderText: "playBloxd",
          initialValue: null !== (rr = null === or || void 0 === or ? void 0 : or.handle) && void 0 !== rr ? rr : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: or ? "general:remove" : void 0
        }).getResult().then((async rr => {
          if ("notificationTornDown" !== rr && null !== rr) try {
            "submit" === rr.type ? await gr.e.setSocialLink(xr, Wr, rr.value) : await gr.e.clearSocialLink(xr, Wr), nr()
          } catch (or) {
            console.error("Failed to update social link", or), Xr.NotificationProvider.showAlertPopup({
              title: or.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (or) {
        const rr = `@${or.handle}`;
        return (0, Sr.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: Ur.color
          },
          href: or.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Sr.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Sr.jsx)(Br, {
              platform: Wr
            }), (0, Sr.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Sr.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: rr
              })
            })]
          }), mr && (0, Sr.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Rr.lb)({
              stopPropagation: !0
            }),
            onClick: rr => {
              rr.stopPropagation(), rr.preventDefault(), zr()
            },
            children: (0, Sr.jsx)(dr.e, {
              name: "pen-to-square"
            })
          }), !mr && (0, Sr.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Sr.jsx)(dr.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Sr.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: Ur.color
        },
        ...(0, Rr.lb)(),
        onClick: () => {
          zr()
        },
        children: [(0, Sr.jsx)(Br, {
          platform: Wr
        }), (0, Sr.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Sr.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Ur.name
          }), (0, Sr.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Nr("homePage:profileSocialLinkAdd")
          })]
        }), (0, Sr.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Sr.jsx)(dr.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Ur(rr) {
      let {
        socialLinks: Wr,
        editable: or = !1,
        userContext: mr,
        onLinksUpdated: xr
      } = rr;
      if (!or && 0 === Wr.length) return null;
      const Zr = new Map(Wr.map((rr => [rr.platform, rr]))),
        dr = or ? Vr.r : Wr.map((rr => rr.platform));
      return (0, Sr.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Sr.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: dr.map((rr => (0, Sr.jsx)(Nr, {
            platform: rr,
            link: Zr.get(rr),
            editable: or,
            userContext: mr,
            onLinksUpdated: xr
          }, rr)))
        })
      })
    }
  },
  40055: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr,
      h: () => Vr
    });
    var mr = or(68);
    class xr {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(rr) {
        if (rr !== this.value) {
          this.value = rr;
          for (const rr of this.listeners) rr()
        }
      }
      claim(rr) {
        return this.set(rr), () => {
          this.value === rr && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
    }

    function Vr(rr) {
      const [Wr, or] = (0, mr.useState)((() => rr.get()));
      return (0, mr.useEffect)((() => (or(rr.get()), rr.subscribe((() => {
        or(rr.get())
      })))), [rr]), Wr
    }
  },
  16553: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);