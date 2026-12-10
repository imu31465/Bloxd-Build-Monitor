export const id = 233;
export const ids = [233];
export const modules = {
  40270: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => dn
    });
    var tN = eN(77),
      ON = eN(1886),
      VN = eN(448),
      uN = eN(766),
      KN = eN(1973),
      HN = eN(1496),
      FN = eN(1906),
      fN = eN(1862),
      rN = eN(5045);
    const dN = {
      retries: 2,
      minTimeout: 2e3
    };
    var LN = eN(1368),
      BN = eN(1964),
      jN = eN(1373),
      TN = eN(2386),
      hN = eN(1441),
      RN = eN(423),
      XN = eN(4192),
      YN = eN(6017),
      gN = eN(1811),
      JN = eN(1797),
      iN = eN(1875),
      wN = eN(4529),
      ZN = eN(4574),
      bN = eN(16690),
      GN = eN(3796),
      sN = eN(1354),
      cN = eN.n(sN),
      oN = eN(1709),
      yN = eN(1521);

    function CN(NN) {
      let {
        icon: nN,
        label: eN,
        value: tN,
        tone: ON
      } = NN;
      return (0, yN.jsxs)("div", {
        className: `PlayerProfileStat PlayerProfileStat--${ON}`,
        children: [(0, yN.jsx)(oN.d, {
          name: nN,
          className: "PlayerProfileStatIcon"
        }), (0, yN.jsxs)("div", {
          className: "PlayerProfileStatText",
          children: [(0, yN.jsx)("div", {
            className: "PlayerProfileStatLabel SmallTextLight",
            children: eN
          }), (0, yN.jsx)("div", {
            className: "PlayerProfileStatValue",
            children: tN
          })]
        })]
      })
    }
    var MN = eN(37283),
      DN = eN(6373);
    var pN = eN(5573),
      vN = eN(1676),
      IN = eN(6516),
      SN = eN(6525),
      kN = eN(6513);

    function UN(NN, nN, eN) {
      const tN = [];
      for (let ON = eN - (0, DN.n)(eN); ON + DN.d > nN; ON -= DN.d) {
        const VN = [];
        for (let tN = ON; tN < ON + DN.d; tN++) VN.push(tN < nN || tN > eN ? null : {
          day: tN,
          played: NN.has(tN)
        });
        tN.push({
          start: ON,
          days: VN
        })
      }
      return tN
    }
    const QN = {
      anyone: "homePage:profileVisibilityAnyone",
      friends: "homePage:profileVisibilityFriends",
      self: "homePage:profileVisibilitySelf"
    };

    function lN(NN) {
      return NN instanceof HTMLElement && void 0 !== NN.dataset.day ? {
        element: NN,
        day: Number(NN.dataset.day)
      } : null
    }
    const xN = (0, tN.memo)((function(NN) {
        var nN, eN, ON, uN;
        let {
          playDays: KN,
          hidden: HN,
          extraPlayedDay: FN,
          visibility: fN,
          onVisibilityChange: rN,
          userContext: dN,
          ownStreak: LN,
          streakSaveWaitMs: BN,
          lastInGameDays: jN,
          onStreakSaved: TN
        } = NN;
        const {
          t: RN,
          selectedLanguage: XN
        } = (0, hN.D)(), [YN, gN] = (0, tN.useState)("last12Months"), [JN, iN] = (0, tN.useState)(null), [wN, ZN] = (0, tN.useState)(null), {
          played: bN,
          lastDay: GN
        } = (0, tN.useMemo)((() => {
          const NN = new Set((0, DN.l)(KN));
          return null !== FN && NN.add(FN), {
            played: NN,
            lastDay: Math.max((0, DN.k)(), ...NN)
          }
        }), [KN, FN]), sN = (0, tN.useMemo)((() => new Set(null === LN || void 0 === LN ? void 0 : LN.savedPlayDays)), [null === LN || void 0 === LN ? void 0 : LN.savedPlayDays]), oN = (0, tN.useMemo)((() => new Set(null === LN || void 0 === LN ? void 0 : LN.frozenPlayDays)), [null === LN || void 0 === LN ? void 0 : LN.frozenPlayDays]), CN = null !== (nN = null === LN || void 0 === LN ? void 0 : LN.streakSavePrice) && void 0 !== nN ? nN : null, MN = null !== (eN = null === LN || void 0 === LN ? void 0 : LN.streakFreezePrice) && void 0 !== eN ? eN : null, xN = null !== CN, aN = (0, tN.useMemo)((() => {
          if (!xN) return null;
          const NN = function(NN, nN) {
            let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
            for (let tN = nN - 1; tN >= nN - eN; tN--)
              if (!NN.has(tN)) return NN.has(tN - 1) ? tN : null;
            return null
          }(new Set((0, DN.l)(KN)), GN);
          return null !== NN && null !== jN && NN >= jN.first && NN <= jN.last ? null : NN
        }), [xN, KN, GN, jN]), PN = null !== aN || null !== MN, [EN, mN] = (0, tN.useState)(0), WN = (0, tN.useMemo)((() => {
          var NN;
          const nN = null === jN ? null : null !== (NN = jN.endedAt) && void 0 !== NN ? NN : Date.now(),
            eN = Math.max(Date.now() + BN, null === nN ? 0 : nN + 3e5);
          return eN > Date.now() ? eN : null
        }), [BN, jN, KN, EN]);
        (0, tN.useEffect)((() => {
          if (null === WN || !PN) return;
          const NN = setTimeout((() => {
            TN().finally((() => {
              mN((NN => NN + 1))
            }))
          }), WN - Date.now());
          return () => {
            clearTimeout(NN)
          }
        }), [WN, PN, TN]);
        const zN = (0, tN.useCallback)(((NN, nN) => {
            ZN(null === NN ? null : {
              refusal: NN,
              day: nN
            })
          }), []),
          [qN, AN] = (0, tN.useState)(null),
          Nn = null === wN || null === aN || wN.day !== aN && "dayChanged" !== wN.refusal || "inGame" === wN.refusal && null === WN ? null : wN.refusal,
          nn = (0, DN.q)(GN),
          {
            weeks: en,
            daysPlayed: tn,
            streak: On
          } = (0, tN.useMemo)((() => {
            const {
              first: NN,
              last: nN
            } = (0, DN.j)(YN, GN);
            let eN = 0;
            for (const tN of bN) tN >= NN && tN <= nN && !oN.has(tN) && eN++;
            return {
              weeks: UN(bN, NN, nN),
              daysPlayed: eN,
              streak: (0, DN.i)(bN, GN)
            }
          }), [bN, GN, YN, oN]),
          Vn = (0, tN.useMemo)((() => {
            const NN = [{
              value: "last12Months",
              label: RN("homePage:profileDaysPlayedLast12Months")
            }];
            for (let nN = nn; nN >= DN.f; nN--) NN.push({
              value: String(nN),
              label: String(nN)
            });
            return NN
          }), [nn, RN]),
          un = (0, tN.useMemo)((() => new Intl.DateTimeFormat(XN.code, {
            month: "short",
            timeZone: "UTC"
          })), [XN.code]),
          Kn = (0, tN.useMemo)((() => DN.r.map((NN => ({
            value: NN,
            label: RN(QN[NN])
          })))), [RN]),
          Hn = (0, tN.useCallback)((NN => {
            if ("mouse" !== NN.pointerType) return;
            const nN = lN(NN.target),
              eN = NN.target === NN.currentTarget || NN.target instanceof HTMLElement && NN.target.classList.contains("PlayerProfilePlayGraphWeek");
            null === nN && eN || iN(nN)
          }), []),
          Fn = (0, tN.useCallback)((NN => {
            "mouse" === NN.pointerType && iN(null)
          }), []),
          fn = (0, tN.useCallback)((NN => {
            iN(lN(NN.target))
          }), []),
          rn = (0, tN.useCallback)((() => {
            iN(null)
          }), []);
        return (0, yN.jsxs)("div", {
          className: "PlayerProfilePlayGraph",
          children: [HN && (0, yN.jsxs)(yN.Fragment, {
            children: [(0, yN.jsx)("div", {
              className: "PlayerProfilePlayGraphTitle SmallTextBold",
              children: RN("homePage:profileDaysPlayed")
            }), (0, yN.jsx)("div", {
              className: "PlayerProfilePlayGraphHidden",
              children: RN("homePage:profileDaysPlayedHidden")
            })]
          }), !HN && (0, yN.jsxs)(yN.Fragment, {
            children: [(0, yN.jsxs)("div", {
              className: "PlayerProfilePlayGraphHeader",
              children: [(0, yN.jsx)("div", {
                className: "PlayerProfilePlayGraphTitle SmallTextBold",
                children: 1 === tn ? RN("homePage:profileDaysPlayedCountOne") : RN("homePage:profileDaysPlayedCount", {
                  count: tn.toLocaleString(XN.code)
                })
              }), On > 0 && (0, yN.jsx)("div", {
                className: "PlayerProfilePlayGraphStreak SmallTextLight",
                children: RN("homePage:profileDaysPlayedStreak", {
                  count: On.toLocaleString(XN.code)
                })
              }), (null !== CN || null !== MN) && (0, yN.jsxs)("div", {
                className: "PlayerProfilePlayGraphStreakActions",
                children: [null !== aN && null !== CN && (0, yN.jsx)(SN.c, {
                  day: aN,
                  today: GN,
                  played: bN,
                  price: CN,
                  disabled: null !== WN,
                  userContext: dN,
                  onSaved: TN,
                  onError: zN
                }), null !== MN && (0, yN.jsx)(kN.e, {
                  held: null !== (ON = null === LN || void 0 === LN ? void 0 : LN.streakFreezes) && void 0 !== ON ? ON : 0,
                  price: MN,
                  disabled: null !== WN,
                  userContext: dN,
                  onBought: TN,
                  onError: AN
                })]
              }), (0, yN.jsxs)("div", {
                className: "PlayerProfilePlayGraphControls",
                children: [(0, yN.jsx)(pN.c, {
                  options: Vn,
                  value: null !== (uN = Vn.find((NN => NN.value === String(YN)))) && void 0 !== uN ? uN : Vn[0],
                  onChange: NN => {
                    iN(null), gN("last12Months" === NN.value ? "last12Months" : Number(NN.value))
                  },
                  compact: !0,
                  keyboard: !0
                }), null !== fN && (0, yN.jsx)(pN.c, {
                  options: Kn,
                  value: fN,
                  label: RN("homePage:profileVisibility"),
                  onChange: NN => {
                    NN.value !== fN && rN(NN.value)
                  },
                  compact: !0,
                  keyboard: !0
                })]
              })]
            }), (0, yN.jsx)("div", {
              className: "PlayerProfilePlayGraphWeeks",
              onPointerOver: Hn,
              onPointerLeave: Fn,
              onClick: fn,
              children: en.map((NN => {
                let {
                  start: nN,
                  days: eN
                } = NN;
                const tN = function(NN) {
                  for (const nN of NN)
                    if (null !== nN && 1 === new Date(nN.day * VN.j).getUTCDate()) return nN.day;
                  return null
                }(eN);
                return (0, yN.jsxs)("div", {
                  className: "PlayerProfilePlayGraphWeek",
                  children: [(0, yN.jsx)("div", {
                    className: "PlayerProfilePlayGraphMonth",
                    children: null === tN ? null : un.format(tN * VN.j)
                  }), eN.map(((NN, nN) => (0, yN.jsx)("div", {
                    className: cN()("PlayerProfilePlayGraphDay", {
                      PlayerProfilePlayGraphPlayed: null === NN || void 0 === NN ? void 0 : NN.played,
                      PlayerProfilePlayGraphSaved: null !== NN && sN.has(NN.day),
                      PlayerProfilePlayGraphFrozen: null !== NN && oN.has(NN.day),
                      PlayerProfilePlayGraphOutside: null === NN,
                      PlayerProfilePlayGraphShown: null !== NN && NN.day === (null === JN || void 0 === JN ? void 0 : JN.day)
                    }),
                    "data-day": null === NN ? void 0 : NN.day
                  }, nN)))]
                }, nN)
              }))
            }), null !== JN && (0, yN.jsx)(vN.h, {
              reference: JN.element,
              placement: "top",
              className: "",
              onPressOutside: rn,
              children: oN.has(JN.day) ? RN("streakSave:frozenDay", {
                day: (0, IN.e)(XN.code, JN.day)
              }) : sN.has(JN.day) ? RN("streakSave:savedDay", {
                day: (0, IN.e)(XN.code, JN.day)
              }) : (0, IN.e)(XN.code, JN.day)
            }), null !== Nn && (0, yN.jsx)(SN.g, {
              refusal: Nn
            }), null === Nn && null !== qN && (0, yN.jsx)(SN.g, {
              refusal: qN
            }), null === Nn && null === qN && PN && null !== WN && (0, yN.jsx)(SN.j, {})]
          })]
        })
      })),
      aN = ["playDays", "timePlayed", "matchesPlayed"],
      PN = DN.r;
    var EN = eN(1666),
      mN = eN(40279),
      WN = eN(4695);
    const zN = {
      playDays: "homePage:profileDaysPlayed",
      timePlayed: "homePage:profileTimePlayed",
      matchesPlayed: "homePage:profileMatchesPlayed"
    };

    function qN(NN) {
      let {
        privacy: nN,
        setVisibility: eN
      } = NN;
      const {
        t: ON
      } = (0, hN.D)(), VN = (0, mN.g)(nN), uN = (0, tN.useMemo)((() => PN.map((NN => ({
        value: NN,
        label: ON(QN[NN])
      })))), [ON]);
      return (0, yN.jsxs)("div", {
        className: "PromptGenericPopup PlayerProfilePrivacyPopup",
        children: [(0, yN.jsx)("div", {
          className: "PromptGenericPopupTitle SmallTextBold",
          children: ON("homePage:profilePrivacy")
        }), (0, yN.jsx)("div", {
          className: "PlayerProfilePrivacySections",
          children: aN.map((NN => {
            var nN;
            return (0, yN.jsxs)("div", {
              className: "PlayerProfilePrivacySection",
              children: [(0, yN.jsx)("div", {
                className: "PlayerProfilePrivacySectionLabel SmallTextBold",
                children: ON(zN[NN])
              }), (0, yN.jsx)(WN.b, {
                options: uN,
                value: null !== (nN = null === VN || void 0 === VN ? void 0 : VN[NN]) && void 0 !== nN ? nN : null,
                onChange: nN => {
                  eN(NN, nN)
                },
                ariaLabel: ON(zN[NN])
              })]
            }, NN)
          }))
        })]
      })
    }

    function AN(NN) {
      let {
        privacy: nN,
        setVisibility: eN
      } = NN;
      const {
        t: ON
      } = (0, hN.D)(), VN = (0, tN.useMemo)((() => new mN.e), []);
      (0, tN.useEffect)((() => {
        VN.set(nN)
      }), [VN, nN]);
      const uN = (0, tN.useRef)(eN);
      uN.current = eN;
      const KN = (0, tN.useRef)(null);
      return (0, tN.useEffect)((() => () => {
        var NN;
        null === (NN = KN.current) || void 0 === NN || NN.tearDownNotification()
      }), []), (0, yN.jsxs)("button", {
        type: "button",
        className: "PlayerProfilePrivacyRow",
        onClick: () => {
          var NN;
          null === (NN = KN.current) || void 0 === NN || NN.tearDownNotification(), KN.current = EN.NotificationProvider.showCustomPopup({
            body: (0, yN.jsx)(qN, {
              privacy: VN,
              setVisibility: (NN, nN) => {
                uN.current(NN, nN)
              }
            })
          })
        },
        children: [(0, yN.jsx)("span", {
          className: "PlayerProfilePrivacyRowIcon",
          children: (0, yN.jsx)(oN.d, {
            name: "lock"
          })
        }), (0, yN.jsxs)("span", {
          className: "PlayerProfilePrivacyRowText",
          children: [(0, yN.jsx)("span", {
            className: "PlayerProfilePrivacyRowTitle SmallTextBold",
            children: ON("homePage:profilePrivacy")
          }), (0, yN.jsx)("span", {
            className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
            children: ON("homePage:profilePrivacyRowSubtitle")
          })]
        }), (0, yN.jsx)(oN.d, {
          name: "caret-right",
          className: "PlayerProfilePrivacyRowArrow"
        })]
      })
    }

    function Nn(NN, nN, eN, ON) {
      const [VN, uN] = (0, tN.useState)(null), [KN, HN] = (0, tN.useState)(nN);
      KN !== nN && (HN(nN), uN(null));
      const FN = (0, tN.useRef)({}),
        rN = (0, tN.useRef)(0),
        dN = (0, tN.useRef)(null),
        LN = (0, tN.useRef)({}),
        BN = (0, tN.useRef)(!0);
      (0, tN.useEffect)((() => (BN.current = !0, () => {
        BN.current = !1
      })), []);
      const jN = (0, tN.useCallback)(((NN, nN, eN) => {
          uN((tN => {
            const ON = (null === tN || void 0 === tN ? void 0 : tN.userContext) === NN ? tN.bySection : {};
            return {
              userContext: NN,
              bySection: {
                ...ON,
                [nN]: eN
              }
            }
          }))
        }), []),
        TN = (0, tN.useCallback)(((nN, eN) => {
          var tN;
          const VN = ++rN.current;
          FN.current[nN] = VN, jN(NN, nN, eN);
          const uN = () => FN.current[nN] === VN;
          LN.current[nN] = (null !== (tN = LN.current[nN]) && void 0 !== tN ? tN : Promise.resolve()).then((() => fN.d.setProfileVisibility(NN, nN, eN))).then((() => {
            var tN;
            const VN = (null === (tN = dN.current) || void 0 === tN ? void 0 : tN.userContext) === NN ? dN.current.bySection : {};
            dN.current = {
              userContext: NN,
              bySection: {
                ...VN,
                [nN]: eN
              }
            }, uN() && ON()
          }), (eN => {
            if (console.error("Failed to set profile visibility", nN, eN), uN()) {
              var tN;
              if (BN.current) jN(NN, nN, (() => {
                var eN;
                return (null === (eN = dN.current) || void 0 === eN ? void 0 : eN.userContext) === NN ? dN.current.bySection[nN] : void 0
              })()), EN.NotificationProvider.showAlertPopup({
                title: null !== (tN = null === eN || void 0 === eN ? void 0 : eN.errorMessageForUser) && void 0 !== tN ? tN : "general:error",
                confirmText: "general:ok"
              });
              ON().then((eN => {
                eN && BN.current && uN() && jN(NN, nN, void 0)
              }))
            }
          }))
        }), [NN, ON, jN]);
      return {
        privacy: (0, tN.useMemo)((() => {
          if (null === eN) return null;
          const nN = {
              ...eN
            },
            tN = (null === VN || void 0 === VN ? void 0 : VN.userContext) === NN ? VN.bySection : {};
          for (const [NN, eN] of Object.entries(tN)) void 0 !== eN && (nN[NN] = eN);
          return nN
        }), [eN, VN, NN]),
        setVisibility: TN
      }
    }
    var nn = eN(6365),
      en = eN(21),
      tn = eN(2428),
      On = eN(4750),
      Vn = eN(2494),
      un = eN(6095),
      Kn = eN(125),
      Hn = eN(6529);
    const Fn = [bN],
      fn = (0, XN.c)() ? (0, tN.lazy)((() => Promise.all([eN.e(287), eN.e(350), eN.e(286), eN.e(297), eN.e(351), eN.e(193)]).then((() => eN(55650))))) : null;

    function rn(NN) {
      var nN;
      let {
        profile: eN
      } = NN;
      const {
        t: tN,
        selectedLanguage: ON
      } = (0, hN.D)();
      let uN = tN("homePage:profileUnknown");
      if (eN.lastOnline) {
        const NN = (0, hN.l)(ON.code, "homePage:profileTimeAgo");
        uN = tN("homePage:profileTimeAgo", {
          time: (0, VN.qb)(NN, eN.lastOnline, Date.now())
        })
      }
      let KN = tN("homePage:profileUnknown");
      eN.accountCreatedAt && (KN = new Date(eN.accountCreatedAt).toLocaleDateString(void 0, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }));
      const HN = null !== (nN = eN.matchesPlayed) && void 0 !== nN ? nN : 0;
      return (0, yN.jsxs)("div", {
        className: "PlayerProfileStats",
        children: [!0 !== eN.timePlayedHidden && (0, yN.jsx)(CN, {
          tone: "indigo",
          icon: "hourglass",
          label: tN("homePage:profileTimePlayed"),
          value: (0, On.b)(eN.totalPlayMinutes)
        }), (0, yN.jsx)(CN, {
          tone: "teal",
          icon: "wifi",
          label: tN("homePage:profileLastOnline"),
          value: uN
        }), (0, yN.jsx)(CN, {
          tone: "pink",
          icon: "calendar",
          label: tN("homePage:profileJoined"),
          value: KN
        }), HN > 0 && (0, yN.jsx)(CN, {
          tone: "orange",
          icon: "swords",
          label: tN("homePage:profileMatchesPlayed"),
          value: HN.toLocaleString()
        })]
      })
    }

    function dn() {
      var NN, nN, eN;
      const {
        t: XN
      } = (0, hN.D)(), bN = (0, iN.useNavigatePreserveSearch)(), sN = (0, LN.n)(), {
        playerName: CN,
        playerUrlName: DN
      } = (0, ON.I)(), pN = (0, ON.w)(), vN = (0, uN.g)(pN.pathname), IN = vN && ("urlId" in vN ? `urlId:${vN.urlId}` : `name:${vN.lowerCaseName}`), SN = (0, tN.useRef)(IN);
      SN.current = IN;
      const {
        userContext: UN,
        isUserContextUpdating: QN
      } = (0, jN.b)(), lN = (0, tN.useRef)(null), aN = (0, tN.useRef)(null), PN = (0, tN.useRef)(null), EN = (0, tN.useRef)(!1), mN = (0, tN.useRef)(null), WN = (0, tN.useRef)((0, VN.Hc)(Fn)), [zN, qN] = (0, tN.useState)((() => {
        const NN = vN && ZN.e.peek(UN, vN);
        return NN ? {
          status: "loaded",
          profile: NN,
          playerKey: IN
        } : {
          status: "loading"
        }
      })), [On, dn] = (0, tN.useState)(0);
      (0, tN.useEffect)(wN.g, []), (0, tN.useEffect)((() => {
        tn.gameBridge.send("leaveGame", {
          reloadPath: null
        }), en.d.set({
          gameState: "landingPage",
          openEverythingMenuName: null,
          openInGameMenuName: null
        })
      }), [pN.key]);
      const Ln = () => {
        const NN = (0, iN.getPreviousLocation)();
        null === NN || NN.startsWith("/play") ? (0, iN.navigateToHomePage)() : bN(-1)
      };
      (0, Hn.d)(Ln), (0, tN.useEffect)((() => {
        var NN;
        if (QN) return;
        if (!vN) return void qN({
          status: "notFound",
          playerKey: IN
        });
        const nN = "urlId" in vN && (null === (NN = aN.current) || void 0 === NN ? void 0 : NN.urlId) === vN.urlId && PN.current === UN;
        if (nN && EN.current) return;
        const eN = nN ? null : ZN.e.peek(UN, vN);
        let tN = !1;
        const ON = NN => "loaded" === NN.status && (NN.playerKey === IN || "urlId" in vN && NN.profile.urlId === vN.urlId);
        return eN ? (PN.current = UN, EN.current = !1, qN({
          status: "loaded",
          profile: eN,
          playerKey: IN
        }), ZN.e.invalidate(vN)) : qN((NN => ON(NN) ? NN : {
          status: "loading"
        })), async function(NN, nN) {
          if ("lowerCaseName" in nN && nN.lowerCaseName.length > HN.h) return {
            status: "notFound"
          };
          try {
            return {
              status: "loaded",
              profile: await fN.d.getPlayerProfile(NN, nN, dN)
            }
          } catch (eN) {
            return (0, rN.e)(eN) ? {
              status: "notFound"
            } : (console.error("Failed to load user profile", eN), {
              status: "failed"
            })
          }
        }(UN, vN).then((NN => {
          tN || ("loaded" === NN.status && (PN.current = UN, EN.current = !0), qN((nN => "failed" === NN.status && ON(nN) ? nN : {
            ...NN,
            playerKey: IN
          })))
        })), () => {
          tN = !0
        }
      }), [QN, IN, UN, On]);
      const Bn = "loading" === zN.status || zN.playerKey === IN || "loaded" === zN.status && !!vN && "urlId" in vN && zN.profile.urlId === vN.urlId ? zN : {
          status: "loading"
        },
        jn = "loaded" === Bn.status ? Bn.profile : null,
        Tn = "loading" === Bn.status ? null : function(NN) {
          if ("loaded" === NN.status) {
            const {
              profile: nN
            } = NN;
            return (0, FN.V)({
              urlId: nN.urlId,
              name: nN.player.name,
              ranks: nN.player.ranks,
              socialLinks: nN.socialLinks
            })
          }
          return "notFound" === NN.status ? (0, FN.eb)() : null
        }(Bn),
        hn = null !== jn && void 0 !== jn && jn.urlId ? (0, uN.i)({
          urlId: jn.urlId,
          name: jn.player.name
        }) : null;
      (0, BN.c)(hn);
      const Rn = null !== jn && void 0 !== jn && jn.player.cosmetics.profileEffect ? GN.d[jn.player.cosmetics.profileEffect] : void 0,
        Xn = null !== jn && !QN && UN.getPlayerName().toLowerCase() === jn.player.name.toLowerCase(),
        Yn = (0, Vn.b)(null === jn || void 0 === jn ? void 0 : jn.player.name),
        gn = Xn && UN.playerHasRank("youtuber");
      aN.current = jn;
      const Jn = (0, tN.useCallback)((() => {
          if (!vN) return Promise.resolve(!1);
          ZN.e.invalidate(vN);
          const NN = ZN.e.get(UN, vN).then((nN => {
            const eN = mN.current;
            return eN && eN !== NN ? eN : SN.current === IN && (EN.current = !0, qN({
              status: "loaded",
              profile: nN,
              playerKey: IN
            }), !0)
          })).catch((nN => {
            console.error("Failed to refresh user profile", nN);
            const eN = mN.current;
            return !(!eN || eN === NN) && eN
          }));
          return mN.current = NN, NN
        }), [IN, UN]),
        wn = (0, tN.useMemo)((() => function(NN) {
          return null !== NN && void 0 !== NN && NN.privacy ? NN.privacy : void 0 === (null === NN || void 0 === NN ? void 0 : NN.playDaysVisibility) ? null : {
            playDays: NN.playDaysVisibility
          }
        }(jn)), [jn]),
        {
          privacy: Zn,
          setVisibility: bn
        } = Nn(UN, null !== (NN = null === jn || void 0 === jn ? void 0 : jn.player.name) && void 0 !== NN ? NN : null, wn, Jn),
        Gn = (0, tN.useCallback)((NN => {
          bn("playDays", NN)
        }), [bn]);
      (0, kN.j)(Xn ? jn : null, UN, Jn);
      const sn = (0, tN.useCallback)((() => {
        var NN;
        const nN = aN.current;
        return !(!nN || null === (NN = lN.current) || void 0 === NN || !NN.isReady()) && (lN.current.setAllCosmetics(nN.player.cosmetics), !0)
      }), []);
      return (0, tN.useEffect)((() => {
        if (!jn) return;
        let NN, nN = !1;
        const eN = () => {
          nN || sn() || (NN = setTimeout(eN, 100))
        };
        return eN(), () => {
          nN = !0, clearTimeout(NN)
        }
      }), [jn, sn]), (0, yN.jsxs)("div", {
        className: cN()("PlayerProfile", {
          PlayerProfilePortrait: sN
        }),
        children: [Tn && (0, yN.jsx)(KN.d, {
          meta: Tn
        }), (0, yN.jsxs)("div", {
          className: "PlayerProfileBackgroundContainer",
          children: [Rn && (0, yN.jsx)(Rn, {}), !Rn && (0, yN.jsx)("div", {
            className: "PlayerProfileBackground",
            style: {
              backgroundImage: `url(${WN.current})`
            }
          })]
        }), (0, yN.jsxs)("div", {
          className: "PlayerProfileHeader",
          children: [(0, yN.jsx)(JN.d, {
            onClick: Ln,
            children: XN("general:back")
          }), jn && !QN && !Xn && Kn.featureFlags.useSocialFeatures && (0, yN.jsx)("div", {
            className: "PlayerProfileExclusionActions",
            children: (0, yN.jsx)(un.e, {
              playerName: jn.player.name,
              className: "SmallTextLight"
            })
          })]
        }), "loading" === Bn.status && (0, yN.jsx)("div", {
          className: "PlayerProfileCentredMessage",
          children: (0, yN.jsx)(gN.c, {})
        }), ("notFound" === Bn.status || "failed" === Bn.status) && (0, yN.jsxs)("div", {
          className: "PlayerProfileCentredMessage PlayerProfileError",
          children: [(0, yN.jsx)(oN.d, {
            name: "face-dizzy"
          }), (0, yN.jsx)("div", {
            className: "PlayerProfileErrorText",
            children: "notFound" === Bn.status ? XN("socialBar:playerNotFound", {
              playerName: null !== DN && void 0 !== DN ? DN : CN
            }) : XN("playerProfile:loadFailed")
          }), "failed" === Bn.status && (0, yN.jsx)(JN.f, {
            onClick: () => {
              dn((NN => NN + 1))
            },
            children: XN("general:tryAgain")
          })]
        }), jn && (0, yN.jsxs)("div", {
          className: cN()("PlayerProfileContent", {
            PlayerProfileContentTopAligned: null !== fn
          }),
          children: [(0, yN.jsxs)("div", {
            className: "PlayerProfileLeft",
            children: [(0, yN.jsx)("div", {
              className: "PlayerProfileName FullyFancyText",
              children: (0, yN.jsx)(TN.b, {
                text: (0, RN.t)(jn.player.ranks, jn.player.name, jn.player.nameColour),
                friendBadgeFor: Yn ? jn.player.name : void 0
              })
            }), (0, yN.jsx)("div", {
              className: "PlayerProfileModel",
              children: (0, yN.jsx)(tN.Suspense, {
                fallback: (0, yN.jsx)("div", {
                  className: "PlayerProfileModelLoading",
                  children: (0, yN.jsx)(gN.c, {})
                }),
                children: (0, yN.jsx)(wN.b, {
                  ref: lN,
                  onReady: () => {
                    sn()
                  }
                })
              })
            })]
          }), (0, yN.jsxs)("div", {
            className: "PlayerProfileRight",
            children: [(0, yN.jsx)(rn, {
              profile: jn
            }), void 0 !== jn.playDays && (0, yN.jsx)(xN, {
              playDays: jn.playDays,
              hidden: !0 === jn.playDaysHidden,
              extraPlayedDay: Xn && void 0 !== jn.playDaysVisibility ? (0, nn.g)(jn.player.name) : null,
              visibility: null !== (nN = null === Zn || void 0 === Zn ? void 0 : Zn.playDays) && void 0 !== nN ? nN : null,
              onVisibilityChange: Gn,
              userContext: UN,
              ownStreak: Xn ? jn : null,
              streakSaveWaitMs: Xn && null !== (eN = jn.streakSaveWaitMs) && void 0 !== eN ? eN : 0,
              lastInGameDays: Xn ? (0, nn.c)(jn.player.name) : null,
              onStreakSaved: Jn
            }, jn.player.name), fn && (0, yN.jsx)(tN.Suspense, {
              fallback: null,
              children: (0, yN.jsx)(fn, {
                player: jn.player,
                isOwnProfile: Xn
              })
            }), (jn.socialLinks.length > 0 || gn) && (0, yN.jsx)(MN.e, {
              socialLinks: jn.socialLinks,
              editable: gn,
              userContext: UN,
              onLinksUpdated: Jn
            }), (0, yN.jsxs)("div", {
              className: "PlayerProfileGames",
              children: [(0, yN.jsx)("div", {
                className: "PlayerProfileGamesTitle SmallTextBold",
                children: XN("homePage:profileReleasedGames")
              }), 0 === jn.releasedGames.length && (0, yN.jsx)("div", {
                className: "PlayerProfileNoGames",
                children: XN("homePage:profileNoReleasedGames")
              }), jn.releasedGames.length > 0 && (0, yN.jsx)("div", {
                className: "PlayerProfileGamesGrid",
                children: jn.releasedGames.map((NN => (0, yN.jsx)(YN.f, {
                  source: {
                    type: "preview",
                    preview: NN
                  },
                  gameWidth: "100%",
                  useLongRatio: !0,
                  hideFavourites: !0,
                  entrySource: "other"
                }, NN.schematicId)))
              })]
            }), Xn && void 0 !== jn.privacy && null !== Zn && (0, yN.jsx)(AN, {
              privacy: Zn,
              setVisibility: bn
            })]
          })]
        })]
      })
    }
  },
  37283: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => TN
    });
    var tN = eN(1354),
      ON = eN.n(tN),
      VN = eN(6595),
      uN = eN(1441),
      KN = eN(1709),
      HN = eN(1797),
      FN = eN(1862),
      fN = eN(1666),
      rN = eN(4153),
      dN = eN(1521);
    const LN = {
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

    function BN(NN) {
      let {
        platform: nN
      } = NN;
      const eN = "youtube" === nN;
      return (0, dN.jsxs)("span", {
        className: ON()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: eN
        }),
        children: [eN && (0, dN.jsx)(rN.b, {
          variant: "white"
        }), !eN && (0, dN.jsx)(KN.d, {
          name: LN[nN].icon,
          kit: "brands"
        })]
      })
    }

    function jN(NN) {
      let {
        platform: nN,
        link: eN,
        editable: tN,
        userContext: ON,
        onLinksUpdated: rN
      } = NN;
      const {
        t: jN
      } = (0, uN.D)(), TN = LN[nN];
      if (!eN && !tN) return null;

      function hN() {
        var NN;
        if (!ON || !rN) return;
        fN.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: TN.name
            }
          },
          prefixText: VN.u[nN],
          placeholderText: "playBloxd",
          initialValue: null !== (NN = null === eN || void 0 === eN ? void 0 : eN.handle) && void 0 !== NN ? NN : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: eN ? "general:remove" : void 0
        }).getResult().then((async NN => {
          if ("notificationTornDown" !== NN && null !== NN) try {
            "submit" === NN.type ? await FN.d.setSocialLink(ON, nN, NN.value) : await FN.d.clearSocialLink(ON, nN), rN()
          } catch (eN) {
            console.error("Failed to update social link", eN), fN.NotificationProvider.showAlertPopup({
              title: eN.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (eN) {
        const NN = `@${eN.handle}`;
        return (0, dN.jsxs)("a", {
          className: "PlayerProfileSocialLink",
          style: {
            background: TN.color
          },
          href: eN.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, dN.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, dN.jsx)(BN, {
              platform: nN
            }), (0, dN.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, dN.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: NN
              })
            })]
          }), tN && (0, dN.jsx)("button", {
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, HN.kb)({
              stopPropagation: !0
            }),
            onClick: NN => {
              NN.stopPropagation(), NN.preventDefault(), hN()
            },
            children: (0, dN.jsx)(KN.d, {
              name: "pen-to-square"
            })
          }), !tN && (0, dN.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, dN.jsx)(KN.d, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, dN.jsxs)("button", {
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          background: TN.color
        },
        ...(0, HN.kb)(),
        onClick: () => {
          hN()
        },
        children: [(0, dN.jsx)(BN, {
          platform: nN
        }), (0, dN.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, dN.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: TN.name
          }), (0, dN.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: jN("homePage:profileSocialLinkAdd")
          })]
        }), (0, dN.jsx)("span", {
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, dN.jsx)(KN.d, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function TN(NN) {
      let {
        socialLinks: nN,
        editable: eN = !1,
        userContext: tN,
        onLinksUpdated: ON
      } = NN;
      if (!eN && 0 === nN.length) return null;
      const uN = new Map(nN.map((NN => [NN.platform, NN]))),
        KN = eN ? VN.s : nN.map((NN => NN.platform));
      return (0, dN.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, dN.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: KN.map((NN => (0, dN.jsx)(jN, {
            platform: NN,
            link: uN.get(NN),
            editable: eN,
            userContext: tN,
            onLinksUpdated: ON
          }, NN)))
        })
      })
    }
  },
  40279: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON,
      g: () => VN
    });
    var tN = eN(77);
    class ON {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(NN) {
        if (NN !== this.value) {
          this.value = NN;
          for (const NN of this.listeners) NN()
        }
      }
      claim(NN) {
        return this.set(NN), () => {
          this.value === NN && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
    }

    function VN(NN) {
      const [nN, eN] = (0, tN.useState)((() => NN.get()));
      return (0, tN.useEffect)((() => (eN(NN.get()), NN.subscribe((() => {
        eN(NN.get())
      })))), [NN]), nN
    }
  },
  16690: NN => {
    NN.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGOws7P7D8Kmpqb/NTU1wTQymwGbAhANwwzIOmAYxQRkCXNzczBGtgrFBGQFKFZgsxtuAi67YY5HMQGbAgCIxWSBYHJzHAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);