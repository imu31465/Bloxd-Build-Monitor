export const id = 236;
export const ids = [236];
export const modules = {
  40068: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => Xt
    });
    var bf = If(77),
      ef = If(1853),
      Lf = If(452),
      nf = If(753),
      Ef = If(1954),
      af = If(1447),
      df = If(1879),
      sf = If(1827),
      Df = If(4969);
    const zf = {
      retries: 2,
      minTimeout: 2e3
    };
    var uf = If(1297),
      Xf = If(1952),
      of = If(1299),
      Cf = If(2373),
      wf = If(1379),
      Uf = If(429),
      Jf = If(4153),
      rf = If(5823),
      Tf = If(1776),
      Of = If(1768),
      kf = If(1845),
      Kf = If(4458),
      lf = If(4486),
      Bf = If(16601),
      Qf = If(3746),
      Yf = If(1293),
      Af = If.n(Yf),
      Sf = If(1686),
      Vf = If(1474);

    function jf(ff) {
      let {
        icon: tf,
        label: If,
        value: bf,
        tone: ef
      } = ff;
      return (0, Vf.jsxs)("div", {
        className: `PlayerProfileStat PlayerProfileStat--${ef}`,
        children: [(0, Vf.jsx)(Sf.b, {
          name: tf,
          className: "PlayerProfileStatIcon"
        }), (0, Vf.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, Vf.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: If
          }), (0, Vf.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: bf
          })]
        })]
      })
    }
    var Rf = If(37236),
      Pf = If(6224);
    var yf = If(5414),
      mf = If(1651),
      hf = If(6300),
      vf = If(6304),
      Nf = If(6296);

    function Gf(ff, tf, If) {
      const bf = [];
      for (let ef = If - (0, Pf.u)(If); ef + Pf.d > tf; ef -= Pf.d) {
        const Lf = [];
        for (let bf = ef; bf < ef + Pf.d; bf++) Lf.push(bf < tf || bf > If ? null : {
          day: bf,
          played: ff.has(bf)
        });
        bf.push({
          start: ef,
          days: Lf
        })
      }
      return bf
    }
    const Zf = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function xf(ff) {
      return ff instanceof HTMLElement && void 0 !== ff.dataset.day ? {
        element: ff,
        day: Number(ff.dataset.day)
      } : null
    }
    const Mf = (0, bf.memo)((function(ff) {
        var tf, If, ef, nf;
        let {
          playDays: Ef,
          hidden: af,
          extraPlayedDay: df,
          visibility: sf,
          onVisibilityChange: Df,
          userContext: zf,
          ownStreak: uf,
          streakSaveWaitMs: Xf,
          lastInGameDays: of,
          onStreakSaved: Cf
        } = ff;
        const {
          t: Uf,
          selectedLanguage: Jf
        } = (0, wf.B)(), [rf, Tf] = (0, bf.useState)("last12Months"), [Of, kf] = (0, bf.useState)(null), [Kf, lf] = (0, bf.useState)(null), {
          played: Bf,
          lastDay: Qf
        } = (0, bf.useMemo)((() => {
          const ff = new Set((0, Pf.r)(Ef));
          return null !== df && ff.add(df), {
            played: ff,
            lastDay: Math.max((0, Pf.o)(), ...ff)
          }
        }), [Ef, df]), Yf = (0, bf.useMemo)((() => new Set(null === uf || void 0 === uf ? void 0 : uf.savedPlayDays)), [null === uf || void 0 === uf ? void 0 : uf.savedPlayDays]), Sf = (0, bf.useMemo)((() => new Set(null === uf || void 0 === uf ? void 0 : uf.frozenPlayDays)), [null === uf || void 0 === uf ? void 0 : uf.frozenPlayDays]), jf = null !== (tf = null === uf || void 0 === uf ? void 0 : uf.streakSavePrice) && void 0 !== tf ? tf : null, Rf = null !== (If = null === uf || void 0 === uf ? void 0 : uf.streakFreezePrice) && void 0 !== If ? If : null, Mf = null !== jf, Wf = (0, bf.useMemo)((() => {
          if (!Mf) return null;
          const ff = function(ff, tf) {
            let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let bf = tf - 1; bf >= tf - If; bf--)
              if (!ff.has(bf)) return ff.has(bf - 1) ? bf : null;
            return null
          }(new Set((0, Pf.r)(Ef)), Qf);
          return null !== ff && null !== of && ff >= of.first && ff <= of.last ? null : ff
        }), [Mf, Ef, Qf, of]), qf = null !== Wf || null !== Rf, [gf, pf] = (0, bf.useState)(0), Ff = (0, bf.useMemo)((() => {
          var ff;
          const tf = null === of ? null : null !== (ff = of.endedAt) && void 0 !== ff ? ff : Date.now(),
            If = Math.max(Date.now() + Xf, null === tf ? 0 : tf + 3e5);
          return If > Date.now() ? If : null
        }), [Xf, of, Ef, gf]);
        (0, bf.useEffect)((() => {
          if (null === Ff || !qf) return;
          const ff = setTimeout((() => {
            Cf().finally((() => {
              pf((ff => ff + 1))
            }))
          }), Ff - Date.now());
          return () => {
            clearTimeout(ff)
          }
        }), [Ff, qf, Cf]);
        const Hf = (0, bf.useCallback)(((ff, tf) => {
            lf(null === ff ? null : {
              refusal: ff,
              day: tf
            })
          }), []),
          [ft, tt] = (0, bf.useState)(null),
          It = null === Kf || null === Wf || Kf.day !== Wf && "dayChanged" !== Kf.refusal || "inGame" === Kf.refusal && null === Ff ? null : Kf.refusal,
          bt = (0, Pf.x)(Qf),
          {
            weeks: et,
            daysPlayed: Lt,
            streak: nt
          } = (0, bf.useMemo)((() => {
            const {
              first: ff,
              last: tf
            } = (0, Pf.k)(rf, Qf);
            let If = 0;
            for (const bf of Bf) bf >= ff && bf <= tf && !Sf.has(bf) && If++;
            return {
              weeks: Gf(Bf, ff, tf),
              daysPlayed: If,
              streak: (0, Pf.h)(Bf, Qf)
            }
          }), [Bf, Qf, rf, Sf]),
          Et = (0, bf.useMemo)((() => {
            const ff = [{
              value: "last12Months",
              label: Uf("homePage:profileDaysPlayedLast12Months")
            }];
            for (let tf = bt; tf >= Pf.g; tf--) ff.push({
              value: String(tf),
              label: String(tf)
            });
            return ff
          }), [bt, Uf]),
          dt = (0, bf.useMemo)((() => new Intl.DateTimeFormat(Jf.code, {
            month: "short",
            timeZone: "UTC"
          })), [Jf.code]),
          ct = (0, bf.useMemo)((() => Pf.B.map((ff => ({
            value: ff,
            label: Uf(Zf[ff])
          })))), [Uf]),
          st = (0, bf.useCallback)((ff => {
            if ("mouse" !== ff.pointerType) return;
            const tf = xf(ff.target),
              If = ff.target === ff.currentTarget || ff.target instanceof HTMLElement && ff.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === tf && If || kf(tf)
          }), []),
          Dt = (0, bf.useCallback)((ff => {
            "mouse" === ff.pointerType && kf(null)
          }), []),
          zt = (0, bf.useCallback)((ff => {
            kf(xf(ff.target))
          }), []),
          ut = (0, bf.useCallback)((() => {
            kf(null)
          }), []);
        return (0, Vf.jsxs)("div", {
          className: "PlayerProfilePlayGraph",
          children: [af && (0, Vf.jsxs)(Vf.Fragment, {
            children: [(0, Vf.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: Uf("homePage:profileDaysPlayed")
            }), (0, Vf.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: Uf("homePage:profileDaysPlayedHidden")
            })]
          }), !af && (0, Vf.jsxs)(Vf.Fragment, {
            children: [(0, Vf.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, Vf.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === Lt ? Uf("homePage:profileDaysPlayedCountOne") : Uf("homePage:profileDaysPlayedCount", {
                  count: Lt.toLocaleString(Jf.code)
                })
              }), nt > 0 && (0, Vf.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: Uf("homePage:profileDaysPlayedStreak", {
                  count: nt.toLocaleString(Jf.code)
                })
              }), (null !== jf || null !== Rf) && (0, Vf.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== Wf && null !== jf && (0, Vf.jsx)(vf.d, {
                  day: Wf,
                  today: Qf,
                  played: Bf,
                  price: jf,
                  disabled: null !== Ff,
                  userContext: zf,
                  onSaved: Cf,
                  onError: Hf
                }), null !== Rf && (0, Vf.jsx)(Nf.d, {
                  held: null !== (ef = null === uf || void 0 === uf ? void 0 : uf.streakFreezes) && void 0 !== ef ? ef : 0,
                  price: Rf,
                  disabled: null !== Ff,
                  userContext: zf,
                  onBought: Cf,
                  onError: tt
                })]
              }), (0, Vf.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, Vf.jsx)(yf.d, {
                  options: Et,
                  value: null !== (nf = Et.find((ff => ff.value === String(rf)))) && void 0 !== nf ? nf : Et[0],
                  onChange: ff => {
                    kf(null), Tf("last12Months" === ff.value ? "last12Months" : Number(ff.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== sf && (0, Vf.jsx)(yf.d, {
                  options: ct,
                  value: sf,
                  label: Uf("homePage:profileVisibility"),
                  onChange: ff => {
                    ff.value !== sf && Df(ff.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, Vf.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: st,
              onPointerLeave: Dt,
              onClick: zt,
              children: et.map((ff => {
                let {
                  start: tf,
                  days: If
                } = ff;
                const bf = function(ff) {
                  for (const tf of ff)
                    if (null !== tf && 1 === new Date(tf.day * Lf.j).getUTCDate()) return tf.day;
                  return null
                }(If);
                return (0, Vf.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, Vf.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === bf ? null : dt.format(bf * Lf.j)
                  }), If.map(((ff, tf) => (0, Vf.jsx)("div", {
                    className: Af()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === ff || void 0 === ff ? void 0 : ff.played,
                      PlayerProfilePlayGraphSaved: null !== ff && Yf.has(ff.day),
                      PlayerProfilePlayGraphFrozen: null !== ff && Sf.has(ff.day),
                      PlayerProfilePlayGraphOutside: null === ff,
                      PlayerProfilePlayGraphShown: null !== ff && ff.day === (null === Of || void 0 === Of ? void 0 : Of.day)
                    }),
                    "data-day": null === ff ? void 0 : ff.day
                  }, tf)))]
                }, tf)
              }))
            }), null !== Of && (0, Vf.jsx)(mf.d, {
              reference: Of.element,
              placement: "top",
              className: "",
              onPressOutside: ut,
              children: Sf.has(Of.day) ? Uf("streakSave:frozenDay", {
                day: (0, hf.d)(Jf.code, Of.day)
              }) : Yf.has(Of.day) ? Uf("streakSave:savedDay", {
                day: (0, hf.d)(Jf.code, Of.day)
              }) : (0, hf.d)(Jf.code, Of.day)
            }), null !== It && (0, Vf.jsx)(vf.e, {
              refusal: It
            }), null === It && null !== ft && (0, Vf.jsx)(vf.e, {
              refusal: ft
            }), null === It && null === ft && qf && null !== Ff && (0, Vf.jsx)(vf.i, {})]
          })]
        })
      })),
      Wf = ["playDays", "timePlayed", "matchesPlayed"],
      qf = Pf.B;
    var gf = If(1641),
      pf = If(40070),
      Ff = If(4573);
    const Hf = {
      playDays: "homePage:profileDaysPlayed",
      timePlayed: "homePage:profileTimePlayed",
      matchesPlayed: "homePage:profileMatchesPlayed"
    };

    function ft(ff) {
      let {
        privacy: tf,
        setVisibility: If
      } = ff;
      const {
        t: ef
      } = (0, wf.B)(), Lf = (0, pf.g)(tf), nf = (0, bf.useMemo)((() => qf.map((ff => ({
        value: ff,
        label: ef(Zf[ff])
      })))), [ef]);
      return (0, Vf.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, Vf.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: ef("homePage:profilePrivacy")
        }), (0, Vf.jsx)("div", {
          className: "PlayerProfilePrivacySections",
          children: Wf.map((ff => {
            var tf;
            return (0, Vf.jsxs)("div", {
              className: "PlayerProfilePrivacySection",
              children: [(0, Vf.jsx)("div", {
                className: "PlayerProfilePrivacySectionLabel SmallTextBold",
                children: ef(Hf[ff])
              }), (0, Vf.jsx)(Ff.b, {
                options: nf,
                value: null !== (tf = null === Lf || void 0 === Lf ? void 0 : Lf[ff]) && void 0 !== tf ? tf : null,
                onChange: tf => {
                  If(ff, tf)
                },
                ariaLabel: ef(Hf[ff])
              })]
            }, ff)
          }))
        })]
      })
    }

    function tt(ff) {
      let {
        privacy: tf,
        setVisibility: If
      } = ff;
      const {
        t: ef
      } = (0, wf.B)(), Lf = (0, bf.useMemo)((() => new pf.d), []);
      (0, bf.useEffect)((() => {
        Lf.set(tf)
      }), [Lf, tf]);
      const nf = (0, bf.useRef)(If);
      nf.current = If;
      const Ef = (0, bf.useRef)(null);
      return (0, bf.useEffect)((() => () => {
        var ff;
        null === (ff = Ef.current) || void 0 === ff || ff.tearDownNotification()
      }), []), (0, Vf.jsxs)("button", {
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var ff;
          null === (ff = Ef.current) || void 0 === ff || ff.tearDownNotification(), Ef.current = gf.NotificationProvider.showCustomPopup({
            body: (0, Vf.jsx)(ft, {
              privacy: Lf,
              setVisibility: (ff, tf) => {
                nf.current(ff, tf)
              }
            })
          })
        },
        children: [(0, Vf.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, Vf.jsx)(Sf.b, {
            name: "lock"
          })
        }), (0, Vf.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, Vf.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: ef("homePage:profilePrivacy")
          }), (0, Vf.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: ef("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, Vf.jsx)(Sf.b, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }

    function It(ff, tf, If, ef) {
      const [Lf, nf] = (0, bf.useState)(null), [Ef, af] = (0, bf.useState)(tf);
      Ef !== tf && (af(tf), nf(null));
      const df = (0, bf.useRef)({}),
        Df = (0, bf.useRef)(0),
        zf = (0, bf.useRef)(null),
        uf = (0, bf.useRef)({}),
        Xf = (0, bf.useRef)(!0);
      (0, bf.useEffect)((() => (Xf.current = !0, () => {
        Xf.current = !1
      })), []);
      const of = (0, bf.useCallback)(((ff, tf, If) => {
        nf((bf => {
          const ef = (null === bf || void 0 === bf ? void 0 : bf.userContext) === ff ? bf.bySection : {};
          return {
            userContext: ff,
            bySection: {
              ...ef,
              [tf]: If
            }
          }
        }))
      }), []), Cf = (0, bf.useCallback)(((tf, If) => {
        var bf;
        const Lf = ++Df.current;
        df.current[tf] = Lf, of(ff, tf, If);
        const nf = () => df.current[tf] === Lf;
        uf.current[tf] = (null !== (bf = uf.current[tf]) && void 0 !== bf ? bf : Promise.resolve()).then((() => sf.d.setProfileVisibility(ff, tf, If))).then((() => {
          var bf;
          const Lf = (null === (bf = zf.current) || void 0 === bf ? void 0 : bf.userContext) === ff ? zf.current.bySection : {};
          zf.current = {
            userContext: ff,
            bySection: {
              ...Lf,
              [tf]: If
            }
          }, nf() && ef()
        }), (If => {
          if (console.error("Failed to set profile visibility", tf, If), nf()) {
            var bf;
            if (Xf.current) of(ff, tf, (() => {
              var If;
              return (null === (If = zf.current) || void 0 === If ? void 0 : If.userContext) === ff ? zf.current.bySection[tf] : void 0
            })()), gf.NotificationProvider.showAlertPopup({
              title: null !== (bf = null === If || void 0 === If ? void 0 : If.errorMessageForUser) && void 0 !== bf ? bf : "general:error",
              confirmText: "general:ok"
            });
            ef().then((If => {
              If && Xf.current && nf() && of(ff, tf, void 0)
            }))
          }
        }))
      }), [ff, ef, of]);
      return {
        privacy: (0, bf.useMemo)((() => {
          if (null === If) return null;
          const tf = {
              ...If
            },
            bf = (null === Lf || void 0 === Lf ? void 0 : Lf.userContext) === ff ? Lf.bySection : {};
          for (const [ff, If] of Object.entries(bf)) void 0 !== If && (tf[ff] = If);
          return tf
        }), [If, Lf, ff]),
        setVisibility: Cf
      }
    }
    var bt = If(6220),
      et = If(22),
      Lt = If(2412),
      nt = If(4641),
      Et = If(2450),
      dt = If(5909),
      ct = If(99),
      st = If(6308);
    const Dt = [Bf],
      zt = (0, Jf.c)() ? (0, bf.lazy)((() => Promise.all([If.e(281), If.e(313), If.e(280), If.e(293), If.e(314), If.e(199)]).then((() => If(53199))))) : null;

    function ut(ff) {
      var tf;
      let {
        profile: If
      } = ff;
      const {
        t: bf,
        selectedLanguage: ef
      } = (0, wf.B)();
      let nf = bf("homePage:profileUnknown");
      if (If.lastOnline) {
        const ff = (0, wf.q)(ef.code, "homePage:profileTimeAgo");
        nf = bf("homePage:profileTimeAgo", {
          time: (0, Lf.cb)(ff, If.lastOnline, Date.now())
        })
      }
      let Ef = bf("homePage:profileUnknown");
      If.accountCreatedAt && (Ef = new Date(If.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const af = null !== (tf = If.matchesPlayed) && void 0 !== tf ? tf : 0;
      return (0, Vf.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== If.timePlayedHidden && (0, Vf.jsx)(jf, {
          tone: "indigo",
          icon: "hourglass",
          label: bf("homePage:profileTimePlayed"),
          value: (0, nt.e)(If.totalPlayMinutes)
        }), (0, Vf.jsx)(jf, {
          tone: "teal",
          icon: "wifi",
          label: bf("homePage:profileLastOnline"),
          value: nf
        }), (0, Vf.jsx)(jf, {
          tone: "pink",
          icon: "calendar",
          label: bf("homePage:profileJoined"),
          value: Ef
        }), af > 0 && (0, Vf.jsx)(jf, {
          tone: "orange",
          icon: "swords",
          label: bf("homePage:profileMatchesPlayed"),
          value: af.toLocaleString()
        })]
      })
    }

    function Xt() {
      var ff, tf, If;
      const {
        t: Jf
      } = (0, wf.B)(), Bf = (0, kf.useNavigatePreserveSearch)(), Yf = (0, uf.p)(), {
        playerName: jf,
        playerUrlName: Pf
      } = (0, ef.x)(), yf = (0, ef.p)(), mf = (0, nf.f)(yf.pathname), hf = mf && ("urlId" in mf ? `urlId:${mf.urlId}` : `name:${mf.lowerCaseName}`), vf = (0, bf.useRef)(hf);
      vf.current = hf;
      const {
        userContext: Gf,
        isUserContextUpdating: Zf
      } = (0, of.c)(), xf = (0, bf.useRef)(null), Wf = (0, bf.useRef)(null), qf = (0, bf.useRef)(null), gf = (0, bf.useRef)(!1), pf = (0, bf.useRef)(null), Ff = (0, bf.useRef)((0, Lf.gc)(Dt)), [Hf, ft] = (0, bf.useState)((() => {
        const ff = mf && lf.d.peek(Gf, mf);
        return ff ? {
          status: "loaded",
          profile: ff,
          playerKey: hf
        } : {
          status: "loading"
        }
      })), [nt, Xt] = (0, bf.useState)(0);
      (0, bf.useEffect)(Kf.k, []), (0, bf.useEffect)((() => {
        Lt.gameBridge.send("leaveGame", {
          reloadPath: null
        }), et.c.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [yf.key]);
      const ot = () => {
        const ff = (0, kf.getPreviousLocation)();
        null === ff || ff.startsWith("/play") ? (0, kf.navigateToHomePage)() : Bf(-1)
      };
      (0, st.e)(ot), (0, bf.useEffect)((() => {
        var ff;
        if (Zf) return;
        if (!mf) return void ft({
          status: "notFound",
          playerKey: hf
        });
        const tf = "urlId" in mf && (null === (ff = Wf.current) || void 0 === ff ? void 0 : ff.urlId) === mf.urlId && qf.current === Gf;
        if (tf && gf.current) return;
        const If = tf ? null : lf.d.peek(Gf, mf);
        let bf = !1;
        const ef = ff => "loaded" === ff.status && (ff.playerKey === hf || "urlId" in mf && ff.profile.urlId === mf.urlId);
        return If ? (qf.current = Gf, gf.current = !1, ft({
          status: "loaded",
          profile: If,
          playerKey: hf
        }), lf.d.invalidate(mf)) : ft((ff => ef(ff) ? ff : {
          status: "loading"
        })), async function(ff, tf) {
          if ("lowerCaseName" in tf && tf.lowerCaseName.length > af.h) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await sf.d.getPlayerProfile(ff, tf, zf)
            }
          } catch (If) {
            return (0, Df.e)(If) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", If), {
              status: "failed"
            })
          }
        }(Gf, mf).then((ff => {
          bf || ("loaded" === ff.status && (qf.current = Gf, gf.current = !0), ft((tf => "failed" === ff.status && ef(tf) ? tf : {
            ...ff,
            playerKey: hf
          })))
        })), () => {
          bf = !0
        }
      }), [Zf, hf, Gf, nt]);
      const Ct = "loading" === Hf.status || Hf.playerKey === hf || "loaded" === Hf.status && !!mf && "urlId" in mf && Hf.profile.urlId === mf.urlId ? Hf : {
          status: "loading"
        },
        wt = "loaded" === Ct.status ? Ct.profile : null,
        Ut = "loading" === Ct.status ? null : function(ff) {
          if ("loaded" === ff.status) {
            const {
              profile: tf
            } = ff;
            return (0, df.X)({
              urlId: tf.urlId,
              name: tf.player.name,
              ranks: tf.player.ranks,
              socialLinks: tf.socialLinks
            })
          }
          return "notFound" === ff.status ? (0, df.fb)() : null
        }(Ct),
        Jt = null !== wt && void 0 !== wt && wt.urlId ? (0, nf.h)({
          urlId: wt.urlId,
          name: wt.player.name
        }) : null;
      (0, Xf.f)(Jt);
      const rt = null !== wt && void 0 !== wt && wt.player.cosmetics.profileEffect ? Qf.e[wt.player.cosmetics.profileEffect] : void 0,
        Tt = null !== wt && !Zf && Gf.getPlayerName().toLowerCase() === wt.player.name.toLowerCase(),
        Ot = (0, Et.d)(null === wt || void 0 === wt ? void 0 : wt.player.name),
        kt = Tt && Gf.playerHasRank("youtuber");
      Wf.current = wt;
      const Kt = (0, bf.useCallback)((() => {
          if (!mf) return Promise.resolve(!1);
          lf.d.invalidate(mf);
          const ff = lf.d.get(Gf, mf).then((tf => {
            const If = pf.current;
            return If && If !== ff ? If : vf.current === hf && (gf.current = !0, ft({
              status: "loaded",
              profile: tf,
              playerKey: hf
            }), !0)
          })).catch((tf => {
            console.error("Failed to refresh user profile", tf);
            const If = pf.current;
            return !(!If || If === ff) && If
          }));
          return pf.current = ff, ff
        }), [hf, Gf]),
        lt = (0, bf.useMemo)((() => function(ff) {
          return null !== ff && void 0 !== ff && ff.privacy ? ff.privacy : void 0 === (null === ff || void 0 === ff ? void 0 : ff.playDaysVisibility) ? null : {
            playDays: ff.playDaysVisibility
          }
        }(wt)), [wt]),
        {
          privacy: Bt,
          setVisibility: Qt
        } = It(Gf, null !== (ff = null === wt || void 0 === wt ? void 0 : wt.player.name) && void 0 !== ff ? ff : null, lt, Kt),
        Yt = (0, bf.useCallback)((ff => {
          Qt("playDays", ff)
        }), [Qt]);
      (0, Nf.h)(Tt ? wt : null, Gf, Kt);
      const At = (0, bf.useCallback)((() => {
        var ff;
        const tf = Wf.current;
        return !(!tf || null === (ff = xf.current) || void 0 === ff || !ff.isReady()) && (xf.current.setAllCosmetics(tf.player.cosmetics), !0)
      }), []);
      return (0, bf.useEffect)((() => {
        if (!wt) return;
        let ff, tf = !1;
        const If = () => {
          tf || At() || (ff = setTimeout(If, 100))
        };
        return If(), () => {
          tf = !0, clearTimeout(ff)
        }
      }), [wt, At]), (0, Vf.jsxs)("div", {
        className: Af()("PlayerProfile", {
          PlayerProfilePortrait: Yf
        }),
        children: [Ut && (0, Vf.jsx)(Ef.b, {
          meta: Ut
        }), (0, Vf.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [rt && (0, Vf.jsx)(rt, {}), !rt && (0, Vf.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${Ff.current})`
            }
          })]
        }), (0, Vf.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, Vf.jsx)(Of.e, {
            onClick: ot,
            children: Jf("general:back")
          }), wt && !Zf && !Tt && ct.featureFlags.useSocialFeatures && (0, Vf.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, Vf.jsx)(dt.e, {
              playerName: wt.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === Ct.status && (0, Vf.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, Vf.jsx)(Tf.d, {})
        }), ("notFound" === Ct.status || "failed" === Ct.status) && (0, Vf.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, Vf.jsx)(Sf.b, {
            name: "face-dizzy"
          }), (0, Vf.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === Ct.status ? Jf("socialBar:playerNotFound", {
              playerName: null !== Pf && void 0 !== Pf ? Pf : jf
            }) : Jf("playerProfile:loadFailed")
          }), "failed" === Ct.status && (0, Vf.jsx)(Of.i, {
            onClick: () => {
              Xt((ff => ff + 1))
            },
            children: Jf("general:tryAgain")
          })]
        }), wt && (0, Vf.jsxs)("div", {
          className: Af()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== zt
          }),
          children: [(0, Vf.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, Vf.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, Vf.jsx)(Cf.d, {
                text: (0, Uf.m)(wt.player.ranks, wt.player.name, wt.player.nameColour),
                friendBadgeFor: Ot ? wt.player.name : void 0
              })
            }), (0, Vf.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, Vf.jsx)(bf.Suspense, {
                fallback: (0, Vf.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, Vf.jsx)(Tf.d, {})
                }),
                children: (0, Vf.jsx)(Kf.e, {
                  ref: xf,
                  onReady: () => {
                    At()
                  }
                })
              })
            })]
          }), (0, Vf.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, Vf.jsx)(ut, {
              profile: wt
            }), void 0 !== wt.playDays && (0, Vf.jsx)(Mf, {
              playDays: wt.playDays,
              hidden: !0 === wt.playDaysHidden,
              extraPlayedDay: Tt && void 0 !== wt.playDaysVisibility ? (0, bt.g)(wt.player.name) : null,
              visibility: null !== (tf = null === Bt || void 0 === Bt ? void 0 : Bt.playDays) && void 0 !== tf ? tf : null,
              onVisibilityChange: Yt,
              userContext: Gf,
              ownStreak: Tt ? wt : null,
              streakSaveWaitMs: Tt && null !== (If = wt.streakSaveWaitMs) && void 0 !== If ? If : 0,
              lastInGameDays: Tt ? (0, bt.e)(wt.player.name) : null,
              onStreakSaved: Kt
            }, wt.player.name), zt && (0, Vf.jsx)(bf.Suspense, {
              fallback: null,
              children: (0, Vf.jsx)(zt, {
                player: wt.player,
                isOwnProfile: Tt
              })
            }), (wt.socialLinks.length > 0 || kt) && (0, Vf.jsx)(Rf.e, {
              socialLinks: wt.socialLinks,
              editable: kt,
              userContext: Gf,
              onLinksUpdated: Kt
            }), (0, Vf.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, Vf.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: Jf("homePage:profileReleasedGames")
              }), 0 === wt.releasedGames.length && (0, Vf.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: Jf("homePage:profileNoReleasedGames")
              }), wt.releasedGames.length > 0 && (0, Vf.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: wt.releasedGames.map((ff => (0, Vf.jsx)(rf.e, {
                  source: {
                    type: "preview",
                    preview: ff
                  },
                  gameWidth: "100%",
                  useLongRatio: !0,
                  hideFavourites: !0,
                  entrySource: "other"
                }, ff.schematicId)))
              })]
            }), Tt && void 0 !== wt.privacy && null !== Bt && (0, Vf.jsx)(tt, {
              privacy: Bt,
              setVisibility: Qt
            })]
          })]
        })]
      })
    }
  },
  37236: (ff, tf, If) => {
    If.d(tf, {
      e: () => Cf
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(6371),
      nf = If(1379),
      Ef = If(1686),
      af = If(1768),
      df = If(1827),
      sf = If(1641),
      Df = If(4123),
      zf = If(1474);
    const uf = {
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

    function Xf(ff) {
      let {
        platform: tf
      } = ff;
      const If = "youtube" === tf;
      return (0, zf.jsxs)("span", {
        className: ef()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: If
        }),
        children: [If && (0, zf.jsx)(Df.e, {
          variant: "white"
        }), !If && (0, zf.jsx)(Ef.b, {
          name: uf[tf].icon,
          kit: "brands"
        })]
      })
    }

    function of(ff) {
      let {
        platform: tf,
        link: If,
        editable: bf,
        userContext: ef,
        onLinksUpdated: Df
      } = ff;
      const {
        t: of
      } = (0, nf.B)(), Cf = uf[tf];
      if (!If && !bf) return null;

      function wf() {
        var ff;
        if (!ef || !Df) return;
        sf.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Cf.name
            }
          },
          prefixText: Lf.r[tf],
          placeholderText: "playBloxd",
          initialValue: null !== (ff = null === If || void 0 === If ? void 0 : If.handle) && void 0 !== ff ? ff : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: If ? "general:remove" : void 0
        }).getResult().then((async ff => {
          if ("notificationTornDown" !== ff && null !== ff) try {
            "submit" === ff.type ? await df.d.setSocialLink(ef, tf, ff.value) : await df.d.clearSocialLink(ef, tf), Df()
          } catch (If) {
            console.error("Failed to update social link", If), sf.NotificationProvider.showAlertPopup({
              title: If.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (If) {
        const ff = `@${If.handle}`;
        return (0, zf.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: Cf.color
          },
          href: If.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, zf.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, zf.jsx)(Xf, {
              platform: tf
            }), (0, zf.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, zf.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ff
              })
            })]
          }), bf && (0, zf.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, af.mb)({
              stopPropagation: !0
            }),
            onClick: ff => {
              ff.stopPropagation(), ff.preventDefault(), wf()
            },
            children: (0, zf.jsx)(Ef.b, {
              name: "pen-to-square"
            })
          }), !bf && (0, zf.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, zf.jsx)(Ef.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, zf.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: Cf.color
        },
        ...(0, af.mb)(),
        onClick: () => {
          wf()
        },
        children: [(0, zf.jsx)(Xf, {
          platform: tf
        }), (0, zf.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, zf.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Cf.name
          }), (0, zf.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: of("homePage:profileSocialLinkAdd")
          })]
        }), (0, zf.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, zf.jsx)(Ef.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Cf(ff) {
      let {
        socialLinks: tf,
        editable: If = !1,
        userContext: bf,
        onLinksUpdated: ef
      } = ff;
      if (!If && 0 === tf.length) return null;
      const nf = new Map(tf.map((ff => [ff.platform, ff]))),
        Ef = If ? Lf.o : tf.map((ff => ff.platform));
      return (0, zf.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, zf.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Ef.map((ff => (0, zf.jsx)(of, {
            platform: ff,
            link: nf.get(ff),
            editable: If,
            userContext: bf,
            onLinksUpdated: ef
          }, ff)))
        })
      })
    }
  },
  40070: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef,
      g: () => Lf
    });
    var bf = If(77);
    class ef {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(ff) {
        if (ff !== this.value) {
          this.value = ff;
          for (const ff of this.listeners) ff()
        }
      }
      claim(ff) {
        return this.set(ff), () => {
          this.value === ff && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
    }

    function Lf(ff) {
      const [tf, If] = (0, bf.useState)((() => ff.get()));
      return (0, bf.useEffect)((() => (If(ff.get()), ff.subscribe((() => {
        If(ff.get())
      })))), [ff]), tf
    }
  },
  16601: ff => {
    ff.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);