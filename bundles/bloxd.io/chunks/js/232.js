export const id = 232;
export const ids = [232];
export const modules = {
  39925: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => iQ
    });
    var le = je(69),
      Me = je(1863),
      ae = je(450),
      Re = je(762),
      ne = je(1950),
      Ye = je(1491),
      re = je(1884),
      oe = je(1837),
      Ke = je(4805);
    const ie = {
      retries: 2,
      minTimeout: 2e3
    };
    var Ae = je(1329),
      we = je(1948),
      fe = je(1333),
      Ne = je(2320),
      Pe = je(1412),
      me = je(430),
      pe = je(4067),
      ce = je(5648),
      ve = je(1782),
      Se = je(1768),
      he = je(1850),
      Ge = je(4377),
      Fe = je(4408),
      ge = je(16374),
      te = je(3684),
      Be = je(1315),
      ze = je.n(Be),
      Le = je(1676),
      Te = je(1515);

    function Ue(ee) {
      let {
        icon: Qe,
        label: je,
        value: le,
        tone: Me
      } = ee;
      return (0, Te.jsxs)("div", {
        className: `PlayerProfileStat PlayerProfileStat--${Me}`,
        children: [(0, Te.jsx)(Le.e, {
          name: Qe,
          className: "PlayerProfileStatIcon"
        }), (0, Te.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, Te.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: je
          }), (0, Te.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: le
          })]
        })]
      })
    }
    var qe = je(36973),
      Je = je(6010);
    var We = je(5263),
      Ce = je(1652),
      ye = je(6171),
      Ie = je(6178),
      He = je(6168);

    function se(ee, Qe, je) {
      const le = [];
      for (let Me = je - (0, Je.s)(je); Me + Je.d > Qe; Me -= Je.d) {
        const ae = [];
        for (let le = Me; le < Me + Je.d; le++) ae.push(le < Qe || le > je ? null : {
          day: le,
          played: ee.has(le)
        });
        le.push({
          start: Me,
          days: ae
        })
      }
      return le
    }
    const be = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function de(ee) {
      return ee instanceof HTMLElement && void 0 !== ee.dataset.day ? {
        element: ee,
        day: Number(ee.dataset.day)
      } : null
    }
    const ke = (0, le.memo)((function(ee) {
        var Qe, je, Me, Re;
        let {
          playDays: ne,
          hidden: Ye,
          extraPlayedDay: re,
          visibility: oe,
          onVisibilityChange: Ke,
          userContext: ie,
          ownStreak: Ae,
          streakSaveWaitMs: we,
          lastInGameDays: fe,
          onStreakSaved: Ne
        } = ee;
        const {
          t: me,
          selectedLanguage: pe
        } = (0, Pe.F)(), [ce, ve] = (0, le.useState)("last12Months"), [Se, he] = (0, le.useState)(null), [Ge, Fe] = (0, le.useState)(null), {
          played: ge,
          lastDay: te
        } = (0, le.useMemo)((() => {
          const ee = new Set((0, Je.p)(ne));
          return null !== re && ee.add(re), {
            played: ee,
            lastDay: Math.max((0, Je.n)(), ...ee)
          }
        }), [ne, re]), Be = (0, le.useMemo)((() => new Set(null === Ae || void 0 === Ae ? void 0 : Ae.savedPlayDays)), [null === Ae || void 0 === Ae ? void 0 : Ae.savedPlayDays]), Le = (0, le.useMemo)((() => new Set(null === Ae || void 0 === Ae ? void 0 : Ae.frozenPlayDays)), [null === Ae || void 0 === Ae ? void 0 : Ae.frozenPlayDays]), Ue = null !== (Qe = null === Ae || void 0 === Ae ? void 0 : Ae.streakSavePrice) && void 0 !== Qe ? Qe : null, qe = null !== (je = null === Ae || void 0 === Ae ? void 0 : Ae.streakFreezePrice) && void 0 !== je ? je : null, ke = null !== Ue, Oe = (0, le.useMemo)((() => {
          if (!ke) return null;
          const ee = function(ee, Qe) {
            let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let le = Qe - 1; le >= Qe - je; le--)
              if (!ee.has(le)) return ee.has(le - 1) ? le : null;
            return null
          }(new Set((0, Je.p)(ne)), te);
          return null !== ee && null !== fe && ee >= fe.first && ee <= fe.last ? null : ee
        }), [ke, ne, te, fe]), Xe = null !== Oe || null !== qe, [xe, Ee] = (0, le.useState)(0), Ve = (0, le.useMemo)((() => {
          var ee;
          const Qe = null === fe ? null : null !== (ee = fe.endedAt) && void 0 !== ee ? ee : Date.now(),
            je = Math.max(Date.now() + we, null === Qe ? 0 : Qe + 3e5);
          return je > Date.now() ? je : null
        }), [we, fe, ne, xe]);
        (0, le.useEffect)((() => {
          if (null === Ve || !Xe) return;
          const ee = setTimeout((() => {
            Ne().finally((() => {
              Ee((ee => ee + 1))
            }))
          }), Ve - Date.now());
          return () => {
            clearTimeout(ee)
          }
        }), [Ve, Xe, Ne]);
        const ue = (0, le.useCallback)(((ee, Qe) => {
            Fe(null === ee ? null : {
              refusal: ee,
              day: Qe
            })
          }), []),
          [Ze, De] = (0, le.useState)(null),
          eQ = null === Ge || null === Oe || Ge.day !== Oe && "dayChanged" !== Ge.refusal || "inGame" === Ge.refusal && null === Ve ? null : Ge.refusal,
          QQ = (0, Je.v)(te),
          {
            weeks: jQ,
            daysPlayed: lQ,
            streak: MQ
          } = (0, le.useMemo)((() => {
            const {
              first: ee,
              last: Qe
            } = (0, Je.j)(ce, te);
            let je = 0;
            for (const le of ge) le >= ee && le <= Qe && !Le.has(le) && je++;
            return {
              weeks: se(ge, ee, Qe),
              daysPlayed: je,
              streak: (0, Je.g)(ge, te)
            }
          }), [ge, te, ce, Le]),
          aQ = (0, le.useMemo)((() => {
            const ee = [{
              value: "last12Months",
              label: me("homePage:profileDaysPlayedLast12Months")
            }];
            for (let Qe = QQ; Qe >= Je.e; Qe--) ee.push({
              value: String(Qe),
              label: String(Qe)
            });
            return ee
          }), [QQ, me]),
          RQ = (0, le.useMemo)((() => new Intl.DateTimeFormat(pe.code, {
            month: "short",
            timeZone: "UTC"
          })), [pe.code]),
          nQ = (0, le.useMemo)((() => Je.x.map((ee => ({
            value: ee,
            label: me(be[ee])
          })))), [me]),
          YQ = (0, le.useCallback)((ee => {
            if ("mouse" !== ee.pointerType) return;
            const Qe = de(ee.target),
              je = ee.target === ee.currentTarget || ee.target instanceof HTMLElement && ee.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === Qe && je || he(Qe)
          }), []),
          rQ = (0, le.useCallback)((ee => {
            "mouse" === ee.pointerType && he(null)
          }), []),
          oQ = (0, le.useCallback)((ee => {
            he(de(ee.target))
          }), []),
          KQ = (0, le.useCallback)((() => {
            he(null)
          }), []);
        return (0, Te.jsxs)("div", {
          className: "PlayerProfilePlayGraph",
          children: [Ye && (0, Te.jsxs)(Te.Fragment, {
            children: [(0, Te.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: me("homePage:profileDaysPlayed")
            }), (0, Te.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: me("homePage:profileDaysPlayedHidden")
            })]
          }), !Ye && (0, Te.jsxs)(Te.Fragment, {
            children: [(0, Te.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, Te.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === lQ ? me("homePage:profileDaysPlayedCountOne") : me("homePage:profileDaysPlayedCount", {
                  count: lQ.toLocaleString(pe.code)
                })
              }), MQ > 0 && (0, Te.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: me("homePage:profileDaysPlayedStreak", {
                  count: MQ.toLocaleString(pe.code)
                })
              }), (null !== Ue || null !== qe) && (0, Te.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== Oe && null !== Ue && (0, Te.jsx)(Ie.e, {
                  day: Oe,
                  today: te,
                  played: ge,
                  price: Ue,
                  disabled: null !== Ve,
                  userContext: ie,
                  onSaved: Ne,
                  onError: ue
                }), null !== qe && (0, Te.jsx)(He.d, {
                  held: null !== (Me = null === Ae || void 0 === Ae ? void 0 : Ae.streakFreezes) && void 0 !== Me ? Me : 0,
                  price: qe,
                  disabled: null !== Ve,
                  userContext: ie,
                  onBought: Ne,
                  onError: De
                })]
              }), (0, Te.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, Te.jsx)(We.c, {
                  options: aQ,
                  value: null !== (Re = aQ.find((ee => ee.value === String(ce)))) && void 0 !== Re ? Re : aQ[0],
                  onChange: ee => {
                    he(null), ve("last12Months" === ee.value ? "last12Months" : Number(ee.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== oe && (0, Te.jsx)(We.c, {
                  options: nQ,
                  value: oe,
                  label: me("homePage:profileVisibility"),
                  onChange: ee => {
                    ee.value !== oe && Ke(ee.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, Te.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: YQ,
              onPointerLeave: rQ,
              onClick: oQ,
              children: jQ.map((ee => {
                let {
                  start: Qe,
                  days: je
                } = ee;
                const le = function(ee) {
                  for (const Qe of ee)
                    if (null !== Qe && 1 === new Date(Qe.day * ae.g).getUTCDate()) return Qe.day;
                  return null
                }(je);
                return (0, Te.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, Te.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === le ? null : RQ.format(le * ae.g)
                  }), je.map(((ee, Qe) => (0, Te.jsx)("div", {
                    className: ze()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === ee || void 0 === ee ? void 0 : ee.played,
                      PlayerProfilePlayGraphSaved: null !== ee && Be.has(ee.day),
                      PlayerProfilePlayGraphFrozen: null !== ee && Le.has(ee.day),
                      PlayerProfilePlayGraphOutside: null === ee,
                      PlayerProfilePlayGraphShown: null !== ee && ee.day === (null === Se || void 0 === Se ? void 0 : Se.day)
                    }),
                    "data-day": null === ee ? void 0 : ee.day
                  }, Qe)))]
                }, Qe)
              }))
            }), null !== Se && (0, Te.jsx)(Ce.k, {
              reference: Se.element,
              placement: "top",
              className: "",
              onPressOutside: KQ,
              children: Le.has(Se.day) ? me("streakSave:frozenDay", {
                day: (0, ye.d)(pe.code, Se.day)
              }) : Be.has(Se.day) ? me("streakSave:savedDay", {
                day: (0, ye.d)(pe.code, Se.day)
              }) : (0, ye.d)(pe.code, Se.day)
            }), null !== eQ && (0, Te.jsx)(Ie.g, {
              refusal: eQ
            }), null === eQ && null !== Ze && (0, Te.jsx)(Ie.g, {
              refusal: Ze
            }), null === eQ && null === Ze && Xe && null !== Ve && (0, Te.jsx)(Ie.i, {})]
          })]
        })
      })),
      Oe = ["playDays", "timePlayed", "matchesPlayed"],
      Xe = Je.x;
    var xe = je(1638),
      Ee = je(39934),
      Ve = je(4521);
    const ue = {
      playDays: "homePage:profileDaysPlayed",
      timePlayed: "homePage:profileTimePlayed",
      matchesPlayed: "homePage:profileMatchesPlayed"
    };

    function Ze(ee) {
      let {
        privacy: Qe,
        setVisibility: je
      } = ee;
      const {
        t: Me
      } = (0, Pe.F)(), ae = (0, Ee.h)(Qe), Re = (0, le.useMemo)((() => Xe.map((ee => ({
        value: ee,
        label: Me(be[ee])
      })))), [Me]);
      return (0, Te.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, Te.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: Me("homePage:profilePrivacy")
        }), (0, Te.jsx)("div", {
          className: "PlayerProfilePrivacySections",
          children: Oe.map((ee => {
            var Qe;
            return (0, Te.jsxs)("div", {
              className: "PlayerProfilePrivacySection",
              children: [(0, Te.jsx)("div", {
                className: "PlayerProfilePrivacySectionLabel SmallTextBold",
                children: Me(ue[ee])
              }), (0, Te.jsx)(Ve.b, {
                options: Re,
                value: null !== (Qe = null === ae || void 0 === ae ? void 0 : ae[ee]) && void 0 !== Qe ? Qe : null,
                onChange: Qe => {
                  je(ee, Qe)
                },
                ariaLabel: Me(ue[ee])
              })]
            }, ee)
          }))
        })]
      })
    }

    function De(ee) {
      let {
        privacy: Qe,
        setVisibility: je
      } = ee;
      const {
        t: Me
      } = (0, Pe.F)(), ae = (0, le.useMemo)((() => new Ee.d), []);
      (0, le.useEffect)((() => {
        ae.set(Qe)
      }), [ae, Qe]);
      const Re = (0, le.useRef)(je);
      Re.current = je;
      const ne = (0, le.useRef)(null);
      return (0, le.useEffect)((() => () => {
        var ee;
        null === (ee = ne.current) || void 0 === ee || ee.tearDownNotification()
      }), []), (0, Te.jsxs)("button", {
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var ee;
          null === (ee = ne.current) || void 0 === ee || ee.tearDownNotification(), ne.current = xe.NotificationProvider.showCustomPopup({
            body: (0, Te.jsx)(Ze, {
              privacy: ae,
              setVisibility: (ee, Qe) => {
                Re.current(ee, Qe)
              }
            })
          })
        },
        children: [(0, Te.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, Te.jsx)(Le.e, {
            name: "lock"
          })
        }), (0, Te.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, Te.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: Me("homePage:profilePrivacy")
          }), (0, Te.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: Me("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, Te.jsx)(Le.e, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }

    function eQ(ee, Qe, je, Me) {
      const [ae, Re] = (0, le.useState)(null), [ne, Ye] = (0, le.useState)(Qe);
      ne !== Qe && (Ye(Qe), Re(null));
      const re = (0, le.useRef)({}),
        Ke = (0, le.useRef)(0),
        ie = (0, le.useRef)(null),
        Ae = (0, le.useRef)({}),
        we = (0, le.useRef)(!0);
      (0, le.useEffect)((() => (we.current = !0, () => {
        we.current = !1
      })), []);
      const fe = (0, le.useCallback)(((ee, Qe, je) => {
          Re((le => {
            const Me = (null === le || void 0 === le ? void 0 : le.userContext) === ee ? le.bySection : {};
            return {
              userContext: ee,
              bySection: {
                ...Me,
                [Qe]: je
              }
            }
          }))
        }), []),
        Ne = (0, le.useCallback)(((Qe, je) => {
          var le;
          const ae = ++Ke.current;
          re.current[Qe] = ae, fe(ee, Qe, je);
          const Re = () => re.current[Qe] === ae;
          Ae.current[Qe] = (null !== (le = Ae.current[Qe]) && void 0 !== le ? le : Promise.resolve()).then((() => oe.b.setProfileVisibility(ee, Qe, je))).then((() => {
            var le;
            const ae = (null === (le = ie.current) || void 0 === le ? void 0 : le.userContext) === ee ? ie.current.bySection : {};
            ie.current = {
              userContext: ee,
              bySection: {
                ...ae,
                [Qe]: je
              }
            }, Re() && Me()
          }), (je => {
            if (console.error("Failed to set profile visibility", Qe, je), Re()) {
              var le;
              if (we.current) fe(ee, Qe, (() => {
                var je;
                return (null === (je = ie.current) || void 0 === je ? void 0 : je.userContext) === ee ? ie.current.bySection[Qe] : void 0
              })()), xe.NotificationProvider.showAlertPopup({
                title: null !== (le = null === je || void 0 === je ? void 0 : je.errorMessageForUser) && void 0 !== le ? le : "general:error",
                confirmText: "general:ok"
              });
              Me().then((je => {
                je && we.current && Re() && fe(ee, Qe, void 0)
              }))
            }
          }))
        }), [ee, Me, fe]);
      return {
        privacy: (0, le.useMemo)((() => {
          if (null === je) return null;
          const Qe = {
              ...je
            },
            le = (null === ae || void 0 === ae ? void 0 : ae.userContext) === ee ? ae.bySection : {};
          for (const [ee, je] of Object.entries(le)) void 0 !== je && (Qe[ee] = je);
          return Qe
        }), [je, ae, ee]),
        setVisibility: Ne
      }
    }
    var QQ = je(6003),
      jQ = je(20),
      lQ = je(2379),
      MQ = je(4573),
      aQ = je(2429),
      RQ = je(5734),
      nQ = je(117),
      YQ = je(6182);
    const rQ = [ge],
      oQ = (0, pe.d)() ? (0, le.lazy)((() => Promise.all([je.e(284), je.e(346), je.e(283), je.e(291), je.e(347), je.e(193)]).then((() => je(55243))))) : null;

    function KQ(ee) {
      var Qe;
      let {
        profile: je
      } = ee;
      const {
        t: le,
        selectedLanguage: Me
      } = (0, Pe.F)();
      let Re = le("homePage:profileUnknown");
      if (je.lastOnline) {
        const ee = (0, Pe.r)(Me.code, "homePage:profileTimeAgo");
        Re = le("homePage:profileTimeAgo", {
          time: (0, ae.jb)(ee, je.lastOnline, Date.now())
        })
      }
      let ne = le("homePage:profileUnknown");
      je.accountCreatedAt && (ne = new Date(je.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const Ye = null !== (Qe = je.matchesPlayed) && void 0 !== Qe ? Qe : 0;
      return (0, Te.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== je.timePlayedHidden && (0, Te.jsx)(Ue, {
          tone: "indigo",
          icon: "hourglass",
          label: le("homePage:profileTimePlayed"),
          value: (0, MQ.d)(je.totalPlayMinutes)
        }), (0, Te.jsx)(Ue, {
          tone: "teal",
          icon: "wifi",
          label: le("homePage:profileLastOnline"),
          value: Re
        }), (0, Te.jsx)(Ue, {
          tone: "pink",
          icon: "calendar",
          label: le("homePage:profileJoined"),
          value: ne
        }), Ye > 0 && (0, Te.jsx)(Ue, {
          tone: "orange",
          icon: "swords",
          label: le("homePage:profileMatchesPlayed"),
          value: Ye.toLocaleString()
        })]
      })
    }

    function iQ() {
      var ee, Qe, je;
      const {
        t: pe
      } = (0, Pe.F)(), ge = (0, he.useNavigatePreserveSearch)(), Be = (0, Ae.l)(), {
        playerName: Ue,
        playerUrlName: Je
      } = (0, Me.z)(), We = (0, Me.r)(), Ce = (0, Re.e)(We.pathname), ye = Ce && ("urlId" in Ce ? `urlId:${Ce.urlId}` : `name:${Ce.lowerCaseName}`), Ie = (0, le.useRef)(ye);
      Ie.current = ye;
      const {
        userContext: se,
        isUserContextUpdating: be
      } = (0, fe.c)(), de = (0, le.useRef)(null), Oe = (0, le.useRef)(null), Xe = (0, le.useRef)(null), xe = (0, le.useRef)(!1), Ee = (0, le.useRef)(null), Ve = (0, le.useRef)((0, ae.pc)(rQ)), [ue, Ze] = (0, le.useState)((() => {
        const ee = Ce && Fe.d.peek(se, Ce);
        return ee ? {
          status: "loaded",
          profile: ee,
          playerKey: ye
        } : {
          status: "loading"
        }
      })), [MQ, iQ] = (0, le.useState)(0);
      (0, le.useEffect)(Ge.d, []), (0, le.useEffect)((() => {
        lQ.gameBridge.send("leaveGame", {
          reloadPath: null
        }), jQ.d.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [We.key]);
      const AQ = () => {
        const ee = (0, he.getPreviousLocation)();
        null === ee || ee.startsWith("/play") ? (0, he.navigateToHomePage)() : ge(-1)
      };
      (0, YQ.d)(AQ), (0, le.useEffect)((() => {
        var ee;
        if (be) return;
        if (!Ce) return void Ze({
          status: "notFound",
          playerKey: ye
        });
        const Qe = "urlId" in Ce && (null === (ee = Oe.current) || void 0 === ee ? void 0 : ee.urlId) === Ce.urlId && Xe.current === se;
        if (Qe && xe.current) return;
        const je = Qe ? null : Fe.d.peek(se, Ce);
        let le = !1;
        const Me = ee => "loaded" === ee.status && (ee.playerKey === ye || "urlId" in Ce && ee.profile.urlId === Ce.urlId);
        return je ? (Xe.current = se, xe.current = !1, Ze({
          status: "loaded",
          profile: je,
          playerKey: ye
        }), Fe.d.invalidate(Ce)) : Ze((ee => Me(ee) ? ee : {
          status: "loading"
        })), async function(ee, Qe) {
          if ("lowerCaseName" in Qe && Qe.lowerCaseName.length > Ye.l) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await oe.b.getPlayerProfile(ee, Qe, ie)
            }
          } catch (je) {
            return (0, Ke.d)(je) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", je), {
              status: "failed"
            })
          }
        }(se, Ce).then((ee => {
          le || ("loaded" === ee.status && (Xe.current = se, xe.current = !0), Ze((Qe => "failed" === ee.status && Me(Qe) ? Qe : {
            ...ee,
            playerKey: ye
          })))
        })), () => {
          le = !0
        }
      }), [be, ye, se, MQ]);
      const wQ = "loading" === ue.status || ue.playerKey === ye || "loaded" === ue.status && !!Ce && "urlId" in Ce && ue.profile.urlId === Ce.urlId ? ue : {
          status: "loading"
        },
        fQ = "loaded" === wQ.status ? wQ.profile : null,
        NQ = "loading" === wQ.status ? null : function(ee) {
          if ("loaded" === ee.status) {
            const {
              profile: Qe
            } = ee;
            return (0, re.K)({
              urlId: Qe.urlId,
              name: Qe.player.name,
              ranks: Qe.player.ranks,
              socialLinks: Qe.socialLinks
            })
          }
          return "notFound" === ee.status ? (0, re.R)() : null
        }(wQ),
        PQ = null !== fQ && void 0 !== fQ && fQ.urlId ? (0, Re.i)({
          urlId: fQ.urlId,
          name: fQ.player.name
        }) : null;
      (0, we.g)(PQ);
      const mQ = null !== fQ && void 0 !== fQ && fQ.player.cosmetics.profileEffect ? te.f[fQ.player.cosmetics.profileEffect] : void 0,
        pQ = null !== fQ && !be && se.getPlayerName().toLowerCase() === fQ.player.name.toLowerCase(),
        cQ = (0, aQ.d)(null === fQ || void 0 === fQ ? void 0 : fQ.player.name),
        vQ = pQ && se.playerHasRank("youtuber");
      Oe.current = fQ;
      const SQ = (0, le.useCallback)((() => {
          if (!Ce) return Promise.resolve(!1);
          Fe.d.invalidate(Ce);
          const ee = Fe.d.get(se, Ce).then((Qe => {
            const je = Ee.current;
            return je && je !== ee ? je : Ie.current === ye && (xe.current = !0, Ze({
              status: "loaded",
              profile: Qe,
              playerKey: ye
            }), !0)
          })).catch((Qe => {
            console.error("Failed to refresh user profile", Qe);
            const je = Ee.current;
            return !(!je || je === ee) && je
          }));
          return Ee.current = ee, ee
        }), [ye, se]),
        hQ = (0, le.useMemo)((() => function(ee) {
          return null !== ee && void 0 !== ee && ee.privacy ? ee.privacy : void 0 === (null === ee || void 0 === ee ? void 0 : ee.playDaysVisibility) ? null : {
            playDays: ee.playDaysVisibility
          }
        }(fQ)), [fQ]),
        {
          privacy: GQ,
          setVisibility: FQ
        } = eQ(se, null !== (ee = null === fQ || void 0 === fQ ? void 0 : fQ.player.name) && void 0 !== ee ? ee : null, hQ, SQ),
        gQ = (0, le.useCallback)((ee => {
          FQ("playDays", ee)
        }), [FQ]);
      (0, He.i)(pQ ? fQ : null, se, SQ);
      const tQ = (0, le.useCallback)((() => {
        var ee;
        const Qe = Oe.current;
        return !(!Qe || null === (ee = de.current) || void 0 === ee || !ee.isReady()) && (de.current.setAllCosmetics(Qe.player.cosmetics), !0)
      }), []);
      return (0, le.useEffect)((() => {
        if (!fQ) return;
        let ee, Qe = !1;
        const je = () => {
          Qe || tQ() || (ee = setTimeout(je, 100))
        };
        return je(), () => {
          Qe = !0, clearTimeout(ee)
        }
      }), [fQ, tQ]), (0, Te.jsxs)("div", {
        className: ze()("PlayerProfile", {
          PlayerProfilePortrait: Be
        }),
        children: [NQ && (0, Te.jsx)(ne.d, {
          meta: NQ
        }), (0, Te.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [mQ && (0, Te.jsx)(mQ, {}), !mQ && (0, Te.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${Ve.current})`
            }
          })]
        }), (0, Te.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, Te.jsx)(Se.e, {
            onClick: AQ,
            children: pe("general:back")
          }), fQ && !be && !pQ && nQ.featureFlags.useSocialFeatures && (0, Te.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, Te.jsx)(RQ.c, {
              playerName: fQ.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === wQ.status && (0, Te.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, Te.jsx)(ve.d, {})
        }), ("notFound" === wQ.status || "failed" === wQ.status) && (0, Te.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, Te.jsx)(Le.e, {
            name: "face-dizzy"
          }), (0, Te.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === wQ.status ? pe("socialBar:playerNotFound", {
              playerName: null !== Je && void 0 !== Je ? Je : Ue
            }) : pe("playerProfile:loadFailed")
          }), "failed" === wQ.status && (0, Te.jsx)(Se.i, {
            onClick: () => {
              iQ((ee => ee + 1))
            },
            children: pe("general:tryAgain")
          })]
        }), fQ && (0, Te.jsxs)("div", {
          className: ze()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== oQ
          }),
          children: [(0, Te.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, Te.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, Te.jsx)(Ne.e, {
                text: (0, me.w)(fQ.player.ranks, fQ.player.name, fQ.player.nameColour),
                friendBadgeFor: cQ ? fQ.player.name : void 0
              })
            }), (0, Te.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, Te.jsx)(le.Suspense, {
                fallback: (0, Te.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, Te.jsx)(ve.d, {})
                }),
                children: (0, Te.jsx)(Ge.b, {
                  ref: de,
                  onReady: () => {
                    tQ()
                  }
                })
              })
            })]
          }), (0, Te.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, Te.jsx)(KQ, {
              profile: fQ
            }), void 0 !== fQ.playDays && (0, Te.jsx)(ke, {
              playDays: fQ.playDays,
              hidden: !0 === fQ.playDaysHidden,
              extraPlayedDay: pQ && void 0 !== fQ.playDaysVisibility ? (0, QQ.e)(fQ.player.name) : null,
              visibility: null !== (Qe = null === GQ || void 0 === GQ ? void 0 : GQ.playDays) && void 0 !== Qe ? Qe : null,
              onVisibilityChange: gQ,
              userContext: se,
              ownStreak: pQ ? fQ : null,
              streakSaveWaitMs: pQ && null !== (je = fQ.streakSaveWaitMs) && void 0 !== je ? je : 0,
              lastInGameDays: pQ ? (0, QQ.c)(fQ.player.name) : null,
              onStreakSaved: SQ
            }, fQ.player.name), oQ && (0, Te.jsx)(le.Suspense, {
              fallback: null,
              children: (0, Te.jsx)(oQ, {
                player: fQ.player,
                isOwnProfile: pQ
              })
            }), (fQ.socialLinks.length > 0 || vQ) && (0, Te.jsx)(qe.b, {
              socialLinks: fQ.socialLinks,
              editable: vQ,
              userContext: se,
              onLinksUpdated: SQ
            }), (0, Te.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, Te.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: pe("homePage:profileReleasedGames")
              }), 0 === fQ.releasedGames.length && (0, Te.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: pe("homePage:profileNoReleasedGames")
              }), fQ.releasedGames.length > 0 && (0, Te.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: fQ.releasedGames.map((ee => (0, Te.jsx)(ce.d, {
                  source: {
                    type: "preview",
                    preview: ee
                  },
                  gameWidth: "100%",
                  useLongRatio: !0,
                  hideFavourites: !0,
                  entrySource: "other"
                }, ee.schematicId)))
              })]
            }), pQ && void 0 !== fQ.privacy && null !== GQ && (0, Te.jsx)(De, {
              privacy: GQ,
              setVisibility: FQ
            })]
          })]
        })]
      })
    }
  },
  36973: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ne
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(6274),
      Re = je(1412),
      ne = je(1676),
      Ye = je(1768),
      re = je(1837),
      oe = je(1638),
      Ke = je(4034),
      ie = je(1515);
    const Ae = {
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

    function we(ee) {
      let {
        platform: Qe
      } = ee;
      const je = "youtube" === Qe;
      return (0, ie.jsxs)("span", {
        className: Me()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: je
        }),
        children: [je && (0, ie.jsx)(Ke.c, {
          variant: "white"
        }), !je && (0, ie.jsx)(ne.e, {
          name: Ae[Qe].icon,
          kit: "brands"
        })]
      })
    }

    function fe(ee) {
      let {
        platform: Qe,
        link: je,
        editable: le,
        userContext: Me,
        onLinksUpdated: Ke
      } = ee;
      const {
        t: fe
      } = (0, Re.F)(), Ne = Ae[Qe];
      if (!je && !le) return null;

      function Pe() {
        var ee;
        if (!Me || !Ke) return;
        oe.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Ne.name
            }
          },
          prefixText: ae.s[Qe],
          placeholderText: "playBloxd",
          initialValue: null !== (ee = null === je || void 0 === je ? void 0 : je.handle) && void 0 !== ee ? ee : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: je ? "general:remove" : void 0
        }).getResult().then((async ee => {
          if ("notificationTornDown" !== ee && null !== ee) try {
            "submit" === ee.type ? await re.b.setSocialLink(Me, Qe, ee.value) : await re.b.clearSocialLink(Me, Qe), Ke()
          } catch (je) {
            console.error("Failed to update social link", je), oe.NotificationProvider.showAlertPopup({
              title: je.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (je) {
        const ee = `@${je.handle}`;
        return (0, ie.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: Ne.color
          },
          href: je.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, ie.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, ie.jsx)(we, {
              platform: Qe
            }), (0, ie.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, ie.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ee
              })
            })]
          }), le && (0, ie.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Ye.gb)({
              stopPropagation: !0
            }),
            onClick: ee => {
              ee.stopPropagation(), ee.preventDefault(), Pe()
            },
            children: (0, ie.jsx)(ne.e, {
              name: "pen-to-square"
            })
          }), !le && (0, ie.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, ie.jsx)(ne.e, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, ie.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: Ne.color
        },
        ...(0, Ye.gb)(),
        onClick: () => {
          Pe()
        },
        children: [(0, ie.jsx)(we, {
          platform: Qe
        }), (0, ie.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, ie.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Ne.name
          }), (0, ie.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: fe("homePage:profileSocialLinkAdd")
          })]
        }), (0, ie.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, ie.jsx)(ne.e, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Ne(ee) {
      let {
        socialLinks: Qe,
        editable: je = !1,
        userContext: le,
        onLinksUpdated: Me
      } = ee;
      if (!je && 0 === Qe.length) return null;
      const Re = new Map(Qe.map((ee => [ee.platform, ee]))),
        ne = je ? ae.q : Qe.map((ee => ee.platform));
      return (0, ie.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, ie.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: ne.map((ee => (0, ie.jsx)(fe, {
            platform: ee,
            link: Re.get(ee),
            editable: je,
            userContext: le,
            onLinksUpdated: Me
          }, ee)))
        })
      })
    }
  },
  39934: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me,
      h: () => ae
    });
    var le = je(69);
    class Me {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(ee) {
        if (ee !== this.value) {
          this.value = ee;
          for (const ee of this.listeners) ee()
        }
      }
      claim(ee) {
        return this.set(ee), () => {
          this.value === ee && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
    }

    function ae(ee) {
      const [Qe, je] = (0, le.useState)((() => ee.get()));
      return (0, le.useEffect)((() => (je(ee.get()), ee.subscribe((() => {
        je(ee.get())
      })))), [ee]), Qe
    }
  },
  16374: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);