export const id = 231;
export const ids = [231];
export const modules = {
  39707: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => wL
    });
    var Yb = Qb(73),
      Vb = Qb(1905),
      Hb = Qb(445),
      Sb = Qb(767),
      rb = Qb(1999),
      fb = Qb(1534),
      mb = Qb(1919),
      Ab = Qb(1868),
      Fb = Qb(4683);
    const wb = {
      retries: 2,
      minTimeout: 2e3
    };
    var Xb = Qb(1395),
      Gb = Qb(1995),
      Tb = Qb(1400),
      kb = Qb(2367),
      ib = Qb(1477),
      ab = Qb(424),
      lb = Qb(4e3),
      Nb = Qb(5576),
      sb = Qb(1821),
      xb = Qb(1811),
      zb = Qb(1889),
      Pb = Qb(4325),
      gb = Qb(4362),
      Jb = Qb(16008),
      eb = Qb(3615),
      Kb = Qb(1385),
      pb = Qb.n(Kb),
      Mb = Qb(1729),
      ob = Qb(1569);

    function jb(bb) {
      let {
        icon: Lb,
        label: Qb,
        value: Yb,
        tone: Vb
      } = bb;
      return (0, ob.jsxs)("div", {
        className: `PlayerProfileStat PlayerProfileStat--${Vb}`,
        children: [(0, ob.jsx)(Mb.b, {
          name: Lb,
          className: "PlayerProfileStatIcon"
        }), (0, ob.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, ob.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: Qb
          }), (0, ob.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: Yb
          })]
        })]
      })
    }
    var Ib = Qb(36660),
      Eb = Qb(5973);
    var Ob = Qb(5169),
      Bb = Qb(1710),
      hb = Qb(6128),
      tb = Qb(6130),
      Cb = Qb(6123);

    function qb(bb, Lb, Qb) {
      const Yb = [];
      for (let Vb = Qb - (0, Eb.k)(Qb); Vb + Eb.b > Lb; Vb -= Eb.b) {
        const Hb = [];
        for (let Yb = Vb; Yb < Vb + Eb.b; Yb++) Hb.push(Yb < Lb || Yb > Qb ? null : {
          day: Yb,
          played: bb.has(Yb)
        });
        Yb.push({
          start: Vb,
          days: Hb
        })
      }
      return Yb
    }
    const ub = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function cb(bb) {
      return bb instanceof HTMLElement && void 0 !== bb.dataset.day ? {
        element: bb,
        day: Number(bb.dataset.day)
      } : null
    }
    const yb = (0, Yb.memo)((function(bb) {
        var Lb, Qb, Vb, Sb;
        let {
          playDays: rb,
          hidden: fb,
          extraPlayedDay: mb,
          visibility: Ab,
          onVisibilityChange: Fb,
          userContext: wb,
          ownStreak: Xb,
          streakSaveWaitMs: Gb,
          lastInGameDays: Tb,
          onStreakSaved: kb
        } = bb;
        const {
          t: ab,
          selectedLanguage: lb
        } = (0, ib.F)(), [Nb, sb] = (0, Yb.useState)("last12Months"), [xb, zb] = (0, Yb.useState)(null), [Pb, gb] = (0, Yb.useState)(null), {
          played: Jb,
          lastDay: eb
        } = (0, Yb.useMemo)((() => {
          const bb = new Set((0, Eb.j)(rb));
          return null !== mb && bb.add(mb), {
            played: bb,
            lastDay: Math.max((0, Eb.i)(), ...bb)
          }
        }), [rb, mb]), Kb = (0, Yb.useMemo)((() => new Set(null === Xb || void 0 === Xb ? void 0 : Xb.savedPlayDays)), [null === Xb || void 0 === Xb ? void 0 : Xb.savedPlayDays]), Mb = (0, Yb.useMemo)((() => new Set(null === Xb || void 0 === Xb ? void 0 : Xb.frozenPlayDays)), [null === Xb || void 0 === Xb ? void 0 : Xb.frozenPlayDays]), jb = null !== (Lb = null === Xb || void 0 === Xb ? void 0 : Xb.streakSavePrice) && void 0 !== Lb ? Lb : null, Ib = null !== (Qb = null === Xb || void 0 === Xb ? void 0 : Xb.streakFreezePrice) && void 0 !== Qb ? Qb : null, yb = null !== jb, Wb = (0, Yb.useMemo)((() => {
          if (!yb) return null;
          const bb = function(bb, Lb) {
            let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let Yb = Lb - 1; Yb >= Lb - Qb; Yb--)
              if (!bb.has(Yb)) return bb.has(Yb - 1) ? Yb : null;
            return null
          }(new Set((0, Eb.j)(rb)), eb);
          return null !== bb && null !== Tb && bb >= Tb.first && bb <= Tb.last ? null : bb
        }), [yb, rb, eb, Tb]), Db = null !== Wb || null !== Ib, [Ub, Zb] = (0, Yb.useState)(0), nb = (0, Yb.useMemo)((() => {
          var bb;
          const Lb = null === Tb ? null : null !== (bb = Tb.endedAt) && void 0 !== bb ? bb : Date.now(),
            Qb = Math.max(Date.now() + Gb, null === Lb ? 0 : Lb + 3e5);
          return Qb > Date.now() ? Qb : null
        }), [Gb, Tb, rb, Ub]);
        (0, Yb.useEffect)((() => {
          if (null === nb || !Db) return;
          const bb = setTimeout((() => {
            kb().finally((() => {
              Zb((bb => bb + 1))
            }))
          }), nb - Date.now());
          return () => {
            clearTimeout(bb)
          }
        }), [nb, Db, kb]);
        const vb = (0, Yb.useCallback)(((bb, Lb) => {
            gb(null === bb ? null : {
              refusal: bb,
              day: Lb
            })
          }), []),
          [Rb, db] = (0, Yb.useState)(null),
          bL = null === Pb || null === Wb || Pb.day !== Wb && "dayChanged" !== Pb.refusal || "inGame" === Pb.refusal && null === nb ? null : Pb.refusal,
          LL = (0, Eb.n)(eb),
          {
            weeks: QL,
            daysPlayed: YL,
            streak: VL
          } = (0, Yb.useMemo)((() => {
            const {
              first: bb,
              last: Lb
            } = (0, Eb.h)(Nb, eb);
            let Qb = 0;
            for (const Yb of Jb) Yb >= bb && Yb <= Lb && !Mb.has(Yb) && Qb++;
            return {
              weeks: qb(Jb, bb, Lb),
              daysPlayed: Qb,
              streak: (0, Eb.d)(Jb, eb)
            }
          }), [Jb, eb, Nb, Mb]),
          HL = (0, Yb.useMemo)((() => {
            const bb = [{
              value: "last12Months",
              label: ab("homePage:profileDaysPlayedLast12Months")
            }];
            for (let Lb = LL; Lb >= Eb.c; Lb--) bb.push({
              value: String(Lb),
              label: String(Lb)
            });
            return bb
          }), [LL, ab]),
          SL = (0, Yb.useMemo)((() => new Intl.DateTimeFormat(lb.code, {
            month: "short",
            timeZone: "UTC"
          })), [lb.code]),
          rL = (0, Yb.useMemo)((() => Eb.p.map((bb => ({
            value: bb,
            label: ab(ub[bb])
          })))), [ab]),
          fL = (0, Yb.useCallback)((bb => {
            if ("mouse" !== bb.pointerType) return;
            const Lb = cb(bb.target),
              Qb = bb.target === bb.currentTarget || bb.target instanceof HTMLElement && bb.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === Lb && Qb || zb(Lb)
          }), []),
          mL = (0, Yb.useCallback)((bb => {
            "mouse" === bb.pointerType && zb(null)
          }), []),
          AL = (0, Yb.useCallback)((bb => {
            zb(cb(bb.target))
          }), []),
          FL = (0, Yb.useCallback)((() => {
            zb(null)
          }), []);
        return (0, ob.jsxs)("div", {
          className: "PlayerProfilePlayGraph",
          children: [fb && (0, ob.jsxs)(ob.Fragment, {
            children: [(0, ob.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: ab("homePage:profileDaysPlayed")
            }), (0, ob.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: ab("homePage:profileDaysPlayedHidden")
            })]
          }), !fb && (0, ob.jsxs)(ob.Fragment, {
            children: [(0, ob.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, ob.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === YL ? ab("homePage:profileDaysPlayedCountOne") : ab("homePage:profileDaysPlayedCount", {
                  count: YL.toLocaleString(lb.code)
                })
              }), VL > 0 && (0, ob.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: ab("homePage:profileDaysPlayedStreak", {
                  count: VL.toLocaleString(lb.code)
                })
              }), (null !== jb || null !== Ib) && (0, ob.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== Wb && null !== jb && (0, ob.jsx)(tb.c, {
                  day: Wb,
                  today: eb,
                  played: Jb,
                  price: jb,
                  disabled: null !== nb,
                  userContext: wb,
                  onSaved: kb,
                  onError: vb
                }), null !== Ib && (0, ob.jsx)(Cb.d, {
                  zA: null !== (Vb = null === Xb || void 0 === Xb ? void 0 : Xb.streakFreezes) && void 0 !== Vb ? Vb : 0,
                  price: Ib,
                  disabled: null !== nb,
                  userContext: wb,
                  onBought: kb,
                  onError: db
                })]
              }), (0, ob.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, ob.jsx)(Ob.e, {
                  options: HL,
                  value: null !== (Sb = HL.find((bb => bb.value === String(Nb)))) && void 0 !== Sb ? Sb : HL[0],
                  onChange: bb => {
                    zb(null), sb("last12Months" === bb.value ? "last12Months" : Number(bb.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== Ab && (0, ob.jsx)(Ob.e, {
                  options: rL,
                  value: Ab,
                  label: ab("homePage:profileVisibility"),
                  onChange: bb => {
                    bb.value !== Ab && Fb(bb.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, ob.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: fL,
              onPointerLeave: mL,
              onClick: AL,
              children: QL.map((bb => {
                let {
                  start: Lb,
                  days: Qb
                } = bb;
                const Yb = function(bb) {
                  for (const Lb of bb)
                    if (null !== Lb && 1 === new Date(Lb.day * Hb.f).getUTCDate()) return Lb.day;
                  return null
                }(Qb);
                return (0, ob.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, ob.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === Yb ? null : SL.format(Yb * Hb.f)
                  }), Qb.map(((bb, Lb) => (0, ob.jsx)("div", {
                    className: pb()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === bb || void 0 === bb ? void 0 : bb.played,
                      PlayerProfilePlayGraphSaved: null !== bb && Kb.has(bb.day),
                      PlayerProfilePlayGraphFrozen: null !== bb && Mb.has(bb.day),
                      PlayerProfilePlayGraphOutside: null === bb,
                      PlayerProfilePlayGraphShown: null !== bb && bb.day === (null === xb || void 0 === xb ? void 0 : xb.day)
                    }),
                    "data-day": null === bb ? void 0 : bb.day
                  }, Lb)))]
                }, Lb)
              }))
            }), null !== xb && (0, ob.jsx)(Bb.e, {
              reference: xb.element,
              placement: "top",
              className: "",
              onPressOutside: FL,
              children: Mb.has(xb.day) ? ab("streakSave:frozenDay", {
                day: (0, hb.e)(lb.code, xb.day)
              }) : Kb.has(xb.day) ? ab("streakSave:savedDay", {
                day: (0, hb.e)(lb.code, xb.day)
              }) : (0, hb.e)(lb.code, xb.day)
            }), null !== bL && (0, ob.jsx)(tb.e, {
              refusal: bL
            }), null === bL && null !== Rb && (0, ob.jsx)(tb.e, {
              refusal: Rb
            }), null === bL && null === Rb && Db && null !== nb && (0, ob.jsx)(tb.f, {})]
          })]
        })
      })),
      Wb = ["playDays", "timePlayed", "matchesPlayed"],
      Db = Eb.p;
    var Ub = Qb(1694),
      Zb = Qb(39712),
      nb = Qb(4449);
    const vb = {
      playDays: "homePage:profileDaysPlayed",
      timePlayed: "homePage:profileTimePlayed",
      matchesPlayed: "homePage:profileMatchesPlayed"
    };

    function Rb(bb) {
      let {
        privacy: Lb,
        setVisibility: Qb
      } = bb;
      const {
        t: Vb
      } = (0, ib.F)(), Hb = (0, Zb.f)(Lb), Sb = (0, Yb.useMemo)((() => Db.map((bb => ({
        value: bb,
        label: Vb(ub[bb])
      })))), [Vb]);
      return (0, ob.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, ob.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: Vb("homePage:profilePrivacy")
        }), (0, ob.jsx)("div", {
          className: "PlayerProfilePrivacySections",
          children: Wb.map((bb => {
            var Lb;
            return (0, ob.jsxs)("div", {
              className: "PlayerProfilePrivacySection",
              children: [(0, ob.jsx)("div", {
                className: "PlayerProfilePrivacySectionLabel SmallTextBold",
                children: Vb(vb[bb])
              }), (0, ob.jsx)(nb.d, {
                options: Sb,
                value: null !== (Lb = null === Hb || void 0 === Hb ? void 0 : Hb[bb]) && void 0 !== Lb ? Lb : null,
                onChange: Lb => {
                  Qb(bb, Lb)
                },
                ariaLabel: Vb(vb[bb])
              })]
            }, bb)
          }))
        })]
      })
    }

    function db(bb) {
      let {
        privacy: Lb,
        setVisibility: Qb
      } = bb;
      const {
        t: Vb
      } = (0, ib.F)(), Hb = (0, Yb.useMemo)((() => new Zb.d), []);
      (0, Yb.useEffect)((() => {
        Hb.set(Lb)
      }), [Hb, Lb]);
      const Sb = (0, Yb.useRef)(Qb);
      Sb.current = Qb;
      const rb = (0, Yb.useRef)(null);
      return (0, Yb.useEffect)((() => () => {
        var bb;
        null === (bb = rb.current) || void 0 === bb || bb.tearDownNotification()
      }), []), (0, ob.jsxs)("button", {
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var bb;
          null === (bb = rb.current) || void 0 === bb || bb.tearDownNotification(), rb.current = Ub.NotificationProvider.showCustomPopup({
            body: (0, ob.jsx)(Rb, {
              privacy: Hb,
              setVisibility: (bb, Lb) => {
                Sb.current(bb, Lb)
              }
            })
          })
        },
        children: [(0, ob.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, ob.jsx)(Mb.b, {
            name: "lock"
          })
        }), (0, ob.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, ob.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: Vb("homePage:profilePrivacy")
          }), (0, ob.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: Vb("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, ob.jsx)(Mb.b, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }

    function bL(bb, Lb, Qb, Vb) {
      const [Hb, Sb] = (0, Yb.useState)(null), [rb, fb] = (0, Yb.useState)(Lb);
      rb !== Lb && (fb(Lb), Sb(null));
      const mb = (0, Yb.useRef)({}),
        Fb = (0, Yb.useRef)(0),
        wb = (0, Yb.useRef)(null),
        Xb = (0, Yb.useRef)({}),
        Gb = (0, Yb.useRef)(!0);
      (0, Yb.useEffect)((() => (Gb.current = !0, () => {
        Gb.current = !1
      })), []);
      const Tb = (0, Yb.useCallback)(((bb, Lb, Qb) => {
          Sb((Yb => {
            const Vb = (null === Yb || void 0 === Yb ? void 0 : Yb.userContext) === bb ? Yb.bySection : {};
            return {
              userContext: bb,
              bySection: {
                ...Vb,
                [Lb]: Qb
              }
            }
          }))
        }), []),
        kb = (0, Yb.useCallback)(((Lb, Qb) => {
          var Yb;
          const Hb = ++Fb.current;
          mb.current[Lb] = Hb, Tb(bb, Lb, Qb);
          const Sb = () => mb.current[Lb] === Hb;
          Xb.current[Lb] = (null !== (Yb = Xb.current[Lb]) && void 0 !== Yb ? Yb : Promise.resolve()).then((() => Ab.c.setProfileVisibility(bb, Lb, Qb))).then((() => {
            var Yb;
            const Hb = (null === (Yb = wb.current) || void 0 === Yb ? void 0 : Yb.userContext) === bb ? wb.current.bySection : {};
            wb.current = {
              userContext: bb,
              bySection: {
                ...Hb,
                [Lb]: Qb
              }
            }, Sb() && Vb()
          }), (Qb => {
            if (console.error("Failed to set profile visibility", Lb, Qb), Sb()) {
              var Yb;
              if (Gb.current) Tb(bb, Lb, (() => {
                var Qb;
                return (null === (Qb = wb.current) || void 0 === Qb ? void 0 : Qb.userContext) === bb ? wb.current.bySection[Lb] : void 0
              })()), Ub.NotificationProvider.showAlertPopup({
                title: null !== (Yb = null === Qb || void 0 === Qb ? void 0 : Qb.errorMessageForUser) && void 0 !== Yb ? Yb : "general:error",
                confirmText: "general:ok"
              });
              Vb().then((Qb => {
                Qb && Gb.current && Sb() && Tb(bb, Lb, void 0)
              }))
            }
          }))
        }), [bb, Vb, Tb]);
      return {
        privacy: (0, Yb.useMemo)((() => {
          if (null === Qb) return null;
          const Lb = {
              ...Qb
            },
            Yb = (null === Hb || void 0 === Hb ? void 0 : Hb.userContext) === bb ? Hb.bySection : {};
          for (const [bb, Qb] of Object.entries(Yb)) void 0 !== Qb && (Lb[bb] = Qb);
          return Lb
        }), [Qb, Hb, bb]),
        setVisibility: kb
      }
    }
    var LL = Qb(5970),
      QL = Qb(23),
      YL = Qb(2415),
      VL = Qb(4506),
      HL = Qb(2469),
      SL = Qb(5675),
      rL = Qb(111),
      fL = Qb(6135);
    const mL = [Jb],
      AL = (0, lb.c)() ? (0, Yb.lazy)((() => Promise.all([Qb.e(283), Qb.e(344), Qb.e(282), Qb.e(290), Qb.e(345), Qb.e(192)]).then((() => Qb(54985))))) : null;

    function FL(bb) {
      var Lb;
      let {
        profile: Qb
      } = bb;
      const {
        t: Yb,
        selectedLanguage: Vb
      } = (0, ib.F)();
      let Sb = Yb("homePage:profileUnknown");
      if (Qb.lastOnline) {
        const bb = (0, ib.p)(Vb.code, "homePage:profileTimeAgo");
        Sb = Yb("homePage:profileTimeAgo", {
          time: (0, Hb.fb)(bb, Qb.lastOnline, Date.now())
        })
      }
      let rb = Yb("homePage:profileUnknown");
      Qb.accountCreatedAt && (rb = new Date(Qb.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const fb = null !== (Lb = Qb.matchesPlayed) && void 0 !== Lb ? Lb : 0;
      return (0, ob.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== Qb.timePlayedHidden && (0, ob.jsx)(jb, {
          tone: "indigo",
          icon: "hourglass",
          label: Yb("homePage:profileTimePlayed"),
          value: (0, VL.c)(Qb.totalPlayMinutes)
        }), (0, ob.jsx)(jb, {
          tone: "teal",
          icon: "wifi",
          label: Yb("homePage:profileLastOnline"),
          value: Sb
        }), (0, ob.jsx)(jb, {
          tone: "pink",
          icon: "calendar",
          label: Yb("homePage:profileJoined"),
          value: rb
        }), fb > 0 && (0, ob.jsx)(jb, {
          tone: "orange",
          icon: "swords",
          label: Yb("homePage:profileMatchesPlayed"),
          value: fb.toLocaleString()
        })]
      })
    }

    function wL() {
      var bb, Lb, Qb;
      const {
        t: lb
      } = (0, ib.F)(), Jb = (0, zb.useNavigatePreserveSearch)(), Kb = (0, Xb.k)(), {
        playerName: jb,
        playerUrlName: Eb
      } = (0, Vb.B)(), Ob = (0, Vb.v)(), Bb = (0, Sb.g)(Ob.pathname), hb = Bb && ("urlId" in Bb ? `urlId:${Bb.urlId}` : `name:${Bb.lowerCaseName}`), tb = (0, Yb.useRef)(hb);
      tb.current = hb;
      const {
        userContext: qb,
        isUserContextUpdating: ub
      } = (0, Tb.e)(), cb = (0, Yb.useRef)(null), Wb = (0, Yb.useRef)(null), Db = (0, Yb.useRef)(null), Ub = (0, Yb.useRef)(!1), Zb = (0, Yb.useRef)(null), nb = (0, Yb.useRef)((0, Hb.nc)(mL)), [vb, Rb] = (0, Yb.useState)((() => {
        const bb = Bb && gb.b.peek(qb, Bb);
        return bb ? {
          status: "loaded",
          profile: bb,
          playerKey: hb
        } : {
          status: "loading"
        }
      })), [VL, wL] = (0, Yb.useState)(0);
      (0, Yb.useEffect)(Pb.c, []), (0, Yb.useEffect)((() => {
        YL.gameBridge.send("leaveGame", {
          reloadPath: null
        }), QL.c.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [Ob.key]);
      const XL = () => {
        const bb = (0, zb.getPreviousLocation)();
        null === bb || bb.startsWith("/play") ? (0, zb.navigateToHomePage)() : Jb(-1)
      };
      (0, fL.c)(XL), (0, Yb.useEffect)((() => {
        var bb;
        if (ub) return;
        if (!Bb) return void Rb({
          status: "notFound",
          playerKey: hb
        });
        const Lb = "urlId" in Bb && (null === (bb = Wb.current) || void 0 === bb ? void 0 : bb.urlId) === Bb.urlId && Db.current === qb;
        if (Lb && Ub.current) return;
        const Qb = Lb ? null : gb.b.peek(qb, Bb);
        let Yb = !1;
        const Vb = bb => "loaded" === bb.status && (bb.playerKey === hb || "urlId" in Bb && bb.profile.urlId === Bb.urlId);
        return Qb ? (Db.current = qb, Ub.current = !1, Rb({
          status: "loaded",
          profile: Qb,
          playerKey: hb
        }), gb.b.invalidate(Bb)) : Rb((bb => Vb(bb) ? bb : {
          status: "loading"
        })), async function(bb, Lb) {
          if ("lowerCaseName" in Lb && Lb.lowerCaseName.length > fb.j) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await Ab.c.getPlayerProfile(bb, Lb, wb)
            }
          } catch (Qb) {
            return (0, Fb.d)(Qb) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", Qb), {
              status: "failed"
            })
          }
        }(qb, Bb).then((bb => {
          Yb || ("loaded" === bb.status && (Db.current = qb, Ub.current = !0), Rb((Lb => "failed" === bb.status && Vb(Lb) ? Lb : {
            ...bb,
            playerKey: hb
          })))
        })), () => {
          Yb = !0
        }
      }), [ub, hb, qb, VL]);
      const GL = "loading" === vb.status || vb.playerKey === hb || "loaded" === vb.status && !!Bb && "urlId" in Bb && vb.profile.urlId === Bb.urlId ? vb : {
          status: "loading"
        },
        TL = "loaded" === GL.status ? GL.profile : null,
        kL = "loading" === GL.status ? null : function(bb) {
          if ("loaded" === bb.status) {
            const {
              profile: Lb
            } = bb;
            return (0, mb.X)({
              urlId: Lb.urlId,
              name: Lb.player.name,
              ranks: Lb.player.ranks,
              socialLinks: Lb.socialLinks
            })
          }
          return "notFound" === bb.status ? (0, mb.gb)() : null
        }(GL),
        iL = null !== TL && void 0 !== TL && TL.urlId ? (0, Sb.i)({
          urlId: TL.urlId,
          name: TL.player.name
        }) : null;
      (0, Gb.g)(iL);
      const aL = null !== TL && void 0 !== TL && TL.player.cosmetics.profileEffect ? eb.e[TL.player.cosmetics.profileEffect] : void 0,
        lL = null !== TL && !ub && qb.getPlayerName().toLowerCase() === TL.player.name.toLowerCase(),
        NL = (0, HL.c)(null === TL || void 0 === TL ? void 0 : TL.player.name),
        sL = lL && qb.playerHasRank("youtuber");
      Wb.current = TL;
      const xL = (0, Yb.useCallback)((() => {
          if (!Bb) return Promise.resolve(!1);
          gb.b.invalidate(Bb);
          const bb = gb.b.get(qb, Bb).then((Lb => {
            const Qb = Zb.current;
            return Qb && Qb !== bb ? Qb : tb.current === hb && (Ub.current = !0, Rb({
              status: "loaded",
              profile: Lb,
              playerKey: hb
            }), !0)
          })).catch((Lb => {
            console.error("Failed to refresh user profile", Lb);
            const Qb = Zb.current;
            return !(!Qb || Qb === bb) && Qb
          }));
          return Zb.current = bb, bb
        }), [hb, qb]),
        zL = (0, Yb.useMemo)((() => function(bb) {
          return null !== bb && void 0 !== bb && bb.privacy ? bb.privacy : void 0 === (null === bb || void 0 === bb ? void 0 : bb.playDaysVisibility) ? null : {
            playDays: bb.playDaysVisibility
          }
        }(TL)), [TL]),
        {
          privacy: PL,
          setVisibility: gL
        } = bL(qb, null !== (bb = null === TL || void 0 === TL ? void 0 : TL.player.name) && void 0 !== bb ? bb : null, zL, xL),
        JL = (0, Yb.useCallback)((bb => {
          gL("playDays", bb)
        }), [gL]);
      (0, Cb.i)(lL ? TL : null, qb, xL);
      const eL = (0, Yb.useCallback)((() => {
        var bb;
        const Lb = Wb.current;
        return !(!Lb || null === (bb = cb.current) || void 0 === bb || !bb.isReady()) && (cb.current.setAllCosmetics(Lb.player.cosmetics), !0)
      }), []);
      return (0, Yb.useEffect)((() => {
        if (!TL) return;
        let bb, Lb = !1;
        const Qb = () => {
          Lb || eL() || (bb = setTimeout(Qb, 100))
        };
        return Qb(), () => {
          Lb = !0, clearTimeout(bb)
        }
      }), [TL, eL]), (0, ob.jsxs)("div", {
        className: pb()("PlayerProfile", {
          PlayerProfilePortrait: Kb
        }),
        children: [kL && (0, ob.jsx)(rb.d, {
          meta: kL
        }), (0, ob.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [aL && (0, ob.jsx)(aL, {}), !aL && (0, ob.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${nb.current})`
            }
          })]
        }), (0, ob.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, ob.jsx)(xb.c, {
            onClick: XL,
            children: lb("general:back")
          }), TL && !ub && !lL && rL.featureFlags.useSocialFeatures && (0, ob.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, ob.jsx)(SL.e, {
              playerName: TL.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === GL.status && (0, ob.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, ob.jsx)(sb.c, {})
        }), ("notFound" === GL.status || "failed" === GL.status) && (0, ob.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, ob.jsx)(Mb.b, {
            name: "face-dizzy"
          }), (0, ob.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === GL.status ? lb("socialBar:playerNotFound", {
              playerName: null !== Eb && void 0 !== Eb ? Eb : jb
            }) : lb("playerProfile:loadFailed")
          }), "failed" === GL.status && (0, ob.jsx)(xb.e, {
            onClick: () => {
              wL((bb => bb + 1))
            },
            children: lb("general:tryAgain")
          })]
        }), TL && (0, ob.jsxs)("div", {
          className: pb()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== AL
          }),
          children: [(0, ob.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, ob.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, ob.jsx)(kb.d, {
                text: (0, ab.r)(TL.player.ranks, TL.player.name, TL.player.nameColour),
                friendBadgeFor: NL ? TL.player.name : void 0
              })
            }), (0, ob.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, ob.jsx)(Yb.Suspense, {
                fallback: (0, ob.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, ob.jsx)(sb.c, {})
                }),
                children: (0, ob.jsx)(Pb.b, {
                  ref: cb,
                  onReady: () => {
                    eL()
                  }
                })
              })
            })]
          }), (0, ob.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, ob.jsx)(FL, {
              profile: TL
            }), void 0 !== TL.playDays && (0, ob.jsx)(yb, {
              playDays: TL.playDays,
              hidden: !0 === TL.playDaysHidden,
              extraPlayedDay: lL && void 0 !== TL.playDaysVisibility ? (0, LL.g)(TL.player.name) : null,
              visibility: null !== (Lb = null === PL || void 0 === PL ? void 0 : PL.playDays) && void 0 !== Lb ? Lb : null,
              onVisibilityChange: JL,
              userContext: qb,
              ownStreak: lL ? TL : null,
              streakSaveWaitMs: lL && null !== (Qb = TL.streakSaveWaitMs) && void 0 !== Qb ? Qb : 0,
              lastInGameDays: lL ? (0, LL.c)(TL.player.name) : null,
              onStreakSaved: xL
            }, TL.player.name), AL && (0, ob.jsx)(Yb.Suspense, {
              fallback: null,
              children: (0, ob.jsx)(AL, {
                player: TL.player,
                isOwnProfile: lL
              })
            }), (TL.socialLinks.length > 0 || sL) && (0, ob.jsx)(Ib.c, {
              socialLinks: TL.socialLinks,
              editable: sL,
              userContext: qb,
              onLinksUpdated: xL
            }), (0, ob.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, ob.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: lb("homePage:profileReleasedGames")
              }), 0 === TL.releasedGames.length && (0, ob.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: lb("homePage:profileNoReleasedGames")
              }), TL.releasedGames.length > 0 && (0, ob.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: TL.releasedGames.map((bb => (0, ob.jsx)(Nb.f, {
                  source: {
                    type: "preview",
                    preview: bb
                  },
                  gameWidth: "100%",
                  useLongRatio: !0,
                  hideFavourites: !0,
                  entrySource: "other"
                }, bb.schematicId)))
              })]
            }), lL && void 0 !== TL.privacy && null !== PL && (0, ob.jsx)(db, {
              privacy: PL,
              setVisibility: gL
            })]
          })]
        })]
      })
    }
  },
  36660: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => kb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(6217),
      Sb = Qb(1477),
      rb = Qb(1729),
      fb = Qb(1811),
      mb = Qb(1868),
      Ab = Qb(1694),
      Fb = Qb(3989),
      wb = Qb(1569);
    const Xb = {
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

    function Gb(bb) {
      let {
        platform: Lb
      } = bb;
      const Qb = "youtube" === Lb;
      return (0, wb.jsxs)("span", {
        className: Vb()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Qb
        }),
        children: [Qb && (0, wb.jsx)(Fb.b, {
          variant: "white"
        }), !Qb && (0, wb.jsx)(rb.b, {
          name: Xb[Lb].icon,
          kit: "brands"
        })]
      })
    }

    function Tb(bb) {
      let {
        platform: Lb,
        link: Qb,
        editable: Yb,
        userContext: Vb,
        onLinksUpdated: Fb
      } = bb;
      const {
        t: Tb
      } = (0, Sb.F)(), kb = Xb[Lb];
      if (!Qb && !Yb) return null;

      function ib() {
        var bb;
        if (!Vb || !Fb) return;
        Ab.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: kb.name
            }
          },
          prefixText: Hb.t[Lb],
          placeholderText: "playBloxd",
          initialValue: null !== (bb = null === Qb || void 0 === Qb ? void 0 : Qb.handle) && void 0 !== bb ? bb : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Qb ? "general:remove" : void 0
        }).getResult().then((async bb => {
          if ("notificationTornDown" !== bb && null !== bb) try {
            "submit" === bb.type ? await mb.c.setSocialLink(Vb, Lb, bb.value) : await mb.c.clearSocialLink(Vb, Lb), Fb()
          } catch (Qb) {
            console.error("Failed to update social link", Qb), Ab.NotificationProvider.showAlertPopup({
              title: Qb.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Qb) {
        const bb = `@${Qb.handle}`;
        return (0, wb.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: kb.color
          },
          href: Qb.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, wb.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, wb.jsx)(Gb, {
              platform: Lb
            }), (0, wb.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, wb.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: bb
              })
            })]
          }), Yb && (0, wb.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, fb.lb)({
              stopPropagation: !0
            }),
            onClick: bb => {
              bb.stopPropagation(), bb.preventDefault(), ib()
            },
            children: (0, wb.jsx)(rb.b, {
              name: "pen-to-square"
            })
          }), !Yb && (0, wb.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, wb.jsx)(rb.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, wb.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: kb.color
        },
        ...(0, fb.lb)(),
        onClick: () => {
          ib()
        },
        children: [(0, wb.jsx)(Gb, {
          platform: Lb
        }), (0, wb.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, wb.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: kb.name
          }), (0, wb.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: Tb("homePage:profileSocialLinkAdd")
          })]
        }), (0, wb.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, wb.jsx)(rb.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function kb(bb) {
      let {
        socialLinks: Lb,
        editable: Qb = !1,
        userContext: Yb,
        onLinksUpdated: Vb
      } = bb;
      if (!Qb && 0 === Lb.length) return null;
      const Sb = new Map(Lb.map((bb => [bb.platform, bb]))),
        rb = Qb ? Hb.p : Lb.map((bb => bb.platform));
      return (0, wb.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, wb.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: rb.map((bb => (0, wb.jsx)(Tb, {
            platform: bb,
            link: Sb.get(bb),
            editable: Qb,
            userContext: Yb,
            onLinksUpdated: Vb
          }, bb)))
        })
      })
    }
  },
  39712: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      f: () => Hb
    });
    var Yb = Qb(73);
    class Vb {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(bb) {
        if (bb !== this.value) {
          this.value = bb;
          for (const bb of this.listeners) bb()
        }
      }
      claim(bb) {
        return this.set(bb), () => {
          this.value === bb && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
    }

    function Hb(bb) {
      const [Lb, Qb] = (0, Yb.useState)((() => bb.get()));
      return (0, Yb.useEffect)((() => (Qb(bb.get()), bb.subscribe((() => {
        Qb(bb.get())
      })))), [bb]), Lb
    }
  },
  16008: bb => {
    bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);